import { describe, expect, it } from 'vitest';
import {
  band,
  bandToken,
  guessScale,
  SPEED_BANDS,
  THRESHOLDS,
  type SpeedBand,
  type SpeedScale,
} from '../../src/scripts/gpx/speedBands';

describe('band', () => {
  it.each<[SpeedScale, number, SpeedBand]>([
    ['foot', 8.01, 'fast'],
    ['foot', 8.0, 'cruise'],
    ['foot', 5.0, 'cruise'],
    ['foot', 4.99, 'slow'],
    ['foot', 3.0, 'slow'],
    ['foot', 2.99, 'crawl'],
    ['foot', 0, 'stopped'],
    ['cycling', 25.01, 'fast'],
    ['cycling', 25, 'cruise'],
    ['cycling', 15, 'cruise'],
    ['cycling', 14.99, 'slow'],
    ['cycling', 10, 'slow'],
    ['cycling', 9.99, 'crawl'],
    ['driving', 90.01, 'fast'],
    ['driving', 90, 'cruise'],
    ['driving', 60, 'cruise'],
    ['driving', 59.99, 'slow'],
    ['driving', 40, 'slow'],
    ['driving', 39.99, 'crawl'],
    ['water-snow-air', 30.01, 'fast'],
    ['water-snow-air', 30, 'cruise'],
    ['water-snow-air', 20, 'cruise'],
    ['water-snow-air', 19.99, 'slow'],
    ['water-snow-air', 10, 'slow'],
    ['water-snow-air', 9.99, 'crawl'],
  ])('%s at %s km/h is %s', (scale, kmh, expected) => {
    expect(band(scale, kmh)).toBe(expected);
  });

  it.each([NaN, -1, Infinity, -Infinity, 0])('%s is stopped on every scale', (kmh) => {
    for (const scale of Object.keys(THRESHOLDS) as SpeedScale[]) expect(band(scale, kmh)).toBe('stopped');
  });
});

describe('bandToken', () => {
  it('names the CSS custom property of every band', () => {
    expect(SPEED_BANDS.map(bandToken)).toEqual([
      '--speed-fast',
      '--speed-cruise',
      '--speed-slow',
      '--speed-crawl',
      '--speed-stopped',
    ]);
  });
});

describe('guessScale', () => {
  it.each<[number, number | null, SpeedScale]>([
    [0, null, 'foot'],
    [6.99, 100, 'foot'],
    [7, 100, 'cycling'],
    [29.99, 100, 'cycling'],
    [30, 100, 'driving'],
    [120, 500, 'driving'],
    [800, 10_000, 'water-snow-air'],
    [150, 10_000, 'driving'],
    [151, 2000, 'driving'],
    [151, 2001, 'water-snow-air'],
    [800, null, 'driving'],
  ])('average %s km/h, highest %s m guesses %s', (avg, ele, expected) => {
    expect(guessScale(avg, ele)).toBe(expected);
  });
});
