import { describe, expect, it } from 'vitest';
import {
  ellipsize,
  frameLayout,
  photoCard,
  previewSize,
  stillPadding,
  type FrameLayout,
  type Rect,
  type Show,
} from '../../src/scripts/video/layout';
import { frameSize, PUSH, QUALITIES, SHAPES, stillPixelRatio } from '../../src/scripts/video/spec';

const ALL: Show = { title: true, titleText: true, date: true, stats: true, elevation: true };
const NONE: Show = { title: false, titleText: false, date: false, stats: false, elevation: false };
const sizes = SHAPES.flatMap((shape) => QUALITIES.map((q) => frameSize(shape, q)));
const inside = (r: Rect, w: number, h: number) =>
  r.x >= -1e-9 && r.y >= -1e-9 && r.x + r.w <= w + 1e-9 && r.y + r.h <= h + 1e-9;

describe.each(sizes)('frameLayout at $width x $height', ({ width: w, height: h }) => {
  const layouts: [string, FrameLayout][] = [
    ['everything on', frameLayout(w, h, ALL, { titleWidth: 10 * w })],
    ['nothing on', frameLayout(w, h, NONE, { titleWidth: 0 })],
    ['title only', frameLayout(w, h, { ...NONE, title: true, titleText: true }, { titleWidth: 100 })],
    ['stats only', frameLayout(w, h, { ...NONE, stats: true }, { titleWidth: 0 })],
    ['elevation only', frameLayout(w, h, { ...NONE, elevation: true }, { titleWidth: 0 })],
  ];
  it.each(layouts)('keeps every rectangle inside the frame, %s', (_name, layout) => {
    for (const r of [layout.title, layout.stats, layout.elevation, layout.statsRow, layout.safe])
      if (r) expect(inside(r, w, h)).toBe(true);
  });
  it.each(layouts)('keeps the safe area clear of the plates, %s', (_name, layout) => {
    const { safe, title, stats, u } = layout;
    expect(safe.x).toBeCloseTo(1.5 * u);
    expect(safe.w).toBeCloseTo(w - 3 * u);
    if (title) expect(safe.y).toBeCloseTo(title.y + title.h + u);
    else expect(safe.y).toBeCloseTo(u);
    if (stats) expect(safe.y + safe.h).toBeCloseTo(stats.y - u);
    else expect(safe.y + safe.h).toBeCloseTo(h - 2 * u);
    expect(safe.h).toBeGreaterThan(0);
  });
  it('puts the stats plate on u from the sides and 1.5u from the bottom, with the strip above the row', () => {
    const { stats, elevation, statsRow, u } = layouts[0][1];
    expect(stats?.x).toBeCloseTo(u);
    expect((stats?.x ?? 0) + (stats?.w ?? 0)).toBeCloseTo(w - u);
    expect((stats?.y ?? 0) + (stats?.h ?? 0)).toBeCloseTo(h - 1.5 * u);
    expect(elevation?.h).toBeCloseTo(2.2 * u);
    expect((elevation?.y ?? 0) + (elevation?.h ?? 0)).toBeLessThan(statsRow?.y ?? 0);
  });
  it('puts credits on the baseline 0.45u from the bottom', () => {
    expect(layouts[1][1].creditsBaseline).toBeCloseTo(h - 0.45 * layouts[1][1].u);
  });
  it('lands the safe area on its inset at full push-in', () => {
    const layout = layouts[0][1];
    const pad = stillPadding(layout, w, h);
    const ratio = stillPixelRatio(w, h);
    // In still pixels, the frame's centre starts (PUSH-1)/2 in; the padding there is the safe inset.
    expect(pad.left * ratio - ((PUSH - 1) / 2) * w).toBeCloseTo(layout.safe.x);
    expect(pad.top * ratio - ((PUSH - 1) / 2) * h).toBeCloseTo(layout.safe.y);
    expect(pad.right * ratio - ((PUSH - 1) / 2) * w).toBeCloseTo(w - layout.safe.x - layout.safe.w);
    expect(pad.bottom * ratio - ((PUSH - 1) / 2) * h).toBeCloseTo(h - layout.safe.y - layout.safe.h);
  });
});

