import { describe, expect, it } from 'vitest';
import { parseGpxDocument, type GpxDoc } from '../../src/scripts/gpx/document';
import { trackPoints } from '../../src/scripts/gpx/points';
import {
  cutsByDay,
  cutsByDistance,
  cutsByGap,
  dayKey,
  defaultSplitBy,
  GAP_OPTIONS,
  keepLabel,
  MAX_CUTS,
  MAX_PARTS,
  nearestPart,
  nearestPointIndex,
  normaliseCuts,
  partLines,
  partName,
  partRanges,
  partSuffix,
  partSummary,
  planSplit,
  splitDocument,
  splitToFiles,
  toKeepRequest,
  toSplitSettings,
  zoneChoices,
  type SplitSettings,
} from '../../src/scripts/gpx/split';
import { writeGpx } from '../../src/scripts/gpx/write';
import { fixture } from './fixtures';

function load(name: string): { doc: GpxDoc; points: ReturnType<typeof trackPoints> } {
  const parsed = parseGpxDocument(fixture(name), name);
  if (!parsed.ok) throw new Error(parsed.reason);
  return { doc: parsed.doc, points: trackPoints(parsed.doc) };
}
const settings = (over: Partial<SplitSettings> = {}): SplitSettings => ({
  by: 'day',
  zone: { kind: 'offset', minutes: 120 },
  gapMs: 3_600_000,
  parts: 2,
  cuts: [],
  copyWaypoints: false,
  ...over,
});
const at = (iso: string) => Date.parse(iso);
const times = (...isos: string[]) => Float64Array.from(isos.map(at));
const covered = (ranges: { from: number; to: number }[]) => ranges.flatMap((r) => [r.from, r.to]);

describe('dayKey', () => {
  it('reads the date in a fixed offset', () => {
    expect(dayKey(at('2026-05-14T22:30:00Z'), { kind: 'offset', minutes: 120 })).toBe('2026-05-15');
    expect(dayKey(at('2026-05-14T21:59:00Z'), { kind: 'offset', minutes: 120 })).toBe('2026-05-14');
    expect(dayKey(at('2026-05-14T01:00:00Z'), { kind: 'offset', minutes: -180 })).toBe('2026-05-13');
  });
  it('reads the date in a named zone, including half-hour zones', () => {
    expect(dayKey(at('2026-05-14T18:29:00Z'), { kind: 'iana', name: 'Asia/Kolkata' })).toBe('2026-05-14');
    expect(dayKey(at('2026-05-14T18:30:00Z'), { kind: 'iana', name: 'Asia/Kolkata' })).toBe('2026-05-15');
  });
});

describe('cutsByDay', () => {
  it('cuts at each local midnight, at the first point of the new day', () => {
    const t = times('2026-05-14T20:00:00Z', '2026-05-14T21:59:00Z', '2026-05-14T22:00:00Z', '2026-05-15T05:00:00Z');
    expect(cutsByDay(t, { kind: 'offset', minutes: 120 })).toEqual([2]);
  });
  it('uses the zone chosen: the same instants cut elsewhere in another zone', () => {
    const t = times('2026-05-14T20:00:00Z', '2026-05-14T21:59:00Z', '2026-05-14T22:00:00Z');
    expect(cutsByDay(t, { kind: 'offset', minutes: 0 })).toEqual([]);
  });
  it('follows the clocks across the March change in Europe/Berlin', () => {
    // Berlin skips 02:00 to 03:00 on 2026-03-29 (01:00Z). Midnights are 23:00Z on the 28th and 22:00Z on the 29th.
    const t = times(
      '2026-03-28T22:59:00Z',
      '2026-03-28T23:00:00Z',
      '2026-03-29T00:59:00Z',
      '2026-03-29T01:00:00Z',
      '2026-03-29T21:59:00Z',
      '2026-03-29T22:00:00Z',
    );
    expect(cutsByDay(t, { kind: 'iana', name: 'Europe/Berlin' })).toEqual([1, 5]);
  });
  it('puts the same instants on different days either side of the date line', () => {
    const t = times('2026-05-14T10:30:00Z', '2026-05-14T11:30:00Z');
    expect(cutsByDay(t, { kind: 'iana', name: 'Pacific/Auckland' })).toEqual([]);
    expect(cutsByDay(t, { kind: 'iana', name: 'Pacific/Pago_Pago' })).toEqual([1]);
    expect(dayKey(t[0], { kind: 'iana', name: 'Pacific/Auckland' })).toBe('2026-05-14');
    expect(dayKey(t[0], { kind: 'iana', name: 'Pacific/Pago_Pago' })).toBe('2026-05-13');
  });
  it('ignores points without a time', () => {
    const t = Float64Array.from([at('2026-05-14T08:00:00Z'), NaN, at('2026-05-15T08:00:00Z')]);
    expect(cutsByDay(t, { kind: 'offset', minutes: 0 })).toEqual([2]);
  });
  it('finds the three days of the fixture', () => {
    const { points } = load('three-days.gpx');
    expect(cutsByDay(points.time, { kind: 'offset', minutes: 120 })).toEqual([22, 31]);
  });
});

