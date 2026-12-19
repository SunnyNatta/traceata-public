import { describe, expect, it } from 'vitest';
import { parseGpxDocument } from '../../src/scripts/gpx/document';
import {
  ACTIVITY_LIMIT_KMH,
  beforeAfter,
  cleanLabel,
  cleanedRuns,
  cleanMask,
  differenceText,
  differs,
  figureText,
  findDuplicates,
  findSpikes,
  findStops,
  isEdgeSpike,
  isOutAndBack,
  isSpeedSpike,
  offTrackMeters,
  reduceMask,
  ruleCounts,
  spikeDescriptions,
  toCleanSettings,
  toleranceText,
  type CleanPoints,
  type CleanSettings,
} from '../../src/scripts/gpx/clean';
import { trackPoints } from '../../src/scripts/gpx/points';
import { tripStats } from '../../src/scripts/gpx/stats';
import { fixture } from './fixtures';

const M = 1 / 111_320; // degrees of latitude per metre
const mps = (kmh: number) => kmh / 3.6;

type Row = { north: number; east?: number; t?: number };
/** Points as metres north and east of a base, with a time in seconds (none = no time). */
function line(rows: Row[], segmentStarts: number[] = [0]): CleanPoints {
  const lat0 = 47;
  const k = 1 / (111_320 * Math.cos((lat0 * Math.PI) / 180));
  return {
    count: rows.length,
    lat: Float64Array.from(rows, (r) => lat0 + r.north * M),
    lon: Float64Array.from(rows, (r) => 8 + (r.east ?? 0) * k),
    time: Float64Array.from(rows, (r) => (r.t === undefined ? NaN : r.t * 1000)),
    segmentStarts,
  };
}
/** A walk straight north, one point every `step` metres and `every` seconds. */
const walk = (n: number, step = 2, every = 1, timed = true): Row[] =>
  Array.from({ length: n }, (_, i) => ({ north: i * step, t: timed ? i * every : undefined }));
const insert = (rows: Row[], at: number, extra: Row[]) => [...rows.slice(0, at), ...extra, ...rows.slice(at)];
const flagged = (mask: Uint8Array) => [...mask].flatMap((v, i) => (v === 1 ? [i] : []));
const sp = (n: Row) => ({ lat: 47 + n.north * M, lon: 8, time: n.t === undefined ? NaN : n.t * 1000 });
const OFF: CleanSettings = {
  spikes: false,
  activity: 'foot',
  stops: false,
  stopRadius: 10,
  duplicates: false,
  budget: null,
};

describe('isSpeedSpike', () => {
  const limit = mps(ACTIVITY_LIMIT_KMH.cycling);
  it('flags a point reached and left too fast when the straight way past it is slow', () => {
    expect(isSpeedSpike(sp({ north: 0, t: 0 }), sp({ north: 400, t: 1 }), sp({ north: 4, t: 2 }), limit)).toBe(true);
  });
  it('does not flag a steady fast stretch: the straight way past is as fast', () => {
    const a = sp({ north: 0, t: 0 });
    const b = sp({ north: 15, t: 1 });
    const c = sp({ north: 30, t: 2 });
    expect(isSpeedSpike(a, b, c, mps(ACTIVITY_LIMIT_KMH.foot))).toBe(false);
  });
  it('depends on the activity: a 20 m side-step at 6 m/s is a spike on foot, not cycling', () => {
    const prev = { lat: 47, lon: 8, time: 0 };
    const k = 1 / (111_320 * Math.cos((47 * Math.PI) / 180));
    const side = { lat: 47 + 6 * M, lon: 8 + 20 * k, time: 1000 };
    const next = { lat: 47 + 12 * M, lon: 8, time: 2000 };
    expect(isSpeedSpike(prev, side, next, mps(ACTIVITY_LIMIT_KMH.foot))).toBe(true);
    expect(isSpeedSpike(prev, side, next, mps(ACTIVITY_LIMIT_KMH.cycling))).toBe(false);
  });
  it('needs a time on all three points', () => {
    expect(isSpeedSpike(sp({ north: 0, t: 0 }), sp({ north: 400 }), sp({ north: 4, t: 2 }), limit)).toBe(false);
  });
  it('cannot judge points with no time between them', () => {
    expect(isSpeedSpike(sp({ north: 0, t: 0 }), sp({ north: 400, t: 0 }), sp({ north: 4, t: 2 }), limit)).toBe(false);
    expect(isSpeedSpike(sp({ north: 0, t: 0 }), sp({ north: 400, t: 1 }), sp({ north: 4, t: 1 }), limit)).toBe(false);
  });
});

