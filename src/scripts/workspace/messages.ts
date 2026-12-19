// What a failed read says, shared by the drop card and the Merge list (skill i18n: one home for each piece of copy).
import type { ViewerError } from '../gpx/read';

export type ReadFailure = ViewerError['reason'] | 'rejected';

export const READ_MESSAGES: Record<ReadFailure, string> = {
  'too-big': 'This file is larger than 100 MB, which is more than the viewer can open.',
  'not-gpx': "This doesn't look like a GPX file. Other formats aren't supported yet.",
  unreadable: "This GPX file couldn't be read. It may be damaged or cut short.",
  empty: 'This GPX file has no track, route or waypoints to show.',
  rejected: "This GPX file couldn't be read. It may be damaged or cut short.",
};
