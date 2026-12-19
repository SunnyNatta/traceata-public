// Which format a file is, from its content (never its name or type). Only the start of the file is looked at.
import { hasPositionColumns } from './csv';
import type { FormatId } from './types';

const SNIFF_BYTES = 8192;
const ROOTS: Record<string, FormatId> = { gpx: 'gpx', kml: 'kml', TrainingCenterDatabase: 'tcx' };
const ROOT_TAG =
  /^(?:\s*(?:<\?[\s\S]*?\?>|<!--[\s\S]*?-->|<!DOCTYPE[^>]*>))*\s*<(?:[A-Za-z_][\w.-]*:)?([A-Za-z_][\w.-]*)/;

/** `gpx`, `kml`, `kmz`, `geojson`, `tcx`, `csv`, or null for anything else (FIT included). */
export function detectFormat(bytes: Uint8Array): FormatId | null {
  if (bytes.length >= 4 && bytes[0] === 0x50 && bytes[1] === 0x4b && bytes[2] === 0x03 && bytes[3] === 0x04)
    return 'kmz';
  const head = new TextDecoder().decode(bytes.subarray(0, SNIFF_BYTES)).replace(/^\uFEFF/, '');
  const trimmed = head.trimStart();
  if (trimmed.startsWith('{')) return 'geojson';
  if (trimmed.startsWith('<')) {
    const root = ROOT_TAG.exec(head)?.[1];
    return root ? (ROOTS[root] ?? null) : null;
  }
  const firstLine = trimmed.split(/\r\n|\n|\r/, 1)[0];
  return firstLine && hasPositionColumns(firstLine) ? 'csv' : null;
}
