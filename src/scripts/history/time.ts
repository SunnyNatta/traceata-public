// Time values in Timeline exports. Pure.
import { parseTime } from '../gpx/xml';

/** An ISO 8601 time with an offset (`2024-05-12T10:00:00.000+02:00`) as epoch milliseconds, or null. */
export function parseIsoTime(raw: unknown): number | null {
  return typeof raw === 'string' ? parseTime(raw) : null;
}

/** Epoch milliseconds from a digit string (`"1715500800000"`) or a number, or null. */
export function parseEpoch(raw: unknown): number | null {
  if (typeof raw === 'number') return Number.isFinite(raw) ? raw : null;
  if (typeof raw !== 'string' || !/^\d+$/.test(raw.trim())) return null;
  return Number(raw.trim());
}
