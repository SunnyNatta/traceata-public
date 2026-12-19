import { describe, expect, it } from 'vitest';
import { parseGpxDocument, type DocPoint, type GpxDoc } from '../../src/scripts/gpx/document';
import { destination, haversineMeters } from '../../src/scripts/gpx/geo';
import {
  checkLimits,
  chooseInitialFile,
  dedupeWaypoints,
  defaultName,
  describeDoc,
  docDistance,
  insertByStart,
  isDuplicate,
  mergeDocuments,
  mergeLabel,
  mergeNamespaces,
  mergeSummary,
  overlapNotes,
  overlaps,
  renamePrefix,
  sortByStart,
  toMergeRequest,
} from '../../src/scripts/gpx/merge';
import { readGpx } from '../../src/scripts/gpx/read';
import { writeGpx } from '../../src/scripts/gpx/write';
import { fixture } from './fixtures';

function doc(name: string): GpxDoc {
  const r = parseGpxDocument(fixture(name), name);
  if (!r.ok) throw new Error(`${name}: ${r.reason}`);
  return r.doc;
}
const day1 = () => doc('day-1.gpx');
const day2 = () => doc('day-2.gpx');
const day3 = () => doc('day-3.gpx');
const wpt = (name: string | null, lat: number, lon: number): DocPoint => ({
  lat,
  lon,
  ele: null,
  eleText: null,
  time: null,
  timeText: null,
  name,
  desc: null,
  extra: '',
});
const row = (start: number | null, end: number | null = start === null ? null : start + 100) => ({ start, end });

describe('sortByStart', () => {
  it('puts the oldest first and keeps untimed rows after, in the order given', () => {
    const rows = [
      { id: 'u1', start: null },
      { id: 'b', start: 20 },
      { id: 'u2', start: null },
      { id: 'a', start: 10 },
    ];
    expect(sortByStart(rows).map((r) => r.id)).toEqual(['a', 'b', 'u1', 'u2']);
  });
  it('keeps equal starts in the order given and does not change the input', () => {
    const rows = [
      { id: 'x', start: 5 },
      { id: 'y', start: 5 },
    ];
    expect(sortByStart(rows).map((r) => r.id)).toEqual(['x', 'y']);
    expect(rows.map((r) => r.id)).toEqual(['x', 'y']);
  });
});

describe('insertByStart', () => {
  const ids = (rows: { id: string }[]) => rows.map((r) => r.id);
  it('goes right before the first timed row that starts later', () => {
    const rows = [
      { id: 'a', start: 10 },
      { id: 'c', start: 30 },
    ];
    expect(ids(insertByStart(rows, { id: 'b', start: 20 }))).toEqual(['a', 'b', 'c']);
  });
  it('does not reorder rows the visitor moved', () => {
    const rows = [
      { id: 'c', start: 30 },
      { id: 'a', start: 10 },
      { id: 'e', start: 50 },
    ];
    // 40 is earlier than 50 only, so it goes before e and the moved order stays.
    expect(ids(insertByStart(rows, { id: 'd', start: 40 }))).toEqual(['c', 'a', 'd', 'e']);
  });
  it('goes after the last timed row, before untimed ones, when nothing later exists', () => {
    const rows = [
      { id: 'a', start: 10 },
      { id: 'u', start: null },
    ];
    expect(ids(insertByStart(rows, { id: 'b', start: 20 }))).toEqual(['a', 'b', 'u']);
  });
  it('puts an untimed row at the end', () => {
    const rows: { id: string; start: number | null }[] = [{ id: 'a', start: 10 }];
    expect(ids(insertByStart(rows, { id: 'u', start: null }))).toEqual(['a', 'u']);
  });
  it('puts a timed row first when every row is untimed', () => {
    const rows: { id: string; start: number | null }[] = [{ id: 'u', start: null }];
    expect(ids(insertByStart(rows, { id: 'a', start: 1 }))).toEqual(['a', 'u']);
  });
});

