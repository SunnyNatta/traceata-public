import { pickCopy } from '../../copy';
import type { Locale } from '../../locales';
import type { StravaAlternativeCopy } from './en';

const modules = import.meta.glob<StravaAlternativeCopy>(['./*.ts', '!./index.ts'], { eager: true, import: 'default' });

/** The words of the Strava alternative page in `locale`. */
export function stravaAlternativeCopy(locale: Locale): StravaAlternativeCopy {
  return pickCopy(modules, locale);
}
