import { pickCopy } from '../../copy';
import type { Locale } from '../../locales';
import type { PaceSpeedConverterCopy } from './en';

const modules = import.meta.glob<PaceSpeedConverterCopy>(['./*.ts', '!./index.ts'], { eager: true, import: 'default' });

export function paceSpeedConverterCopy(locale: Locale): PaceSpeedConverterCopy {
  return pickCopy(modules, locale);
}
