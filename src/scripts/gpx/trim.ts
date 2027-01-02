// Trim: which track points stay, the privacy zones, and the edit that applies them. Pure; the mode's UI is
// src/scripts/workspace/modes/trim.ts.
import { fill } from '../../i18n/copy';
import { intlTag } from '../../i18n/ui';
import { ui } from '../../i18n/ui/gpx';
import type { DocPoint, GpxDoc } from './document';
import { destination, haversineMeters, type LatLon } from './geo';
import { clockTime, distanceMeasure, joinMeasure, number, plural, type Units } from './format';
import { applyMask, type TrackPoints } from './points';
import { TOKEN, local } from './xml';

export type Zone = { centre: LatLon; radiusMeters: number };
export type ZoneOffset = { bearing: number; factor: number };

/** Moves `from` or `to` so the two never cross: the one that moved stops one point short of the other. */
export function clampRange(from: number, to: number, moved: 'from' | 'to', count: number): [number, number] {
  const last = Math.max(0, count - 1);
  let a = Math.min(Math.max(Math.round(from), 0), last);
  let b = Math.min(Math.max(Math.round(to), 0), last);
  if (a >= b) {
    if (moved === 'from') a = Math.max(0, b - 1);
    else b = Math.min(last, a + 1);
    if (a >= b) {
      a = 0;
      b = last;
    }
  }
  return [a, b];
}

/** A zone's random offset, drawn once per entry into Trim: a direction and 25 to 50 percent of the radius. */
export function zoneOffset(random: () => number): ZoneOffset {
  const bearing = random() * 360;
  const factor = 0.25 + 0.25 * random();
  return { bearing, factor };
}

/** The centre of a zone around `point`, moved by `offset`, so the gap in the track doesn't point at the house. */
export function offsetCentre(point: LatLon, radiusMeters: number, offset: ZoneOffset): LatLon {
  return destination(point, offset.bearing, radiusMeters * offset.factor);
}

export function zoneCentre(point: LatLon, radiusMeters: number, random: () => number): LatLon {
  return offsetCentre(point, radiusMeters, zoneOffset(random));
}

const METERS = { metric: 1, imperial: 1609.344, nautical: 1852 } as const;
const OPTIONS: Record<Units, readonly { value: number; unit: string }[]> = {
  metric: [
    { value: 100, unit: 'm' },
    { value: 200, unit: 'm' },
    { value: 500, unit: 'm' },
    { value: 1, unit: 'km' },
  ],
  imperial: [0.1, 0.25, 0.5, 1].map((value) => ({ value, unit: 'mi' })),
  nautical: [0.1, 0.25, 0.5].map((value) => ({ value, unit: 'nm' })),
};

/** The privacy-zone choices for a unit system: Off first, then each radius with its label and size in metres. */
export function zoneOptions(units: Units): { meters: number; label: string }[] {
  const format = new Intl.NumberFormat(intlTag(), { maximumFractionDigits: 2 });
  return [
    { meters: 0, label: ui.trim.zoneOff },
    ...OPTIONS[units].map(({ value, unit }) => ({
      meters: unit === 'km' ? value * 1000 : value * (units === 'metric' ? 1 : METERS[units]),
      label: `${format.format(value)} ${unit}`,
    })),
  ];
}

export type KeepInput = {
  points: Pick<TrackPoints, 'count' | 'lon' | 'lat'>;
  from: number;
  to: number;
  startZone: Zone | null;
  endZone: Zone | null;
};

/** 1 for every point to keep: from `from` to `to`, minus every point within a zone's radius, anywhere in the track. */
export function keepMask({ points, from, to, startZone, endZone }: KeepInput): Uint8Array {
  const mask = new Uint8Array(points.count);
  const zones = [startZone, endZone].filter((z): z is Zone => z !== null && z.radiusMeters > 0);
  for (let i = Math.max(0, from); i <= Math.min(to, points.count - 1); i++) {
    let keep = 1;
    for (const z of zones) {
      if (haversineMeters(z.centre, { lat: points.lat[i], lon: points.lon[i] }) <= z.radiusMeters) {
        keep = 0;
        break;
      }
    }
    mask[i] = keep;
  }
  return mask;
}

export type TrimSummary = {
  totalMeters: number;
  keptMeters: number;
  removedMeters: number;
  totalPoints: number;
  keptPoints: number;
  removedPoints: number;
};

/** Distance and point counts for a mask. The hop across a removed gap is not counted as kept distance. */
export function trimSummary(points: Pick<TrackPoints, 'count' | 'cumulative'>, mask: Uint8Array): TrimSummary {
  let kept = 0;
  let keptMeters = 0;
  for (let i = 0; i < points.count; i++) {
    if (mask[i] !== 1) continue;
    kept++;
    if (i > 0 && mask[i - 1] === 1) keptMeters += points.cumulative[i] - points.cumulative[i - 1];
  }
  const total = points.count > 0 ? points.cumulative[points.count - 1] : 0;
  return {
    totalMeters: total,
    keptMeters,
    removedMeters: Math.max(0, total - keptMeters),
    totalPoints: points.count,
    keptPoints: kept,
    removedPoints: points.count - kept,
  };
}

