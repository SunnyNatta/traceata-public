import type { PluralForms } from '../../../lib/calc/words';
import type { CalcUi } from './en';

const laterDay: PluralForms = {
  one: '{time} +{n} den',
  few: '{time} +{n} dny',
  many: '{time} +{n} dne',
  other: '{time} +{n} dní',
};

const ui: CalcUi = {
  duration: {
    minutes: '{m} min',
    hours: '{h} h {mm} min',
    days: '{d} d {h} h',
    wholeHours: '{h} h',
  },
  laterDay,
  unitLabel: 'Jednotka: {label}',
  file: {
    reading: 'Načítá se {name}…',
    from: 'Ze souboru {title}',
    clear: 'Odebrat soubor',
    choose: 'Vybrat soubor GPX',
    fine: 'Čte se ve tvém zařízení, nikdy se nenahrává.',
  },
};

export default ui;
