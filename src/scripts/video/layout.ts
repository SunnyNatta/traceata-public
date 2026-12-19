// Where everything sits in a video frame, in output pixels, from the frame's unit u = min(W, H) / 24. Pure.
import { frameSize, PUSH, stillPixelRatio, unitOf, type Shape } from './spec';

export type Rect = { x: number; y: number; w: number; h: number };

export type FrameLayout = {
  u: number;
  title: Rect | null;
  stats: Rect | null;
  /** Inside `stats`. */
  elevation: Rect | null;
  /** Inside `stats`. */
  statsRow: Rect | null;
  /** Where the route must fit at full push-in. */
  safe: Rect;
  creditsBaseline: number;
};

export type Show = {
  /** The title plate is on: the switch is on and there is a title or a date to put in it. */
  title: boolean;
  titleText: boolean;
  date: boolean;
  stats: boolean;
  elevation: boolean;
};

const TITLE_SIZE = 1.45;
const DATE_SIZE = 0.62;
const STRIP_HEIGHT = 2.2;
const ROW_HEIGHT = 2.1;
const PLATE_PAD_X = 0.8;
const STATS_PAD_Y = 0.6;
const STATS_GAP = 0.5;

/** `measure.titleWidth` is the width in pixels of the widest line of the title plate's text. */
export function frameLayout(w: number, h: number, show: Show, measure: { titleWidth: number }): FrameLayout {
  const u = unitOf(w, h);
  let title: Rect | null = null;
  if (show.title && (show.titleText || show.date)) {
    const lines = (show.titleText ? TITLE_SIZE * 1.25 : 0) + (show.date ? DATE_SIZE * 1.3 : 0);
    const gap = show.titleText && show.date ? 0.15 : 0;
    title = {
      x: u,
      y: u,
      w: Math.min(w - 2 * u, measure.titleWidth + 2 * PLATE_PAD_X * u),
      h: (lines + gap + 1.0) * u,
    };
  }

  let stats: Rect | null = null;
  let elevation: Rect | null = null;
  let statsRow: Rect | null = null;
  if (show.stats || show.elevation) {
    const strip = show.elevation ? STRIP_HEIGHT : 0;
    const row = show.stats ? ROW_HEIGHT : 0;
    const gap = strip > 0 && row > 0 ? STATS_GAP : 0;
    const height = (2 * STATS_PAD_Y + strip + gap + row) * u;
    stats = { x: u, y: h - 1.5 * u - height, w: w - 2 * u, h: height };
    const inner = { x: stats.x + PLATE_PAD_X * u, w: stats.w - 2 * PLATE_PAD_X * u };
    let y = stats.y + STATS_PAD_Y * u;
    if (strip > 0) {
      elevation = { x: inner.x, y, w: inner.w, h: strip * u };
      y += (strip + gap) * u;
    }
    if (row > 0) statsRow = { x: inner.x, y, w: inner.w, h: row * u };
  }

  const top = title ? title.y + title.h + u : u;
  const bottom = stats ? stats.y - u : h - 2 * u;
  const safe: Rect = { x: 1.5 * u, y: top, w: w - 3 * u, h: Math.max(u, bottom - top) };
  return { u, title, stats, elevation, statsRow, safe, creditsBaseline: h - 0.45 * u };
}

/**
 * MapLibre `fitBounds` padding in CSS pixels of the still, so the route lands in `safe` at full push-in. The still is
 * PUSH times the frame; at full zoom the frame shows its centre, so each side starts (PUSH - 1) / 2 of the frame in.
 */
export function stillPadding(
  layout: FrameLayout,
  w: number,
  h: number,
): { top: number; right: number; bottom: number; left: number } {
  const ratio = stillPixelRatio(w, h);
  const margin = (PUSH - 1) / 2;
  const { safe } = layout;
  return {
    top: (margin * h + safe.y) / ratio,
    right: (margin * w + (w - safe.x - safe.w)) / ratio,
    bottom: (margin * h + (h - safe.y - safe.h)) / ratio,
    left: (margin * w + safe.x) / ratio,
  };
}

/**
 * The photo card, 8.4u x 6.3u (or the other way round for a portrait photo), centred over the head and kept inside the
 * frame. It sits above the head, below the title plate; where that would cover the head it goes below it.
 */
export function photoCard(
  head: { x: number; y: number },
  portrait: boolean,
  layout: FrameLayout,
  w: number,
  h: number,
): Rect {
  const { u } = layout;
  const cardW = (portrait ? 6.3 : 8.4) * u;
  const cardH = (portrait ? 8.4 : 6.3) * u;
  const x = Math.min(Math.max(u, head.x - cardW / 2), w - u - cardW);
  const floor = layout.title ? layout.title.y + layout.title.h + 0.4 * u : u;
  const above = head.y - cardH - 1.2 * u;
  if (above >= floor) return { x, y: above, w: cardW, h: cardH };
  const ceiling = (layout.stats ? layout.stats.y : h - u) - cardH - 0.4 * u;
  const below = head.y + 1.2 * u;
  // Not enough room above: below the head, but never over the stats plate; if it can't fit either way, at the floor.
  if (below <= ceiling) return { x, y: below, w: cardW, h: cardH };
  return { x, y: Math.max(floor, Math.min(ceiling, above)), w: cardW, h: cardH };
}

/** The largest frame of this shape that fits in `box`, in whole pixels. */
export function previewSize(shape: Shape, box: { width: number; height: number }): { width: number; height: number } {
  const full = frameSize(shape, 720);
  const scale = Math.max(0, Math.min(box.width / full.width, box.height / full.height));
  return { width: Math.max(1, Math.floor(full.width * scale)), height: Math.max(1, Math.floor(full.height * scale)) };
}

/** The text cut to fit `max` pixels on one line, with an ellipsis where it was cut. */
export function ellipsize(text: string, max: number, measure: (s: string) => number): string {
  if (measure(text) <= max) return text;
  let low = 0;
  let high = text.length;
  while (low < high) {
    const mid = Math.ceil((low + high) / 2);
    if (measure(`${text.slice(0, mid).trimEnd()}…`) <= max) low = mid;
    else high = mid - 1;
  }
  return low === 0 ? '…' : `${text.slice(0, low).trimEnd()}…`;
}
