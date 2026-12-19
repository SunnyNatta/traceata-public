// Small geometry helpers shared by the document tools. Pure.
import { haversineMeters } from './stats';

export { haversineMeters };

export type LatLon = { lat: number; lon: number };

const R = Math.PI / 180;
const EARTH_RADIUS = 6_371_000;

/** The point `meters` away from `point` on a compass bearing (0 = north, 90 = east); longitude stays in -180..180. */
export function destination(point: LatLon, bearingDegrees: number, meters: number): LatLon {
  const angular = meters / EARTH_RADIUS;
  const bearing = bearingDegrees * R;
  const lat1 = point.lat * R;
  const lon1 = point.lon * R;
  const lat2 = Math.asin(Math.sin(lat1) * Math.cos(angular) + Math.cos(lat1) * Math.sin(angular) * Math.cos(bearing));
  const lon2 =
    lon1 +
    Math.atan2(
      Math.sin(bearing) * Math.sin(angular) * Math.cos(lat1),
      Math.cos(angular) - Math.sin(lat1) * Math.sin(lat2),
    );
  const lon = ((((lon2 / R + 180) % 360) + 360) % 360) - 180;
  return { lat: lat2 / R, lon };
}

/** Metres along the points from the first one: element i is the distance from point 0 to point i. */
export function cumulativeMeters(points: readonly LatLon[]): Float64Array {
  const out = new Float64Array(points.length);
  for (let i = 1; i < points.length; i++) out[i] = out[i - 1] + haversineMeters(points[i - 1], points[i]);
  return out;
}
