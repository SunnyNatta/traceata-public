import { describe, expect, it } from 'vitest';
import { smoothedSpeeds } from '../../src/scripts/gpx/smoothing';

const seconds = (...s: number[]) => s.map((x) => x * 1000);

describe('smoothedSpeeds', () => {
  it('gives a steady pace as that pace', () => {
    const time = seconds(0, 5, 10, 15, 20);
    const distance = [0, 10, 20, 30, 40]; // 2 m/s
    const out = smoothedSpeeds({ time, distance, segment: [0, 0, 0, 0, 0] });
    for (const v of out) expect(v).toBeCloseTo(2, 5);
  });

  it('averages within 7.5 s each way', () => {
    // steps of 5 s at 1, 1, 7, 1, 1 m/s: the fast step at index 3 pulls its neighbours up
    const time = seconds(0, 5, 10, 15, 20, 25);
    const distance = [0, 5, 10, 45, 50, 55];
    const out = smoothedSpeeds({ time, distance, segment: [0, 0, 0, 0, 0, 0] });
    expect(out[0]).toBeCloseTo(1, 5);
    expect(out[3]).toBeGreaterThan(out[0]);
    expect(out[3]).toBeLessThan(7);
  });

  it('does not reach across a gap between segments', () => {
    const time = seconds(0, 5, 10, 11, 16, 21);
    const distance = [0, 5, 10, 5000, 5005, 5010]; // a jump while apart
    const out = smoothedSpeeds({ time, distance, segment: [0, 0, 0, 1, 1, 1] });
    expect(out[2]).toBeCloseTo(1, 5);
    expect(out[3]).toBeCloseTo(1, 5);
  });

  it('is NaN for a lone point and for equal times', () => {
    expect(Array.from(smoothedSpeeds({ time: [0], distance: [0], segment: [0] }))).toEqual([NaN]);
    const out = smoothedSpeeds({ time: seconds(0, 0), distance: [0, 10], segment: [0, 0] });
    expect(out[0]).toBeNaN();
    expect(out[1]).toBeNaN();
  });

  it('is empty for no samples', () => {
    expect(smoothedSpeeds({ time: [], distance: [], segment: [] }).length).toBe(0);
  });
});
