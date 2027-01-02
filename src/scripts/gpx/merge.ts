// Merge mode, the logic: ordering files by time, spotting overlaps, joining documents three ways, keeping every
// namespace and extension, dropping duplicate waypoints and checking the limits. Pure; runs in the worker and tests.
import { fill } from '../../i18n/copy';
import { ui } from '../../i18n/ui/gpx';
import type { DocPoint, DocRoute, DocSegment, DocTrack, GpxDoc } from './document';
import { plural } from './format';
import { haversineMeters } from './geo';
import type { Fix } from './parse';
import { simplifyIndices } from './simplify';
import { escapeText } from './xml';

export type JoinMode = 'one-track' | 'one-line' | 'separate';
export const JOIN_MODES: readonly JoinMode[] = ['one-track', 'one-line', 'separate'];

/** The id the worker gives the file that is open; the other files in a merge have ids the page chooses. */
export const OPEN_ID = 'open';

export type MergeRequest = { order: string[]; mode: JoinMode; name: string };

/** What Apply sends for Merge, checked: the ids in list order, how to join, and the name. */
export function toMergeRequest(value: unknown): MergeRequest | null {
  if (typeof value !== 'object' || value === null) return null;
  const { order, mode, name } = value as Record<string, unknown>;
  if (!Array.isArray(order) || !order.every((id): id is string => typeof id === 'string')) return null;
  const join = JOIN_MODES.find((m) => m === mode);
  if (!join || typeof name !== 'string') return null;
  return { order, mode: join, name };
}

export const MAX_FILES = 50;
export const MAX_TOTAL_BYTES = 200 * 1024 * 1024;
const DUPLICATE_WAYPOINT_METERS = 10;
const DRAW_BUDGET = 2000;

export type LonLat = [number, number];

/** What the Merge list needs to know about one file: numbers for its row and a light copy of its lines. */
export type SourceSummary = {
  title: string;
  /** Milliseconds of the first and last track point; null without times. */
  start: number | null;
  end: number | null;
  /** Metres within segments (the hop between segments is not counted); routes only when there is no track. */
  distance: number;
  points: number;
  /** [lat, lon] of the first and last track point; null without a track. */
  first: [number, number] | null;
  last: [number, number] | null;
  waypoints: { name: string; lat: number; lon: number }[];
  /** Simplified lines as [lon, lat], for the overlay. */
  lines: { coords: LonLat[]; route: boolean }[];
};

const pathLength = (points: readonly DocPoint[]): number => {
  let d = 0;
  for (let i = 1; i < points.length; i++) d += haversineMeters(points[i - 1], points[i]);
  return d;
};

const trackSegments = (doc: GpxDoc): DocSegment[] =>
  doc.tracks.flatMap((t) => t.segments).filter((s) => s.points.length > 0);

/** The distance the merge arithmetic uses: the sum of each segment's own length (routes only without a track). */
export function docDistance(doc: GpxDoc): number {
  const tracks = trackSegments(doc);
  const lists = tracks.length > 0 ? tracks.map((s) => s.points) : doc.routes.map((r) => r.points);
  return lists.reduce((n, points) => n + pathLength(points), 0);
}

export function describeDoc(doc: GpxDoc): SourceSummary {
  const tracks = trackSegments(doc);
  const routes = doc.routes.filter((r) => r.points.length > 0);
  const counted = tracks.length > 0 ? tracks.map((s) => s.points) : routes.map((r) => r.points);
  const firstPoint = tracks[0]?.points[0];
  const lastPoint = tracks.at(-1)?.points.at(-1);
  const drawn = [
    ...tracks.map((s) => ({ points: s.points, route: false })),
    ...routes.map((r) => ({ points: r.points, route: true })),
  ];
  const fixes: Fix[][] = drawn.map((l) => l.points.map((p) => ({ lat: p.lat, lon: p.lon, ele: null, time: null })));
  const kept = simplifyIndices(fixes, DRAW_BUDGET);
  return {
    title: doc.title,
    start: firstPoint?.time ?? null,
    end: lastPoint?.time ?? null,
    distance: docDistance(doc),
    points: counted.reduce((n, p) => n + p.length, 0),
    first: firstPoint ? [firstPoint.lat, firstPoint.lon] : null,
    last: lastPoint ? [lastPoint.lat, lastPoint.lon] : null,
    waypoints: doc.waypoints.map((w) => ({ name: w.name ?? '', lat: w.lat, lon: w.lon })),
    lines: drawn.map((l, i) => ({
      route: l.route,
      coords: kept[i].map((k): LonLat => [l.points[k].lon, l.points[k].lat]),
    })),
  };
}

