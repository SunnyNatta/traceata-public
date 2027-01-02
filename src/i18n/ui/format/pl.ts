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
    undated: 'Plik {format}',
    dated: '{format} · {date}',
    edited: '{base} · Edytowano ({steps})',
    steps: { one: '{n} krok', few: '{n} kroki', many: '{n} kroków', other: '{n} kroku' } as PluralForms,
  },
  fileNames: {
    fallback: 'slad',
    edited: 'edytowany',
    split: 'podzielony',
    day: 'dzien-{date}',
    part: 'czesc-{n}',
  },
};

export default ui;
