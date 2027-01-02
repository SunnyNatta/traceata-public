// Clean: which track points to drop (GPS spikes, stop clusters, duplicates), then how far to reduce what is left, and
// the numbers the preview shows. Pure, so the rules are tested; the mode's UI is src/scripts/workspace/modes/clean.ts.
// A mask is 1 for every point that stays, as everywhere else in the workspace (`applyMask`).
import { fill } from '../../i18n/copy';
import { intlTag } from '../../i18n/ui';
import { ui } from '../../i18n/ui/gpx';
import {
  clockTime,
  distanceMeasure,
  heightMeasure,
  joinMeasure,
  number,
  plural,
  speedMeasure,
  type Units,
} from './format';
import { haversineMeters } from './geo';
import type { Fix } from './parse';
import type { TrackPoints } from './points';
import { simplifyWithTolerance } from './simplify';
import { SPEED_SCALES, type SpeedScale } from './speedBands';
import { tripStats } from './stats';

/** The points a rule needs: flat arrays in file order and where each segment starts. Time is NaN where missing. */
export type CleanPoints = Pick<TrackPoints, 'count' | 'lon' | 'lat' | 'time' | 'segmentStarts'>;
type Pt = { lat: number; lon: number; time: number };

/** The speed above which a hop is a jump, per activity (the Activity select; the default comes from `guessScale`). */
export const ACTIVITY_LIMIT_KMH: Readonly<Record<SpeedScale, number>> = {
  foot: 30,
  cycling: 120,
  driving: 300,
  'water-snow-air': 1000,
};
export const STOP_RADII = [5, 10, 25] as const;
export const POINT_BUDGETS = [500, 1000, 2000, 5000, 10_000] as const;
export const DEFAULT_STOP_RADIUS = 10;

const NEAR_METERS = 50;
const OUT_AND_BACK_RATIO = 4;
const EDGE_METERS = 500;
const SPIKE_PASSES = 3;
const STOP_MIN_SECONDS = 60;
const STOP_MIN_POINTS = 5;
/** A before/after figure is shown as changed when it moves by more than this share. */
const CHANGE_SHARE = 0.01;

export type CleanSettings = {
  spikes: boolean;
  activity: SpeedScale;
  stops: boolean;
  stopRadius: (typeof STOP_RADII)[number];
  duplicates: boolean;
  /** The most points to leave, or null to leave them all. */
  budget: (typeof POINT_BUDGETS)[number] | null;
};

const at = (p: CleanPoints, i: number): Pt => ({ lat: p.lat[i], lon: p.lon[i], time: p.time[i] });
/** The distance between points `i` and `j`, without building point objects (the rules visit every point). */
const between = (p: CleanPoints, i: number, j: number) =>
  haversineMeters({ lat: p.lat[i], lon: p.lon[i] }, { lat: p.lat[j], lon: p.lon[j] });
const gap = (a: Pt, b: Pt) => haversineMeters(a, b);

/** Segment ranges [start, end) of the points. */
function segments(p: CleanPoints): [number, number][] {
  return p.segmentStarts.map((start, k) => [start, p.segmentStarts[k + 1] ?? p.count]);
}

/**
 * The speed rule: both the way in from the previous point and the way out to the next need a speed above the limit,
 * while going straight from previous to next does not. It needs a time on all three points, increasing.
 */
export function isSpeedSpike(prev: Pt, point: Pt, next: Pt, limitMps: number): boolean {
  const inSeconds = (point.time - prev.time) / 1000;
  const outSeconds = (next.time - point.time) / 1000;
  const directSeconds = (next.time - prev.time) / 1000;
  if (!(inSeconds > 0 && outSeconds > 0 && directSeconds > 0)) return false;
  return (
    gap(prev, point) / inSeconds > limitMps &&
    gap(point, next) / outSeconds > limitMps &&
    !(gap(prev, next) / directSeconds > limitMps)
  );
}

/** The out-and-back rule (no times needed): far from both neighbours, and much farther than they are from each other. */
export function isOutAndBack(prev: Pt, point: Pt, next: Pt): boolean {
  const before = gap(prev, point);
  const after = gap(point, next);
  const between = gap(prev, next);
  return (
    before > NEAR_METERS &&
    after > NEAR_METERS &&
    before > OUT_AND_BACK_RATIO * between &&
    after > OUT_AND_BACK_RATIO * between
  );
}

