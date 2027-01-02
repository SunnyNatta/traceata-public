import type { GeotagPhotosCopy } from './en';

const copy: GeotagPhotosCopy = {
  title: 'Geotagowanie zdjęć ze śladu GPX, za darmo | Traceata',
  description:
    'Dodaj lokalizację GPS do zdjęć z aparatu, dopasowując ich czas do śladu GPX. Za darmo i prywatnie: zdjęcia i ślad zostają w przeglądarce.',
  faqs: [
    {
      q: 'Czy moje zdjęcia są przesyłane?',
      a: 'Nie. Zdjęcia i ślad są odczytywane w Twojej przeglądarce, na Twoim własnym urządzeniu. Nigdy nie są przesyłane, przechowywane ani nigdzie wysyłane, a po zamknięciu strony nic nie zostaje. Jedyne, co strona pobiera, to tło mapy z OpenFreeMap.',
    },
    {
      q: 'Zegar w moim aparacie był źle ustawiony. Co robić?',
      a: 'Wybierz strefę czasową, na którą był ustawiony zegar aparatu. Jeśli się spieszył lub spóźniał, wpisz, o ile minut i sekund, albo przy jednym zdjęciu naciśnij „To zdjęcie zrobiono tutaj” i wskaż jego miejsce na śladzie: korekta wyliczy się z tego, a wszystkie zdjęcia przesuną się razem z nim.',
    },
    {
      q: 'Dlaczego niektóre zdjęcia są daleko od śladu?',
      a: 'Każde zdjęcie trafia do punktu śladu najbliższego mu w czasie. Zdjęcie zrobione przed rozpoczęciem śladu, po jego końcu lub w przerwie w nagraniu ląduje w najbliższym punkcie, a jego wiersz pokazuje, jak daleko jest od właściwego miejsca. Najpierw sprawdź strefę czasową i zegar aparatu.',
    },
    {
      q: 'Czy działa ze zdjęciami RAW lub HEIC?',
      a: 'Jeszcze nie. Na razie obsługiwane są tylko zdjęcia JPEG. Na iPhonie opcja Ustawienia › Aparat › Formaty › Najbardziej zgodny sprawia, że nowe zdjęcia są w JPEG, a udostępnianie z aplikacji Zdjęcia może wyeksportować JPEG.',
    },
    {
      q: 'Czy Lightroom i Zdjęcia Google zobaczą lokalizację?',
      a: 'Lokalizacja jest zapisywana jako standardowe dane GPS w EXIF, w tym samym miejscu, w którym umieszczają ją inne aparaty i telefony, więc aplikacje odczytujące lokalizację zdjęcia ją odczytają. Dodawana jest tylko lokalizacja: obraz jest kopiowany dokładnie, a Twoje pola daty i godziny pozostają bez zmian.',
    },
    {
      q: 'Czy potrzebuję tego, jeśli używam Traceata?',
      a: 'Nie. Traceata, nasza aplikacja na iPhone’a, umieszcza zrobione przez Ciebie zdjęcia na trasie każdej podróży według czasu, nawet zdjęcia bez lokalizacji, i trzyma je na Twoim telefonie.',
    },
  ],
  og: {
    title: 'Geotagowanie zdjęć ze śladu GPX w przeglądarce',
    description:
      'Dopasuj zdjęcia z aparatu do śladu GPX według czasu i pobierz kopie z zapisanym miejscem. Nic nie jest przesyłane.',
  },
  tool: {
    name: 'Geotagowanie zdjęć Traceata',
    requirements: 'Wymaga przeglądarki z obsługą WebGL do wyświetlenia mapy',
  },
  steps: [
    { title: 'Otwórz ślad.', body: 'Upuść plik .gpx powyżej albo go wybierz.' },
    { title: 'Dodaj zdjęcia.', body: 'Wybierz zdjęcia JPEG z aparatu.' },
    {
      title: 'Zsynchronizuj zegary.',
      body: 'Wybierz strefę czasową aparatu albo wskaż miejsce zdjęcia na śladzie, aby ustawić korektę.',
    },
    { title: 'Pobierz.', body: 'Kopie z zapisaną lokalizacją; Twoje oryginały się nie zmieniają.' },
  ],
  privacy: [
    'Twoje zdjęcia i ślad są odczytywane w przeglądarce i nigdy nie są przesyłane.',
    'Obrazy są kopiowane dokładnie: nic nie jest ponownie kompresowane.',
    'Aby narysować mapę, Twoja przeglądarka wczytuje kafelki mapy z <a href="https://openfreemap.org/">OpenFreeMap</a>. Serwer kafelków widzi, który obszar oglądasz, ale nigdy Twoich plików.',
  ],
  app: {
    heading: 'Zdjęcia na trasie, automatycznie',
    body: 'Traceata, nasza aplikacja na iPhone’a, umieszcza Twoje zdjęcia na trasie każdej podróży według czasu, nawet zdjęcia bez lokalizacji, i trzyma je na Twoim telefonie. Bez konta.',
  },
  kicker: 'Darmowe geotagowanie zdjęć',
  heading: 'Umieść zdjęcia z aparatu na mapie.',
  dek: 'Aparat wie, kiedy zrobiono każde zdjęcie; ślad GPX wie, w którym miejscu to było. Dopasuj je i zapisz miejsce w kopiach zdjęć. Wszystko dzieje się tutaj, w Twojej przeglądarce.',
  toolLabel: 'Geotagowanie zdjęć',
  howToHeading: 'Jak geotagować zdjęcia z pliku GPX',
  dropTitle: 'Najpierw upuść swój ślad GPX',
  dropButton: 'Wybierz plik GPX',
};

export default copy;
