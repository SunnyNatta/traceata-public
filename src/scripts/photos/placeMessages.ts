// The words the Photos mode shows for what the matching reports: the note on a photo far from the track in time and
// the summary line. The matching returns codes and numbers; the page shows these (skill i18n).
import type { Placement } from './match';

const count = new Intl.NumberFormat('en');
const plural = new Intl.PluralRules('en');
const unit = (u: 'day' | 'hour' | 'minute' | 'second') =>
  new Intl.NumberFormat('en', { style: 'unit', unit: u, unitDisplay: 'short', maximumFractionDigits: 0 });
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
      return `Taken ${formatDuration(found.offsetMs)} before the track starts`;
    case 'after':
      return `Taken ${formatDuration(found.offsetMs)} after the track ends`;
    case 'gap':
      return found.gapMs === undefined
        ? 'Taken during a gap in the track'
        : `Taken during a ${formatDuration(found.gapMs)} gap in the track`;
    default:
      return found.context satisfies never;
  }
}

/** `3 photos on the track · 2 with their own location · 1 without a time`; groups with no photos are left out. */
export function placementSummaryLine(s: { onTrack: number; own: number; withoutTime: number }): string {
  const photos = plural.select(s.onTrack) === 'one' ? 'photo' : 'photos';
  const parts = [`${count.format(s.onTrack)} ${photos} on the track`];
  if (s.own > 0) parts.push(`${count.format(s.own)} with their own location`);
  if (s.withoutTime > 0) parts.push(`${count.format(s.withoutTime)} without a time`);
  return parts.join(' · ');
}

/** The label of the Add as waypoints step, for the toast and Undo. */
export function waypointsLabel(count_: number): string {
  return `Added ${count.format(count_)} photo ${plural.select(count_) === 'one' ? 'waypoint' : 'waypoints'}`;
}