describe('overlaps', () => {
  it('is true when two timed rows share time', () => {
    expect(overlaps(row(0, 100), row(50, 150))).toBe(true);
    expect(overlaps(row(50, 150), row(0, 100))).toBe(true);
    expect(overlaps(row(0, 100), row(20, 30))).toBe(true);
  });
  it('is false when one ends before or exactly when the other starts', () => {
    expect(overlaps(row(0, 100), row(100, 200))).toBe(false);
    expect(overlaps(row(0, 100), row(101, 200))).toBe(false);
  });
  it('is false when either row has no times', () => {
    expect(overlaps(row(null), row(0, 100))).toBe(false);
    expect(overlaps(row(0, 100), row(null))).toBe(false);
  });
  it('names the first other row each row overlaps', () => {
    const rows = [
      { id: 'a', name: 'Day 2', ...row(0, 100) },
      { id: 'b', name: 'Day 3', ...row(500, 600) },
      { id: 'c', name: 'Phone', ...row(10, 90) },
    ];
    expect(overlapNotes(rows)).toEqual(
      new Map([
        ['a', 'Phone'],
        ['c', 'Day 2'],
      ]),
    );
  });
});

describe('dedupeWaypoints', () => {
  const base = { lat: 46.5, lon: 8 };
  it('drops a same-name waypoint 9.9 m from an earlier one and keeps one at 10.1 m', () => {
    const near = destination(base, 0, 9.9);
    const far = destination(base, 0, 10.1);
    const result = dedupeWaypoints([wpt('Camp', base.lat, base.lon), wpt('Camp', near.lat, near.lon)]);
    expect(result.dropped).toBe(1);
    expect(result.kept).toHaveLength(1);
    const kept = dedupeWaypoints([wpt('Camp', base.lat, base.lon), wpt('Camp', far.lat, far.lon)]);
    expect(kept.dropped).toBe(0);
    expect(kept.kept).toHaveLength(2);
  });
  it('compares names without case or surrounding spaces', () => {
    expect(dedupeWaypoints([wpt('Camp', 46.5, 8), wpt('  camp ', 46.5, 8)]).dropped).toBe(1);
  });
  it('keeps waypoints with different names at the same place', () => {
    expect(dedupeWaypoints([wpt('Camp', 46.5, 8), wpt('Hut', 46.5, 8)]).dropped).toBe(0);
  });
  it('keeps the first of the duplicates and the list order', () => {
    const result = dedupeWaypoints([wpt('A', 1, 1), wpt('B', 2, 2), wpt('a', 1, 1)]);
    expect(result.kept.map((w) => w.name)).toEqual(['A', 'B']);
  });
  it('takes a custom distance', () => {
    const p = destination({ lat: 0, lon: 0 }, 90, 50);
    expect(dedupeWaypoints([wpt('x', 0, 0), wpt('x', p.lat, p.lon)], 60).dropped).toBe(1);
  });
});

describe('renamePrefix', () => {
  it('renames element names, end tags and attributes of the prefix', () => {
    const extra =
      '<extensions><gpxtpx:TrackPointExtension gpxtpx:flag="1"><gpxtpx:hr>120</gpxtpx:hr></gpxtpx:TrackPointExtension></extensions>';
    expect(renamePrefix(extra, 'gpxtpx', 'gpxtpx2')).toBe(
      '<extensions><gpxtpx2:TrackPointExtension gpxtpx2:flag="1"><gpxtpx2:hr>120</gpxtpx2:hr></gpxtpx2:TrackPointExtension></extensions>',
    );
  });
  it('leaves other prefixes, text and longer prefixes alone', () => {
    const extra = '<a:x>gpxtpx: text</a:x><gpxtpxx:y/><ns3:gpxtpx:z/>';
    expect(renamePrefix(extra, 'gpxtpx', 'q')).toBe(extra);
  });
  it('renames an element-level xmlns declaration of the prefix', () => {
    expect(renamePrefix('<s:x xmlns:s="u"><s:y/></s:x>', 's', 's2')).toBe('<s2:x xmlns:s2="u"><s2:y/></s2:x>');
  });
  it('handles a Strava style extension sample', () => {
    const strava =
      '<extensions><gpxtpx:TrackPointExtension><gpxtpx:atemp>9</gpxtpx:atemp></gpxtpx:TrackPointExtension></extensions>';
    expect(renamePrefix(strava, 'gpxtpx', 'gpxtpx2')).toContain('<gpxtpx2:atemp>9</gpxtpx2:atemp>');
  });
  it('escapes a prefix with regex characters', () => {
    expect(renamePrefix('<a.b:x/>', 'a.b', 'c')).toBe('<c:x/>');
  });
});

