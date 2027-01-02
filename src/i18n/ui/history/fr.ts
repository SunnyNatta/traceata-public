import type { HistoryUi, Plural } from './en';

// The location history viewer's words, in French.

/** Types a set of forms as `Plural`. */
const forms = (set: Plural): Plural => set;

const ui: HistoryUi = {
  failed: {
    'not-json': 'Ce fichier n’est pas un export d’historique des positions (ce n’est pas du JSON).',
    'unknown-shape':
      'Ce fichier JSON n’est pas un export d’historique des positions que ce visualiseur connaît. Il lit les exports Timeline de l’app Google Maps et le fichier Records.json de Google Takeout.',
    'too-big': 'Ce fichier dépasse 512 MB, c’est plus que ce que le visualiseur peut ouvrir dans un navigateur.',
    'out-of-memory':
      'Votre navigateur a manqué de mémoire en lisant ce fichier. Essayez un ordinateur avec plus de mémoire, ou un export plus petit.',
  },
  reading: 'Lecture de {name}… {percent}',
  parsing: forms({
    one: 'Analyse de {n} enregistrement…',
    many: 'Analyse de {n} d’enregistrements…',
    other: 'Analyse de {n} enregistrements…',
  }),
  skipped: forms({
    one: '{n} enregistrement inutilisable a été ignoré.',
    many: '{n} d’enregistrements inutilisables ont été ignorés.',
    other: '{n} enregistrements inutilisables ont été ignorés.',
  }),
  announce: forms({
    one: 'Période affichée\u00a0: {label}, {distance}, {n} pays.',
    many: 'Période affichée\u00a0: {label}, {distance}, {n} de pays.',
    other: 'Période affichée\u00a0: {label}, {distance}, {n} pays.',
  }),
  everything: 'tout',
  range: '{from} – {to}',
  summary: '{name}\u00a0: {range}',
  allYears: 'Tout',
  distance: '{value}\u00a0{unit}',
  dayDistance: '{value} {unit}',
  wayValue: '{distance} · {percent}',
  nights: forms({ one: '{n} nuit', many: '{n} de nuits', other: '{n} nuits' }),
  factSeparator: ' · ',
  listSeparator: ', ',
  show: 'Afficher',
  showLabel: 'Afficher {dates} sur la carte',
  save: 'Enregistrer en GPX',
  saveLabel: 'Enregistrer {dates} en GPX',
  making: 'Création du fichier GPX…',
  saved: '{name} enregistré.',
  gpxFailed: 'Le fichier GPX n’a pas pu être créé.',
  moves: {
    driving: 'Voiture',
    walking: 'Marche',
    cycling: 'Vélo',
    bus: 'Bus',
    rail: 'Train, métro ou tram',
    flying: 'Avion',
    boat: 'Bateau',
    running: 'Course à pied',
    motorcycle: 'Moto',
    other: 'Autre',
  },
  visits: {
    home: 'Domicile',
    work: 'Travail',
    searched: 'Adresse recherchée',
    saved: 'Lieu enregistré',
    place: 'Lieu',
  },
  day: {
    times: '{from}–{to}',
    visit: '{times} · Visite · {label}',
    move: '{times} · {label}',
    moveWithDistance: '{times} · {label} · {distance}',
  },
  creator: 'Visualiseur d’historique des positions Traceata',
  fileName: 'historique-positions',
  map: {
    windowsHelp: 'Utilisez Ctrl + molette pour zoomer sur la carte',
    macHelp: 'Utilisez \u2318 + défilement pour zoomer sur la carte',
    mobileHelp: 'Utilisez deux doigts pour déplacer la carte',
  },
};

export default ui;
