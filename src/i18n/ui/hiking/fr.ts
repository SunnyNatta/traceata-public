import type { HikingUi } from './en';

// The hiking time calculator's words, in French.
const ui: HikingUi = {
  fields: {
    start: 'Saisissez une heure de départ, par exemple 08:00.',
    distance: 'Saisissez une distance entre {min} et {max} {unit}.',
    climb: 'Saisissez un dénivelé positif total entre {min} et {max} {unit}.',
    descent: 'Saisissez un dénivelé négatif total entre {min} et {max} {unit}.',
  },
  files: {
    'too-big': 'Ce fichier dépasse 100 MB, c’est plus que ce que le calculateur peut lire.',
    'not-gpx': 'Ce fichier ne ressemble pas à un fichier GPX. Choisissez un fichier .gpx.',
    unreadable: 'Impossible de lire ce fichier. Il est peut-être endommagé.',
    empty: 'Ce fichier ne contient aucun point.',
    'no-route': 'Ce fichier ne contient pas d’itinéraire à parcourir, seulement des lieux isolés.',
  },
  noElevation: 'Ce fichier n’a pas d’altitude\u00a0: saisissez le dénivelé à la main.',
  live: {
    invalid: 'Vérifiez les champs en surbrillance pour voir votre temps.',
    result: 'Naismith\u00a0: {moving} en mouvement, {total} avec les pauses, retour à {back}.',
  },
};

export default ui;