describe('title plate', () => {
  it('is at (u, u) and no wider than the frame less 2u', () => {
    const { title, u } = frameLayout(1080, 1920, ALL, { titleWidth: 99_999 });
    expect(title).toMatchObject({ x: u, y: u });
    expect(title?.w).toBeCloseTo(1080 - 2 * u);
  });
  it('is as wide as its text plus padding when short', () => {
    const { title, u } = frameLayout(1080, 1920, ALL, { titleWidth: 300 });
    expect(title?.w).toBeCloseTo(300 + 1.6 * u);
  });
  it('is absent with no title and no date, or when switched off', () => {
    expect(frameLayout(720, 1280, { ...ALL, titleText: false, date: false }, { titleWidth: 0 }).title).toBeNull();
    expect(frameLayout(720, 1280, { ...ALL, title: false }, { titleWidth: 50 }).title).toBeNull();
  });
  it('is shorter with only a date than with a title and a date', () => {
    const both = frameLayout(720, 1280, ALL, { titleWidth: 100 }).title;
    const dateOnly = frameLayout(720, 1280, { ...ALL, titleText: false }, { titleWidth: 100 }).title;
    expect(dateOnly?.h).toBeLessThan(both?.h ?? 0);
  });
});

describe('photoCard', () => {
  const { width: w, height: h } = frameSize('tall', 1080);
  const layout = frameLayout(w, h, ALL, { titleWidth: 400 });
  const u = layout.u;
  it('is 8.4u x 6.3u for a landscape photo and 6.3u x 8.4u for a portrait one', () => {
    const wide = photoCard({ x: 540, y: 900 }, false, layout, w, h);
    const tall = photoCard({ x: 540, y: 900 }, true, layout, w, h);
    expect([wide.w, wide.h]).toEqual([8.4 * u, 6.3 * u]);
    expect([tall.w, tall.h]).toEqual([6.3 * u, 8.4 * u]);
  });
  it('is centred over the head and 1.2u above it', () => {
    const card = photoCard({ x: 540, y: 1000 }, false, layout, w, h);
    expect(card.x + card.w / 2).toBeCloseTo(540);
    expect(card.y + card.h).toBeCloseTo(1000 - 1.2 * u);
  });
  it('is clamped to u from each side', () => {
    expect(photoCard({ x: 0, y: 1000 }, false, layout, w, h).x).toBeCloseTo(u);
    const right = photoCard({ x: w, y: 1000 }, false, layout, w, h);
    expect(right.x + right.w).toBeCloseTo(w - u);
  });
  it('goes below the head when above would meet the title plate', () => {
    const head = { x: 540, y: 300 };
    const card = photoCard(head, false, layout, w, h);
    expect(card.y).toBeCloseTo(head.y + 1.2 * u);
  });
  it('never covers the head or the stats plate when it has room', () => {
    const head = { x: 540, y: 300 };
    const card = photoCard(head, false, layout, w, h);
    expect(card.y + card.h).toBeLessThanOrEqual(layout.stats?.y ?? h);
  });
  it('stays above the title floor on a plain frame', () => {
    const plain = frameLayout(w, h, NONE, { titleWidth: 0 });
    expect(photoCard({ x: 540, y: 400 }, false, plain, w, h).y).toBeGreaterThanOrEqual(plain.u);
  });
});

describe('previewSize', () => {
  it('fits each shape in the box with its own proportions', () => {
    expect(previewSize('tall', { width: 1000, height: 640 })).toEqual({ width: 360, height: 640 });
    expect(previewSize('square', { width: 1000, height: 520 })).toEqual({ width: 520, height: 520 });
    expect(previewSize('wide', { width: 720, height: 1000 })).toEqual({ width: 720, height: 405 });
  });
  it('never goes below one pixel', () => {
    expect(previewSize('tall', { width: 0, height: 0 })).toEqual({ width: 1, height: 1 });
  });
});

describe('ellipsize', () => {
  const measure = (s: string) => s.length * 10;
  it('keeps text that fits', () => {
    expect(ellipsize('Durmitor loop', 130, measure)).toBe('Durmitor loop');
  });
  it('cuts to one line with an ellipsis', () => {
    expect(ellipsize('Durmitor loop in autumn', 100, measure)).toBe('Durmitor…');
    expect(measure(ellipsize('Durmitor loop in autumn', 100, measure))).toBeLessThanOrEqual(100);
  });
  it('drops a trailing space before the ellipsis', () => {
    expect(ellipsize('ab cd ef', 40, measure)).toBe('ab…');
  });
  it('gives only the ellipsis when nothing fits', () => {
    expect(ellipsize('Durmitor', 5, measure)).toBe('…');
  });
});
