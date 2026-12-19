// What a trip video is made of: shapes, sizes, bitrates and the constants every other video module shares. Pure.

export type Shape = 'tall' | 'square' | 'wide';
export type Quality = 720 | 1080;
export type MapLook = 'night' | 'paper';
export type LengthSeconds = 15 | 30 | 60;

export const SHAPES = ['tall', 'square', 'wide'] as const satisfies readonly Shape[];
export const QUALITIES = [720, 1080] as const satisfies readonly Quality[];
export const LENGTHS = [15, 30, 60] as const satisfies readonly LengthSeconds[];

export const FPS = 30;
/** The map still is this much larger than the frame; the push-in goes from showing all of it to its centre. */
export const PUSH = 1.04;
export const OUTRO_SECONDS = 3;
export const PHOTO_SECONDS = 1.5;
export const KEY_FRAME_SECONDS = 2;
export const BITRATE: Record<Quality, number> = { 720: 4_000_000, 1080: 8_000_000 };
export const TITLE_MAX = 60;

export type VideoSettings = {
  title: string;
  shape: Shape;
  length: LengthSeconds;
  quality: Quality;
  map: MapLook;
  showTitle: boolean;
  showStats: boolean;
  showElevation: boolean;
  showPhotos: boolean;
};

/** Output pixels: the short side is the quality, the long side 16/9 of it; always even. */
export function frameSize(shape: Shape, quality: Quality): { width: number; height: number } {
  const long = Math.round((quality * 16) / 9 / 2) * 2;
  if (shape === 'square') return { width: quality, height: quality };
  return shape === 'tall' ? { width: quality, height: long } : { width: long, height: quality };
}

/** The unit every size in a frame is a multiple of. */
export const unitOf = (w: number, h: number): number => Math.min(w, h) / 24;

/** Device pixels per CSS pixel for the map still, so the map's zoom and labels look the same at any size. */
export const stillPixelRatio = (w: number, h: number): number => Math.min(w, h) / 400;

export const frameCount = (length: LengthSeconds): number => length * FPS;
