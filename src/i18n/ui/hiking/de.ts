import type { HikingUi } from './en';

const ui: HikingUi = {
  fields: {
    start: 'Gib eine Startzeit ein, etwa 08:00.',
    distance: 'Gib eine Strecke zwischen {min} und {max} {unit} ein.',
    climb: 'Gib einen Gesamtanstieg zwischen {min} und {max} {unit} ein.',
    descent: 'Gib einen Gesamtabstieg zwischen {min} und {max} {unit} ein.',
  },
  files: {
    'too-big': 'Diese Datei ist größer als 100 MB, mehr als der Rechner lesen kann.',
    'not-gpx': 'Das sieht nicht nach einer GPX-Datei aus. Wähle eine .gpx-Datei.',
    unreadable: 'Diese Datei konnte nicht gelesen werden. Sie ist vielleicht beschädigt.',
    empty: 'Diese Datei enthält keine Punkte.',
    'no-route': 'Diese Datei enthält keine Strecke zum Gehen, nur einzelne Orte.',
  },
  noElevation: 'Diese Datei hat keine Höhendaten, gib den Anstieg also selbst ein.',
  live: {
    invalid: 'Prüfe die markierten Felder, um deine Zeit zu sehen.',
    result: 'Naismith: {moving} in Bewegung, {total} mit Pausen, zurück um {back}.',
  },
};

export default ui;
