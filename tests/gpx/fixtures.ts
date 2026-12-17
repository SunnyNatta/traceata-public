import { readFileSync } from 'node:fs';

const DIR = new URL('../fixtures/gpx/', import.meta.url);

/** Reads a committed GPX fixture as text. */
export function fixture(name: string): string {
  return readFileSync(new URL(name, DIR), 'utf8');
}

export const GPX_FIXTURES = [
  'day-hike.gpx',
  'no-times.gpx',
  'no-elevation.gpx',
  'multi-track-and-route.gpx',
  'waypoints-only.gpx',
  'single-point.gpx',
  'loop.gpx',
  'date-line.gpx',
  'flight.gpx',
  'hostile-names.gpx',
] as const;
