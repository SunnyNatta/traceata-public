// Hiding the start and end of each track, on the simplified lines the poster keeps. The zone maths is Trim's
// (scripts/gpx/trim.ts); simplification always keeps a line's first and last points, so the zones work the same here.
import { keepMask, offsetCentre, type ZoneOffset } from '../gpx/trim';
import type { LineShape } from './summary';

/** A stretch of track to draw: longitudes and latitudes of consecutive kept points. */
export type Run = { lon: number[]; lat: number[] };

/** The radius, in metres, of the zone around each track's first and last point. */
export const ZONE_METERS = 200;

/**
 * The runs of `line` to draw. With `hide` off, the whole line is one run. With it on, a zone of 200 m centred near the
 * first and the last point (moved by the line's stored random offsets) removes every point inside it, wherever on the
 * line, and the line is cut there rather than joined across the gap. Runs of one point are dropped.
 */
export function visibleRuns(line: LineShape, hide: boolean): Run[] {
  const count = line.lon.length;
  if (count === 0) return [];
  const lon = Array.from(line.lon);
  const lat = Array.from(line.lat);
  if (!hide) return count >= 2 ? [{ lon, lat }] : [];

  const zone = (index: number, offset: ZoneOffset) => ({
    centre: offsetCentre({ lat: lat[index], lon: lon[index] }, ZONE_METERS, offset),
    radiusMeters: ZONE_METERS,
  });
  const mask = keepMask({
    points: { count, lon: Float64Array.from(lon), lat: Float64Array.from(lat) },
    from: 0,
    to: count - 1,
    startZone: zone(0, line.startOffset),
    endZone: zone(count - 1, line.endOffset),
  });
  const runs: Run[] = [];
  let current: Run = { lon: [], lat: [] };
  const flush = () => {
    if (current.lon.length >= 2) runs.push(current);
    current = { lon: [], lat: [] };
  };
  for (let i = 0; i < count; i++) {
    if (mask[i] === 1) {
      current.lon.push(lon[i]);
      current.lat.push(lat[i]);
    } else flush();
  }
  flush();
  return runs;
}
