// Pace and speed: conversions between min/km, min/mi, min/500 m, km/h, mph, knots and m/s, clock text, solving time,
// distance or pace from the other two, and splits. Every value in the middle is metres per second.
import { number } from '../../scripts/gpx/format';

export const KM = 1000;
export const MI = 1609.344;
export const NM = 1852;
export const KNOT = NM / 3600;

export type SpeedUnit = 'kmh' | 'mph' | 'knots' | 'mps';
export type PaceUnit = 'km' | 'mi' | '500m';

const SPEED_MPS: Record<SpeedUnit, number> = { kmh: KM / 3600, mph: MI / 3600, knots: KNOT, mps: 1 };
const PACE_METRES: Record<PaceUnit, number> = { km: KM, mi: MI, '500m': 500 };

/** Metres per second from a speed in `unit`. */
export function fromSpeed(value: number, unit: SpeedUnit): number {
  return value * SPEED_MPS[unit];
}
/** A speed in `unit` from metres per second. */
export function toSpeed(mps: number, unit: SpeedUnit): number {
  return mps / SPEED_MPS[unit];
}
/** Metres per second from a pace of `seconds` per km, mile or 500 m. */
export function fromPace(seconds: number, per: PaceUnit): number {
  return PACE_METRES[per] / seconds;
}
/** Seconds per km, mile or 500 m from metres per second. */
export function toPace(mps: number, per: PaceUnit): number {
  return PACE_METRES[per] / mps;
}

/** The speed as text: 2 decimals for m/s, 1 for the others, in the visitor's number style. */
export function speedFormatter(locale?: string): (value: number, unit: SpeedUnit) => string {
  return (value, unit) => number(value, unit === 'mps' ? 2 : 1, locale);
}

export type ClockResult = { ok: true; seconds: number } | { ok: false; reason: 'empty' | 'invalid' };

const TWO_DIGITS = /^\d{2}$/;
const DIGITS = /^\d+$/;

/**
 * Seconds from `m:ss`, `h:mm:ss` or plain minutes with a decimal ("5.5", "5,5" are 5:30). Seconds and minutes after
 * a colon are two digits below 60; signs and stray text are invalid.
 */
export function parseClock(text: string): ClockResult {
  const t = text.trim();
  if (t === '') return { ok: false, reason: 'empty' };
  const invalid = { ok: false, reason: 'invalid' } as const;
  if (!t.includes(':')) {
    if (!/^\d+([.,]\d+)?$/.test(t)) return invalid;
    return { ok: true, seconds: Number(t.replace(',', '.')) * 60 };
  }
  const parts = t.split(':');
  if (parts.length < 2 || parts.length > 3) return invalid;
  const [first = '', ...rest] = parts;
  if (!DIGITS.test(first)) return invalid;
  if (!rest.every((p) => TWO_DIGITS.test(p) && Number(p) < 60)) return invalid;
  const numbers = [Number(first), ...rest.map(Number)];
  const seconds = numbers.reduce((total, n) => total * 60 + n, 0);
  return { ok: true, seconds };
}

/** `5:30` below an hour, `1:05:00` from an hour: the nearest second, 60 s carried. */
export function formatClock(seconds: number): string {
  const total = Math.max(0, Math.round(seconds));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  const two = (n: number) => String(n).padStart(2, '0');
  return h > 0 ? `${h}:${two(m)}:${two(s)}` : `${m}:${two(s)}`;
}

export type Known = { distanceM?: number; timeS?: number; paceSPerKm?: number };

const positive = (n: number | undefined): n is number => n !== undefined && Number.isFinite(n) && n > 0;

/**
 * The value `target` from the other two, or null when one of them is missing or not above zero.
 * Distance in metres, time in seconds, pace in seconds per km.
 */
export function solve(known: Known, target: 'time' | 'distance' | 'pace'): number | null {
  const { distanceM, timeS, paceSPerKm } = known;
  if (target === 'time') return positive(distanceM) && positive(paceSPerKm) ? (distanceM * paceSPerKm) / KM : null;
  if (target === 'distance') return positive(timeS) && positive(paceSPerKm) ? (timeS * KM) / paceSPerKm : null;
  return positive(distanceM) && positive(timeS) ? (timeS * KM) / distanceM : null;
}

export type Split = { atM: number; timeS: number };

/** The time at every whole `unitM` and at the exact end, at an even pace of `paceSPerUnit` seconds per unit. */
export function splits(distanceM: number, paceSPerUnit: number, unitM: number): Split[] {
  if (!positive(distanceM) || !positive(paceSPerUnit) || !positive(unitM)) return [];
  const whole = Math.floor(distanceM / unitM + 1e-9);
  const at = (atM: number): Split => ({ atM, timeS: (atM * paceSPerUnit) / unitM });
  const rows = Array.from({ length: whole }, (_, i) => at((i + 1) * unitM));
  if (distanceM - whole * unitM > 1e-6) rows.push(at(distanceM));
  return rows;
}
