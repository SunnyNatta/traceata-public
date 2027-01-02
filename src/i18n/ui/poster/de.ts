import type { Plural, PosterUi } from './en';

const forms = (set: Plural): Plural => set;

const ui: PosterUi = {
  files: {
    failed: {
      'too-big': 'Größer als 100 MB, mehr als das Poster lesen kann.',
      'not-gpx': 'Sieht nicht nach einer GPX-Datei aus.',
      unreadable: 'Beschädigt oder unvollständig.',
      empty: 'Enthält keine Spur, keine Route und keine Wegpunkte.',
      'no-track': 'Enthält nur Wegpunkte, keine Spur oder Route zum Zeichnen.',
    },
    failedLine: '{name}: {reason}',
    tooMany: forms({
      one: 'Auf ein Poster passen höchstens {max} Dateien. {n} Datei wurde nicht hinzugefügt.',
      other: 'Auf ein Poster passen höchstens {max} Dateien. {n} Dateien wurden nicht hinzugefügt.',
    }),
    tooLarge: forms({
      one: 'Diese Dateien sind zusammen größer als 500 MB, mehr als das Poster lesen kann. {n} Datei wurde nicht hinzugefügt.',
      other:
        'Diese Dateien sind zusammen größer als 500 MB, mehr als das Poster lesen kann. {n} Dateien wurden nicht hinzugefügt.',
    }),
    reading: forms({
      one: '{done} von {total} Datei wird gelesen…',
      other: '{done} von {total} Dateien werden gelesen…',
    }),
    failedSummary: forms({
      one: '{n} Datei konnte nicht gelesen werden und wurde ausgelassen.',
      other: '{n} Dateien konnten nicht gelesen werden und wurden ausgelassen.',
    }),
    nothingReadable: 'Keine dieser Dateien konnte gelesen werden, daher gibt es nichts für ein Poster.',
    untimed: forms({
      one: '{n} Datei ohne Zeiten erscheint nur bei Alle Jahre.',
      other: '{n} Dateien ohne Zeiten erscheinen nur bei Alle Jahre.',
    }),
    added: forms({ one: '{n} Datei hinzugefügt', other: '{n} Dateien hinzugefügt' }),
    duplicates: forms({
      one: '{n} Datei war schon hinzugefügt.',
      other: '{n} Dateien waren schon hinzugefügt.',
    }),
  },
  allYears: 'Alle Jahre',
  sizes: {
    square: '2160 × 2160 px.',
    story: '1080 × 1920 px.',
    print: '2339 × 3307 px: A3 hochkant mit 200 dpi.',
  },
  making: 'Poster wird erstellt…',
  saved: '{name} gespeichert.',
  shareFailed: 'Das Poster konnte nicht geteilt werden. Lade es stattdessen herunter.',
  drawFailed: 'Das Poster konnte in diesem Browser nicht gezeichnet werden.',
  fileName: 'poster',
  title: { year: 'Mein {year} in Bewegung', all: 'Meine Touren' },
  totals: {
    distance: 'Distanz',
    climb: 'Anstieg',
    moving: 'Bewegungszeit',
    days: 'Tage unterwegs',
    trips: 'Touren',
    countries: 'Länder',
    regions: 'Regionen',
  },
  hours: 'h',
  minutes: 'min',
  more: forms({ one: '+ {n} weitere', other: '+ {n} weitere' }),
  description: {
    head: 'Poster: {title}.',
    withTotals: '{head} {totals}.',
    untitled: 'ohne Titel',
    separator: ', ',
    names: '{total}: {names}',
    distance: '{value} {unit}',
    climb: '{value} {unit} Anstieg',
    moving: '{value} {unit} in Bewegung',
    days: forms({ one: '{value} Tag unterwegs', other: '{value} Tage unterwegs' }),
    trips: forms({ one: '{value} Tour', other: '{value} Touren' }),
    countries: forms({ one: '{value} Land', other: '{value} Länder' }),
    regions: forms({ one: '{value} Region', other: '{value} Regionen' }),
  },
};

export default ui;