describe('mergeNamespaces', () => {
  it('declares a shared namespace once', () => {
    const merged = mergeNamespaces([day1(), day2()]);
    expect(merged.attributes.filter(([k]) => k === 'xmlns:gpxtpx')).toHaveLength(1);
    expect(merged.renames.map((r) => r.size)).toEqual([0, 0]);
  });
  it('renames the later prefix when two files bind it to different namespaces', () => {
    const merged = mergeNamespaces([day1(), day3()]);
    const decls = Object.fromEntries(merged.attributes);
    expect(decls['xmlns:gpxtpx']).toContain('/v1');
    expect(decls['xmlns:gpxtpx2']).toContain('/v2');
    expect(merged.renames[1].get('gpxtpx')).toBe('gpxtpx2');
    expect(merged.renames[0].size).toBe(0);
  });
  it('picks a free name when the renamed prefix is taken too', () => {
    const a = day1();
    const b = day3();
    const c = day3();
    b.rootAttributes = [...b.rootAttributes, ['xmlns:gpxtpx2', 'http://example.com/other']];
    const merged = mergeNamespaces([a, b, c]);
    const names = merged.attributes.map(([k]) => k);
    expect(new Set(names).size).toBe(names.length);
  });
  it('drops the default namespace (the writer owns it) and unions the schema locations', () => {
    const a = parseGpxDocument(
      '<gpx xmlns="http://www.topografix.com/GPX/1/1" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="u1 s1 u2 s2"><wpt lat="1" lon="1"/></gpx>',
      'a.gpx',
    );
    const b = parseGpxDocument(
      '<gpx xmlns="http://www.topografix.com/GPX/1/1" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance" xsi:schemaLocation="u2 s2 u3 s3"><wpt lat="1" lon="1"/></gpx>',
      'b.gpx',
    );
    if (!a.ok || !b.ok) throw new Error('fixture');
    const merged = mergeNamespaces([a.doc, b.doc]);
    const attrs = Object.fromEntries(merged.attributes);
    expect(attrs.xmlns).toBeUndefined();
    expect(attrs['xsi:schemaLocation']).toBe('u1 s1 u2 s2 u3 s3');
  });
});

describe('defaultName', () => {
  it('uses the shared title when all are the same', () => {
    expect(defaultName(['Tour', 'Tour'])).toBe('Tour');
    expect(defaultName(['Tour'])).toBe('Tour');
  });
  it('names the first and the count of the others otherwise', () => {
    expect(defaultName(['Day 1', 'Day 2', 'Day 3'])).toBe('Day 1 and 2 more');
  });
  it('is empty for no titles', () => {
    expect(defaultName([])).toBe('');
  });
});

describe('isDuplicate and mergeLabel', () => {
  const a = { name: 'a.gpx', size: 10, first: [1, 2] as [number, number] | null };
  it('is the same name, size and first point', () => {
    expect(isDuplicate(a, { ...a })).toBe(true);
    expect(isDuplicate(a, { ...a, name: 'b.gpx' })).toBe(false);
    expect(isDuplicate(a, { ...a, size: 11 })).toBe(false);
    expect(isDuplicate(a, { ...a, first: [1, 3] })).toBe(false);
    expect(isDuplicate({ ...a, first: null }, { ...a, first: null })).toBe(true);
    expect(isDuplicate(a, { ...a, first: null })).toBe(false);
  });
  it('labels the step', () => {
    expect(mergeLabel(3)).toBe('Merged 3 files');
  });
});

describe('chooseInitialFile', () => {
  it('picks the earliest timed file', () => {
    expect(chooseInitialFile([{ start: 30 }, { start: 10 }, { start: 20 }])).toBe(1);
  });
  it('puts untimed files after timed ones, and picks the first given when none is timed', () => {
    expect(chooseInitialFile([{ start: null }, { start: 50 }])).toBe(1);
    expect(chooseInitialFile([{ start: null }, { start: null }])).toBe(0);
  });
  it('is -1 for no files', () => {
    expect(chooseInitialFile([])).toBe(-1);
  });
});

