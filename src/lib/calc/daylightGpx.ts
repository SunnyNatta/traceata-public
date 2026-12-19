// What the daylight calculator takes from a dropped GPX: where it starts, on which day (when it has times) and in
// which UTC offset (when its times name one).
import { GpxError, parseGpx } from '../../scripts/gpx/parse';
import { fixedZoneFor } from './daylightModel';

export type GpxStart = {
  ok: true;
  title: string;
  lat: number;
  lon: number;
  /** The first timed point's date (YYYY-MM-DD) in the file's offset, or in UTC when the file names none. */
  dateIso: string | null;
  /** The fixed zone name for the file's offset ("+02:00"), or null when its times name none (or only UTC, "Z"). */
  zone: string | null;
  offsetMinutes: number | null;
};
export type GpxStartError = { ok: false; reason: 'not-gpx' | 'unreadable' | 'empty' | 'no-points' };

/** Parses GPX text and reads its first point, its first time and its offset. Waypoint-only files have no start. */
export function readGpxStart(text: string, filename: string): GpxStart | GpxStartError {
  try {
    const gpx = parseGpx(text, filename);
    const first = gpx.fixes[0];
    if (!first) return { ok: false, reason: 'no-points' };
    const timed = gpx.fixes.find((f) => f.time !== null);
    // "Z" names UTC (how most apps store times), not a place's zone, so only a non-zero offset counts as the file's.
    const named = gpx.startOffsetMinutes;
    const offset = named === 0 ? null : named;
    const dateIso =
      timed?.time != null ? new Date(timed.time + (named ?? 0) * 60_000).toISOString().slice(0, 10) : null;
    return {
      ok: true,
      title: gpx.title,
      lat: first.lat,
      lon: first.lon,
      dateIso,
      zone: offset === null ? null : fixedZoneFor(offset),
      offsetMinutes: offset,
    };
  } catch (e) {
    if (e instanceof GpxError) return { ok: false, reason: e.reason };
    return { ok: false, reason: 'unreadable' };
  }
}
