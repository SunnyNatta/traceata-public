import type { DaylightUi } from './en';

const ui: DaylightUi = {
  none: 'Non avviene in questo giorno',
  waiting: 'Scegli un luogo per vedere gli orari di luce.',
  fixFields: 'Correggi i campi evidenziati per vedere gli orari di luce.',
  fields: {
    lat: {
      empty: 'Inserisci una latitudine o usa la mappa.',
      invalid: 'Inserisci una latitudine da -90 a 90, come 48,8584 o 48,8584 N.',
    },
    lon: {
      empty: 'Inserisci una longitudine o usa la mappa.',
      invalid: 'Inserisci una longitudine da -180 a 180, come 2,2945 o 2,2945 E.',
    },
    date: { empty: 'Scegli una data.', invalid: 'Scegli una data tra il 1900 e il 2100.' },
  },
  geo: {
    denied: 'L’accesso alla posizione non è stato consentito. Digita le coordinate o scegli il luogo sulla mappa.',
    unavailable: 'Non è stato possibile trovare la tua posizione. Digita le coordinate o scegli il luogo sulla mappa.',
  },
  files: {
    'too-big': 'Questo file supera i 100 MB. Scegli un GPX più piccolo.',
    'not-gpx': 'Non sembra un file GPX. Scegli un file .gpx.',
    unreadable: 'Impossibile leggere questo file. Prova un altro GPX.',
    empty: 'Questo GPX non contiene punti.',
    'no-points': 'Questo GPX non ha punti da cui partire.',
  },
  zoneHint: 'Questo fuso orario sembra lontano dal luogo. È quello giusto?',
  polar: {
    day: 'In questo giorno il sole non tramonta (sole di mezzanotte).',
    night: 'In questo giorno il sole non sorge (notte polare).',
  },
  times: {
    nextDay: '{time} (giorno dopo)',
    previousDay: '{time} (giorno prima)',
    span: '{start}–{end}',
    twilight: 'Prima luce {first} · Ultima luce {last}',
    pair: 'Mattina {morning} · Sera {evening}',
  },
  back: {
    waiting: 'Inserisci un orario di partenza e quanto starai fuori.',
    badStart: 'Inserisci un orario di partenza, come 08:30.',
    badDuration: 'Inserisci quanto starai fuori in ore e minuti, come 5:30, fino a 48 ore.',
    noDark: 'In questo giorno non fa abbastanza buio per un’ultima luce.',
    noLight: 'In questo giorno non c’è luce del giorno, quindi non c’è un’ultima luce.',
    noPlace: 'Prima scegli un luogo.',
    atLastLight: 'Rientro alle {back}, proprio all’ultima luce ({last}).',
    before: 'Rientro alle {back}, {margin} prima dell’ultima luce ({last}).',
    after: 'Rientro alle {back}, {margin} dopo l’ultima luce. Parti entro le {latest} per rientrare con la luce.',
  },
  year: {
    noSunrise: 'Nessuna alba',
    noSunset: 'Nessun tramonto',
    caption: 'Alba, tramonto e durata del giorno il 1° e il 15 di ogni mese del {year}, nel fuso {zone}',
  },
  zones: {
    other: 'Altro',
    device: 'Questo dispositivo ({zone})',
    file: 'Dal file ({offset})',
  },
  live: {
    sunrise: 'Alba alle {time}.',
    sunset: 'Tramonto alle {time}.',
    civil: 'Crepuscolo civile: {times}.',
  },
  chosenPlace: 'Il luogo scelto',
  fromFile: {
    line: '{from}: {details}.',
    separator: ', ',
    start: 'inizia dal primo punto',
    date: 'il {date}',
    offset: '{offset} (dal file)',
  },
};

export default ui;
