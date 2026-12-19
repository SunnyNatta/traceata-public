// The workspace's document engine: opens a file, applies a tool, undoes, writes. It holds the history of
// documents and nothing else, so it runs in the worker and in tests alike.
import { cleanMask, compareFigures, figuresOf, toCleanSettings, type Figures } from '../gpx/clean';
import { parseGpxDocument, type GpxDoc } from '../gpx/document';
import { describeDoc, mergeDocuments, OPEN_ID, toMergeRequest, type SourceSummary } from '../gpx/merge';
import { MAX_BYTES, readGpx, type ViewerError } from '../gpx/read';
import type { Fix } from '../gpx/parse';
import { applyMask, trackPoints } from '../gpx/points';
import { applyKeep, splitToFiles, toKeepRequest, toSplitSettings, type SplitFile } from '../gpx/split';
import { applyTrim, toTrimRequest } from '../gpx/trim';
import { writeGpx } from '../gpx/write';
import { createHistory, type History } from './history';
import type { CleanPreview, Snapshot, Status, TrackSnapshot } from './protocol';
import type { WorkspaceToolId } from './tools';

export const CREATOR = 'Traceata GPX workspace (traceata.com)';

export type EngineResult<T> = { ok: true; value: T } | { ok: false; reason: ViewerError['reason'] | 'rejected' };

/** What each tool does to a document; null from a tool means its settings did not fit this file. */
const APPLY: Partial<Record<WorkspaceToolId, (doc: GpxDoc, settings: unknown) => GpxDoc | null>> = {
  trim: (doc, settings) => {
    const request = toTrimRequest(settings);
    return request ? applyTrim(doc, request, trackPoints(doc)) : null;
  },
  // The points the rules leave; waypoints and routes are untouched, and the points that stay keep their own text.
  clean: (doc, settings) => {
    const request = toCleanSettings(settings);
    if (!request) return null;
    const outcome = cleanMask(trackPoints(doc), request);
    return outcome.counts.removed > 0 ? applyMask(doc, outcome.mask, { splitOnGaps: false }) : null;
  },
  // Keep only this part: the one step Split applies. Downloads are not steps (`splitFiles`).
  split: (doc, settings) => {
    const request = toKeepRequest(settings);
    return request ? applyKeep(doc, request) : null;
  },
};

export type Engine = {
  open(name: string, text: string, byteLength: number): EngineResult<Snapshot>;
  apply(tool: WorkspaceToolId, settings: unknown, label: string): EngineResult<Snapshot>;
  undo(): EngineResult<{ snapshot: Snapshot; undone: string }>;
  /** What Merge's list shows for the open file. */
  openSummary(): EngineResult<SourceSummary>;
  /** Reads another file to merge with the open one; kept until Apply, Cancel, or another file opens. */
  addSource(id: string, name: string, text: string, byteLength: number): EngineResult<SourceSummary>;
  removeSource(id: string): void;
  clearSources(): void;
  /** Makes an added file the open one (several files dropped on an empty workspace). */
  promote(id: string): EngineResult<Snapshot>;
  /** The parts Split would make from the current version, as GPX files (or just part `only`). Changes nothing. */
  splitFiles(settings: unknown, only?: number): EngineResult<SplitFile[]>;
  /** What Clean's rules would remove from the current version, with the numbers before and after. Changes nothing. */
  cleanPreview(settings: unknown): EngineResult<CleanPreview>;
  /** The current version as GPX 1.1 text; marks it saved. */
  download(): EngineResult<{ text: string; status: Status }>;
  close(): void;
};

function trackSnapshot(doc: GpxDoc): TrackSnapshot {
  const p = trackPoints(doc);
  return {
    lon: p.lon,
    lat: p.lat,
    time: p.time,
    cumulative: p.cumulative,
    segmentStarts: p.segmentStarts,
    hasTimes: p.hasTimes,
    hasElevation: p.hasElevation,
  };
}

/** Every track point as the viewer's maths reads it, in the order of `trackPoints`. */
function fixesOf(doc: GpxDoc): Fix[] {
  return doc.tracks.flatMap((t) =>
    t.segments.flatMap((s) => s.points.map((p) => ({ lat: p.lat, lon: p.lon, ele: p.ele, time: p.time }))),
  );
}

