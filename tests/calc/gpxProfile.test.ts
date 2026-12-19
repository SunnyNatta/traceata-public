import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { readRouteProfile } from '../../src/lib/calc/gpxProfile';
import { toblerHoursProfile } from '../../src/lib/calc/hiking';

const fixture = (name: string) => readFileSync(`tests/fixtures/gpx/${name}`, 'utf8');

describe('readRouteProfile', () => {
  it('fills distance, climb, descent and the profile from a hike with elevation', () => {
    const r = readRouteProfile(fixture('day-hike.gpx'), 'day-hike.gpx');
    if (!r.ok) throw new Error(r.reason);
    expect(r.title).toBe('Morning hike');
    expect(r.distanceMeters).toBeGreaterThan(0);
    expect(r.climbMeters).toBeGreaterThan(0);
    expect(r.climbMeters).toBeCloseTo(795, 0);
    expect(r.descentMeters).toBe(0);
    expect(r.distance).toHaveLength(r.ele.length);
    expect(r.distance[r.distance.length - 1]).toBeCloseTo(r.distanceMeters, 3);
    expect(toblerHoursProfile(r.distance, r.ele)).toBeGreaterThan(0);
  });

  it('leaves the climb null when the file has no elevation', () => {
    const r = readRouteProfile(fixture('no-elevation.gpx'), 'no-elevation.gpx');
    if (!r.ok) throw new Error(r.reason);
    expect(r.distanceMeters).toBeGreaterThan(0);
    expect(r.climbMeters).toBeNull();
    expect(r.descentMeters).toBeNull();
  });

  it('names the failure for a file that is not GPX', () => {
    expect(readRouteProfile(fixture('not-gpx.kml'), 'x.kml')).toEqual({ ok: false, reason: 'not-gpx' });
  });

  it('names the failure for a broken file', () => {
    expect(readRouteProfile(fixture('broken.gpx'), 'broken.gpx')).toMatchObject({ ok: false });
  });

  it('refuses a file with no route to walk', () => {
    expect(readRouteProfile(fixture('waypoints-only.gpx'), 'w.gpx')).toEqual({ ok: false, reason: 'no-route' });
  });

  it('refuses a single point as no route', () => {
    expect(readRouteProfile(fixture('single-point.gpx'), 's.gpx')).toEqual({ ok: false, reason: 'no-route' });
  });
});
