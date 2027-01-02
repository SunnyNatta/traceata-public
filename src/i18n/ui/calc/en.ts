// Words every calculator shares: durations, clock times past midnight, the unit label of a field and the GPX card.
// Used by src/lib/calc/format.ts, the calculator scripts and CalcField.astro.
import type { PluralForms } from '../../../lib/calc/words';

/** A clock time ({time}) that falls {n} days after the start day. */
const laterDay: PluralForms = { one: '{time} +{n} day', other: '{time} +{n} days' };

const ui = {
  duration: {
    /** Under an hour. {m} is whole minutes. */
    minutes: '{m} min',
    /** {h} hours and {mm} minutes, the minutes written with two digits (`5 h 05 min`). */
    hours: '{h} h {mm} min',
    /** From 24 hours: {d} days and {h} hours. */
    days: '{d} d {h} h',
    /** A day length of exactly {h} hours (`24 h` for the midnight sun, `0 h` for the polar night). */
    wholeHours: '{h} h',
  },
  laterDay,
  /** The screen-reader label of a field's unit picker; {label} is the field's label. */
  unitLabel: '{label} unit',
  file: {
    /** While a dropped file is read; {name} is its file name. */
    reading: 'Reading {name}…',
    /** Above the fields once a file filled them; {title} is the track's name. */
    from: 'From {title}',
    clear: 'Clear file',
    choose: 'Choose a GPX file',
    fine: 'Read on your device, never uploaded.',
  },
};

export type CalcUi = typeof ui;
export default ui;
