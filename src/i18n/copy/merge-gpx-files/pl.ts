import type { MergeGpxFilesCopy } from './en';

const copy: MergeGpxFilesCopy = {
  title: 'Scalanie plików GPX online, za darmo i prywatnie | Traceata',
  description:
    'Połącz kilka plików GPX w jeden ślad, w kolejności czasu, z zachowaniem punktów trasy. Za darmo, w przeglądarce: pliki nigdy nie są przesyłane.',

  faqs: [
    {
      q: 'Czy moje pliki GPX są przesyłane?',
      a: 'Nie. Narzędzie odczytuje pliki w Twojej przeglądarce, na Twoim własnym urządzeniu. Nigdy nie są przesyłane, przechowywane ani nigdzie wysyłane, a po zamknięciu strony nic nie zostaje. Jedyne, co strona pobiera, to tło mapy z OpenFreeMap.',
    },
    {
      /** Not translated: the merge tool links to this answer by its id. */
      id: 'why-do-two-of-my-files-overlap',
      q: 'Dlaczego dwa z moich plików się nakładają?',
      a: 'Zwykle ten sam przejazd nagrały dwa urządzenia, na przykład zegarek i telefon, albo jedno nagranie zaczęło się, zanim zatrzymano poprzednie. Scalanie nadal działa, ale nakładający się odcinek jest rysowany dwa razy. Jeśli chcesz mieć przejazd tylko raz, usuń jeden z tych dwóch plików z listy.',
    },
    {
      q: 'Czy scalanie zachowuje tętno i inne dane?',
      a: 'Tak. Każdy punkt zachowuje tętno, kadencję, temperaturę i inne rozszerzenia dokładnie tak, jak zostały zapisane. Jeśli dwa pliki używają tego samego prefiksu dla różnych rozszerzeń, prefiks późniejszego pliku zostaje przemianowany, aby oba pozostały poprawne.',
    },
    {
      q: 'Co dzieje się z punktami trasy?',
      a: 'Punkty trasy ze wszystkich plików są zachowywane w kolejności listy. Punkt o tej samej nazwie co wcześniejszy i leżący w promieniu 10 metrów od niego uznaje się za duplikat i pomija. Wszystkie zaplanowane trasy zostają zachowane.',
    },
    {
      q: 'Ile plików mogę scalić?',
      a: 'Do 50 plików naraz i łącznie 200 MB, przy czym pojedynczy plik może mieć najwyżej 100 MB. To kilka miesięcy codziennych przejazdów.',
    },
    {
      q: 'Czy mogę scalać pliki GPX na iPhonie?',
      a: 'Tak. Stuknij „Wybierz pliki GPX” i zaznacz kilka plików naraz w aplikacji Pliki albo wybierz jeden i dodaj pozostałe przyciskiem „Dodaj pliki”.',
    },
  ],

  og: {
    title: 'Scalanie GPX: cała podróż w jednym śladzie, bez przesyłania',
    description:
      'Upuść kilka plików GPX, sprawdź ich kolejność i pobierz jeden plik. Wszystko dzieje się w Twojej przeglądarce.',
  },
  tool: {
    name: 'Scalanie GPX Traceata',
    requirements: 'Wymaga przeglądarki z obsługą WebGL do wyświetlenia mapy',
  },
  steps: [
    { title: 'Dodaj pliki.', body: 'Upuść je wszystkie powyżej albo je wybierz; kolejne dodasz w każdej chwili.' },
    {
      title: 'Sprawdź kolejność.',
      body: 'Pliki są posortowane według czasu. W razie potrzeby przesuń plik w górę lub w dół.',
    },
    {
      title: 'Wybierz sposób łączenia.',
      body: 'Jeden ślad zachowuje przerwy między plikami; jedna linia je łączy; osobne ślady trzymają każdy plik oddzielnie.',
    },
    {
      title: 'Zastosuj i pobierz.',
      body: 'Sprawdź całą podróż, a potem użyj „Pobierz GPX”. Twoje oryginały się nie zmieniają.',
    },
  ],
  privacy: [
    'Narzędzie odczytuje pliki w Twojej przeglądarce. Nigdy nie są przesyłane, przechowywane ani nigdzie wysyłane.',
    'Twoje oryginalne pliki się nie zmieniają. „Pobierz GPX” zapisuje nowy plik.',
    'Aby narysować mapę, Twoja przeglądarka wczytuje kafelki mapy z <a href="https://openfreemap.org/">OpenFreeMap</a>. Serwer kafelków widzi, który obszar oglądasz, ale nigdy Twoich plików.',
  ],
  app: {
    heading: 'Cała podróż w jednym miejscu',
    body: 'Traceata, nasza aplikacja na iPhone’a, importuje pliki GPX, KML i FIT jako podróże, które trzymasz na telefonie, ze zdjęciami na trasie. Bez konta.',
  },
  kicker: 'Darmowe scalanie GPX',
  heading: 'Scal pliki GPX w jedną podróż.',
  dek: 'Połącz codzienne ślady z całego tygodnia albo przejazd nagrany w częściach w jeden plik GPX. Pliki są odczytywane tutaj, w Twojej przeglądarce, i nigdy nie opuszczają Twojego urządzenia.',
  toolLabel: 'Scalanie GPX',
  howToHeading: 'Jak scalić pliki GPX',
  dropTitle: 'Upuść pliki GPX do scalenia',
  dropButton: 'Wybierz pliki GPX',
};

export default copy;
