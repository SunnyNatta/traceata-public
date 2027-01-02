// Split: where a track is cut, what each part is called and holds, and the files that come out. Pure; the mode's UI
// is src/scripts/workspace/modes/split.ts and the engine runs `splitToFiles` in the worker.
import { fill } from '../../i18n/copy';
import { ui as fileWords } from '../../i18n/ui/format';
import { ui } from '../../i18n/ui/gpx';
import { outputFileName } from '../tools/fileName';
import type { DocPoint, DocSegment, DocTrack, GpxDoc } from './document';
import { number, utcOffsetLabel } from './format';
import { trackPoints as trackPointsOf, type TrackPoints } from './points';
import { boundsElement, writeGpx } from './write';
import { escapeText, local, TOKEN } from './xml';

export type SplitBy = 'day' | 'stops' | 'equal' | 'points';
export const SPLIT_BY: readonly SplitBy[] = ['day', 'stops', 'equal', 'points'];

/** The zone whose midnights end a day: a fixed offset (the file's) or a named one (the device's). */
export type DayZone = { kind: 'offset'; minutes: number } | { kind: 'iana'; name: string };

/** Point indices, inclusive on both ends. */
export type PartRange = { from: number; to: number };

export type SplitSettings = {
  by: SplitBy;
  zone: DayZone;
  gapMs: number;
  parts: number;
  /** Point indices chosen for Points I choose. */
  cuts: number[];
  copyWaypoints: boolean;
};

export type SplitPoints = Pick<TrackPoints, 'count' | 'lon' | 'lat' | 'time' | 'cumulative' | 'segmentStarts'> & {
  hasTimes: boolean;
};

export const MAX_PARTS = 100;
export const MAX_CUTS = 50;
export const MIN_EQUAL_PARTS = 2;
export const MAX_EQUAL_PARTS = 20;

/** "Gap at least" choices; the page shows `label`. */
export type GapKey = keyof typeof ui.split.gaps;
export const GAP_OPTIONS: readonly { ms: number; key: GapKey; label: string; default?: true }[] = (
  [
    { ms: 15 * 60_000, key: '15m' },
    { ms: 30 * 60_000, key: '30m' },
    { ms: 3_600_000, key: '1h', default: true },
    { ms: 2 * 3_600_000, key: '2h' },
    { ms: 4 * 3_600_000, key: '4h' },
    { ms: 8 * 3_600_000, key: '8h' },
  ] as const
).map((g) => ({ ...g, label: ui.split.gaps[g.key] }));

/** The first way that is available for a file: Day needs times, Equal parts does not. */
export const defaultSplitBy = (hasTimes: boolean): SplitBy => (hasTimes ? 'day' : 'equal');

// ---- Where to cut --------------------------------------------------------------------------------------------------

const formatters = new Map<string, Intl.DateTimeFormat>();
function dateFormatter(timeZone: string): Intl.DateTimeFormat {
  let f = formatters.get(timeZone);
  if (!f) {
    f = new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' });
    formatters.set(timeZone, f);
  }
  return f;
}

/** The calendar date (`2026-05-14`) of an instant in a zone. */
export function dayKey(ms: number, zone: DayZone): string {
  if (zone.kind === 'offset') return new Date(ms + zone.minutes * 60_000).toISOString().slice(0, 10);
  return dateFormatter(zone.name).format(ms);
}

// Real zones change their offset only on quarter-hour marks, so a quarter-hour bucket never straddles a midnight.
const BUCKET_MS = 15 * 60_000;

