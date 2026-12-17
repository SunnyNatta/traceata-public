import { describe, expect, it } from 'vitest';
import { mix, normalized, normalizedBetween, parseHex, toHex } from '../../src/scripts/gpx/elevationColor';

describe('hex', () => {
  it('round-trips', () => {
    expect(toHex(parseHex('#3fb6b2') ?? [0, 0, 0])).toBe('#3fb6b2');
  });
  it('rejects anything that is not #rrggbb', () => {
    expect(parseHex('red')).toBeNull();
    expect(parseHex('#fff')).toBeNull();
    expect(parseHex('rgb(0,0,0)')).toBeNull();
  });
});

describe('mix', () => {
  const low = [0, 100, 200] as const;
  const high = [200, 100, 0] as const;
  it('is the low colour at 0 and the high colour at 1', () => {
    expect(mix(low, high, 0)).toEqual([0, 100, 200]);
    expect(mix(low, high, 1)).toEqual([200, 100, 0]);
  });
  it('blends linearly in the middle', () => {
    expect(mix(low, high, 0.5)).toEqual([100, 100, 100]);
  });
  it('rounds to 8 bits', () => {
    expect(mix([0, 0, 0], [1, 1, 1], 0.5)).toEqual([1, 1, 1]);
  });
  it('clamps outside 0..1 and treats NaN as 0', () => {
    expect(mix(low, high, -3)).toEqual([0, 100, 200]);
    expect(mix(low, high, 9)).toEqual([200, 100, 0]);
    expect(mix(low, high, NaN)).toEqual([0, 100, 200]);
  });
});

describe('normalized', () => {
  it('maps lowest to 0 and highest to 1', () => {
    expect(normalized([10, 20, 30])).toEqual([0, 0.5, 1]);
  });
  it('gives a flat series all 0', () => {
    expect(normalized([5, 5, 5])).toEqual([0, 0, 0]);
  });
  it('gives an empty series nothing', () => {
    expect(normalized([])).toEqual([]);
  });
});

describe('normalizedBetween', () => {
  it('scales against a known range and clamps outside it', () => {
    expect(Array.from(normalizedBetween([0, 50, 100, 150, -20], 0, 100))).toEqual([0, 0.5, 1, 1, 0]);
  });
  it('is 0 everywhere when the range has no span, and for non-finite values', () => {
    expect(Array.from(normalizedBetween([5, 6], 10, 10))).toEqual([0, 0]);
    expect(Array.from(normalizedBetween([Number.NaN], 0, 1))).toEqual([0]);
  });
});