describe('isOutAndBack', () => {
  const at = (north: number) => sp({ north });
  it('flags a point far from both neighbours that are close to each other', () => {
    expect(isOutAndBack(at(0), at(400), at(8))).toBe(true);
  });
  it('is false inside 50 m of a neighbour, however sharp the turn: a pier U-turn', () => {
    expect(isOutAndBack(at(0), at(40), at(0))).toBe(false);
    expect(isOutAndBack(at(0), at(300), at(280))).toBe(false);
  });
  it('is false when the point is only 4 times or less as far as the neighbours are apart', () => {
    expect(isOutAndBack(at(0), at(100), at(30))).toBe(false); // 100 and 70 vs 4 x 30 = 120
    expect(isOutAndBack(at(0), at(125), at(30))).toBe(false); // 125 and 95: 95 < 120
  });
  it('is true just over 4 times', () => {
    expect(isOutAndBack(at(0), at(130), at(20))).toBe(true); // 130 and 110 > 4 x 20 = 80
  });
  it('is true just over 50 m from both and false at exactly 50 m', () => {
    expect(isOutAndBack(at(0), at(51), at(0))).toBe(true);
    expect(isOutAndBack(at(0), at(50), at(0))).toBe(false);
  });
});

describe('isEdgeSpike', () => {
  const at = (north: number) => sp({ north });
  it('flags an end more than 500 m from its neighbour when that neighbour sits with the next point', () => {
    expect(isEdgeSpike(at(600), at(0), at(30))).toBe(true);
  });
  it('is false at 500 m or less', () => {
    expect(isEdgeSpike(at(500), at(0), at(30))).toBe(false);
  });
  it('is false when the neighbour is more than 50 m from the next point (the track really starts there)', () => {
    expect(isEdgeSpike(at(600), at(0), at(60))).toBe(false);
  });
});

