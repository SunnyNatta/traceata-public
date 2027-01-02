// The numbers behind the year strip and the ways-of-moving bars. Pure; the page draws them.
import { fill } from '../../i18n/copy';
import { intlTag } from '../../i18n/ui';
import { ui } from '../../i18n/ui/history';
import { distanceMeasure, type Units } from '../gpx/format';
import type { MoveType } from './model';

/** "12,480 km", in the visitor's units. */
export function distanceText(meters: number, units: Units): string {
  const d = distanceMeasure(meters, units, intlTag());
  return fill(ui.distance, { value: d.value, unit: d.unit });
}

export type ActivityBar = { type: MoveType; label: string; distance: string; percent: string; fraction: number };

const percentFormat = new Intl.NumberFormat(intlTag(), { style: 'percent', maximumFractionDigits: 0 });

/** One bar per way of moving. `fraction` is the bar's length relative to the longest; `percent` its share of the total. */
export function activityBars(
  activities: readonly { type: MoveType; label: string; meters: number }[],
  units: Units,
): ActivityBar[] {
  const total = activities.reduce((sum, a) => sum + a.meters, 0);
  const longest = Math.max(0, ...activities.map((a) => a.meters));
  if (total <= 0) return [];
  return activities.map((a) => ({
    type: a.type,
    label: a.label,
    distance: distanceText(a.meters, units),
    percent: percentFormat.format(a.meters / total),
    fraction: a.meters / longest,
  }));
}

/** Each year's bar height relative to the biggest year; a year with some data never shrinks below a sliver. */
export function yearBars(years: readonly { year: number; meters: number }[]): { year: number; fraction: number }[] {
  const biggest = Math.max(0, ...years.map((y) => y.meters));
  return years.map((y) => ({ year: y.year, fraction: biggest > 0 ? Math.max(0.06, y.meters / biggest) : 0.06 }));
}
