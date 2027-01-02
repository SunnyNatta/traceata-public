import type { TravelYearPosterCopy } from './en';

const copy: TravelYearPosterCopy = {
  title: 'Twój rok podróży na plakacie, z plików GPX | Traceata',
  description:
    'Zamień rok plików GPX w plakat z każdą trasą, dystansem, podejściem, dniami w drodze i krajami. Za darmo, prywatnie, w Twojej przeglądarce.',
  faqs: [
    {
      q: 'Czy moje pliki są przesyłane?',
      a: 'Nie. Narzędzie odczytuje pliki GPX w Twojej przeglądarce, na Twoim własnym urządzeniu, i tam też rysuje plakat. Nic nie jest przesyłane, przechowywane ani nigdzie wysyłane, a po zamknięciu strony nic nie zostaje. Nie jest używana żadna usługa map.',
    },
    {
      q: 'Skąd pochodzą granice?',
      a: 'Z Natural Earth, publicznie dostępnego zbioru danych mapowych: kraje oraz stany, prowincje lub hrabstwa w ich obrębie. Granice są dostarczane z tą stroną i uproszczone, więc rysuje je Twoje urządzenie, a strona nie prosi o nic żadnej usługi map. Regiony danego kraju są wczytywane dopiero wtedy, gdy przecina go któryś z Twoich śladów.',
    },
    {
      q: 'Co liczy się jako region?',
      a: 'Pierwszy poziom podziału kraju według Natural Earth: stany w Stanach Zjednoczonych, prowincje w Kanadzie, kraje związkowe w Niemczech. Niektóre kraje są podzielone drobniej, więc Wielka Brytania pokazuje hrabstwa, a Francja departamenty. Region się liczy, gdy leżą w nim co najmniej 3 punkty Twoich uproszczonych śladów. Gdy wszystkie podróże odbywają się w jednym kraju, plakat zamiast kraju wymienia Twoje regiony.',
    },
    {
      q: 'Dlaczego na liście brakuje kraju, przez który prowadziła trasa?',
      a: 'Kraj trafia na listę, gdy leżą w nim co najmniej 3 punkty Twoich uproszczonych śladów, więc droga, która tylko dotyka granicy, nie dodaje sąsiada. Granice też są uproszczone, więc bardzo mały kraj albo krótki odcinek przy wybrzeżu może zostać pominięty.',
    },
    {
      q: 'Czy mogę zrobić plakat ze wszystkich lat?',
      a: 'Tak. Wybierz „Wszystkie lata” na liście „Rok”. Pliki bez czasów pojawiają się tylko tam, bo narzędzie nie może ustalić, do którego roku należą.',
    },
    {
      q: 'Które aplikacje eksportują pliki GPX?',
      a: 'Większość aplikacji do śledzenia tras, jazdy na rowerze lub wędrówek potrafi wyeksportować przejazd lub wędrówkę jako GPX, zwykle ze strony aktywności lub z menu udostępniania. Strona o alternatywie dla Strava na tej witrynie pokazuje przykład, jak wyeksportować i przenieść przejazdy.',
    },
    {
      q: 'Czy mogę go wydrukować?',
      a: 'Tak. Rozmiar „Druk” to A3 w pionie przy 200 dpi (2339 × 3307 pikseli), więc wydruk jest ostry w A3 i mniejszych formatach. „Kwadrat” i „Relacja” są przeznaczone do udostępniania na ekranie.',
    },
  ],
  og: {
    title: 'Twój rok podróży na jednym plakacie',
    description:
      'Upuść pliki GPX i zobacz wszystkie trasy na jednym obrazie, z sumami i krajami. Wszystko dzieje się w przeglądarce: pliki nie opuszczają Twojego urządzenia.',
  },
  tool: { name: 'Plakat roku podróży Traceata' },
  steps: [
    { title: 'Dodaj pliki.', body: 'Upuść pliki GPX z jednego roku albo z kilku lat.' },
    { title: 'Wybierz rok i styl.', body: 'Night lub Paper; kwadrat, relacja lub rozmiar do druku.' },
    { title: 'Sprawdź liczby.', body: 'Sumy, kraje i regiony pochodzą z samych plików.' },
    { title: 'Pobierz.', body: 'Plik PNG gotowy do udostępnienia lub wydruku.' },
  ],
  privacy: [
    'Twoje pliki są odczytywane w przeglądarce i nigdy nie są przesyłane.',
    'Plakat jest rysowany na Twoim urządzeniu. Nie jest używana żadna usługa map, więc nikt nie dowiaduje się, gdzie bywasz.',
    'Początek i koniec każdego śladu są domyślnie pomijane, więc Twój dom nie jest widoczny.',
  ],
  app: {
    heading: 'W przyszłym roku zachowaj każdą podróż ze zdjęciami',
    body: 'Traceata, nasza aplikacja na iPhone’a, nagrywa Twoje podróże i trzyma je na telefonie razem ze zdjęciami i notatkami, a także robi z nich krótkie filmy. Bez konta.',
  },
  kicker: 'Darmowy plakat podróży',
  heading: 'Twój rok podróży na jednym plakacie.',
  dek: 'Upuść pliki GPX i zobacz wszystkie trasy na jednym obrazie, z dystansem, podejściem, dniami w drodze i przebytymi krajami. Tworzony w przeglądarce: pliki nigdy nie opuszczają Twojego urządzenia.',
  toolLabel: 'Plakat roku podróży',
  howToHeading: 'Jak zrobić plakat podróży',
  counted: {
    heading: 'Jak liczone są wartości',
    /** Each row is labelled with the poster's own label for that number (i18n/ui/poster totals). */
    rows: [
      { id: 'distance' as const, body: 'Odległości między kolejnymi parami punktów we wszystkich plikach, zsumowane.' },
      {
        id: 'climb' as const,
        body: 'Wzniesienia między punktami, z pominięciem zmian poniżej 3 metrów, które są głównie szumem GPS.',
      },
      {
        id: 'moving' as const,
        body: 'Czas od pierwszego do ostatniego punktu każdego pliku, zsumowany. Liczą się tylko pliki z czasami.',
      },
      {
        id: 'days' as const,
        body: 'Różne dni kalendarzowe z co najmniej jednym punktem, w strefie czasowej podanej w pliku, a jeśli jej brak, w strefie Twojego urządzenia.',
      },
      { id: 'trips' as const, body: 'Liczba plików na plakacie.' },
      {
        id: 'countries' as const,
        body: 'Kraje, w których leżą co najmniej 3 punkty Twoich uproszczonych śladów, w kolejności, w jakiej do nich dotarto.',
      },
      {
        id: 'regions' as const,
        body: 'Stany, prowincje lub hrabstwa, w których leżą co najmniej 3 punkty Twoich uproszczonych śladów. Gdy każda podróż odbywa się w jednym kraju, Regiony zajmują miejsce Krajów, a plakat wymienia Twoje regiony.',
      },
    ],
    note: 'Suma, która wyniosłaby 0, bo pliki nie mają czasów lub wysokości, jest pomijana na plakacie.',
  },
  /** The tool itself (components/tools/TravelPoster.astro). */
  workspace: {
    dropTitle: 'Upuść tutaj pliki GPX',
    dropButton: 'Wybierz pliki GPX',
    dropFine: 'Pliki są odczytywane w tej przeglądarce. Nigdy nie są przesyłane i nic nie jest zachowywane.',
    addMore: 'Dodaj więcej plików',
    year: 'Rok',
    titleLabel: 'Tytuł',
    subtitle: 'Podtytuł',
    look: 'Styl',
    night: 'Night',
    paper: 'Paper',
    size: 'Rozmiar',
    square: 'Kwadrat',
    story: 'Relacja',
    print: 'Druk',
    units: 'Jednostki',
    kilometres: 'Kilometry',
    miles: 'Mile',
    nautical: 'Mile morskie',
    hide: 'Ukryj początek i koniec każdego śladu',
    hideHint: 'Pomija 200 m na obu końcach, aby plakat nie pokazywał, gdzie mieszkasz.',
    download: 'Pobierz plakat (PNG)',
    share: 'Udostępnij…',
    preview: 'Podgląd plakatu',
    credit: 'Granice krajów i regionów: <a href="https://www.naturalearthdata.com/">Natural Earth</a>.',
  },
};

export default copy;
