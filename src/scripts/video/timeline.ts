// When things happen in the video: how much of the route is drawn at each frame, which photo is up, the end card and
// the push-in. Pure; the frame count is exactly length x 30.
import { FPS, OUTRO_SECONDS, PHOTO_SECONDS, type LengthSeconds } from './spec';

export type FrameState = {
  /** 0-1 along the pace weights: how much of the route is drawn. */
  fraction: number;
  /** The photo on screen and its card's appearance, 0-1 (pop-in, hold, fade). */
  photo: { id: string; appear: number } | null;
  /** 0 until the end card starts, then 0-1 over its 0.4 s fade. */
  endCard: number;
  /** 0-1 over the whole video, for the push-in. */
  zoom: number;
};

export const PHOTO_FRAMES = PHOTO_SECONDS * FPS;
const POP_FRAMES = 0.25 * FPS;
const FADE_FRAMES = 0.2 * FPS;
const END_CARD_FRAMES = 0.4 * FPS;
const MAX_PHOTOS = 5;

/** How many photos a video of this length has room for. */
export function maxPhotos(length: LengthSeconds): number {
  return Math.max(0, Math.min(MAX_PHOTOS, Math.floor((length / 2 - OUTRO_SECONDS) / PHOTO_SECONDS)));
}

/** Evenly spread by route position, first and last kept. Input sorted by fraction. */
export function pickPhotos<T extends { fraction: number }>(photos: readonly T[], max: number): T[] {
  if (max <= 0) return [];
  if (photos.length <= max) return [...photos];
  if (max === 1) return [photos[0]];
  const picked: T[] = [];
  for (let j = 0; j < max; j++) picked.push(photos[Math.round((j * (photos.length - 1)) / (max - 1))]);
  return picked;
}

/**
 * The state of every frame. The route draws linearly; whenever it reaches a photo's fraction it stops for 45 frames.
 * The last 3 s are the outro: a second on the whole route, then the end card.
 */
export function timeline(
  length: LengthSeconds,
  photos: readonly { id: string; fraction: number }[],
): (frame: number) => FrameState {
  const total = length * FPS;
  const shown = pickPhotos(
    [...photos].sort((a, b) => a.fraction - b.fraction),
    maxPhotos(length),
  );
  const outroStart = (length - OUTRO_SECONDS) * FPS;
  const drawFrames = outroStart - shown.length * PHOTO_FRAMES;
  const last = Math.max(1, drawFrames - 1);
  const holdAt = shown.map((p) => Math.round(Math.min(1, Math.max(0, p.fraction)) * last));

  const frames: FrameState[] = [];
  const push = (fraction: number, photo: FrameState['photo']) =>
    frames.push({ fraction, photo, endCard: 0, zoom: frames.length / (total - 1) });

  let next = 0;
  for (let c = 0; c < drawFrames; c++) {
    while (next < shown.length && holdAt[next] === c) {
      for (let h = 0; h < PHOTO_FRAMES; h++) {
        const appear = Math.min(1, h / POP_FRAMES, (PHOTO_FRAMES - 1 - h) / FADE_FRAMES);
        push(c / last, { id: shown[next].id, appear });
      }
      next++;
    }
    push(c / last, null);
  }
  // Photos that fall on a draw frame beyond the last one cannot occur: holdAt never exceeds `last`.
  const cardStart = (length - 2) * FPS;
  for (let f = outroStart; f < total; f++) {
    push(1, null);
    frames[f].endCard = f < cardStart ? 0 : Math.min(1, (f - cardStart) / END_CARD_FRAMES);
  }
  return (frame) => frames[Math.min(Math.max(0, Math.round(frame)), total - 1)];
}