describe('findSpikes', () => {
  const foot = mps(ACTIVITY_LIMIT_KMH.foot);
  it('finds one 400 m spike in a straight walk by speed', () => {
    const rows = insert(walk(40), 20, [{ north: 400, t: 19.5 }]);
    expect(flagged(findSpikes(line(rows), { limitMps: foot }))).toEqual([20]);
  });
  it('finds the same spike without times, by the out-and-back rule', () => {
    const rows = insert(walk(40, 2, 1, false), 20, [{ north: 400 }]);
    expect(flagged(findSpikes(line(rows), { limitMps: foot }))).toEqual([20]);
  });
  it('leaves a clean walk alone', () => {
    expect(flagged(findSpikes(line(walk(100)), { limitMps: foot }))).toEqual([]);
  });
  it('finds two spikes in a row: the second shows only once the first is gone (two passes)', () => {
    const rows = insert(walk(40, 5, 5, false), 20, [{ north: 300 }, { north: 2000 }]);
    const both = findSpikes(line(rows), { limitMps: foot });
    expect(flagged(both)).toEqual([20, 21]);
    expect(flagged(findSpikes(line(rows), { limitMps: foot, passes: 1 }))).toEqual([21]);
  });
  it('searches no more than the passes it is given', () => {
    const rows = insert(walk(40, 5, 5, false), 20, [{ north: 300 }, { north: 2000 }]);
    expect(flagged(findSpikes(line(rows), { limitMps: foot, passes: 0 }))).toEqual([]);
    expect(flagged(findSpikes(line(rows), { limitMps: foot, passes: 2 }))).toEqual([20, 21]);
  });
  it('flags a first point far from the rest, and a last one', () => {
    const rows = [{ north: 700 }, ...walk(30, 2, 1, false), { north: 700 }];
    expect(flagged(findSpikes(line(rows), { limitMps: foot }))).toEqual([0, 31]);
  });
  it('does not flag an end that is only a short way off, or a track that really starts far from its second point', () => {
    const near = [{ north: 300 }, ...walk(30, 2, 1, false)];
    expect(flagged(findSpikes(line(near), { limitMps: foot }))).toEqual([]);
    const farStart = [{ north: 0 }, { north: 2000 }, { north: 2100 }, { north: 2200 }, { north: 2300 }];
    expect(flagged(findSpikes(line(farStart), { limitMps: foot }))).toEqual([]);
  });
  it('judges each segment on its own, never across the gap between them', () => {
    const a = walk(20, 2, 1, false);
    const b = walk(20, 2, 1, false).map((r) => ({ north: r.north + 5000 }));
    expect(flagged(findSpikes(line([...a, ...b], [0, 20]), { limitMps: foot }))).toEqual([]);
  });
  it('returns nothing for fewer than three points', () => {
    expect(flagged(findSpikes(line(walk(2)), { limitMps: foot }))).toEqual([]);
    expect(flagged(findSpikes(line([]), { limitMps: foot }))).toEqual([]);
  });
});

describe('offTrackMeters', () => {
  it('is the distance from a spike to the line between its kept neighbours', () => {
    const rows = [{ north: 0 }, { north: 10 }, { north: 20 }];
    const spike = new Uint8Array([0, 0, 0]);
    spike[1] = 1;
    const p = line([{ north: 0 }, { north: 10, east: 300 }, { north: 20 }]);
    expect(offTrackMeters(p, spike, 1)).toBeGreaterThan(299);
    expect(offTrackMeters(p, spike, 1)).toBeLessThan(301);
    expect(rows.length).toBe(3);
  });
  it('is the distance to the one neighbour at the end of a segment', () => {
    const p = line([{ north: 900 }, { north: 0 }, { north: 10 }]);
    const spike = new Uint8Array([1, 0, 0]);
    expect(offTrackMeters(p, spike, 0)).toBeCloseTo(900, -1);
  });
  it('skips neighbours that are spikes too', () => {
    const p = line([{ north: 0 }, { north: 300 }, { north: 600 }, { north: 5 }]);
    const spike = new Uint8Array([0, 1, 1, 0]);
    expect(offTrackMeters(p, spike, 1)).toBeCloseTo(300, -1);
  });
  it('is 0 for a lone point', () => {
    expect(offTrackMeters(line([{ north: 0 }]), new Uint8Array([1]), 0)).toBe(0);
  });
});

