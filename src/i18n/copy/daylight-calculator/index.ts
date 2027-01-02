import { pickCopy } from '../../copy';
import type { Locale } from '../../locales';
import type { DaylightCalculatorCopy } from './en';

const modules = import.meta.glob<DaylightCalculatorCopy>(['./*.ts', '!./index.ts'], { eager: true, import: 'default' });

export function daylightCalculatorCopy(locale: Locale): DaylightCalculatorCopy {
  return pickCopy(modules, locale);
}
