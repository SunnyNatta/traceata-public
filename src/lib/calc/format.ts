// The words and numbers a calculator shows, through Intl. Pure, so each is tested.
import { fill } from '../../i18n/copy';
import { intlTag } from '../../i18n/ui';
import { ui } from '../../i18n/ui/calc';
import type { CalcUi } from '../../i18n/ui/calc/en';
import { number } from '../../scripts/gpx/format';
import type { BackBy } from './hiking';
import { plural } from './words';

/**
 * `5 h 40 min`, `48 min`, `1 d 2 h`: rounded to whole minutes, without a seconds field. `words` are the page's
 * language in a browser; a page built at build time passes its own (`uiFor(locale)`).
 */
export function durationLabel(hours: number, locale?: string, words: CalcUi['duration'] = ui.duration): string {
  const minutes = Math.round(hours * 60);
  if (minutes < 60) return fill(words.minutes, { m: number(minutes, 0, locale) });
  const d = Math.floor(minutes / 1440);
  const h = Math.floor((minutes % 1440) / 60);
  if (d > 0) return fill(words.days, { d: number(d, 0, locale), h: number(h, 0, locale) });
  return fill(words.hours, { h: number(h, 0, locale), mm: number(minutes % 60, 0, locale).padStart(2, '0') });
}

/** A clock time in the visitor's style, with `+1 day` (or `+2 days`) when it falls after midnight. */
export function clockLabel(back: BackBy, locale?: string): string {
  const time = new Intl.DateTimeFormat(locale, { timeStyle: 'short', timeZone: 'UTC' }).format(
    new Date(Date.UTC(2000, 0, 1, 0, back.minutes)),
  );
  if (back.days <= 0) return time;
  return fill(plural(ui.laterDay, back.days, locale ?? intlTag()), { time, n: number(back.days, 0, locale) });
}
