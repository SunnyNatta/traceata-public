import { deflateRawSync, inflateRawSync } from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { detectFormat } from '../../src/scripts/formats/detect';
import { exportPlan, readAny, writeAs } from '../../src/scripts/formats/convert';
import { NOTHING_LOST } from '../../src/scripts/formats/loss';
import { FORMATS } from '../../src/scripts/formats/types';
import { parseGpxDocument } from '../../src/scripts/gpx/document';
import { listZip, readEntry, type Inflate } from '../../src/scripts/tools/unzip';
import { crc32, zipStore } from '../../src/scripts/tools/zip';
import { fixture } from '../gpx/fixtures';
import { expectSamePoints, formatFixture, trackPointsOf } from './helpers';

const utf8 = (s: string) => new TextEncoder().encode(s);
const inflate: Inflate = async (data, max) => new Uint8Array(inflateRawSync(data, { maxOutputLength: max }));
const gpx = (name: string) => {
  const parsed = parseGpxDocument(fixture(name), name);
  if (!parsed.ok) throw new Error(parsed.reason);
  return parsed.doc;
};
const when = new Date(2026, 4, 14, 13, 5, 8);
const kmz = async (entries: { name: string; text: string }[]) =>
  new Uint8Array(
    await zipStore(entries.map((e) => ({ name: e.name, data: utf8(e.text), modified: when }))).arrayBuffer(),
  );

/** A one entry archive whose entry is deflated. */
function deflatedKmz(name: string, text: string): Uint8Array {
  const raw = utf8(text);
  const packed = deflateRawSync(raw);
  const nameBytes = utf8(name);
  const local = new DataView(new ArrayBuffer(30));
  local.setUint32(0, 0x04034b50, true);
  local.setUint16(8, 8, true);
  local.setUint32(14, crc32(raw), true);
  local.setUint32(18, packed.length, true);
  local.setUint32(22, raw.length, true);
  local.setUint16(26, nameBytes.length, true);
  const head = new DataView(new ArrayBuffer(46));
  head.setUint32(0, 0x02014b50, true);
  head.setUint16(10, 8, true);
  head.setUint32(16, crc32(raw), true);
  head.setUint32(20, packed.length, true);
  head.setUint32(24, raw.length, true);
  head.setUint16(28, nameBytes.length, true);
  const end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true);
  end.setUint16(8, 1, true);
  end.setUint16(10, 1, true);
  end.setUint32(12, 46 + nameBytes.length, true);
  end.setUint32(16, 30 + nameBytes.length + packed.length, true);
  return Uint8Array.from([
    ...new Uint8Array(local.buffer),
    ...nameBytes,
    ...packed,
    ...new Uint8Array(head.buffer),
    ...nameBytes,
    ...new Uint8Array(end.buffer),
  ]);
}

describe('detectFormat', () => {
  it.each([
    ['day-hike.gpx', 'gpx'],
    ['google-my-maps.kml', 'kml'],
    ['featurecollection.geojson', 'geojson'],
    ['garmin-activity.tcx', 'tcx'],
    ['semicolon-decimal-comma.csv', 'csv'],
    ['unix-ms.csv', 'csv'],
  ] as const)('detects %s from its content', (name, format) => {
    const text = name.endsWith('.gpx') ? fixture(name) : formatFixture(name);
    expect(detectFormat(utf8(text))).toBe(format);
  });
  it('detects a KMZ from the ZIP magic, whatever the file is called', () => {
    expect(detectFormat(Uint8Array.from([0x50, 0x4b, 0x03, 0x04, 0, 0]))).toBe('kmz');
  });
  it('sees past a BOM, whitespace, an XML declaration, comments and a DOCTYPE', () => {
    expect(detectFormat(utf8('\uFEFF  \n<?xml version="1.0"?>\n<!-- hi -->\n<!DOCTYPE kml>\n<kml/>'))).toBe('kml');
    expect(detectFormat(utf8('\uFEFF\n  {"type":"Feature"}'))).toBe('geojson');
  });
  it('reads the root element by local name, so a prefix does not matter', () => {
    expect(detectFormat(utf8('<ns:gpx xmlns:ns="x"/>'))).toBe('gpx');
  });
  it('detects a CSV whose first line names latitude and longitude, with any of the delimiters', () => {
    expect(detectFormat(utf8('Latitude;Longitude\n1;2'))).toBe('csv');
    expect(detectFormat(utf8('name\tlat\tlon\na\t1\t2'))).toBe('csv');
    expect(detectFormat(utf8('"lat","lng"\n1,2'))).toBe('csv');
  });
  it.each([
    ['a CSV without position columns', 'a,b,c\n1,2,3'],
    ['plain text', 'hello there'],
    ['an empty file', ''],
    ['another XML root', '<html><body/></html>'],
    ['FIT magic bytes', '\x0e\x10\x00\x00....FIT'],
    ['a JSON array', '[1,2]'],
  ])('does not know %s', (_label, text) => {
    expect(detectFormat(utf8(text))).toBeNull();
  });
  it('only looks at the start of a big file', () => {
    const big = new Uint8Array(5 * 1024 * 1024).fill(0x20);
    big.set(utf8('<gpx/>'), 0);
    expect(detectFormat(big)).toBe('gpx');
  });
});

