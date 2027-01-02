import type { PluralForms } from '../../../lib/calc/words';
import type { CalcUi } from './en';

const laterDay: PluralForms = { one: '{time} +{n} Tag', other: '{time} +{n} Tage' };

const ui: CalcUi = {
  duration: {
    minutes: '{m} min',
    hours: '{h} h {mm} min',
    days: '{d} d {h} h',
    wholeHours: '{h} h',
  },
  laterDay,
  unitLabel: 'Einheit für {label}',
  file: {
    reading: '{name} wird gelesen…',
    from: 'Aus {title}',
    clear: 'Datei entfernen',
    choose: 'GPX-Datei wählen',
    fine: 'Wird auf deinem Gerät gelesen, nie hochgeladen.',
  },
};

export default ui;