/** The edge rule, for a segment's first or last point: far from its one neighbour, which sits with the next point. */
export function isEdgeSpike(edge: Pt, neighbour: Pt, afterNeighbour: Pt): boolean {
  return gap(edge, neighbour) > EDGE_METERS && gap(neighbour, afterNeighbour) <= NEAR_METERS;
}

/**
 * 1 for every GPS spike. Each segment is searched left to right, then again with the spikes gone, up to `passes`
 * times, so a spike that hid behind another is found once the other is out.
 */
export function findSpikes(points: CleanPoints, options: { limitMps: number; passes?: number }): Uint8Array {
  const spike = new Uint8Array(points.count);
  const passes = options.passes ?? SPIKE_PASSES;
  for (let pass = 0; pass < passes; pass++) {
    let found = 0;
    for (const [start, end] of segments(points)) {
      const live: number[] = [];
      for (let i = start; i < end; i++) if (spike[i] === 0) live.push(i);
      if (live.length < 3) continue;
      if (isEdgeSpike(at(points, live[0]), at(points, live[1]), at(points, live[2]))) {
        spike[live[0]] = 1;
        live.shift();
        found++;
      }
      const n = live.length;
      if (n >= 3 && isEdgeSpike(at(points, live[n - 1]), at(points, live[n - 2]), at(points, live[n - 3]))) {
        spike[live[n - 1]] = 1;
        live.pop();
        found++;
      }
      const limit = options.limitMps;
      let previous = live[0];
      for (let k = 1; k < live.length - 1; k++) {
        const i = live[k];
        // Most points are close to the one before, and slow; only a point that could be a spike goes on to the rules.
        const near = between(points, previous, i);
        const seconds = (points.time[i] - points.time[previous]) / 1000;
        if (near <= NEAR_METERS && !(near / seconds > limit)) {
          previous = i;
          continue;
        }
        const a = at(points, previous);
        const b = at(points, i);
        const c = at(points, live[k + 1]);
        if (isSpeedSpike(a, b, c, limit) || isOutAndBack(a, b, c)) {
          spike[i] = 1;
          found++;
        } else previous = i;
      }
    }
    if (found === 0) break;
  }
  return spike;
}

/**
 * Where a spike was, as the distance from it to the track that is left: to the line between its nearest points that
 * are not spikes, or to the one neighbour at the end of a segment.
 */
export function offTrackMeters(points: CleanPoints, spike: Uint8Array, index: number): number {
  const range = segments(points).find(([start, end]) => index >= start && index < end);
  if (!range) return 0;
  let before = index - 1;
  while (before >= range[0] && spike[before] === 1) before--;
  let after = index + 1;
  while (after < range[1] && spike[after] === 1) after++;
  const hasBefore = before >= range[0];
  const hasAfter = after < range[1];
  if (!hasBefore && !hasAfter) return 0;
  const here = at(points, index);
  if (!hasBefore || !hasAfter) return gap(here, at(points, hasBefore ? before : after));
  // On a flat map around the spike, in metres.
  const k = Math.cos((here.lat * Math.PI) / 180) * 111_320;
  const flat = (i: number) => ({ x: (points.lon[i] - here.lon) * k, y: (points.lat[i] - here.lat) * 111_320 });
  const a = flat(before);
  const b = flat(after);
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len2 = dx * dx + dy * dy;
  const t = len2 === 0 ? 0 : Math.max(0, Math.min(1, (-a.x * dx - a.y * dy) / len2));
  return Math.hypot(a.x + t * dx, a.y + t * dy);
}

export type Stop = { first: number; last: number };

/**
 * Runs of consecutive points all within `radius` of the run's first point that last at least `minSeconds` (with
 * times) or have at least `minPoints` points (without). Runs stay inside one segment.
 */
export function findStops(
  points: CleanPoints,
  options: { radius: number; minSeconds?: number; minPoints?: number },
): Stop[] {
  const minSeconds = options.minSeconds ?? STOP_MIN_SECONDS;
  const minPoints = options.minPoints ?? STOP_MIN_POINTS;
  const stops: Stop[] = [];
  for (const [start, end] of segments(points)) {
    let i = start;
    while (i < end) {
      let j = i + 1;
      while (j < end && between(points, i, j) <= options.radius) j++;
      const last = j - 1;
      const seconds = (points.time[last] - points.time[i]) / 1000;
      const timed = Number.isFinite(seconds);
      if (last > i && (timed ? seconds >= minSeconds : last - i + 1 >= minPoints)) {
        stops.push({ first: i, last });
        i = j;
      } else i++;
    }
  }
  return stops;
}

