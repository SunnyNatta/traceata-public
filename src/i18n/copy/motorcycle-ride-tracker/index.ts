import { pickCopy } from '../../copy';
import type { Locale } from '../../locales';
import type { MotorcycleRideTrackerCopy } from './en';

const modules = import.meta.glob<MotorcycleRideTrackerCopy>(['./*.ts', '!./index.ts'], {
  eager: true,
  import: 'default',
});

/** The motorcycle-ride-tracker page's words in `locale`. */
export function motorcycleRideTrackerCopy(locale: Locale): MotorcycleRideTrackerCopy {
  return pickCopy(modules, locale);
}