// ---- Order ------------------------------------------------------------------------------------------------------

type Timed = { start: number | null };

/** Oldest first; files without times after the timed ones, in the order given. Does not change the input. */
export function sortByStart<T extends Timed>(rows: readonly T[]): T[] {
  return rows.toSorted((a, b) => {
    if (a.start === null && b.start === null) return 0;
    if (a.start === null) return 1;
    if (b.start === null) return -1;
    return a.start - b.start;
  });
}

/**
 * Puts a new row right before the first timed row that starts later, without touching rows the visitor moved. With no
 * later row it follows the last timed row; an untimed row goes last.
 */
export function insertByStart<T extends Timed>(rows: readonly T[], row: T): T[] {
  if (row.start === null) return [...rows, row];
  const start = row.start;
  const later = rows.findIndex((r) => r.start !== null && r.start > start);
  const at = later >= 0 ? later : rows.findLastIndex((r) => r.start !== null) + 1;
  return rows.toSpliced(at, 0, row);
}

type Span = { start: number | null; end: number | null };

/** True when both files have times and their recordings share some time. Touching ends do not overlap. */
export function overlaps(a: Span, b: Span): boolean {
  if (a.start === null || a.end === null || b.start === null || b.end === null) return false;
  return a.start < b.end && b.start < a.end;
}

/** For each row that overlaps another, the name of the first other row it overlaps. */
export function overlapNotes(rows: readonly (Span & { id: string; name: string })[]): Map<string, string> {
  const notes = new Map<string, string>();
  for (const row of rows) {
    const other = rows.find((r) => r.id !== row.id && overlaps(row, r));
    if (other) notes.set(row.id, other.name);
  }
  return notes;
}

/** The index of the file to open first: the earliest timed one, else the first given; -1 for none. */
export function chooseInitialFile(files: readonly Timed[]): number {
  if (files.length === 0) return -1;
  let best = -1;
  files.forEach((f, i) => {
    if (f.start !== null && (best < 0 || f.start < (files[best].start ?? Infinity))) best = i;
  });
  return best < 0 ? 0 : best;
}

// ---- Limits, names, duplicates -----------------------------------------------------------------------------------

export type LimitCheck = { accepted: number; skipped: number; reason: 'count' | 'bytes' | null };

/** How many of the incoming files fit, in order, within 50 files and 200 MB in total; the open file counts. */
export function checkLimits(current: { count: number; bytes: number }, incoming: readonly number[]): LimitCheck {
  let count = current.count;
  let bytes = current.bytes;
  let accepted = 0;
  for (const size of incoming) {
    if (count + 1 > MAX_FILES) return { accepted, skipped: incoming.length - accepted, reason: 'count' };
    if (bytes + size > MAX_TOTAL_BYTES) return { accepted, skipped: incoming.length - accepted, reason: 'bytes' };
    count++;
    bytes += size;
    accepted++;
  }
  return { accepted, skipped: 0, reason: null };
}

/** The name a merged file starts with: the shared title, else "<first> and <n - 1> more". */
export function defaultName(titles: readonly string[]): string {
  if (titles.length === 0) return '';
  if (titles.every((t) => t === titles[0])) return titles[0];
  return fill(plural(ui.merge.defaultName, titles.length - 1), { first: titles[0] });
}

type FileId = { name: string; size: number; first: readonly [number, number] | null };

/** The same file added twice: same name, size and first point. */
export function isDuplicate(a: FileId, b: FileId): boolean {
  if (a.name !== b.name || a.size !== b.size) return false;
  if (a.first === null || b.first === null) return a.first === b.first;
  return a.first[0] === b.first[0] && a.first[1] === b.first[1];
}

export const mergeLabel = (files: number): string => plural(ui.merge.label, files);

type Named = { name: string | null; lat: number; lon: number };
const nameKey = (name: string | null) => (name ?? '').trim().toLowerCase();

