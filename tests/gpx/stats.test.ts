import { describe, expect, it } from 'vitest';
import { parseGpx } from '../../src/scripts/gpx/parse';
import { haversineMeters, lineDistance, tripStats } from '../../src/scripts/gpx/stats';
import { fixture, GPX_FIXTURES } from './fixtures';

describe('tripStats fixtures (the numbers must not move; they equal the app import)', () => {
  it.each(GPX_FIXTURES)('%s keeps its numbers', (name) => {
    const stats = tripStats(parseGpx(fixture(name), name).fixes);
    expect(stats).toMatchSnapshot();
  });
});

describe('tripStats rules', () => {
  const at = (lat: number, ele: number | null, time: number | null) => ({ lat, lon: 0, ele, time });

  it('ignores climb steps under the 3 m noise floor', () => {
    const s = tripStats([at(0, 100, null), at(0.001, 102, null), at(0.002, 106, null)]);
    expect(s.elevationGainMeters).toBe(4);
  });
  it('has no elevation when every point is 0 m or missing', () => {
    expect(tripStats([at(0, null, null), at(0.001, 0, null)]).hasElevation).toBe(false);
  });
  it('uses times only when every point has one', () => {
    expect(tripStats([at(0, 1, 0), at(0.001, 1, null)]).hasTime).toBe(false);
    expect(tripStats([at(0, 1, 0), at(0.001, 1, 60_000)]).elapsedSeconds).toBe(60);
  });
  it('measures a degree of latitude as about 111 km', () => {
    expect(haversineMeters({ lat: 0, lon: 0 }, { lat: 1, lon: 0 })).toBeCloseTo(111_195, -2);
  });
  it('adds up a line distance', () => {
    expect(lineDistance([at(0, null, null), at(1, null, null), at(2, null, null)])).toBeCloseTo(222_390, -2);
  });
});
