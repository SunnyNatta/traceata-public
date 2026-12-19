// Reads the two on-device Timeline export shapes (object form with `semanticSegments`, array form of segments) into
// HistoryData. They differ only in how a position and a path point's time are written, so one reader serves both.
// Pure; unreadable records are skipped and counted.
import { HistoryBuilder, moveTypeOf, type HistoryData } from './model';
import { parseLatLng } from './latLng';
import { parseIsoTime } from './time';

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const str = (v: unknown) => (typeof v === 'string' && v !== '' ? v : null);
const meters = (v: unknown): number | null => {
  const n = typeof v === 'number' ? v : typeof v === 'string' && v.trim() !== '' ? Number(v) : Number.NaN;
  return Number.isFinite(n) ? n : null;
};

function addSegment(b: HistoryBuilder, segment: unknown): void {
  if (!isRecord(segment)) {
    b.skip();
    return;
  }
  const start = parseIsoTime(segment.startTime);
  const end = parseIsoTime(segment.endTime);
  if (start === null || end === null) {
    b.skip();
    return;
  }
  const { visit, activity, timelinePath } = segment;
  if (isRecord(visit)) {
    const top = isRecord(visit.topCandidate) ? visit.topCandidate : {};
    const at = parseLatLng(top.placeLocation);
    if (!at) b.skip();
    else b.addVisit({ start, end, lat: at.lat, lon: at.lon, placeId: str(top.placeId), kind: str(top.semanticType) });
  } else if (isRecord(activity)) {
    const from = parseLatLng(activity.start);
    const to = parseLatLng(activity.end);
    const top = isRecord(activity.topCandidate) ? activity.topCandidate : {};
    if (!from || !to) b.skip();
    else b.addMove({ start, end, type: moveTypeOf(str(top.type)), meters: meters(activity.distanceMeters), from, to });
  } else if (Array.isArray(timelinePath)) {
    for (const item of timelinePath) {
      if (!isRecord(item)) {
        b.skip();
        continue;
      }
      const at = parseLatLng(item.point);
      const own = parseIsoTime(item.time);
      const offset = meters(item.durationMinutesOffsetFromStartTime);
      const t = own ?? (offset === null ? null : start + offset * 60_000);
      if (!at || t === null) b.skip();
      else b.addPoint(t, at.lat, at.lon);
    }
  } else b.skip();
}

/** `segments` is the `semanticSegments` array, or the top-level array. */
export function readSemantic(segments: readonly unknown[], now: number): HistoryData {
  const b = new HistoryBuilder(now);
  for (const segment of segments) addSegment(b, segment);
  return b.finish();
}
