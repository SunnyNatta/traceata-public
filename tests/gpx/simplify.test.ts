import { describe, expect, it } from 'vitest';
import type { Fix } from '../../src/scripts/gpx/parse';
import { simplifyIndices } from '../../src/scripts/gpx/simplify';

const fix = (lat: number, lon: number): Fix => ({ lat, lon, ele: null, time: null });

describe('simplifyIndices', () => {
  it('keeps the ends of a straight line and drops the middle', () => {
    const line = Array.from({ length: 50 }, (_, i) => fix(i * 0.0001, 0));
    expect(simplifyIndices([line])).toEqual([[0, 49]]);
  });
  it('keeps a corner', () => {
    const line = [fix(0, 0), fix(0.001, 0), fix(0.001, 0.001)];
    expect(simplifyIndices([line])).toEqual([[0, 1, 2]]);
  });
  it('returns empty lists for no points', () => {
    expect(simplifyIndices([[], []])).toEqual([[], []]);
  });
  it('keeps short lines whole', () => {
    expect(simplifyIndices([[fix(1, 1)], [fix(1, 1), fix(2, 2)]])).toEqual([[0], [0, 1]]);
  });
  it('raises the tolerance until everything fits the budget', () => {
    const line = Array.from({ length: 2000 }, (_, i) => fix(i * 0.0001, Math.sin(i / 3) * 0.0002));
    const kept = simplifyIndices([line], 200)[0];
    expect(kept.length).toBeLessThanOrEqual(200);
    expect(kept[0]).toBe(0);
    expect(kept.at(-1)).toBe(1999);
  });
});
