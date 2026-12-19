import { describe, expect, it } from 'vitest';
import {
  BITRATE,
  frameCount,
  frameSize,
  LENGTHS,
  PUSH,
  QUALITIES,
  SHAPES,
  stillPixelRatio,
  unitOf,
} from '../../src/scripts/video/spec';

describe('frameSize', () => {
  it.each([
    ['tall', 720, 720, 1280],
    ['square', 720, 720, 720],
    ['wide', 720, 1280, 720],
    ['tall', 1080, 1080, 1920],
    ['square', 1080, 1080, 1080],
    ['wide', 1080, 1920, 1080],
  ] as const)('%s at %ip is %i by %i', (shape, quality, width, height) => {
    expect(frameSize(shape, quality)).toEqual({ width, height });
  });
  it('always gives even sides', () => {
    for (const shape of SHAPES)
      for (const quality of QUALITIES) {
        const { width, height } = frameSize(shape, quality);
        expect(width % 2).toBe(0);
        expect(height % 2).toBe(0);
      }
  });
});

describe('frame units', () => {
  it('measures a unit as a 24th of the short side', () => {
    expect(unitOf(1080, 1920)).toBe(45);
    expect(unitOf(1920, 1080)).toBe(45);
    expect(unitOf(720, 1280)).toBe(30);
  });
  it('keeps the map still at the same zoom whatever the size', () => {
    expect(stillPixelRatio(720, 1280)).toBe(1.8);
    expect(stillPixelRatio(1080, 1920)).toBe(2.7);
    // CSS size of the still: W*PUSH / ratio is the same fraction of 400 at any resolution.
    expect((720 * PUSH) / stillPixelRatio(720, 1280)).toBeCloseTo((1080 * PUSH) / stillPixelRatio(1080, 1920), 6);
  });
});

describe('constants', () => {
  it('has the bitrates of the story and counts frames at 30 fps', () => {
    expect(BITRATE).toEqual({ 720: 4_000_000, 1080: 8_000_000 });
    expect(LENGTHS.map(frameCount)).toEqual([450, 900, 1800]);
  });
});
