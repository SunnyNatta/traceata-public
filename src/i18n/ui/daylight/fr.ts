import type { DaylightUi } from './en';

// The daylight calculator's words, in French. Clock times are placed with {time}, {start}, {end} and the like.
const ui: DaylightUi = {
  none: 'N’a pas lieu ce jour-là',
  waiting: 'Choisissez un lieu pour voir les heures de jour.',
  fixFields: 'Corrigez les champs en surbrillance pour voir les heures de jour.',
  fields: {
    lat: {
      empty: 'Saisissez une latitude, ou utilisez la carte.',
      invalid: 'Saisissez une latitude entre -90 et 90, par exemple 48.8584 ou 48.8584 N.',
    },
    lon: {
      empty: 'Saisissez une longitude, ou utilisez la carte.',
      invalid: 'Saisissez une longitude entre -180 et 180, par exemple 2.2945 ou 2.2945 E.',
    },
    date: { empty: 'Choisissez une date.', invalid: 'Choisissez une date entre 1900 et 2100.' },
  },
  geo: {
    denied: 'L’accès à la position n’a pas été autorisé. Saisissez les coordonnées ou choisissez le lieu sur la carte.',
    unavailable: 'Votre position est introuvable. Saisissez les coordonnées ou choisissez le lieu sur la carte.',
  },
  files: {
    'too-big': 'Ce fichier dépasse 100 MB. Choisissez un GPX plus petit.',
    'not-gpx': 'Ce fichier ne ressemble pas à un fichier GPX. Choisissez un fichier .gpx.',
    unreadable: 'Impossible de lire ce fichier. Essayez un autre GPX.',
    empty: 'Ce GPX ne contient aucun point.',
    'no-points': 'Ce GPX ne contient aucun point de départ.',
  },
  zoneHint: 'Ce fuseau horaire semble loin du lieu. Est-ce le bon\u202f?',
  polar: {
    day: 'Le soleil ne se couche pas ce jour-là (soleil de minuit).',
    night: 'Le soleil ne se lève pas ce jour-là (nuit polaire).',
  },
  times: {
    nextDay: '{time} (lendemain)',
    previousDay: '{time} (veille)',
    span: '{start}–{end}',
    twilight: 'Premières lueurs {first} · Dernières lueurs {last}',
    pair: 'Matin {morning} · Soir {evening}',
  },
  back: {
    waiting: 'Saisissez une heure de départ et la durée de votre sortie.',
    badStart: 'Saisissez une heure de départ, par exemple 08:30.',
    badDuration: 'Saisissez la durée de votre sortie en heures et minutes, par exemple 5:30, jusqu’à 48 heures.',
    noDark: 'Il ne fait pas assez sombre ce jour-là pour qu’il y ait des dernières lueurs.',
    noLight: 'Il n’y a pas de jour ce jour-là, donc pas de dernières lueurs.',
    noPlace: 'Choisissez d’abord un lieu.',
    atLastLight: 'Retour à {back}, pile aux dernières lueurs ({last}).',
    before: 'Retour à {back}, {margin} avant les dernières lueurs ({last}).',
    after: 'Retour à {back}, {margin} après les dernières lueurs. Partez avant {latest} pour rentrer de jour.',
  },
  year: {
    noSunrise: 'Pas de lever',
    noSunset: 'Pas de coucher',
    caption: 'Lever et coucher du soleil et durée du jour le 1er et le 15 de chaque mois de {year}, fuseau {zone}',
  },
  zones: {
    other: 'Autres',
    device: 'Cet appareil ({zone})',
    file: 'D’après le fichier ({offset})',
  },
  live: {
    sunrise: 'Lever du soleil {time}.',
    sunset: 'Coucher du soleil {time}.',
    civil: 'Crépuscule civil {times}.',
  },
  chosenPlace: 'Le lieu choisi',
  fromFile: {
    line: '{from}\u00a0: {details}.',
    separator: ', ',
    start: 'commence au premier point',
    date: 'le {date}',
    offset: '{offset} (d’après le fichier)',
  },
};

export default ui;