describe('readAny', () => {
  it('reads each format into a document and says which it was', async () => {
    for (const [name, format] of [
      ['google-my-maps.kml', 'kml'],
      ['featurecollection.geojson', 'geojson'],
      ['garmin-activity.tcx', 'tcx'],
      ['semicolon-decimal-comma.csv', 'csv'],
    ] as const) {
      const result = await readAny(utf8(formatFixture(name)), name, inflate);
      expect(result.ok && result.format, name).toBe(format);
    }
  });
  it('reads a GPX too, with no notice', async () => {
    const result = await readAny(utf8(fixture('day-hike.gpx')), 'day-hike.gpx', inflate);
    expect(result).toMatchObject({ ok: true, format: 'gpx', notice: null });
  });
  it('gives the notice for a non-GPX file, with the skipped point count', async () => {
    const result = await readAny(utf8(formatFixture('garmin-activity.tcx')), 'a.tcx', inflate);
    expect(result.ok && result.notice).toBe(
      "Read as TCX. Calories and other summary data aren't kept. 1 point without a position was skipped.",
    );
  });
  it('reads a stored KMZ and a deflated one', async () => {
    const kml = formatFixture('gx-track.kml');
    for (const bytes of [await kmz([{ name: 'doc.kml', text: kml }]), deflatedKmz('doc.kml', kml)]) {
      const result = await readAny(bytes, 'trip.kmz', inflate);
      expect(result).toMatchObject({ ok: true, format: 'kmz' });
      expect(result.ok && result.doc.tracks.map((t) => t.name)).toEqual(['Evening ride', 'Two legs']);
    }
  });
  it('picks doc.kml, else the first .kml at the root, else the first anywhere', async () => {
    const one = (name: string) =>
      `<kml><Placemark><name>${name}</name><LineString><coordinates>1,1 2,2</coordinates></LineString></Placemark></kml>`;
    const nameOf = async (entries: { name: string; text: string }[]) => {
      const result = await readAny(await kmz(entries), 'a.kmz', inflate);
      return result.ok ? result.doc.tracks[0].name : result.reason;
    };
    expect(
      await nameOf([
        { name: 'a.kml', text: one('a') },
        { name: 'doc.kml', text: one('doc') },
      ]),
    ).toBe('doc');
    expect(
      await nameOf([
        { name: 'sub/x.kml', text: one('sub') },
        { name: 'b.kml', text: one('root') },
      ]),
    ).toBe('root');
    expect(
      await nameOf([
        { name: 'sub/x.kml', text: one('sub') },
        { name: 'img.png', text: 'x' },
      ]),
    ).toBe('sub');
  });
  it('says empty for a KMZ with no .kml inside', async () => {
    expect(await readAny(await kmz([{ name: 'img.png', text: 'x' }]), 'a.kmz', inflate)).toEqual({
      ok: false,
      reason: 'empty',
      format: 'kmz',
    });
  });
  it('says damaged for a KMZ that is cut short, naming the format', async () => {
    const bytes = await kmz([{ name: 'doc.kml', text: formatFixture('gx-track.kml') }]);
    expect(await readAny(bytes.subarray(0, bytes.length - 40), 'a.kmz', inflate)).toEqual({
      ok: false,
      reason: 'damaged',
      format: 'kmz',
    });
  });
  it('says the KMZ format cannot be opened for ZIP64 or encrypted archives', async () => {
    const bytes = await kmz([{ name: 'doc.kml', text: '<kml/>' }]);
    const view = new DataView(bytes.buffer);
    view.setUint16(view.getUint32(bytes.length - 6, true) + 8, 1, true);
    expect(await readAny(bytes, 'a.kmz', inflate)).toEqual({ ok: false, reason: 'kmz-unsupported' });
  });
  it('says the KMZ is too big when an entry unpacks to more than 100 MB', async () => {
    const bytes = await kmz([{ name: 'doc.kml', text: '<kml/>' }]);
    const view = new DataView(bytes.buffer);
    view.setUint32(view.getUint32(bytes.length - 6, true) + 24, 101 * 1024 * 1024, true);
    expect(await readAny(bytes, 'a.kmz', inflate)).toEqual({ ok: false, reason: 'kmz-too-big' });
  });
  it('says unknown for a file that is none of the formats', async () => {
    expect(await readAny(utf8('hello'), 'a.txt', inflate)).toEqual({ ok: false, reason: 'unknown' });
  });
  it.each([
    ['<kml><Document>', 'kml'],
    ['{"type":"FeatureCollection","features":', 'geojson'],
    ['<TrainingCenterDatabase>', 'tcx'],
    ['<gpx><trk>', 'gpx'],
  ])('says damaged, with the format, for a cut-short %s', async (text, format) => {
    expect(await readAny(utf8(text), 'a', inflate)).toEqual({ ok: false, reason: 'damaged', format });
  });
  it('says empty, with the format, for a file with nothing in it', async () => {
    expect(await readAny(utf8('<kml><Document/></kml>'), 'a.kml', inflate)).toEqual({
      ok: false,
      reason: 'empty',
      format: 'kml',
    });
    expect(await readAny(utf8('<gpx/>'), 'a.gpx', inflate)).toEqual({ ok: false, reason: 'empty', format: 'gpx' });
  });
});