/** The index of the first point of each new local day: where a day part starts. */
export function cutsByDay(time: Float64Array, zone: DayZone): number[] {
  const cuts: number[] = [];
  const cache = new Map<number, string>();
  const keyOf = (ms: number) => {
    if (zone.kind === 'offset') return dayKey(ms, zone);
    const bucket = Math.floor(ms / BUCKET_MS);
    let key = cache.get(bucket);
    if (key === undefined) {
      key = dayKey(bucket * BUCKET_MS, zone);
      cache.set(bucket, key);
    }
    return key;
  };
  let previous: string | null = null;
  for (let i = 0; i < time.length; i++) {
    if (!Number.isFinite(time[i])) continue;
    const key = keyOf(time[i]);
    if (previous !== null && key !== previous) cuts.push(i);
    previous = key;
  }
  return cuts;
}

/** The index of the first point after each pause of at least `gapMs`, within a segment or between two. */
export function cutsByGap(time: Float64Array, gapMs: number): number[] {
  const cuts: number[] = [];
  for (let i = 1; i < time.length; i++) {
    if (time[i] - time[i - 1] >= gapMs) cuts.push(i);
  }
  return cuts;
}

/** The first point at or past each `k × total / parts` of the way; each ends one part and starts the next. */
export function cutsByDistance(cumulative: Float64Array, parts: number): number[] {
  const count = cumulative.length;
  if (count === 0) return [];
  const total = cumulative[count - 1];
  if (!(total > 0)) return [];
  const cuts: number[] = [];
  for (let k = 1; k < parts; k++) {
    const target = (k * total) / parts;
    let lo = 0;
    let hi = count - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (cumulative[mid] >= target) hi = mid;
      else lo = mid + 1;
    }
    cuts.push(lo);
  }
  return cuts;
}

/**
 * Sorted, without duplicates, and only where a cut makes two parts of at least one point (two when the cut point is
 * repeated, since the first and last point of the track would make a part of one).
 */
export function normaliseCuts(cuts: readonly number[], count: number, repeatCutPoint = false): number[] {
  const last = repeatCutPoint ? count - 2 : count - 1;
  return [...new Set(cuts.filter((c) => Number.isInteger(c) && c >= 1 && c <= last))].toSorted((a, b) => a - b);
}

/** The parts a set of cuts makes: from the first point to the last, in order, with nothing missing. */
export function partRanges(
  cuts: readonly number[],
  count: number,
  { repeatCutPoint }: { repeatCutPoint: boolean },
): PartRange[] {
  if (count <= 0) return [];
  const sorted = normaliseCuts(cuts, count, repeatCutPoint);
  const starts = [0, ...sorted];
  return starts.map((from, i) => {
    const next = sorted[i];
    if (next === undefined) return { from, to: count - 1 };
    return { from, to: repeatCutPoint ? next : next - 1 };
  });
}

export type SplitPlan =
  | { ok: true; ranges: PartRange[] }
  | { ok: false; reason: 'needs-times' | 'nothing' }
  | { ok: false; reason: 'too-many'; count: number };

/** The parts the settings make, or why they make none worth having. */
export function planSplit(points: SplitPoints, settings: SplitSettings): SplitPlan {
  const timed = settings.by === 'day' || settings.by === 'stops';
  if (timed && !points.hasTimes) return { ok: false, reason: 'needs-times' };
  const repeatCutPoint = settings.by === 'equal' || settings.by === 'points';
  let cuts: number[];
  if (settings.by === 'day') cuts = cutsByDay(points.time, settings.zone);
  else if (settings.by === 'stops') cuts = cutsByGap(points.time, settings.gapMs);
  else if (settings.by === 'equal') cuts = cutsByDistance(points.cumulative, settings.parts);
  else cuts = settings.cuts;
  const ranges = partRanges(cuts, points.count, { repeatCutPoint });
  if (ranges.length < 2) return { ok: false, reason: 'nothing' };
  if (ranges.length > MAX_PARTS) return { ok: false, reason: 'too-many', count: ranges.length };
  return { ok: true, ranges };
}

// ---- Names ---------------------------------------------------------------------------------------------------------

/** What makes a part's name and file name: its day, or its place in the list. */
export type PartLabel = { kind: 'day'; time: number; zone: DayZone } | { kind: 'part'; index: number; count: number };

