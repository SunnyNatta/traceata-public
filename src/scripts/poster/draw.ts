// Paints the poster onto a canvas context, in poster pixels, from the layout and the projected tracks. No logic of its
// own beyond drawing: what goes where is decided in layout.ts, projection.ts and totals.ts (all tested). Used for the
// live preview (scaled to the preview box) and for the download (at full size, on an OffscreenCanvas where it exists).
import type { Country } from '../../data/countries';
import { TRAIL_WIDTH, trailMarkPaths } from '../gpx/markers';
import type { Fonts } from './fonts';
import { fitSize, fitText, posterLayout, SIZES, type Rect, type SizeId } from './layout';
import { lookOf, type LookId } from './palette';
import type { Run } from './privacy';
import { viewFor, WORLD_BOUNDS, type Bounds, type Box, type Fit } from './projection';
import type { PosterTotal } from './totals';

export type Context = CanvasRenderingContext2D | OffscreenCanvasRenderingContext2D;

export type PosterModel = {
  size: SizeId;
  look: LookId;
  title: string;
  subtitle: string;
  totals: readonly PosterTotal[];
  countries: readonly string[];
  /** Each file's runs to draw: one `Path2D` per file. */
  files: readonly (readonly Run[])[];
  /** The box around all the runs, or null when there is nothing to draw. */
  bounds: Bounds | null;
  borders: readonly Country[];
};

const PADDING = 0.06;
const LINE_WIDTH = 0.0025;
const ROUTE_ALPHA = 0.7;
const BORDER_WIDTH = 0.0008;

function intersects(a: Bounds, b: Bounds): boolean {
  return a.west <= b.east && a.east >= b.west && a.south <= b.north && a.north >= b.south;
}

/** Whether a country's box shows in the view, allowing for the map wrapping round the date line. */
function inView(box: readonly [number, number, number, number], view: Bounds): boolean {
  const [w, s, e, n] = box;
  return [-360, 0, 360].some((shift) => intersects({ west: w + shift, south: s, east: e + shift, north: n }, view));
}

function tracePath(path: Path2D, fit: Fit, runs: readonly Run[], stride = 1): void {
  for (const run of runs) {
    const last = run.lon.length - 1;
    for (let i = 0; i <= last; i += stride) {
      // A thinned run still ends where the real one does.
      if (i + stride > last && i !== last) i = last;
      const [x, y] = fit.project(run.lon[i], run.lat[i]);
      const jump = i > 0 && fit.breaksAtDateLine && Math.abs(run.lon[i] - run.lon[i - 1]) > 180;
      if (i === 0 || jump) path.moveTo(x, y);
      else path.lineTo(x, y);
    }
  }
}

function drawMap(ctx: Context, model: PosterModel, rect: Rect, short: number, stride: number): void {
  const look = lookOf(model.look);
  const box: Box = { x: rect.x, y: rect.y, width: rect.width, height: rect.height };
  const fit = viewFor(model.bounds ?? WORLD_BOUNDS, box, PADDING);
  ctx.save();
  ctx.beginPath();
  ctx.rect(rect.x, rect.y, rect.width, rect.height);
  ctx.clip();
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Borders of the countries in view, under the routes.
  ctx.strokeStyle = look.border;
  ctx.lineWidth = Math.max(1, BORDER_WIDTH * short);
  const borders = new Path2D();
  for (const country of model.borders) {
    if (!inView(country.bbox, fit.visible)) continue;
    for (const polygon of country.polygons) {
      if (!inView(polygon.bbox, fit.visible)) continue;
      for (const ring of polygon.rings) {
        const runs: Run = { lon: [], lat: [] };
        for (let i = 0; i < ring.length; i += 2) {
          runs.lon.push(ring[i]);
          runs.lat.push(ring[i + 1]);
        }
        tracePath(borders, fit, [runs]);
      }
    }
  }
  ctx.stroke(borders);

  // Routes: one path per file, translucent so busy places glow.
  ctx.strokeStyle = look.route;
  ctx.lineWidth = LINE_WIDTH * short;
  ctx.globalAlpha = ROUTE_ALPHA;
  for (const runs of model.files) {
    const path = new Path2D();
    tracePath(path, fit, runs, stride);
    ctx.stroke(path);
  }
  ctx.restore();
}

function setSpacing(ctx: Context, px: number): void {
  if ('letterSpacing' in ctx) ctx.letterSpacing = `${px}px`;
}

/**
 * Paints the whole poster. `scale` maps poster pixels to canvas pixels (1 for the download); `stride` draws every
 * n-th point of the routes, for a preview of a very large set where the difference can't be seen.
 */