describe('findStops', () => {
  const cafe = (n: number, every = 1) =>
    Array.from({ length: n }, (_, i) => ({ north: (i % 3) - 1, east: (i % 2) - 0.5, t: 100 + i * every }));
  it('finds a 20-minute stop of 1,200 points as one cluster from its first to its last point', () => {
    const rows = [...walk(10, 25, 5), ...cafe(1200).map((r) => ({ ...r, north: r.north + 250, t: r.t })), ...walk(10)];
    const stops = findStops(line(rows), { radius: 10 });
    expect(stops).toEqual([{ first: 10, last: 1209 }]);
  });
  it('ignores a pause shorter than 60 s', () => {
    expect(findStops(line(cafe(59)), { radius: 10 })).toEqual([]);
  });
  it('takes a pause of exactly 60 s', () => {
    expect(findStops(line(cafe(61)), { radius: 10 })).toEqual([{ first: 0, last: 60 }]);
  });
  it('without times needs 5 points', () => {
    const still = (n: number) => Array.from({ length: n }, () => ({ north: 0 }));
    expect(findStops(line(still(4)), { radius: 10 })).toEqual([]);
    expect(findStops(line(still(5)), { radius: 10 })).toEqual([{ first: 0, last: 4 }]);
  });
  it('uses the radius around the first point of the run', () => {
    const rows = Array.from({ length: 80 }, (_, i) => ({ north: i < 40 ? 0 : 8, t: i * 2 }));
    expect(findStops(line(rows), { radius: 5 })).toEqual([
      { first: 0, last: 39 },
      { first: 40, last: 79 },
    ]);
    expect(findStops(line(rows), { radius: 10 })).toEqual([{ first: 0, last: 79 }]);
  });
  it('does not mistake a slow walk for a stop', () => {
    expect(findStops(line(walk(200, 2, 1)), { radius: 10 })).toEqual([]);
  });
  it('does not run across segments', () => {
    const rows = cafe(80);
    expect(findStops(line(rows, [0, 40]), { radius: 10 })).toEqual([]);
  });
  it('can use other thresholds', () => {
    expect(findStops(line(cafe(31)), { radius: 10, minSeconds: 30 })).toEqual([{ first: 0, last: 30 }]);
  });
});

describe('findDuplicates', () => {
  it('flags a point at the same place and time as the one before', () => {
    const rows = [
      { north: 0, t: 0 },
      { north: 5, t: 1 },
      { north: 5, t: 1 },
      { north: 10, t: 2 },
    ];
    expect(flagged(findDuplicates(line(rows)))).toEqual([2]);
  });
  it('keeps a point at the same place but another time', () => {
    expect(
      flagged(
        findDuplicates(
          line([
            { north: 0, t: 0 },
            { north: 0, t: 1 },
          ]),
        ),
      ),
    ).toEqual([]);
  });
  it('without times, the same place is enough', () => {
    expect(flagged(findDuplicates(line([{ north: 0 }, { north: 0 }, { north: 1 }])))).toEqual([1]);
  });
  it('treats a timed point and an untimed one at the same place as different', () => {
    expect(flagged(findDuplicates(line([{ north: 0, t: 0 }, { north: 0 }])))).toEqual([]);
  });
  it('flags a run of three copies twice', () => {
    expect(flagged(findDuplicates(line([{ north: 0 }, { north: 0 }, { north: 0 }])))).toEqual([1, 2]);
  });
  it('never compares across segments', () => {
    expect(flagged(findDuplicates(line([{ north: 0 }, { north: 0 }], [0, 1])))).toEqual([]);
  });
});

