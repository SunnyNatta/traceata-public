import { readFileSync } from 'node:fs';
import type { GpxDoc } from '../../src/scripts/gpx/document';
import type { ReadOutcome } from '../../src/scripts/formats/types';

const DIR = new URL('../fixtures/formats/', import.meta.url);

/** A committed format fixture as text. */
export const formatFixture = (name: string): string => readFileSync(new URL(name, DIR), 'utf8');

/** The document of a read that must have worked. */
export function docOf(outcome: ReadOutcome): GpxDoc {
  if (!outcome.ok) throw new Error(`read failed: ${outcome.reason}`);
  return outcome.doc;
}

/** Every track point of a document, flat. */
export const trackPointsOf = (doc: GpxDoc) => doc.tracks.flatMap((t) => t.segments.flatMap((s) => s.points));

/** Whether two documents agree to the precision the story asks for: 1e-7 degrees, 0.01 m, 1 s. */
export function expectSamePoints(
  actual: readonly { lat: number; lon: number; ele: number | null; time: number | null }[],
  expected: readonly { lat: number; lon: number; ele: number | null; time: number | null }[],
  expectFn: (value: unknown) => { toBe(v: unknown): void; toBeCloseTo(v: number, digits: number): void },
): void {
  expectFn(actual.length).toBe(expected.length);
  expected.forEach((e, i) => {
    const a = actual[i];
    expectFn(Math.abs(a.lat - e.lat) <= 1e-7).toBe(true);
    expectFn(Math.abs(a.lon - e.lon) <= 1e-7).toBe(true);
    expectFn(a.ele === null).toBe(e.ele === null);
    if (a.ele !== null && e.ele !== null) expectFn(Math.abs(a.ele - e.ele) <= 0.01).toBe(true);
    expectFn(a.time === null).toBe(e.time === null);
    if (a.time !== null && e.time !== null) expectFn(Math.abs(a.time - e.time) <= 1000).toBe(true);
  });
}
