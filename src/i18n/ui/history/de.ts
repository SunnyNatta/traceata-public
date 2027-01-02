import type { HistoryUi, Plural } from './en';

const forms = (set: Plural): Plural => set;

const ui: HistoryUi = {
  failed: {
    'not-json': 'Diese Datei ist kein Export eines Standortverlaufs (sie ist kein JSON).',
    'unknown-shape':
      'Diese JSON-Datei ist kein Standortverlauf-Export, den dieser Viewer kennt. Er liest Timeline-Exporte aus der Google Maps App und Records.json aus Google Takeout.',
    'too-big': 'Diese Datei ist größer als 512 MB, mehr als der Viewer im Browser öffnen kann.',
    'out-of-memory':
      'Deinem Browser ist beim Lesen dieser Datei der Speicher ausgegangen. Versuche es an einem Computer mit mehr Arbeitsspeicher oder mit einem kleineren Export.',
  },
  reading: '{name} wird gelesen… {percent}',
  parsing: forms({ one: '{n} Eintrag wird ausgewertet…', other: '{n} Einträge werden ausgewertet…' }),
  skipped: forms({
    one: '{n} unbrauchbarer Eintrag wurde übersprungen.',
    other: '{n} unbrauchbare Einträge wurden übersprungen.',
  }),
  announce: forms({
    one: '{label} wird angezeigt: {distance}, {n} Land.',
    other: '{label} wird angezeigt: {distance}, {n} Länder.',
  }),
  everything: 'alles',
  range: '{from} – {to}',
  summary: '{name}: {range}',
  allYears: 'Alle',
  distance: '{value}\u00a0{unit}',
  dayDistance: '{value} {unit}',
  wayValue: '{distance} · {percent}',
  nights: forms({ one: '{n} Nacht', other: '{n} Nächte' }),
  factSeparator: ' · ',
  listSeparator: ', ',
  show: 'Zeigen',
  showLabel: '{dates} auf der Karte zeigen',
  save: 'Als GPX speichern',
  saveLabel: '{dates} als GPX speichern',
  making: 'GPX-Datei wird erstellt…',
  saved: '{name} gespeichert.',
  gpxFailed: 'Die GPX-Datei konnte nicht erstellt werden.',
  moves: {
    driving: 'Auto',
    walking: 'Zu Fuß',
    cycling: 'Rad',
    bus: 'Bus',
    rail: 'Zug, U-Bahn oder Tram',
    flying: 'Flugzeug',
    boat: 'Boot',
    running: 'Laufen',
    motorcycle: 'Motorrad',
    other: 'Sonstiges',
  },
  visits: {
    home: 'Zuhause',
    work: 'Arbeit',
    searched: 'Gesuchte Adresse',
    saved: 'Gespeicherter Ort',
    place: 'Ort',
  },
  day: {
    times: '{from}–{to}',
    visit: '{times} · Besuch · {label}',
    move: '{times} · {label}',
    moveWithDistance: '{times} · {label} · {distance}',
  },
  creator: 'Traceata Standortverlauf-Viewer',
  fileName: 'standortverlauf',
  map: {
    windowsHelp: 'Strg + Scrollen zoomt die Karte',
    macHelp: '\u2318 + Scrollen zoomt die Karte',
    mobileHelp: 'Verschieb die Karte mit zwei Fingern',
  },
};

export default ui;
