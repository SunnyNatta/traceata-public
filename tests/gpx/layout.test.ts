import { describe, expect, it } from 'vitest';
import { layoutFor } from '../../src/scripts/gpx/layout';

describe('layoutFor', () => {
  it.each([
    [320, 800, 'phone'],
    [767, 800, 'phone'],
    [768, 800, 'side-compact'],
    [1099, 800, 'side-compact'],
    [1100, 800, 'side-wide'],
    [1920, 1080, 'side-wide'],
    [375, 500, 'phone'],
    [375, 499, 'side-compact'],
    [844, 390, 'side-compact'],
    [1400, 499, 'side-compact'],
  ] as const)('stage %s px wide in a %s px tall viewport is %s', (width, height, expected) => {
    expect(layoutFor(width, height)).toBe(expected);
  });
});
