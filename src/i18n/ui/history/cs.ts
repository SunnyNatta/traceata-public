import type { HistoryUi, Plural } from './en';

const forms = (set: Plural): Plural => set;

const ui: HistoryUi = {
  failed: {
    'not-json': 'Tento soubor není export historie polohy (není to JSON).',
    'unknown-shape':
      'Tento soubor JSON není export historie polohy, který prohlížeč zná. Čte exporty Timeline (Časová osa) z aplikace Google Maps a soubor Records.json z Google Takeout.',
    'too-big': 'Tento soubor má přes 512 MB, což je víc, než tento nástroj dokáže otevřít v prohlížeči.',
    'out-of-memory': 'Prohlížeči při čtení tohoto souboru došla paměť. Zkus počítač s větší pamětí nebo menší export.',
  },
  reading: 'Načítá se {name}… {percent}',
  parsing: forms({
    one: 'Zpracovává se {n} záznam…',
    few: 'Zpracovávají se {n} záznamy…',
    many: 'Zpracovává se {n} záznamu…',
    other: 'Zpracovává se {n} záznamů…',
  }),
  skipped: forms({
    one: '{n} nepoužitelný záznam byl přeskočen.',
    few: '{n} nepoužitelné záznamy byly přeskočeny.',
    many: '{n} nepoužitelného záznamu bylo přeskočeno.',
    other: '{n} nepoužitelných záznamů bylo přeskočeno.',
  }),
  announce: forms({
    one: 'Zobrazeno: {label} – {distance}, {n} země.',
    few: 'Zobrazeno: {label} – {distance}, {n} země.',
    many: 'Zobrazeno: {label} – {distance}, {n} země.',
    other: 'Zobrazeno: {label} – {distance}, {n} zemí.',
  }),
  everything: 'vše',
  range: '{from} – {to}',
  summary: '{name}: {range}',
  allYears: 'Vše',
  distance: '{value}\u00a0{unit}',
  dayDistance: '{value} {unit}',
  wayValue: '{distance} · {percent}',
  nights: forms({ one: '{n} noc', few: '{n} noci', many: '{n} noci', other: '{n} nocí' }),
  factSeparator: ' · ',
  listSeparator: ', ',
  show: 'Zobrazit',
  showLabel: 'Zobrazit {dates} na mapě',
  save: 'Uložit jako GPX',
  saveLabel: 'Uložit {dates} jako GPX',
  making: 'Vytváří se soubor GPX…',
  saved: 'Uloženo: {name}.',
  gpxFailed: 'Soubor GPX se nepodařilo vytvořit.',
  moves: {
    driving: 'Auto',
    walking: 'Chůze',
    cycling: 'Kolo',
    bus: 'Autobus',
    rail: 'Vlak, metro nebo tramvaj',
    flying: 'Letadlo',
    boat: 'Loď',
    running: 'Běh',
    motorcycle: 'Motocykl',
    other: 'Jiné',
  },
  visits: {
    home: 'Domov',
    work: 'Práce',
    searched: 'Hledaná adresa',
    saved: 'Uložené místo',
    place: 'Místo',
  },
  day: {
    times: '{from}–{to}',
    visit: '{times} · Návštěva · {label}',
    move: '{times} · {label}',
    moveWithDistance: '{times} · {label} · {distance}',
  },
  creator: 'Prohlížeč historie polohy Traceata',
  fileName: 'historie-polohy',
  map: {
    windowsHelp: 'Mapu přiblížíš pomocí Ctrl + posouvání',
    macHelp: 'Mapu přiblížíš pomocí \u2318 + posouvání',
    mobileHelp: 'Mapu posuneš dvěma prsty',
  },
};

export default ui;
