// Text of a file to HistoryData: JSON, shape, reader. Pure; the worker calls it.
import { detectExport } from './detect';
import type { HistoryData } from './model';
import { readRecords } from './records';
import { readSemantic } from './semantic';

export type ParseFailure = 'not-json' | 'unknown-shape';
export type ParseResult = { ok: true; data: HistoryData } | { ok: false; reason: ParseFailure };

/** `now` bounds what counts as a real time (nothing in the future); `onRecords` hears how many records were found before they are read. */
export function parseHistory(text: string, now: number, onRecords?: (count: number) => void): ParseResult {
  let json: unknown;
  try {
    json = JSON.parse(text);
  } catch (error) {
    // A RangeError is the engine running out of memory, not bad JSON: let the caller tell the visitor.
    if (error instanceof RangeError) throw error;
    return { ok: false, reason: 'not-json' };
  }
  const found = detectExport(json);
  if (!found) return { ok: false, reason: 'unknown-shape' };
  onRecords?.(found.items.length);
  const data = found.shape === 'records' ? readRecords(found.items, now) : readSemantic(found.items, now);
  return { ok: true, data };
}
