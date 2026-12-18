import { describe, expect, it } from 'vitest';
import { parseGpxDocument, type GpxDoc } from '../../src/scripts/gpx/document';
import { readGpx } from '../../src/scripts/gpx/read';
import { writeGpx } from '../../src/scripts/gpx/write';
import { fixture, GPX_FIXTURES } from './fixtures';

const OPTIONS = { creator: 'Traceata GPX workspace (traceata.com)' };
const ALL = [...GPX_FIXTURES, 'home-loop.gpx', 'with-extensions.gpx', 'gpx10.gpx'];

function doc(name: string): GpxDoc {
  const r = parseGpxDocument(fixture(name), name);
  if (!r.ok) throw new Error(name);
  return r.doc;
}

describe('writeGpx', () => {
  it.each(ALL)('round-trips %s: parse, write, parse gives the same document', (name) => {
    const a = doc(name);
    const text = writeGpx(a, OPTIONS);
    const b = parseGpxDocument(text, name);
    if (!b.ok) throw new Error(`${name}: ${b.reason}`);
    expect(b.doc.tracks).toEqual(a.tracks.filter((t) => t.segments.some((s) => s.points.length)).map(strip()));
    expect(b.doc.waypoints).toEqual(a.waypoints);
    expect(b.doc.routes).toEqual(a.routes);
    expect(b.doc.title).toBe(a.title);
  });

  it.each(ALL)('keeps what the viewer shows for %s', (name) => {
    const before = readGpx(fixture(name), name);
    const after = readGpx(writeGpx(doc(name), OPTIONS), name);
    expect(after.ok).toBe(before.ok);
    if (!before.ok || !after.ok) return;
    // GPX 1.1 puts routes before tracks, so a file with both joins them in another order: same lines, other trip order.
    const d = doc(name);
    if (d.routes.length === 0 || d.tracks.length === 0) expect(after.stats).toEqual(before.stats);
    expect(after.title).toBe(before.title);
    expect(after.waypoints).toEqual(before.waypoints);
    const summary = (r: typeof before) => r.lines.map((l) => [l.kind, l.name, l.distanceMeters].join('|')).toSorted();
    expect(summary(after)).toEqual(summary(before));
  });

  it('writes GPX 1.1 with the creator and the XML declaration', () => {
    const text = writeGpx(doc('gpx10.gpx'), OPTIONS);
    expect(text.startsWith('<?xml version="1.0" encoding="UTF-8"?>\n<gpx version="1.1"')).toBe(true);
    expect(text).toContain('creator="Traceata GPX workspace (traceata.com)"');
    expect(text).toContain('xmlns="http://www.topografix.com/GPX/1/1"');
    expect(text).not.toContain('GPX/1/0');
  });

  it('keeps every root namespace declaration and the schema location', () => {
    const text = writeGpx(doc('with-extensions.gpx'), OPTIONS);
    expect(text).toContain('xmlns:gpxtpx="http://www.garmin.com/xmlschemas/TrackPointExtension/v1"');
    expect(text).toContain('xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"');
    expect(text).toContain(
      'xsi:schemaLocation="http://www.topografix.com/GPX/1/1 http://www.topografix.com/GPX/1/1/gpx.xsd',
    );
  });

  it('keeps extensions and sensor children exactly as written', () => {
    const text = writeGpx(doc('with-extensions.gpx'), OPTIONS);
    expect(text).toContain('<gpxtpx:hr>120</gpxtpx:hr><gpxtpx:cad>80</gpxtpx:cad>');
    expect(text).toContain('<hdop>1.2</hdop>');
    expect(text).toContain('<sat>9</sat>');
  });

  it('writes point children in GPX order: ele, time, name, desc, then the rest', () => {
    const text = writeGpx(doc('with-extensions.gpx'), OPTIONS);
    const point = text.slice(
      text.indexOf('<trkpt lat="46.5009"'),
      text.indexOf('</trkpt>', text.indexOf('<trkpt lat="46.5009"')),
    );
    expect(point.indexOf('<ele>')).toBeLessThan(point.indexOf('<time>'));
    expect(point.indexOf('<time>')).toBeLessThan(point.indexOf('<name>'));
    expect(point.indexOf('<name>')).toBeLessThan(point.indexOf('<hdop>'));
  });

  it('escapes text and attributes', () => {
    const d = doc('with-extensions.gpx');
    d.waypoints[0] = { ...d.waypoints[0], name: '<b>A & B</b>', desc: '"q"' };
    d.rootAttributes = [...d.rootAttributes, ['xmlns:z', 'a"b<c']];
    const text = writeGpx(d, { creator: 'a"b & c' });
    expect(text).toContain('<name>&lt;b&gt;A &amp; B&lt;/b&gt;</name>');
    expect(text).toContain('creator="a&quot;b &amp; c"');
    expect(text).toContain('xmlns:z="a&quot;b&lt;c"');
    expect(parseGpxDocument(text, 'x.gpx').ok).toBe(true);
  });

  it('writes lat and lon with at most 7 decimals and no trailing zeros', () => {
    const d = doc('with-extensions.gpx');
    const text = writeGpx(d, OPTIONS);
    expect(text).toContain('lat="46.5" lon="8"');
    d.waypoints[0] = { ...d.waypoints[0], lat: 1.123456789, lon: -2.5 };
    expect(writeGpx(d, OPTIONS)).toContain('lat="1.1234568" lon="-2.5"');
  });

  it('writes ele with 2 decimals and an ISO time when the original text is gone', () => {
    const d = doc('with-extensions.gpx');
    const p = d.waypoints[0];
    d.waypoints[0] = { ...p, ele: 12.345, eleText: null, time: Date.UTC(2026, 0, 2, 3, 4, 5), timeText: null };
    const text = writeGpx(d, OPTIONS);
    expect(text).toContain('<ele>12.35</ele>');
    expect(text).toContain('<time>2026-01-02T03:04:05.000Z</time>');
  });

  it('drops empty segments and tracks, and updates the bounds', () => {
    const d = doc('with-extensions.gpx');
    d.tracks[0].segments.unshift({ points: [], extra: '' });
    d.tracks.push({ name: 'Empty', desc: null, type: null, segments: [{ points: [], extra: '' }], extra: '' });
    d.tracks[0].segments[1].points = d.tracks[0].segments[1].points.slice(0, 2);
    d.waypoints = [];
    d.routes = [];
    const text = writeGpx(d, OPTIONS);
    expect(text).not.toContain('Empty');
    expect(text.match(/<trkseg>/g)).toHaveLength(1);
    expect(text).toContain('<bounds minlat="46.5" minlon="8" maxlat="46.5004" maxlon="8.0002"/>');
  });

  it('writes a very long segment without overflowing the call stack', () => {
    const d = doc('with-extensions.gpx');
    const template = d.tracks[0].segments[0].points[0];
    d.tracks[0].segments[0].points = Array.from({ length: 300_000 }, () => template);
    expect(writeGpx(d, OPTIONS).length).toBeGreaterThan(300_000);
  });

  it('keeps the metadata untouched when there is no bounds element', () => {
    const text = writeGpx(doc('gpx10.gpx'), OPTIONS);
    expect(text).toContain('<name>Old logger file</name>');
    expect(text).not.toContain('<bounds');
  });
});

function strip() {
  return (t: GpxDoc['tracks'][number]): GpxDoc['tracks'][number] => ({
    ...t,
    segments: t.segments.filter((s) => s.points.length > 0),
  });
}
