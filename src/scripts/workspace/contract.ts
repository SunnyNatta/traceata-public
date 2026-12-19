// What the workspace shell and a tool mode agree on. Types only.
import type { Units } from '../gpx/format';
import type { LimitCheck, SourceSummary } from '../gpx/merge';
import type { FormatId } from '../formats/types';
import type { SpeedScale } from '../gpx/speedBands';
import type { ReadFailure } from './messages';
import type { Reply, Request, Status, TrackSnapshot } from './protocol';

export type Coord = [number, number];

/** What a mode draws on the map in place of the route while it is open. Layer ids are prefixed `gpxw-`. */
export type Overlay = {
  lines: { coords: Coord[]; style: 'kept' | 'removed' | 'part'; color?: string; dashed?: boolean }[];
  circles: { centre: Coord; radiusMeters: number; kind: 'zone' }[];
  points: { coord: Coord; kind: 'removed' | 'stop' | 'cut' | 'fuel'; label?: string }[];
  /** The start ring and finish flag, on the given coordinates. */
  markers: { coord: Coord; kind: 'start' | 'finish' }[];
  /** Numbered 24 px badges (Split's part starts); decoration, since the mode's list carries the same facts. */
  numbers?: { coord: Coord; label: string }[];
  /** Buttons laid over points (Clean's removed spikes): each is named, and opens a popup with `popup` when pressed. */
  pins?: { coord: Coord; name: string; popup: string }[];
};

/** What a mode puts in the action bar in place of Apply (Split downloads instead of applying a step). */
export type PrimaryAction = { label: string; run(): void | Promise<void>; enabled: boolean };

/** The open file as a mode sees it. */
export type OpenFile = {
  title: string;
  /** The file's name and size in bytes, to tell the same file added twice. */
  name: string;
  size: number;
  track: TrackSnapshot;
  /** UTC offset in minutes of the file's first time, for clock times. */
  startOffsetMinutes: number | null;
  /** The speed scale the viewer guessed from the file; Clean starts its Activity there. */
  guessedScale: SpeedScale;
  /** The format the file came in (Export starts from it). */
  format: FormatId;
};

/** A file read for Merge: its summary, or why it could not be read. */
export type AddedFile = {
  id: string;
  name: string;
  size: number;
  result: { ok: true; summary: SourceSummary } | { ok: false; reason: ReadFailure; format?: FormatId };
};

/** Files already read when Merge opens: several dropped on an empty workspace. */
export type InitialFiles = { added: AddedFile[]; limit: LimitCheck };

export type ToolContext = {
  /** The tab panel's content area; the mode owns everything inside it. */
  root: HTMLElement;
  file: OpenFile;
  units: Units;
  overlay(overlay: Overlay | null): void;
  /** Turns Apply on or off; the message shows above the action bar. */
  setApplyEnabled(ok: boolean, message?: string): void;
  /** The current version was just saved to a file (Export), so the leave-page question is not asked about it. */
  saved(status: Status): void;
  /** Replaces Apply with the mode's own primary action; null brings Apply back. Modes that don't call it keep Apply. */
  setPrimaryAction(action: PrimaryAction | null): void;
  /** Applies a step now, with these settings and label, as Apply does: the panel returns to View with Undo ready. */
  applyStep(settings: unknown, label: string): Promise<void>;
  /** Calls `handler` with the longitude and latitude of each press on the map; null stops. */
  onMapPress(handler: ((lon: number, lat: number) => void) | null): void;
  random: () => number;
  /** Talks to the workspace's worker (Merge reads its files there). */
  request(body: Request, transfer?: Transferable[]): Promise<Reply>;
  /** Moves the map to show this box: west, south, east, north. */
  fit(bounds: [number, number, number, number]): void;
  /** Files read before the mode opened, if any. */
  initial?: InitialFiles;
};

export type ToolHandle = {
  /** What Apply sends to the worker. */
  settings(): unknown;
  /** The label of the step, for the toast and Undo. */
  stepLabel(): string;
  /** The visitor changed units while the mode is open. */
  setUnits(units: Units): void;
  /** Files dropped or chosen while the mode is open; only a mode that takes files has it. */
  addFiles?(files: File[]): void;
  unmount(): void;
};

export type ToolModule = { mount(ctx: ToolContext): ToolHandle };