export function createEngine(): Engine {
  let name = '';
  let history: History<GpxDoc> | null = null;
  const sources = new Map<string, { doc: GpxDoc; name: string }>();
  // Clean previews again at every change of a rule, so the version's own points and numbers are worked out once.
  const measured = new WeakMap<GpxDoc, { fixes: Fix[]; figures: Figures }>();

  const status = (h: History<GpxDoc>): Status => ({
    steps: h.steps,
    canUndo: h.canUndo,
    unsaved: h.unsaved,
    lastLabel: h.lastLabel,
  });

  /** After a step the panel shows what the downloaded file will show: the written file, read again. */
  function snapshot(h: History<GpxDoc>, text: string | null): EngineResult<Snapshot> {
    const doc = h.current;
    const read = readGpx(text ?? writeGpx(doc, { creator: CREATOR }), name);
    if (!read.ok) return { ok: false, reason: read.reason };
    // A merged file is named by the visitor, whichever way its tracks are joined.
    const viewer = { ...read, title: doc.title };
    const track = trackSnapshot(doc);
    return { ok: true, value: { viewer, track, status: status(h), hasTrack: track.lon.length > 0 } };
  }

  function open(fileName: string, doc: GpxDoc, text: string | null): EngineResult<Snapshot> {
    name = fileName;
    history = createHistory(doc);
    sources.clear();
    return snapshot(history, text);
  }

  return {
    open(fileName, text, byteLength) {
      if (byteLength > MAX_BYTES) return { ok: false, reason: 'too-big' };
      const parsed = parseGpxDocument(text, fileName);
      if (!parsed.ok) return { ok: false, reason: parsed.reason };
      // The file as opened is read as the viewer always has, so View is unchanged until a step is applied.
      return open(fileName, parsed.doc, text);
    },
    openSummary() {
      return history ? { ok: true, value: describeDoc(history.current) } : { ok: false, reason: 'rejected' };
    },
    addSource(id, fileName, text, byteLength) {
      if (byteLength > MAX_BYTES) return { ok: false, reason: 'too-big' };
      const parsed = parseGpxDocument(text, fileName);
      if (!parsed.ok) return { ok: false, reason: parsed.reason };
      sources.set(id, { doc: parsed.doc, name: fileName });
      return { ok: true, value: describeDoc(parsed.doc) };
    },
    removeSource(id) {
      sources.delete(id);
    },
    clearSources() {
      sources.clear();
    },
    promote(id) {
      const source = sources.get(id);
      if (!source) return { ok: false, reason: 'rejected' };
      const others = [...sources].filter(([key]) => key !== id);
      const result = open(source.name, source.doc, null);
      for (const [key, value] of others) sources.set(key, value);
      return result;
    },
    apply(tool, settings, label) {
      const h = history;
      if (h && tool === 'merge') {
        const request = toMergeRequest(settings);
        const docs = request?.order.map((id) => (id === OPEN_ID ? h.current : sources.get(id)?.doc));
        if (!request || !docs || docs.length < 2 || docs.some((d) => d === undefined))
          return { ok: false, reason: 'rejected' };
        h.push(
          mergeDocuments(
            docs.flatMap((d) => (d ? [d] : [])),
            request,
          ),
          label,
        );
        sources.clear();
        const result = snapshot(h, null);
        if (!result.ok) h.undo();
        return result;
      }
      const run = APPLY[tool];
      if (!h || !run) return { ok: false, reason: 'rejected' };
      const next = run(h.current, settings);
      if (!next) return { ok: false, reason: 'rejected' };
      h.push(next, label);
      const result = snapshot(h, null);
      if (!result.ok) h.undo();
      return result;
    },
    undo() {
      const h = history;
      const undone = h?.undo();
      if (!h || !undone) return { ok: false, reason: 'rejected' };
      const result = snapshot(h, null);
      return result.ok ? { ok: true, value: { snapshot: result.value, undone: undone.label } } : result;
    },
    splitFiles(settings, only) {
      const request = toSplitSettings(settings);
      const files = history && request ? splitToFiles(history.current, request, CREATOR, only) : null;
      return files ? { ok: true, value: files } : { ok: false, reason: 'rejected' };
    },
    cleanPreview(settings) {
      const request = toCleanSettings(settings);
      if (!history || !request) return { ok: false, reason: 'rejected' };
      const doc = history.current;
      const outcome = cleanMask(trackPoints(doc), request);
      let own = measured.get(doc);
      if (!own) {
        const fixes = fixesOf(doc);
        own = { fixes, figures: figuresOf(fixes) };
        measured.set(doc, own);
      }
      const kept = own.fixes.filter((_, i) => outcome.mask[i] === 1);
      return {
        ok: true,
        value: {
          mask: outcome.mask,
          counts: outcome.counts,
          tolerance: outcome.tolerance,
          figures: compareFigures(own.figures, figuresOf(kept)),
          spikes: outcome.spikes,
          stops: outcome.stops,
        },
      };
    },
    download() {
      const h = history;
      if (!h) return { ok: false, reason: 'rejected' };
      const text = writeGpx(h.current, { creator: CREATOR });
      h.markSaved();
      return { ok: true, value: { text, status: status(h) } };
    },
    close() {
      history = null;
      sources.clear();
    },
  };
}