describe('cleanMask', () => {
  const rows = () => {
    const base = walk(60, 2, 1);
    const withSpike = insert(base, 30, [{ north: 500, t: 29.5 }]);
    return withSpike;
  };
  it('does nothing with every rule off', () => {
    const out = cleanMask(line(rows()), OFF);
    expect(flagged(out.mask.map((v) => 1 - v))).toEqual([]);
    expect(out.counts).toMatchObject({ spikes: 0, stops: 0, stopPoints: 0, duplicates: 0, removed: 0 });
    expect(out.tolerance).toBeNull();
  });
  it('removes the spike and counts it with its distance off the track', () => {
    const out = cleanMask(line(rows()), { ...OFF, spikes: true });
    expect(out.mask[30]).toBe(0);
    expect(out.counts.spikes).toBe(1);
    expect(out.counts.removed).toBe(1);
    expect(out.spikes.map((s) => s.index)).toEqual([30]);
    expect(out.spikes[0].offMeters).toBeGreaterThan(430);
  });
  it('keeps only the first and last point of a stop, and counts points and stops', () => {
    const rows2 = [
      ...walk(5, 25, 5),
      ...Array.from({ length: 100 }, (_, i) => ({ north: 125, t: 30 + i })),
      ...walk(5, 25, 5).map((r) => ({ north: 150 + r.north, t: 200 + (r.t ?? 0) })),
    ];
    const out = cleanMask(line(rows2), { ...OFF, stops: true });
    expect(out.counts).toMatchObject({ stops: 1, stopPoints: 98, removed: 98 });
    expect(out.mask[5]).toBe(1);
    expect(out.mask[104]).toBe(1);
    expect(out.mask[50]).toBe(0);
    expect(out.stops).toEqual([{ first: 5, last: 104, removed: 98 }]);
  });
  it('removes duplicates after the stop rule, so they are counted once', () => {
    const rows2 = Array.from({ length: 100 }, (_, i) => ({ north: 0, t: 30 + Math.floor(i / 2) * 3 }));
    const out = cleanMask(line(rows2), { ...OFF, stops: true, duplicates: true });
    expect(out.counts.stops).toBe(1);
    expect(out.counts.stopPoints + out.counts.duplicates).toBe(out.counts.removed);
  });
  it('finds spikes before stops, so a spike inside a stop does not cut it in two', () => {
    const rows2 = insert(
      Array.from({ length: 120 }, (_, i) => ({ north: 0, t: i })),
      60,
      [{ north: 600, t: 59.5 }],
    );
    const out = cleanMask(line(rows2), { ...OFF, spikes: true, stops: true, activity: 'foot' });
    expect(out.counts.spikes).toBe(1);
    expect(out.counts.stops).toBe(1);
    expect(out.stops[0]).toEqual({ first: 0, last: 120, removed: 119 - 1 });
  });
  it('reduces to the budget after the other rules, never past the ends', () => {
    const rows2 = Array.from({ length: 2000 }, (_, i) => ({ north: i * 3, east: Math.sin(i / 3) * 30 }));
    const out = cleanMask(line(rows2), { ...OFF, budget: 500 });
    expect(out.counts.reduceFrom).toBe(2000);
    expect(out.counts.reduceTo).toBeLessThanOrEqual(500);
    expect(out.mask[0]).toBe(1);
    expect(out.mask[1999]).toBe(1);
    expect(out.tolerance).toBeGreaterThan(1);
    expect(out.counts.removed).toBe(2000 - out.counts.reduceTo);
  });
  it('does not reduce a track already within the budget', () => {
    const out = cleanMask(line(walk(50)), { ...OFF, budget: 500 });
    expect(out.tolerance).toBeNull();
    expect(out.counts).toMatchObject({ removed: 0, reduceFrom: 50, reduceTo: 50 });
  });
  it('treats 200,000 points without a slow pass (the browser check holds the 300 ms bound)', () => {
    const n = 200_000;
    const big = line(Array.from({ length: n }, (_, i) => ({ north: i * 2, east: Math.sin(i / 50) * 20, t: i })));
    const start = performance.now();
    cleanMask(big, { ...OFF, spikes: true, stops: true, duplicates: true });
    // Coverage instrumentation makes this several times slower than the page; this only catches a quadratic rule.
    expect(performance.now() - start).toBeLessThan(1500);
  });
});

