import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { chooseFonts, FONT_WAIT_MS, POSTER_FONTS, settledWithin, SYSTEM_FONTS } from '../../src/scripts/poster/fonts';

beforeEach(() => vi.useFakeTimers());
afterEach(() => vi.useRealTimers());

describe('settledWithin', () => {
  it('is true when the task finishes in time', async () => {
    const result = settledWithin(Promise.resolve(1), 3000);
    await vi.advanceTimersByTimeAsync(0);
    expect(await result).toBe(true);
  });

  it('is false when the task fails', async () => {
    const result = settledWithin(Promise.reject(new Error('blocked')), 3000);
    await vi.advanceTimersByTimeAsync(0);
    expect(await result).toBe(false);
  });

  it('is false when the task takes longer than the limit', async () => {
    const result = settledWithin(new Promise(() => {}), 3000);
    await vi.advanceTimersByTimeAsync(3000);
    expect(await result).toBe(false);
  });

  it('still counts a task that finishes just before the limit', async () => {
    const result = settledWithin(new Promise((r) => setTimeout(r, 2999)), 3000);
    await vi.advanceTimersByTimeAsync(3000);
    expect(await result).toBe(true);
  });
});

describe('chooseFonts', () => {
  it('waits 3 seconds at most', () => {
    expect(FONT_WAIT_MS).toBe(3000);
  });

  it('uses the poster fonts when they load', async () => {
    const result = chooseFonts(() => Promise.resolve());
    await vi.advanceTimersByTimeAsync(0);
    expect(await result).toBe(POSTER_FONTS);
  });

  it('falls back to the system serif and sans when they do not load in time', async () => {
    const result = chooseFonts(() => new Promise(() => {}));
    await vi.advanceTimersByTimeAsync(FONT_WAIT_MS);
    expect(await result).toBe(SYSTEM_FONTS);
    expect(SYSTEM_FONTS.serif).not.toContain('Newsreader');
  });

  it('falls back when loading fails', async () => {
    const result = chooseFonts(() => Promise.reject(new Error('aborted')));
    await vi.advanceTimersByTimeAsync(0);
    expect(await result).toBe(SYSTEM_FONTS);
  });
});
