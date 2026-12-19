// Local time without a time zone database: a zone is a function from an instant to its UTC offset in minutes. The
// page passes the device's; tests pass fixed ones. Days are counted as whole numbers since 1970-01-01 local. Pure.

export type Zone = (t: number) => number;
export type Range = { from: number; to: number };
/** A year, a month of that year (1 to 12), or both left out for everything. */
export type Selection = { year?: number; month?: number };

const DAY = 86_400_000;
const MINUTE = 60_000;

export const utcZone: Zone = () => 0;
export const deviceZone: Zone = (t) => -new Date(t).getTimezoneOffset();

export const ALL: Range = { from: Number.NEGATIVE_INFINITY, to: Number.POSITIVE_INFINITY };

/** The local day number (days since 1970-01-01 in this zone) of an instant. */
export const dayNumber = (t: number, zone: Zone): number => Math.floor((t + zone(t) * MINUTE) / DAY);

/** The instant a local day starts. Two passes, so a zone that changes offset that day still lands right. */
export function dayStart(day: number, zone: Zone): number {
  const guess = day * DAY;
  const first = guess - zone(guess) * MINUTE;
  return guess - zone(first) * MINUTE;
}

export function ymd(day: number): { year: number; month: number; day: number } {
  const d = new Date(day * DAY);
  return { year: d.getUTCFullYear(), month: d.getUTCMonth() + 1, day: d.getUTCDate() };
}

const two = (n: number) => String(n).padStart(2, '0');

/** `2024-05-12`: a sortable, machine-readable local date. */
export function dateKey(day: number): string {
  const { year, month, day: d } = ymd(day);
  return `${year}-${two(month)}-${two(d)}`;
}

/** The day number for `2024-05-12`, or null when it isn't a real date. */
export function dayOfKey(key: string): number | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(key);
  if (!m) return null;
  const ms = Date.UTC(+m[1], +m[2] - 1, +m[3]);
  const d = new Date(ms);
  return d.getUTCMonth() === +m[2] - 1 && d.getUTCDate() === +m[3] ? ms / DAY : null;
}

/** Hours and minutes of an instant, local. */
export function clock(t: number, zone: Zone): { hour: number; minute: number } {
  const d = new Date(t + zone(t) * MINUTE);
  return { hour: d.getUTCHours(), minute: d.getUTCMinutes() };
}

/** The half-open range a year or month covers; everything when nothing is chosen. */
export function rangeOf(selection: Selection, zone: Zone): Range {
  const { year, month } = selection;
  if (year === undefined) return ALL;
  const startDay = (y: number, m: number) => dayStart(Date.UTC(y, m - 1, 1) / DAY, zone);
  if (month === undefined) return { from: startDay(year, 1), to: startDay(year + 1, 1) };
  return { from: startDay(year, month), to: month === 12 ? startDay(year + 1, 1) : startDay(year, month + 1) };
}

export const MS = { day: DAY, minute: MINUTE, hour: 60 * MINUTE };
