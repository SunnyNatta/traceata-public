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
    undated: '{format}ファイル',
    dated: '{format} · {date}',
    edited: '{base} · 編集済み（{steps}）',
    steps: { other: '{n}ステップ' } as PluralForms,
  },
  fileNames: {
    fallback: 'トラック',
    edited: '編集済み',
    split: '分割',
    day: '{date}',
    part: 'パート{n}',
  },
};

export default ui;