describe('cutsByGap', () => {
  const t = times('2026-05-14T08:00:00Z', '2026-05-14T08:30:00Z', '2026-05-14T09:30:00Z', '2026-05-14T09:31:00Z');
  it('cuts where the time between two points is at least the gap', () => {
    expect(cutsByGap(t, 3_600_000)).toEqual([2]);
  });
  it('counts a gap of exactly the chosen length', () => {
    expect(cutsByGap(t, 30 * 60_000)).toEqual([1, 2]);
  });
  it('does not cut when the gap is a little shorter', () => {
    expect(cutsByGap(t, 3_600_001)).toEqual([]);
  });
  it('ignores points without a time', () => {
    expect(cutsByGap(Float64Array.from([0, NaN, 9e9]), 1000)).toEqual([]);
  });
  it('finds the 3 hour stop and the nights of the fixture', () => {
    const { points } = load('three-days.gpx');
    expect(cutsByGap(points.time, 2 * 3_600_000)).toEqual([13, 22, 31]);
  });
});

describe('cutsByDistance', () => {
  const cumulative = Float64Array.from([0, 10, 20, 30, 40]);
  it('cuts at the first point at or past each equal share', () => {
    expect(cutsByDistance(cumulative, 2)).toEqual([2]);
    expect(cutsByDistance(cumulative, 4)).toEqual([1, 2, 3]);
  });
  it('takes the first point at or past a share that falls between points', () => {
    expect(cutsByDistance(cumulative, 3)).toEqual([2, 3]);
  });
  it('gives no cuts for a track with no length', () => {
    expect(cutsByDistance(new Float64Array(3), 3)).toEqual([]);
  });
});

describe('normaliseCuts and partRanges', () => {
  it('sorts, drops duplicates and cuts outside the track', () => {
    expect(normaliseCuts([5, 2, 2, 0, 9, -1, 3.5], 9)).toEqual([2, 5]);
  });
  it('keeps the first and last point out of repeated cuts, which would make a one-point part', () => {
    expect(normaliseCuts([0, 1, 7, 8], 9, true)).toEqual([1, 7]);
  });
  it('starts a part at each cut when the cut point is not repeated', () => {
    expect(partRanges([3, 6], 9, { repeatCutPoint: false })).toEqual([
      { from: 0, to: 2 },
      { from: 3, to: 5 },
      { from: 6, to: 8 },
    ]);
  });
  it('ends one part and starts the next on the cut point when it is repeated', () => {
    expect(partRanges([3, 6], 9, { repeatCutPoint: true })).toEqual([
      { from: 0, to: 3 },
      { from: 3, to: 6 },
      { from: 6, to: 8 },
    ]);
  });
  it('is one part without cuts and none without points', () => {
    expect(partRanges([], 4, { repeatCutPoint: false })).toEqual([{ from: 0, to: 3 }]);
    expect(partRanges([], 0, { repeatCutPoint: false })).toEqual([]);
  });
  it('loses no point and repeats none when the cut point is not repeated', () => {
    const ranges = partRanges([2, 4, 7], 10, { repeatCutPoint: false });
    const seen = ranges.flatMap((r) => Array.from({ length: r.to - r.from + 1 }, (_, i) => r.from + i));
    expect(seen).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
  });
});

