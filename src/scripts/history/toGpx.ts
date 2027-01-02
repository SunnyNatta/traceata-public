// A date range of history as a GPX file: one track per local day, a segment per continuous path, visits as waypoints,
// and (optionally) everything near home removed. Home is used here and never written: it is not in the file, and the
// zone that hides it is centred away from it so the gap doesn't point at the door.
import type { DocPoint, DocTrack, GpxDoc } from '../gpx/document';
import { blankPoint } from '../gpx/document';
import { haversineMeters } from '../gpx/geo';
import { keepMask, offsetCentre, zoneOffset } from '../gpx/trim';
import { writeGpx } from '../gpx/write';
import { outputFileName } from '../tools/fileName';
import { intlTag } from '../../i18n/ui';
import { ui } from '../../i18n/ui/history';
import { visitLabel } from './labels';
import type { LatLng } from './latLng';
import type { HistoryData } from './model';
import { pointSpan } from './summaries';
import { dateKey, dayNumber, MS, ymd, type Range, type Zone } from './zone';

/** Points within this distance of home are left out of a saved file when hiding is on. */
export const HOME_HIDE_METERS = 500;
/** A pause longer than this between points starts a new segment. */
export const SEGMENT_GAP_MS = 30 * MS.minute;

export type GpxOptions = { hideHome: boolean; home: LatLng | null; zone: Zone; random: () => number; title: string };

/** `joined` keeps the end of a movement in the segment of its start, however long the movement took. */
export type Fix = { t: number; lat: number; lon: number; joined?: true };

/** Path points in the range, plus the two ends of every movement that has no points of its own. */
function fixesIn(data: HistoryData, range: Range): Fix[] {
  const [i0, i1] = pointSpan(data, range);
  const { t, lat, lon } = data.points;
  const fixes: Fix[] = [];
  for (let i = i0; i < i1; i++) fixes.push({ t: t[i], lat: lat[i], lon: lon[i] });
  for (const m of data.moves) {
    if (m.start < range.from || m.start >= range.to) continue;
    const a = pointSpan(data, { from: m.start, to: m.end + 1 });
    if (a[1] > a[0]) continue;
    fixes.push({ t: m.start, lat: m.fromLat, lon: m.fromLon }, { t: m.end, lat: m.toLat, lon: m.toLon, joined: true });
  }
  return fixes.sort((a, b) => a.t - b.t);
}

const dayName = new Intl.DateTimeFormat(intlTag(), {
  weekday: 'long',
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
});

function dayTrackName(day: number): string {
  const { year, month, day: d } = ymd(day);
  return dayName.format(Date.UTC(year, month - 1, d));
}

/** The test for "near home": a circle centred a little off home and big enough to hold the 500 m around it. */
function nearHome(options: GpxOptions): ((p: Fix) => boolean) | null {
  const { home } = options;
  if (!options.hideHome || !home) return null;
  const offset = zoneOffset(options.random);
  const centre = offsetCentre(home, HOME_HIDE_METERS, offset);
  const radiusMeters = HOME_HIDE_METERS + haversineMeters(home, centre);
  return (p) => {
    const mask = keepMask({
      points: { count: 1, lon: Float64Array.of(p.lon), lat: Float64Array.of(p.lat) },
      from: 0,
      to: 0,
      startZone: { centre, radiusMeters },
      endZone: null,
    });
    return mask[0] === 0;
  };
}

export function historyToGpxDoc(data: HistoryData, range: Range, options: GpxOptions): GpxDoc {
  const hidden = nearHome(options);
  const fixes = fixesIn(data, range).filter((f) => !hidden?.(f));
  const tracks: DocTrack[] = [];
  let current: { day: number; track: DocTrack } | null = null;
  let last: Fix | null = null;
  for (const f of fixes) {
    const day = dayNumber(f.t, options.zone);
    if (!current || current.day !== day) {
      current = { day, track: { name: dayTrackName(day), desc: null, type: null, segments: [], extra: '' } };
      tracks.push(current.track);
      last = null;
    }
    const point: DocPoint = { ...blankPoint(f.lat, f.lon), time: f.t };
    const segments = current.track.segments;
    if (!last || segments.length === 0 || (f.joined !== true && f.t - last.t > SEGMENT_GAP_MS))
      segments.push({ points: [point], extra: '' });
    else segments[segments.length - 1].points.push(point);
    last = f;
  }
  const waypoints: DocPoint[] = [];
  for (const v of data.visits) {
    if (v.start < range.from || v.start >= range.to) continue;
    if (hidden?.({ t: v.start, lat: v.lat, lon: v.lon })) continue;
    waypoints.push({ ...blankPoint(v.lat, v.lon), time: v.start, name: visitLabel(v.kind) });
  }
  return {
    version: '1.1',
    rootAttributes: [],
    metadata: { raw: null, time: null, name: null, hasBounds: false },
    waypoints,
    routes: [],
    tracks,
    extra: '',
    title: options.title,
  };
}

/** The continuous paths in a range (gaps over 30 minutes split them), for drawing; nothing is hidden. */
export function pathLines(data: HistoryData, range: Range): Fix[][] {
  const lines: Fix[][] = [];
  let last: Fix | null = null;
  for (const f of fixesIn(data, range)) {
    if (!last || (f.joined !== true && f.t - last.t > SEGMENT_GAP_MS)) lines.push([f]);
    else lines[lines.length - 1].push(f);
    last = f;
  }
  return lines;
}

export const gpxText = (data: HistoryData, range: Range, options: GpxOptions): string =>
  writeGpx(historyToGpxDoc(data, range, options), { creator: ui.creator });

/** `2024-05-12-2024-05-19-location-history.gpx`, or `2024-05-14-location-history.gpx` for one day. */
export function gpxFileName(fromDay: number, toDay?: number): string {
  const from = dateKey(fromDay);
  return outputFileName(
    toDay === undefined || toDay === fromDay ? from : `${from}-${dateKey(toDay)}`,
    ui.fileName,
    'gpx',
  );
}
