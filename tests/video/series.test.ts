import { describe, expect, it } from 'vitest';
import { parseGpx } from '../../src/scripts/gpx/parse';
import { tripStats } from '../../src/scripts/gpx/stats';
import { createEngine } from '../../src/scripts/workspace/engine';
import type { TrackSnapshot } from '../../src/scripts/workspace/protocol';
import { buildSeries } from '../../src/scripts/video/series';
import { fixture } from '../gpx/fixtures';

function trackOf(name: string): TrackSnapshot {
  const text = fixture(name);
  const result = createEngine().open(name, text, text.length);
  if (!result.ok) throw new Error(result.reason);
  return result.value.track;
}

/** A hand-made track: points `step` metres apart along a line, one every `dt` seconds. */
function line(
  count: number,
  options: { step?: number; dt?: number | null; ele?: (i: number) => number; breaks?: number[] } = {},
): TrackSnapshot {
  const { step = 10, dt = 10, ele, breaks = [] } = options;
  const cumulative = new Float64Array(count);
  for (let i = 1; i < count; i++) cumulative[i] = cumulative[i - 1] + step;
  return {
    lon: Float64Array.from({ length: count }, (_, i) => i * 0.0001),
    lat: new Float64Array(count),
    time: Float64Array.from({ length: count }, (_, i) => (dt === null ? NaN : 1_000_000 + i * dt * 1000)),
    ele: Float64Array.from({ length: count }, (_, i) => (ele ? ele(i) : NaN)),
    cumulative,
    segmentStarts: [0, ...breaks],
    hasTimes: dt !== null,
    hasElevation: ele !== undefined,
  };
}

describe('buildSeries on real files', () => {
  it.each(['day-hike.gpx', 'photo-walk.gpx'])('counts the same climb and time as the stats for %s', (name) => {
    const series = buildSeries(trackOf(name));
    const stats = tripStats(parseGpx(fixture(name), name).fixes);
    expect(series.climb?.at(-1)).toBeCloseTo(stats.elevationGainMeters, 6);
    expect(series.elapsed?.at(-1)).toBeCloseTo(stats.elapsedSeconds, 6);
    expect(series.distance.at(-1)).toBeCloseTo(stats.distanceMeters, 0);
  });
  it('leaves out time for a file without times and climb for one without elevation', () => {
    expect(buildSeries(trackOf('no-times.gpx')).elapsed).toBeNull();
    expect(buildSeries(trackOf('no-elevation.gpx')).climb).toBeNull();
  });
});

describe('climb', () => {
  it('ignores steps under 3 m and counts each step from the point before', () => {
    const heights = [0, 2, 4, 10, 8, 20];
    const series = buildSeries(line(6, { ele: (i) => heights[i] }));
    // 0→2 and 2→4 are noise (<3); 4→10 is +6; 10→8 is a descent of 2 (noise); 8→20 is +12.
    expect([...(series.climb ?? [])]).toEqual([0, 0, 0, 6, 6, 18]);
  });
});

describe('pace weights', () => {
  it('weighs a moving step by its time, at most 60 s', () => {
    const series = buildSeries(line(3, { step: 90, dt: 120 })); // 0.75 m/s
    expect([...series.pace]).toEqual([0, 60, 120]);
  });
  it('gives a still step no weight (under 0.3 m/s)', () => {
    const series = buildSeries(line(3, { step: 1, dt: 10 })); // 0.1 m/s everywhere: nothing counts
    // No step counts, so the route moves evenly by distance.
    expect([...series.pace]).toEqual([0, 1, 2]);
    const mixed = line(4, { step: 10, dt: 10 });
    mixed.cumulative = Float64Array.from([0, 10, 10.5, 20.5]); // the middle step: 0.5 m in 10 s
    expect([...buildSeries(mixed).pace]).toEqual([0, 10, 10, 20]);
  });
  it('gives nothing across a segment break', () => {
    const series = buildSeries(line(4, { step: 10, dt: 10, breaks: [2] }));
    expect([...series.pace]).toEqual([0, 10, 10, 20]);
  });
  it('moves evenly by distance without times, and still skips the break', () => {
    const series = buildSeries(line(4, { step: 10, dt: null, breaks: [2] }));
    expect([...series.pace]).toEqual([0, 10, 10, 20]);
  });
  it('never decreases and ends at its total', () => {
    const series = buildSeries(trackOf('day-hike.gpx'));
    for (let i = 1; i < series.pace.length; i++) expect(series.pace[i]).toBeGreaterThanOrEqual(series.pace[i - 1]);
    expect(series.pace.at(-1)).toBeGreaterThan(0);
  });
});