describe('reduceMask', () => {
  const wiggle = () => line(Array.from({ length: 3000 }, (_, i) => ({ north: i * 3, east: Math.sin(i / 3) * 30 })));
  it.each([500, 1000, 2000])('fits %i points', (budget) => {
    const p = wiggle();
    const out = reduceMask(p, new Uint8Array(p.count).fill(1), budget);
    expect(out.mask.reduce((a, b) => a + b, 0)).toBeLessThanOrEqual(budget);
    expect(out.epsilon).toBeGreaterThan(0);
  });
  it('a smaller budget needs a larger tolerance', () => {
    const p = wiggle();
    const all = new Uint8Array(p.count).fill(1);
    expect(reduceMask(p, all, 500).epsilon ?? 0).toBeGreaterThan(reduceMask(p, all, 2000).epsilon ?? 0);
  });
  it('keeps the ends of every segment', () => {
    const p = line(
      Array.from({ length: 1000 }, (_, i) => ({ north: i * 3 + (i >= 500 ? 5000 : 0), east: Math.sin(i / 3) * 30 })),
      [0, 500],
    );
    const out = reduceMask(p, new Uint8Array(p.count).fill(1), 100);
    for (const i of [0, 499, 500, 999]) expect(out.mask[i]).toBe(1);
  });
  it('never brings back a point the rules removed', () => {
    const p = wiggle();
    const mask = new Uint8Array(p.count).fill(1);
    mask[10] = 0;
    expect(reduceMask(p, mask, 500).mask[10]).toBe(0);
  });
  it('leaves a track within the budget as it is', () => {
    const p = line(walk(50));
    const all = new Uint8Array(p.count).fill(1);
    expect(reduceMask(p, all, 500)).toEqual({ mask: all, epsilon: null });
  });
});

describe('beforeAfter', () => {
  const fix = (north: number, t: number | null, ele: number | null = null) => ({
    lat: 47 + north * M,
    lon: 8,
    ele,
    time: t,
  });
  const before = [fix(0, 0, 0), fix(500, 1000, 40), fix(10, 2000, 10), fix(20, 3000, 20)];
  const after = [fix(0, 0, 0), fix(10, 2000, 10), fix(20, 3000, 20)];
  it('counts points, distance, max speed and climb for both versions', () => {
    const r = beforeAfter(before, after);
    expect(r.points).toEqual({ before: 4, after: 3 });
    expect(r.distance.before).toBeGreaterThan(r.distance.after ?? 0);
    expect(r.distance.after).toBeCloseTo(tripStats(after).distanceMeters, 5);
    expect(r.maxSpeed.after).toBeLessThan(r.maxSpeed.before ?? 0);
    expect(r.climb.after).toBe(tripStats(after).elevationGainMeters);
  });
  it('has no max speed without times and no climb without elevation', () => {
    const r = beforeAfter([fix(0, null), fix(5, null)], [fix(0, null)]);
    expect(r.maxSpeed).toEqual({ before: null, after: null });
    expect(r.climb).toEqual({ before: null, after: null });
  });
  it('knows a change of more than 1 percent', () => {
    expect(differs(100, 98.9)).toBe(true);
    expect(differs(100, 99)).toBe(false);
    expect(differs(100, 100.5)).toBe(false);
    expect(differs(0, 0)).toBe(false);
    expect(differs(0, 5)).toBe(true);
    expect(differs(null, 5)).toBe(false);
    expect(differs(5, null)).toBe(false);
  });
});

describe('cleanLabel', () => {
  const none = { spikes: 0, stops: 0, stopPoints: 0, duplicates: 0, reduceFrom: 0, reduceTo: 0, removed: 0 };
  it('lists what was removed', () => {
    expect(cleanLabel({ ...none, spikes: 6, duplicates: 412 })).toBe('Removed 6 spikes, 412 duplicates');
  });
  it('is singular for one', () => {
    expect(cleanLabel({ ...none, spikes: 1, duplicates: 1 })).toBe('Removed 1 spike, 1 duplicate');
  });
  it('names stops and the reduction', () => {
    expect(cleanLabel({ ...none, stops: 2, stopPoints: 1500, reduceFrom: 5000, reduceTo: 2000 })).toBe(
      'Merged 2 stops, reduced to 2,000 points',
    );
  });
  it('says Removed for spikes and duplicates, Merged for stops, Reduced for the cut', () => {
    expect(cleanLabel({ ...none, spikes: 2, stops: 1, reduceFrom: 3000, reduceTo: 500 })).toBe(
      'Removed 2 spikes, merged 1 stop, reduced to 500 points',
    );
  });
  it('does not say reduced when the track already fit', () => {
    expect(cleanLabel({ ...none, reduceFrom: 300, reduceTo: 300 })).toBe('Cleaned');
  });
  it('has a plain label when nothing changed', () => {
    expect(cleanLabel(none)).toBe('Cleaned');
  });
});