export type TrimSettings = {
  from: number;
  to: number;
  startRadius: number;
  endRadius: number;
  removeTimes: boolean;
  removeSensorData: boolean;
};

/** Whether Apply is allowed: with nothing changed, or with fewer than two points left, it is not. */
export function trimStatus(summary: TrimSummary, s: TrimSettings, count: number): 'ok' | 'unchanged' | 'nothing-left' {
  const unchanged =
    s.from === 0 &&
    s.to === count - 1 &&
    s.startRadius === 0 &&
    s.endRadius === 0 &&
    !s.removeTimes &&
    !s.removeSensorData;
  if (unchanged) return 'unchanged';
  return summary.keptPoints < 2 ? 'nothing-left' : 'ok';
}

/** The step's label for the toast and the Undo button: "Trimmed 2.10 km, removed times". */
export function trimLabel(
  step: { removedPoints: number; removedMeters: number; removeTimes: boolean; removeSensorData: boolean },
  units: Units,
): string {
  const words = ui.trim;
  const parts: string[] = [];
  if (step.removedPoints > 0)
    parts.push(fill(words.trimmed, { distance: joinMeasure(distanceMeasure(step.removedMeters, units)) }));
  if (step.removeTimes) parts.push(words.removedTimes);
  if (step.removeSensorData) parts.push(words.removedSensorData);
  const text = parts.join(words.separator);
  return text.charAt(0).toLocaleUpperCase(intlTag()) + text.slice(1);
}

/** A slider's value as words: the distance from the start, and the clock time when the file has times. */
export function sliderText(
  points: Pick<TrackPoints, 'cumulative' | 'time'>,
  index: number,
  units: Units,
  offsetMinutes: number | null,
): string {
  const distance = joinMeasure(distanceMeasure(points.cumulative[index] ?? 0, units));
  const time = points.time[index];
  return Number.isFinite(time) ? fill(ui.trim.sliderAt, { distance, time: clockTime(time, offsetMinutes) }) : distance;
}

const SENSOR = new Set(['extensions', 'hdop', 'vdop', 'pdop', 'sat', 'fix']);

/** `extra` without its top-level elements named in `names`; children of other elements are left alone. */
function withoutElements(extra: string, names: ReadonlySet<string>): string {
  if (extra === '') return extra;
  let out = '';
  let depth = 0;
  let from = 0;
  let dropping = false;
  let kept = 0;
  TOKEN.lastIndex = 0;
  for (let m = TOKEN.exec(extra); m; m = TOKEN.exec(extra)) {
    if (m[3] === undefined) continue;
    const closing = m[2] === '/';
    const selfClosing = m[5] === '/';
    if (!closing && depth === 0) {
      from = m.index;
      dropping = names.has(local(m[3]));
      out += extra.slice(kept, m.index);
      kept = m.index;
    }
    if (!closing && !selfClosing) depth++;
    else if (closing) depth--;
    if (depth === 0) {
      if (!dropping) out += extra.slice(from, TOKEN.lastIndex);
      kept = TOKEN.lastIndex;
      dropping = false;
    }
  }
  return out + extra.slice(kept);
}

function strip(point: DocPoint, removeTimes: boolean, removeSensorData: boolean): DocPoint {
  const extra = removeSensorData ? withoutElements(point.extra, SENSOR) : point.extra;
  const touched = (removeTimes && (point.time !== null || point.timeText !== null)) || extra !== point.extra;
  if (!touched) return point;
  return { ...point, extra, time: removeTimes ? null : point.time, timeText: removeTimes ? null : point.timeText };
}

export type TrimOptions = { removeTimes: boolean; removeSensorData: boolean; zones: readonly Zone[] };

/**
 * The document after a trim: points outside the mask removed (a zone cutting a segment starts a new one), waypoints
 * inside a zone removed, and times or sensor children stripped when asked. Routes are never touched. Points that
 * need no change are shared with the input.
 */
export function trimDocument(doc: GpxDoc, mask: Uint8Array, options: TrimOptions): GpxDoc {
  const cut = applyMask(doc, mask, { splitOnGaps: true });
  const { removeTimes, removeSensorData, zones } = options;
  const active = zones.filter((z) => z.radiusMeters > 0);
  const inZone = (p: DocPoint) => active.some((z) => haversineMeters(z.centre, p) <= z.radiusMeters);
  const same = (p: DocPoint) => (removeTimes || removeSensorData ? strip(p, removeTimes, removeSensorData) : p);
  const tracks = cut.tracks.map((t) => ({
    ...t,
    segments: t.segments.map((s) => (removeTimes || removeSensorData ? { ...s, points: s.points.map(same) } : s)),
  }));
  const waypoints = doc.waypoints.filter((w) => !inZone(w)).map(same);
  let metadata = doc.metadata;
  if (removeTimes && metadata.raw !== null) {
    metadata = {
      ...metadata,
      time: null,
      raw: metadata.raw.replace(
        /<(?:[\w.-]+:)?time(?:\s[^>]*)?>[\s\S]*?<\/(?:[\w.-]+:)?time>|<(?:[\w.-]+:)?time\s*\/>/g,
        '',
      ),
    };
  }
  return { ...cut, tracks, waypoints, metadata };
}

