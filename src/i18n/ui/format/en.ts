import type { PluralForms } from '../../../scripts/gpx/format';

// Small words shared by every tool that shows a track: units of time and the panel kicker (src/scripts/gpx/format.ts),
// and the words in downloaded file names (src/scripts/tools/fileName.ts and its callers).
const ui = {
  /** A duration: `{d}` days, `{h}` hours, `{m}` minutes, `{s}` seconds (minutes and seconds are padded to two digits). */
  duration: {
    days: '{d} d {h} h',
    hours: '{h} h {m} min',
    minutes: '{m} min {s} s',
    seconds: '{s} s',
  },
  kicker: {
    /** `{format}` is a file format's name (GPX, KML). */
    undated: '{format} file',
    dated: '{format} · {date}',
    /** `{base}` is the line above; `{steps}` is one of the `steps` forms. */
    edited: '{base} · Edited ({steps})',
    steps: { one: '{n} step', other: '{n} steps' } as PluralForms,
  },
  /** Words added to downloaded file names (`Ride-edited.gpx`): lower case, no spaces or slashes. */
  fileNames: {
    /** The name used when the opened file's name is empty. */
    fallback: 'track',
    edited: 'edited',
    split: 'split',
    /** A split part's file: `{date}` is the day as 2026-05-14, `{n}` the part's number as 03. */
    day: 'day-{date}',
    part: 'part-{n}',
  },
};

export type FormatUi = typeof ui;
export default ui;
