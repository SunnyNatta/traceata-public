import type { GpxTrimmerCopy } from './en';

const copy: GpxTrimmerCopy = {
  title: 'Przycinanie GPX: skróć ślad i ukryj swój dom | Traceata',
  description:
    'Przytnij początek i koniec śladu GPX, ukryj wszystko w pobliżu domu i usuń czasy. Za darmo, w przeglądarce: plik nigdy nie jest przesyłany.',
  faqs: [
    {
      q: 'Czy mój plik GPX jest przesyłany?',
      a: 'Nie. Narzędzie odczytuje plik w Twojej przeglądarce, na Twoim własnym urządzeniu. Nigdy nie jest przesyłany, przechowywany ani nigdzie wysyłany, a po zamknięciu strony nic nie zostaje. Jedyne, co strona pobiera, to tło mapy z OpenFreeMap.',
    },
    {
      q: 'Czy zachowuje tętno i kadencję?',
      a: 'Tak, chyba że włączysz opcję „Dane czujników i urządzenia”. Tętno, kadencja i inne rozszerzenia zostają w każdym zachowanym punkcie, dokładnie tak, jak zostały zapisane.',
    },
    {
      q: 'Dlaczego strefa prywatności nie jest dokładnie wokół mojego domu?',
      a: 'Środek strefy jest lekko i losowo przesunięty, o jedną czwartą do połowy jej promienia, aby luka w śladzie nie wskazywała prosto na Twoje drzwi. Mapa pokazuje obszar, który zostanie ukryty.',
    },
    {
      q: 'Czy mogę przyciąć zaplanowaną trasę?',
      a: 'Jeszcze nie. Narzędzie przycina nagrane ślady, a zaplanowane trasy w pliku zostają bez zmian.',
    },
    {
      q: 'Czy inne aplikacje przyjmą przycięty plik?',
      a: 'Przycięty plik to standardowy plik GPX 1.1, który zachowuje przestrzenie nazw i rozszerzenia oryginału. Nie obiecujemy, jak odczyta go inna usługa.',
    },
    {
      q: 'Jak duży plik można otworzyć?',
      a: 'Do 100 MB, tak jak w aplikacji Traceata. Jednodniowa wędrówka otwiera się od razu; pliki z punktami z kilku tygodni mogą na telefonie potrzebować kilku sekund.',
    },
  ],
  og: {
    title: 'Przycinanie GPX: skróć ślad i ukryj, gdzie mieszkasz',
    description:
      'Upuść plik GPX, obetnij jego początek i koniec, ukryj swój dom i pobierz czystą kopię. Wszystko dzieje się w Twojej przeglądarce.',
  },
  tool: { name: 'Przycinanie GPX Traceata', requirements: 'Wymaga przeglądarki z obsługą WebGL do wyświetlenia mapy' },
  steps: [
    { title: 'Wybierz plik.', body: 'Upuść plik .gpx powyżej albo go wybierz.' },
    {
      title: 'Wybierz, co zostaje.',
      body: 'Przesuń suwaki „Zachowaj od” i „do”. Na mapie to, co zostaje, jest złote.',
    },
    {
      title: 'Ukryj swoje miejsca.',
      body: 'Włącz strefę prywatności na początku lub na końcu. Wszystko w jej pobliżu zostanie usunięte, nawet jeśli ślad przechodzi tamtędy ponownie później.',
    },
    {
      title: 'Zastosuj i pobierz.',
      body: 'Zastosuj przycięcie, sprawdź liczby, a potem użyj „Pobierz GPX”. Twój oryginalny plik się nie zmienia.',
    },
  ],
  privacy: [
    'Narzędzie odczytuje plik w Twojej przeglądarce. Nigdy nie jest on przesyłany, przechowywany ani nigdzie wysyłany.',
    'Strefy prywatności są lekko i losowo przesuwane, aby luka w śladzie nie wskazywała ich środka.',
    'Aby narysować mapę, Twoja przeglądarka wczytuje kafelki mapy z <a href="https://openfreemap.org/">OpenFreeMap</a>. Serwer kafelków widzi, który obszar oglądasz, ale nigdy Twojego pliku.',
  ],
  app: {
    heading: 'Nagrywaj podróże, które zostają prywatne',
    body: 'Traceata, nasza aplikacja na iPhone’a, trzyma każdą podróż na Twoim urządzeniu: bez konta, bez kopii w chmurze. Importuje pliki GPX, KML i FIT, a Ty decydujesz, co udostępniasz.',
  },
  kicker: 'Darmowe przycinanie GPX',
  heading: 'Przytnij ślad GPX i ukryj, gdzie mieszkasz.',
  dek: 'Obetnij początek i koniec śladu, ukryj wszystko w pobliżu domu i pobierz czysty plik GPX do udostępnienia. Plik jest odczytywany tutaj, w Twojej przeglądarce, i nigdy nie opuszcza Twojego urządzenia.',
  toolLabel: 'Przycinanie GPX',
  howToHeading: 'Jak przyciąć plik GPX',
  dropTitle: 'Upuść plik GPX do przycięcia',
  dropButton: 'Wybierz plik GPX',
};

export default copy;
