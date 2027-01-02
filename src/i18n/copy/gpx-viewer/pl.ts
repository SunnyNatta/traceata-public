import type { GpxViewerCopy } from './en';

const copy: GpxViewerCopy = {
  title: 'Darmowa przeglądarka i edytor GPX bez przesyłania | Traceata',
  description:
    'Zobacz plik GPX na mapie z danymi, przytnij go, ukryj swój dom lub scal z innymi plikami. Za darmo i bez przesyłania czegokolwiek.',

  faqs: [
    {
      q: 'Czy mój plik GPX jest gdzieś przesyłany?',
      a: 'Nie. Plik odczytuje Twoja przeglądarka na Twoim własnym urządzeniu. Nigdy nie jest przesyłany, przechowywany ani nigdzie wysyłany, a po zamknięciu strony nic nie zostaje. Jedyne, co strona pobiera, to tło mapy z OpenFreeMap.',
    },
    {
      q: 'Czy to coś kosztuje albo wymaga konta?',
      a: 'Nie. Przeglądarka GPX jest darmowa, nie wymaga konta i nie ma limitu otwieranych plików. Kolejny plik po prostu zastępuje ten na ekranie.',
    },
    {
      q: 'Czy działa na iPhonie?',
      a: 'Tak. Stuknij „Wybierz plik GPX” i wybierz go w aplikacji Pliki, w iCloud Drive albo w folderze, do którego zapisano go z Poczty lub przez AirDrop. Mapę przesuwaj dwoma palcami, żeby jednym palcem nadal przewijać stronę.',
    },
    {
      q: 'Dlaczego podejście jest mniejsze niż w innej aplikacji?',
      a: 'Każda aplikacja inaczej wygładza wysokość. Ta przeglądarka liczy podejścia i zejścia tak samo jak aplikacja Traceata: sumuje zmiany między punktami i pomija każdą zmianę mniejszą niż 3 metry, co odfiltrowuje szum GPS.',
    },
    {
      q: 'Dlaczego nie widzę czasu ani prędkości?',
      a: 'Czas i prędkość wymagają czasu w każdym punkcie. Pliki z narzędzi do planowania i kreatorów tras często mają tylko położenia, więc przeglądarka pokazuje dystans i wysokość, a czas i prędkość pomija.',
    },
    {
      q: 'Czy mogę tu edytować plik GPX?',
      a: 'Tak. Karta „Przytnij” obcina początek i koniec śladu, ukrywa wszystko w pobliżu Twojego domu lub miejsca, w którym kończy się trasa, i usuwa czasy albo dane tętna. Karta „Oczyść” usuwa skoki GPS i skupiska punktów z długich postojów oraz może przyciąć ślad do limitu punktów. Karta „Podziel” dzieli jeden długi ślad na dni, etapy lub równe części. Karta „Zdjęcia” umieszcza Twoje zdjęcia na śladzie według czasu i może dodać je jako punkty trasy. Każdą zmianę można cofnąć, a „Pobierz GPX” zapisuje wynik jako nowy plik.',
    },
    {
      q: 'Czy mogę zrobić film z mojego śladu?',
      a: 'Tak. Karta „Film” zamienia ślad w plik MP4, w którym trasa sama rysuje się na mapie, a dystans, czas i podejście rosną na bieżąco. Film powstaje w Twojej przeglądarce i nic nie jest przesyłane.',
    },
    {
      q: 'Czy mogę zobaczyć swoje zdjęcia na śladzie?',
      a: 'Tak. Dodaj zdjęcia JPEG na karcie „Zdjęcia”. Każde trafia w miejsce, w którym zostało zrobione, dopasowane według czasu, tak jak robi to aplikacja Traceata. Twoje zdjęcia nie są przesyłane ani zmieniane.',
    },
    {
      q: 'Czy mogę tu scalić pliki GPX?',
      a: 'Tak. Upuść kilka plików naraz albo otwórz jeden i dodaj pozostałe na karcie „Scal”. Zostaną ułożone według czasu, Ty wybierasz sposób ich połączenia, a „Pobierz GPX” zapisze całą podróż jako jeden plik.',
    },
    {
      q: 'Czy oryginalny plik się zmienia?',
      a: 'Nie. Nic nie jest nigdy zapisywane z powrotem do Twojego pliku. „Pobierz GPX” zapisuje nową kopię, a otwarty plik zostaje dokładnie taki, jaki był.',
    },
    {
      q: 'Czy otworzy pliki KML, FIT lub TCX?',
      a: 'Tak w przypadku KML, KMZ, GeoJSON, TCX i CSV: otwierają się jak GPX, a „Eksport” zapisuje je w innym formacie. FIT nie jest jeszcze obsługiwany; pliki FIT importuje aplikacja Traceata na iPhonie.',
    },
    {
      q: 'Jak duży plik można otworzyć?',
      a: 'Do 100 MB, tak jak w aplikacji Traceata. Jednodniowa wędrówka otwiera się od razu; pliki z punktami z kilku tygodni mogą na telefonie potrzebować kilku sekund.',
    },
  ],

  og: {
    title: 'Darmowa przeglądarka GPX: ślad na mapie, bez przesyłania',
    description:
      'Upuść plik GPX, aby zobaczyć trasę, dystans, czas, prędkość, podejście i wysokość. Wszystko dzieje się w Twojej przeglądarce.',
  },
  tool: {
    name: 'Przeglądarka i edytor GPX Traceata',
    requirements: 'Wymaga przeglądarki z obsługą WebGL do wyświetlenia mapy',
  },
  steps: [
    {
      title: 'Wybierz plik.',
      body: 'Upuść plik .gpx na pole powyżej albo go wybierz (otwierają się też KML, KMZ, GeoJSON, TCX i CSV). Na iPhonie plik otwiera się z aplikacji Pliki, więc działają pliki GPX zapisane z Poczty, przez AirDrop lub w iCloud Drive.',
    },
    {
      title: 'Zobacz go na mapie.',
      body: 'Każdy ślad i każda trasa mają własny kolor, a trasy są przerywane. Okrągły znacznik to start, a flaga to koniec. Stuknij pinezkę punktu trasy, aby przeczytać jego nazwę i notatkę.',
    },
    {
      title: 'Przejrzyj panel.',
      body: 'Dystans, czas, prędkość, podejście oraz najwyższy i najniższy punkt znajdziesz w panelu informacji. Na telefonie przeciągnij go w górę, by zobaczyć więcej, lub w dół, by odsłonić mapę. Przesuwaj się po wykresach prędkości i wysokości, aby zobaczyć, gdzie działa się każda część podróży.',
    },
    {
      title: 'W razie potrzeby edytuj.',
      body: 'Kartami u góry panelu przytniesz plik, usuniesz skoki GPS, podzielisz go na dni lub etapy, scalisz z innymi albo wyeksportujesz jako KML, GeoJSON, TCX lub CSV. Każdą zmianę można cofnąć, a „Pobierz GPX” zapisuje wynik.',
    },
    {
      title: 'Otwórz kolejny.',
      body: 'Nowy plik zastępuje ten na ekranie. Aby zamiast tego połączyć kilka plików, upuść je razem lub użyj karty „Scal”; możesz też dodać zdjęcia, by zobaczyć je na trasie. Nic nie jest zapisywane.',
    },
  ],
  privacy: [
    'Większość przeglądarek GPX online przesyła plik na swój serwer, aby go narysować. Ta tego nie robi: plik odczytuje Twoja przeglądarka na Twoim urządzeniu i znika po zamknięciu strony. Bez konta, bez plików cookie, bez zachowanej kopii.',
    'Aby narysować ulice i teren, Twoja przeglądarka pobiera kafelki mapy z <a href="https://openfreemap.org/">OpenFreeMap</a>. Jak każda strona internetowa, serwer kafelków widzi Twój adres IP i fragment mapy, który oglądasz, ale nigdy Twojego śladu.',
  ],
  app: {
    heading: 'Zachowaj podróże razem ze zdjęciami',
    body: 'Traceata, nasza aplikacja na iPhone’a, importuje pliki GPX, KML i FIT oraz treningi z Apple Health (<a href="/blog/import-gpx-fit-apple-health/">jak przenieść dawne podróże</a>) i umieszcza na trasie zrobione przez Ciebie zdjęcia. Tak jak ta przeglądarka, wszystko trzyma na Twoim urządzeniu.',
  },
  kicker: 'Darmowa przeglądarka i edytor GPX',
  heading: 'Oglądaj i edytuj plik GPX bez przesyłania.',
  dek: 'Upuść plik GPX, aby zobaczyć trasę, jej liczby i wykresy, a potem przytnij go, ukryj miejsce zamieszkania i pobierz czystą kopię. Plik jest odczytywany tutaj, w Twojej przeglądarce, i nigdy nie opuszcza Twojego urządzenia.',
  toolLabel: 'Obszar roboczy GPX',
  howToHeading: 'Jak wyświetlić plik GPX',
  reference: {
    heading: 'Co oznaczają liczby',
    intro:
      'Przeglądarka oblicza każdą liczbę tak samo jak aplikacja Traceata przy imporcie pliku GPX, więc plik pokazuje te same wartości tutaj i w aplikacji. Wszystkie ślady, segmenty i trasy w pliku liczą się jako jedna podróż.',
    rows: [
      {
        label: 'Dystans',
        body: 'Odległości między kolejnymi parami punktów, mierzone po powierzchni Ziemi i zsumowane.',
      },
      { label: 'Czas', body: 'Od czasu pierwszego punktu do czasu ostatniego. Wymaga czasu w każdym punkcie.' },
      { label: 'Średnia prędkość', body: 'Dystans podzielony przez czas.' },
      {
        label: 'Maks. prędkość',
        body: 'Najszybszy odcinek trwający od 5 do 10 sekund, po odrzuceniu skoków GPS, więc jeden błędny punkt nie pokaże 300 km/h.',
      },
      {
        label: 'Podejście i zejście',
        body: 'Wzniesienia i spadki między punktami, z pominięciem zmian poniżej 3 metrów, które są głównie szumem GPS.',
      },
      { label: 'Najwyżej i najniżej', body: 'Najwyższa i najniższa wysokość w pliku.' },
      {
        label: 'Nakładka mapy',
        body: 'Koloruje trasę według prędkości (od szybkiej do postoju, w skali dla marszu, roweru lub jazdy samochodem) albo według wysokości. Wymaga czasów lub wysokości w pliku.',
      },
    ],
  },
};

export default copy;
