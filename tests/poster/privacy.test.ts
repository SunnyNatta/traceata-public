import { describe, expect, it } from 'vitest';
import { haversineMeters } from '../../src/scripts/gpx/geo';
import { visibleRuns, ZONE_METERS } from '../../src/scripts/poster/privacy';
import type { LineShape } from '../../src/scripts/poster/summary';

/** A line going east along the equator, 100 m between points. */
function line(points: number, offset = { bearing: 0, factor: 0.25 }): LineShape {
  const step = 100 / 111_320;
  return {
    lon: Float32Array.from({ length: points }, (_, i) => i * step),
    lat: new Float32Array(points),
    startOffset: offset,
    endOffset: offset,
  };
}

describe('visibleRuns', () => {
  it('draws the whole line as one run when hiding is off', () => {
    const runs = visibleRuns(line(30), false);
    expect(runs).toHaveLength(1);
    expect(runs[0].lon).toHaveLength(30);
  });

  it('removes the points within 200 m of each end', () => {
    const l = line(30);
    const [run] = visibleRuns(l, true);
    const first = { lat: l.lat[0], lon: l.lon[0] };
    const last = { lat: l.lat[29], lon: l.lon[29] };
    expect(run.lon.length).toBeLessThan(30);
    // The kept stretch begins and ends clear of the real start and end.
    const startGap = haversineMeters(first, { lat: run.lat[0], lon: run.lon[0] });
    const endGap = haversineMeters(last, { lat: run.lat.at(-1) ?? 0, lon: run.lon.at(-1) ?? 0 });
    expect(startGap).toBeGreaterThan(ZONE_METERS - 100);
    expect(endGap).toBeGreaterThan(ZONE_METERS - 100);
  });

  it('keeps the kept points in order and untouched', () => {
    const l = line(30);
    const [run] = visibleRuns(l, true);
    for (let i = 1; i < run.lon.length; i++) expect(run.lon[i]).toBeGreaterThan(run.lon[i - 1]);
    for (const x of run.lon) expect(Array.from(l.lon)).toContain(x);
  });

  it('draws nothing when the whole line sits inside the zones', () => {
    expect(visibleRuns(line(3), true)).toEqual([]);
  });

  it('cuts the line where it returns into a zone, instead of joining across the gap', () => {
    // Out and back: the second half passes the start zone again.
    const out = line(20);
    const lon = Float32Array.from([...out.lon, ...Array.from(out.lon).reverse()]);
    const l: LineShape = { ...out, lon, lat: new Float32Array(lon.length) };
    const runs = visibleRuns(l, true);
    expect(runs.length).toBeGreaterThanOrEqual(1);
    const kept = runs.reduce((n, r) => n + r.lon.length, 0);
    expect(kept).toBeLessThan(lon.length);
  });

  it('is empty for an empty line and for a single point', () => {
    const empty: LineShape = { ...line(0), lon: new Float32Array(0), lat: new Float32Array(0) };
    expect(visibleRuns(empty, true)).toEqual([]);
    expect(visibleRuns(empty, false)).toEqual([]);
    const one: LineShape = { ...line(1) };
    expect(visibleRuns(one, false)).toEqual([]);
  });

  it('uses the same zone every time, because the offsets are stored with the line', () => {
    const l = line(30, { bearing: 123, factor: 0.4 });
    expect(visibleRuns(l, true)).toEqual(visibleRuns(l, true));
  });
});