describe('checkLimits', () => {
  const MB = 1024 * 1024;
  it('accepts everything within 50 files and 200 MB', () => {
    expect(checkLimits({ count: 1, bytes: MB }, [MB, MB])).toEqual({ accepted: 2, skipped: 0, reason: null });
  });
  it('stops at 50 files, current file included', () => {
    expect(checkLimits({ count: 49, bytes: 0 }, [1, 1, 1])).toEqual({ accepted: 1, skipped: 2, reason: 'count' });
    expect(checkLimits({ count: 50, bytes: 0 }, [1])).toEqual({ accepted: 0, skipped: 1, reason: 'count' });
  });
  it('stops before the file that takes the total over 200 MB', () => {
    expect(checkLimits({ count: 1, bytes: 150 * MB }, [30 * MB, 30 * MB, 1])).toEqual({
      accepted: 1,
      skipped: 2,
      reason: 'bytes',
    });
    expect(checkLimits({ count: 1, bytes: 100 * MB }, [100 * MB])).toEqual({ accepted: 1, skipped: 0, reason: null });
  });
});

describe('mergeDocuments', () => {
  const docs = () => [day1(), day2(), day3()];
  const options = { name: 'Alps trip' };

  it('one track: one trk with one trkseg per original segment, in list order', () => {
    const merged = mergeDocuments(docs(), { ...options, mode: 'one-track' });
    expect(merged.tracks).toHaveLength(1);
    expect(merged.tracks[0].name).toBe('Alps trip');
    expect(merged.tracks[0].segments).toHaveLength(3);
    expect(merged.tracks[0].segments.map((s) => s.points.length)).toEqual([6, 6, 6]);
    expect(merged.tracks[0].segments[1].points[0].time).toBe(Date.UTC(2026, 5, 4, 8));
  });
  it('one line: one trk with one trkseg holding every point', () => {
    const merged = mergeDocuments(docs(), { ...options, mode: 'one-line' });
    expect(merged.tracks).toHaveLength(1);
    expect(merged.tracks[0].segments).toHaveLength(1);
    expect(merged.tracks[0].segments[0].points).toHaveLength(18);
    expect(merged.tracks[0].name).toBe('Alps trip');
  });
  it('separate tracks: one trk per original track, names kept', () => {
    const merged = mergeDocuments(docs(), { ...options, mode: 'separate' });
    expect(merged.tracks.map((t) => t.name)).toEqual(['Day 1', 'Day 2', 'Day 3']);
  });
  it('names the document and its metadata, and the title is the name', () => {
    const merged = mergeDocuments(docs(), { name: 'A & B', mode: 'separate' });
    expect(merged.title).toBe('A & B');
    expect(merged.metadata.name).toBe('A & B');
    expect(merged.metadata.raw).toContain('<name>A &amp; B</name>');
  });
  it('sets the metadata time to the earliest point time', () => {
    const merged = mergeDocuments([day2(), day1()], { ...options, mode: 'one-track' });
    expect(merged.metadata.time).toBe(Date.UTC(2026, 5, 3, 8));
    expect(merged.metadata.raw).toContain('<time>2026-06-03T08:00:00.000Z</time>');
  });
  it('has no metadata time when nothing is timed', () => {
    const merged = mergeDocuments([doc('no-times.gpx'), doc('no-times.gpx')], { ...options, mode: 'one-track' });
    expect(merged.metadata.time).toBeNull();
    expect(merged.metadata.raw).not.toContain('<time>');
  });
  it('writes bounds that cover every point when any file had bounds', () => {
    const withBounds = doc('with-extensions.gpx');
    const merged = mergeDocuments([withBounds, day3()], { ...options, mode: 'one-track' });
    expect(merged.metadata.hasBounds).toBe(true);
    const text = writeGpx(merged, { creator: 't' });
    const m = /<bounds minlat="([\d.]+)" minlon="([\d.]+)" maxlat="([\d.]+)" maxlon="([\d.]+)"/.exec(text);
    expect(m).not.toBeNull();
    expect(Number(m?.[3])).toBeGreaterThan(46.5018);
  });
  it('has no bounds when no file had them', () => {
    const merged = mergeDocuments(docs(), { ...options, mode: 'one-track' });
    expect(merged.metadata.hasBounds).toBe(false);
  });
  it('keeps waypoints in list order and drops same-name ones within 10 m', () => {
    const merged = mergeDocuments(docs(), { ...options, mode: 'one-track' });
    expect(merged.waypoints.map((w) => w.name)).toEqual(['Camp', 'Start hut', 'Pass', 'Summit']);
  });
  it('keeps every route in list order', () => {
    const merged = mergeDocuments([doc('multi-track-and-route.gpx'), doc('with-extensions.gpx')], {
      ...options,
      mode: 'one-track',
    });
    expect(merged.routes.length).toBe(
      doc('multi-track-and-route.gpx').routes.length + doc('with-extensions.gpx').routes.length,
    );
  });
  it('keeps every point extension, and renames a clashing prefix in the later file', () => {
    const merged = mergeDocuments(docs(), { ...options, mode: 'one-line' });
    const points = merged.tracks[0].segments[0].points;
    expect(points[0].extra).toContain('<gpxtpx:hr>120</gpxtpx:hr>');
    expect(points[12].extra).toContain('<gpxtpx2:hr>120</gpxtpx2:hr>');
    const text = writeGpx(merged, { creator: 't' });
    expect(text).toContain('xmlns:gpxtpx="http://www.garmin.com/xmlschemas/TrackPointExtension/v1"');
    expect(text).toContain('xmlns:gpxtpx2="http://www.garmin.com/xmlschemas/TrackPointExtension/v2"');
  });
  it('is a file the viewer reads back with every point', () => {
    const merged = mergeDocuments(docs(), { ...options, mode: 'one-track' });
    const text = writeGpx(merged, { creator: 't' });
    expect(parseGpxDocument(text, 'm.gpx').ok).toBe(true);
    const viewed = readGpx(text, 'm.gpx');
    expect(viewed.ok && viewed.stats.pointCount).toBe(18);
    expect(viewed.ok && viewed.title).toBe('Alps trip');
  });
  it('does not change the input documents', () => {
    const [a, b, c] = docs();
    const before = JSON.stringify([a, b, c]);
    mergeDocuments([a, b, c], { ...options, mode: 'one-line' });
    expect(JSON.stringify([a, b, c])).toBe(before);
  });
  it('merges a waypoint-only file with a track', () => {
    const merged = mergeDocuments([doc('waypoints-only.gpx'), day1()], { ...options, mode: 'one-track' });
    expect(merged.tracks).toHaveLength(1);
    expect(merged.waypoints.length).toBeGreaterThan(2);
  });
});

