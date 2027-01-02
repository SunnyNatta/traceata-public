import { pickCopy } from '../../copy';
import type { Locale } from '../../locales';
import type { MediaCopy } from './en';

const modules = import.meta.glob<MediaCopy>(['./*.ts', '!./index.ts'], { eager: true, import: 'default' });

/** The media components' words (ExampleVideo) in `locale`. */
export function mediaCopy(locale: Locale): MediaCopy {
  return pickCopy(modules, locale);
}
