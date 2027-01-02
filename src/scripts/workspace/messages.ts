// What a failed read says, shared by the drop card, the toast and the Merge list (skill i18n: one home for each
// piece of copy). The reader returns a reason code; the words are in src/i18n/ui/workspace/.
import { fill } from '../../i18n/copy';
import { ui } from '../../i18n/ui/workspace';
import { FORMAT_NAMES, type FormatId } from '../formats/types';
import type { ViewerError } from '../gpx/read';

export type ReadFailure = ViewerError['reason'] | 'rejected' | 'kmz-too-big' | 'kmz-unsupported';

const words = ui.read;

export const READ_MESSAGES: Record<ReadFailure, string> = {
  'too-big': words['too-big'],
  'not-gpx': words['not-gpx'],
  unreadable: words.damaged,
  empty: words.empty,
  rejected: words.damaged,
  'kmz-too-big': words['kmz-too-big'],
  'kmz-unsupported': words['kmz-unsupported'],
};

/** The message for a failed read; a damaged file names its format when it is known ("This KML file couldn't…"). */
export function readMessage(reason: ReadFailure, format?: FormatId): string {
  if ((reason === 'unreadable' || reason === 'rejected') && format)
    return fill(words.damagedFormat, { format: FORMAT_NAMES[format] });
  return READ_MESSAGES[reason];
}

/** Photos dropped on an empty workspace: nothing opens, because there is no track to put them on. */
export const PHOTOS_FIRST_MESSAGE = words.photosFirst;
