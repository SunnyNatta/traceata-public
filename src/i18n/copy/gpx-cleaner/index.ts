import { pickCopy } from '../../copy';
import type { Locale } from '../../locales';
import type { GpxCleanerCopy } from './en';

const modules = import.meta.glob<GpxCleanerCopy>(['./*.ts', '!./index.ts'], { eager: true, import: 'default' });

export function gpxCleanerCopy(locale: Locale): GpxCleanerCopy {
  return pickCopy(modules, locale);
}
