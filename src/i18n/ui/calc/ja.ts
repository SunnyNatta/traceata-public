import type { PluralForms } from '../../../lib/calc/words';
import type { CalcUi } from './en';

const laterDay: PluralForms = { other: '{time} +{n}日' };

const ui: CalcUi = {
  duration: {
    minutes: '{m} min',
    hours: '{h} h {mm} min',
    days: '{d} d {h} h',
    wholeHours: '{h} h',
  },
  laterDay,
  unitLabel: '{label}の単位',
  file: {
    reading: '{name}を読み込み中…',
    from: '{title}から',
    clear: 'ファイルを消去',
    choose: 'GPXファイルを選択',
    fine: 'お使いの端末で読み込み、アップロードはしません。',
  },
};

export default ui;
