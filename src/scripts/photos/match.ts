// Puts photos on a track by time: the closest track point to the moment a photo was taken, once the camera's clock
// is lined up with the track's. Pure; the Photos mode reads the photos and draws the pins. The rule is the app's
// ("closest position by time"); a photo with a position of its own keeps it.
import type { DocPoint } from '../gpx/document';
import { blankPoint } from '../gpx/document';
import type { PhotoInfo } from './exif';
import { parseTaken } from './rows';

type Taken = NonNullable<Extract<PhotoInfo, { ok: true }>['taken']>;

const MINUTE = 60_000;
/** A photo further than this from its closest track point is still placed, but its row says how far off it was. */
export const FAR_MS = 30 * MINUTE;

/** The track as the matching reads it: flat arrays in file order, the same as the workspace snapshot's. */
export type PlacementTrack = {
  lon: Float64Array;
  lat: Float64Array;
  /** Milliseconds; NaN where a point has no time. */
  time: Float64Array;
  /** Metres; NaN where a point has no elevation. */
  ele: Float64Array;
  /** Metres along the joined track. */
  cumulative: Float64Array;
};

// ---- Clocks -----------------------------------------------------------------------------------------------------

/**
 * When a photo was taken, as UTC milliseconds. The date is a clock reading; the photo's own offset (when it names
 * one) or else `zoneMinutes` says which zone that clock was in. `correctionSeconds` is how far ahead the camera's
 * clock ran (negative: behind), so a clock that was ahead is taken back. Null when the date isn't a real one.
 */
export function photoInstant(taken: Taken, zoneMinutes: number, correctionSeconds: number): number | null {
  const wall = parseTaken(taken.text);
  if (wall === null) return null;
  const offset = taken.offsetMinutes ?? zoneMinutes;
  return wall + (taken.subSecondMs ?? 0) - offset * MINUTE - correctionSeconds * 1000;
}

export const MIN_ZONE = -12 * 60;
export const MAX_ZONE = 14 * 60;
const ZONE_STEP = 15;

const twoDigits = new Intl.NumberFormat('en', { minimumIntegerDigits: 2, useGrouping: false });

/** `UTC+05:30`. */
export function formatZone(minutes: number): string {
  const abs = Math.abs(minutes);
  return `UTC${minutes < 0 ? '-' : '+'}${twoDigits.format(Math.floor(abs / 60))}:${twoDigits.format(abs % 60)}`;
}

/** Every zone the camera's clock can be set to: -12:00 to +14:00 in 15-minute steps. */
export function zoneOptions(): { minutes: number; label: string }[] {
  const out: { minutes: number; label: string }[] = [];
  for (let minutes = MIN_ZONE; minutes <= MAX_ZONE; minutes += ZONE_STEP)
    out.push({ minutes, label: formatZone(minutes) });
  return out;
}

/** The zone to start from: the track's first offset when the file names one, else the device's, kept on a step. */
export function defaultZone(trackOffset: number | null, deviceOffset: number): number {
  const wanted = trackOffset ?? deviceOffset;
  const stepped = Math.round(wanted / ZONE_STEP) * ZONE_STEP;
  return Math.min(MAX_ZONE, Math.max(MIN_ZONE, stepped));
}

/** The camera's clock can be corrected by up to a week either way; more than that is a wrong zone or date. */
export const MAX_CORRECTION_SECONDS = 7 * 24 * 3600;

/** `seconds` kept within the week the correction allows. */
export function limitCorrection(seconds: number): number {
  return Math.min(MAX_CORRECTION_SECONDS, Math.max(-MAX_CORRECTION_SECONDS, seconds));
}

export type Correction = { minutes: number; seconds: number; direction: 'ahead' | 'behind' };

/** Whole minutes and seconds the camera's clock was ahead or behind; no correction counts as ahead by zero. */
export function splitCorrection(seconds: number): Correction {
  const abs = Math.abs(seconds);
  return { minutes: Math.floor(abs / 60), seconds: abs % 60, direction: seconds < 0 ? 'behind' : 'ahead' };
}

