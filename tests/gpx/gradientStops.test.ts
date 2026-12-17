import { describe, expect, it } from 'vitest';
import { elevationGradient, speedGradient } from '../../src/scripts/gpx/gradientStops';
import type { SpeedBand } from '../../src/scripts/gpx/speedBands';

const colors: Record<SpeedBand, string> = {
  fast: '#fast',
  cruise: '#cruise',
  slow: '#slow',
  crawl: '#crawl',
  stopped: '#stopped',
};

describe('speedGradient', () => {
  it('is a solid colour for no samples', () => {
    expect(speedGradient([], [], colors)).toEqual(['to-color', '#stopped']);
  });

  it('merges neighbouring samples of one band into one stretch', () => {
    const expr = speedGradient([0, 0.25, 0.5, 0.75, 1], ['fast', 'fast', 'slow', 'slow', 'slow'], colors);
    expect(expr).toEqual(['step', ['line-progress'], '#fast', 0.5, '#slow']);
  });

  it('is one colour when the band never changes', () => {
    expect(speedGradient([0, 1], ['crawl', 'crawl'], colors)).toEqual(['step', ['line-progress'], '#crawl']);
  });

  it('keeps stop inputs strictly rising', () => {
    const expr = speedGradient([0, 0, 0, 0.5], ['fast', 'slow', 'fast', 'slow'], colors);
    const inputs = expr.slice(3).filter((_, i) => i % 2 === 0) as number[];
    for (let i = 1; i < inputs.length; i++) expect(inputs[i]).toBeGreaterThan(inputs[i - 1]);
  });

  it('caps the number of stops, keeping the longest stretches', () => {
    const bands: SpeedBand[] = [];
    const progress: number[] = [];
    const n = 4000;
    for (let i = 0; i < n; i++) {
      progress.push(i / (n - 1));
      bands.push(i % 2 ? 'slow' : 'fast'); // 4000 one-sample runs
    }
    const expr = speedGradient(progress, bands, colors, 100);
    expect((expr.length - 3) / 2).toBeLessThanOrEqual(100);
  });

  it('keeps a long stretch when thinning', () => {
    const bands: SpeedBand[] = ['fast', 'slow', 'fast', 'slow', 'crawl', 'crawl', 'crawl', 'crawl', 'fast', 'slow'];
    const progress = bands.map((_, i) => i / 9);
    const expr = speedGradient(progress, bands, colors, 3);
    expect(expr).toContain('#crawl');
  });
});

describe('elevationGradient', () => {
  const colorAt = (t: number) => `c${t.toFixed(2)}`;

  it('is a solid colour for no samples or a single usable stop', () => {
    expect(elevationGradient([], [], colorAt)).toEqual(['to-color', 'c0.00']);
    expect(elevationGradient([0, 0], [0.4, 0.4], colorAt)).toEqual(['to-color', 'c0.40']);
  });

  it('interpolates from the first to the last sample', () => {
    const expr = elevationGradient([0, 0.5, 1], [0, 1, 0.5], colorAt);
    expect(expr).toEqual(['interpolate', ['linear'], ['line-progress'], 0, 'c0.00', 0.5, 'c1.00', 1, 'c0.50']);
  });

  it('caps the number of stops and keeps the end', () => {
    const n = 5000;
    const progress = Array.from({ length: n }, (_, i) => i / (n - 1));
    const expr = elevationGradient(progress, progress, colorAt, 256);
    expect((expr.length - 3) / 2).toBeLessThanOrEqual(256);
    expect(expr.at(-2)).toBe(1);
  });
});
