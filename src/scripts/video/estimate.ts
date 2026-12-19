// How big the video will be, how long it takes to make and how long is left while it is made. Numbers and codes only:
// the wording is in messages.ts. Pure.
import { BITRATE, FPS, type LengthSeconds, type Quality } from './spec';

/** Frames drawn and encoded per second, by pointer and quality (a phone is slower than a desktop). */
export const RENDER_FPS: Record<'fine' | 'coarse', Record<Quality, number>> = {
  fine: { 1080: 20, 720: 40 },
  coarse: { 1080: 8, 720: 15 },
};
const SETUP_SECONDS = 3;
const MIN_ELAPSED = 3;
const MIN_DONE = 0.02;
const COARSE_STEP = 10;

/** The file's size in bytes: bitrate x length / 8. */
export const estimateBytes = (quality: Quality, length: LengthSeconds): number => (BITRATE[quality] * length) / 8;

/** Seconds to make the video: 3 s for the map, then the frames at the device's rate. */
export function estimateSeconds(quality: Quality, length: LengthSeconds, coarse: boolean): number {
  return SETUP_SECONDS + (length * FPS) / RENDER_FPS[coarse ? 'coarse' : 'fine'][quality];
}

export type MakeEstimate = { kind: 'under-a-minute' } | { kind: 'minutes'; minutes: number };

/** Under 60 s is "less than a minute"; from 60 s, whole minutes rounded up. */
export function makeEstimate(seconds: number): MakeEstimate {
  return seconds < 60 ? { kind: 'under-a-minute' } : { kind: 'minutes', minutes: Math.ceil(seconds / 60) };
}

export type TimeLeft =
  { kind: 'working-out' } | { kind: 'seconds'; seconds: number } | { kind: 'minutes'; minutes: number };

/**
 * What is left, once 3 s and 2 % have passed: elapsed / done x (1 - done). Under 60 s it is rounded up to 10 s, else to
 * whole minutes. `done` is 0-1.
 */
export function timeLeft(elapsedSeconds: number, done: number): TimeLeft {
  if (elapsedSeconds < MIN_ELAPSED || done < MIN_DONE) return { kind: 'working-out' };
  const left = (elapsedSeconds / done) * (1 - Math.min(1, done));
  if (left < 60)
    return { kind: 'seconds', seconds: Math.max(COARSE_STEP, Math.ceil(left / COARSE_STEP) * COARSE_STEP) };
  return { kind: 'minutes', minutes: Math.ceil(left / 60) };
}

/** The megabytes of a size in bytes (decimal, as the file manager shows), at least 1. */
export const megabytes = (bytes: number): number => Math.max(1, Math.round(bytes / 1_000_000));
