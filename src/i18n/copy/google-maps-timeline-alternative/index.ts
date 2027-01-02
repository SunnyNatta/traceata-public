import { pickCopy } from '../../copy';
import type { Locale } from '../../locales';
import type { GoogleMapsTimelineAlternativeCopy } from './en';

const modules = import.meta.glob<GoogleMapsTimelineAlternativeCopy>(['./*.ts', '!./index.ts'], {
  eager: true,
  import: 'default',
});

/** The words of the Google Maps Timeline alternative page in `locale`. */
export function googleMapsTimelineAlternativeCopy(locale: Locale): GoogleMapsTimelineAlternativeCopy {
  return pickCopy(modules, locale);
}
