import { describe, expect, it } from 'vitest';
import { boundsOf, MAX_BYTES, readGpx, transferablesOf, type ViewerResult } from '../../src/scripts/gpx/read';
import { fixture } from './fixtures';

function read(name: string): ViewerResult {
  const r = readGpx(fixture(name), name);
  if (!r.ok) throw new Error(`${name}: ${r.reason}`);
  return r;
}

describe('readGpx failures', () => {
  it.each([
    ['not-gpx.kml', 'not-gpx'],
    ['broken.gpx', 'unreadable'],
  ] as const)('%s fails as %s', (name, reason) => {
    expect(readGpx(fixture(name), name)).toEqual({ ok: false, reason });
  });
  it('fails as empty when there is nothing to show', () => {
    expect(readGpx('<gpx></gpx>', 'e.gpx')).toEqual({ ok: false, reason: 'empty' });
  });
  it('knows the 100 MB limit', () => {
    expect(MAX_BYTES).toBe(100 * 1024 * 1024);
  });
});

describe('a day hike', () => {
  const r = read('day-hike.gpx');
  it('keeps the title and stats', () => {
    expect(r.title).toBe('Morning hike');
    expect(r.stats.hasTime).toBe(true);
    expect(r.stats.hasElevation).toBe(true);
  });
  it('gives every line vertex arrays of one length', () => {
    const v = r.lines[0].vertices;
    const n = v.lon.length;
    expect(n).toBeGreaterThan(1);
    expect([v.lat.length, v.progress.length, v.speed.length, v.ele.length]).toEqual([n, n, n, n]);
  });
  it('has progress rising from 0 to 1', () => {
    const p = r.lines[0].vertices.progress;
    expect(p[0]).toBe(0);
    expect(p[p.length - 1]).toBeCloseTo(1, 5);
    for (let i = 1; i < p.length; i++) expect(p[i]).toBeGreaterThanOrEqual(p[i - 1]);
  });
  it('has finite smoothed speeds and elevations', () => {
    const v = r.lines[0].vertices;
    expect(Array.from(v.speed).every(Number.isFinite)).toBe(true);
    expect(Array.from(v.ele).every(Number.isFinite)).toBe(true);
    expect(v.speed[5]).toBeGreaterThan(0.5);
  });
  it('samples both charts within 600 points over one distance axis', () => {
    for (const c of [r.elevationChart, r.speedChart]) {
      expect(c).not.toBeNull();
      if (!c) continue;
      expect(c.distance.length).toBeLessThanOrEqual(600);
      expect(c.distance[0]).toBe(0);
      expect(c.distance[c.distance.length - 1]).toBeCloseTo(r.stats.distanceMeters, 3);
      expect([c.value.length, c.time.length, c.lon.length, c.lat.length]).toEqual(Array(4).fill(c.distance.length));
    }
  });
  it('has the elevation range of the stat card and a guessed scale', () => {
    expect(r.elevationRange).toEqual([r.stats.lowestMeters, r.stats.highestMeters]);
    expect(r.averageMovingSpeed).toBe(r.stats.averageSpeedMetersPerSecond);
  });
  it('has a start and a finish', () => {
    expect(r.pins.start).not.toBeNull();
    expect(r.pins.finish).not.toBeNull();
  });
});

describe('files without some data', () => {
  it('without times: no speed chart, NaN speeds, no offsets', () => {
    const r = read('no-times.gpx');
    expect(r.speedChart).toBeNull();
    expect(r.elevationChart).not.toBeNull();
    expect(Array.from(r.lines[0].vertices.speed).every(Number.isNaN)).toBe(true);
    expect(r.startOffsetMinutes).toBeNull();
  });
  it('without elevation: no elevation chart or range, NaN elevations', () => {
    const r = read('no-elevation.gpx');
    expect(r.elevationChart).toBeNull();
    expect(r.elevationRange).toBeNull();
    expect(Array.from(r.lines[0].vertices.ele).every(Number.isNaN)).toBe(true);
    expect(r.speedChart).not.toBeNull();
  });
  it('waypoints only: no lines or charts, bounds around the waypoints, no pins', () => {
    const r = read('waypoints-only.gpx');
    expect(r.lines).toEqual([]);
    expect(r.elevationChart).toBeNull();
    expect(r.speedChart).toBeNull();
    expect(r.pins).toEqual({ start: null, finish: null });
    expect(r.bounds).not.toBeNull();
    expect(r.waypoints).toHaveLength(3);
  });
  it('one point: a start ring only and equal bounds', () => {
    const r = read('single-point.gpx');
    expect(r.pins.start).not.toBeNull();
    expect(r.pins.finish).toBeNull();
    expect(r.bounds?.[0]).toBe(r.bounds?.[2]);
    expect(r.speedChart).toBeNull();
  });
});