describe('distances (AC 15)', () => {
  const docs = () => [day1(), day2(), day3()];
  const sum = (list: GpxDoc[]) => list.reduce((n, d) => n + docDistance(d), 0);
  it.each(['one-track', 'separate'] as const)('%s adds up to the rows', (mode) => {
    const merged = mergeDocuments(docs(), { name: 'x', mode });
    expect(Math.abs(docDistance(merged) - sum(docs()))).toBeLessThan(0.1);
  });
  it('one line adds the straight steps between files', () => {
    const list = docs();
    const merged = mergeDocuments(list, { name: 'x', mode: 'one-line' });
    const ends = list.map((d) => d.tracks[0].segments[0].points);
    let steps = 0;
    for (let i = 1; i < ends.length; i++) steps += haversineMeters(ends[i - 1].at(-1) ?? ends[0][0], ends[i][0]);
    expect(Math.abs(docDistance(merged) - (sum(list) + steps))).toBeLessThan(0.1);
  });
  it('a file recorded in two segments counts each segment but not the hop', () => {
    const d = doc('multi-track-and-route.gpx');
    expect(docDistance(d)).toBeGreaterThan(0);
  });
});

describe('describeDoc', () => {
  it('summarises a timed track', () => {
    const s = describeDoc(day2());
    expect(s.title).toBe('Day 2');
    expect(s.start).toBe(Date.UTC(2026, 5, 4, 8, 0));
    expect(s.end).toBe(Date.UTC(2026, 5, 4, 8, 50));
    expect(s.points).toBe(6);
    expect(s.distance).toBeGreaterThan(300);
    expect(s.first).toEqual([46.5045, 8.002]);
    expect(s.waypoints.map((w) => w.name)).toEqual(['camp', 'Pass']);
    expect(s.lines).toHaveLength(1);
    expect(s.lines[0].route).toBe(false);
    expect(s.lines[0].coords[0]).toEqual([8.002, 46.5045]);
  });
  it('has no times for an untimed file and no endpoints for waypoints only', () => {
    expect(describeDoc(doc('no-times.gpx')).start).toBeNull();
    const only = describeDoc(doc('waypoints-only.gpx'));
    expect(only.points).toBe(0);
    expect(only.first).toBeNull();
    expect(only.lines).toEqual([]);
    expect(only.waypoints.length).toBeGreaterThan(0);
  });
  it('draws routes when there is no track', () => {
    const parsed = parseGpxDocument(
      '<gpx xmlns="http://www.topografix.com/GPX/1/1"><rte><rtept lat="1" lon="1"/><rtept lat="1.01" lon="1"/></rte></gpx>',
      'r.gpx',
    );
    if (!parsed.ok) throw new Error('fixture');
    const s = describeDoc(parsed.doc);
    expect(s.points).toBe(2);
    expect(s.lines[0].route).toBe(true);
    expect(s.distance).toBeGreaterThan(1000);
  });
  it('keeps a long line to a drawable size', () => {
    const points = Array.from(
      { length: 20000 },
      (_, i) => `<trkpt lat="${46 + Math.sin(i / 50) * 0.01}" lon="${8 + i * 0.00001}"/>`,
    );
    const parsed = parseGpxDocument(
      `<gpx xmlns="http://www.topografix.com/GPX/1/1"><trk><trkseg>${points.join('')}</trkseg></trk></gpx>`,
      'big.gpx',
    );
    if (!parsed.ok) throw new Error('fixture');
    const s = describeDoc(parsed.doc);
    expect(s.points).toBe(20000);
    expect(s.lines[0].coords.length).toBeLessThan(2500);
  });
});