/** "Alps week – Thu, 14 May 2026" for a day, "Alps week – part 2 of 5" otherwise. `index` counts from 1. */
export function partName(title: string, label: PartLabel, locale: string = ui.split.dayLocale): string {
  if (label.kind === 'part')
    return fill(ui.split.part, { title, index: number(label.index, 0), count: number(label.count, 0) });
  const options: Intl.DateTimeFormatOptions = { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' };
  const text =
    label.zone.kind === 'offset'
      ? new Intl.DateTimeFormat(locale, { ...options, timeZone: 'UTC' }).format(
          label.time + label.zone.minutes * 60_000,
        )
      : new Intl.DateTimeFormat(locale, { ...options, timeZone: label.zone.name }).format(label.time);
  return fill(ui.split.day, { title, date: text });
}

/** `day-2026-05-14` or `part-03` (three digits past 99 parts), for `outputFileName`. */
export function partSuffix(label: PartLabel, count: number): string {
  const words = fileWords.fileNames;
  if (label.kind === 'day') return fill(words.day, { date: dayKey(label.time, label.zone) });
  return fill(words.part, { n: String(label.index).padStart(count > 99 ? 3 : 2, '0') });
}

/** The step's label for the toast and Undo. */
export const keepLabel = (index: number, count: number): string =>
  fill(ui.split.kept, { index: number(index, 0), count: number(count, 0) });

/** The labels of every part, in order: days for Day, part numbers for the rest. */
export function partLabels(
  points: Pick<SplitPoints, 'time'>,
  ranges: readonly PartRange[],
  s: SplitSettings,
): PartLabel[] {
  return ranges.map((range, i) => {
    const time = points.time[range.from];
    if (s.by === 'day' && Number.isFinite(time)) return { kind: 'day', time, zone: s.zone };
    return { kind: 'part', index: i + 1, count: ranges.length };
  });
}

export type ZoneChoice = { id: 'file' | 'device'; label: string; zone: DayZone };

/** The Time zone choices for Day: the file's own offset when it names one, then this device's named zone. */
export function zoneChoices(fileOffsetMinutes: number | null, deviceZone: string): ZoneChoice[] {
  const device: ZoneChoice = {
    id: 'device',
    label: fill(ui.split.deviceZone, { zone: deviceZone }),
    zone: { kind: 'iana', name: deviceZone },
  };
  if (fileOffsetMinutes === null) return [device];
  return [
    {
      id: 'file',
      label: fill(ui.split.fileZone, { zone: utcOffsetLabel(fileOffsetMinutes) }),
      zone: { kind: 'offset', minutes: fileOffsetMinutes },
    },
    device,
  ];
}

// ---- What each part is ---------------------------------------------------------------------------------------------

export type PartSummary = { meters: number; durationMs: number | null; count: number };

/** A part's distance, duration (from its first to its last time, or null without times) and number of points. */
export function partSummary(points: Pick<SplitPoints, 'cumulative' | 'time'>, range: PartRange): PartSummary {
  let first = NaN;
  let last = NaN;
  for (let i = range.from; i <= range.to && Number.isNaN(first); i++)
    if (Number.isFinite(points.time[i])) first = points.time[i];
  for (let i = range.to; i >= range.from && Number.isNaN(last); i--)
    if (Number.isFinite(points.time[i])) last = points.time[i];
  return {
    meters: points.cumulative[range.to] - points.cumulative[range.from],
    durationMs: Number.isNaN(first) || Number.isNaN(last) ? null : last - first,
    count: range.to - range.from + 1,
  };
}

/** A part as coordinate lines for the map: one per segment it touches, thinned to about `maxVertices` each. */
export function partLines(
  points: Pick<SplitPoints, 'lon' | 'lat' | 'segmentStarts'>,
  range: PartRange,
  maxVertices = 2000,
): [number, number][][] {
  const starts = new Set(points.segmentStarts);
  const stride = Math.max(1, Math.ceil((range.to - range.from + 1) / maxVertices));
  const lines: [number, number][][] = [];
  let line: [number, number][] = [];
  let lineStart = range.from;
  for (let i = range.from; i <= range.to; i++) {
    if (i > range.from && starts.has(i)) {
      lines.push(line);
      line = [];
      lineStart = i;
    }
    const lastOfLine = i === range.to || starts.has(i + 1);
    if ((i - lineStart) % stride === 0 || lastOfLine) line.push([points.lon[i], points.lat[i]]);
  }
  lines.push(line);
  return lines;
}

/** Squared distance in degrees, longitude scaled by latitude and wrapped at the date line. Only for comparing. */
function closeness(aLon: number, aLat: number, bLon: number, bLat: number, scale: number): number {
  let dLon = Math.abs(aLon - bLon);
  if (dLon > 180) dLon = 360 - dLon;
  const x = dLon * scale;
  const y = aLat - bLat;
  return x * x + y * y;
}
const lonScale = (lat: number) => Math.max(0.01, Math.cos((lat * Math.PI) / 180));

/** The index of the point nearest a press on the map, or -1 without points. */
export function nearestPointIndex(lon: Float64Array, lat: Float64Array, clickLon: number, clickLat: number): number {
  const scale = lonScale(clickLat);
  let best = -1;
  let bestDistance = Infinity;
  for (let i = 0; i < lon.length; i++) {
    const d = closeness(lon[i], lat[i], clickLon, clickLat, scale);
    if (d < bestDistance) {
      bestDistance = d;
      best = i;
    }
  }
  return best;
}

/** The part holding the point closest to a waypoint; a tie (a repeated cut point) goes to the earlier part. */
export function nearestPart(
  waypoint: { lat: number; lon: number },
  points: Pick<SplitPoints, 'lon' | 'lat'>,
  ranges: readonly PartRange[],
): number {
  const scale = lonScale(waypoint.lat);
  let best = 0;
  let bestDistance = Infinity;
  ranges.forEach((range, part) => {
    for (let i = range.from; i <= range.to; i++) {
      const d = closeness(points.lon[i], points.lat[i], waypoint.lon, waypoint.lat, scale);
      if (d < bestDistance) {
        bestDistance = d;
        best = part;
      }
    }
  });
  return best;
}

// ---- Documents -----------------------------------------------------------------------------------------------------

/** Where `<metadata>` children go in a GPX 1.1 file; anything unknown stays last. */
const METADATA_ORDER = ['name', 'desc', 'author', 'copyright', 'link', 'time', 'keywords', 'bounds', 'extensions'];

/** The elements directly inside `inner`, each with its local name and exact source text. */
function topLevelElements(inner: string): { name: string; source: string }[] {
  const out: { name: string; source: string }[] = [];
  let depth = 0;
  let from = 0;
  let name = '';
  TOKEN.lastIndex = 0;
  for (let m = TOKEN.exec(inner); m; m = TOKEN.exec(inner)) {
    if (m[3] === undefined) continue;
    const closing = m[2] === '/';
    if (!closing && depth === 0) {
      from = m.index;
      name = local(m[3]);
    }
    if (!closing && m[5] !== '/') depth++;
    else if (closing) depth--;
    if (depth === 0) out.push({ name, source: inner.slice(from, TOKEN.lastIndex) });
  }
  return out;
}

/**
 * The part's `<metadata>`: the original's children kept as they were, with the part's name, first time and bounds in
 * place of the old ones, in the order the schema wants.
 */
function partMetadata(raw: string | null, name: string, time: string | null, bounds: string | null): string {
  let prefix = '';
  let inner = '';
  const open = raw === null ? null : /^\s*<((?:[\w.-]+:)?)metadata\b[^>]*?(\/?)>/.exec(raw);
  if (raw !== null && open) {
    prefix = open[1];
    if (open[2] !== '/') {
      const close = raw.lastIndexOf('</');
      inner = raw.slice(open[0].length, close >= open[0].length ? close : raw.length);
    }
  }
  const replaced = new Set(['name', 'time', 'bounds']);
  const element = (tag: string, text: string) => `<${prefix}${tag}>${escapeText(text)}</${prefix}${tag}>`;
  const all = [
    ...topLevelElements(inner).filter((e) => !replaced.has(e.name)),
    { name: 'name', source: element('name', name) },
    ...(time === null ? [] : [{ name: 'time', source: element('time', time) }]),
    ...(bounds === null ? [] : [{ name: 'bounds', source: bounds }]),
  ];
  const rank = (e: { name: string }) => {
    const at = METADATA_ORDER.indexOf(e.name);
    return at < 0 ? METADATA_ORDER.length : at;
  };
  const ordered = all.map((e, i) => ({ e, i })).toSorted((a, b) => rank(a.e) - rank(b.e) || a.i - b.i);
  return `<${prefix}metadata>\n    ${ordered.map(({ e }) => e.source).join('\n    ')}\n  </${prefix}metadata>`;
}

export type SplitDocumentOptions = {
  /** One name per range: the part's title, its `<trk>` names and its `<metadata><name>`. */
  names: readonly string[];
  /** Every waypoint goes to every part, instead of to the nearest. */
  copyWaypoints: boolean;
  points: Pick<SplitPoints, 'lon' | 'lat'>;
  /** Build only this part (waypoints are still placed against all of them). */
  select?: number;
};

/**
 * One document per range, in `trackPoints` order. A part keeps the original's root attributes (namespaces), one `trk`
 * per original track that has points in it (description, type and extensions kept), and the points themselves, shared
 * with the input. Waypoints go to the nearest part or to all; routes go to part 1; root extensions go to every part.
 */
export function splitDocument(doc: GpxDoc, ranges: readonly PartRange[], options: SplitDocumentOptions): GpxDoc[] {
  const { names, copyWaypoints, points, select } = options;
  // Global index of the first point of every segment, in the order trackPoints walks them.
  const layout: { track: DocTrack; segment: DocSegment; start: number }[] = [];
  let next = 0;
  for (const track of doc.tracks) {
    for (const segment of track.segments) {
      layout.push({ track, segment, start: next });
      next += segment.points.length;
    }
  }
  const owner = copyWaypoints ? null : doc.waypoints.map((w) => nearestPart(w, points, ranges));
  const wanted = select === undefined ? ranges.map((_, i) => i) : [select];

  return wanted.map((index) => {
    const range = ranges[index];
    const name = names[index];
    const tracks: DocTrack[] = [];
    for (const item of layout) {
      const from = Math.max(range.from, item.start) - item.start;
      const to = Math.min(range.to, item.start + item.segment.points.length - 1) - item.start;
      if (from > to) continue;
      let track = tracks.find((t) => t.name === name && originalOf.get(t) === item.track);
      if (!track) {
        track = { ...item.track, name, segments: [] };
        originalOf.set(track, item.track);
        tracks.push(track);
      }
      track.segments.push({ ...item.segment, points: item.segment.points.slice(from, to + 1) });
    }
    const waypoints = owner === null ? doc.waypoints : doc.waypoints.filter((_, i) => owner[i] === index);
    const draft: GpxDoc = {
      ...doc,
      tracks,
      waypoints,
      routes: index === 0 ? doc.routes : [],
      title: name,
    };
    const first: DocPoint | undefined = tracks[0]?.segments[0]?.points[0];
    const time = first?.timeText ?? (first?.time == null ? null : new Date(first.time).toISOString());
    return {
      ...draft,
      metadata: {
        raw: partMetadata(doc.metadata.raw, name, time, boundsElement(draft)),
        time: first?.time ?? null,
        name,
        hasBounds: true,
      },
    };
  });
}

/** Which original track a part's `trk` came from, so one part never holds the same track twice. */
const originalOf = new WeakMap<DocTrack, DocTrack>();

export type SplitFile = { name: string; text: string };

/**
 * The GPX files the settings make for a document, in part order, or null when they make no split (or `only` names a
 * part that doesn't exist). With `only`, just that part is written.
 */
export function splitToFiles(doc: GpxDoc, settings: SplitSettings, creator: string, only?: number): SplitFile[] | null {
  const points = trackPointsOf(doc);
  const plan = planSplit(points, settings);
  if (!plan.ok) return null;
  if (only !== undefined && !(Number.isInteger(only) && only >= 0 && only < plan.ranges.length)) return null;
  const labels = partLabels(points, plan.ranges, settings);
  const names = labels.map((label) => partName(doc.title, label));
  const parts = splitDocument(doc, plan.ranges, {
    names,
    copyWaypoints: settings.copyWaypoints,
    points,
    select: only,
  });
  const indices = only === undefined ? plan.ranges.map((_, i) => i) : [only];
  return parts.map((part, k) => ({
    name: outputFileName(doc.title, partSuffix(labels[indices[k]], plan.ranges.length), 'gpx'),
    text: writeGpx(part, { creator }),
  }));
}

// ---- Messages ------------------------------------------------------------------------------------------------------

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null;
const finite = (v: unknown): v is number => typeof v === 'number' && Number.isFinite(v);

function toZone(v: unknown): DayZone | null {
  if (!isRecord(v)) return null;
  if (v.kind === 'offset' && finite(v.minutes)) return { kind: 'offset', minutes: v.minutes };
  if (v.kind === 'iana' && typeof v.name === 'string') {
    try {
      dateFormatter(v.name);
      return { kind: 'iana', name: v.name };
    } catch {
      return null;
    }
  }
  return null;
}

/** Checks what came over a message boundary; null when it isn't a set of Split settings. */
export function toSplitSettings(v: unknown): SplitSettings | null {
  if (!isRecord(v)) return null;
  const by = SPLIT_BY.find((b) => b === v.by);
  const zone = toZone(v.zone);
  if (!by || !zone || !finite(v.gapMs) || v.gapMs <= 0) return null;
  if (!Number.isInteger(v.parts) || (v.parts as number) < MIN_EQUAL_PARTS || (v.parts as number) > MAX_EQUAL_PARTS)
    return null;
  if (!Array.isArray(v.cuts) || v.cuts.length > MAX_CUTS || !v.cuts.every((c) => Number.isInteger(c))) return null;
  if (typeof v.copyWaypoints !== 'boolean') return null;
  return {
    by,
    zone,
    gapMs: v.gapMs,
    parts: v.parts as number,
    cuts: v.cuts as number[],
    copyWaypoints: v.copyWaypoints,
  };
}

export type KeepRequest = { settings: SplitSettings; keep: number };

/** Checks a Keep only this part request: the settings and the index (from 0) of the part to keep. */
export function toKeepRequest(v: unknown): KeepRequest | null {
  if (!isRecord(v)) return null;
  const settings = toSplitSettings(v.settings);
  if (!settings || !Number.isInteger(v.keep) || (v.keep as number) < 0) return null;
  return { settings, keep: v.keep as number };
}

/** The document that keeps one part of a split; null when the settings make no split or the part isn't there. */
export function applyKeep(doc: GpxDoc, request: KeepRequest): GpxDoc | null {
  const points = trackPointsOf(doc);
  const plan = planSplit(points, request.settings);
  if (!plan.ok || request.keep >= plan.ranges.length) return null;
  const labels = partLabels(points, plan.ranges, request.settings);
  const names = labels.map((label) => partName(doc.title, label));
  const [part] = splitDocument(doc, plan.ranges, {
    names,
    copyWaypoints: request.settings.copyWaypoints,
    points,
    select: request.keep,
  });
  return part ?? null;
}
