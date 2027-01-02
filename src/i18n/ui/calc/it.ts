import type { PluralForms } from '../../../lib/calc/words';
import type { CalcUi } from './en';

const laterDay: PluralForms = {
  one: '{time} +{n} giorno',
  many: '{time} +{n} di giorni',
  other: '{time} +{n} giorni',
};

const ui: CalcUi = {
  duration: {
    minutes: '{m} min',
    hours: '{h} h {mm} min',
    days: '{d} g {h} h',
    wholeHours: '{h} h',
  },
  laterDay,
  unitLabel: 'Unità di {label}',
  file: {
    reading: 'Lettura di {name}…',
    from: 'Da {title}',
    clear: 'Rimuovi file',
    choose: 'Scegli un file GPX',
    fine: 'Letto sul tuo dispositivo, mai caricato.',
  },
};

export default ui;