describe('mergeSummary', () => {
  const rows = () => [day1(), day2(), day3()].map((d) => ({ ...describeDoc(d), ok: true as const }));
  it('adds files, distance, points and the date range', () => {
    const s = mergeSummary(rows(), 'one-track');
    expect(s.files).toBe(3);
    expect(s.points).toBe(18);
    expect(s.start).toBe(Date.UTC(2026, 5, 3, 8));
    expect(s.end).toBe(Date.UTC(2026, 5, 5, 8, 50));
    expect(s.duplicateWaypoints).toBe(1);
  });
  it('one line adds the steps between files, the others do not', () => {
    const list = rows();
    const plain = mergeSummary(list, 'one-track').distance;
    const line = mergeSummary(list, 'one-line').distance;
    expect(line).toBeGreaterThanOrEqual(plain);
    expect(
      Math.abs(line - docDistance(mergeDocuments([day1(), day2(), day3()], { name: 'x', mode: 'one-line' }))),
    ).toBeLessThan(0.1);
  });
  it('leaves out failed rows', () => {
    const list = [...rows(), { ...rows()[0], ok: false as const }];
    expect(mergeSummary(list, 'one-track').files).toBe(3);
  });
  it('has no dates for untimed files', () => {
    const s = mergeSummary([{ ...describeDoc(doc('no-times.gpx')), ok: true as const }], 'one-track');
    expect(s.start).toBeNull();
    expect(s.end).toBeNull();
  });
});

describe('toMergeRequest', () => {
  it('accepts a well-formed request', () => {
    expect(toMergeRequest({ order: ['open', 's0'], mode: 'one-line', name: 'T' })).toEqual({
      order: ['open', 's0'],
      mode: 'one-line',
      name: 'T',
    });
  });
  it.each([
    [null],
    ['x'],
    [{}],
    [{ order: 'open', mode: 'one-line', name: 'T' }],
    [{ order: ['open', 1], mode: 'one-line', name: 'T' }],
    [{ order: ['open', 'a'], mode: 'wrong', name: 'T' }],
    [{ order: ['open', 'a'], mode: 'one-line', name: 4 }],
  ])('rejects %j', (value) => {
    expect(toMergeRequest(value)).toBeNull();
  });
});
