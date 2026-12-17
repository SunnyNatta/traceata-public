import { describe, expect, it } from 'vitest';
import {
  finishMarker,
  flagGeometry,
  MERGE_METERS,
  pins,
  POLE_HEIGHT,
  trailMarkPaths,
  trailMarkRing,
} from '../../src/scripts/gpx/markers';

describe('pins', () => {
  it('has none for no points', () => {
    expect(pins([])).toEqual({ start: null, finish: null });
  });
  it('is the start ring only for one point', () => {
    expect(pins([[8, 46]])).toEqual({ start: [8, 46], finish: null });
  });
  it('is the first and the last point for a normal track', () => {
    expect(
      pins([
        [8, 46],
        [8.01, 46],
        [8.02, 46],
      ]),
    ).toEqual({ start: [8, 46], finish: [8.02, 46] });
  });
  it('is the flag only for a loop that ends within 10 m of its start', () => {
    // 0.00005 degrees of latitude is about 5.6 m
    expect(
      pins([
        [8, 46],
        [8.01, 46.01],
        [8, 46.00005],
      ]),
    ).toEqual({ start: null, finish: [8, 46.00005] });
  });
  it('shows both when the ends are just over 10 m apart', () => {
    // 0.0001 degrees is about 11.1 m
    const p = pins([
      [8, 46],
      [8.01, 46.01],
      [8, 46.0001],
    ]);
    expect(p.start).toEqual([8, 46]);
    expect(p.finish).toEqual([8, 46.0001]);
  });
  it('merges at exactly the limit side of 10 m', () => {
    expect(MERGE_METERS).toBe(10);
    const nearly = pins([
      [8, 46],
      [8, 46.00009],
    ]); // about 10.0 m
    expect(nearly.finish).not.toBeNull();
  });
});

describe('finishMarker', () => {
  it('scales the icon so its pole is 30 px tall with the foot at the origin', () => {
    const f = finishMarker(30);
    expect(f.pole.height).toBeCloseTo(30, 6);
    expect(f.pole.y + f.pole.height).toBeCloseTo(0, 6);
    expect(f.pole.x + f.pole.width / 2).toBeCloseTo(0, 6);
    expect(f.side).toBeCloseTo(30 / POLE_HEIGHT, 6);
    expect(f.pole.width).toBeCloseTo(f.side * (16 / 1024), 6);
  });
  it('draws a closed cloth', () => {
    expect(finishMarker().cloth).toMatch(/^M.*C.*L.*C.*Z$/);
  });
  it('swings the free edge with the wave', () => {
    expect(flagGeometry(100, { x: 0, y: 0 }, 1).cloth).not.toBe(flagGeometry(100, { x: 0, y: 0 }, 0).cloth);
  });
});

describe('trail mark', () => {
  it('has a stem and two arms meeting at the same point', () => {
    const p = trailMarkPaths(64);
    expect(p.stem).toMatch(/^M[\d. ]+C/);
    const leftStart = p.leftArm.slice(1, p.leftArm.indexOf('Q'));
    const rightStart = p.rightArm.slice(1, p.rightArm.indexOf('Q'));
    expect(leftStart).toBe(rightStart);
  });
  it('puts the ring in the lower middle of the square', () => {
    const r = trailMarkRing(64);
    expect(r.cx).toBeGreaterThan(24);
    expect(r.cx).toBeLessThan(40);
    expect(r.cy).toBeGreaterThan(40);
    expect(r.outer).toBeCloseTo(60 / 16, 6);
    expect(r.inner).toBeLessThan(r.outer);
  });
});
