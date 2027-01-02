import { pickCopy } from '../../copy';
import type { Locale } from '../../locales';
import type { PrivacyCopy } from './en';

const modules = import.meta.glob<PrivacyCopy>(['./*.ts', '!./index.ts'], { eager: true, import: 'default' });

/** The privacy policy's words in `locale`. */
export function privacyCopy(locale: Locale): PrivacyCopy {
  return pickCopy(modules, locale);
}
