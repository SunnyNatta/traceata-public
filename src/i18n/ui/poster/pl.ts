import type { Plural, PosterUi } from './en';

const forms = (set: Plural): Plural => set;

const ui: PosterUi = {
  files: {
    failed: {
      'too-big': 'Ma ponad 100 MB, a tyle plakat nie odczyta.',
      'not-gpx': 'Nie wygląda na plik GPX.',
      unreadable: 'Uszkodzony lub niepełny.',
      empty: 'Nie zawiera śladu, trasy ani punktów trasy.',
      'no-track': 'Zawiera tylko punkty trasy, bez śladu ani trasy do narysowania.',
    },
    failedLine: '{name}: {reason}',
    tooMany: forms({
      one: 'Na jednym plakacie zmieści się najwyżej {max} plików. Nie dodano {n} pliku.',
      few: 'Na jednym plakacie zmieści się najwyżej {max} plików. Nie dodano {n} plików.',
      many: 'Na jednym plakacie zmieści się najwyżej {max} plików. Nie dodano {n} plików.',
      other: 'Na jednym plakacie zmieści się najwyżej {max} plików. Nie dodano {n} pliku.',
    }),
    tooLarge: forms({
      one: 'Te pliki mają razem ponad 500 MB, a tyle plakat nie odczyta. Nie dodano {n} pliku.',
      few: 'Te pliki mają razem ponad 500 MB, a tyle plakat nie odczyta. Nie dodano {n} plików.',
      many: 'Te pliki mają razem ponad 500 MB, a tyle plakat nie odczyta. Nie dodano {n} plików.',
      other: 'Te pliki mają razem ponad 500 MB, a tyle plakat nie odczyta. Nie dodano {n} pliku.',
    }),
    reading: forms({
      one: 'Odczytywanie: {done} z {total} pliku…',
      few: 'Odczytywanie: {done} z {total} plików…',
      many: 'Odczytywanie: {done} z {total} plików…',
      other: 'Odczytywanie: {done} z {total} pliku…',
    }),
    failedSummary: forms({
      one: 'Nie udało się odczytać {n} pliku, więc go pominięto.',
      few: 'Nie udało się odczytać {n} plików, więc je pominięto.',
      many: 'Nie udało się odczytać {n} plików, więc je pominięto.',
      other: 'Nie udało się odczytać {n} pliku, więc go pominięto.',
    }),
    nothingReadable: 'Nie udało się odczytać żadnego z tych plików, więc nie ma czego umieścić na plakacie.',
    untimed: forms({
      one: '{n} plik bez czasów pojawia się tylko w „Wszystkie lata”.',
      few: '{n} pliki bez czasów pojawiają się tylko w „Wszystkie lata”.',
      many: '{n} plików bez czasów pojawia się tylko w „Wszystkie lata”.',
      other: '{n} pliku bez czasów pojawia się tylko w „Wszystkie lata”.',
    }),
    added: forms({
      one: 'Dodano {n} plik',
      few: 'Dodano {n} pliki',
      many: 'Dodano {n} plików',
      other: 'Dodano {n} pliku',
    }),
    duplicates: forms({
      one: '{n} plik był już dodany.',
      few: '{n} pliki były już dodane.',
      many: '{n} plików było już dodanych.',
      other: '{n} pliku było już dodane.',
    }),
  },
  allYears: 'Wszystkie lata',
  sizes: {
    square: '2160 × 2160 px.',
    story: '1080 × 1920 px.',
    print: '2339 × 3307 px: A3 w pionie, 200 dpi.',
  },
  making: 'Tworzenie plakatu…',
  saved: 'Zapisano: {name}.',
  shareFailed: 'Nie udało się udostępnić plakatu. Pobierz go zamiast tego.',
  drawFailed: 'Ta przeglądarka nie potrafi narysować plakatu.',
  fileName: 'plakat',
  title: { year: 'Mój rok {year} w ruchu', all: 'Moje podróże' },
  totals: {
    distance: 'Dystans',
    climb: 'Podejście',
    moving: 'Czas w ruchu',
    days: 'Dni w drodze',
    trips: 'Podróże',
    countries: 'Kraje',
    regions: 'Regiony',
  },
  hours: 'h',
  minutes: 'min',
  more: forms({ other: '+ {n} więcej' }),
  description: {
    head: 'Plakat: {title}.',
    withTotals: '{head} {totals}.',
    untitled: 'bez tytułu',
    separator: ', ',
    names: '{total}: {names}',
    distance: '{value} {unit}',
    climb: '{value} {unit} podejścia',
    moving: '{value} {unit} w ruchu',
    days: forms({
      one: '{value} dzień w drodze',
      few: '{value} dni w drodze',
      many: '{value} dni w drodze',
      other: '{value} dnia w drodze',
    }),
    trips: forms({
      one: '{value} podróż',
      few: '{value} podróże',
      many: '{value} podróży',
      other: '{value} podróży',
    }),
    countries: forms({
      one: '{value} kraj',
      few: '{value} kraje',
      many: '{value} krajów',
      other: '{value} kraju',
    }),
    regions: forms({
      one: '{value} region',
      few: '{value} regiony',
      many: '{value} regionów',
      other: '{value} regionu',
    }),
  },
};

export default ui;
