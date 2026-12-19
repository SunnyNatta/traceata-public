import { describe, expect, it } from 'vitest';
import { cumulativeMeters, destination, haversineMeters } from '../../src/scripts/gpx/geo';

describe('geo', () => {
  it('moves a point by a bearing and distance, and the distance comes back', () => {
    const from = { lat: 46.5, lon: 8 };
    for (const bearing of [0, 45, 90, 180, 270, 359]) {
      const to = destination(from, bearing, 300);
      expect(haversineMeters(from, to)).toBeCloseTo(300, 1);
    }
  });
  it('goes north on bearing 0 and east on bearing 90', () => {
    const from = { lat: 10, lon: 20 };
    expect(destination(from, 0, 1000).lat).toBeGreaterThan(10);
    expect(destination(from, 0, 1000).lon).toBeCloseTo(20, 6);
    expect(destination(from, 90, 1000).lon).toBeGreaterThan(20);
  });
  it('keeps the longitude inside -180..180 across the date line', () => {
    const to = destination({ lat: 0, lon: 179.999 }, 90, 1000);
    expect(to.lon).toBeLessThan(0);
    expect(to.lon).toBeGreaterThanOrEqual(-180);
  });
  it('accumulates distance along points, starting at 0', () => {
    const pts = [
      { lat: 0, lon: 0 },
      { lat: 0, lon: 0.001 },
      { lat: 0, lon: 0.002 },
    ];
    const c = cumulativeMeters(pts);
    expect(c[0]).toBe(0);
    expect(c[2]).toBeCloseTo(haversineMeters(pts[0], pts[2]), 3);
    expect(c.length).toBe(3);
  });
  it('is empty for no points', () => {
    expect(cumulativeMeters([]).length).toBe(0);
  });
});
