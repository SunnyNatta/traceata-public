// Words every calculator shares, in Brazilian Portuguese. See en.ts for where each is used.
import type { PluralForms } from '../../../lib/calc/words';
import type { CalcUi } from './en';

/** A clock time ({time}) that falls {n} days after the start day. */
const laterDay: PluralForms = {
  one: '{time} +{n} dia',
  many: '{time} +{n} de dias',
  other: '{time} +{n} dias',
};

const ui: CalcUi = {
  duration: {
    minutes: '{m} min',
    hours: '{h} h {mm} min',
    days: '{d} d {h} h',
    wholeHours: '{h} h',
  },
  laterDay,
  unitLabel: 'Unidade de {label}',
  file: {
    reading: 'Lendo {name}…',
    from: 'De {title}',
    clear: 'Limpar arquivo',
    choose: 'Escolher um arquivo GPX',
    fine: 'Lido no seu aparelho, nunca enviado.',
  },
};

export default ui;
