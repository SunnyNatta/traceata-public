// The words the fuel calculator's results use, with the numbers through Intl.
import { number } from '../../scripts/gpx/format';
import type { TankUnit } from './fuel';
import { TANK_UNIT_LABEL, type DistanceUnit } from './fuelModel';

/** `about 285 km`: the range is rounded, and the label says so. */
export const rangeLabel = (value: number, unit: DistanceUnit, locale?: string): string =>
  `about ${number(value, 0, locale)} ${unit}`;

export function stopsLabel(stops: number, locale?: string): string {
  if (stops === 0) return 'No fuel stop needed';
  const one = new Intl.PluralRules('en').select(stops) === 'one';
  return `${number(stops, 0, locale)} fuel ${one ? 'stop' : 'stops'}`;
}

/** `by km 255`: the latest distance to fill up by. */
const byLabel = (value: number, unit: DistanceUnit, locale?: string) => `by ${unit} ${number(value, 0, locale)}`;

export const fillByLabel = (index: number, value: number, unit: DistanceUnit, locale?: string): string =>
  `Stop ${number(index, 0, locale)} · ${byLabel(value, unit, locale)}`;

/** The map marker's accessible name. */
export const fillByName = (value: number, unit: DistanceUnit, locale?: string): string =>
  `Fill up ${byLabel(value, unit, locale)}`;

export const fuelLabel = (value: number, unit: TankUnit, locale?: string): string =>
  `${number(value, 1, locale)} ${TANK_UNIT_LABEL[unit]}`;
