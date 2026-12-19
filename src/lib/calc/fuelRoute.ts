// What the fuel calculator takes from a GPX: the route's length and the points to find a fill-up on.
import { GpxError, parseGpx } from '../../scripts/gpx/parse';
import { tripStats } from '../../scripts/gpx/stats';
import { cumulativeMeters } from '../../scripts/gpx/geo';

export type FuelRoute = {
  ok: true;
  title: string;
  distanceMeters: number;
  lon: Float64Array;
  lat: Float64Array;
  /** Metres from the first point, as `pointAtDistance` reads it. */
  cumulative: Float64Array;
  /** The route thinned for drawing, as [lon, lat] pairs; the first and last points are always in. */
  line: [number, number][];
};
export type FuelRouteError = { ok: false; reason: 'not-gpx' | 'unreadable' | 'empty' | 'no-route' };

/** The most points drawn on the map; a longer route is thinned evenly. */
const MAX_LINE_POINTS = 4000;

/** Parses GPX text, joining tracks and routes in file order. A file with waypoints only has no route (`no-route`). */
export function readFuelRoute(text: string, filename: string): FuelRoute | FuelRouteError {
  try {
    const gpx = parseGpx(text, filename);
    const fixes = gpx.fixes;
    if (fixes.length < 2) return { ok: false, reason: 'no-route' };
    const lon = Float64Array.from(fixes, (f) => f.lon);
    const lat = Float64Array.from(fixes, (f) => f.lat);
    const step = Math.max(1, Math.ceil(fixes.length / MAX_LINE_POINTS));
    const line: [number, number][] = [];
    for (let i = 0; i < fixes.length; i += step) line.push([lon[i], lat[i]]);
    const last = fixes.length - 1;
    if (last % step !== 0) line.push([lon[last], lat[last]]);
    return {
      ok: true,
      title: gpx.title,
      distanceMeters: tripStats(fixes).distanceMeters,
      lon,
      lat,
      cumulative: cumulativeMeters(fixes),
      line,
    };
  } catch (e) {
    if (e instanceof GpxError) return { ok: false, reason: e.reason };
    return { ok: false, reason: 'unreadable' };
  }
}