/** The signed correction in seconds for what the fields hold; an empty or negative field counts as it reads. */
export function joinCorrection({ minutes, seconds, direction }: Correction): number {
  const total = (Number.isFinite(minutes) ? minutes : 0) * 60 + (Number.isFinite(seconds) ? seconds : 0);
  return direction === 'behind' ? -total : total;
}

/**
 * The correction that puts a photo on a track point's time: how far ahead the camera's clock ran, rounded to the
 * second (negative when it ran behind). Used when the visitor says where a photo was taken.
 */
export function correctionFrom(taken: Taken, zoneMinutes: number, pointTime: number): number {
  const shown = photoInstant(taken, zoneMinutes, 0);
  return shown === null ? 0 : Math.round((shown - pointTime) / 1000);
}

// ---- Closest by time --------------------------------------------------------------------------------------------

export type TimeIndex = {
  /** Indices of the points that have a time, earliest first (equal times keep file order). */
  order: Uint32Array;
  /** The file already lists its points by time. */
  sorted: boolean;
};

/** Sorts the point indices by time once per file, so each photo is a binary search. */
export function buildTimeIndex(time: Float64Array): TimeIndex {
  const withTime: number[] = [];
  let sorted = true;
  let previous = -Infinity;
  for (let i = 0; i < time.length; i++) {
    const t = time[i];
    if (Number.isNaN(t)) continue;
    if (t < previous) sorted = false;
    previous = t;
    withTime.push(i);
  }
  const order = Uint32Array.from(withTime);
  if (!sorted) order.sort((a, b) => time[a] - time[b] || a - b);
  return { order, sorted };
}