describe('several lines', () => {
  const r = read('multi-track-and-route.gpx');
  it('lists three tracks and a route in file order with 5 waypoints', () => {
    expect(r.lines.map((l) => l.kind)).toEqual(['track', 'track', 'track', 'route']);
    expect(r.waypoints).toHaveLength(5);
  });
  it('gives the route no times', () => {
    expect(Array.from(r.lines[3].vertices.speed).every(Number.isNaN)).toBe(true);
  });
});

describe('a loop', () => {
  it('shows the flag only', () => {
    const r = read('loop.gpx');
    expect(r.pins.start).toBeNull();
    expect(r.pins.finish).not.toBeNull();
  });
});

describe('the date line', () => {
  const r = read('date-line.gpx');
  it('unwraps the longitudes so the line is continuous', () => {
    const lon = r.lines[0].vertices.lon;
    for (let i = 1; i < lon.length; i++) expect(Math.abs(lon[i] - lon[i - 1])).toBeLessThan(1);
    expect(Math.max(...lon)).toBeGreaterThan(180);
  });
  it('frames the short way, with east above 180', () => {
    const [west, , east] = r.bounds ?? [0, 0, 0, 0];
    expect(east).toBeGreaterThan(180);
    expect(east - west).toBeLessThan(2);
  });
});

describe('boundsOf', () => {
  it('is null for nothing', () => {
    expect(boundsOf([], [])).toBeNull();
  });
  it('keeps plain bounds when they are the narrower span', () => {
    expect(boundsOf([-10, 20], [1, 2])).toEqual([-10, 1, 20, 2]);
  });
  it('shifts across the date line when that is narrower', () => {
    expect(boundsOf([170, -170], [0, 5])).toEqual([170, 0, 190, 5]);
  });
});

describe('a flight', () => {
  it('guesses the water, snow and air scale', () => {
    expect(read('flight.gpx').guessedScale).toBe('water-snow-air');
  });
});

describe('a hike on foot', () => {
  it('guesses a scale from the average speed', () => {
    const r = read('day-hike.gpx');
    const kmh = r.averageMovingSpeed * 3.6;
    expect(r.guessedScale).toBe(kmh < 7 ? 'foot' : kmh < 30 ? 'cycling' : 'driving');
  });
});

describe('hostile names', () => {
  it('come through as plain text, unparsed', () => {
    const r = read('hostile-names.gpx');
    expect(r.waypoints[0].name).toBe('<img src=x onerror=alert(1)>');
    expect(r.lines[0].name).toBe('<i>Track</i>');
    expect(r.title).toBe('<i>Track</i>');
  });
});

describe('transferablesOf', () => {
  it('lists each typed array buffer once', () => {
    const r = read('day-hike.gpx');
    const list = transferablesOf(r);
    expect(list.length).toBe(5 + 5 + 5);
    expect(new Set(list).size).toBe(list.length);
  });
});

describe('boundsOf on a very long track', () => {
  it('handles 400,000 points without overflowing the call stack', () => {
    const lons = Array.from({ length: 400_000 }, (_, i) => 8 + i * 1e-6);
    const lats = Array.from({ length: 400_000 }, (_, i) => 46 + i * 1e-6);
    expect(boundsOf(lons, lats)).toEqual([8, 46, 8.399999, 46.399999]);
  });
});
