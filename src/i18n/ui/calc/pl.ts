import type { PluralForms } from '../../../lib/calc/words';
import type { CalcUi } from './en';

const laterDay: PluralForms = {
  one: '{time} +{n} dzień',
  few: '{time} +{n} dni',
  many: '{time} +{n} dni',
  other: '{time} +{n} dnia',
};

const ui: CalcUi = {
  duration: {
    minutes: '{m} min',
    hours: '{h} h {mm} min',
    days: '{d} d {h} h',
    wholeHours: '{h} h',
  },
  laterDay,
  unitLabel: 'Jednostka: {label}',
  file: {
    reading: 'Odczytywanie pliku: {name}…',
    from: 'Z pliku: {title}',
    clear: 'Usuń plik',
    choose: 'Wybierz plik GPX',
    fine: 'Odczyt na Twoim urządzeniu, nic nie jest przesyłane.',
  },
};

export default ui;
