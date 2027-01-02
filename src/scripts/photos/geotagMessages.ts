// The words the Photos mode shows around geotagging (skill i18n: logic returns codes and counts, the page shows these;
// the words are in src/i18n/ui/photos/).
import { fill } from '../../i18n/copy';
import { intlTag } from '../../i18n/ui';
import { ui } from '../../i18n/ui/photos';
import { plural } from '../../lib/calc/words';

const LOCALE = intlTag();
const count = new Intl.NumberFormat(LOCALE);
const words = ui.geotag;

/** The name part of the ZIP, for `outputFileName(title, GEOTAG_ARCHIVE_SUFFIX, 'zip')`. */
export const GEOTAG_ARCHIVE_SUFFIX = words.archiveSuffix;

export const GEOTAG_FAILED_MESSAGE = words.failed;

export function geotagLabel(checked: number): string {
  if (checked === 0) return words.download.empty;
  return fill(plural(words.download.count, checked, LOCALE), { n: count.format(checked) });
}

export function tooMuchDataNote(name: string): string {
  return fill(words.tooMuchData, { name });
}

export function geotagDoneMessage(made: number): string {
  return fill(plural(words.done, made, LOCALE), { n: count.format(made) });
}

/** `Adding locations to 3 of 12 photos…`, while the copies are made. */
export function geotagProgress(done: number, total: number): string {
  return fill(plural(words.progress, total, LOCALE), { done: count.format(done), total: count.format(total) });
}

export function geotagFailedNote(name: string): string {
  return fill(words.failedNote, { name });
}
