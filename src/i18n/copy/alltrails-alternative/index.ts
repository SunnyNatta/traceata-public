import { pickCopy } from '../../copy';
import type { Locale } from '../../locales';
import type { AllTrailsAlternativeCopy } from './en';

const modules = import.meta.glob<AllTrailsAlternativeCopy>(['./*.ts', '!./index.ts'], {
  eager: true,
  import: 'default',
});

/** The words of the AllTrails alternative page in `locale`. */
export function alltrailsAlternativeCopy(locale: Locale): AllTrailsAlternativeCopy {
  return pickCopy(modules, locale);
}
