import type { PluralForms } from '../../../lib/calc/words';
import type { FuelUi } from './en';

const stops: PluralForms = {
  one: '{n} tankowanie',
  few: '{n} tankowania',
  many: '{n} tankowań',
  other: '{n} tankowania',
};

const ui: FuelUi = {
  tankUnits: { l: 'L', usgal: 'US gal', ukgal: 'UK gal' },
  consumptionUnits: { l100: 'L/100 km', kml: 'km/L', mpgus: 'mpg (US)', mpguk: 'mpg (UK)' },
  results: {
    range: 'około {n} {unit}',
    noStops: 'Tankowanie niepotrzebne',
    stops,
    by: 'najpóźniej na {n} {unit}',
    stop: 'Tankowanie {index} · {by}',
    marker: 'Zatankuj {by}',
  },
  fields: {
    tank: 'Wpisz pojemność baku od {min} do {max} {unit}.',
    consumption: 'Wpisz zużycie od {min} do {max} {unit}.',
    overTank: 'Rezerwa musi być mniejsza niż bak.',
    reserveAmount: 'Wpisz rezerwę w {unit}, mniejszą niż bak.',
    reservePercent: 'Wpisz rezerwę od {min} do {max} %.',
    route: 'Wpisz dystans od {min} do {max} {unit} albo zostaw puste pole.',
  },
  files: {
    'too-big': 'Ten plik ma ponad 100 MB, a tyle kalkulator nie odczyta.',
    'not-gpx': 'To nie wygląda na plik GPX. Wybierz plik .gpx.',
    unreadable: 'Nie udało się odczytać tego pliku. Może być uszkodzony.',
    empty: 'Ten plik nie zawiera żadnych punktów.',
    'no-route': 'Ten plik nie zawiera trasy, tylko pojedyncze miejsca.',
  },
  live: {
    invalid: 'Popraw zaznaczone pola, aby zobaczyć zasięg.',
    full: 'Zasięg na pełnym baku: {range}.',
    usable: 'Zasięg do rezerwy: {range}.',
    stops: '{stops}.',
  },
};

export default ui;
