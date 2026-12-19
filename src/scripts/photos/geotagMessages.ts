// The words the Photos mode shows around geotagging (skill i18n: logic returns codes and counts, the page shows these).
const count = new Intl.NumberFormat('en');
const plural = new Intl.PluralRules('en');
const isOne = (n: number) => plural.select(n) === 'one';

/** The name part of the ZIP, for `outputFileName(title, GEOTAG_ARCHIVE_SUFFIX, 'zip')`. */
export const GEOTAG_ARCHIVE_SUFFIX = 'geotagged-photos';

export const GEOTAG_FAILED_MESSAGE = "Some photos couldn't be written. They are marked in the list.";

export function geotagLabel(checked: number): string {
  if (checked === 0) return 'Download geotagged photos';
  return `Download ${count.format(checked)} geotagged ${isOne(checked) ? 'photo' : 'photos'}`;
}

export function tooMuchDataNote(name: string): string {
  return `${name} has too much data to add a location to.`;
}

export function geotagDoneMessage(made: number): string {
  return `${count.format(made)} geotagged ${isOne(made) ? 'copy' : 'copies'} made. Your original photos aren't changed.`;
}

/** `Adding locations to 3 of 12 photos…`, while the copies are made. */
export function geotagProgress(done: number, total: number): string {
  return `Adding locations to ${count.format(done)} of ${count.format(total)} ${isOne(total) ? 'photo' : 'photos'}…`;
}

export function geotagFailedNote(name: string): string {
  return `${name} couldn't be read to add a location. It may be damaged.`;
}
