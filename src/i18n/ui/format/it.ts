import type { PluralForms } from '../../../scripts/gpx/format';
import type { FormatUi } from './en';

const ui: FormatUi = {
  duration: {
    days: '{d} g {h} h',
    hours: '{h} h {m} min',
    minutes: '{m} min {s} s',
    seconds: '{s} s',
  },
  kicker: {
    undated: 'File {format}',
    dated: '{format} · {date}',
    edited: '{base} · Modificato ({steps})',
    steps: { one: '{n} passaggio', many: '{n} di passaggi', other: '{n} passaggi' } as PluralForms,
  },
  fileNames: {
    fallback: 'traccia',
    edited: 'modificato',
    split: 'diviso',
    day: 'giorno-{date}',
    part: 'parte-{n}',
  },
};

export default ui;
