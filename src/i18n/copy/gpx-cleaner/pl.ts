import type { GpxCleanerCopy } from './en';

const copy: GpxCleanerCopy = {
  title: 'Czyszczenie GPX: usuń skoki GPS, zmniejsz punkty | Traceata',
  description:
    'Usuń skoki GPS i skupiska z postojów ze śladu GPX i ogranicz go do 500, 2000 lub 10 000 punktów. Za darmo, w przeglądarce, bez przesyłania.',

  faqs: [
    {
      q: 'Czy mój plik jest przesyłany?',
      a: 'Nie. Narzędzie odczytuje plik w Twojej przeglądarce, na Twoim własnym urządzeniu. Nigdy nie jest przesyłany, przechowywany ani nigdzie wysyłany, a po zamknięciu strony nic nie zostaje. Jedyne, co strona pobiera, to tło mapy z OpenFreeMap.',
    },
    {
      q: 'Skąd w moim śladzie skoki?',
      a: 'Sygnał GPS może odbijać się od budynków, w tunelach i od ścian kanionów, więc pojedynczy punkt ląduje setki metrów od miejsca, w którym naprawdę był odbiornik. Ślad wyskakuje w bok i od razu wraca. Skoki dodają dystans, którego nigdy nie przejechano, i prędkość maksymalną, której nigdy nie osiągnięto.',
    },
    {
      q: 'Czy czyszczenie zmieni mój dystans?',
      a: 'Zwykle nieco go skróci, a wyraźnie, jeśli były skoki. Tabela „Przed” i „Po” pokazuje punkty, dystans, maks. prędkość i podejście dla obu wersji i zaznacza każdą wartość, która zmienia się o więcej niż 1 procent.',
    },
    {
      q: 'Ile punktów przyjmie moje urządzenie GPS?',
      a: 'To zależy od urządzenia. Sprawdź w jego instrukcji lub na stronie pomocy, ile najwięcej punktów może mieć jeden ślad, a potem wybierz limit równy tej liczbie lub niższy. Narzędzie zachowuje ważne zakręty i zawsze zostawia początek i koniec każdego segmentu, więc kształt trasy się nie zmienia.',
    },
    {
      q: 'Czy zachowuje dane tętna?',
      a: 'Tak, w każdym zachowanym punkcie. Usunięty punkt zabiera ze sobą swoje tętno, kadencję i inne dane czujników, a punkty, które zostają, nie są zmieniane. Punkty trasy i zaplanowane trasy nigdy nie są ruszane.',
    },
    {
      q: 'Czy może uzupełnić brakującą wysokość?',
      a: 'Nie. Wymagałoby to usługi wysokości, czyli wysłania Twojego śladu na cudzy serwer. Narzędzie tylko usuwa punkty; nigdy nie dodaje ani nie zmienia danych.',
    },
  ],

  og: {
    title: 'Czyszczenie GPX: usuń skoki GPS i zbędne punkty, bez przesyłania',
    description:
      'Upuść plik GPX, zobacz skoki i skupiska z postojów do usunięcia i pobierz czystszy ślad. Wszystko dzieje się w Twojej przeglądarce.',
  },
  tool: {
    name: 'Czyszczenie GPX Traceata',
    requirements: 'Wymaga przeglądarki z obsługą WebGL do wyświetlenia mapy',
  },
  steps: [
    { title: 'Wybierz plik.', body: 'Upuść plik .gpx powyżej albo go wybierz.' },
    { title: 'Sprawdź, co zostanie usunięte.', body: 'Skoki są widoczne na mapie jako czerwone kropki.' },
    {
      title: 'W razie potrzeby zmniejsz.',
      body: 'Wybierz limit punktów dla starszych urządzeń GPS lub stron internetowych.',
    },
    { title: 'Zastosuj i pobierz.', body: 'Jeśli zmienisz zdanie, możesz cofnąć zmianę.' },
  ],
  privacy: [
    'Narzędzie odczytuje plik w Twojej przeglądarce. Nigdy nie jest on przesyłany, przechowywany ani nigdzie wysyłany.',
    'Twój oryginalny plik się nie zmienia. Pobieranie zapisuje nowy plik.',
    'Aby narysować mapę, Twoja przeglądarka wczytuje kafelki mapy z <a href="https://openfreemap.org/">OpenFreeMap</a>. Serwer kafelków widzi, który obszar oglądasz, ale nigdy Twojego pliku.',
  ],
  app: {
    heading: 'Ślady, które od początku wyglądają dobrze',
    body: 'Traceata, nasza aplikacja na iPhone’a, nagrywa Twoje podróże na telefonie i tam je trzyma, razem ze zdjęciami i notatkami. Importuje też pliki GPX, KML i FIT.',
  },
  kicker: 'Darmowe czyszczenie GPX',
  heading: 'Oczyść ślad GPX.',
  dek: 'Usuń skoki GPS i plątaninę punktów z długich postojów, a ślad zmniejsz do liczby punktów, którą przyjmie Twoje urządzenie. Plik jest odczytywany tutaj, w Twojej przeglądarce, i nigdy nie opuszcza Twojego urządzenia.',
  toolLabel: 'Czyszczenie GPX',
  howToHeading: 'Jak oczyścić plik GPX',
  dropTitle: 'Upuść plik GPX do oczyszczenia',
  dropButton: 'Wybierz plik GPX',
  reference: {
    heading: 'Co robi każda reguła',
    intro:
      'Reguły działają w tej kolejności. Każda pokazuje, ile punktów usuwa, a tabela pokazuje wartości przed i po.',
    rows: [
      {
        label: 'Usuń skoki GPS',
        body: 'Punkt jest skokiem, gdy ślad przeskakuje do niego i z powrotem znacznie szybciej, niż pozwala Twoja aktywność (30 km/h pieszo, 120 km/h na rowerze, 300 km/h samochodem, 1000 km/h łodzią, na śniegu lub w powietrzu), a bez czasów, gdy leży ponad 50 m od obu sąsiadów i znacznie dalej, niż oni leżą od siebie. Pierwszy lub ostatni punkt jest usuwany tylko wtedy, gdy leży ponad 500 m od reszty śladu.',
      },
      {
        label: 'Scal skupiska z postojów',
        body: 'Ciąg punktów, który przez co najmniej minutę (lub pięć punktów, gdy brak czasów) pozostaje w promieniu 5, 10 lub 25 m od miejsca, w którym się zaczął, zachowuje tylko pierwszy i ostatni punkt, więc długość postoju zostaje w pliku.',
      },
      {
        label: 'Usuń powtórzone punkty',
        body: 'Punkt w tym samym miejscu i o tym samym czasie co poprzedni.',
      },
      {
        label: 'Zmniejsz do najwyżej',
        body: 'Usuwa punkty najmniej ważne dla kształtu, aż ślad zmieści się w wybranym limicie. Początek i koniec każdego segmentu zostają. Podpowiedź mówi, jak szeroki musi być zakręt, żeby przetrwał.',
      },
    ],
  },
};

export default copy;
