import { pickCopy } from '../../copy';
import type { Locale } from '../../locales';
import type { WorkspaceCopy } from './en';

const modules = import.meta.glob<WorkspaceCopy>(['./*.ts', '!./index.ts'], { eager: true, import: 'default' });

/** The GPX workspace's markup words (and the drop card's) in `locale`. */
export function workspaceCopy(locale: Locale): WorkspaceCopy {
  return pickCopy(modules, locale);
}
