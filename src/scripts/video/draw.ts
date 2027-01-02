// Paints one frame of the trip video. The only place that touches a canvas: the preview and the full-size render both
// call `drawFrame` with a scene built at their own size, so the preview is the same picture, smaller. Everything is
// measured in the frame's unit u = min(W, H) / 24 (see layout.ts).
import type { Fonts } from '../poster/fonts';
import { ellipsize, photoCard, type FrameLayout } from './layout';
import { intlTag } from '../../i18n/ui';
import { FRAME } from './messages';
import { positionAt, stillWindow, toFrame, type Profile, type Route, type StatCell } from './scene';
import type { MapLook } from './spec';
import type { FrameState } from './timeline';

/** Either kind of 2D context: the preview draws on a canvas element, the render on an OffscreenCanvas where there is one. */
export type Ctx2D = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;

/** A photo of the video: its bitmap, and the track point it is placed at. */
export type ScenePhoto = { bitmap: ImageBitmap; portrait: boolean };

export type Scene = {
  width: number;
  height: number;
  look: MapLook;
  /** The map still: `width x PUSH` by `height x PUSH` pixels, scaled to match if the bitmap is a little different. */
  still: ImageBitmap;
  route: Route;
  layout: FrameLayout;
  /** The title as typed (cut to one line when drawn). */
  title: string;
  /** The end card's title: the one typed, or the file's name when it is empty. */
  cardTitle: string;
  /** The date under the title, or null. */
  date: string | null;
  /** The stats at a moment of the route; empty when the switch is off. */
  statsAt(fraction: number): StatCell[];
  /** The elevation profile and where "now" is on its distance axis, or null. */
  profile: Profile | null;
  cursorAt(fraction: number): number;
  /** The end card's totals line. */
  totals: string;
  photos: ReadonlyMap<string, ScenePhoto>;
};

const NAVY = '#0c1220';
const CREAM = '#faf7f0';
const GOLD = '#f0c26b';
const CORAL = '#ee6b4d';
const MUTED = '#aab4c8';
const PLATE = 'rgba(12,18,32,.74)';
const CARD = '#121a2b';
/** The map's land colour, behind the credits' halo. */
const LAND: Record<MapLook, string> = { night: '#1a2130', paper: '#f2efe9' };
const CREDIT: Record<MapLook, string> = { night: '#c9cfdb', paper: '#3d4456' };
const GHOST: Record<MapLook, string> = { night: 'rgba(250,247,240,.22)', paper: 'rgba(22,32,58,.28)' };

const rounded = (fonts: Fonts) => `ui-rounded, 'SF Pro Rounded', ${fonts.sans}`;

/** The widest line of the title plate, in pixels at this frame size, and the title cut to fit the frame. */
export function measureTitle(
  ctx: Ctx2D,
  fonts: Fonts,
  w: number,
  h: number,
  title: string,
  date: string | null,
): { text: string; width: number } {
  const u = Math.min(w, h) / 24;
  ctx.font = `600 ${1.45 * u}px ${fonts.serif}`;
  const text = ellipsize(title.trim(), w - 2 * u - 1.6 * u, (s) => ctx.measureText(s).width);
  const titleWidth = text ? ctx.measureText(text).width : 0;
  ctx.font = `${0.62 * u}px ${fonts.sans}`;
  const dateWidth = date ? ctx.measureText(date).width : 0;
  return { text, width: Math.max(titleWidth, dateWidth) };
}

function roundRect(ctx: Ctx2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}

function plate(ctx: Ctx2D, r: { x: number; y: number; w: number; h: number }, u: number) {
  ctx.fillStyle = PLATE;
  roundRect(ctx, r.x, r.y, r.w, r.h, 0.6 * u);
  ctx.fill();
}

const easeOut = (t: number) => 1 - (1 - t) ** 3;

