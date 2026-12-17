import { describe, expect, it } from 'vitest';
import { minMaxIndices, TARGET_POINT_COUNT } from '../../src/scripts/gpx/downsample';

describe('minMaxIndices', () => {
  it('keeps everything that already fits the budget', () => {
    expect(minMaxIndices([3, 1, 2], 3)).toEqual([0, 1, 2]);
    expect(minMaxIndices([], 5)).toEqual([]);
  });

  it('keeps the first and last sample', () => {
    const values = Array.from({ length: 5000 }, (_, i) => i);
    const kept = minMaxIndices(values, 100);
    expect(kept[0]).toBe(0);
    expect(kept.at(-1)).toBe(4999);
  });

  it('stays within the budget and in order', () => {
    const values = Array.from({ length: 10_000 }, (_, i) => Math.sin(i / 7) * 100);
    const kept = minMaxIndices(values);
    expect(kept.length).toBeLessThanOrEqual(TARGET_POINT_COUNT);
    expect([...kept].sort((a, b) => a - b)).toEqual(kept);
    expect(new Set(kept).size).toBe(kept.length);
  });

  it('keeps a lone peak and a lone dip', () => {
    const values = new Array<number>(3000).fill(10);
    values[1234] = 500;
    values[2345] = -500;
    const kept = minMaxIndices(values, 200);
    expect(kept).toContain(1234);
    expect(kept).toContain(2345);
  });

  it('works with a tiny budget', () => {
    const kept = minMaxIndices([1, 5, 2, 9, 3, 4, 8], 3);
    expect(kept[0]).toBe(0);
    expect(kept.at(-1)).toBe(6);
  });

  it('ignores NaN when looking for a low or a high', () => {
    const values = Float32Array.from([1, NaN, NaN, 7, NaN, 2, NaN, 3, NaN, 4]);
    const kept = minMaxIndices(values, 4);
    expect(kept).toContain(3);
  });
});
