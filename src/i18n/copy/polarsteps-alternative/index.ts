import { pickCopy } from '../../copy';
import type { Locale } from '../../locales';
import type { PolarstepsAlternativeCopy } from './en';

const modules = import.meta.glob<PolarstepsAlternativeCopy>(['./*.ts', '!./index.ts'], {
  eager: true,
  import: 'default',
});

/** The words of the Polarsteps alternative page in `locale`. */
export function polarstepsAlternativeCopy(locale: Locale): PolarstepsAlternativeCopy {
  return pickCopy(modules, locale);
}
