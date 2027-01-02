import type { SplitGpxFileCopy } from './en';

const copy: SplitGpxFileCopy = {
  title: 'Podziel plik GPX na dni lub odcinki, za darmo | Traceata',
  description:
    'Podziel jeden ślad GPX na dni, etapy lub równe części albo przetnij go tam, gdzie chcesz. Za darmo, w przeglądarce: plik nie jest przesyłany.',

  faqs: [
    {
      q: 'Czy mój plik GPX jest przesyłany?',
      a: 'Nie. Narzędzie odczytuje plik w Twojej przeglądarce, na Twoim własnym urządzeniu. Nigdy nie jest przesyłany, przechowywany ani nigdzie wysyłany, a po zamknięciu strony nic nie zostaje. Jedyne, co strona pobiera, to tło mapy z OpenFreeMap.',
    },
    {
      q: 'Jakiej strefy czasowej używa podział według dni?',
      a: 'Domyślnie strefy zapisanej w czasach samego pliku, więc dzień kończy się o północy tam, gdzie odbywał się przejazd. Zamiast tego możesz przełączyć się na strefę czasową tego urządzenia. Dni bez punktów nie tworzą części.',
    },
    {
      q: 'Dlaczego punkt podziału jest w obu częściach?',
      a: 'Przy podziale na równe części lub w wybranych punktach punkt podziału kończy jedną część i zaczyna następną, więc części łączą się na mapie bez przerwy. Podział według dni lub na postojach umieszcza każdy punkt w dokładnie jednej części.',
    },
    {
      q: 'Co dzieje się z punktami trasy i trasami?',
      a: 'Każdy punkt trasy trafia do części z najbliższym mu punktem śladu albo do każdej części, jeśli zaznaczysz „Kopiuj punkty trasy do każdej części”. Zaplanowane trasy z pliku zostają w części 1. Tętno, kadencja i inne rozszerzenia zostają w każdym punkcie.',
    },
    {
      q: 'Jak otworzyć plik ZIP na iPhonie?',
      a: 'Stuknij plik ZIP w aplikacji Pliki, a iPhone rozpakuje go do folderu. Aby użyć jednej części, otwórz ją stamtąd albo pobierz pojedynczą część przyciskiem „Pobierz”.',
    },
    {
      q: 'Czy jest limit rozmiaru?',
      a: 'Do 100 MB dla otwieranego pliku, tak jak w aplikacji Traceata. Można podzielić plik na maksymalnie 100 części.',
    },
  ],

  og: {
    title: 'Podziel plik GPX: jeden plik na dzień lub etap, bez przesyłania',
    description:
      'Upuść plik GPX, wybierz sposób podziału i pobierz części pojedynczo albo jako ZIP. Wszystko dzieje się w Twojej przeglądarce.',
  },
  tool: {
    name: 'Dzielenie GPX Traceata',
    requirements: 'Wymaga przeglądarki z obsługą WebGL do wyświetlenia mapy',
  },
  steps: [
    { title: 'Wybierz plik.', body: 'Upuść plik .gpx powyżej albo go wybierz.' },
    {
      title: 'Wybierz sposób podziału.',
      body: 'Według dni, na postojach, na równe części lub w punktach wybranych na mapie.',
    },
    {
      title: 'Sprawdź części.',
      body: 'Każda część jest na liście z dystansem i czasem i ma na mapie własny kolor.',
    },
    { title: 'Pobierz.', body: 'Po jednej części albo wszystkie naraz w pliku ZIP.' },
  ],
  privacy: [
    'Narzędzie odczytuje plik w Twojej przeglądarce. Nigdy nie jest on przesyłany, przechowywany ani nigdzie wysyłany.',
    'Twój oryginalny plik się nie zmienia. Każde pobranie to nowy plik.',
    'Aby narysować mapę, Twoja przeglądarka wczytuje kafelki mapy z <a href="https://openfreemap.org/">OpenFreeMap</a>. Serwer kafelków widzi, który obszar oglądasz, ale nigdy Twojego pliku.',
  ],
  app: {
    heading: 'Jedna podróż, każdy jej dzień',
    body: 'Traceata, nasza aplikacja na iPhone’a, importuje pliki GPX, KML i FIT i trzyma każdą podróż ze zdjęciami i notatkami na Twoim telefonie. Bez konta.',
  },
  kicker: 'Darmowe dzielenie GPX',
  heading: 'Podziel plik GPX na dni lub etapy.',
  dek: 'Potnij jedno długie nagranie na osobny plik na każdy dzień, na długich postojach, na równe części albo tam, gdzie chcesz. Plik jest odczytywany tutaj, w Twojej przeglądarce, i nigdy nie opuszcza Twojego urządzenia.',
  toolLabel: 'Dzielenie GPX',
  howToHeading: 'Jak podzielić plik GPX',
  dropTitle: 'Upuść plik GPX do podzielenia',
  dropButton: 'Wybierz plik GPX',
};

export default copy;
