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
    undated: 'Soubor {format}',
    dated: '{format} · {date}',
    edited: '{base} · Upraveno ({steps})',
    steps: { one: '{n} krok', few: '{n} kroky', many: '{n} kroku', other: '{n} kroků' } as PluralForms,
  },
  fileNames: {
    fallback: 'stopa',
    edited: 'upraveno',
    split: 'rozdeleno',
    day: 'den-{date}',
    part: 'cast-{n}',
  },
};

export default ui;