describe('planSplit', () => {
  it('splits the fixture into three days', () => {
    const { points } = load('three-days.gpx');
    const plan = planSplit(points, settings());
    expect(plan).toEqual({
      ok: true,
      ranges: [
        { from: 0, to: 21 },
        { from: 22, to: 30 },
        { from: 31, to: 39 },
      ],
    });
  });
  it('loses and repeats no point for Day and for Stops', () => {
    const { points } = load('three-days.gpx');
    for (const s of [settings(), settings({ by: 'stops', gapMs: 2 * 3_600_000 })]) {
      const plan = planSplit(points, s);
      if (!plan.ok) throw new Error('expected parts');
      const seen = plan.ranges.flatMap((r) => Array.from({ length: r.to - r.from + 1 }, (_, i) => r.from + i));
      expect(seen).toEqual(Array.from({ length: points.count }, (_, i) => i));
    }
  });
  it('repeats the cut point once for Equal parts and for Points I choose', () => {
    const { points } = load('three-days.gpx');
    for (const s of [settings({ by: 'equal', parts: 3 }), settings({ by: 'points', cuts: [10, 25] })]) {
      const plan = planSplit(points, s);
      if (!plan.ok) throw new Error('expected parts');
      expect(plan.ranges).toHaveLength(3);
      expect(plan.ranges[0].to).toBe(plan.ranges[1].from);
      expect(plan.ranges[1].to).toBe(plan.ranges[2].from);
      expect(plan.ranges[0].from).toBe(0);
      expect(plan.ranges[2].to).toBe(points.count - 1);
    }
  });
  it('asks for times where Day and Stops need them', () => {
    const { points } = load('no-times.gpx');
    expect(planSplit(points, settings())).toEqual({ ok: false, reason: 'needs-times' });
    expect(planSplit(points, settings({ by: 'stops' }))).toEqual({ ok: false, reason: 'needs-times' });
  });
  it('says there is nothing to split when the settings make one part', () => {
    const { points } = load('three-days.gpx');
    expect(planSplit(points, settings({ by: 'stops', gapMs: 30 * 3_600_000 }))).toEqual({
      ok: false,
      reason: 'nothing',
    });
    expect(planSplit(points, settings({ by: 'points', cuts: [] }))).toEqual({ ok: false, reason: 'nothing' });
  });
  it('refuses more than 100 parts and says how many it would make', () => {
    const count = 400;
    const time = Float64Array.from({ length: count }, (_, i) => i * 86_400_000);
    const points = {
      count,
      lon: new Float64Array(count),
      lat: new Float64Array(count),
      time,
      cumulative: Float64Array.from({ length: count }, (_, i) => i),
      segmentStarts: [0],
      hasTimes: true,
      hasElevation: false,
    };
    expect(planSplit(points, settings({ zone: { kind: 'offset', minutes: 0 } }))).toEqual({
      ok: false,
      reason: 'too-many',
      count: 400,
    });
    expect(MAX_PARTS).toBe(100);
  });
  it('accepts exactly 100 parts', () => {
    const count = 100;
    const points = {
      count,
      lon: new Float64Array(count),
      lat: new Float64Array(count),
      time: Float64Array.from({ length: count }, (_, i) => i * 86_400_000),
      cumulative: Float64Array.from({ length: count }, (_, i) => i),
      segmentStarts: [0],
      hasTimes: true,
      hasElevation: false,
    };
    const plan = planSplit(points, settings({ zone: { kind: 'offset', minutes: 0 } }));
    expect(plan.ok && plan.ranges.length).toBe(100);
  });
});

