// The numbers on the overview: date range, distance, ways of moving, places, days, years and months. Pure; every
// function takes a half-open time range so one selection (year, month, trip) uses them all the same way.
import { haversineMeters } from '../gpx/geo';
import type { HistoryData, MoveType } from './model';
import { dayNumber, rangeOf, type Range, type Zone, MS } from './zone';
import { Clusters } from './cluster';

/** Steps above this speed, or between points further apart in time than an hour, are not one journey. */
export const MAX_STEP_KMH = 1000;
export const MAX_STEP_GAP_MS = MS.hour;
export const PLACE_CLUSTER_METERS = 100;

const inside = (t: number, r: Range) => t >= r.from && t < r.to;

/** First index with `t[i] >= value` (binary search; `t` is sorted). */
export function lowerBound(t: Float64Array, value: number): number {
  let lo = 0;
  let hi = t.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (t[mid] < value) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

/** The index range `[i0, i1)` of the points inside the time range. */
export function pointSpan(data: HistoryData, range: Range): [number, number] {
  return [lowerBound(data.points.t, range.from), lowerBound(data.points.t, range.to)];
}

/** The first and last moment anything was recorded, or null for an empty history. */
export function dateRange(data: HistoryData): Range | null {
  let from = Infinity;
  let to = -Infinity;
  const n = data.points.t.length;
  if (n > 0) {
    from = data.points.t[0];
    to = data.points.t[n - 1];
  }
  for (const v of data.visits) {
    from = Math.min(from, v.start);
    to = Math.max(to, v.end);
  }
  for (const m of data.moves) {
    from = Math.min(from, m.start);
    to = Math.max(to, m.end);
  }
  return Number.isFinite(from) ? { from, to } : null;
}

export function hasData(data: HistoryData, range: Range): boolean {
  const [i0, i1] = pointSpan(data, range);
  return i1 > i0 || data.visits.some((v) => inside(v.start, range)) || data.moves.some((m) => inside(m.start, range));
}

const moveMeters = (m: HistoryData['moves'][number]) =>
  m.meters ?? haversineMeters({ lat: m.fromLat, lon: m.fromLon }, { lat: m.toLat, lon: m.toLon });

/** Metres along the recorded path between consecutive points, ignoring steps that are too fast or too far apart in time. */
function pathMeters(data: HistoryData, range: Range): number {
  const [i0, i1] = pointSpan(data, range);
  const { t, lat, lon } = data.points;
  let sum = 0;
  for (let i = i0 + 1; i < i1; i++) {
    const dt = t[i] - t[i - 1];
    if (dt > MAX_STEP_GAP_MS) continue;
    const d = haversineMeters({ lat: lat[i - 1], lon: lon[i - 1] }, { lat: lat[i], lon: lon[i] });
    if (dt <= 0 ? d > 0 : d / (dt / MS.hour) / 1000 > MAX_STEP_KMH) continue;
    sum += d;
  }
  return sum;
}

/**
 * Distance travelled: the sum of the activities' distances when the export has any, else the path steps (for
 * `Records.json` too, ignoring steps above 1,000 km/h or between points over an hour apart).
 */
export function distance(data: HistoryData, range: Range): number {
  if (data.moves.some((m) => m.meters !== null)) {
    let sum = 0;
    for (const m of data.moves) if (inside(m.start, range)) sum += moveMeters(m);
    return sum;
  }
  return pathMeters(data, range);
}

/** Distance by type of movement, biggest first; types with no distance are left out. */
export function byActivity(data: HistoryData, range: Range): { type: MoveType; meters: number }[] {
  const sums = new Map<MoveType, number>();
  for (const m of data.moves) if (inside(m.start, range)) sums.set(m.type, (sums.get(m.type) ?? 0) + moveMeters(m));
  return [...sums]
    .map(([type, meters]) => ({ type, meters }))
    .filter((a) => a.meters > 0)
    .sort((a, b) => b.meters - a.meters);
}

/** Distinct local dates with at least one point, visit start or end, or movement start. */
export function daysRecorded(data: HistoryData, range: Range, zone: Zone): number {
  const days = new Set<number>();
  const [i0, i1] = pointSpan(data, range);
  let last = Number.NaN;
  for (let i = i0; i < i1; i++) {
    const d = dayNumber(data.points.t[i], zone);
    if (d !== last) {
      days.add(d);
      last = d;
    }
  }
  for (const v of data.visits) {
    if (inside(v.start, range)) days.add(dayNumber(v.start, zone));
    if (inside(v.end, range)) days.add(dayNumber(v.end, zone));
  }
  for (const m of data.moves) if (inside(m.start, range)) days.add(dayNumber(m.start, zone));
  return days.size;
}

/** Distinct places: each distinct `placeId`, plus the visits without one clustered at 100 m. */
export function placesVisited(data: HistoryData, range: Range): number {
  const ids = new Set<string>();
  const clusters = new Clusters(PLACE_CLUSTER_METERS);
  for (const v of data.visits) {
    if (!inside(v.start, range)) continue;
    if (v.placeId !== null) ids.add(v.placeId);
    else clusters.add(v.lat, v.lon);
  }
  return ids.size + clusters.list.length;
}

/** Years with data, oldest first, each with its distance (for the bars). */
export function yearsWithData(data: HistoryData, zone: Zone): { year: number; meters: number }[] {
  const span = dateRange(data);
  if (!span) return [];
  const first = new Date(span.from + zone(span.from) * MS.minute).getUTCFullYear();
  const last = new Date(span.to + zone(span.to) * MS.minute).getUTCFullYear();
  const out: { year: number; meters: number }[] = [];
  for (let year = first; year <= last; year++) {
    const range = rangeOf({ year }, zone);
    if (hasData(data, range)) out.push({ year, meters: distance(data, range) });
  }
  return out;
}

/** The months (1 to 12) of a year that have data. */
export function monthsWithData(data: HistoryData, year: number, zone: Zone): number[] {
  const out: number[] = [];
  for (let month = 1; month <= 12; month++) if (hasData(data, rangeOf({ year, month }, zone))) out.push(month);
  return out;
}
