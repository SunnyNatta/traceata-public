// The messages between the page and the history worker. Types only. Every request carries an id and gets one reply
// with the same id (`progress` messages come first for `open`).
import type { Box } from './bounds';
import type { OpenFailure } from './messages';
import type { DayView, GpxRequest, GpxResult, MapPoints, Overview, TripRow } from './session';
import type { Selection } from './zone';
import type { Units } from '../gpx/format';

export type Request =
  | { id: number; type: 'open'; name: string; bytes: ArrayBuffer }
  | { id: number; type: 'overview'; selection: Selection }
  | { id: number; type: 'points'; selection: Selection }
  | { id: number; type: 'day'; key: string; units: Units }
  | { id: number; type: 'trips'; selection: Selection }
  | { id: number; type: 'focus'; startDay: number; endDay: number }
  | { id: number; type: 'gpx'; request: GpxRequest; hideHome: boolean };

export type Opened = {
  /** First and last moment recorded, epoch milliseconds. */
  span: { from: number; to: number };
  years: { year: number; meters: number }[];
  months: Record<number, number[]>;
  skipped: number;
};

export type Reply =
  | { id: number; type: 'progress'; records: number }
  | { id: number; type: 'opened'; opened: Opened }
  | { id: number; type: 'failed'; reason: OpenFailure }
  | { id: number; type: 'overview'; overview: Overview }
  | { id: number; type: 'points'; points: MapPoints }
  | { id: number; type: 'day'; day: DayView | null }
  | { id: number; type: 'trips'; trips: TripRow[] }
  | {
      id: number;
      type: 'focus';
      focus: { paths: [number, number][][]; visits: { lon: number; lat: number }[]; bounds: Box | null };
    }
  | { id: number; type: 'gpx'; result: GpxResult };