export function drawPoster(ctx: Context, model: PosterModel, fonts: Fonts, scale = 1, stride = 1): void {
  const { width, height } = SIZES[model.size];
  const short = Math.min(width, height);
  const look = lookOf(model.look);
  const layout = posterLayout(model.size, model.totals.length, model.countries.length);

  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  ctx.globalAlpha = 1;
  ctx.fillStyle = look.background;
  ctx.fillRect(0, 0, width, height);
  drawMap(ctx, model, layout.map, short, stride);

  ctx.globalAlpha = 1;
  ctx.textBaseline = 'top';
  ctx.textAlign = 'left';
  setSpacing(ctx, 0);

  // Title: shrinks to fit one line.
  const titleFont = (size: number) => `600 ${size}px ${fonts.serif}`;
  const measure = (text: string, font: string) => {
    ctx.font = font;
    return ctx.measureText(text).width;
  };
  const titleSize = fitSize(model.title, layout.title.rect.width, layout.title.fontSize, (t, s) =>
    measure(t, titleFont(s)),
  );
  ctx.font = titleFont(titleSize);
  ctx.fillStyle = look.ink;
  ctx.fillText(model.title, layout.title.rect.x, layout.title.rect.y);

  if (model.subtitle) {
    const subFont = (size: number) => `400 ${size}px ${fonts.sans}`;
    const subSize = fitSize(model.subtitle, layout.subtitle.rect.width, layout.subtitle.fontSize, (t, s) =>
      measure(t, subFont(s)),
    );
    ctx.font = subFont(subSize);
    ctx.fillStyle = look.inkMuted;
    ctx.fillText(model.subtitle, layout.subtitle.rect.x, layout.subtitle.rect.y);
  }

  // Totals: a small overline and a big number with its unit.
  model.totals.forEach((total, i) => {
    const cell = layout.totals.cells[i];
    if (!cell) return;
    ctx.font = `600 ${layout.totals.labelSize}px ${fonts.sans}`;
    setSpacing(ctx, layout.totals.labelSize * 0.08);
    ctx.fillStyle = look.inkMuted;
    const label = total.label.toUpperCase();
    const labelFit = fitSize(label, cell.width * 0.86, layout.totals.labelSize, (t, s) =>
      measure(t, `600 ${s}px ${fonts.sans}`),
    );
    ctx.font = `600 ${labelFit}px ${fonts.sans}`;
    ctx.fillText(label, cell.x, cell.y);
    setSpacing(ctx, 0);

    const valueY = cell.y + layout.totals.labelSize * 1.3 + layout.totals.labelSize * 0.6;
    const both = (_text: string, size: number) =>
      measure(total.value, `600 ${size}px ${fonts.serif}`) +
      (total.unit ? size * 0.2 + measure(total.unit, `500 ${size * 0.55}px ${fonts.sans}`) : 0);
    const size = fitSize(total.value, cell.width * 0.86, layout.totals.valueSize, both);
    ctx.font = `600 ${size}px ${fonts.serif}`;
    ctx.fillStyle = look.ink;
    ctx.fillText(total.value, cell.x, valueY);
    if (total.unit) {
      const used = measure(total.value, `600 ${size}px ${fonts.serif}`);
      ctx.font = `500 ${size * 0.55}px ${fonts.sans}`;
      ctx.fillStyle = look.inkMuted;
      ctx.textBaseline = 'alphabetic';
      ctx.fillText(total.unit, cell.x + used + size * 0.2, valueY + size * 0.95);
      ctx.textBaseline = 'top';
    }
  });

  // Countries: up to two lines.
  if (model.countries.length > 0) {
    const countryFont = `400 ${layout.countries.fontSize}px ${fonts.sans}`;
    ctx.font = countryFont;
    const lines = fitText(
      model.countries,
      layout.countries.rect.width,
      layout.countries.maxLines,
      (t) => ctx.measureText(t).width,
    );
    ctx.fillStyle = look.inkMuted;
    lines.forEach((line, i) => {
      ctx.fillText(line, layout.countries.rect.x, layout.countries.rect.y + i * layout.countries.lineHeight);
    });
  }

  // Footer: the trail mark and the site, in the bottom-right corner.
  const footer = layout.footer;
  ctx.font = `500 ${footer.fontSize}px ${fonts.sans}`;
  ctx.fillStyle = look.inkFaint;
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';
  const textRight = footer.rect.x + footer.rect.width;
  const middle = footer.rect.y + footer.rect.height / 2;
  ctx.fillText('traceata.com', textRight, middle);
  const textWidth = ctx.measureText('traceata.com').width;
  const side = footer.fontSize * 1.6;
  const mark = trailMarkPaths(side, { x: textRight - textWidth - footer.fontSize * 0.5 - side, y: middle - side / 2 });
  ctx.strokeStyle = look.inkFaint;
  ctx.lineWidth = TRAIL_WIDTH * side;
  ctx.lineCap = 'round';
  for (const d of [mark.stem, mark.leftArm, mark.rightArm]) ctx.stroke(new Path2D(d));
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
}
