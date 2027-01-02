import { pickCopy } from '../../copy';
import type { Locale } from '../../locales';
import type { HikingTimeCalculatorCopy } from './en';

const modules = import.meta.glob<HikingTimeCalculatorCopy>(['./*.ts', '!./index.ts'], {
  eager: true,
  import: 'default',
});

export function hikingTimeCalculatorCopy(locale: Locale): HikingTimeCalculatorCopy {
  return pickCopy(modules, locale);
}
