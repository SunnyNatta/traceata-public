// The position strings Timeline exports use. Pure; each returns null for anything it can't read as a real position.
import { validPosition } from '../gpx/xml';

export type LatLng = { lat: number; lon: number };

const NUMBER = /^[+-]?(\d+\.?\d*|\.\d+)$/;

function pair(a: string, b: string): LatLng | null {
  const x = a.trim().replace(/°$/, '').trim();
  const y = b.trim().replace(/°$/, '').trim();
  if (!NUMBER.test(x) || !NUMBER.test(y)) return null;
  const lat = Number(x);
  const lon = Number(y);
  return validPosition(lat, lon) ? { lat, lon } : null;
}

/** `"48.1371°, 11.5754°"` (the degree signs are optional). */
export function parseDegreesPair(text: string): LatLng | null {
  const parts = text.split(',');
  return parts.length === 2 ? pair(parts[0], parts[1]) : null;
}

/** `"geo:48.137100,11.575400"`, with any `;u=…` parameters ignored. */
export function parseGeoUri(text: string): LatLng | null {
  const t = text.trim();
  if (!t.toLowerCase().startsWith('geo:')) return null;
  const parts = t.slice(4).split(';')[0].split(',');
  return parts.length >= 2 ? pair(parts[0], parts[1]) : null;
}

/** A position in either string form, or an object that holds one as `latLng`. */
export function parseLatLng(value: unknown): LatLng | null {
  if (typeof value === 'string')
    return value.trim().toLowerCase().startsWith('geo:') ? parseGeoUri(value) : parseDegreesPair(value);
  if (typeof value === 'object' && value !== null && 'latLng' in value) return parseLatLng(value.latLng);
  return null;
}
