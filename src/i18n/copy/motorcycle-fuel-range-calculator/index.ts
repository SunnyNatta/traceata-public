import { pickCopy } from '../../copy';
import type { Locale } from '../../locales';
import type { MotorcycleFuelRangeCalculatorCopy } from './en';

const modules = import.meta.glob<MotorcycleFuelRangeCalculatorCopy>(['./*.ts', '!./index.ts'], {
  eager: true,
  import: 'default',
});

export function motorcycleFuelRangeCalculatorCopy(locale: Locale): MotorcycleFuelRangeCalculatorCopy {
  return pickCopy(modules, locale);
}
