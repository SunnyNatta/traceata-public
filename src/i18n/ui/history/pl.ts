import type { HistoryUi, Plural } from './en';

const forms = (set: Plural): Plural => set;

const ui: HistoryUi = {
  failed: {
    'not-json': 'Ten plik nie jest eksportem historii lokalizacji (to nie jest JSON).',
    'unknown-shape':
      'Ten plik JSON nie jest eksportem historii lokalizacji, który ta przeglądarka zna. Odczytuje eksporty osi czasu z aplikacji Google Maps oraz Records.json z Google Takeout.',
    'too-big': 'Ten plik ma ponad 512 MB, a tyle przeglądarka internetowa nie otworzy.',
    'out-of-memory':
      'Przeglądarce zabrakło pamięci przy odczycie tego pliku. Spróbuj na komputerze z większą ilością pamięci albo z mniejszym eksportem.',
  },
  reading: 'Odczytywanie pliku: {name}… {percent}',
  parsing: forms({ other: 'Przetwarzanie rekordów: {n}…' }),
  skipped: forms({
    one: 'Pominięto {n} nieprzydatny rekord.',
    few: 'Pominięto {n} nieprzydatne rekordy.',
    many: 'Pominięto {n} nieprzydatnych rekordów.',
    other: 'Pominięto {n} nieprzydatnego rekordu.',
  }),
  announce: forms({
    one: 'Na mapie: {label}, {distance}, {n} kraj.',
    few: 'Na mapie: {label}, {distance}, {n} kraje.',
    many: 'Na mapie: {label}, {distance}, {n} krajów.',
    other: 'Na mapie: {label}, {distance}, {n} kraju.',
  }),
  everything: 'wszystko',
  range: '{from} – {to}',
  summary: '{name}: {range}',
  allYears: 'Wszystko',
  distance: '{value}\u00a0{unit}',
  dayDistance: '{value} {unit}',
  wayValue: '{distance} · {percent}',
  nights: forms({ one: '{n} noc', few: '{n} noce', many: '{n} nocy', other: '{n} nocy' }),
  factSeparator: ' · ',
  listSeparator: ', ',
  show: 'Pokaż',
  showLabel: 'Pokaż na mapie: {dates}',
  save: 'Zapisz jako GPX',
  saveLabel: 'Zapisz jako GPX: {dates}',
  making: 'Tworzenie pliku GPX…',
  saved: 'Zapisano: {name}.',
  gpxFailed: 'Nie udało się utworzyć pliku GPX.',
  moves: {
    driving: 'Samochód',
    walking: 'Pieszo',
    cycling: 'Rower',
    bus: 'Autobus',
    rail: 'Pociąg, metro lub tramwaj',
    flying: 'Samolot',
    boat: 'Łódź',
    running: 'Bieg',
    motorcycle: 'Motocykl',
    other: 'Inne',
  },
  visits: {
    home: 'Dom',
    work: 'Praca',
    searched: 'Wyszukany adres',
    saved: 'Zapisane miejsce',
    place: 'Miejsce',
  },
  day: {
    times: '{from}–{to}',
    visit: '{times} · Wizyta · {label}',
    move: '{times} · {label}',
    moveWithDistance: '{times} · {label} · {distance}',
  },
  creator: 'Przeglądarka historii lokalizacji Traceata',
  fileName: 'historia-lokalizacji',
  map: {
    windowsHelp: 'Użyj Ctrl + przewijania, aby przybliżyć mapę',
    macHelp: 'Użyj \u2318 + przewijania, aby przybliżyć mapę',
    mobileHelp: 'Przesuwaj mapę dwoma palcami',
  },
};

export default ui;