describe('toleranceText', () => {
  it('says under 1 m at the smallest tolerance', () => {
    expect(toleranceText(1, 'metric')).toBe('Keeps every turn wider than about <1 m.');
    expect(toleranceText(1, 'imperial')).toBe('Keeps every turn wider than about <3 ft.');
  });
  it('rounds a larger tolerance', () => {
    expect(toleranceText(16, 'metric')).toBe('Keeps every turn wider than about 16 m.');
    expect(toleranceText(16, 'imperial')).toBe('Keeps every turn wider than about 52 ft.');
  });
});

describe('spikeDescriptions', () => {
  const p = line(walk(10, 100, 10));
  it('names a spike by its clock time when the file has times, and puts the distance off the track in the popup', () => {
    const withDistance = { ...p, cumulative: new Float64Array(p.count) };
    const d = spikeDescriptions([{ index: 3, offMeters: 412 }], withDistance, 'metric', 0);
    expect(d[0].name).toMatch(/^Spike removed at \d\d:\d\d$/);
    expect(d[0].popup).toMatch(/^Spike removed · 412 m off the track · \d\d:\d\d$/);
  });
  it('names a spike by the distance along the track without times', () => {
    const p2 = {
      ...p,
      time: new Float64Array(p.count).fill(NaN),
      cumulative: Float64Array.from({ length: p.count }, (_, i) => i * 100),
    };
    const d = spikeDescriptions([{ index: 3, offMeters: 412 }], p2, 'metric', null);
    expect(d[0].name).toBe('Spike removed at 300 m');
    expect(d[0].popup).toBe('Spike removed · 412 m off the track');
  });
});

describe('toCleanSettings', () => {
  const ok = { ...OFF, spikes: true, activity: 'cycling', stopRadius: 25, budget: 2000 };
  it('accepts well-formed settings', () => {
    expect(toCleanSettings(ok)).toEqual(ok);
  });
  it.each([
    ['not an object', 5],
    ['null', null],
    ['unknown activity', { ...ok, activity: 'rocket' }],
    ['a radius that is not offered', { ...ok, stopRadius: 7 }],
    ['a budget that is not offered', { ...ok, budget: 123 }],
    ['a flag that is not a boolean', { ...ok, spikes: 'yes' }],
  ])('rejects %s', (_name, value) => {
    expect(toCleanSettings(value)).toBeNull();
  });
  it('accepts no budget', () => {
    expect(toCleanSettings({ ...ok, budget: null })).toMatchObject({ budget: null });
  });
});

describe('the city-spikes fixture', () => {
  const CLEAN_DISTANCE = 11_961.54576859238;
  const doc = () => {
    const parsed = parseGpxDocument(fixture('city-spikes.gpx'), 'city-spikes.gpx');
    if (!parsed.ok) throw new Error('fixture');
    return parsed.doc;
  };
  const settings: CleanSettings = { ...OFF, spikes: true, activity: 'cycling', duplicates: true };
  it('removes the 6 spikes and the 3 duplicates', () => {
    const out = cleanMask(trackPoints(doc()), settings);
    expect(out.counts).toMatchObject({ spikes: 6, duplicates: 3 });
  });
  it('comes out within 0.5 percent of the clean ride, under the cycling limit', () => {
    const points = trackPoints(doc());
    const out = cleanMask(points, settings);
    const fixes = [];
    for (let i = 0; i < points.count; i++) {
      if (out.mask[i] === 1) fixes.push({ lat: points.lat[i], lon: points.lon[i], ele: null, time: points.time[i] });
    }
    const stats = tripStats(fixes);
    expect(Math.abs(stats.distanceMeters - CLEAN_DISTANCE) / CLEAN_DISTANCE).toBeLessThan(0.005);
    expect(stats.maxSpeedMetersPerSecond).toBeLessThan(ACTIVITY_LIMIT_KMH.cycling / 3.6);
  });
  it('without cleaning the distance is far off', () => {
    const points = trackPoints(doc());
    const total = points.cumulative[points.count - 1];
    expect(total).toBeGreaterThan(CLEAN_DISTANCE * 1.2);
  });
});

