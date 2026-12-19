// The running figures a trip video counts up: distance, time and climb so far, and the pace weights that decide how
// fast the route draws. Built once per file from the track the workspace hands a mode. Pure.
import { ELEVATION_NOISE_FLOOR } from '../gpx/stats';
import type { TrackSnapshot } from '../workspace/protocol';

export type Series = {
  /** Metres along the track (the snapshot's `cumulative`). */
  distance: Float64Array;
  /** Seconds since the first point; null without times. */
  elapsed: Float64Array | null;
  /** Climb so far in metres, as tripStats counts it; null without elevation. */
  climb: Float64Array | null;
  /** Running pace weight, 0 at the first point; the route's progress is weight / total. */
  pace: Float64Array;
};

/** A step slower than this is standing still and takes no screen time. */
export const MOVING_MPS = 0.3;
/** A long pause or a recording gap counts as at most this many seconds. */
export const MAX_STEP_SECONDS = 60;

export function buildSeries(track: TrackSnapshot): Series {
  const n = track.lon.length;
  const breaks = new Set(track.segmentStarts);
  const distance = track.cumulative;
  const elapsed = track.hasTimes ? new Float64Array(n) : null;
  const climb = track.hasElevation ? new Float64Array(n) : null;
  const byTime = new Float64Array(n);
  const byDistance = new Float64Array(n);

  for (let i = 1; i < n; i++) {
    if (elapsed) elapsed[i] = (track.time[i] - track.time[0]) / 1000;
    if (climb) {
      // A missing elevation counts as 0 m, as the app stores it.
      const delta = (track.ele[i] || 0) - (track.ele[i - 1] || 0);
      climb[i] = climb[i - 1] + (Math.abs(delta) >= ELEVATION_NOISE_FLOOR && delta > 0 ? delta : 0);
    }
    const apart = breaks.has(i);
    const d = distance[i] - distance[i - 1];
    byDistance[i] = byDistance[i - 1] + (apart ? 0 : Math.max(0, d));
    let weight = 0;
    if (elapsed && !apart) {
      const dt = (track.time[i] - track.time[i - 1]) / 1000;
      if (dt > 0 && d / dt >= MOVING_MPS) weight = Math.min(dt, MAX_STEP_SECONDS);
    }
    byTime[i] = byTime[i - 1] + weight;
  }

  const pace = elapsed && n > 0 && byTime[n - 1] > 0 ? byTime : byDistance;
  return { distance, elapsed, climb, pace };
}
