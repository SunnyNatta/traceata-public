import type { GpxToVideoCopy } from './en';

const copy: GpxToVideoCopy = {
  title: 'GPX na film: animuj trasę za darmo, bez przesyłania | Traceata',
  description:
    'Zamień plik GPX w film z podróży: trasa sama rysuje się na mapie, a dystans, czas i podejście rosną. Za darmo, tworzony w przeglądarce.',
  faqs: [
    {
      q: 'Czy mój plik GPX jest przesyłany, żeby powstał film?',
      a: 'Nie. Twoja przeglądarka odczytuje plik i rysuje każdą klatkę na Twoim urządzeniu. Pobierane jest tylko tło mapy, z OpenFreeMap.',
    },
    {
      q: 'Co dostaję?',
      a: 'Plik MP4 w 720p lub 1080p, pionowy, kwadratowy lub poziomy, o długości 15, 30 lub 60 sekund, gotowy na Instagram, TikTok, YouTube albo do wysłania w wiadomości.',
    },
    {
      q: 'Czy działa na iPhonie i Androidzie?',
      a: 'Tak, w aktualnej wersji Safari, Chrome, Edge lub Firefox. Na telefonie film powstaje nieco dłużej niż na komputerze.',
    },
    {
      q: 'Mój plik nie ma czasów. Czy da się z niego zrobić film?',
      a: 'Tak. Trasa rysuje się wtedy w równym tempie na całej długości, a czas jest pomijany w statystykach.',
    },
    {
      q: 'Dlaczego w rogu jest informacja o autorach mapy?',
      a: 'Mapa powstaje z danych OpenStreetMap, których licencja wymaga podania źródła wszędzie, gdzie mapa jest pokazywana, także w filmie.',
    },
  ],
  og: {
    title: 'GPX na film: animuj swoją trasę w przeglądarce',
    description:
      'Upuść plik GPX i pobierz MP4, w którym trasa sama rysuje się na mapie, a dystans, czas i podejście rosną. Nic nie jest przesyłane.',
  },
  tool: {
    name: 'GPX na film Traceata',
    requirements: 'Wymaga przeglądarki z obsługą WebGL i kodowania wideo WebCodecs',
  },
  steps: [
    {
      title: 'Otwórz ślad.',
      body: 'Upuść plik GPX albo KML, TCX lub GeoJSON. Jeśli chcesz mieć zdjęcia w filmie, dodaj je na karcie „Zdjęcia”.',
    },
    {
      title: 'Wybierz format i długość.',
      body: 'Pionowy do relacji, kwadratowy do aktualności, poziomy na ekran. 15, 30 lub 60 sekund, w 720p lub 1080p.',
    },
    {
      title: 'Utwórz film i zapisz MP4.',
      body: 'Twoja przeglądarka rysuje każdą klatkę i zapisuje plik MP4, który możesz opublikować gdziekolwiek. Nic nie jest przesyłane.',
    },
  ],
  privacy: [
    'Twój ślad i zdjęcia są odczytywane w przeglądarce. Film powstaje na Twoim urządzeniu i nic z tego nie jest przesyłane, przechowywane ani nigdzie wysyłane.',
    'Aby narysować mapę, Twoja przeglądarka wczytuje kafelki mapy z <a href="https://openfreemap.org/">OpenFreeMap</a>. Serwer kafelków widzi, który obszar oglądasz, ale nigdy Twoich plików.',
  ],
  app: {
    heading: 'Chcesz map satelitarnych i zdjęć wybranych za Ciebie?',
    body: 'Aplikacja Traceata na iPhone’a nagrywa podróż, znajduje Twoje zdjęcia po czasie i miejscu i tworzy film z mapami satelitarnymi, notatkami i w jakości do 4K. Do 5 podróży za darmo. <a href="/trip-video/">Zobacz filmy z podróży w aplikacji</a>.',
  },
  kicker: 'Darmowe narzędzie',
  heading: 'Zamień plik GPX w film z podróży',
  dek: 'Trasa sama rysuje się na mapie, a dystans, czas i podejście rosną na bieżąco. Twoje zdjęcia mogą pojawiać się tam, gdzie zostały zrobione. Wszystko powstaje w Twojej przeglądarce i nic nie jest przesyłane.',
  toolLabel: 'GPX na film',
  howToHeading: 'Jak zamienić plik GPX w film',
  dropTitle: 'Upuść plik GPX, aby zrobić film',
  dropButton: 'Wybierz plik GPX',
};

export default copy;
