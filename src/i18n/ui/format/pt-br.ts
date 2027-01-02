import type { PluralForms } from '../../../scripts/gpx/format';
import type { FormatUi } from './en';

// Small words shared by every tool that shows a track, in Brazilian Portuguese. See en.ts for where each is used.
const ui: FormatUi = {
  duration: {
    days: '{d} d {h} h',
    hours: '{h} h {m} min',
    minutes: '{m} min {s} s',
    seconds: '{s} s',
  },
  kicker: {
    undated: 'Arquivo {format}',
    dated: '{format} · {date}',
    edited: '{base} · Editado ({steps})',
    steps: { one: '{n} alteração', many: '{n} de alterações', other: '{n} alterações' } as PluralForms,
  },
  fileNames: {
    fallback: 'trilha',
    edited: 'editado',
    split: 'dividido',
    day: 'dia-{date}',
    part: 'parte-{n}',
  },
};

export default ui;
