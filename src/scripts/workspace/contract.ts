// What the workspace shell and a tool mode agree on. Types only.
import type { Units } from '../gpx/format';
import type { TrackSnapshot } from './protocol';

export type Coord = [number, number];

/** What a mode draws on the map in place of the route while it is open. Layer ids are prefixed `gpxw-`. */
export type Overlay = {
  lines: { coords: Coord[]; style: 'kept' | 'removed' | 'part'; color?: string; dashed?: boolean }[];
  circles: { centre: Coord; radiusMeters: number; kind: 'zone' }[];
  points: { coord: Coord; kind: 'removed' | 'stop' | 'cut' | 'fuel'; label?: string }[];
  /** The start ring and finish flag, on the given coordinates. */
  markers: { coord: Coord; kind: 'start' | 'finish' }[];
};

/** The open file as a mode sees it. */
export type OpenFile = {
  title: string;
  track: TrackSnapshot;
  /** UTC offset in minutes of the file's first time, for clock times. */
  startOffsetMinutes: number | null;
};

export type ToolContext = {
  /** The tab panel's content area; the mode owns everything inside it. */
  root: HTMLElement;
  file: OpenFile;
  units: Units;
  overlay(overlay: Overlay | null): void;
  /** Turns Apply on or off; the message shows above the action bar. */
  setApplyEnabled(ok: boolean, message?: string): void;
  random: () => number;
};

export type ToolHandle = {
  /** What Apply sends to the worker. */
  settings(): unknown;
  /** The label of the step, for the toast and Undo. */
  stepLabel(): string;
  /** The visitor changed units while the mode is open. */
  setUnits(units: Units): void;
  unmount(): void;
};

export type ToolModule = { mount(ctx: ToolContext): ToolHandle };
