import { describe, expect, it } from 'vitest';
import {
  boundsOf,
  chooseProjection,
  equalEarth,
  fit,
  mercator,
  viewFor,
  WORLD_BOUNDS,
  type Box,
} from '../../src/scripts/poster/projection';

const box: Box = { x: 100, y: 50, width: 800, height: 600 };

describe('mercator', () => {
  it('puts the origin at zero', () => {
    const [x, y] = mercator(0, 0);
    expect(x).toBe(0);
    expect(y).toBeCloseTo(0, 12);
  });

  it('maps longitude to radians and latitude to the Mercator ordinate', () => {
    const [x, y] = mercator(90, 45);
    expect(x).toBeCloseTo(Math.PI / 2, 10);
    expect(y).toBeCloseTo(0.881373587, 6);
  });

  it('clamps latitude near the poles so it stays finite', () => {
    expect(Number.isFinite(mercator(0, 90)[1])).toBe(true);
    expect(mercator(0, 90)[1]).toBeCloseTo(mercator(0, 85.0511)[1], 3);
    expect(mercator(0, -90)[1]).toBeLessThan(0);
  });
});

describe('equalEarth', () => {
  it('has the origin at zero', () => {
    const [x, y] = equalEarth(0, 0);
    expect(x).toBeCloseTo(0, 12);
    expect(y).toBeCloseTo(0, 12);
  });

  it('matches the published width and pole height', () => {
    expect(equalEarth(180, 0)[0]).toBeCloseTo(2.70663, 4);
    expect(equalEarth(0, 90)[1]).toBeCloseTo(1.31732, 4);
    expect(equalEarth(0, -90)[1]).toBeCloseTo(-1.31732, 4);
  });

  it('narrows towards the poles', () => {
    expect(equalEarth(180, 80)[0]).toBeLessThan(equalEarth(180, 0)[0]);
  });
});

describe('boundsOf', () => {
  const of = (...points: [number, number][]) =>
    boundsOf(
      points.map(([lon]) => lon),
      points.map(([, lat]) => lat),
    );

  it('is null without points', () => {
    expect(boundsOf([], [])).toBeNull();
  });

  it('boxes points that do not cross the date line', () => {
    expect(of([10, 40], [14, 47], [12, 44])).toEqual({ west: 10, south: 40, east: 14, north: 47 });
  });

  it('goes the short way over the date line: east passes 180', () => {
    expect(of([178, -17], [-179, -16], [179.5, -18])).toEqual({ west: 178, south: -18, east: 181, north: -16 });
  });

  it('keeps a wide spread as a wide span', () => {
    const b = of([-120, 30], [10, 50], [140, -30]);
    expect(b).not.toBeNull();
    expect((b?.east ?? 0) - (b?.west ?? 0)).toBeLessThanOrEqual(360);
    expect((b?.east ?? 0) - (b?.west ?? 0)).toBeGreaterThan(180);
  });

  it('handles a single point and points on the edges of the globe', () => {
    expect(of([5, 5])).toEqual({ west: 5, south: 5, east: 5, north: 5 });
    const edge = of([180, 0], [-180, 10]);
    expect(edge?.north).toBe(10);
    expect((edge?.east ?? 0) - (edge?.west ?? 0)).toBeLessThan(1);
  });

  it('spans the world when the points go all the way round', () => {
    const lons = Array.from({ length: 72 }, (_, i) => -180 + i * 5);
    const b = boundsOf(
      lons,
      lons.map(() => 0),
    );
    expect((b?.east ?? 0) - (b?.west ?? 0)).toBeGreaterThan(300);
  });
});

describe('chooseProjection', () => {
  it('uses Mercator for a trip within a country', () => {
    expect(chooseProjection({ west: 10, south: 44, east: 14, north: 48 }, box)).toBe('mercator');
  });

  it('uses Equal Earth when the tracks span more than 180 degrees of longitude', () => {
    expect(chooseProjection({ west: -100, south: 0, east: 90.5, north: 10 }, box)).toBe('equal-earth');
  });

  it('keeps Mercator at exactly 180 degrees', () => {
    expect(chooseProjection({ west: -90, south: 20, east: 90, north: 30 }, box)).toBe('mercator');
  });

  it('uses Equal Earth when the fit would make the world narrower than the map area', () => {
    // 120 degrees of longitude but 160 of latitude: the height limits the scale, so the world is narrower than the box.
    expect(chooseProjection({ west: 0, south: -80, east: 120, north: 80 }, box)).toBe('equal-earth');
  });

  it('uses Equal Earth for the whole world', () => {
    expect(chooseProjection(WORLD_BOUNDS, box)).toBe('equal-earth');
  });
});