/** 1 for every point at the same place, and time when there is one, as the point before it in the same segment. */
export function findDuplicates(points: CleanPoints): Uint8Array {
  const duplicate = new Uint8Array(points.count);
  for (const [start, end] of segments(points)) {
    for (let i = start + 1; i < end; i++) {
      if (points.lat[i] !== points.lat[i - 1] || points.lon[i] !== points.lon[i - 1]) continue;
      const a = points.time[i - 1];
      const b = points.time[i];
      if (Number.isNaN(a) ? Number.isNaN(b) : a === b) duplicate[i] = 1;
    }
  }
  return duplicate;
}

/** The points still in the mask, with where each came from; segments with no point left are dropped. */
function subset(points: CleanPoints, mask: Uint8Array): { points: CleanPoints; source: Int32Array } {
  const source: number[] = [];
  const segmentStarts: number[] = [];
  for (const [start, end] of segments(points)) {
    const first = source.length;
    for (let i = start; i < end; i++) if (mask[i] === 1) source.push(i);
    if (source.length > first) segmentStarts.push(first);
  }
  const count = source.length;
  const lon = new Float64Array(count);
  const lat = new Float64Array(count);
  const time = new Float64Array(count);
  source.forEach((from, i) => {
    lon[i] = points.lon[from];
    lat[i] = points.lat[from];
    time[i] = points.time[from];
  });
  return { points: { count, lon, lat, time, segmentStarts }, source: Int32Array.from(source) };
}

/** What a reduction did: the mask, and the tolerance in metres it needed (null when the track already fit). */
export function reduceMask(
  points: CleanPoints,
  mask: Uint8Array,
  budget: number,
): { mask: Uint8Array; epsilon: number | null } {
  const sub = subset(points, mask);
  if (sub.points.count <= budget) return { mask, epsilon: null };
  const lines: Fix[][] = segments(sub.points).map(([start, end]) => {
    const line: Fix[] = [];
    for (let i = start; i < end; i++)
      line.push({ lat: sub.points.lat[i], lon: sub.points.lon[i], ele: null, time: null });
    return line;
  });
  const { indices, epsilon } = simplifyWithTolerance(lines, budget);
  const next = new Uint8Array(points.count);
  segments(sub.points).forEach(([start], k) => {
    for (const offset of indices[k]) next[sub.source[start + offset]] = 1;
  });
  return { mask: next, epsilon };
}

export type CleanCounts = {
  spikes: number;
  /** Stop clusters merged, and the points they removed. */
  stops: number;
  stopPoints: number;
  duplicates: number;
  /** The points before and after the reduction; equal when it did nothing, both 0 when it is off. */
  reduceFrom: number;
  reduceTo: number;
  /** Every point removed, by any rule. */
  removed: number;
};

export type CleanOutcome = {
  mask: Uint8Array;
  spikes: { index: number; offMeters: number }[];
  stops: { first: number; last: number; removed: number }[];
  /** The tolerance in metres the reduction used, or null when it did not run or the track already fit. */
  tolerance: number | null;
  counts: CleanCounts;
};