/** What the Trim mode sends to be applied: the zone centres it drew, so the file matches the overlay exactly. */
export type TrimRequest = {
  from: number;
  to: number;
  startZone: Zone | null;
  endZone: Zone | null;
  removeTimes: boolean;
  removeSensorData: boolean;
};

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null;
const finite = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);

function toZone(v: unknown): Zone | null | undefined {
  if (v === null) return null;
  if (!isRecord(v) || !isRecord(v.centre)) return undefined;
  const { lat, lon } = v.centre;
  if (!finite(lat) || !finite(lon) || !finite(v.radiusMeters) || v.radiusMeters <= 0) return undefined;
  return { centre: { lat, lon }, radiusMeters: v.radiusMeters };
}

/** Checks what came over a message boundary; null when it isn't a Trim request. */
export function toTrimRequest(v: unknown): TrimRequest | null {
  if (!isRecord(v)) return null;
  const startZone = toZone(v.startZone);
  const endZone = toZone(v.endZone);
  if (!finite(v.from) || !finite(v.to) || startZone === undefined || endZone === undefined) return null;
  if (typeof v.removeTimes !== 'boolean' || typeof v.removeSensorData !== 'boolean') return null;
  return {
    from: v.from,
    to: v.to,
    startZone,
    endZone,
    removeTimes: v.removeTimes,
    removeSensorData: v.removeSensorData,
  };
}

/** Applies a Trim request to a document; null when the range doesn't fit the track or leaves fewer than 2 points. */
export function applyTrim(doc: GpxDoc, request: TrimRequest, points: TrackPoints): GpxDoc | null {
  const { from, to } = request;
  if (!Number.isInteger(from) || !Number.isInteger(to) || from < 0 || to >= points.count || from >= to) return null;
  const mask = keepMask({ points, from, to, startZone: request.startZone, endZone: request.endZone });
  if (mask.reduce((n, v) => n + v, 0) < 2) return null;
  const zones = [request.startZone, request.endZone].filter((z): z is Zone => z !== null);
  return trimDocument(doc, mask, {
    removeTimes: request.removeTimes,
    removeSensorData: request.removeSensorData,
    zones,
  });
}

export type Runs = { kept: [number, number][][]; removed: [number, number][][] };

/**
 * The kept and removed stretches of a track as coordinate lists for the map overlay. A stretch ends where the mask
 * changes or a segment starts, so no line is drawn across a gap. Long stretches are thinned to `maxVertices` (first
 * and last point always stay), so a 400,000-point track draws as fast as a short one.
 */
export function trimRuns(
  points: Pick<TrackPoints, 'count' | 'lon' | 'lat' | 'segmentStarts'>,
  mask: Uint8Array,
  maxVertices = 4000,
): Runs {
  const out: Runs = { kept: [], removed: [] };
  const segmentStart = new Uint8Array(points.count + 1);
  for (const i of points.segmentStarts) segmentStart[i] = 1;
  const stride = Math.max(1, Math.ceil(points.count / maxVertices));
  let run: [number, number][] = [];
  let runIsKept = false;
  let runStart = 0;
  const flush = () => {
    if (run.length > 0) (runIsKept ? out.kept : out.removed).push(run);
    run = [];
  };
  for (let i = 0; i < points.count; i++) {
    const kept = mask[i] === 1;
    if (i === 0 || kept !== runIsKept || segmentStart[i] === 1) {
      flush();
      runIsKept = kept;
      runStart = i;
    }
    // Thin long stretches: every stride-th point, plus the last one of the stretch.
    const lastOfRun = i + 1 >= points.count || (mask[i + 1] === 1) !== kept || segmentStart[i + 1] === 1;
    if ((i - runStart) % stride === 0 || lastOfRun) run.push([points.lon[i], points.lat[i]]);
  }
  flush();
  return out;
}

/** "Keeps 1.20 km of 3.40 km · 120 of 340 points". */
export function summaryLine(summary: TrimSummary, units: Units): string {
  const kept = joinMeasure(distanceMeasure(summary.keptMeters, units));
  const total = joinMeasure(distanceMeasure(summary.totalMeters, units));
  return fill(ui.trim.summary, {
    kept,
    total,
    keptPoints: number(summary.keptPoints, 0),
    points: plural(ui.trim.points, summary.totalPoints),
  });
}
