import type { DaylightUi } from './en';

const ui: DaylightUi = {
  none: 'Nie występuje tego dnia',
  waiting: 'Wybierz miejsce, aby zobaczyć godziny światła dziennego.',
  fixFields: 'Popraw zaznaczone pola, aby zobaczyć godziny światła dziennego.',
  fields: {
    lat: {
      empty: 'Wpisz szerokość geograficzną albo użyj mapy.',
      invalid: 'Wpisz szerokość od -90 do 90, np. 48.8584 lub 48.8584 N.',
    },
    lon: {
      empty: 'Wpisz długość geograficzną albo użyj mapy.',
      invalid: 'Wpisz długość od -180 do 180, np. 2.2945 lub 2.2945 E.',
    },
    date: { empty: 'Wybierz datę.', invalid: 'Wybierz datę z lat 1900–2100.' },
  },
  geo: {
    denied: 'Nie zezwolono na dostęp do położenia. Wpisz współrzędne albo wskaż miejsce na mapie.',
    unavailable: 'Nie udało się ustalić Twojego położenia. Wpisz współrzędne albo wskaż miejsce na mapie.',
  },
  files: {
    'too-big': 'Ten plik ma ponad 100 MB. Wybierz mniejszy plik GPX.',
    'not-gpx': 'To nie wygląda na plik GPX. Wybierz plik .gpx.',
    unreadable: 'Nie udało się odczytać tego pliku. Spróbuj innego pliku GPX.',
    empty: 'Ten plik GPX nie zawiera żadnych punktów.',
    'no-points': 'Ten plik GPX nie ma punktu, od którego można zacząć.',
  },
  zoneHint: 'Ta strefa czasowa wygląda na odległą od miejsca. Czy na pewno jest właściwa?',
  polar: {
    day: 'Tego dnia słońce nie zachodzi (dzień polarny).',
    night: 'Tego dnia słońce nie wschodzi (noc polarna).',
  },
  times: {
    nextDay: '{time} (następnego dnia)',
    previousDay: '{time} (poprzedniego dnia)',
    span: '{start}–{end}',
    twilight: 'Pierwsze światło {first} · Ostatnie światło {last}',
    pair: 'Rano {morning} · Wieczorem {evening}',
  },
  back: {
    waiting: 'Wpisz godzinę startu i czas wyjścia.',
    badStart: 'Wpisz godzinę startu, np. 08:30.',
    badDuration: 'Wpisz czas wyjścia w godzinach i minutach, np. 5:30, maksymalnie 48 godzin.',
    noDark: 'Tego dnia nie robi się na tyle ciemno, by było ostatnie światło.',
    noLight: 'Tego dnia nie ma światła dziennego, więc nie ma też ostatniego światła.',
    noPlace: 'Najpierw wybierz miejsce.',
    atLastLight: 'Powrót o {back}, dokładnie z ostatnim światłem ({last}).',
    before: 'Powrót o {back}, {margin} przed ostatnim światłem ({last}).',
    after: 'Powrót o {back}, {margin} po ostatnim świetle. Wyrusz najpóźniej o {latest}, aby wrócić za dnia.',
  },
  year: {
    noSunrise: 'Brak wschodu',
    noSunset: 'Brak zachodu',
    caption: 'Wschód i zachód słońca oraz długość dnia 1. i 15. dnia każdego miesiąca w roku {year}, strefa: {zone}',
  },
  zones: {
    other: 'Inne',
    device: 'To urządzenie ({zone})',
    file: 'Z pliku ({offset})',
  },
  live: {
    sunrise: 'Wschód słońca {time}.',
    sunset: 'Zachód słońca {time}.',
    civil: 'Świt i zmierzch cywilny: {times}.',
  },
  chosenPlace: 'Wybrane miejsce',
  fromFile: {
    line: '{from}: {details}.',
    separator: ', ',
    start: 'start w pierwszym punkcie',
    date: 'dnia {date}',
    offset: '{offset} (z pliku)',
  },
};

export default ui;
