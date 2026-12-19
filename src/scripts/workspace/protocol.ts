// The messages between the workspace page and its worker. Types only.
import type { SourceSummary } from '../gpx/merge';
import type { ViewerError, ViewerResult } from '../gpx/read';
import type { WorkspaceToolId } from './tools';

/** The track points a mode needs, as flat arrays in file order (transferred, never copied). */
export type TrackSnapshot = {
  lon: Float64Array;
  lat: Float64Array;
  /** Milliseconds; NaN without a time. */
  time: Float64Array;
  cumulative: Float64Array;
  segmentStarts: number[];
  hasTimes: boolean;
  hasElevation: boolean;
};

export type Status = { steps: number; canUndo: boolean; unsaved: boolean; lastLabel: string | null };

/** Everything the page shows for one version of the document. */
export type Snapshot = { viewer: ViewerResult; track: TrackSnapshot; status: Status; hasTrack: boolean };

export type Request =
  | { type: 'open'; name: string; bytes: ArrayBuffer }
  | { type: 'apply'; tool: WorkspaceToolId; settings: unknown; label: string }
  /** Merge: read a file to join with the open one. Answered with `source` or an error. */
  | { type: 'addSource'; id: string; name: string; bytes: ArrayBuffer }
  | { type: 'removeSource'; id: string }
  | { type: 'clearSources' }
  /** The open file as a row of the Merge list. */
  | { type: 'describeOpen' }
  /** Makes an added file the open one. */
  | { type: 'promote'; id: string }
  | { type: 'undo' }
  /** Split: the parts as GPX files, all of them or just part `only` (from 0). Changes nothing. */
  | { type: 'splitFiles'; settings: unknown; only?: number }
  | { type: 'download' }
  | { type: 'close' };

export type Reply =
  | { type: 'snapshot'; snapshot: Snapshot; undone?: string }
  | { type: 'text'; text: string; status: Status }
  | { type: 'source'; id: string; summary: SourceSummary }
  | { type: 'files'; files: { name: string; text: string }[] }
  | { type: 'done' }
  | { type: 'closed' }
  | { type: 'error'; reason: ViewerError['reason'] | 'rejected' };

export type Envelope<T> = { id: number; body: T };
