// The fuel range calculator page (src/pages/[...lang]/motorcycle-fuel-range-calculator.astro) and its tool's markup
// (src/components/tools/FuelRange.astro). Words the script also shows are in src/i18n/ui/fuel.
import type { MotorcycleFuelRangeCalculatorCopy } from './en';

const copy: MotorcycleFuelRangeCalculatorCopy = {
  title: 'Kalkulator zasięgu motocykla na baku | Traceata',
  description:
    'Jak daleko zajedziesz na jednym baku? Oblicz zasięg motocykla i miejsca tankowania na trasie GPX. Litry, galony, mpg i L/100 km.',
  faqs: [
    {
      q: 'Jaką rezerwę zostawiać?',
      a: 'To zależy od kraju, po którym jeździsz. W gęsto zaludnionych okolicach wystarczy mała rezerwa, bo stacja nigdy nie jest daleko. Na pustkowiach, wysokich przełęczach Alp czy długim wybrzeżu bez promów zostawiaj więcej: tutaj punktem wyjścia jest 15 %, a wielu motocyklistów trzyma rezerwę na wypadek awarii i planuje tankowanie, zanim ją naruszy.',
    },
    {
      q: 'Jak poznać rzeczywiste spalanie?',
      a: 'Zatankuj do pełna, pojeździj, a potem znów zatankuj do pełna. Podziel zatankowane litry przez przejechany dystans i pomnóż przez 100, aby otrzymać L/100 km. Powtórz to przez kilka baków i na takich drogach, jakimi planujesz jechać, bo jazda po mieście, autostradzie i w górach bardzo się różni.',
    },
    {
      q: 'Dlaczego mój zasięg jest mniejszy niż w instrukcji?',
      a: 'Producenci mierzą spalanie przy stałej, umiarkowanej prędkości, z lekkim kierowcą i bez bagażu. Prędkość, wiatr z przodu, pasażer, bagaż, chłód i podjazdy zwiększają spalanie. Dodaj w kalkulatorze zapas na ostrą jazdę, aby zobaczyć efekt.',
    },
    {
      q: 'Czy wie, gdzie są stacje paliw?',
      a: 'Nie. Oblicza punkt na trasie, w którym bak dochodzi do rezerwy, i podpowiada, żeby zatankować na ostatniej stacji przed nim. Sprawdź stacje na mapie i zaplanuj postój wcześniej tam, gdzie do następnej jest daleko.',
    },
    {
      q: 'Czy mój plik GPX jest przesyłany?',
      a: 'Nie. Plik jest odczytywany w Twojej przeglądarce, na Twoim własnym urządzeniu. Nigdy nie jest przesyłany, przechowywany ani nigdzie wysyłany, a zamknięcie strony go usuwa.',
    },
    {
      q: 'Czy działa dla samochodów i busów?',
      a: 'Tak. Rachunek jest ten sam: użyteczne paliwo podzielone przez spalanie. Strona jest pisana z myślą o motocyklistach, ale liczby działają dla każdego pojazdu z bakiem od 1 do 60 litrów.',
    },
  ],
  og: {
    title: 'Jak daleko zajedziesz na tym baku?',
    description:
      'Wpisz pojemność baku, spalanie i rezerwę, aby zobaczyć zasięg, i upuść plik GPX trasy, aby sprawdzić, gdzie trzeba zatankować.',
  },
  toolName: 'Kalkulator zasięgu Traceata',
  steps: [
    { title: 'Użyteczne paliwo.', body: 'Pojemność baku minus zostawiana rezerwa.' },
    { title: 'Rzeczywiste spalanie.', body: 'Twoja średnia plus zapas na ostrą jazdę.' },
    { title: 'Zasięg.', body: 'Użyteczne paliwo podzielone przez spalanie.' },
    { title: 'Postoje na tankowanie.', body: 'Miejsca na trasie, w których bak dochodzi do rezerwy.' },
  ],
  privacy: [
    'Kalkulator działa w Twojej przeglądarce. Upuszczony plik GPX jest odczytywany na Twoim urządzeniu i nigdy nie jest przesyłany. Mapa wczytuje kafelki z OpenFreeMap; serwer kafelków widzi obszar, ale nigdy Twojego pliku trasy.',
  ],
  app: {
    heading: 'Przejedź ją, a potem zachowaj',
    body: 'Traceata, nasza aplikacja na iPhone’a, nagrywa Twoje przejazdy na telefonie z prędkością, dystansem i zdjęciami na trasie, a także robi z nich krótkie filmy. Bez konta.',
  },
  kicker: 'Darmowy kalkulator zasięgu',
  heading: 'Jak daleko zajedziesz na tym baku?',
  dek: 'Wpisz pojemność baku, spalanie i rezerwę, aby zobaczyć zasięg, i upuść plik GPX trasy, aby sprawdzić, gdzie trzeba zatankować.',
  toolLabel: 'Kalkulator zasięgu',
  howToHeading: 'Jak obliczany jest zasięg',
  table: {
    heading: 'Zasięg dla typowych baków',
    /** {pct} is the reserve kept, in percent. */
    caption: 'Zasięg na pełnym baku przy rezerwie {pct} %, zaokrąglony do 5 km',
    tank: 'Bak',
    note: '1 gal USA = 3,79 L, 1 gal bryt. = 4,55 L, 100 km = 62 mi.',
  },
  /** The calculator's markup (FuelRange.astro). */
  tool: {
    noScript: 'Kalkulator wymaga JavaScriptu. Tabela poniżej pokazuje zasięg typowych baków przy typowym spalaniu.',
    formLabel: 'Twój motocykl i Twoja trasa',
    bikeHeading: 'Twój motocykl',
    tank: 'Pojemność baku',
    consumption: 'Spalanie',
    reserveMode: { legend: 'Rezerwa', percent: 'Procent', amount: 'Ilość' },
    reserve: 'Rezerwa do zostawienia',
    reserveHint:
      'Ile paliwa zostawiasz w baku jako zapas bezpieczeństwa. Wielu motocyklistów trzyma rezerwę na wypadek awarii.',
    margin: {
      label: 'Dodatkowy zapas na ostrą jazdę',
      none: 'Brak',
      /** {n} is a percentage. */
      more: '+{n} % spalania',
      hint: 'Szybka jazda, wiatr z przodu, pasażer, bagaż lub góry zwiększają zużycie paliwa.',
    },
    distanceUnit: { label: 'Odległości w', km: 'Kilometry', mi: 'Mile' },
    routeHeading: 'Twoja trasa (opcjonalnie)',
    route: 'Długość trasy',
    routeHint: 'Zostaw puste, aby zobaczyć tylko zasięg.',
    dropTitle: 'Upuść plik GPX trasy',
    start: {
      label: 'Na starcie',
      full: 'Pełny bak',
      threeQuarters: '3/4 baku',
      half: '1/2 baku',
      quarter: '1/4 baku',
    },
    resultsHeading: 'Twój zasięg',
    rows: { full: 'Zasięg na pełnym baku', usable: 'Zasięg do rezerwy' },
    noRoute: 'Dodaj długość trasy lub plik GPX, aby zaplanować tankowania.',
    routeResultsHeading: 'Twoja trasa',
    stops: 'Postoje na tankowanie',
    tripFuel: 'Paliwo na podróż',
    fillHeading: 'Zatankuj najpóźniej przed',
    fillNote: 'Tankuj na ostatniej stacji przed każdym punktem. Ten kalkulator nie wie, gdzie są stacje.',
    caveat:
      'Szacunki na podstawie wpisanych liczb. Rzeczywiste spalanie zmienia się z prędkością, wiatrem, obciążeniem i drogą, więc zostaw zapas i sprawdź, gdzie jest następna stacja.',
    map: {
      label: 'Twoja trasa z punktami, przed którymi trzeba zatankować',
      unavailable: 'W tej przeglądarce nie można wyświetlić mapy. Lista powyżej zawiera każdy punkt.',
    },
  },
};

export default copy;
