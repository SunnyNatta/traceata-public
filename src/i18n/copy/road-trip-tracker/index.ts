import { pickCopy } from '../../copy';
import type { Locale } from '../../locales';
import type { RoadTripTrackerCopy } from './en';

const modules = import.meta.glob<RoadTripTrackerCopy>(['./*.ts', '!./index.ts'], { eager: true, import: 'default' });

/** The road-trip-tracker page's words in `locale`. */
export function roadTripTrackerCopy(locale: Locale): RoadTripTrackerCopy {
  return pickCopy(modules, locale);
}