describe('the long-stop fixture', () => {
  it('merges the 20-minute stop to its first and last point, keeping its duration', () => {
    const parsed = parseGpxDocument(fixture('long-stop.gpx'), 'long-stop.gpx');
    if (!parsed.ok) throw new Error('fixture');
    const points = trackPoints(parsed.doc);
    const out = cleanMask(points, { ...OFF, stops: true, stopRadius: 5 });
    expect(out.counts).toMatchObject({ stops: 1, stopPoints: 1198 });
    const stop = out.stops[0];
    expect((points.time[stop.last] - points.time[stop.first]) / 1000).toBe(1199);
  });
});

describe('cleanedRuns', () => {
  it('draws the kept points of each segment as one line, joined across removed points', () => {
    const p = line(walk(6, 10, 1, false), [0, 4]);
    const mask = Uint8Array.from([1, 0, 1, 1, 1, 1]);
    const runs = cleanedRuns(p, mask);
    expect(runs.map((r) => r.length)).toEqual([3, 2]);
    expect(runs[0][1]).toEqual([p.lon[2], p.lat[2]]);
  });
  it('leaves out a segment with nothing kept', () => {
    const p = line(walk(4, 10, 1, false), [0, 2]);
    expect(cleanedRuns(p, Uint8Array.from([1, 1, 0, 0]))).toHaveLength(1);
  });
});

describe('ruleCounts', () => {
  it('words each count, singular and plural', () => {
    const counts = {
      spikes: 1,
      stops: 1,
      stopPoints: 1198,
      duplicates: 412,
      reduceFrom: 5000,
      reduceTo: 2000,
      removed: 0,
    };
    expect(ruleCounts(counts)).toEqual({
      spikes: '1 spike',
      stops: '1,198 points in 1 stop',
      duplicates: '412 duplicates',
      reduce: '5,000 \u2192 2,000 points',
    });
    expect(ruleCounts({ ...counts, spikes: 0, stops: 3, stopPoints: 1 }).spikes).toBe('0 spikes');
    expect(ruleCounts({ ...counts, stops: 3, stopPoints: 1 }).stops).toBe('1 point in 3 stops');
  });
});

describe('figureText and differenceText', () => {
  it.each([
    ['points', 489, 'metric', '489'],
    ['points', 12_000, 'metric', '12,000'],
    ['distance', 12_400, 'metric', '12.4 km'],
    ['distance', 12_400, 'imperial', '7.71 mi'],
    ['maxSpeed', 10, 'metric', '36.0 km/h'],
    ['climb', 100, 'imperial', '328 ft'],
  ] as const)('shows %s %d in %s as %s', (kind, value, units, text) => {
    expect(figureText(kind, value, units)).toBe(text);
  });
  it('shows a dash for a figure the file cannot give', () => {
    expect(figureText('maxSpeed', null, 'metric')).toBe('\u2014');
  });
  it('writes the change with a true minus or a plus', () => {
    expect(differenceText('distance', 24_800, 12_400, 'metric')).toBe('\u221212.4 km');
    expect(differenceText('points', 489, 480, 'metric')).toBe('\u22129');
    expect(differenceText('climb', 10, 13, 'metric')).toBe('+3 m');
  });
  it('writes no change when a figure is missing', () => {
    expect(differenceText('climb', null, 5, 'metric')).toBe('');
  });
});
