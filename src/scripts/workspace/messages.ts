// What a failed read says, shared by the drop card, the toast and the Merge list (skill i18n: one home for each
// piece of copy). The reader returns a reason code; these are the words.
import { FORMAT_NAMES, type FormatId } from '../formats/types';
import type { ViewerError } from '../gpx/read';

export type ReadFailure = ViewerError['reason'] | 'rejected' | 'kmz-too-big' | 'kmz-unsupported';

const DAMAGED = "couldn't be read. It may be damaged or cut short.";

export const READ_MESSAGES: Record<ReadFailure, string> = {
  'too-big': 'This file is larger than 100 MB, which is more than the workspace can open.',
  'not-gpx': "This file isn't GPX, KML, KMZ, GeoJSON, TCX or CSV. FIT files can't be opened here yet.",
  unreadable: `This file ${DAMAGED}`,
  empty: 'This file has no tracks, routes or points to show.',
  rejected: `This file ${DAMAGED}`,
  'kmz-too-big': 'This KMZ unpacks to more than 100 MB, which is more than the workspace can open.',
  'kmz-unsupported': "This KMZ file uses a format that can't be opened here.",
};

/** The message for a failed read; a damaged file names its format when it is known ("This KML file couldn't…"). */
export function readMessage(reason: ReadFailure, format?: FormatId): string {
  if ((reason === 'unreadable' || reason === 'rejected') && format)
    return `This ${FORMAT_NAMES[format]} file ${DAMAGED}`;
  return READ_MESSAGES[reason];
}

/** Photos dropped on an empty workspace: nothing opens, because there is no track to put them on. */
export const PHOTOS_FIRST_MESSAGE = 'Open the GPX track first, then add the photos.';
