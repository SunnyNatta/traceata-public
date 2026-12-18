import { describe, expect, it } from 'vitest';
import { parseGpxDocument, type GpxDoc } from '../../src/scripts/gpx/document';
import { fixture, GPX_FIXTURES } from './fixtures';

function doc(name: string): GpxDoc {
  const r = parseGpxDocument(fixture(name), name);
  if (!r.ok) throw new Error(`${name}: ${r.reason}`);
  return r.doc;
}

describe('parseGpxDocument failures', () => {
  it.each([
    ['not-gpx.kml', 'not-gpx'],
    ['broken.gpx', 'unreadable'],
  ] as const)('%s fails as %s', (name, reason) => {
    expect(parseGpxDocument(fixture(name), name)).toEqual({ ok: false, reason });
  });
  it('fails as empty when there is nothing', () => {
    expect(parseGpxDocument('<gpx></gpx>', 'e.gpx')).toEqual({ ok: false, reason: 'empty' });
  });
});

describe('a file with extensions', () => {
  const d = doc('with-extensions.gpx');
  it('keeps every root namespace declaration and the schema location, in order', () => {
    expect(d.rootAttributes.map(([k]) => k)).toEqual(['xmlns', 'xmlns:gpxtpx', 'xmlns:xsi', 'xsi:schemaLocation']);
    expect(d.rootAttributes[3][1]).toContain('TrackPointExtensionv1.xsd');
  });
  it('reads the title like the viewer: first track name', () => {
    expect(d.title).toBe('Morning run');
  });
  it('keeps the metadata as written and notes its bounds', () => {
    expect(d.metadata.hasBounds).toBe(true);
    expect(d.metadata.name).toBe('Morning run');
    expect(d.metadata.time).toBe(Date.UTC(2026, 5, 3, 8));
    expect(d.metadata.raw).toContain('<bounds');
  });
  it('keeps each point name, ele text and time text as written', () => {
    const p = d.tracks[0].segments[0].points;
    expect(p).toHaveLength(5);
    expect(p[0].eleText).toBe('500.25');
    expect(p[0].timeText).toBe('2026-06-03T08:00:00Z');
    expect(p[2].name).toBe('Bench');
  });
  it('keeps unknown point children as exact source text, extensions and hdop included', () => {
    const first = d.tracks[0].segments[0].points[0];
    expect(first.extra).toContain('<hdop>1.2</hdop>');
    expect(first.extra).toContain('<sat>9</sat>');
    expect(first.extra).toContain('<extensions><gpxtpx:TrackPointExtension><gpxtpx:hr>120</gpxtpx:hr>');
  });
  it('reads waypoints with decoded names and descriptions', () => {
    expect(d.waypoints[0]).toMatchObject({ name: 'Bench & view', desc: 'Rest here', eleText: '501.5' });
  });
  it('reads routes and the track type', () => {
    expect(d.routes[0].name).toBe('Planned');
    expect(d.routes[0].points).toHaveLength(2);
    expect(d.tracks[0].type).toBe('running');
  });
  it('keeps the root extensions', () => {
    expect(d.extra).toContain('<note>root extension</note>');
  });
});

describe('a GPX 1.0 file', () => {
  const d = doc('gpx10.gpx');
  it('reads version 1.0 and keeps the 1.0-only point children', () => {
    expect(d.version).toBe('1.0');
    expect(d.tracks[0].segments[0].points[0].extra).toContain('<course>10</course>');
    expect(d.tracks[0].segments[0].points[0].extra).toContain('<speed>1.5</speed>');
  });
  it('moves the root name and time into the metadata', () => {
    expect(d.metadata.raw).toContain('<name>Old logger file</name>');
    expect(d.metadata.raw).toContain('<time>2020-01-02T10:00:00Z</time>');
    expect(d.extra).toBe('');
  });
  it('uses the track name as the title', () => {
    expect(d.title).toBe('Old track');
  });
});

describe('titles and invalid input', () => {
  it('falls back to the metadata name, then the file name', () => {
    const a = parseGpxDocument(
      '<gpx><metadata><name>Meta</name></metadata><wpt lat="1" lon="2"/></gpx>',
      'some_file.gpx',
    );
    expect(a.ok && a.doc.title).toBe('Meta');
    const b = parseGpxDocument('<gpx><wpt lat="1" lon="2"/></gpx>', 'some_file.gpx');
    expect(b.ok && b.doc.title).toBe('some file');
  });
  it('drops points with a bad position, like the viewer', () => {
    const r = parseGpxDocument(
      '<gpx><trk><trkseg><trkpt lat="91" lon="0"/><trkpt lat="1" lon="2"/><trkpt lon="3"/></trkseg></trk></gpx>',
      'x.gpx',
    );
    expect(r.ok && r.doc.tracks[0].segments[0].points).toHaveLength(1);
  });
  it('reads hostile names as literal text', () => {
    const d = doc('hostile-names.gpx');
    const names = [d.title, ...d.waypoints.map((w) => w.name)];
    expect(names.some((n) => n?.includes('<'))).toBe(true);
  });
  it('drops a time it cannot read, and a CDATA name is kept as text', () => {
    const r = parseGpxDocument(
      '<gpx><wpt lat="1" lon="2"><time>soon</time><name><![CDATA[A <b> & c]]></name></wpt></gpx>',
      'x.gpx',
    );
    expect(r.ok && r.doc.waypoints[0]).toMatchObject({ time: null, timeText: null, name: 'A <b> & c' });
  });
  it('keeps unknown children of a track, segment and route', () => {
    const r = parseGpxDocument(
      '<gpx><trk><name>t</name><number>7</number><trkseg><x:a>1</x:a><trkpt lat="1" lon="2"/></trkseg></trk><rte><cmt>c</cmt><rtept lat="1" lon="2"/></rte></gpx>',
      'x.gpx',
    );
    if (!r.ok) throw new Error('fail');
    expect(r.doc.tracks[0].extra).toBe('<number>7</number>');
    expect(r.doc.tracks[0].segments[0].extra).toBe('<x:a>1</x:a>');
    expect(r.doc.routes[0].extra).toBe('<cmt>c</cmt>');
  });
  it('parses every readable fixture', () => {
    for (const name of GPX_FIXTURES) expect(parseGpxDocument(fixture(name), name).ok).toBe(true);
  });
});
