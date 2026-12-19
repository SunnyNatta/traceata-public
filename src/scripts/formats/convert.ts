// The one door in and out: `readAny` turns the bytes of any supported file into a GpxDoc, `writeAs` turns a GpxDoc
// into the bytes of any of them. Pure apart from the injected `inflate`; runs in the worker.
import { parseGpxDocument, type GpxDoc } from '../gpx/document';
import { writeGpx } from '../gpx/write';
import { listZip, readEntry, type Inflate } from '../tools/unzip';
import { zipBytes } from '../tools/zip';
import { writeCsv, readCsv } from './csv';
import { detectFormat } from './detect';
import { readGeoJson, writeGeoJson } from './geojson';
import { readKml, writeKml } from './kml';
import { lossNotes, readNotice } from './loss';
import { readTcx, tcxAvailable, writeTcx } from './tcx';
import type { FormatId, ReadOutcome } from './types';

export type ReadAnyResult =
  | { ok: true; format: FormatId; doc: GpxDoc; skipped: number; notice: string | null }
  | { ok: false; reason: 'unknown' }
  | { ok: false; reason: 'damaged' | 'empty'; format: FormatId }
  | { ok: false; reason: 'kmz-too-big' | 'kmz-unsupported' };

const fail = (outcome: Extract<ReadOutcome, { ok: false }>, format: FormatId): ReadAnyResult => ({
  ok: false,
  reason: outcome.reason,
  format,
});

function done(format: FormatId, outcome: ReadOutcome): ReadAnyResult {
  return outcome.ok
    ? { ok: true, format, doc: outcome.doc, skipped: outcome.skipped, notice: readNotice(format, outcome.skipped) }
    : fail(outcome, format);
}

/** `doc.kml`, else the first .kml at the root, else the first anywhere. */
function pickKml<T extends { name: string }>(entries: readonly T[]): T | null {
  const kml = entries.filter((e) => e.name.toLowerCase().endsWith('.kml'));
  return kml.find((e) => e.name === 'doc.kml') ?? kml.find((e) => !e.name.includes('/')) ?? kml[0] ?? null;
}

async function readKmz(bytes: Uint8Array, filename: string, inflate: Inflate): Promise<ReadAnyResult> {
  const listed = listZip(bytes);
  if (!listed.ok)
    return listed.reason === 'unsupported'
      ? { ok: false, reason: 'kmz-unsupported' }
      : { ok: false, reason: 'damaged', format: 'kmz' };
  const entry = pickKml(listed.entries);
  if (!entry) return { ok: false, reason: 'empty', format: 'kmz' };
  const read = await readEntry(bytes, entry, inflate);
  if (!read.ok) {
    if (read.reason === 'too-big') return { ok: false, reason: 'kmz-too-big' };
    return read.reason === 'unsupported'
      ? { ok: false, reason: 'kmz-unsupported' }
      : { ok: false, reason: 'damaged', format: 'kmz' };
  }
  return done('kmz', readKml(new TextDecoder().decode(read.bytes), filename));
}

/** Detects the format from the content and reads it. `inflate` unpacks the entries of a KMZ. */
export async function readAny(bytes: Uint8Array, filename: string, inflate: Inflate): Promise<ReadAnyResult> {
  const format = detectFormat(bytes);
  if (format === null) return { ok: false, reason: 'unknown' };
  if (format === 'kmz') return readKmz(bytes, filename, inflate);
  const text = new TextDecoder().decode(bytes);
  switch (format) {
    case 'gpx': {
      const parsed = parseGpxDocument(text, filename);
      if (parsed.ok) return { ok: true, format, doc: parsed.doc, skipped: 0, notice: null };
      return { ok: false, reason: parsed.reason === 'empty' ? 'empty' : 'damaged', format };
    }
    case 'kml':
      return done(format, readKml(text, filename));
    case 'geojson':
      return done(format, readGeoJson(text, filename));
    case 'tcx':
      return done(format, readTcx(text, filename));
    case 'csv':
      return done(format, readCsv(text, filename));
    default:
      return assertNever(format);
  }
}

function assertNever(value: never): never {
  throw new Error(`Unhandled format ${String(value)}`);
}

export type Written = { text: string } | { bytes: Uint8Array };

/** The document in this format: text for all but KMZ, whose bytes are a ZIP holding `doc.kml`. */
export async function writeAs(doc: GpxDoc, format: FormatId, creator: string): Promise<Written> {
  switch (format) {
    case 'gpx':
      return { text: writeGpx(doc, { creator }) };
    case 'kml':
      return { text: writeKml(doc) };
    case 'kmz': {
      const data = new TextEncoder().encode(writeKml(doc));
      return { bytes: zipBytes([{ name: 'doc.kml', data, modified: new Date() }]) };
    }
    case 'geojson':
      return { text: writeGeoJson(doc) };
    case 'tcx':
      return { text: writeTcx(doc) };
    case 'csv':
      return { text: writeCsv(doc) };
    default:
      return assertNever(format);
  }
}

export type ExportPlan = Record<FormatId, { available: boolean; notes: string[] }>;

/** For the Export tab: whether each format can be written from this document, and what it would lose. */
export function exportPlan(doc: GpxDoc, source: FormatId): ExportPlan {
  const entry = (format: FormatId) => ({
    available: format !== 'tcx' || tcxAvailable(doc),
    notes: lossNotes(source, format, doc),
  });
  return {
    gpx: entry('gpx'),
    kml: entry('kml'),
    kmz: entry('kmz'),
    geojson: entry('geojson'),
    tcx: entry('tcx'),
    csv: entry('csv'),
  };
}
