// The words the photo tool shows for what the logic reports. The modules return codes and counts; the page
// shows these (skill i18n: one home for copy, in src/i18n/ui/photos/). Counts use `Intl` so a big number reads naturally.
import { fill } from '../../i18n/copy';
import { intlTag } from '../../i18n/ui';
import { ui } from '../../i18n/ui/photos';
import { plural } from '../../lib/calc/words';
import type { Admitted } from './rows';

const LOCALE = intlTag();
const count = new Intl.NumberFormat(LOCALE);
const words = ui.messages;

export type UnsupportedReason = 'heic' | 'unsupported' | 'damaged';

export function unsupportedNote(reason: UnsupportedReason): string {
  switch (reason) {
    case 'heic':
    case 'unsupported':
    case 'damaged':
      return words.unsupported[reason];
    default:
      return reason satisfies never;
  }
}

/** One message per thing that was left out: each photo over 50 MB, then the ones past 500. */
export function limitMessages(result: Admitted): string[] {
  const messages = result.tooBig.map((name) => fill(words.tooBig, { name }));
  if (result.tooMany > 0) {
    messages.push(fill(plural(words.tooMany, result.tooMany, LOCALE), { n: count.format(result.tooMany) }));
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
          ? words.summary.noneOne
          : fill(plural(words.summary.noneMany, total, LOCALE), { n: count.format(total) }),
      none: true,
    };
  }
  return {
    lead: fill(plural(words.summary.lead, total, LOCALE), {
      located: count.format(located),
      total: count.format(total),
    }),
    rest: plural(words.summary.rest, total, LOCALE),
    none: false,
  };
}

export function cleanedMessage(made: number): string {
  return fill(plural(words.cleaned, made, LOCALE), { n: count.format(made) });
}

export function downloadLabel(checked: number): string {
  if (checked === 0) return words.download.empty;
  return fill(plural(words.download.count, checked, LOCALE), { n: count.format(checked) });
}

export const TOO_BIG_MESSAGE = words.tooBigBatch;
export const SHARE_LIMIT_MESSAGE = words.shareLimit;
export const SHARE_FAILED_MESSAGE = words.shareFailed;
export const CLEAN_FAILED_MESSAGE = words.cleanFailed;

/** `Cleaning 3 of 12 photos…`, while the copies are made. */
export function cleaningProgress(done: number, total: number): string {
  return fill(plural(words.cleaning, total, LOCALE), { done: count.format(done), total: count.format(total) });
}

/** `Reading 40 of 300 photos…`, while the first 256 KB of each file is read. */
export function readingProgress(done: number, total: number): string {
  return fill(plural(words.reading, total, LOCALE), { done: count.format(done), total: count.format(total) });
}
