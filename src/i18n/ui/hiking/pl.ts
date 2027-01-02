import type { HikingUi } from './en';

const ui: HikingUi = {
  fields: {
    start: 'Wpisz godzinę startu, np. 08:00.',
    distance: 'Wpisz dystans od {min} do {max} {unit}.',
    climb: 'Wpisz łączne podejście od {min} do {max} {unit}.',
    descent: 'Wpisz łączne zejście od {min} do {max} {unit}.',
  },
  files: {
    'too-big': 'Ten plik ma ponad 100 MB, a tyle kalkulator nie odczyta.',
    'not-gpx': 'To nie wygląda na plik GPX. Wybierz plik .gpx.',
    unreadable: 'Nie udało się odczytać tego pliku. Może być uszkodzony.',
    empty: 'Ten plik nie zawiera żadnych punktów.',
    'no-route': 'Ten plik nie zawiera trasy do przejścia, tylko pojedyncze miejsca.',
  },
  noElevation: 'Ten plik nie ma danych o wysokości, więc wpisz podejście ręcznie.',
  live: {
    invalid: 'Popraw zaznaczone pola, aby zobaczyć czas.',
    result: 'Naismith: {moving} w ruchu, {total} z przerwami, powrót o {back}.',
  },
};

export default ui;
