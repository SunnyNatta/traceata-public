// The words the viewer shows for failures, progress and selection changes. Logic returns codes; these are the page's
// sentences (skill i18n). Pure, so each one is tested.
import { number } from '../gpx/format';

export type OpenFailure = 'not-json' | 'unknown-shape' | 'too-big' | 'out-of-memory';

export const MAX_FILE_BYTES = 512 * 1024 * 1024;

export const FAILURE_MESSAGES: Record<OpenFailure, string> = {
  'not-json': "This file isn't a location history export (it isn't JSON).",
  'unknown-shape':
    "This JSON file isn't a location history export this viewer knows. It reads Timeline exports from the Google Maps app and Records.json from Google Takeout.",
  'too-big': 'This file is larger than 512 MB, which is more than the viewer can open in a browser.',
  'out-of-memory':
    'Your browser ran out of memory reading this file. Try a computer with more memory, or a smaller export.',
};

export const readingLine = (name: string, fraction: number): string =>
  `Reading ${name}\u2026 ${new Intl.NumberFormat('en', { style: 'percent', maximumFractionDigits: 0 }).format(Math.min(1, Math.max(0, fraction)))}`;

export const parsingLine = (records: number): string => `Making sense of ${number(records, 0, 'en')} records\u2026`;

export function skippedLine(skipped: number): string | null {
  if (skipped <= 0) return null;
  return skipped === 1
    ? '1 unusable record was skipped.'
    : `${number(skipped, 0, 'en')} unusable records were skipped.`;
}

/** "Showing 2024: 12,480 km, 9 countries." for the live region. `distance` is already formatted with its unit. */
export function selectionAnnouncement(label: string, distance: string, countries: number): string {
  const noun = new Intl.PluralRules('en').select(countries) === 'one' ? 'country' : 'countries';
  return `Showing ${label}: ${distance}, ${number(countries, 0, 'en')} ${noun}.`;
}

const MONTHS = new Intl.DateTimeFormat('en', { month: 'long', year: 'numeric', timeZone: 'UTC' });
const MONTH_NAME = new Intl.DateTimeFormat('en', { month: 'long', timeZone: 'UTC' });
const MONTH_SHORT = new Intl.DateTimeFormat('en', { month: 'short', timeZone: 'UTC' });

/** "March 2014 \u2013 October 2026" (one month when both ends fall in it). Months are read in the device's zone. */
export function rangeLabel(from: number, to: number, offset: (t: number) => number): string {
  const a = MONTHS.format(from + offset(from) * 60_000);
  const b = MONTHS.format(to + offset(to) * 60_000);
  return a === b ? a : `${a} \u2013 ${b}`;
}

export const monthName = (month: number) => MONTH_NAME.format(Date.UTC(2000, month - 1, 1));
export const monthShort = (month: number) => MONTH_SHORT.format(Date.UTC(2000, month - 1, 1));

/** "12\u201319 May 2024", "28 May \u2013 3 June 2024" or "30 Dec 2024 \u2013 2 Jan 2025" from two local dates. */
export function tripDates(
  from: { year: number; month: number; day: number },
  to: { year: number; month: number; day: number },
): string {
  const day = (d: typeof from, parts: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat('en-GB', { ...parts, timeZone: 'UTC' }).format(Date.UTC(d.year, d.month - 1, d.day));
  if (from.year !== to.year)
    return `${day(from, { day: 'numeric', month: 'short', year: 'numeric' })} \u2013 ${day(to, { day: 'numeric', month: 'short', year: 'numeric' })}`;
  if (from.month !== to.month)
    return `${day(from, { day: 'numeric', month: 'long' })} \u2013 ${day(to, { day: 'numeric', month: 'long', year: 'numeric' })}`;
  if (from.day === to.day) return day(to, { day: 'numeric', month: 'long', year: 'numeric' });
  return `${from.day}\u2013${day(to, { day: 'numeric', month: 'long', year: 'numeric' })}`;
}
