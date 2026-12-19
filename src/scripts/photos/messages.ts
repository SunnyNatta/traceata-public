// The words the photo tool shows for what the logic reports. The modules return codes and counts; the page
// shows these (skill i18n: one home for copy). Counts use `Intl` so a big number reads naturally.
import type { Admitted } from './rows';

const count = new Intl.NumberFormat('en');
const plural = new Intl.PluralRules('en');
const photos = (n: number) => (plural.select(n) === 'one' ? 'photo' : 'photos');

export type UnsupportedReason = 'heic' | 'unsupported' | 'damaged';

export function unsupportedNote(reason: UnsupportedReason): string {
  switch (reason) {
    case 'heic':
      return "HEIC photos can't be read yet. Share or export them as JPEG (on iPhone: Settings › Camera › Formats › Most Compatible, or share from Photos).";
    case 'unsupported':
      return 'Only JPEG photos are supported for now.';
    case 'damaged':
      return "This photo couldn't be read. It may be damaged.";
    default:
      return reason satisfies never;
  }
}

/** One message per thing that was left out: each photo over 50 MB, then the ones past 500. */
export function limitMessages(result: Admitted): string[] {
  const messages = result.tooBig.map((name) => `${name} is larger than 50 MB and was not added.`);
  if (result.tooMany > 0) {
    const verb = plural.select(result.tooMany) === 'one' ? 'was' : 'were';
    messages.push(
      `Only 500 photos can be checked at once. ${count.format(result.tooMany)} ${photos(result.tooMany)} ${verb} not added.`,
    );
  }
  return messages;
}

/** The summary line. `lead` is the part the page makes bold; with `none` the whole sentence is in `rest`. */
export function summaryText(total: number, located: number): { lead: string; rest: string; none: boolean } {
  if (located === 0) {
    return {
      lead: '',
      rest:
        total === 1
          ? 'This photo does not show where it was taken.'
          : `None of these ${count.format(total)} photos show where they were taken.`,
      none: true,
    };
  }
  return {
    lead: `${count.format(located)} of ${count.format(total)} ${photos(total)}`,
    rest: total === 1 ? ' shows where it was taken.' : ' show where they were taken.',
    none: false,
  };
}

export function cleanedMessage(made: number): string {
  const copies = plural.select(made) === 'one' ? 'copy' : 'copies';
  return `${count.format(made)} cleaned ${copies} made. Your original photos aren't changed.`;
}

export function downloadLabel(checked: number): string {
  if (checked === 0) return 'Download cleaned photos';
  return `Download ${count.format(checked)} cleaned ${photos(checked)}`;
}

export const TOO_BIG_MESSAGE =
  'These photos add up to more than 1 GB. Uncheck some to download them in smaller batches.';
export const SHARE_LIMIT_MESSAGE = 'Share up to 50 photos at once.';
export const SHARE_FAILED_MESSAGE = "The share sheet didn't open. Press Save or share again, or use Download.";
export const CLEAN_FAILED_MESSAGE = "Some photos couldn't be cleaned. They are marked in the list.";

/** `Cleaning 3 of 12 photos…`, while the copies are made. */
export function cleaningProgress(done: number, total: number): string {
  return `Cleaning ${count.format(done)} of ${count.format(total)} ${photos(total)}…`;
}

/** `Reading 40 of 300 photos…`, while the first 256 KB of each file is read. */
export function readingProgress(done: number, total: number): string {
  return `Reading ${count.format(done)} of ${count.format(total)} ${photos(total)}…`;
}