describe('fit', () => {
  const bounds = { west: 10, south: 44, east: 14, north: 48 };

  it('keeps the aspect ratio: a degree of longitude is as wide as the Mercator step it stands for', () => {
    const f = fit(bounds, box, 0.06, 'mercator');
    const [x1] = f.project(10, 46);
    const [x2] = f.project(11, 46);
    const [, y1] = f.project(12, 46);
    const [, y2] = f.project(12, 46 + 1);
    const dx = x2 - x1;
    const dy = y1 - y2;
    // 1 degree north is longer than 1 degree east at 46 degrees by 1 / cos(lat).
    expect(dy / dx).toBeCloseTo(1 / Math.cos((46.5 * Math.PI) / 180), 1);
  });

  it('puts the bounds inside the box with the padding, and centres them', () => {
    const f = fit(bounds, box, 0.06, 'mercator');
    const [left, bottom] = f.project(10, 44);
    const [right, top] = f.project(14, 48);
    const pad = 0.06 * Math.min(box.width, box.height);
    expect(left).toBeGreaterThanOrEqual(box.x + pad - 0.5);
    expect(right).toBeLessThanOrEqual(box.x + box.width - pad + 0.5);
    expect(top).toBeGreaterThanOrEqual(box.y + pad - 0.5);
    expect(bottom).toBeLessThanOrEqual(box.y + box.height - pad + 0.5);
    expect((left + right) / 2).toBeCloseTo(box.x + box.width / 2, 3);
    expect((top + bottom) / 2).toBeCloseTo(box.y + box.height / 2, 3);
  });

  it('fills the limiting side of the padded box exactly', () => {
    const f = fit({ west: 0, south: 0, east: 20, north: 2 }, box, 0.06, 'mercator');
    const pad = 0.06 * Math.min(box.width, box.height);
    const [left] = f.project(0, 1);
    const [right] = f.project(20, 1);
    expect(right - left).toBeCloseTo(box.width - 2 * pad, 3);
  });

  it('screen y grows downwards', () => {
    const f = fit(bounds, box, 0.06, 'mercator');
    expect(f.project(12, 47)[1]).toBeLessThan(f.project(12, 45)[1]);
  });

  it('survives a single point by giving it a small area', () => {
    const f = fit({ west: 5, south: 5, east: 5, north: 5 }, box, 0.06, 'mercator');
    const [x, y] = f.project(5, 5);
    expect(x).toBeCloseTo(box.x + box.width / 2, 3);
    expect(y).toBeCloseTo(box.y + box.height / 2, 1);
    expect(Number.isFinite(f.scale)).toBe(true);
  });

  it('unwraps longitudes across the date line so a track stays in one piece', () => {
    const f = fit({ west: 178, south: -18, east: 181, north: -16 }, box, 0.06, 'mercator');
    const [xWest] = f.project(179, -17);
    const [xEast] = f.project(-179.5, -17);
    expect(xEast).toBeGreaterThan(xWest);
    expect(xEast - xWest).toBeLessThan(box.width);
    expect(f.breaksAtDateLine).toBe(false);
  });

  it('keeps a ring that reaches the date line in one piece (Russia, seen from the Atlantic)', () => {
    const f = fit({ west: -80, south: -20, east: 40, north: 60 }, box, 0.06, 'mercator');
    const shift = f.ringShift((27 + 180) / 2);
    const [xWest] = f.projectRing(27, 70, shift);
    const [xEast] = f.projectRing(180, 70, shift);
    // Point by point, 180 would be torn a world's width back to the west of 27.
    expect(xEast).toBeGreaterThan(xWest);
  });

  it('moves a ring a whole turn when the view is centred on the other side of the date line', () => {
    const f = fit({ west: 170, south: -20, east: 190, north: -10 }, box, 0.06, 'mercator');
    expect(f.ringShift(-175)).toBe(360);
    expect(f.ringShift(175)).toBe(0);
  });

  it('projects rings point by point in Equal Earth, where the world is shown whole', () => {
    const f = fit(WORLD_BOUNDS, box, 0.06, 'equal-earth');
    expect(f.ringShift(100)).toBe(0);
    expect(f.projectRing(30, 40, 0)).toEqual(f.project(30, 40));
  });

  it('keeps places just west of the view where they are, not a turn to the east', () => {
    const f = fit(bounds, box, 0.06, 'mercator');
    expect(f.project(8, 46)[0]).toBeLessThan(f.project(10, 46)[0]);
    expect(f.project(8, 46)[0]).toBeGreaterThan(box.x - box.width);
  });

  it('reports the visible area so borders can be limited to it', () => {
    const f = fit(bounds, box, 0.06, 'mercator');
    expect(f.visible.west).toBeLessThan(10);
    expect(f.visible.east).toBeGreaterThan(14);
    expect(f.visible.south).toBeLessThan(44);
    expect(f.visible.north).toBeGreaterThan(48);
  });

  it('draws the whole world in Equal Earth, centred, with line breaks at the date line', () => {
    const f = fit(WORLD_BOUNDS, box, 0.06, 'equal-earth');
    expect(f.projection).toBe('equal-earth');
    expect(f.breaksAtDateLine).toBe(true);
    const [cx, cy] = f.project(0, 0);
    expect(cx).toBeCloseTo(box.x + box.width / 2, 3);
    expect(cy).toBeCloseTo(box.y + box.height / 2, 3);
    const [left] = f.project(-180, 0);
    const [right] = f.project(180, 0);
    expect(right - left).toBeLessThanOrEqual(box.width + 0.001);
    expect(f.visible).toEqual(WORLD_BOUNDS);
  });
});

describe('viewFor', () => {
  it('picks and fits in one step', () => {
    expect(viewFor({ west: 10, south: 44, east: 14, north: 48 }, box, 0.06).projection).toBe('mercator');
    expect(viewFor({ west: -150, south: 0, east: 100, north: 40 }, box, 0.06).projection).toBe('equal-earth');
  });

  it('shows the whole world, not the tracks, when it picks Equal Earth', () => {
    const f = viewFor({ west: -150, south: 0, east: 100, north: 40 }, box, 0.06);
    expect(f.visible).toEqual(WORLD_BOUNDS);
  });
});
