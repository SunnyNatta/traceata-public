// The fuel range calculator's words, used by src/lib/calc/fuelModel.ts, fuelLabels.ts, its page script and, through
// uiFor, the calculator's markup.
import type { PluralForms } from '../../../lib/calc/words';

/** The route's fuel stops; {n} is how many (never 0: that is `noStops`). */
const stops: PluralForms = { one: '{n} fuel stop', other: '{n} fuel stops' };

const ui = {
  /** Unit names in the unit pickers and after numbers. */
  tankUnits: { l: 'L', usgal: 'US gal', ukgal: 'UK gal' },
  consumptionUnits: { l100: 'L/100 km', kml: 'km/L', mpgus: 'mpg (US)', mpguk: 'mpg (UK)' },
  results: {
    /** A rounded range: {n} is the number, {unit} km or mi. */
    range: 'about {n} {unit}',
    noStops: 'No fuel stop needed',
    stops,
    /** The latest point to fill up at, like a kilometre post: {unit} is km or mi, {n} the distance. */
    by: 'by {unit} {n}',
    /** One line of the fill-up list: {index} is the stop's number, {by} the `by` text. */
    stop: 'Stop {index} · {by}',
    /** The map marker's accessible name; {by} is the `by` text. */
    marker: 'Fill up {by}',
  },
  fields: {
    /** {min} and {max} are numbers; {unit} is the unit chosen for the field. */
    tank: 'Enter a tank size between {min} and {max} {unit}.',
    consumption: 'Enter a consumption between {min} and {max} {unit}.',
    overTank: 'The reserve must be smaller than the tank.',
    reserveAmount: 'Enter a reserve amount in {unit}, smaller than the tank.',
    reservePercent: 'Enter a reserve between {min} and {max} %.',
    route: 'Enter a distance between {min} and {max} {unit}, or leave it empty.',
  },
  files: {
    'too-big': 'This file is over 100 MB, which is more than the calculator can read.',
    'not-gpx': "That doesn't look like a GPX file. Choose a .gpx file.",
    unreadable: "This file couldn't be read. It may be damaged.",
    empty: 'This file has no points in it.',
    'no-route': 'This file has no route in it, only single places.',
  },
  live: {
    invalid: 'Check the highlighted fields to see your range.',
    /** {range} is a `range` text. */
    full: 'Full-tank range {range}.',
    usable: 'Range before the reserve {range}.',
    /** {stops} is the number of stops in words. */
    stops: '{stops}.',
  },
};

export type FuelUi = typeof ui;
export default ui;
