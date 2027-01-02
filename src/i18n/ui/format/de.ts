import type { PluralForms } from '../../../scripts/gpx/format';
import type { FormatUi } from './en';

const ui: FormatUi = {
  duration: {
    days: '{d} d {h} h',
    hours: '{h} h {m} min',
    minutes: '{m} min {s} s',
    seconds: '{s} s',
  },
  kicker: {
    undated: '{format}-Datei',
    dated: '{format} · {date}',
    edited: '{base} · Bearbeitet ({steps})',
    steps: { one: '{n} Schritt', other: '{n} Schritte' } as PluralForms,
  },
  fileNames: {
    fallback: 'spur',
    edited: 'bearbeitet',
    split: 'aufgeteilt',
    day: 'tag-{date}',
    part: 'teil-{n}',
  },
};

export default ui;
