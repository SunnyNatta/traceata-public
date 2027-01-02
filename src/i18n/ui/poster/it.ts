import type { Plural, PosterUi } from './en';

const forms = (set: Plural): Plural => set;

const ui: PosterUi = {
  files: {
    failed: {
      'too-big': 'Supera i 100 MB, più di quanto il poster possa leggere.',
      'not-gpx': 'Non sembra un file GPX.',
      unreadable: 'Danneggiato o incompleto.',
      empty: 'Non ha tracce, percorsi né punti di passaggio.',
      'no-track': 'Ha solo punti di passaggio, nessuna traccia o percorso da disegnare.',
    },
    failedLine: '{name}: {reason}',
    tooMany: forms({
      one: 'Un poster può contenere al massimo {max} file. {n} file non è stato aggiunto.',
      many: 'Un poster può contenere al massimo {max} file. {n} di file non sono stati aggiunti.',
      other: 'Un poster può contenere al massimo {max} file. {n} file non sono stati aggiunti.',
    }),
    tooLarge: forms({
      one: 'Questi file superano in tutto i 500 MB, più di quanto il poster possa leggere. {n} file non è stato aggiunto.',
      many: 'Questi file superano in tutto i 500 MB, più di quanto il poster possa leggere. {n} di file non sono stati aggiunti.',
      other:
        'Questi file superano in tutto i 500 MB, più di quanto il poster possa leggere. {n} file non sono stati aggiunti.',
    }),
    reading: forms({
      one: 'Lettura di {done} file su {total}…',
      many: 'Lettura di {done} file su {total}…',
      other: 'Lettura di {done} file su {total}…',
    }),
    failedSummary: forms({
      one: 'Impossibile leggere {n} file: è stato escluso.',
      many: 'Impossibile leggere {n} di file: sono stati esclusi.',
      other: 'Impossibile leggere {n} file: sono stati esclusi.',
    }),
    nothingReadable: 'Nessuno di questi file può essere letto, quindi non c’è niente da mettere su un poster.',
    untimed: forms({
      one: '{n} file senza orari compare solo in Tutti gli anni.',
      many: '{n} di file senza orari compaiono solo in Tutti gli anni.',
      other: '{n} file senza orari compaiono solo in Tutti gli anni.',
    }),
    added: forms({ one: '{n} file aggiunto', many: '{n} di file aggiunti', other: '{n} file aggiunti' }),
    duplicates: forms({
      one: '{n} file era già stato aggiunto.',
      many: '{n} di file erano già stati aggiunti.',
      other: '{n} file erano già stati aggiunti.',
    }),
  },
  allYears: 'Tutti gli anni',
  sizes: {
    square: '2160 × 2160 px.',
    story: '1080 × 1920 px.',
    print: '2339 × 3307 px: A3 verticale a 200 dpi.',
  },
  making: 'Creazione del poster…',
  saved: '{name} salvato.',
  shareFailed: 'Impossibile condividere il poster. Scaricalo invece.',
  drawFailed: 'Impossibile disegnare il poster in questo browser.',
  fileName: 'poster',
  title: { year: 'Il mio {year} in movimento', all: 'I miei viaggi' },
  totals: {
    distance: 'Distanza',
    climb: 'Dislivello',
    moving: 'Tempo in movimento',
    days: 'Giorni in viaggio',
    trips: 'Viaggi',
    countries: 'Paesi',
    regions: 'Regioni',
  },
  hours: 'h',
  minutes: 'min',
  more: forms({ one: '+ {n} altro', many: '+ altri {n}', other: '+ altri {n}' }),
  description: {
    head: 'Poster: {title}.',
    withTotals: '{head} {totals}.',
    untitled: 'senza titolo',
    separator: ', ',
    names: '{total}: {names}',
    distance: '{value} {unit}',
    climb: '{value} {unit} di dislivello',
    moving: '{value} {unit} in movimento',
    days: forms({
      one: '{value} giorno in viaggio',
      many: '{value} di giorni in viaggio',
      other: '{value} giorni in viaggio',
    }),
    trips: forms({ one: '{value} viaggio', many: '{value} di viaggi', other: '{value} viaggi' }),
    countries: forms({ one: '{value} Paese', many: '{value} di Paesi', other: '{value} Paesi' }),
    regions: forms({ one: '{value} regione', many: '{value} di regioni', other: '{value} regioni' }),
  },
};

export default ui;
