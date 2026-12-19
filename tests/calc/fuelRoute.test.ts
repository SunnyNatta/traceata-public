import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { readFuelRoute } from '../../src/lib/calc/fuelRoute';
import { pointAtDistance } from '../../src/lib/calc/fuel';
import { parseGpx } from '../../src/scripts/gpx/parse';
import { tripStats } from '../../src/scripts/gpx/stats';

const fixture = (name: string) => readFileSync(`tests/fixtures/gpx/${name}`, 'utf8');

describe('readFuelRoute', () => {
  it('gives the title, the distance from the trip stats and the joined points', () => {
    const text = fixture('day-hike.gpx');
    const r = readFuelRoute(text, 'day-hike.gpx');
    if (!r.ok) throw new Error(r.reason);
    const gpx = parseGpx(text, 'day-hike.gpx');
    expect(r.title).toBe('Morning hike');
    expect(r.distanceMeters).toBeCloseTo(tripStats(gpx.fixes).distanceMeters, 6);
    expect(r.lon).toHaveLength(gpx.fixes.length);
    expect(r.cumulative[r.cumulative.length - 1]).toBeCloseTo(r.distanceMeters, 6);
    expect(r.cumulative[0]).toBe(0);
  });

  it('finds a point on the route at half its length', () => {
    const r = readFuelRoute(fixture('day-hike.gpx'), 'day-hike.gpx');
    if (!r.ok) throw new Error(r.reason);
    const mid = pointAtDistance(r.cumulative, r.lon, r.lat, r.distanceMeters / 2000);
    expect(mid).not.toBeNull();
  });

  it('joins several tracks and routes in file order, as the viewer does', () => {
    const text = fixture('multi-track-and-route.gpx');
    const r = readFuelRoute(text, 'm.gpx');
    if (!r.ok) throw new Error(r.reason);
    expect(r.lon).toHaveLength(parseGpx(text, 'm.gpx').fixes.length);
  });

  it('thins the drawn line but keeps both ends', () => {
    const r = readFuelRoute(fixture('day-hike.gpx'), 'day-hike.gpx');
    if (!r.ok) throw new Error(r.reason);
    expect(r.line.length).toBeLessThanOrEqual(r.lon.length);
    expect(r.line[0]).toEqual([r.lon[0], r.lat[0]]);
    expect(r.line[r.line.length - 1]).toEqual([r.lon[r.lon.length - 1], r.lat[r.lat.length - 1]]);
  });

  it('thins a long route to at most 4000 line points, ends kept', () => {
    const pts = Array.from({ length: 10_001 }, (_, i) => `<trkpt lat="${40 + i / 100000}" lon="-100"/>`).join('');
    const gpx = `<gpx version="1.1" creator="t" xmlns="http://www.topografix.com/GPX/1/1"><trk><trkseg>${pts}</trkseg></trk></gpx>`;
    const r = readFuelRoute(gpx, 'long.gpx');
    if (!r.ok) throw new Error(r.reason);
    expect(r.lon).toHaveLength(10_001);
    expect(r.line.length).toBeLessThanOrEqual(4001);
    expect(r.line[r.line.length - 1]).toEqual([-100, 40.1]);
  });

  it('names the failure for a file that is not GPX', () => {
    expect(readFuelRoute(fixture('not-gpx.kml'), 'x.kml')).toEqual({ ok: false, reason: 'not-gpx' });
  });
  it('names the failure for a broken file', () => {
    expect(readFuelRoute(fixture('broken.gpx'), 'b.gpx')).toMatchObject({ ok: false });
  });
  it('refuses a file with only places in it', () => {
    expect(readFuelRoute(fixture('waypoints-only.gpx'), 'w.gpx')).toEqual({ ok: false, reason: 'no-route' });
  });
  it('refuses a single point', () => {
    expect(readFuelRoute(fixture('single-point.gpx'), 's.gpx')).toEqual({ ok: false, reason: 'no-route' });
  });
});
