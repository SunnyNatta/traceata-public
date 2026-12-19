import { describe, expect, it } from 'vitest';
import { activityBars, distanceText, yearBars } from '../../src/scripts/history/charts';

describe('distanceText', () => {
  it('uses the units', () => {
    expect(distanceText(12_480_000, 'metric')).toBe('12,480.0\u00a0km');
    expect(distanceText(1_609_344, 'imperial')).toBe('1,000.0\u00a0mi');
    expect(distanceText(500, 'metric')).toBe('500\u00a0m');
  });
});

describe('activityBars', () => {
  const bars = activityBars(
    [
      { type: 'flying', label: 'Flying', meters: 300_000 },
      { type: 'driving', label: 'Driving', meters: 100_000 },
    ],
    'metric',
  );
  it('shares the total as percents', () => expect(bars.map((b) => b.percent)).toEqual(['75%', '25%']));
  it('scales bars to the longest', () => expect(bars.map((b) => b.fraction)).toEqual([1, 1 / 3]));
  it('shows each distance in the units', () => expect(bars[1].distance).toBe('100.0\u00a0km'));
  it('is empty with no distance', () => expect(activityBars([], 'metric')).toEqual([]));
});

describe('yearBars', () => {
  it('scales to the biggest year, never to nothing', () => {
    expect(
      yearBars([
        { year: 2023, meters: 10 },
        { year: 2024, meters: 1000 },
        { year: 2025, meters: 0 },
      ]),
    ).toEqual([
      { year: 2023, fraction: 0.06 },
      { year: 2024, fraction: 1 },
      { year: 2025, fraction: 0.06 },
    ]);
  });
  it('handles all zero', () => expect(yearBars([{ year: 2024, meters: 0 }])).toEqual([{ year: 2024, fraction: 0.06 }]));
});
