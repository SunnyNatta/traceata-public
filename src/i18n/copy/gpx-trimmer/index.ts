import { pickCopy } from '../../copy';
import type { Locale } from '../../locales';
import type { GpxTrimmerCopy } from './en';

const modules = import.meta.glob<GpxTrimmerCopy>(['./*.ts', '!./index.ts'], { eager: true, import: 'default' });

export function gpxTrimmerCopy(locale: Locale): GpxTrimmerCopy {
  return pickCopy(modules, locale);
}
