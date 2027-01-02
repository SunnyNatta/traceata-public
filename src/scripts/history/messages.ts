// The sentences the viewer shows for failures, progress and selection changes. Logic returns codes; the words are in
// i18n/ui/history (skill i18n). Pure, so each one is tested.
import { fill } from '../../i18n/copy';
import { DEFAULT_LOCALE } from '../../i18n/locales';
import { documentLocale, intlTag } from '../../i18n/ui';
import { plural, ui } from '../../i18n/ui/history';
import { number } from '../gpx/format';

export type OpenFailure = 'not-json' | 'unknown-shape' | 'too-big' | 'out-of-memory';

export const MAX_FILE_BYTES = 512 * 1024 * 1024;

export const FAILURE_MESSAGES: Record<OpenFailure, string> = ui.failed;

const count = (n: number) => number(n, 0, intlTag());

export const readingLine = (name: string, fraction: number): string =>
  fill(ui.reading, {
    name,
    percent: new Intl.NumberFormat(intlTag(), { style: 'percent', maximumFractionDigits: 0 }).format(
      Math.min(1, Math.max(0, fraction)),
    ),
  });

export const parsingLine = (records: number): string => fill(plural(ui.parsing, records), { n: count(records) });

export function skippedLine(skipped: number): string | null {
  if (skipped <= 0) return null;
  return fill(plural(ui.skipped, skipped), { n: count(skipped) });
}

/** "Showing 2024: 12,480 km, 9 countries." for the live region. `distance` is already formatted with its unit. */
export function selectionAnnouncement(label: string, distance: string, countries: number): string {
  return fill(plural(ui.announce, countries), { label, distance, n: count(countries) });
}

const MONTHS = new Intl.DateTimeFormat(intlTag(), { month: 'long', year: 'numeric', timeZone: 'UTC' });
const MONTH_NAME = new Intl.DateTimeFormat(intlTag(), { month: 'long', timeZone: 'UTC' });
const MONTH_SHORT = new Intl.DateTimeFormat(intlTag(), { month: 'short', timeZone: 'UTC' });

/** "March 2014 \u2013 October 2026" (one month when both ends fall in it). Months are read in the device's zone. */
export function rangeLabel(from: number, to: number, offset: (t: number) => number): string {
  const a = MONTHS.format(from + offset(from) * 60_000);
  const b = MONTHS.format(to + offset(to) * 60_000);
  return a === b ? a : fill(ui.range, { from: a, to: b });
}

export const monthName = (month: number) => MONTH_NAME.format(Date.UTC(2000, month - 1, 1));
export const monthShort = (month: number) => MONTH_SHORT.format(Date.UTC(2000, month - 1, 1));
/** "May 2024", for the selection. */
export const monthYear = (year: number, month: number) => MONTHS.format(Date.UTC(year, month - 1, 1));

type LocalDate = { year: number; month: number; day: number };

/**
 * "12\u201319 May 2024", "28 May \u2013 3 June 2024" or "30 Dec 2024 \u2013 2 Jan 2025" from two local dates. English
 * writes the day first (as British English does); other languages use their own `Intl` date range.
 */
export function tripDates(from: LocalDate, to: LocalDate): string {
  const at = (d: LocalDate) => Date.UTC(d.year, d.month - 1, d.day);
  const tag = intlTag();
  if (documentLocale() !== DEFAULT_LOCALE) {
    const month = from.year !== to.year ? 'short' : 'long';
    return new Intl.DateTimeFormat(tag, { day: 'numeric', month, year: 'numeric', timeZone: 'UTC' }).formatRange(
      at(from),
      at(to),
    );
  }
  const day = (d: LocalDate, parts: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat('en-GB', { ...parts, timeZone: 'UTC' }).format(at(d));
  if (from.year !== to.year)
    return `${day(from, { day: 'numeric', month: 'short', year: 'numeric' })} \u2013 ${day(to, { day: 'numeric', month: 'short', year: 'numeric' })}`;
  if (from.month !== to.month)
    return `${day(from, { day: 'numeric', month: 'long' })} \u2013 ${day(to, { day: 'numeric', month: 'long', year: 'numeric' })}`;
  if (from.day === to.day) return day(to, { day: 'numeric', month: 'long', year: 'numeric' });
  return `${from.day}\u2013${day(to, { day: 'numeric', month: 'long', year: 'numeric' })}`;
}
