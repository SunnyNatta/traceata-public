import { pickCopy } from '../../copy';
import type { Locale } from '../../locales';
import type { GpxConverterCopy } from './en';

const modules = import.meta.glob<GpxConverterCopy>(['./*.ts', '!./index.ts'], { eager: true, import: 'default' });

export function gpxConverterCopy(locale: Locale): GpxConverterCopy {
  return pickCopy(modules, locale);
}
