// The words the fuel calculator's results use, with the numbers through Intl. The words come from the page's
// language file (src/i18n/ui/fuel).
import { fill } from '../../i18n/copy';
import { intlTag } from '../../i18n/ui';
import { ui } from '../../i18n/ui/fuel';
import { number } from '../../scripts/gpx/format';
import type { TankUnit } from './fuel';
import { TANK_UNIT_LABEL, type DistanceUnit } from './fuelModel';
import { plural } from './words';

/** `about 285 km`: the range is rounded, and the label says so. */
export const rangeLabel = (value: number, unit: DistanceUnit, locale?: string): string =>
  fill(ui.results.range, { n: number(value, 0, locale), unit });

export function stopsLabel(stops: number, locale?: string): string {
  if (stops === 0) return ui.results.noStops;
  return fill(plural(ui.results.stops, stops, locale ?? intlTag()), { n: number(stops, 0, locale) });
}

/** `by km 255`: the latest distance to fill up by. */
const byLabel = (value: number, unit: DistanceUnit, locale?: string) =>
  fill(ui.results.by, { unit, n: number(value, 0, locale) });

export const fillByLabel = (index: number, value: number, unit: DistanceUnit, locale?: string): string =>
  fill(ui.results.stop, { index: number(index, 0, locale), by: byLabel(value, unit, locale) });

/** The map marker's accessible name. */
export const fillByName = (value: number, unit: DistanceUnit, locale?: string): string =>
  fill(ui.results.marker, { by: byLabel(value, unit, locale) });

export const fuelLabel = (value: number, unit: TankUnit, locale?: string): string =>
  `${number(value, 1, locale)} ${TANK_UNIT_LABEL[unit]}`;
