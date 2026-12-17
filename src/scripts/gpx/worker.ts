// Reads a GPX file off the main thread. The file never leaves the browser.
import { GpxError, parseGpx } from './parse';
import { haversineMeters, lineDistance, tripStats, type TripStats } from './stats';
import { simplifyLines } from './simplify';

/** The app's TripImportParser.maximumByteCount. */
export const MAX_BYTES = 100 * 1024 * 1024;
const PROFILE_SAMPLES = 1000;

export type ProfilePoint = { d: number; ele: number; lat: number; lon: number };
export type ViewerLine = { kind: 'track' | 'route'; name: string; distanceMeters: number; coords: [number, number][] };
export type ViewerResult = {
  ok: true;
  title: string;
  stats: TripStats;
  lines: ViewerLine[];
  waypoints: { name: string; desc: string; lat: number; lon: number; ele: number | null }[];
  profile: ProfilePoint[];
  start: [number, number] | null;
  end: [number, number] | null;
  bounds: [number, number, number, number] | null;
};
export type ViewerError = { ok: false; reason: 'too-big' | 'not-gpx' | 'unreadable' | 'empty' };
export type ViewerResponse = ViewerResult | ViewerError;

/** Keeps the lowest and highest point of each slice, so peaks survive (the app's minMax). */
function profile(stats: TripStats, fixes: ReturnType<typeof parseGpx>['fixes']): ProfilePoint[] {
  if (!stats.hasElevation || fixes.length < 2) return [];
  const all: ProfilePoint[] = [];
  let d = 0;
  fixes.forEach((f, i) => {
    if (i > 0) d += haversineMeters(fixes[i - 1], f);
    all.push({ d, ele: f.ele ?? 0, lat: f.lat, lon: f.lon });
  });
  if (all.length <= PROFILE_SAMPLES) return all;
  const buckets = PROFILE_SAMPLES / 2;
  const size = all.length / buckets;
  const out: ProfilePoint[] = [];
  for (let b = 0; b < buckets; b++) {
    const from = Math.floor(b * size);
    const to = Math.min(all.length, Math.floor((b + 1) * size));
    let lo = from,
      hi = from;
    for (let i = from; i < to; i++) {
      if (all[i].ele < all[lo].ele) lo = i;
      if (all[i].ele > all[hi].ele) hi = i;
    }
    if (lo === hi) out.push(all[lo]);
    else out.push(all[Math.min(lo, hi)], all[Math.max(lo, hi)]);
  }
  if (out[out.length - 1] !== all[all.length - 1]) out.push(all[all.length - 1]);
  return out;
}

export function readGpx(text: string, filename: string): ViewerResponse {
  try {
    const gpx = parseGpx(text, filename);
    const stats = tripStats(gpx.fixes);
    const coords = simplifyLines(gpx.lines.map((l) => l.fixes));
    let bounds: [number, number, number, number] | null = null;
    const grow = (lon: number, lat: number) => {
      if (!bounds) bounds = [lon, lat, lon, lat];
      else
        bounds = [
          Math.min(bounds[0], lon),
          Math.min(bounds[1], lat),
          Math.max(bounds[2], lon),
          Math.max(bounds[3], lat),
        ];
    };
    gpx.fixes.forEach((f) => grow(f.lon, f.lat));
    gpx.waypoints.forEach((w) => grow(w.lon, w.lat));
    const first = gpx.fixes[0];
    const last = gpx.fixes[gpx.fixes.length - 1];
    return {
      ok: true,
      title: gpx.title,
      stats,
      lines: gpx.lines.map((l, i) => ({
        kind: l.kind,
        name: l.name,
        distanceMeters: lineDistance(l.fixes),
        coords: coords[i],
      })),
      waypoints: gpx.waypoints,
      profile: profile(stats, gpx.fixes),
      start: first ? [first.lon, first.lat] : null,
      end: last && gpx.fixes.length > 1 ? [last.lon, last.lat] : null,
      bounds,
    };
  } catch (e) {
    if (e instanceof GpxError) return { ok: false, reason: e.reason };
    return { ok: false, reason: 'unreadable' };
  }
}

// Only wire up the message handler inside a worker, so tests can import readGpx directly.
const scope = globalThis as unknown as {
  WorkerGlobalScope?: unknown;
  onmessage: unknown;
  postMessage: (m: unknown) => void;
};
if (typeof scope.WorkerGlobalScope !== 'undefined') {
  scope.onmessage = async (event: MessageEvent<File>) => {
    const file = event.data;
    if (file.size > MAX_BYTES) {
      scope.postMessage({ ok: false, reason: 'too-big' } satisfies ViewerError);
      return;
    }
    let text: string;
    try {
      text = await file.text();
    } catch {
      scope.postMessage({ ok: false, reason: 'unreadable' } satisfies ViewerError);
      return;
    }
    scope.postMessage(readGpx(text, file.name));
  };
}
