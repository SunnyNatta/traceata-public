// Trip stats worked out the way the Traceata app works them out for an imported file
// (GPSTrackMath, TripImportDraftBuilder, TrackDetailStats and TrackMaxSpeed in the app), so a GPX
// shows the same numbers here as it does once imported.
import type { Fix } from './parse';

type Point = { lat: number; lon: number };

export type TripStats = {
  distanceMeters: number;
  /** As in the app, elevation is shown only when some point has an elevation other than 0 m. */
  hasElevation: boolean;
  elevationGainMeters: number;
  elevationLossMeters: number;
  highestMeters: number | null;
  lowestMeters: number | null;
  /** Times are only used when every point has one, as in the app. */
  hasTime: boolean;
  startMs: number | null;
  endMs: number | null;
  elapsedSeconds: number;
  movingSeconds: number;
  averageSpeedMetersPerSecond: number;
  maxSpeedMetersPerSecond: number;
  pointCount: number;
};

const EARTH_RADIUS = 6_371_000;
/** GPSTrackMath.elevationNoiseFloor: a step smaller than this is not climb or descent. */
export const ELEVATION_NOISE_FLOOR = 3;

export function haversineMeters(a: Point, b: Point): number {
  const r = Math.PI / 180;
  const lat1 = a.lat * r;
  const lat2 = b.lat * r;
  const dLat = (b.lat - a.lat) * r;
  const dLon = (b.lon - a.lon) * r;
  const s = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLon / 2) ** 2;
  return 2 * EARTH_RADIUS * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s));
}

export function tripStats(fixes: Fix[]): TripStats {
  let distance = 0;
  let gain = 0;
  let loss = 0;
  let highest: number | null = null;
  let lowest: number | null = null;
  let anyElevation = false;
  for (let i = 0; i < fixes.length; i++) {
    const f = fixes[i];
    // The app stores a missing elevation as 0 m, so it counts as 0 m here too.
    const ele = f.ele ?? 0;
    if (ele !== 0) anyElevation = true;
    highest = highest === null ? ele : Math.max(highest, ele);
    lowest = lowest === null ? ele : Math.min(lowest, ele);
    if (i === 0) continue;
    const p = fixes[i - 1];
    distance += haversineMeters(p, f);
    // Every step is compared with the one before it.
    const delta = ele - (p.ele ?? 0);
    if (Math.abs(delta) >= ELEVATION_NOISE_FLOOR) {
      if (delta > 0) gain += delta;
      else loss -= delta;
    }
  }

  const hasTime = fixes.length > 0 && fixes.every((f) => f.time !== null);
  let startMs: number | null = null;
  let endMs: number | null = null;
  if (hasTime) {
    startMs = Infinity;
    endMs = -Infinity;
    for (const f of fixes) {
      startMs = Math.min(startMs, f.time ?? Infinity);
      endMs = Math.max(endMs, f.time ?? -Infinity);
    }
  }
  const elapsed = hasTime ? Math.max(0, ((endMs ?? 0) - (startMs ?? 0)) / 1000) : 0;
  // An imported file has no pauses in the app, so its moving time is its whole time.
  const moving = elapsed;

  return {
    distanceMeters: distance,
    hasElevation: anyElevation,
    elevationGainMeters: gain,
    elevationLossMeters: loss,
    highestMeters: anyElevation ? highest : null,
    lowestMeters: anyElevation ? lowest : null,
    hasTime,
    startMs,
    endMs,
    elapsedSeconds: elapsed,
    movingSeconds: moving,
    averageSpeedMetersPerSecond: moving > 0 ? distance / moving : 0,
    // The app's track screen orders points by time before it looks for the top speed.
    maxSpeedMetersPerSecond: hasTime ? maxSpeed([...fixes].sort((a, b) => (a.time ?? 0) - (b.time ?? 0))) : 0,
    pointCount: fixes.length,
  };
}

