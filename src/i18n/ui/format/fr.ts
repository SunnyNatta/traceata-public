import type { PluralForms } from '../../../scripts/gpx/format';
import type { FormatUi } from './en';

// Small words shared by every tool that shows a track, in French. See en.ts for where each is used.
const ui: FormatUi = {
  duration: {
    days: '{d} j {h} h',
    hours: '{h} h {m} min',
    minutes: '{m} min {s} s',
    seconds: '{s} s',
  },
  kicker: {
    undated: 'Fichier {format}',
    dated: '{format} · {date}',
    edited: '{base} · Modifié ({steps})',
    steps: { one: '{n} étape', many: '{n} d’étapes', other: '{n} étapes' } as PluralForms,
  },
  fileNames: {
    fallback: 'trace',
    edited: 'modifié',
    split: 'divisé',
    day: 'jour-{date}',
    part: 'partie-{n}',
  },
};

export default ui;
