// What the frame painter reads: the route in the map still's pixels (simplified, with the pace at each point), where
// the head is at any moment, the figures that count up and the elevation profile. Pure; the map's projection is
// injected by the caller (mapStill.ts), so nothing here needs a browser.
import { intlTag } from '../../i18n/ui';
import { ui } from '../../i18n/ui/video';
import { heightMeasure, distanceMeasure, number, type Units } from '../gpx/format';
import { minMaxIndices } from '../gpx/downsample';
import { simplifyIndices } from '../gpx/simplify';
import type { Series } from './series';
import { PUSH } from './spec';
import type { StatId } from './messages';

/** One unbroken line of the route in still pixels. `frac` is how much of the whole route is drawn on reaching each point. */
export type RouteSegment = { x: Float32Array; y: Float32Array; frac: Float64Array };
export type Route = { segments: RouteSegment[] };

/** The most points one drawn segment keeps. */
export const MAX_SEGMENT_POINTS = 5000;
const PIXELS_PER_DEGREE = 111_320;

/**
 * Splits the projected track at its segment starts, thins each segment to `budget` points (Ramer-Douglas-Peucker with
 * a tolerance in pixels) and tags every kept point with the route fraction it is reached at.
 */
export function buildRoute(
  xs: ArrayLike<number>,
  ys: ArrayLike<number>,
  pace: ArrayLike<number>,
  segmentStarts: readonly number[],
  budget = MAX_SEGMENT_POINTS,
): Route {
  const n = xs.length;
  const total = n > 0 ? pace[n - 1] : 0;
  const starts = segmentStarts.length > 0 ? segmentStarts : [0];
  const segments: RouteSegment[] = [];
  for (const [k, start] of starts.entries()) {
    const end = starts[k + 1] ?? n;
    if (end <= start) continue;
    const length = end - start;
    // simplifyIndices works in degrees; pixels divided by 111,320 near the equator make its metres equal our pixels.
    const kept =
      length > budget
        ? simplifyIndices(
            [
              Array.from({ length }, (_, i) => ({
                lon: xs[start + i] / PIXELS_PER_DEGREE,
                lat: ys[start + i] / PIXELS_PER_DEGREE,
                ele: null,
                time: null,
              })),
            ],
            budget,
          )[0]
        : Array.from({ length }, (_, i) => i);
    segments.push({
      x: Float32Array.from(kept, (i) => xs[start + i]),
      y: Float32Array.from(kept, (i) => ys[start + i]),
      frac: Float64Array.from(kept, (i) => (total > 0 ? pace[start + i] / total : 0)),
    });
  }
  return { segments };
}

/** The head of the route at a fraction: the segment it is in, how many of its points are behind it, and where it is. */
export type Position = { segment: number; through: number; x: number; y: number };

