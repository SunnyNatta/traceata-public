import { pickCopy } from '../../copy';
import type { Locale } from '../../locales';
import type { FlightPassengerTripTrackerCopy } from './en';

const modules = import.meta.glob<FlightPassengerTripTrackerCopy>(['./*.ts', '!./index.ts'], {
  eager: true,
  import: 'default',
});

/** The flight-passenger-trip-tracker page's words in `locale`. */
export function flightPassengerTripTrackerCopy(locale: Locale): FlightPassengerTripTrackerCopy {
  return pickCopy(modules, locale);
}
