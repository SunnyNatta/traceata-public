// Words every calculator shares, in French. See en.ts for where each is used.
import type { PluralForms } from '../../../lib/calc/words';
import type { CalcUi } from './en';

/** A clock time ({time}) that falls {n} days after the start day. */
const laterDay: PluralForms = {
  one: '{time} +{n} jour',
  many: '{time} +{n} de jours',
  other: '{time} +{n} jours',
};

const ui: CalcUi = {
  duration: {
    minutes: '{m} min',
    hours: '{h} h {mm} min',
    days: '{d} j {h} h',
    wholeHours: '{h} h',
  },
  laterDay,
  unitLabel: 'Unité de {label}',
  file: {
    reading: 'Lecture de {name}…',
    from: 'D’après {title}',
    clear: 'Retirer le fichier',
    choose: 'Choisir un fichier GPX',
    fine: 'Lu sur votre appareil, jamais envoyé.',
  },
};

export default ui;
