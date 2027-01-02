// The hiking time calculator page (src/pages/[...lang]/hiking-time-calculator.astro) and its tool's markup
// (src/components/tools/HikingTime.astro). Words the script shows are in src/i18n/ui/hiking.
import type { HikingTimeCalculatorCopy } from './en';

const copy: HikingTimeCalculatorCopy = {
  title: 'Kalkulator czasu wędrówki: km lub mile, z podejściem | Traceata',
  description:
    'Ile trwa przejście 5 mil? Około 1 h 37 min po płaskim, 2 h 7 min z 1000 ft podejścia. Oblicz czas wędrówki z dystansu, podejścia i tempa.',
  faqs: [
    {
      q: 'Ile trwa przejście 5 mil?',
      a: 'Około 1 h 37 min po płaskim terenie w przeciętnym tempie i około 2 h 7 min z 1000 ft podejścia, według reguły Naismitha i bez przerw. Trudny teren, ciężki plecak albo grupa wydłużają ten czas.',
    },
    {
      q: 'Jakie jest przeciętne tempo wędrówki?',
      a: 'Reguła Naismitha przyjmuje 5 km/h, czyli 3,1 mph, po płaskim. To 12:00 na kilometr lub 19:19 na milę, zanim doliczysz czas na podejście i przerwy.',
      link: { href: '/pace-speed-converter/', label: 'Przelicz tempo wędrówki na km/h lub mph' },
    },
    {
      q: 'Czym jest reguła Naismitha?',
      a: 'To praktyczna zasada z 1892 roku: licz godzinę na każde 5 km po płaskim i dodaj godzinę na każde 600 m podejścia. Langmuir dodał później poprawki na zejście: łagodne zejście oszczędza trochę czasu, a strome go zabiera.',
    },
    {
      q: 'Co jest dokładniejsze: Naismith czy Tobler?',
      a: 'Obie metody liczą inaczej, więc dają różne czasy. Naismith potrzebuje tylko dystansu i łącznego podejścia. Tobler wylicza prędkość dla każdego nachylenia, więc z plikiem GPX uwzględnia rzeczywiste wzniesienia i spadki trasy i zwykle jest bliższy prawdy na długim, zróżnicowanym szlaku. Traktuj oba wyniki jako szacunki.',
    },
    {
      q: 'Jak policzyć podejście z mapy?',
      a: 'Zsumuj każdy odcinek pod górę na trasie, a nie tylko różnicę między startem a najwyższym punktem. Na mapie policz każdą poziomicę, którą przecinasz, idąc w górę. Trasa, która przez cały dzień wznosi się i opada, ma znacznie więcej podejścia, niż sugerują jej najwyższy i najniższy punkt.',
    },
    {
      q: 'Dlaczego GPX daje inne podejście niż moja mapa?',
      a: 'Wysokość z GPS jest zaszumiona, a nagranie sumuje każde drobne wahanie jako podejście. Tak jak przeglądarka GPX, kalkulator pomija zmiany mniejsze niż 3 m, ale plik i tak może pokazać więcej lub mniej niż mapa. Porównaj go z mapą i wpisz własną wartość, jeśli bardziej jej ufasz.',
    },
    {
      q: 'Czy działa dla biegów terenowych?',
      a: 'Nie. Obie reguły dotyczą marszu. Biegacz pokonuje ten sam teren znacznie szybciej, a podejście spowalnia go inaczej, więc te czasy byłyby za długie.',
    },
    {
      q: 'Czy mój plik GPX jest przesyłany?',
      a: 'Nie. Plik jest odczytywany w Twojej przeglądarce, na Twoim własnym urządzeniu. Nigdy nie jest przesyłany, przechowywany ani nigdzie wysyłany, a zamknięcie strony go usuwa.',
    },
  ],
  og: {
    title: 'Ile potrwa ta wędrówka?',
    description:
      'Wpisz dystans i podejście albo upuść plik GPX trasy, aby zobaczyć czas marszu z przerwami i godzinę powrotu.',
  },
  toolName: 'Kalkulator czasu wędrówki Traceata',
  steps: [
    {
      title: 'Reguła Naismitha.',
      body: '5 km na godzinę po płaskim plus godzina na każde 600 m podejścia.',
    },
    { title: 'Poprawki Langmuira.', body: 'Łagodne zejścia są trochę szybsze, strome wolniejsze.' },
    {
      title: 'Funkcja Toblera.',
      body: 'Prędkość marszu dla każdego nachylenia, największa na lekkim spadku.',
    },
    { title: 'Twoje tempo i przerwy.', body: 'Dostosuj do tego, jak chodzisz i jak często się zatrzymujesz.' },
  ],
  privacy: [
    'Kalkulator działa w Twojej przeglądarce. Upuszczony plik GPX jest odczytywany na Twoim urządzeniu i nigdy nie jest przesyłany.',
  ],
  app: {
    heading: 'Zachowaj wędrówkę, nie tylko plan',
    body: 'Traceata, nasza aplikacja na iPhone’a, nagrywa wędrówkę na Twoim telefonie z dystansem, czasem i podejściem i umieszcza Twoje zdjęcia na trasie. Bez konta.',
  },
  kicker: 'Darmowy kalkulator czasu wędrówki',
  heading: 'Kalkulator czasu wędrówki: ile potrwa ta trasa?',
  dek: 'Wpisz dystans w kilometrach lub milach i podejście albo upuść plik GPX trasy, aby zobaczyć czas marszu z przerwami i godzinę powrotu.',
  toolLabel: 'Kalkulator czasu wędrówki',
  howToHeading: 'Jak obliczany jest czas wędrówki',
  tables: {
    miles: {
      heading: 'Ile trwa przejście od 2 do 12 mil?',
      caption: 'Czas marszu według Naismitha w milach i stopach, przeciętne tempo, bez przerw',
      /** A column heading; {n} is a climb in feet. */
      climb: 'Podejście {n} ft',
    },
    km: {
      heading: 'Czasy według Naismitha w kilometrach',
      caption: 'Czas marszu według Naismitha, przeciętne tempo, bez przerw',
      /** A column heading; {n} is a climb in metres. */
      climb: 'Podejście {n} m',
      note: '1 km = 0,62 mi, 100 m = 328 ft.',
    },
    distance: 'Dystans',
  },
  /** The calculator's markup (HikingTime.astro). */
  tool: {
    noScript: 'Kalkulator wymaga JavaScriptu. Tabele poniżej pokazują czasy według Naismitha dla typowych wędrówek.',
    formLabel: 'Twoja wędrówka',
    hikeHeading: 'Twoja wędrówka',
    distance: 'Dystans',
    climb: 'Łączne podejście',
    descent: 'Łączne zejście',
    descentHint:
      'Takie samo jak podejście, chyba że je zmienisz (większość wędrówek kończy się tam, gdzie się zaczyna).',
    steepness: {
      label: 'Nachylenie zejścia',
      gentle: 'Łagodne (5–12°)',
      steep: 'Strome (ponad 12°)',
      mixed: 'Mieszane',
    },
    gpxHeading: 'Albo użyj pliku GPX',
    dropTitle: 'Upuść plik GPX trasy',
    paceHeading: 'Tempo i odpoczynek',
    pace: {
      label: 'Tempo',
      relaxed: 'Spokojne',
      average: 'Przeciętne',
      fit: 'Sprawne',
      hint: 'Przeciętne to 5 km/h po płaskim według Naismitha.',
    },
    breaks: {
      label: 'Przerwy',
      none: 'Brak',
      /** {n} is minutes. */
      every: '{n} min co godzinę',
    },
    lunch: {
      label: 'Przerwa na posiłek',
      none: 'Brak',
      /** {n} is minutes. */
      minutes: '{n} min',
    },
    start: 'Godzina startu',
    resultsHeading: 'Twój czas',
    methods: {
      naismith: { name: 'Reguła Naismitha', note: 'z poprawkami Langmuira' },
      tobler: { name: 'Funkcja Toblera', note: 'nachylenie po nachyleniu' },
    },
    rows: { moving: 'Czas w ruchu', total: 'Z przerwami', back: 'Powrót o' },
    caveat:
      'Szacunki dla sprawnej osoby dorosłej na dobrej ścieżce. Trudny teren, śnieg, upał, ciężkie plecaki i grupy wydłużają czas. Przed wyjściem sprawdź pogodę i długość dnia.',
    daylight: 'Sprawdź długość dnia',
  },
};

export default copy;
