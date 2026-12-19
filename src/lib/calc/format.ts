// The words and numbers a calculator shows, through Intl. Pure, so each is tested.
import { duration, number } from '../../scripts/gpx/format';
import type { BackBy } from './hiking';

/** `5 h 40 min`, `48 min`: the viewer's `duration`, rounded to whole minutes, without a seconds field. */
export function durationLabel(hours: number, locale?: string): string {
  const minutes = Math.round(hours * 60);
  if (minutes < 60) return `${number(minutes, 0, locale)} min`;
  return duration(minutes * 60, locale);
}

/** A clock time in the visitor's style, with `+1 day` (or `+2 days`) when it falls after midnight. */
export function clockLabel(back: BackBy, locale?: string): string {
  const time = new Intl.DateTimeFormat(locale, { timeStyle: 'short', timeZone: 'UTC' }).format(
    new Date(Date.UTC(2000, 0, 1, 0, back.minutes)),
  );
  if (back.days <= 0) return time;
  const one = new Intl.PluralRules('en').select(back.days) === 'one';
  return `${time} +${number(back.days, 0, locale)} ${one ? 'day' : 'days'}`;
}