/** Drops a waypoint with the same name (any case, trimmed) as an earlier one within `meters` of it. */
export function dedupeWaypoints<T extends Named>(
  waypoints: readonly T[],
  meters = DUPLICATE_WAYPOINT_METERS,
): { kept: T[]; dropped: number } {
  const kept: T[] = [];
  for (const w of waypoints) {
    const key = nameKey(w.name);
    if (!kept.some((k) => nameKey(k.name) === key && haversineMeters(k, w) <= meters)) kept.push(w);
  }
  return { kept, dropped: waypoints.length - kept.length };
}

// ---- Namespaces --------------------------------------------------------------------------------------------------

const escapeRegex = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Renames several prefixes in one pass, so a rename never feeds the next one. */
function renamePrefixes(extra: string, renames: ReadonlyMap<string, string>): string {
  if (renames.size === 0 || extra === '') return extra;
  const names = [...renames.keys()].map(escapeRegex).join('|');
  const pattern = new RegExp(
    `(<\\/?)(${names}):|(\\sxmlns:)(${names})(?=\\s*=)|(\\s)(${names}):(?=[\\w.-]+\\s*=)`,
    'g',
  );
  return extra.replace(
    pattern,
    (
      _match: string,
      open: string | undefined,
      element: string | undefined,
      declaration: string | undefined,
      declared: string | undefined,
      space: string | undefined,
      attribute: string | undefined,
    ) => {
      if (element !== undefined) return `${open ?? ''}${renames.get(element) ?? element}:`;
      if (declared !== undefined) return `${declaration ?? ''}${renames.get(declared) ?? declared}`;
      return `${space ?? ''}${renames.get(attribute ?? '') ?? attribute ?? ''}:`;
    },
  );
}

/** Rewrites `<from:`, `</from:`, ` from:attr=` and ` xmlns:from=` in element source text. */
export function renamePrefix(extra: string, from: string, to: string): string {
  return renamePrefixes(extra, new Map([[from, to]]));
}

/** `schemaLocation` values are namespace/location pairs; keep each pair once, in order. */
function unionLocations(a: string, b: string): string {
  const pairs = (value: string) => {
    const words = value.split(/\s+/).filter(Boolean);
    const out: string[] = [];
    for (let i = 0; i < words.length; i += 2) out.push(words.slice(i, i + 2).join(' '));
    return out;
  };
  return [...new Set([...pairs(a), ...pairs(b)])].join(' ');
}

/**
 * The root declarations of all files together. A prefix two files bind to different namespaces is kept for the first
 * and renamed `<prefix>2` (or the next free number) for the later file; `renames[i]` lists file i's renames. The
 * default namespace is left out: the writer always declares GPX 1.1.
 */
export function mergeNamespaces(docs: readonly GpxDoc[]): {
  attributes: [string, string][];
  renames: Map<string, string>[];
} {
  const attributes: [string, string][] = [];
  const declared = new Map<string, string>();
  const renames = docs.map(() => new Map<string, string>());
  docs.forEach((doc, i) => {
    for (const [name, uri] of doc.rootAttributes) {
      if (!name.startsWith('xmlns:')) continue;
      const prefix = name.slice('xmlns:'.length);
      const existing = declared.get(prefix);
      if (existing === undefined) {
        declared.set(prefix, uri);
        attributes.push([name, uri]);
      } else if (existing !== uri) {
        let n = 2;
        while (declared.has(`${prefix}${n}`)) n++;
        const to = `${prefix}${n}`;
        renames[i].set(prefix, to);
        declared.set(to, uri);
        attributes.push([`xmlns:${to}`, uri]);
      }
    }
    for (const [name, value] of doc.rootAttributes) {
      if (name === 'xmlns' || name.startsWith('xmlns:')) continue;
      const colon = name.indexOf(':');
      const prefix = colon < 0 ? '' : name.slice(0, colon);
      const to = renames[i].get(prefix);
      const renamed = to === undefined ? name : `${to}${name.slice(colon)}`;
      const at = attributes.findIndex(([k]) => k === renamed);
      if (at < 0) attributes.push([renamed, value]);
      else if (renamed.endsWith('schemaLocation')) attributes[at] = [renamed, unionLocations(attributes[at][1], value)];
    }
  });
  return { attributes, renames };
}

// ---- Merging -----------------------------------------------------------------------------------------------------