describe('names', () => {
  const day = { kind: 'day', time: at('2026-05-14T08:00:00Z'), zone: { kind: 'offset', minutes: 120 } } as const;
  it('names a day by weekday and date in the chosen zone', () => {
    expect(partName('Alps week', day)).toBe('Alps week – Thu, 14 May 2026');
  });
  it('names a day in a named zone across midnight', () => {
    const late = {
      kind: 'day',
      time: at('2026-05-14T23:30:00Z'),
      zone: { kind: 'iana', name: 'Europe/Berlin' },
    } as const;
    expect(partName('Ride', late)).toBe('Ride – Fri, 15 May 2026');
  });
  it('numbers the other parts', () => {
    expect(partName('Ride', { kind: 'part', index: 2, count: 3 })).toBe('Ride – part 2 of 3');
  });
  it('suffixes a day with its ISO date in the chosen zone', () => {
    expect(partSuffix(day, 3)).toBe('day-2026-05-14');
  });
  it('suffixes parts with two digits, three past 99', () => {
    expect(partSuffix({ kind: 'part', index: 3, count: 12 }, 12)).toBe('part-03');
    expect(partSuffix({ kind: 'part', index: 3, count: 100 }, 100)).toBe('part-003');
    expect(partSuffix({ kind: 'part', index: 99, count: 99 }, 99)).toBe('part-99');
  });
  it('labels a kept part', () => {
    expect(keepLabel(2, 5)).toBe('Kept part 2 of 5');
  });
});

describe('zoneChoices and defaults', () => {
  it('offers the file zone first when the file names one', () => {
    const [file, device] = zoneChoices(120, 'Europe/Berlin');
    expect(file).toEqual({
      id: 'file',
      label: "The file's time zone (GMT+2)",
      zone: { kind: 'offset', minutes: 120 },
    });
    expect(device).toEqual({
      id: 'device',
      label: "This device's time zone (Europe/Berlin)",
      zone: { kind: 'iana', name: 'Europe/Berlin' },
    });
  });
  it('offers only the device zone when the file names none', () => {
    expect(zoneChoices(null, 'Europe/Berlin').map((c) => c.id)).toEqual(['device']);
  });
  it('lists the gaps with one hour as the default', () => {
    expect(GAP_OPTIONS.map((g) => g.label)).toEqual(['15 min', '30 min', '1 hour', '2 hours', '4 hours', '8 hours']);
    expect(GAP_OPTIONS.find((g) => g.default)?.ms).toBe(3_600_000);
  });
  it('starts on Day when the file has times and on Equal parts when it has none', () => {
    expect(defaultSplitBy(true)).toBe('day');
    expect(defaultSplitBy(false)).toBe('equal');
  });
});

describe('summaries and lines', () => {
  it('sums a part: distance, duration and points', () => {
    const { points } = load('three-days.gpx');
    const s = partSummary(points, { from: 22, to: 30 });
    expect(s.count).toBe(9);
    expect(s.durationMs).toBe(2 * 3_600_000);
    expect(s.meters).toBeCloseTo(points.cumulative[30] - points.cumulative[22], 6);
  });
  it('has no duration without times', () => {
    const { points } = load('no-times.gpx');
    expect(partSummary(points, { from: 0, to: 2 }).durationMs).toBeNull();
  });
  it('draws a part as lines that break where a segment starts', () => {
    const { points } = load('three-days.gpx');
    const lines = partLines(points, { from: 10, to: 16 });
    expect(lines.map((l) => l.length)).toEqual([3, 4]);
  });
  it('thins long parts but keeps the first and last point', () => {
    const { points } = load('three-days.gpx');
    const [line] = partLines(points, { from: 22, to: 30 }, 4);
    expect(line.length).toBeLessThanOrEqual(5);
    expect(line[0]).toEqual([points.lon[22], points.lat[22]]);
    expect(line[line.length - 1]).toEqual([points.lon[30], points.lat[30]]);
  });
});

describe('nearestPointIndex', () => {
  const lon = Float64Array.from([0, 1, 2]);
  const lat = Float64Array.from([0, 0, 0]);
  it('finds the closest point to a press', () => {
    expect(nearestPointIndex(lon, lat, 1.2, 0.3)).toBe(1);
    expect(nearestPointIndex(lon, lat, 5, 0)).toBe(2);
  });
  it('measures across the date line', () => {
    expect(nearestPointIndex(Float64Array.from([179.9, 0]), Float64Array.from([0, 0]), -179.9, 0)).toBe(0);
  });
  it('is -1 for no points', () => {
    expect(nearestPointIndex(new Float64Array(0), new Float64Array(0), 0, 0)).toBe(-1);
  });
});