/** First index of `values[from..]` with value >= target (or the length when none). */
function lowerBound(values: ArrayLike<number>, target: number, from = 0): number {
  let lo = from;
  let hi = values.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (values[mid] < target) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

/** Null for a route with no points. */
export function positionAt(route: Route, fraction: number): Position | null {
  const f = Math.min(1, Math.max(0, fraction));
  const { segments } = route;
  if (segments.length === 0) return null;
  let s = segments.findIndex((seg) => seg.frac[seg.frac.length - 1] >= f);
  if (s < 0) s = segments.length - 1;
  const seg = segments[s];
  const k = Math.min(lowerBound(seg.frac, f), seg.frac.length - 1);
  if (k === 0) return { segment: s, through: 0, x: seg.x[0], y: seg.y[0] };
  const span = seg.frac[k] - seg.frac[k - 1];
  const t = span > 0 ? Math.min(1, Math.max(0, (f - seg.frac[k - 1]) / span)) : 1;
  return {
    segment: s,
    through: k,
    x: seg.x[k - 1] + (seg.x[k] - seg.x[k - 1]) * t,
    y: seg.y[k - 1] + (seg.y[k] - seg.y[k - 1]) * t,
  };
}

/** Where a fraction falls in the track's own points: the step it is in and how far through it. */
function rawAt(series: Series, fraction: number): { i: number; t: number } {
  const { pace } = series;
  const n = pace.length;
  if (n < 2) return { i: 0, t: 0 };
  const target = Math.min(1, Math.max(0, fraction)) * pace[n - 1];
  const k = Math.min(Math.max(1, lowerBound(pace, target)), n - 1);
  const span = pace[k] - pace[k - 1];
  return { i: k - 1, t: span > 0 ? Math.min(1, Math.max(0, (target - pace[k - 1]) / span)) : 1 };
}

const lerp = (a: Float64Array, i: number, t: number): number => a[i] + (a[Math.min(i + 1, a.length - 1)] - a[i]) * t;

/** The fraction at which the track's point `index` is reached. */
export function fractionOfPoint(series: Series, index: number): number {
  const total = series.pace[series.pace.length - 1];
  return total > 0 ? series.pace[Math.min(Math.max(0, index), series.pace.length - 1)] / total : 0;
}

export type StatCell = { id: StatId; value: string; unit: string };

/** `h:mm` with unit h from an hour, else `m:ss` with unit min. */
export function elapsedMeasure(seconds: number): { value: string; unit: string } {
  const whole = Math.max(0, Math.floor(seconds));
  const pad = (n: number) => number(n, 0, intlTag()).padStart(2, '0');
  if (whole >= 3600)
    return { value: `${Math.floor(whole / 3600)}:${pad(Math.floor((whole % 3600) / 60))}`, unit: ui.frame.hours };
  return { value: `${Math.floor(whole / 60)}:${pad(whole % 60)}`, unit: ui.frame.minutes };
}

/** Distance, time and climb so far at a fraction, leaving out what the track lacks. At 1 they are the panel's figures. */
export function statsAt(series: Series, fraction: number, units: Units): StatCell[] {
  const { i, t } = rawAt(series, fraction);
  const cells: StatCell[] = [{ id: 'distance', ...distanceMeasure(lerp(series.distance, i, t), units, intlTag()) }];
  if (series.elapsed) cells.push({ id: 'time', ...elapsedMeasure(lerp(series.elapsed, i, t)) });
  if (series.climb) cells.push({ id: 'climb', ...heightMeasure(lerp(series.climb, i, t), units, intlTag()) });
  return cells;
}

/** How far along the distance axis a fraction of the route is, 0-1, for the elevation cursor. */
export function distanceFraction(series: Series, fraction: number): number {
  const total = series.distance[series.distance.length - 1];
  if (!(total > 0)) return 0;
  const { i, t } = rawAt(series, fraction);
  return lerp(series.distance, i, t) / total;
}

export const PROFILE_COLUMNS = 240;
export type Profile = { x: Float32Array; y: Float32Array };

/** The elevation by distance in at most 240 columns, both axes 0-1; null when no point has an elevation. */
export function profile(
  distance: ArrayLike<number>,
  ele: ArrayLike<number>,
  columns = PROFILE_COLUMNS,
): Profile | null {
  const n = ele.length;
  const total = n > 0 ? distance[n - 1] : 0;
  if (n < 2 || !(total > 0)) return null;
  // A missing elevation holds the one before it (and the first known one fills the start).
  const filled = new Float64Array(n);
  let previous = Number.NaN;
  for (let i = 0; i < n; i++) {
    if (!Number.isNaN(ele[i])) previous = ele[i];
    filled[i] = previous;
  }
  const firstKnown = filled.find((v) => !Number.isNaN(v));
  if (firstKnown === undefined) return null;
  for (let i = 0; i < n && Number.isNaN(filled[i]); i++) filled[i] = firstKnown;
  const keep = minMaxIndices(filled, columns);
  let min = Infinity;
  let max = -Infinity;
  for (const i of keep) {
    min = Math.min(min, filled[i]);
    max = Math.max(max, filled[i]);
  }
  const range = max - min || 1;
  return {
    x: Float32Array.from(keep, (i) => distance[i] / total),
    y: Float32Array.from(keep, (i) => (filled[i] - min) / range),
  };
}

/** A still pixel in the frame at a push-in of `zoom` (0 shows the whole still, 1 its centre at full size). */
export function toFrame(x: number, y: number, zoom: number, w: number, h: number): { x: number; y: number } {
  const s = 1 + (PUSH - 1) * Math.min(1, Math.max(0, zoom));
  const sw = (w * PUSH) / s;
  const sh = (h * PUSH) / s;
  const ox = (w * PUSH - sw) / 2;
  const oy = (h * PUSH - sh) / 2;
  return { x: ((x - ox) * w) / sw, y: ((y - oy) * h) / sh };
}

/** The part of the still the frame shows at `zoom`, for `drawImage`. */
export function stillWindow(zoom: number, w: number, h: number): { sx: number; sy: number; sw: number; sh: number } {
  const s = 1 + (PUSH - 1) * Math.min(1, Math.max(0, zoom));
  const sw = (w * PUSH) / s;
  const sh = (h * PUSH) / s;
  return { sx: (w * PUSH - sw) / 2, sy: (h * PUSH - sh) / 2, sw, sh };
}

// ---- Longitudes, bounds and what shows --------------------------------------------------------------------------

/** Longitudes shifted by whole turns so each point is within 180 degrees of the one before: a track over the antimeridian stays in one piece. */
export function unwrapLongitudes(lon: ArrayLike<number>): Float64Array {
  const out = new Float64Array(lon.length);
  let shift = 0;
  for (let i = 0; i < lon.length; i++) {
    if (i > 0) {
      const jump = lon[i] + shift - out[i - 1];
      if (jump > 180) shift -= 360;
      else if (jump < -180) shift += 360;
    }
    out[i] = lon[i] + shift;
  }
  return out;
}

/** West, south, east, north of the points; null with none. Longitudes should be unwrapped first. */
export function boundsOfPoints(
  lon: ArrayLike<number>,
  lat: ArrayLike<number>,
): [number, number, number, number] | null {
  if (lon.length === 0) return null;
  let west = Infinity;
  let east = -Infinity;
  let south = Infinity;
  let north = -Infinity;
  for (let i = 0; i < lon.length; i++) {
    west = Math.min(west, lon[i]);
    east = Math.max(east, lon[i]);
    south = Math.min(south, lat[i]);
    north = Math.max(north, lat[i]);
  }
  return [west, south, east, north];
}

/** True when the track has no length to draw: fewer than two points, or all on one spot. */
export function tooShort(cumulative: ArrayLike<number>): boolean {
  return cumulative.length < 2 || !(cumulative[cumulative.length - 1] > 0);
}

/** What the visitor's switches turn into for this track: the title plate, the stats row and the strip show only when they can. */
export function plateFlags(
  settings: { title: string; showTitle: boolean; showStats: boolean; showElevation: boolean },
  track: { hasTimes: boolean; hasElevation: boolean },
): { title: boolean; titleText: boolean; date: boolean; stats: boolean; elevation: boolean } {
  const titleText = settings.title.trim() !== '';
  const date = track.hasTimes;
  return {
    title: settings.showTitle && (titleText || date),
    titleText: settings.showTitle && titleText,
    date: settings.showTitle && date,
    stats: settings.showStats,
    elevation: settings.showElevation && track.hasElevation,
  };
}
