// The words the Photos mode shows for what the matching reports: the note on a photo far from the track in time and
// the summary line. The matching returns codes and numbers; the page shows these (skill i18n; the words are in
// src/i18n/ui/photos/).
import { fill } from '../../i18n/copy';
import { intlTag } from '../../i18n/ui';
import { ui } from '../../i18n/ui/photos';
import { plural } from '../../lib/calc/words';
import type { Placement } from './match';

const LOCALE = intlTag();
const count = new Intl.NumberFormat(LOCALE);
const words = ui.place;
const unit = (u: 'day' | 'hour' | 'minute' | 'second') =>
  new Intl.NumberFormat(LOCALE, { style: 'unit', unit: u, unitDisplay: 'short', maximumFractionDigits: 0 });
const DAY = unit('day');
const HOUR = unit('hour');
const MINUTE = unit('minute');
const SECOND = unit('second');

/** `45 sec`, `5 min`, `1 hr 5 min`, `1 day 2 hr`: the two largest units, the sign ignored. */
export function formatDuration(ms: number): string {
  const seconds = Math.floor(Math.abs(ms) / 1000);
  if (seconds < 60) return SECOND.format(seconds);
  const minutes = Math.round(seconds / 60);
  const days = Math.floor(minutes / 1440);
  const hours = Math.floor((minutes % 1440) / 60);
  const rest = minutes % 60;
  const parts =
    days > 0
      ? [DAY.format(days), ...(hours > 0 ? [HOUR.format(hours)] : [])]
      : [...(hours > 0 ? [HOUR.format(hours)] : []), ...(rest > 0 || hours === 0 ? [MINUTE.format(rest)] : [])];
  return parts.join(' ');
}

/** The note on a row whose photo is far from the track in time (null for a photo that is not). */
export function placementNote(found: Placement): string | null {
  switch (found.context) {
    case 'within':
      return null;
    case 'before':
      return fill(words.before, { duration: formatDuration(found.offsetMs) });
    case 'after':
      return fill(words.after, { duration: formatDuration(found.offsetMs) });
    case 'gap':
      return found.gapMs === undefined ? words.gapUnknown : fill(words.gap, { duration: formatDuration(found.gapMs) });
    default:
      return found.context satisfies never;
  }
}

/** `3 photos on the track · 2 with their own location · 1 without a time`; groups with no photos are left out. */
export function placementSummaryLine(s: { onTrack: number; own: number; withoutTime: number }): string {
  const line = (forms: typeof words.summary.onTrack, n: number) =>
    fill(plural(forms, n, LOCALE), { n: count.format(n) });
  const parts = [line(words.summary.onTrack, s.onTrack)];
  if (s.own > 0) parts.push(line(words.summary.own, s.own));
  if (s.withoutTime > 0) parts.push(line(words.summary.withoutTime, s.withoutTime));
  return parts.join(words.summary.separator);
}

/** The label of the Add as waypoints step, for the toast and Undo. */
export function waypointsLabel(n: number): string {
  return fill(plural(words.waypoints, n, LOCALE), { n: count.format(n) });
}
