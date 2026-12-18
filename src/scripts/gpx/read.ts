// Reads GPX text into what the viewer draws: stats, lines with per-vertex data, chart samples, bounds.
// Pure and DOM-free, so it runs in the worker and in tests.
import { minMaxIndices } from './downsample';
import { pins, type Pins } from './markers';
import { GpxError, parseGpx, type Fix, type Line, type Waypoint } from './parse';
import { simplifyIndices } from './simplify';
import { smoothedSpeeds } from './smoothing';
import { guessScale, type SpeedScale } from './speedBands';
import { haversineMeters, lineDistance, tripStats, type TripStats } from './stats';

/** The app's TripImportParser.maximumByteCount. */
export const MAX_BYTES = 100 * 1024 * 1024;

/** Per-vertex data of one simplified line. Longitudes are unwrapped across the 180th meridian. */
export type LineVertices = {
  lon: Float64Array;
  lat: Float64Array;
  /** 0..1 along the line by distance. */
  progress: Float32Array;
  /** Metres per second, smoothed over 15 s; NaN without times. */
  speed: Float32Array;
  /** Metres; NaN without elevation. */
  ele: Float32Array;
};
export type ViewerLine = { kind: 'track' | 'route'; name: string; distanceMeters: number; vertices: LineVertices };

/** One chart's samples (at most 600): `value` is metres for elevation and metres per second for speed. */
export type ChartSeries = {
  distance: Float64Array;
  value: Float32Array;
  /** Milliseconds; NaN without times. */
  time: Float64Array;
  lon: Float64Array;
  lat: Float64Array;
};

export type ViewerResult = {
  ok: true;
  title: string;
  stats: TripStats;
  lines: ViewerLine[];
  waypoints: Waypoint[];
  elevationChart: ChartSeries | null;
  speedChart: ChartSeries | null;
  pins: Pins;
  /** West, south, east, north; east is above 180 when the short way across the date line is eastward. */
  bounds: [number, number, number, number] | null;
  /** Lowest and highest elevation (the stat card's Min and Max), or null without elevation. */
  elevationRange: [number, number] | null;
  averageMovingSpeed: number;
  guessedScale: SpeedScale;
  startOffsetMinutes: number | null;
  endOffsetMinutes: number | null;
};
export type ViewerError = { ok: false; reason: 'too-big' | 'not-gpx' | 'unreadable' | 'empty' };
export type ViewerResponse = ViewerResult | ViewerError;

/** What the worker posts back. */
export type WorkerMessage = { type: 'result'; response: ViewerResponse };

type Joined = {
  lon: Float64Array;
  lat: Float64Array;
  time: Float64Array;
  ele: Float32Array;
  distance: Float64Array;
  segment: Int32Array;
};

/** Missing elevations take the last known one (the first known one at the start), so colouring has no holes. */
function filledElevations(fixes: readonly Fix[]): Float32Array {
  const out = new Float32Array(fixes.length).fill(NaN);
  const first = fixes.find((f) => f.ele !== null)?.ele;
  if (first === undefined || first === null) return out;
  let last = first;
  fixes.forEach((f, i) => {
    if (f.ele !== null) last = f.ele;
    out[i] = last;
  });
  return out;
}

function join(lines: readonly Line[]): Joined {
  const fixes = lines.flatMap((l) => l.fixes);
  const n = fixes.length;
  const out: Joined = {
    lon: new Float64Array(n),
    lat: new Float64Array(n),
    time: new Float64Array(n),
    ele: filledElevations(fixes),
    distance: new Float64Array(n),
    segment: new Int32Array(n),
  };
  let i = 0;
  lines.forEach((line, segment) => {
    for (const f of line.fixes) {
      out.lon[i] = f.lon;
      out.lat[i] = f.lat;
      out.time[i] = f.time ?? NaN;
      out.segment[i] = segment;
      if (i > 0)
        out.distance[i] = out.distance[i - 1] + haversineMeters({ lat: fixes[i - 1].lat, lon: fixes[i - 1].lon }, f);
      i++;
    }
  });
  return out;
}

/** Longitudes made continuous: each point is shifted by whole turns to sit within 180 degrees of the one before. */
function unwrapped(lon: readonly number[]): number[] {
  const out: number[] = [];
  let shift = 0;
  lon.forEach((value, i) => {
    if (i > 0) {
      const step = value + shift - out[i - 1];
      if (step > 180) shift -= 360;
      else if (step < -180) shift += 360;
    }
    out.push(value + shift);
  });
  return out;
}

/** Bounds the short way round: if shifting western longitudes by 360 makes a narrower span, use it. */
export function boundsOf(lons: readonly number[], lats: readonly number[]): [number, number, number, number] | null {
  if (lons.length === 0) return null;
  let west = Infinity;
  let east = -Infinity;
  let shiftedWest = Infinity;
  let shiftedEast = -Infinity;
  for (const lon of lons) {
    west = Math.min(west, lon);
    east = Math.max(east, lon);
    const shifted = lon < 0 ? lon + 360 : lon;
    shiftedWest = Math.min(shiftedWest, shifted);
    shiftedEast = Math.max(shiftedEast, shifted);
  }
  // A loop, not Math.min(...lats): spreading hundreds of thousands of values overflows the call stack.
  let south = Infinity;
  let north = -Infinity;
  for (const lat of lats) {
    south = Math.min(south, lat);
    north = Math.max(north, lat);
  }
  return shiftedEast - shiftedWest < east - west
    ? [shiftedWest, south, shiftedEast, north]
    : [west, south, east, north];
}

