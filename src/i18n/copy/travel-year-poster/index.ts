import { pickCopy } from '../../copy';
import type { Locale } from '../../locales';
import type { TravelYearPosterCopy } from './en';

const modules = import.meta.glob<TravelYearPosterCopy>(['./*.ts', '!./index.ts'], { eager: true, import: 'default' });

export function travelYearPosterCopy(locale: Locale): TravelYearPosterCopy {
  return pickCopy(modules, locale);
}
