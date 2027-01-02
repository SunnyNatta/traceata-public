import type { HistoryUi, Plural } from './en';

const forms = (set: Plural): Plural => set;

const ui: HistoryUi = {
  failed: {
    'not-json': 'Questo file non è un’esportazione della cronologia delle posizioni (non è JSON).',
    'unknown-shape':
      'Questo file JSON non è un’esportazione della cronologia delle posizioni che questo visualizzatore conosce. Legge le esportazioni della Timeline dall’app Google Maps e Records.json da Google Takeout.',
    'too-big': 'Questo file supera i 512 MB, più di quanto il visualizzatore possa aprire in un browser.',
    'out-of-memory':
      'Il browser ha esaurito la memoria leggendo questo file. Prova su un computer con più memoria o con un’esportazione più piccola.',
  },
  reading: 'Lettura di {name}… {percent}',
  parsing: forms({
    one: 'Elaborazione di {n} record…',
    many: 'Elaborazione di {n} di record…',
    other: 'Elaborazione di {n} record…',
  }),
  skipped: forms({
    one: '{n} record inutilizzabile è stato saltato.',
    many: '{n} di record inutilizzabili sono stati saltati.',
    other: '{n} record inutilizzabili sono stati saltati.',
  }),
  announce: forms({
    one: 'Ora mostra {label}: {distance}, {n} Paese.',
    many: 'Ora mostra {label}: {distance}, {n} di Paesi.',
    other: 'Ora mostra {label}: {distance}, {n} Paesi.',
  }),
  everything: 'tutto',
  range: '{from} – {to}',
  summary: '{name}: {range}',
  allYears: 'Tutti',
  distance: '{value}\u00a0{unit}',
  dayDistance: '{value} {unit}',
  wayValue: '{distance} · {percent}',
  nights: forms({ one: '{n} notte', many: '{n} di notti', other: '{n} notti' }),
  factSeparator: ' · ',
  listSeparator: ', ',
  show: 'Mostra',
  showLabel: 'Mostra {dates} sulla mappa',
  save: 'Salva come GPX',
  saveLabel: 'Salva {dates} come GPX',
  making: 'Creazione del file GPX…',
  saved: '{name} salvato.',
  gpxFailed: 'Impossibile creare il file GPX.',
  moves: {
    driving: 'In auto',
    walking: 'A piedi',
    cycling: 'In bici',
    bus: 'In autobus',
    rail: 'In treno, metro o tram',
    flying: 'In aereo',
    boat: 'In barca',
    running: 'Di corsa',
    motorcycle: 'In moto',
    other: 'Altro',
  },
  visits: {
    home: 'Casa',
    work: 'Lavoro',
    searched: 'Indirizzo cercato',
    saved: 'Luogo salvato',
    place: 'Luogo',
  },
  day: {
    times: '{from}–{to}',
    visit: '{times} · Visita · {label}',
    move: '{times} · {label}',
    moveWithDistance: '{times} · {label} · {distance}',
  },
  creator: 'Visualizzatore della cronologia delle posizioni di Traceata',
  fileName: 'cronologia-posizioni',
  map: {
    windowsHelp: 'Usa Ctrl + scorrimento per ingrandire la mappa',
    macHelp: 'Usa \u2318 + scorrimento per ingrandire la mappa',
    mobileHelp: 'Usa due dita per spostare la mappa',
  },
};

export default ui;
