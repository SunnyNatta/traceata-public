// The fuel range calculator's words, in French.
import type { PluralForms } from '../../../lib/calc/words';
import type { FuelUi } from './en';

/** The route's fuel stops; {n} is how many (never 0: that is `noStops`). */
const stops: PluralForms = { one: '{n} plein', many: '{n} de pleins', other: '{n} pleins' };

const ui: FuelUi = {
  tankUnits: { l: 'L', usgal: 'gal US', ukgal: 'gal UK' },
  consumptionUnits: { l100: 'L/100 km', kml: 'km/L', mpgus: 'mpg (US)', mpguk: 'mpg (UK)' },
  results: {
    range: 'environ {n} {unit}',
    noStops: 'Aucun plein nécessaire',
    stops,
    by: 'avant le {unit} {n}',
    stop: 'Plein {index} · {by}',
    marker: 'Faire le plein {by}',
  },
  fields: {
    tank: 'Saisissez une capacité de réservoir entre {min} et {max} {unit}.',
    consumption: 'Saisissez une consommation entre {min} et {max} {unit}.',
    overTank: 'La réserve doit être inférieure à la capacité du réservoir.',
    reserveAmount: 'Saisissez une réserve en {unit}, inférieure à la capacité du réservoir.',
    reservePercent: 'Saisissez une réserve entre {min} et {max} %.',
    route: 'Saisissez une distance entre {min} et {max} {unit}, ou laissez le champ vide.',
  },
  files: {
    'too-big': 'Ce fichier dépasse 100 MB, c’est plus que ce que le calculateur peut lire.',
    'not-gpx': 'Ce fichier ne ressemble pas à un fichier GPX. Choisissez un fichier .gpx.',
    unreadable: 'Impossible de lire ce fichier. Il est peut-être endommagé.',
    empty: 'Ce fichier ne contient aucun point.',
    'no-route': 'Ce fichier ne contient pas d’itinéraire, seulement des lieux isolés.',
  },
  live: {
    invalid: 'Vérifiez les champs en surbrillance pour voir votre autonomie.',
    full: 'Autonomie avec un plein\u00a0: {range}.',
    usable: 'Autonomie avant la réserve\u00a0: {range}.',
    stops: '{stops}.',
  },
};

export default ui;
