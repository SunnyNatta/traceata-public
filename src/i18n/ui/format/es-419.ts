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
    undated: 'Archivo {format}',
    dated: '{format} · {date}',
    edited: '{base} · Editado ({steps})',
    steps: { one: '{n} paso', many: '{n} de pasos', other: '{n} pasos' } as PluralForms,
  },
  fileNames: {
    fallback: 'track',
    edited: 'editado',
    split: 'dividido',
    day: 'dia-{date}',
    part: 'parte-{n}',
  },
};

export default ui;
