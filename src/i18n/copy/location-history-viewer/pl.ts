import type { LocationHistoryViewerCopy } from './en';

/** Google's own help page on exporting the Timeline (linked from an answer and a step). */
const GOOGLE_HELP = 'https://support.google.com/maps/answer/6258979';

const copy: LocationHistoryViewerCopy = {
  title: 'Przeglądarka historii lokalizacji Google, prywatnie | Traceata',
  description:
    'Otwórz eksport osi czasu z Map Google w przeglądarce: mapa cieplna, podróże, miejsca i kraje według lat. Historia lokalizacji nie jest przesyłana.',
  faqs: [
    {
      q: 'Czy moja historia lokalizacji jest przesyłana?',
      a: 'Nie. Narzędzie odczytuje plik w Twojej przeglądarce, na Twoim własnym urządzeniu. Nigdy nie jest przesyłany, przechowywany ani nigdzie wysyłany, a zamknięcie strony go usuwa. Jedyne, co opuszcza Twoje urządzenie, to prośba o kafelki mapy, i to dopiero po naciśnięciu „Pokaż na mapie”.',
    },
    {
      q: 'Jak wyeksportować oś czasu z Map Google?',
      a: 'Google wyjaśnia to na własnej stronie pomocy. Kroki różnią się w zależności od telefonu i wersji aplikacji, więc korzystaj ze strony Google, a nie z jej kopii tutaj.',
      link: { href: GOOGLE_HELP, label: 'Zarządzanie osią czasu w Mapach Google (Pomoc Map Google)' },
    },
    {
      q: 'Jakie pliki można otworzyć?',
      a: 'Eksporty osi czasu z aplikacji Mapy Google w obu postaciach, które zapisuje aplikacja (obiekt z semanticSegments lub lista segmentów), oraz starszy plik Records.json z Google Takeout. Inne pliki JSON są odrzucane z komunikatem.',
    },
    {
      q: 'Dlaczego brakuje niektórych podróży?',
      a: 'Podróż wymaga co najmniej jednej nocy spędzonej ponad 100 km od miejsca zamieszkania, a przeglądarka ustala to na podstawie położenia o 3 nad ranem. Jeśli eksport ma luki albo noc spędzono bliżej niż 100 km, podróż nie pojawi się na liście.',
    },
    {
      q: 'Mój plik jest ogromny. Czy się otworzy?',
      a: 'Można otworzyć pliki do 512 MB. Komputer radzi sobie lepiej niż telefon: cały plik musi zmieścić się w pamięci przeglądarki. Jeśli pamięci zabraknie, strona o tym poinformuje.',
    },
    {
      q: 'Czy mogę przenieść podróż do aplikacji Traceata?',
      a: 'Tak. Naciśnij „Zapisz jako GPX” przy podróży lub dniu, a potem zaimportuj plik w aplikacji Traceata, która odczytuje GPX.',
    },
  ],
  og: {
    title: 'Zobacz swoją historię lokalizacji, nie oddając jej nikomu',
    description:
      'Otwórz plik osi czasu wyeksportowany z Map Google i zobacz, gdzie bywasz, rok po roku. Jest odczytywany w przeglądarce i nie opuszcza Twojego urządzenia.',
  },
  tool: { name: 'Przeglądarka historii lokalizacji Traceata' },
  steps: [
    {
      title: 'Wyeksportuj oś czasu.',
      body: `W aplikacji Mapy Google znajdź opcję eksportu danych osi czasu albo użyj starszego eksportu z Google Takeout. Zobacz <a href="${GOOGLE_HELP}" rel="noopener">stronę pomocy Google</a>.`,
    },
    {
      title: 'Otwórz plik tutaj.',
      body: 'Upuść go na stronę albo go wybierz. Jest odczytywany na Twoim urządzeniu.',
    },
    { title: 'Wybierz rok.', body: 'Zobacz mapę cieplną, swoje podróże, miejsca i kraje.' },
    {
      title: 'Zapisz podróż jako GPX.',
      body: 'Otwórz ją w przeglądarce GPX albo zaimportuj do aplikacji Traceata.',
    },
  ],
  privacy: [
    'Twoja historia lokalizacji jest odczytywana w przeglądarce. Nigdy nie jest przesyłana, przechowywana ani nigdzie wysyłana, a zamknięcie strony ją usuwa.',
    'Miejsce zamieszkania jest ustalane na Twoim urządzeniu, aby znaleźć podróże. Nigdy nie jest pokazywane i jest pomijane w zapisywanych plikach GPX.',
    'Mapa jest wyłączona, dopóki jej nie otworzysz. Wtedy Twoja przeglądarka wczytuje kafelki mapy z OpenFreeMap dla oglądanych obszarów; serwer kafelków widzi te obszary, ale nigdy Twojego pliku.',
  ],
  app: {
    heading: 'Zachowaj podróże, a nie każdy swój krok',
    body: 'Traceata, nasza aplikacja na iPhone’a, nagrywa wybrane przez Ciebie podróże ze zdjęciami i notatkami i trzyma je na Twoim telefonie. Importuje pliki GPX, więc zapisana tu podróż trafi tam od razu. <a href="/google-maps-timeline-alternative/">Porównaj ją z osią czasu Map Google</a>.',
  },
  kicker: 'Darmowa przeglądarka historii lokalizacji',
  heading: 'Zobacz swoją historię lokalizacji, nie oddając jej nikomu.',
  dek: 'Otwórz plik osi czasu wyeksportowany z Map Google i zobacz, gdzie bywasz, rok po roku, z podróżami, miejscami i krajami. Plik jest odczytywany tutaj, w Twojej przeglądarce, i nigdy nie opuszcza Twojego urządzenia.',
  toolLabel: 'Przeglądarka historii lokalizacji',
  howToHeading: 'Jak wyświetlić oś czasu z Map Google',
  /** The tool itself (components/tools/LocationHistory.astro). */
  workspace: {
    dropTitle: 'Upuść tutaj plik historii lokalizacji',
    dropButton: 'Wybierz plik',
    dropFine:
      'Twoja historia lokalizacji jest odczytywana w tej przeglądarce. Nigdy nie jest przesyłana i nic nie jest zachowywane, nawet po odświeżeniu strony.',
    again: 'Otwórz inny plik',
    units: 'Jednostki',
    kilometres: 'Kilometry',
    miles: 'Mile',
    nautical: 'Mile morskie',
    year: 'Rok',
    month: 'Miesiąc',
    stats: {
      distance: 'Przebyty dystans',
      places: 'Odwiedzone miejsca',
      countries: 'Kraje',
      days: 'Zapisane dni',
    },
    ways: 'Sposoby przemieszczania',
    waysEmpty: 'Brak przemieszczeń z dystansem w tym okresie.',
    waysCaption: 'Dystans według sposobu przemieszczania',
    wayColumn: 'Sposób przemieszczania',
    distanceColumn: 'Dystans',
    shareColumn: 'Udział',
    countries: 'Kraje',
    countriesEmpty: 'Nie znaleziono krajów w tym okresie.',
    map: 'Mapa',
    mapShow: 'Pokaż na mapie',
    mapHint:
      'Wczytuje kafelki mapy z OpenFreeMap dla oglądanych obszarów. Serwer kafelków widzi te obszary, ale nigdy Twojego pliku.',
    mapLabel: 'Mapa Twojej historii lokalizacji',
    mapUnavailable: 'Ta przeglądarka nie może narysować mapy. Liczby powyżej nadal działają.',
    fit: 'Pokaż wszystko',
    trips: 'Podróże',
    tripsHint:
      'Podróż to ciąg nocy spędzonych ponad 100 km od miejsca zamieszkania. Miejsce zamieszkania jest ustalane na tym urządzeniu i nigdy nie jest pokazywane.',
    tripsEmpty: 'Nie znaleziono podróży w tym okresie.',
    day: 'Dzień',
    pickDay: 'Wybierz dzień',
    dayEmpty: 'Tego dnia nic nie zapisano.',
    hide: 'Ukryj okolice domu',
    hideHint:
      'Pomija w zapisywanych plikach GPX wszystko w promieniu 500 m od miejsca zamieszkania. Nigdy nie jest ono pokazywane ani zapisywane.',
  },
};

export default copy;