function renamedDoc(doc: GpxDoc, renames: ReadonlyMap<string, string>): GpxDoc {
  if (renames.size === 0) return doc;
  const r = (s: string) => renamePrefixes(s, renames);
  const point = (p: DocPoint): DocPoint => (p.extra ? { ...p, extra: r(p.extra) } : p);
  return {
    ...doc,
    waypoints: doc.waypoints.map(point),
    routes: doc.routes.map((x): DocRoute => ({ ...x, extra: r(x.extra), points: x.points.map(point) })),
    tracks: doc.tracks.map((t): DocTrack => ({
      ...t,
      extra: r(t.extra),
      segments: t.segments.map((s): DocSegment => ({ extra: r(s.extra), points: s.points.map(point) })),
    })),
    extra: r(doc.extra),
  };
}

const namedTrack = (name: string, segments: DocSegment[]): DocTrack => ({
  name: name === '' ? null : name,
  desc: null,
  type: null,
  segments,
  extra: '',
});

/** Joins the documents in the order given. Never changes them; point objects are shared. */
export function mergeDocuments(docs: readonly GpxDoc[], options: { mode: JoinMode; name: string }): GpxDoc {
  const namespaces = mergeNamespaces(docs);
  const parts = docs.map((d, i) => renamedDoc(d, namespaces.renames[i]));
  const segments = parts.flatMap((d) => d.tracks.flatMap((t) => t.segments));
  const tracks: DocTrack[] = [];
  if (options.mode === 'separate') tracks.push(...parts.flatMap((d) => d.tracks));
  else if (options.mode === 'one-track') {
    if (segments.length > 0) tracks.push(namedTrack(options.name, segments));
  } else {
    const points: DocPoint[] = [];
    for (const s of segments) for (const p of s.points) points.push(p);
    if (points.length > 0) tracks.push(namedTrack(options.name, [{ points, extra: '' }]));
  }

  let earliest: number | null = null;
  const see = (p: DocPoint) => {
    if (p.time !== null && (earliest === null || p.time < earliest)) earliest = p.time;
  };
  for (const d of parts) {
    d.waypoints.forEach(see);
    for (const r of d.routes) r.points.forEach(see);
    for (const t of d.tracks) for (const s of t.segments) s.points.forEach(see);
  }
  const hasBounds = docs.some((d) => d.metadata.hasBounds);
  const time: number | null = earliest;
  const raw = [
    '<metadata>',
    options.name === '' ? '' : `<name>${escapeText(options.name)}</name>`,
    time === null ? '' : `<time>${new Date(time).toISOString()}</time>`,
    // The writer replaces this with the bounds of every point.
    hasBounds ? '<bounds minlat="0" minlon="0" maxlat="0" maxlon="0"/>' : '',
    '</metadata>',
  ].join('');

  return {
    version: '1.1',
    rootAttributes: namespaces.attributes,
    metadata: { raw, time, name: options.name === '' ? null : options.name, hasBounds },
    waypoints: dedupeWaypoints(parts.flatMap((d) => d.waypoints)).kept,
    routes: parts.flatMap((d) => d.routes),
    tracks,
    extra: parts.map((d) => d.extra).join(''),
    title: options.name,
  };
}

// ---- The list's summary ------------------------------------------------------------------------------------------

export type MergeSummary = {
  files: number;
  distance: number;
  points: number;
  start: number | null;
  end: number | null;
  duplicateWaypoints: number;
};

/** The line under the list: what the merged file will hold. Rows that failed to read are left out. */
export function mergeSummary(rows: readonly (SourceSummary & { ok: boolean })[], mode: JoinMode): MergeSummary {
  const ok = rows.filter((r) => r.ok);
  let distance = 0;
  let previous: [number, number] | null = null;
  for (const r of ok) {
    distance += r.distance;
    if (mode === 'one-line' && r.first && previous) {
      distance += haversineMeters({ lat: previous[0], lon: previous[1] }, { lat: r.first[0], lon: r.first[1] });
    }
    if (r.last) previous = r.last;
  }
  const starts = ok.flatMap((r) => (r.start === null ? [] : [r.start]));
  const ends = ok.flatMap((r) => (r.end === null ? [] : [r.end]));
  return {
    files: ok.length,
    distance,
    points: ok.reduce((n, r) => n + r.points, 0),
    start: starts.length > 0 ? Math.min(...starts) : null,
    end: ends.length > 0 ? Math.max(...ends) : null,
    duplicateWaypoints: dedupeWaypoints(ok.flatMap((r) => r.waypoints)).dropped,
  };
}