describe('writeAs', () => {
  const doc = () => gpx('day-hike.gpx');
  it.each(['gpx', 'kml', 'geojson', 'tcx', 'csv'] as const)('writes %s as text that reads back', async (format) => {
    const out = await writeAs(doc(), format, 'Test');
    if (!('text' in out)) throw new Error('expected text');
    const back = await readAny(utf8(out.text), 'x', inflate);
    expect(back.ok && back.format).toBe(format);
    if (back.ok) expectSamePoints(trackPointsOf(back.doc), trackPointsOf(doc()), expect);
  });
  it('writes KMZ as a ZIP holding doc.kml', async () => {
    const out = await writeAs(doc(), 'kmz', 'Test');
    if (!('bytes' in out)) throw new Error('expected bytes');
    const listed = listZip(out.bytes);
    if (!listed.ok) throw new Error('list');
    expect(listed.entries.map((e) => e.name)).toEqual(['doc.kml']);
    const entry = await readEntry(out.bytes, listed.entries[0], inflate);
    expect(entry.ok && new TextDecoder().decode(entry.bytes)).toContain('<kml');
    const back = await readAny(out.bytes, 'x.kmz', inflate);
    expect(back.ok && back.format).toBe('kmz');
  });
  it('GPX is the same as Download GPX', async () => {
    const out = await writeAs(doc(), 'gpx', 'Traceata GPX workspace (traceata.com)');
    expect('text' in out && out.text).toContain('creator="Traceata GPX workspace (traceata.com)"');
  });
});

describe('exportPlan', () => {
  it('lists every format with its notes', () => {
    const plan = exportPlan(gpx('day-hike.gpx'), 'gpx');
    expect(Object.keys(plan)).toEqual([...FORMATS]);
    expect(plan.gpx).toEqual({ available: true, notes: [NOTHING_LOST] });
  });
  it('turns TCX off for a file with an untimed point', () => {
    expect(exportPlan(gpx('no-times.gpx'), 'gpx').tcx.available).toBe(false);
    expect(exportPlan(gpx('day-hike.gpx'), 'gpx').tcx.available).toBe(true);
  });
});