export function drawFrame(ctx: Ctx2D, scene: Scene, state: FrameState, fonts: Fonts): void {
  const { width: w, height: h, layout, look } = scene;
  const u = layout.u;
  ctx.save();
  ctx.setLineDash([]);
  ctx.globalAlpha = 1;

  // 1. The map still, pushed in over the whole video.
  const win = stillWindow(state.zoom, w, h);
  const scaleX = scene.still.width / (w * 1.04);
  const scaleY = scene.still.height / (h * 1.04);
  ctx.drawImage(scene.still, win.sx * scaleX, win.sy * scaleY, win.sw * scaleX, win.sh * scaleY, 0, 0, w, h);

  // 2. The route: the ghost of what is still to come, then casing and gold up to now.
  const head = positionAt(scene.route, state.fraction);
  const at = (x: number, y: number) => toFrame(x, y, state.zoom, w, h);
  const trace = (partial: boolean) => {
    ctx.beginPath();
    for (const [s, seg] of scene.route.segments.entries()) {
      if (partial && head && s > head.segment) break;
      const last = partial && head && s === head.segment ? head.through : seg.x.length;
      for (let i = 0; i < last; i++) {
        const p = at(seg.x[i], seg.y[i]);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      if (partial && head && s === head.segment) {
        const p = at(head.x, head.y);
        if (last === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
    }
  };
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = GHOST[look];
  ctx.lineWidth = 0.22 * u;
  ctx.setLineDash([0.5 * u, 0.45 * u]);
  trace(false);
  ctx.stroke();
  ctx.setLineDash([]);
  if (head && state.fraction > 0) {
    trace(true);
    ctx.strokeStyle = NAVY;
    ctx.lineWidth = 0.62 * u;
    ctx.stroke();
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 0.36 * u;
    ctx.stroke();
  }

  // 3. Start ring, the head while drawing, the finish when done.
  const first = scene.route.segments[0];
  const lastSeg = scene.route.segments[scene.route.segments.length - 1];
  if (first && lastSeg) {
    const start = at(first.x[0], first.y[0]);
    ctx.beginPath();
    ctx.arc(start.x, start.y, 0.42 * u, 0, Math.PI * 2);
    ctx.fillStyle = NAVY;
    ctx.fill();
    ctx.strokeStyle = CREAM;
    ctx.lineWidth = 0.2 * u;
    ctx.stroke();
    if (state.fraction >= 1 || state.endCard > 0) {
      const finish = at(lastSeg.x[lastSeg.x.length - 1], lastSeg.y[lastSeg.y.length - 1]);
      ctx.beginPath();
      ctx.arc(finish.x, finish.y, 0.42 * u, 0, Math.PI * 2);
      ctx.fillStyle = CORAL;
      ctx.fill();
      ctx.stroke();
    } else if (head && state.fraction > 0) {
      const p = at(head.x, head.y);
      ctx.beginPath();
      ctx.arc(p.x, p.y, 0.62 * u, 0, Math.PI * 2);
      ctx.fillStyle = CREAM;
      ctx.fill();
      ctx.strokeStyle = NAVY;
      ctx.lineWidth = 0.2 * u;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(p.x, p.y, 0.24 * u, 0, Math.PI * 2);
      ctx.fillStyle = CORAL;
      ctx.fill();
    }
  }

  // 4. A photo card, popping in over the head.
  const photo = state.photo ? scene.photos.get(state.photo.id) : undefined;
  if (state.photo && photo && head) {
    const p = at(head.x, head.y);
    const card = photoCard(p, photo.portrait, layout, w, h);
    const t = easeOut(state.photo.appear);
    const scale = 0.6 + 0.4 * t;
    ctx.save();
    ctx.globalAlpha = t;
    ctx.translate(card.x + card.w / 2, card.y + card.h / 2);
    ctx.scale(scale, scale);
    ctx.translate(-card.w / 2, -card.h / 2);
    ctx.shadowColor = 'rgba(0,0,0,.4)';
    ctx.shadowBlur = 0.8 * u;
    ctx.shadowOffsetY = 0.25 * u;
    ctx.fillStyle = CREAM;
    roundRect(ctx, -0.2 * u, -0.2 * u, card.w + 0.4 * u, card.h + 0.4 * u, 0.6 * u);
    ctx.fill();
    ctx.shadowColor = 'transparent';
    roundRect(ctx, 0, 0, card.w, card.h, 0.45 * u);
    ctx.clip();
    // Cover: fill the card, cut the photo's overflow evenly.
    const { bitmap } = photo;
    const cover = Math.max(card.w / bitmap.width, card.h / bitmap.height);
    const sw = card.w / cover;
    const sh = card.h / cover;
    ctx.drawImage(bitmap, (bitmap.width - sw) / 2, (bitmap.height - sh) / 2, sw, sh, 0, 0, card.w, card.h);
    ctx.restore();
  }

  // 5. Plates.
  if (layout.title) {
    plate(ctx, layout.title, u);
    ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'left';
    const x = layout.title.x + 0.8 * u;
    let y = layout.title.y + 0.5 * u;
    if (scene.title.trim()) {
      ctx.font = `600 ${1.45 * u}px ${fonts.serif}`;
      ctx.fillStyle = CREAM;
      const text = ellipsize(scene.title.trim(), layout.title.w - 1.6 * u, (s) => ctx.measureText(s).width);
      y += 1.45 * u;
      ctx.fillText(text, x, y);
      y += 0.15 * u;
    }
    if (scene.date) {
      ctx.font = `${0.62 * u}px ${fonts.sans}`;
      ctx.fillStyle = MUTED;
      ctx.fillText(scene.date, x, y + 0.62 * u * 1.05);
    }
  }
  if (layout.stats) {
    plate(ctx, layout.stats, u);
    if (layout.elevation && scene.profile) drawStrip(ctx, scene, state, layout.elevation, u);
    if (layout.statsRow) drawStats(ctx, scene.statsAt(state.fraction), layout.statsRow, u, fonts);
  }

  // 6. The end card.
  if (state.endCard > 0) drawEndCard(ctx, scene, state.endCard, fonts);

  // 7. Credits on every frame, over everything.
  drawCredits(ctx, scene, fonts);
  ctx.restore();
}

function drawStrip(
  ctx: Ctx2D,
  scene: Scene,
  state: FrameState,
  r: { x: number; y: number; w: number; h: number },
  u: number,
) {
  const profile = scene.profile;
  if (!profile) return;
  const now = scene.cursorAt(state.fraction);
  const area = (until: number) => {
    ctx.beginPath();
    ctx.moveTo(r.x, r.y + r.h);
    for (let i = 0; i < profile.x.length; i++) {
      const x = profile.x[i];
      if (x > until) {
        // Cut the area at the cursor, on the line between this column and the one before.
        const px = profile.x[i - 1] ?? 0;
        const py = profile.y[i - 1] ?? profile.y[i];
        const t = x > px ? (until - px) / (x - px) : 0;
        ctx.lineTo(r.x + until * r.w, r.y + r.h - (py + (profile.y[i] - py) * t) * r.h);
        break;
      }
      ctx.lineTo(r.x + x * r.w, r.y + r.h - profile.y[i] * r.h);
    }
    ctx.lineTo(r.x + Math.min(until, 1) * r.w, r.y + r.h);
    ctx.closePath();
  };
  ctx.fillStyle = 'rgba(63,182,178,.35)';
  area(1);
  ctx.fill();
  ctx.fillStyle = 'rgba(240,194,107,.55)';
  area(now);
  ctx.fill();
  // The gold line over the part done.
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 0.08 * u;
  ctx.beginPath();
  for (let i = 0; i < profile.x.length && profile.x[i] <= now; i++) {
    const x = r.x + profile.x[i] * r.w;
    const y = r.y + r.h - profile.y[i] * r.h;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.fillStyle = CREAM;
  ctx.fillRect(r.x + now * r.w - 0.04 * u, r.y, 0.08 * u, r.h);
}

function drawStats(
  ctx: Ctx2D,
  cells: readonly StatCell[],
  r: { x: number; y: number; w: number; h: number },
  u: number,
  fonts: Fonts,
) {
  if (cells.length === 0) return;
  const column = r.w / cells.length;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  for (const [i, cell] of cells.entries()) {
    const x = r.x + i * column;
    ctx.font = `600 ${1.2 * u}px ${rounded(fonts)}`;
    ctx.fillStyle = CREAM;
    const valueY = r.y + 1.2 * u;
    ctx.fillText(cell.value, x, valueY);
    const valueWidth = ctx.measureText(cell.value).width;
    ctx.font = `${0.6 * u}px ${fonts.sans}`;
    ctx.fillStyle = MUTED;
    ctx.fillText(cell.unit, x + valueWidth + 0.25 * u, valueY);
    ctx.font = `${0.46 * u}px ${fonts.sans}`;
    if ('letterSpacing' in ctx) ctx.letterSpacing = `${0.06 * 0.46 * u}px`;
    ctx.fillText(FRAME[cell.id].toLocaleUpperCase(intlTag()), x, valueY + 0.46 * u * 1.5);
    if ('letterSpacing' in ctx) ctx.letterSpacing = '0px';
  }
}

function drawEndCard(ctx: Ctx2D, scene: Scene, amount: number, fonts: Fonts) {
  const { width: w, height: h, layout } = scene;
  const u = layout.u;
  ctx.save();
  ctx.fillStyle = CARD;
  ctx.globalAlpha = 0.94 * amount;
  ctx.fillRect(0, 0, w, h);
  ctx.globalAlpha = amount;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  const cx = w / 2;
  // The route mark: a gold line on its casing, a cream start ring and a coral flag, 3.4u wide.
  const markW = 3.4 * u;
  const markY = h / 2 - 3.6 * u;
  const pts: [number, number][] = [
    [cx - markW / 2, markY + 1.2 * u],
    [cx - markW / 6, markY + 0.2 * u],
    [cx + markW / 6, markY + 1.6 * u],
    [cx + markW / 2, markY + 0.6 * u],
  ];
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  pts.forEach(([x, y], i) => (i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y)));
  ctx.strokeStyle = NAVY;
  ctx.lineWidth = 0.5 * u;
  ctx.stroke();
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 0.28 * u;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(pts[0][0], pts[0][1], 0.32 * u, 0, Math.PI * 2);
  ctx.fillStyle = NAVY;
  ctx.fill();
  ctx.strokeStyle = CREAM;
  ctx.lineWidth = 0.15 * u;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(pts[3][0], pts[3][1], 0.32 * u, 0, Math.PI * 2);
  ctx.fillStyle = CORAL;
  ctx.fill();
  ctx.stroke();
  let y = markY + 4.6 * u;
  ctx.font = `600 ${1.9 * u}px ${fonts.serif}`;
  ctx.fillStyle = CREAM;
  ctx.fillText(
    ellipsize(scene.cardTitle, w - 3 * u, (s) => ctx.measureText(s).width),
    cx,
    y,
  );
  y += 1.9 * u;
  ctx.font = `${0.8 * u}px ${rounded(fonts)}`;
  ctx.fillStyle = MUTED;
  ctx.fillText(scene.totals, cx, y);
  y += 1.8 * u;
  ctx.font = `600 ${0.62 * u}px ${fonts.sans}`;
  ctx.fillStyle = GOLD;
  ctx.fillText(FRAME.madeWith, cx, y);
  ctx.restore();
}

function drawCredits(ctx: Ctx2D, scene: Scene, fonts: Fonts) {
  const { width: w, layout, look } = scene;
  const u = layout.u;
  ctx.font = `${0.42 * u}px ${fonts.sans}`;
  ctx.textBaseline = 'alphabetic';
  ctx.lineJoin = 'round';
  ctx.lineWidth = 0.3 * u;
  ctx.strokeStyle = LAND[look];
  ctx.fillStyle = CREDIT[look];
  const y = layout.creditsBaseline;
  ctx.textAlign = 'left';
  ctx.strokeText(FRAME.site, u, y);
  ctx.fillText(FRAME.site, u, y);
  ctx.textAlign = 'right';
  ctx.strokeText(FRAME.credit, w - u, y);
  ctx.fillText(FRAME.credit, w - u, y);
}