describe('nearestPart', () => {
  const points = { lon: Float64Array.from([0, 1, 1, 2]), lat: new Float64Array(4) };
  const ranges = [
    { from: 0, to: 1 },
    { from: 1, to: 3 },
  ];
  it('picks the part with the closest point', () => {
    expect(nearestPart({ lat: 0, lon: 1.9 }, points, ranges)).toBe(1);
    expect(nearestPart({ lat: 0, lon: 0.1 }, points, ranges)).toBe(0);
  });
  it('gives a tie to the earlier part, as on a repeated cut point', () => {
    expect(nearestPart({ lat: 0, lon: 1 }, points, ranges)).toBe(0);
  });
});

describe('splitDocument', () => {
  const { doc, points } = load('three-days.gpx');
  const plan = planSplit(points, settings());
  if (!plan.ok) throw new Error('fixture must split');
  const names = plan.ranges.map((_, i) => `Alps week – day ${i + 1}`);
  const parts = splitDocument(doc, plan.ranges, { names, copyWaypoints: false, points });

  it('makes one document per range, with the part name as its title', () => {
    expect(parts).toHaveLength(3);
    expect(parts.map((p) => p.title)).toEqual(names);
  });
  it('keeps the track fields and writes the part name on every track', () => {
    for (const [i, p] of parts.entries()) {
      expect(p.tracks).toHaveLength(1);
      expect(p.tracks[0]).toMatchObject({ name: names[i], type: 'hiking' });
    }
  });
  it('keeps the segments that have points, cut where the part starts', () => {
    expect(parts[0].tracks[0].segments.map((s) => s.points.length)).toEqual([13, 9]);
    expect(parts[1].tracks[0].segments.map((s) => s.points.length)).toEqual([9]);
  });
  it('shares the point objects with the original, extensions and all', () => {
    expect(parts[1].tracks[0].segments[0].points[0]).toBe(doc.tracks[0].segments[1].points[9]);
    expect(parts[1].tracks[0].segments[0].points[0].extra).toContain('gpxtpx:hr');
  });
  it('keeps the root namespaces', () => {
    expect(parts[1].rootAttributes).toEqual(doc.rootAttributes);
  });
  it('writes the part name, first point time and bounds into the metadata', () => {
    const text = writeGpx(parts[1], { creator: 't' });
    expect(text).toContain('<name>Alps week – day 2</name>');
    expect(text).toMatch(/<time>2026-05-14T08:00:00\+02:00<\/time>\s*<bounds /);
    expect(parts[1].metadata.time).toBe(at('2026-05-14T06:00:00Z'));
    const first = parts[1].tracks[0].segments[0].points[0];
    expect(text).toContain(`minlat="${Number(first.lat.toFixed(7))}"`);
  });
  it('gives each waypoint to the part with the closest point', () => {
    expect(parts.map((p) => p.waypoints.map((w) => w.name))).toEqual([['Hut'], [], ['Pass']]);
  });
  it('copies every waypoint to every part when asked', () => {
    const all = splitDocument(doc, plan.ranges, { names, copyWaypoints: true, points });
    expect(all.map((p) => p.waypoints.length)).toEqual([2, 2, 2]);
  });
  it('keeps planned routes in part 1 only', () => {
    expect(parts.map((p) => p.routes.length)).toEqual([1, 0, 0]);
  });
  it('can make one part and still place waypoints against all of them', () => {
    const [third] = splitDocument(doc, plan.ranges, { names, copyWaypoints: false, points, select: 2 });
    expect(third.title).toBe(names[2]);
    expect(third.waypoints.map((w) => w.name)).toEqual(['Pass']);
  });
  it('builds metadata for a file that had none', () => {
    const bare = load('no-times.gpx');
    const [part] = splitDocument(bare.doc, [{ from: 0, to: 1 }], {
      names: ['P'],
      copyWaypoints: false,
      points: bare.points,
    });
    const text = writeGpx(part, { creator: 't' });
    expect(text).toContain('<name>P</name>');
    expect(text).toContain('<bounds ');
    expect(text).not.toContain('<time>');
  });
  it('writes a file that reads back as the same points', () => {
    const again = parseGpxDocument(writeGpx(parts[2], { creator: 't' }), 'x.gpx');
    expect(again.ok && trackPoints(again.doc).count).toBe(9);
  });
});

