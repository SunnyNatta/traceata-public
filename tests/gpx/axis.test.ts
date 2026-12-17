import { describe, expect, it } from 'vitest';
import { distanceTicks, elevationAxis, speedAxis } from '../../src/scripts/gpx/axis';

describe('speedAxis', () => {
  it.each([null, 0, -4, NaN, Infinity])('falls back to 0..10 for %s', (v) => {
    expect(speedAxis(v)).toEqual({ domain: [0, 10], ticks: [0, 5, 10], step: 5 });
  });
  it('starts at 0 and takes 5 % headroom', () => {
    const a = speedAxis(18.4);
    expect(a.ticks[0]).toBe(0);
    expect(a.domain[0]).toBe(0);
    expect(a.domain[1]).toBeCloseTo(18.4 * 1.05, 6);
  });
  it('uses round steps and 3 to 6 labels', () => {
    for (const max of [1, 3, 7, 18, 52, 130, 880]) {
      const a = speedAxis(max);
      expect([5, 10, 20, 50, 100, 200, 500, 1000]).toContain(a.step);
      expect(a.ticks.length).toBeGreaterThanOrEqual(3);
      expect(a.ticks.length).toBeLessThanOrEqual(6);
      expect(a.ticks.at(-1)).toBeLessThanOrEqual(a.domain[1] + 1e-9);
    }
  });
  it('pads a very slow track out to two steps', () => {
    expect(speedAxis(2)).toEqual({ domain: [0, 10], ticks: [0, 5, 10], step: 5 });
  });
});

describe('elevationAxis', () => {
  it('falls back without values or with a swapped range', () => {
    expect(elevationAxis(null, 10).step).toBe(5);
    expect(elevationAxis(20, 10).domain).toEqual([0, 10]);
    expect(elevationAxis(NaN, 1).domain).toEqual([0, 10]);
  });
  it('pads each way and keeps at most 5 round labels', () => {
    const a = elevationAxis(1000, 1400);
    expect(a.domain[0]).toBeCloseTo(960, 6);
    expect(a.domain[1]).toBeCloseTo(1440, 6);
    expect(a.ticks.length).toBeLessThanOrEqual(5);
    expect(a.ticks.every((t) => t % a.step === 0)).toBe(true);
  });
  it('pads at least 3 units on a flat track', () => {
    const a = elevationAxis(100, 100);
    expect(a.domain[0]).toBeLessThanOrEqual(97);
    expect(a.domain[1]).toBeGreaterThanOrEqual(103);
  });
  it('widens to whole steps when fewer than two ticks fit', () => {
    const a = elevationAxis(101, 103);
    expect(a.ticks.length).toBeGreaterThanOrEqual(2);
    expect(a.domain[0]).toBeLessThanOrEqual(101);
    expect(a.domain[1]).toBeGreaterThanOrEqual(103);
  });
  it('never labels -0', () => {
    const a = elevationAxis(-10, 10);
    expect(a.ticks.some((t) => Object.is(t, -0))).toBe(false);
  });
});

describe('distanceTicks', () => {
  it('starts at 0 and stays within the total', () => {
    const t = distanceTicks(12.4);
    expect(t[0]).toBe(0);
    expect(t.at(-1)).toBeLessThanOrEqual(12.4);
    expect(t.length).toBeGreaterThanOrEqual(2);
    expect(t.length).toBeLessThanOrEqual(5);
  });
  it('is just 0 for no distance', () => {
    expect(distanceTicks(0)).toEqual([0]);
    expect(distanceTicks(NaN)).toEqual([0]);
  });
});
