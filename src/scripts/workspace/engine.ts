// The workspace's document engine: opens a file, applies a tool, undoes, writes. It holds the history of
// documents and nothing else, so it runs in the worker and in tests alike.
import { parseGpxDocument, type GpxDoc } from '../gpx/document';
import { MAX_BYTES, readGpx, type ViewerError } from '../gpx/read';
import { trackPoints } from '../gpx/points';
import { applyTrim, toTrimRequest } from '../gpx/trim';
import { writeGpx } from '../gpx/write';
import { createHistory, type History } from './history';
import type { Snapshot, Status, TrackSnapshot } from './protocol';
import type { WorkspaceToolId } from './tools';

export const CREATOR = 'Traceata GPX workspace (traceata.com)';

export type EngineResult<T> = { ok: true; value: T } | { ok: false; reason: ViewerError['reason'] | 'rejected' };

/** What each tool does to a document; null from a tool means its settings did not fit this file. */
const APPLY: Partial<Record<WorkspaceToolId, (doc: GpxDoc, settings: unknown) => GpxDoc | null>> = {
  trim: (doc, settings) => {
    const request = toTrimRequest(settings);
    return request ? applyTrim(doc, request, trackPoints(doc)) : null;
  },
};

export type Engine = {
  open(name: string, text: string, byteLength: number): EngineResult<Snapshot>;
  apply(tool: WorkspaceToolId, settings: unknown, label: string): EngineResult<Snapshot>;
  undo(): EngineResult<{ snapshot: Snapshot; undone: string }>;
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

export function createEngine(): Engine {
  let name = '';
  let history: History<GpxDoc> | null = null;

  const status = (h: History<GpxDoc>): Status => ({
    steps: h.steps,
    canUndo: h.canUndo,
    unsaved: h.unsaved,
    lastLabel: h.lastLabel,
  });

  /** After a step the panel shows what the downloaded file will show: the written file, read again. */
  function snapshot(h: History<GpxDoc>, text: string | null): EngineResult<Snapshot> {
    const doc = h.current;
    const viewer = readGpx(text ?? writeGpx(doc, { creator: CREATOR }), name);
    if (!viewer.ok) return { ok: false, reason: viewer.reason };
    const track = trackSnapshot(doc);
    return { ok: true, value: { viewer, track, status: status(h), hasTrack: track.lon.length > 0 } };
  }

  return {
    open(fileName, text, byteLength) {
      if (byteLength > MAX_BYTES) return { ok: false, reason: 'too-big' };
      const parsed = parseGpxDocument(text, fileName);
      if (!parsed.ok) return { ok: false, reason: parsed.reason };
      name = fileName;
      history = createHistory(parsed.doc);
      // The file as opened is read as the viewer always has, so View is unchanged until a step is applied.
      return snapshot(history, text);
    },
    apply(tool, settings, label) {
      const h = history;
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
    download() {
      const h = history;
      if (!h) return { ok: false, reason: 'rejected' };
      const text = writeGpx(h.current, { creator: CREATOR });
      h.markSaved();
      return { ok: true, value: { text, status: status(h) } };
    },
    close() {
      history = null;
    },
  };
}