/** At most 600 samples with the min-max rule, taken from `values`. */
function chart(joined: Joined, values: Float32Array): ChartSeries {
  const keep = minMaxIndices(values);
  const pick = <T extends Float32Array | Float64Array>(source: T, make: (n: number) => T): T => {
    const out = make(keep.length);
    keep.forEach((k, j) => (out[j] = source[k]));
    return out;
  };
  return {
    distance: pick(joined.distance, (n) => new Float64Array(n)),
    value: pick(values, (n) => new Float32Array(n)),
    time: pick(joined.time, (n) => new Float64Array(n)),
    lon: pick(joined.lon, (n) => new Float64Array(n)),
    lat: pick(joined.lat, (n) => new Float64Array(n)),
  };
}

export function readGpx(text: string, filename: string): ViewerResponse {
  try {
    const gpx = parseGpx(text, filename);
    const stats = tripStats(gpx.fixes);
    const joined = join(gpx.lines);
    const speeds = stats.hasTime
      ? smoothedSpeeds({ time: joined.time, distance: joined.distance, segment: joined.segment })
      : null;

    const kept = simplifyIndices(gpx.lines.map((l) => l.fixes));
    let offset = 0;
    const lines: ViewerLine[] = gpx.lines.map((line, li) => {
      const indices = kept[li];
      const lon = Float64Array.from(unwrapped(indices.map((k) => line.fixes[k].lon)));
      const lat = Float64Array.from(indices.map((k) => line.fixes[k].lat));
      const progress = new Float32Array(indices.length);
      let along = 0;
      for (let k = 1; k < indices.length; k++) {
        along += haversineMeters({ lat: lat[k - 1], lon: lon[k - 1] }, { lat: lat[k], lon: lon[k] });
        progress[k] = along;
      }
      if (along > 0) for (let k = 0; k < progress.length; k++) progress[k] /= along;
      const vertices: LineVertices = {
        lon,
        lat,
        progress,
        speed: Float32Array.from(indices, (k) => (speeds ? speeds[offset + k] : NaN)),
        ele: Float32Array.from(indices, (k) => (stats.hasElevation ? joined.ele[offset + k] : NaN)),
      };
      offset += line.fixes.length;
      return { kind: line.kind, name: line.name, distanceMeters: lineDistance(line.fixes), vertices };
    });

    const finiteSpeeds = speeds ? speeds.filter((v) => Number.isFinite(v)).length : 0;
    const first = gpx.fixes[0];
    const last = gpx.fixes[gpx.fixes.length - 1];
    const points = first ? (gpx.fixes.length < 2 ? [first] : [first, last]) : [];
    return {
      ok: true,
      title: gpx.title,
      stats,
      lines,
      waypoints: gpx.waypoints,
      elevationChart: stats.hasElevation && joined.ele.length >= 2 ? chart(joined, joined.ele) : null,
      speedChart: speeds && finiteSpeeds >= 2 ? chart(joined, speeds) : null,
      pins: pins(points.map((p) => [p.lon, p.lat] as const)),
      bounds: boundsOf(
        [...gpx.fixes.map((f) => f.lon), ...gpx.waypoints.map((w) => w.lon)],
        [...gpx.fixes.map((f) => f.lat), ...gpx.waypoints.map((w) => w.lat)],
      ),
      elevationRange:
        stats.hasElevation && stats.lowestMeters !== null && stats.highestMeters !== null
          ? [stats.lowestMeters, stats.highestMeters]
          : null,
      averageMovingSpeed: stats.averageSpeedMetersPerSecond,
      guessedScale: guessScale(stats.averageSpeedMetersPerSecond * 3.6, stats.highestMeters),
      startOffsetMinutes: gpx.startOffsetMinutes,
      endOffsetMinutes: gpx.endOffsetMinutes,
    };
  } catch (e) {
    if (e instanceof GpxError) return { ok: false, reason: e.reason };
    return { ok: false, reason: 'unreadable' };
  }
}

/** Every typed array's buffer in a result, to hand to `postMessage` so nothing is copied. */
export function transferablesOf(result: ViewerResult): ArrayBuffer[] {
  const buffers: ArrayBuffer[] = [];
  const add = (a: { buffer: ArrayBufferLike }) => {
    if (a.buffer instanceof ArrayBuffer) buffers.push(a.buffer);
  };
  for (const line of result.lines) Object.values(line.vertices).forEach(add);
  for (const series of [result.elevationChart, result.speedChart]) if (series) Object.values(series).forEach(add);
  return buffers;
}
