// Which photos can be geotagged, and with what. The position is the one the Photos mode shows (the app's rule: the
// track point closest in time), so the file and the screen agree. Pure; the mode reads the photos and writes the files.
import type { PhotoPlacement } from './match';
import type { GpsPosition } from './writeGps';

/**
 * What to write into a photo, or null when it is not to be geotagged: a photo placed by time gets its track point;
 * one with a location of its own only when `replace` is on and its time falls on the track; the rest never.
 */
export function geotagPosition(placed: PhotoPlacement, replace: boolean): GpsPosition | null {
  if (placed.kind === 'none' || (placed.kind === 'own' && !replace)) return null;
  const found = placed.placement;
  if (!found || placed.instant === null) return null;
  return { lat: found.lat, lon: found.lon, ele: found.ele, utcMs: Math.round(placed.instant) };
}
