import type { PluralForms } from '../../../lib/calc/words';
import type { CalcUi } from './en';

const laterDay: PluralForms = {
  one: '{time} +{n} día',
  many: '{time} +{n} de días',
  other: '{time} +{n} días',
};

const ui: CalcUi = {
  duration: {
    minutes: '{m} min',
    hours: '{h} h {mm} min',
    days: '{d} d {h} h',
    wholeHours: '{h} h',
  },
  laterDay,
  unitLabel: 'Unidad de {label}',
  file: {
    reading: 'Leyendo {name}…',
    from: 'De {title}',
    clear: 'Quitar archivo',
    choose: 'Elegir un archivo GPX',
    fine: 'Se lee en tu dispositivo, nunca se sube.',
  },
};

export default ui;
