import { describe, expect, it } from 'vitest';
import { clusterPoints } from '../../src/scripts/photos/cluster';

describe('clusterPoints', () => {
  it('keeps points apart that are at least the radius apart', () => {
    const result = clusterPoints(
      [
        { id: 'a', x: 0, y: 0 },
        { id: 'b', x: 24, y: 0 },
      ],
      24,
    );
    expect(result.map((c) => c.ids)).toEqual([['a'], ['b']]);
  });

  it('joins points closer than the radius and puts the bubble at their centre', () => {
    const result = clusterPoints(
      [
        { id: 'a', x: 0, y: 0 },
        { id: 'b', x: 10, y: 10 },
      ],
      24,
    );
    expect(result).toEqual([{ ids: ['a', 'b'], x: 5, y: 5 }]);
  });

  it('measures from the first photo of a cluster, so a chain does not run on forever', () => {
    const points = [0, 15, 30, 45].map((x, i) => ({ id: `p${i}`, x, y: 0 }));
    const result = clusterPoints(points, 24);
    expect(result.map((c) => c.ids)).toEqual([
      ['p0', 'p1'],
      ['p2', 'p3'],
    ]);
  });

  it('puts identical points together and handles no points', () => {
    expect(clusterPoints([], 24)).toEqual([]);
    const same = clusterPoints(
      [
        { id: 'a', x: 3, y: 3 },
        { id: 'b', x: 3, y: 3 },
        { id: 'c', x: 3, y: 3 },
      ],
      24,
    );
    expect(same).toEqual([{ ids: ['a', 'b', 'c'], x: 3, y: 3 }]);
  });
});