/** Applies the rules in order: spikes, stop clusters, duplicates, then the reduction. Never changes `points`. */
export function cleanMask(points: CleanPoints, settings: CleanSettings): CleanOutcome {
  let mask: Uint8Array = new Uint8Array(points.count).fill(1);
  const outcome: CleanOutcome = {
    mask,
    spikes: [],
    stops: [],
    tolerance: null,
    counts: { spikes: 0, stops: 0, stopPoints: 0, duplicates: 0, reduceFrom: 0, reduceTo: 0, removed: 0 },
  };
  const counts = outcome.counts;

  if (settings.spikes) {
    const spike = findSpikes(points, { limitMps: ACTIVITY_LIMIT_KMH[settings.activity] / 3.6 });
    for (let i = 0; i < points.count; i++) {
      if (spike[i] !== 1) continue;
      mask[i] = 0;
      outcome.spikes.push({ index: i, offMeters: offTrackMeters(points, spike, i) });
    }
    counts.spikes = outcome.spikes.length;
  }

  if (settings.stops) {
    const sub = subset(points, mask);
    for (const stop of findStops(sub.points, { radius: settings.stopRadius })) {
      const first = sub.source[stop.first];
      const last = sub.source[stop.last];
      const removed = stop.last - stop.first - 1;
      for (let i = stop.first + 1; i < stop.last; i++) mask[sub.source[i]] = 0;
      if (removed > 0) {
        outcome.stops.push({ first, last, removed });
        counts.stopPoints += removed;
      }
    }
    counts.stops = outcome.stops.length;
  }

  if (settings.duplicates) {
    const sub = subset(points, mask);
    const duplicate = findDuplicates(sub.points);
    for (let i = 0; i < sub.points.count; i++) {
      if (duplicate[i] !== 1) continue;
      mask[sub.source[i]] = 0;
      counts.duplicates++;
    }
  }

  if (settings.budget !== null) {
    const from = mask.reduce((n, v) => n + v, 0);
    const reduced = reduceMask(points, mask, settings.budget);
    counts.reduceFrom = from;
    counts.reduceTo = from;
    if (reduced.epsilon !== null) {
      mask = reduced.mask;
      outcome.tolerance = reduced.epsilon;
      counts.reduceTo = mask.reduce((n, v) => n + v, 0);
    }
  }

  outcome.mask = mask;
  counts.removed = points.count - mask.reduce((n, v) => n + v, 0);
  return outcome;
}

export type Figure = { before: number | null; after: number | null };
export type BeforeAfter = {
  points: { before: number; after: number };
  distance: Figure;
  maxSpeed: Figure;
  climb: Figure;
};
/** The four numbers of the table for one version of the track. */
export type Figures = { points: number; distance: number; maxSpeed: number | null; climb: number | null };

/** Points, distance, max speed (with times) and climb (with elevation) as the viewer works them out. */
export function figuresOf(fixes: Fix[]): Figures {
  const stats = tripStats(fixes);
  return {
    points: fixes.length,
    distance: stats.distanceMeters,
    maxSpeed: stats.hasTime ? stats.maxSpeedMetersPerSecond : null,
    climb: stats.hasElevation ? stats.elevationGainMeters : null,
  };
}

/** The Before / After table from the figures of both versions. */
export function compareFigures(before: Figures, after: Figures): BeforeAfter {
  return {
    points: { before: before.points, after: after.points },
    distance: { before: before.distance, after: after.distance },
    maxSpeed: { before: before.maxSpeed, after: after.maxSpeed },
    climb: { before: before.climb, after: after.climb },
  };
}

/** The Before / After table for two versions of the same track. */
export function beforeAfter(before: Fix[], after: Fix[]): BeforeAfter {
  return compareFigures(figuresOf(before), figuresOf(after));
}

/** True when a figure moved by more than 1 percent of what it was. */
export function differs(before: number | null, after: number | null): boolean {
  if (before === null || after === null) return false;
  if (before === 0) return after !== 0;
  return Math.abs(after - before) / Math.abs(before) > CHANGE_SHARE;
}

/**
 * The step's label for the toast and Undo: "Removed 6 spikes, 412 duplicates", "Merged 2 stops, reduced to 2,000
 * points". Removals are named together, then merged stops, then the reduction.
 */
export function cleanLabel(counts: CleanCounts): string {
  const words = ui.clean;
  const removed = [
    counts.spikes > 0 ? plural(words.spikes, counts.spikes) : '',
    counts.duplicates > 0 ? plural(words.duplicates, counts.duplicates) : '',
  ].filter(Boolean);
  const phrases = [
    removed.length > 0 ? fill(words.removed, { list: removed.join(words.separator) }) : '',
    counts.stops > 0 ? fill(words.merged, { stops: plural(words.stops, counts.stops) }) : '',
    counts.reduceTo < counts.reduceFrom ? fill(words.reducedTo, { points: plural(words.points, counts.reduceTo) }) : '',
  ].filter(Boolean);
  if (phrases.length === 0) return words.cleaned;
  const text = phrases.join(words.separator);
  return text.charAt(0).toLocaleUpperCase(intlTag()) + text.slice(1);
}

