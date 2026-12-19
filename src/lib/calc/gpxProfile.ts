// What the hiking calculator takes from a GPX file: the totals for the fields and the profile for Tobler.
import { GpxError, parseGpx } from '../../scripts/gpx/parse';
import { tripStats } from '../../scripts/gpx/stats';
import { profileArrays } from './hiking';

export type RouteProfile = {
  ok: true;
  title: string;
  distanceMeters: number;
  /** Null when the file has no elevation: the climb is then for the visitor to enter. */
  climbMeters: number | null;
  descentMeters: number | null;
  distance: Float64Array;
  ele: Float32Array;
};
export type RouteProfileError = { ok: false; reason: 'not-gpx' | 'unreadable' | 'empty' | 'no-route' };

/** Parses GPX text. A file with waypoints only has no route to walk (`no-route`). */
export function readRouteProfile(text: string, filename: string): RouteProfile | RouteProfileError {
  try {
    const gpx = parseGpx(text, filename);
    if (gpx.fixes.length < 2) return { ok: false, reason: 'no-route' };
    const stats = tripStats(gpx.fixes);
    const { distance, ele } = profileArrays(gpx.fixes);
    return {
      ok: true,
      title: gpx.title,
      distanceMeters: stats.distanceMeters,
      climbMeters: stats.hasElevation ? stats.elevationGainMeters : null,
      descentMeters: stats.hasElevation ? stats.elevationLossMeters : null,
      distance,
      ele,
    };
  } catch (e) {
    if (e instanceof GpxError) return { ok: false, reason: e.reason };
    return { ok: false, reason: 'unreadable' };
  }
}
