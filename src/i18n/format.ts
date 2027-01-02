/** Dates and numbers for a page, in its language, with `Intl` (never hand-built). */
import { intlLocale, type Locale } from './locales';

/** A post's date in full (`December 27, 2026`, `27. Dezember 2026`). Dates are kept in UTC. */
export function longDate(date: Date, locale: Locale): string {
  return date.toLocaleDateString(intlLocale(locale), {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  });
}

/** A post card's month (`December 2026`). */
export function monthYear(date: Date, locale: Locale): string {
  return date.toLocaleDateString(intlLocale(locale), { month: 'long', year: 'numeric', timeZone: 'UTC' });
}
