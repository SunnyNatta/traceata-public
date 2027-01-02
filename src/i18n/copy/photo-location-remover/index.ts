import { pickCopy } from '../../copy';
import type { Locale } from '../../locales';
import type { PhotoLocationRemoverCopy } from './en';

const modules = import.meta.glob<PhotoLocationRemoverCopy>(['./*.ts', '!./index.ts'], {
  eager: true,
  import: 'default',
});

export function photoLocationRemoverCopy(locale: Locale): PhotoLocationRemoverCopy {
  return pickCopy(modules, locale);
}