// TrackMaxSpeed: the fastest 5 to 10 second stretch between good fixes.
const BURST_INTERVAL = 0.25;
const BURST_DISTANCE = 30;
const JUMP_SPEED = 15;
const JUMP_MULTIPLE = 4;
const MIN_STRETCH = 5;
const MAX_STRETCH = 10;
const REANCHOR_RUN = 3;

type Timed = { lat: number; lon: number; t: number };

function keptFixes(fixes: Fix[]): Timed[] {
  const kept: Timed[] = [];
  let previousSpeed: number | null = null;
  let pending: { point: Timed; speed: number }[] = [];
  const agrees = (speed: number, reference: number) =>
    Math.max(speed, reference) <= Math.max(Math.min(speed, reference), 0.001) * JUMP_MULTIPLE;

  for (const f of fixes) {
    const point = { lat: f.lat, lon: f.lon, t: (f.time ?? 0) / 1000 };
    if (!(
      Number.isFinite(point.lat) &&
      Number.isFinite(point.lon) &&
      Math.abs(point.lat) <= 90 &&
      Math.abs(point.lon) <= 180
    ))
      continue;
    const previous = kept[kept.length - 1];
    if (!previous) {
      kept.push(point);
      continue;
    }
    const duration = point.t - previous.t;
    if (!(duration > 0)) continue;
    const distance = haversineMeters(previous, point);
    const speed = distance / duration;
    if (!Number.isFinite(speed) || speed < 0) continue;
    if (duration < BURST_INTERVAL && distance > BURST_DISTANCE) continue;
    if (previousSpeed !== null && speed >= JUMP_SPEED && speed >= previousSpeed * JUMP_MULTIPLE) {
      // A lone jump is dropped; several that agree with each other become the new chain.
      const first = pending[0];
      const last = pending[pending.length - 1];
      if (!first || !last) {
        pending = [{ point, speed }];
      } else {
        const d = point.t - last.point.t;
        if (d > 0) {
          const step = haversineMeters(last.point, point) / d;
          pending =
            Number.isFinite(step) && agrees(step, first.speed)
              ? [...pending, { point, speed: step }]
              : [{ point, speed }];
        }
      }
      if (pending.length >= REANCHOR_RUN) {
        kept.push(...pending.map((p) => p.point));
        previousSpeed = pending[pending.length - 1].speed;
        pending = [];
      }
      continue;
    }
    pending = [];
    previousSpeed = speed;
    kept.push(point);
  }
  return kept;
}

function maxSpeed(fixes: Fix[]): number {
  const kept = keptFixes(fixes);
  if (kept.length < 2) return 0;
  const prefix = new Float64Array(kept.length);
  for (let i = 1; i < kept.length; i++) prefix[i] = prefix[i - 1] + haversineMeters(kept[i - 1], kept[i]);

  let best: number | null = null;
  for (let s = 0; s < kept.length; s++) {
    for (let e = s + 1; e < kept.length; e++) {
      const duration = kept[e].t - kept[s].t;
      if (duration > MAX_STRETCH) break;
      if (duration >= MIN_STRETCH) {
        const speed = (prefix[e] - prefix[s]) / duration;
        if (Number.isFinite(speed) && speed >= 0) best = Math.max(best ?? 0, speed);
      }
    }
  }
  if (best !== null) return best;

  let fastest = 0;
  for (let i = 1; i < kept.length; i++) {
    const duration = kept[i].t - kept[i - 1].t;
    if (!(duration > 0)) continue;
    const speed = haversineMeters(kept[i - 1], kept[i]) / duration;
    if (Number.isFinite(speed) && speed >= 0) fastest = Math.max(fastest, speed);
  }
  return fastest;
}

export function lineDistance(fixes: Fix[]): number {
  let d = 0;
  for (let i = 1; i < fixes.length; i++) d += haversineMeters(fixes[i - 1], fixes[i]);
  return d;
}
