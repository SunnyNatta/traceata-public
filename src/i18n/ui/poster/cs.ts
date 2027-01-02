import type { Plural, PosterUi } from './en';

const forms = (set: Plural): Plural => set;

const ui: PosterUi = {
  files: {
    failed: {
      'too-big': 'Přes 100 MB, což je víc, než plakát dokáže přečíst.',
      'not-gpx': 'Nevypadá jako soubor GPX.',
      unreadable: 'Poškozený nebo neúplný.',
      empty: 'Nemá stopu, trasu ani body trasy.',
      'no-track': 'Má jen body trasy, žádnou stopu ani trasu k vykreslení.',
    },
    failedLine: '{name}: {reason}',
    tooMany: forms({
      one: 'Na jeden plakát se vejde jen {max} souborů. {n} soubor nebyl přidán.',
      few: 'Na jeden plakát se vejde jen {max} souborů. {n} soubory nebyly přidány.',
      many: 'Na jeden plakát se vejde jen {max} souborů. {n} souboru nebylo přidáno.',
      other: 'Na jeden plakát se vejde jen {max} souborů. {n} souborů nebylo přidáno.',
    }),
    tooLarge: forms({
      one: 'Tyto soubory mají dohromady přes 500 MB, což je víc, než plakát dokáže přečíst. {n} soubor nebyl přidán.',
      few: 'Tyto soubory mají dohromady přes 500 MB, což je víc, než plakát dokáže přečíst. {n} soubory nebyly přidány.',
      many: 'Tyto soubory mají dohromady přes 500 MB, což je víc, než plakát dokáže přečíst. {n} souboru nebylo přidáno.',
      other:
        'Tyto soubory mají dohromady přes 500 MB, což je víc, než plakát dokáže přečíst. {n} souborů nebylo přidáno.',
    }),
    reading: forms({
      one: 'Načítá se {done} z {total} souboru…',
      few: 'Načítá se {done} z {total} souborů…',
      many: 'Načítá se {done} z {total} souboru…',
      other: 'Načítá se {done} z {total} souborů…',
    }),
    failedSummary: forms({
      one: '{n} soubor se nepodařilo přečíst a byl vynechán.',
      few: '{n} soubory se nepodařilo přečíst a byly vynechány.',
      many: '{n} souboru se nepodařilo přečíst a bylo vynecháno.',
      other: '{n} souborů se nepodařilo přečíst a bylo vynecháno.',
    }),
    nothingReadable: 'Žádný z těchto souborů nešel přečíst, takže na plakát není co dát.',
    untimed: forms({
      one: '{n} soubor bez časů se zobrazí jen u volby Všechny roky.',
      few: '{n} soubory bez časů se zobrazí jen u volby Všechny roky.',
      many: '{n} souboru bez časů se zobrazí jen u volby Všechny roky.',
      other: '{n} souborů bez časů se zobrazí jen u volby Všechny roky.',
    }),
    added: forms({
      one: 'Přidán {n} soubor',
      few: 'Přidány {n} soubory',
      many: 'Přidáno {n} souboru',
      other: 'Přidáno {n} souborů',
    }),
    duplicates: forms({
      one: '{n} soubor už byl přidán.',
      few: '{n} soubory už byly přidány.',
      many: '{n} souboru už bylo přidáno.',
      other: '{n} souborů už bylo přidáno.',
    }),
  },
  allYears: 'Všechny roky',
  sizes: {
    square: '2160 × 2160 px.',
    story: '1080 × 1920 px.',
    print: '2339 × 3307 px: A3 na výšku při 200 dpi.',
  },
  making: 'Vytváří se plakát…',
  saved: 'Uloženo: {name}.',
  shareFailed: 'Plakát se nepodařilo sdílet. Místo toho si ho stáhni.',
  drawFailed: 'Plakát se v tomto prohlížeči nepodařilo vykreslit.',
  fileName: 'plakat',
  title: { year: 'Můj rok {year} v pohybu', all: 'Moje cesty' },
  totals: {
    distance: 'Vzdálenost',
    climb: 'Stoupání',
    moving: 'Čas v pohybu',
    days: 'Dny v pohybu',
    trips: 'Cesty',
    countries: 'Země',
    regions: 'Regiony',
  },
  hours: 'h',
  minutes: 'min',
  more: forms({ one: '+ {n} další', few: '+ {n} další', many: '+ {n} dalšího', other: '+ {n} dalších' }),
  description: {
    head: 'Plakát: {title}.',
    withTotals: '{head} {totals}.',
    untitled: 'bez názvu',
    separator: ', ',
    names: '{total}: {names}',
    distance: '{value} {unit}',
    climb: '{value} {unit} stoupání',
    moving: '{value} {unit} v pohybu',
    days: forms({
      one: '{value} den v pohybu',
      few: '{value} dny v pohybu',
      many: '{value} dne v pohybu',
      other: '{value} dní v pohybu',
    }),
    trips: forms({ one: '{value} cesta', few: '{value} cesty', many: '{value} cesty', other: '{value} cest' }),
    countries: forms({ one: '{value} země', few: '{value} země', many: '{value} země', other: '{value} zemí' }),
    regions: forms({
      one: '{value} region',
      few: '{value} regiony',
      many: '{value} regionu',
      other: '{value} regionů',
    }),
  },
};

export default ui;