describe('splitToFiles', () => {
  const { doc } = load('three-days.gpx');
  it('names the files by day, in the order of the parts', () => {
    const files = splitToFiles(doc, settings(), 'test');
    expect(files?.map((f) => f.name)).toEqual([
      'Alps week-day-2026-05-13.gpx',
      'Alps week-day-2026-05-14.gpx',
      'Alps week-day-2026-05-15.gpx',
    ]);
    expect(files?.[1].text).toContain('<name>Alps week – Thu, 14 May 2026</name>');
  });
  it('names the other splits by part', () => {
    const files = splitToFiles(doc, settings({ by: 'equal', parts: 2 }), 'test');
    expect(files?.map((f) => f.name)).toEqual(['Alps week-part-01.gpx', 'Alps week-part-02.gpx']);
    expect(files?.[0].text).toContain('Alps week – part 1 of 2');
  });
  it('can make just one file', () => {
    const files = splitToFiles(doc, settings(), 'test', 1);
    expect(files?.map((f) => f.name)).toEqual(['Alps week-day-2026-05-14.gpx']);
  });
  it('returns null when the settings do not split the file or the part does not exist', () => {
    expect(splitToFiles(doc, settings({ by: 'points', cuts: [] }), 'test')).toBeNull();
    expect(splitToFiles(doc, settings(), 'test', 7)).toBeNull();
  });
  it('splits at the Berlin midnights of the night ride', () => {
    const night = load('night-ride-dst.gpx').doc;
    const files = splitToFiles(night, settings({ zone: { kind: 'iana', name: 'Europe/Berlin' } }), 'test');
    expect(files?.map((f) => f.name)).toEqual(['Night ride-day-2026-03-28.gpx', 'Night ride-day-2026-03-29.gpx']);
  });
});

describe('toSplitSettings and toKeepRequest', () => {
  it('accepts well-formed settings', () => {
    expect(toSplitSettings(settings({ by: 'points', cuts: [3, 9] }))).toEqual(settings({ by: 'points', cuts: [3, 9] }));
  });
  it('accepts a named zone that exists', () => {
    const s = settings({ zone: { kind: 'iana', name: 'Europe/Berlin' } });
    expect(toSplitSettings(s)).toEqual(s);
  });
  it.each([
    ['not an object', null],
    ['an unknown way', { ...settings(), by: 'week' }],
    ['a zone that does not exist', { ...settings(), zone: { kind: 'iana', name: 'Mars/Olympus' } }],
    ['an unknown zone kind', { ...settings(), zone: { kind: 'x' } }],
    ['a non-finite offset', { ...settings(), zone: { kind: 'offset', minutes: NaN } }],
    ['a zero gap', { ...settings(), gapMs: 0 }],
    ['one part', { ...settings(), parts: 1 }],
    ['21 parts', { ...settings(), parts: 21 }],
    ['a fractional part count', { ...settings(), parts: 2.5 }],
    ['a fractional cut', { ...settings(), cuts: [1.5] }],
    ['too many cuts', { ...settings(), cuts: Array.from({ length: MAX_CUTS + 1 }, (_, i) => i + 1) }],
    ['a text copy flag', { ...settings(), copyWaypoints: 'yes' }],
  ])('rejects %s', (_, value) => {
    expect(toSplitSettings(value)).toBeNull();
  });
  it('reads a keep request', () => {
    expect(toKeepRequest({ settings: settings(), keep: 1 })).toEqual({ settings: settings(), keep: 1 });
  });
  it.each([[null], [{ settings: settings() }], [{ settings: settings(), keep: -1 }], [{ settings: 1, keep: 0 }]])(
    'rejects the keep request %j',
    (value) => {
      expect(toKeepRequest(value)).toBeNull();
    },
  );
});

describe('ranges cover helpers', () => {
  it('covers the whole track from first to last', () => {
    const { points } = load('three-days.gpx');
    const plan = planSplit(points, settings({ by: 'equal', parts: 4 }));
    if (!plan.ok) throw new Error('parts');
    const edges = covered(plan.ranges);
    expect(edges[0]).toBe(0);
    expect(edges[edges.length - 1]).toBe(points.count - 1);
  });
});
