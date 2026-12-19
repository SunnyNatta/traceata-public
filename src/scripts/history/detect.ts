// Which export shape a parsed file is, from its first meaningful keys; never walks the whole tree. Pure.

export type Shape = 'semantic-object' | 'semantic-array' | 'records' | 'unknown';

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);

const isSegment = (v: unknown): boolean =>
  isRecord(v) &&
  typeof v.startTime === 'string' &&
  typeof v.endTime === 'string' &&
  ('visit' in v || 'activity' in v || 'timelinePath' in v);

/** The shape and the list of records to read, or null when the value is none of the known exports. */
export function detectExport(value: unknown): { shape: Exclude<Shape, 'unknown'>; items: unknown[] } | null {
  if (Array.isArray(value)) {
    return value.length > 0 && value.slice(0, 20).every(isSegment) ? { shape: 'semantic-array', items: value } : null;
  }
  if (!isRecord(value)) return null;
  if (Array.isArray(value.semanticSegments)) return { shape: 'semantic-object', items: value.semanticSegments };
  if (Array.isArray(value.locations)) return { shape: 'records', items: value.locations };
  return null;
}

export const detectShape = (value: unknown): Shape => detectExport(value)?.shape ?? 'unknown';