/** The first position in `order` whose time is not before `t`. */
function lowerBound(time: Float64Array, order: Uint32Array, t: number): number {
  let lo = 0;
  let hi = order.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (time[order[mid]] < t) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

/** Position in `order` of the point closest in time to `t`; the earlier one wins a tie; -1 without any time. */
function closestPosition(time: Float64Array, order: Uint32Array, t: number): number {
  if (order.length === 0) return -1;
  const next = lowerBound(time, order, t);
  if (next === 0) return 0;
  if (next === order.length) return lowerBound(time, order, time[order[order.length - 1]]);
  const before = time[order[next - 1]];
  const after = time[order[next]];
  // Of several points with the chosen time, the first.
  return t - before <= after - t ? lowerBound(time, order, before) : next;
}

/** The index (in file order) of the track point whose time is closest to `t`, or -1 when no point has a time. */
export function closestByTime(time: Float64Array, index: TimeIndex, t: number): number {
  const at = closestPosition(time, index.order, t);
  return at < 0 ? -1 : index.order[at];
}

// ---- Placement --------------------------------------------------------------------------------------------------

/**
 * `context` drives the row's note and nothing else: `within` is near the track in time (no note); `before` and
 * `after` are further than {@link FAR_MS} outside the track's span; `gap` is further than that from both neighbours
 * inside it, with the gap's length.
 */
export type Placement = {
  index: number;
  lon: number;
  lat: number;
  ele: number | null;
  /** Metres along the track to the point. */
  along: number;
  /** The photo's time minus the point's, in milliseconds. */
  offsetMs: number;
  context: 'within' | 'before' | 'after' | 'gap';
  gapMs?: number;
};

/** Where a moment falls on the track: its closest point by time, and how near that is. Null without any time. */
export function placement(track: PlacementTrack, index: TimeIndex, t: number): Placement | null {
  const position = closestPosition(track.time, index.order, t);
  if (position < 0) return null;
  const i = index.order[position];
  const offsetMs = t - track.time[i];
  const base = {
    index: i,
    lon: track.lon[i],
    lat: track.lat[i],
    ele: Number.isNaN(track.ele[i]) ? null : track.ele[i],
    along: track.cumulative[i],
    offsetMs,
  };
  if (Math.abs(offsetMs) <= FAR_MS) return { ...base, context: 'within' };
  const first = index.order[0];
  const last = index.order[index.order.length - 1];
  if (t < track.time[first]) return { ...base, context: 'before' };
  if (t > track.time[last]) return { ...base, context: 'after' };
  // Inside the span, so there are points on both sides: the gap runs between them.
  const next = lowerBound(track.time, index.order, t);
  const gapMs = track.time[index.order[next]] - track.time[index.order[next - 1]];
  return { ...base, context: 'gap', gapMs };
}

export type PhotoPlacement =
  /** No time and no position of its own. */
  | { kind: 'none' }
  /** The photo's own GPS position; `placement` is where its time falls on the track, when it has one. */
  | {
      kind: 'own';
      lon: number;
      lat: number;
      instant: number | null;
      placement: Placement | null;
      fromPhotoOffset: boolean;
    }
  | { kind: 'time'; instant: number; placement: Placement; fromPhotoOffset: boolean };

export type PhotoInput = { taken: Taken | null; location: { lat: number; lon: number } | null };

/** Where one photo goes: its own position if it has one, else the track point closest to its (corrected) time. */
export function placePhoto(
  photo: PhotoInput,
  settings: { zoneMinutes: number; correctionSeconds: number },
  track: PlacementTrack,
  index: TimeIndex,
): PhotoPlacement {
  const instant = photo.taken ? photoInstant(photo.taken, settings.zoneMinutes, settings.correctionSeconds) : null;
  const fromPhotoOffset = typeof photo.taken?.offsetMinutes === 'number' && instant !== null;
  const found = instant === null ? null : placement(track, index, instant);
  if (photo.location) {
    return {
      kind: 'own',
      lon: photo.location.lon,
      lat: photo.location.lat,
      instant,
      placement: found,
      fromPhotoOffset,
    };
  }
  if (instant === null || !found) return { kind: 'none' };
  return { kind: 'time', instant, placement: found, fromPhotoOffset };
}

/** The numbers for the summary line, each photo in one group: its own position first, then by time, else no time. */
export function placementSummary(placed: readonly Pick<PhotoPlacement, 'kind'>[]): {
  onTrack: number;
  own: number;
  withoutTime: number;
} {
  let onTrack = 0;
  let own = 0;
  let withoutTime = 0;
  for (const p of placed) {
    if (p.kind === 'time') onTrack++;
    else if (p.kind === 'own') own++;
    else withoutTime++;
  }
  return { onTrack, own, withoutTime };
}

// ---- Waypoints --------------------------------------------------------------------------------------------------

/** What "Add as waypoints" sends to the worker for each photo. */
export type PhotoWaypoint = { name: string; time: number; lon: number; lat: number; ele: number | null };

/** The most waypoints one step adds (the most photos the list holds). */
const MAX_WAYPOINTS = 500;

const isFiniteNumber = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);

/** The step's settings, checked: `{ waypoints: [...] }` with real positions and times; null for anything else. */
export function toPhotoWaypoints(value: unknown): PhotoWaypoint[] | null {
  if (typeof value !== 'object' || value === null || !('waypoints' in value) || !Array.isArray(value.waypoints))
    return null;
  const list: unknown[] = value.waypoints;
  if (list.length === 0 || list.length > MAX_WAYPOINTS) return null;
  const out: PhotoWaypoint[] = [];
  for (const item of list) {
    if (typeof item !== 'object' || item === null) return null;
    const { name, time, lon, lat, ele } = item as Record<string, unknown>;
    if (typeof name !== 'string' || !isFiniteNumber(time) || !isFiniteNumber(lon) || !isFiniteNumber(lat)) return null;
    if (Math.abs(lat) > 90 || Math.abs(lon) > 180) return null;
    if (ele !== null && !isFiniteNumber(ele)) return null;
    out.push({ name, time, lon, lat, ele });
  }
  return out;
}

/** One `<wpt>` per photo: named by its file, timed in UTC, with the track point's elevation when it has one. */
export function photoWaypoints(items: readonly PhotoWaypoint[]): DocPoint[] {
  return items.map((item) => ({
    ...blankPoint(item.lat, item.lon),
    ele: item.ele,
    time: item.time,
    name: item.name,
  }));
}