/** The hint under the point limit: the tolerance as a plain sentence. */
export function toleranceText(epsilon: number, units: Units): string {
  const size =
    epsilon <= 1
      ? fill(ui.clean.underSize, { size: joinMeasure(heightMeasure(1, units)) })
      : joinMeasure(heightMeasure(epsilon, units));
  return fill(ui.clean.tolerance, { size });
}

/** A spike as a map button: its name, and the popup that opens when it is pressed. */
export function spikeDescriptions(
  spikes: { index: number; offMeters: number }[],
  points: Pick<TrackPoints, 'time' | 'cumulative'>,
  units: Units,
  offsetMinutes: number | null,
): { index: number; name: string; popup: string }[] {
  return spikes.map(({ index, offMeters }) => {
    const ms = points.time[index];
    const where = Number.isNaN(ms)
      ? joinMeasure(distanceMeasure(points.cumulative[index], units))
      : clockTime(ms, offsetMinutes);
    const off = joinMeasure(distanceMeasure(offMeters, units));
    return {
      index,
      name: fill(ui.clean.spikeName, { where }),
      popup: fill(Number.isNaN(ms) ? ui.clean.spikePopup : ui.clean.spikePopupAt, { off, where }),
    };
  });
}

const isActivity = (v: unknown): v is SpeedScale => SPEED_SCALES.some((s) => s === v);

/** Settings sent to the worker, checked: null when they are not Clean settings. */
export function toCleanSettings(value: unknown): CleanSettings | null {
  if (typeof value !== 'object' || value === null) return null;
  const { spikes, activity, stops, stopRadius, duplicates, budget } = value as Record<string, unknown>;
  const radius = STOP_RADII.find((r) => r === stopRadius);
  const limit = budget === null ? null : (POINT_BUDGETS.find((b) => b === budget) ?? undefined);
  if (
    typeof spikes !== 'boolean' ||
    typeof stops !== 'boolean' ||
    typeof duplicates !== 'boolean' ||
    !isActivity(activity) ||
    radius === undefined ||
    limit === undefined
  )
    return null;
  return { spikes, activity, stops, stopRadius: radius, duplicates, budget: limit };
}

/** The kept points of each segment as coordinates, so the cleaned track is drawn without a gap where points were removed. */
export function cleanedRuns(points: CleanPoints, mask: Uint8Array): [number, number][][] {
  return segments(points)
    .map(([start, end]) => {
      const run: [number, number][] = [];
      for (let i = start; i < end; i++) if (mask[i] === 1) run.push([points.lon[i], points.lat[i]]);
      return run;
    })
    .filter((run) => run.length > 0);
}

/** The count shown under each rule: "6 spikes", "1,198 points in 1 stop", "412 duplicates", "5,000 → 2,000 points". */
export function ruleCounts(counts: CleanCounts): { spikes: string; stops: string; duplicates: string; reduce: string } {
  const words = ui.clean;
  return {
    spikes: plural(words.spikes, counts.spikes),
    stops: fill(words.stopsRule, {
      points: plural(words.points, counts.stopPoints),
      stops: plural(words.stops, counts.stops),
    }),
    duplicates: plural(words.duplicates, counts.duplicates),
    reduce: fill(plural(words.reduceRule, counts.reduceTo), { from: number(counts.reduceFrom, 0) }),
  };
}

export type FigureKind = 'points' | 'distance' | 'maxSpeed' | 'climb';
const NONE = '\u2014';

function figure(kind: FigureKind, value: number, units: Units): string {
  switch (kind) {
    case 'points':
      return number(value, 0);
    case 'distance':
      return joinMeasure(distanceMeasure(value, units));
    case 'maxSpeed':
      return joinMeasure(speedMeasure(value, units));
    case 'climb':
      return joinMeasure(heightMeasure(value, units));
    default: {
      const never: never = kind;
      return never;
    }
  }
}

/** One cell of the Before / After table; a dash for a figure the file cannot give (no times, no elevation). */
export function figureText(kind: FigureKind, value: number | null, units: Units): string {
  return value === null ? NONE : figure(kind, value, units);
}

/** The change, with a real minus sign: "\u221212.4 km", "+3 m". Empty when either figure is missing. */
export function differenceText(kind: FigureKind, before: number | null, after: number | null, units: Units): string {
  if (before === null || after === null) return '';
  const change = after - before;
  return `${change < 0 ? '\u2212' : '+'}${figure(kind, Math.abs(change), units)}`;
}
