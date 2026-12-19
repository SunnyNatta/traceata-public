import { describe, expect, it } from 'vitest';
import {
  estimateBytes,
  estimateSeconds,
  makeEstimate,
  megabytes,
  RENDER_FPS,
  timeLeft,
} from '../../src/scripts/video/estimate';
import { LENGTHS, QUALITIES } from '../../src/scripts/video/spec';

describe('estimateBytes', () => {
  it('is bitrate x length / 8', () => {
    expect(estimateBytes(1080, 30)).toBe(30_000_000);
    expect(estimateBytes(720, 15)).toBe(7_500_000);
    expect(estimateBytes(1080, 60)).toBe(60_000_000);
  });
});

describe('estimateSeconds', () => {
  it('is 3 s plus the frames at the device rate', () => {
    expect(estimateSeconds(1080, 30, false)).toBe(3 + 900 / 20);
    expect(estimateSeconds(720, 30, false)).toBe(3 + 900 / 40);
    expect(estimateSeconds(1080, 30, true)).toBe(3 + 900 / 8);
    expect(estimateSeconds(720, 60, true)).toBe(3 + 1800 / 15);
  });
  it('takes longer on a phone for every quality and length', () => {
    for (const q of QUALITIES)
      for (const l of LENGTHS) expect(estimateSeconds(q, l, true)).toBeGreaterThan(estimateSeconds(q, l, false));
    expect(RENDER_FPS.fine[1080]).toBe(20);
  });
});

describe('makeEstimate', () => {
  it('is under a minute below 60 s', () => {
    expect(makeEstimate(59.9)).toEqual({ kind: 'under-a-minute' });
  });
  it('rounds up to whole minutes from 60 s', () => {
    expect(makeEstimate(60)).toEqual({ kind: 'minutes', minutes: 1 });
    expect(makeEstimate(61)).toEqual({ kind: 'minutes', minutes: 2 });
    expect(makeEstimate(120)).toEqual({ kind: 'minutes', minutes: 2 });
  });
});

describe('timeLeft', () => {
  it('waits for 3 s and 2 %', () => {
    expect(timeLeft(2.9, 0.5)).toEqual({ kind: 'working-out' });
    expect(timeLeft(10, 0.019)).toEqual({ kind: 'working-out' });
    expect(timeLeft(3, 0.02)).not.toEqual({ kind: 'working-out' });
  });
  it('rounds up to 10 s under a minute', () => {
    expect(timeLeft(30, 0.5)).toEqual({ kind: 'seconds', seconds: 30 });
    expect(timeLeft(31, 0.5)).toEqual({ kind: 'seconds', seconds: 40 });
    expect(timeLeft(10, 0.99)).toEqual({ kind: 'seconds', seconds: 10 });
    expect(timeLeft(10, 1)).toEqual({ kind: 'seconds', seconds: 10 });
  });
  it('rounds up to whole minutes from a minute', () => {
    expect(timeLeft(60, 0.5)).toEqual({ kind: 'minutes', minutes: 1 });
    expect(timeLeft(61, 0.5)).toEqual({ kind: 'minutes', minutes: 2 });
    expect(timeLeft(100, 0.25)).toEqual({ kind: 'minutes', minutes: 5 });
  });
});

describe('megabytes', () => {
  it('rounds to whole megabytes, at least 1', () => {
    expect(megabytes(28_400_000)).toBe(28);
    expect(megabytes(7_500_000)).toBe(8);
    expect(megabytes(100)).toBe(1);
  });
});
