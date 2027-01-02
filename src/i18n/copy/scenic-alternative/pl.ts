// Words of the "Scenic alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { ScenicAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Czy jest alternatywa dla Scenic bez konta?',
    a: 'Traceata nagrywa Twoje przejazdy motocyklem zupełnie bez konta. Nie ma serwerów, więc Twoje przejazdy, zdjęcia i trasy zostają na Twoim iPhonie.',
  },
  {
    q: 'Czy mogę importować i eksportować GPX bez subskrypcji?',
    a: 'Tak. W Traceata import plików GPX, KML i FIT oraz eksport przejazdów jako GPX, KML lub FIT są darmowe. Scenic podaje import i eksport GPX jako funkcje Scenic Premium.',
  },
  {
    q: 'Czy mogę przenieść przejazdy i trasy ze Scenic do Traceata?',
    a: 'Tak, jako pliki GPX. Wyeksportuj je ze Scenic, co wymaga Scenic Premium, a potem zaimportuj przejazdy do Traceata na karcie Podróże. Zaplanowana trasa może trafić tu jako plan, gotowy do jazdy.',
  },
  {
    q: 'Czy Traceata znajduje kręte drogi jak Scenic?',
    a: 'Nie. Traceata wyznacza trasę między ustawionymi przez Ciebie przystankami z Apple Maps i prowadzi nią zakręt po zakręcie podczas nagrywania. Nie wyznacza tras krętych ani widokowych i nie ma publicznej bazy tras. Scenic ma jedno i drugie.',
  },
  {
    q: 'Czy mogę zrobić film z przejazdu?',
    a: 'Tak. Z każdego przejazdu powstaje krótki film, w którym trasa rysuje się sama, a zdjęcia pojawiają się tam, gdzie je zrobiono, tworzony na Twoim iPhonie. Darmowy film jest pionowy, trwa 15 sekund i ma 1080p; odblokowanie dodaje inne formaty, do 60 sekund i 4K.',
  },
  {
    q: 'Czy nagrywa dalej za aplikacją do nawigacji?',
    a: 'Tak. Stuknij „Nagraj” i schowaj telefon. Traceata nagrywa dalej w tle, nawet z inną aplikacją na ekranie, i pokazuje przejazd na ekranie blokady oraz w Dynamic Island.',
  },
  {
    q: 'Czy Traceata kosztuje?',
    a: 'Do 5 przejazdów i 5 zaplanowanych tras możesz trzymać za darmo, na zawsze. Jedna płatność odblokowuje przejazdy i trasy bez limitu oraz pełne filmy. Bez subskrypcji.',
  },
];

const copy: ScenicAlternativeCopy = {
  title: 'Alternatywa dla Scenic: prywatny dziennik jazd | Traceata',
  description:
    'Szukasz alternatywy dla Scenic? Traceata nagrywa przejazdy motocyklem na Twoim iPhonie, z darmowym importem i eksportem GPX oraz filmami. Bez konta.',
  og: {
    title: 'Prywatna alternatywa dla Scenic: Twoje przejazdy na Twoim iPhonie',
    description:
      'Nagrywaj przejazdy bez konta. Darmowy import i eksport GPX oraz filmy z przejazdów z Twoimi zdjęciami, tworzone na iPhonie.',
  },
  kicker: 'Alternatywa dla Scenic',
  h1: 'Prywatna alternatywa dla Scenic do zapisywania przejazdów.',
  dek: 'Traceata nagrywa Twoje przejazdy motocyklem i zachowuje każdy jako stronę, do której można wracać: trasę, zdjęcia tam, gdzie je zrobiono, i liczby. Nie ma konta, import i eksport GPX są darmowe, a wszystko zostaje na Twoim iPhonie.',
  /** The month the claims about Scenic were last checked; shown in the template's sentences. */
  checked: 'grudzień 2026',
  /** What Scenic does that Traceata doesn't. */
  strengths: [
    'Generowanie tras krętych i widokowych oraz losowe pętle (Scenic Premium).',
    'Baza publicznych tras udostępnianych przez innych motocyklistów.',
    'Mapy offline, ostrzeżenia o fotoradarach oraz zamknięcia dróg i zdarzenia drogowe (Scenic Premium).',
    'Apple CarPlay i aplikacja na Androida.',
  ],
  /** The comparison table: row label, then Scenic's cell and Traceata's cell. */
  rows: [
    {
      label: 'Konto',
      other: 'Konto Scenic, zakładane w aplikacji; Twoje dane są przechowywane w bazie danych Scenic',
      traceata: 'Żadnego, nigdy',
    },
    {
      label: 'Dane powiązane z Tobą (informacje o prywatności w App Store)',
      other: 'Dokładne położenie, e-mail, Twoje treści, identyfikator użytkownika i dane o użyciu',
      traceata: 'Żadne: Traceata nie ma serwerów i niczego nie zbiera',
    },
    {
      label: 'Dane używane do śledzenia Cię (informacje o prywatności w App Store)',
      other: 'Identyfikatory',
      traceata: 'Żadne',
    },
    {
      label: 'Import i eksport GPX',
      other: 'Scenic Premium',
      traceata: 'Za darmo: GPX, KML i FIT',
    },
    {
      label: 'Jazda zaplanowaną trasą',
      other: 'Jazda wzdłuż linii za darmo; zakręt po zakręcie ze Scenic Premium',
      traceata: 'Zakręt po zakręcie; 5 zaplanowanych tras za darmo',
    },
    {
      label: 'Twoje zdjęcia',
      other: 'Dodawanie zdjęć podczas przejazdów',
      traceata: 'Zdjęcia z Twojej biblioteki same trafiają na trasę i mogą stać się filmem z przejazdu',
    },
    {
      label: 'Cena',
      other: 'Za darmo, z subskrypcją Scenic Premium',
      traceata: '5 przejazdów za darmo albo jednorazowa płatność',
    },
  ],
  /** HTML. */
  moveSteps: [
    '<b>Wyeksportuj ze Scenic.</b> Wyeksportuj nagrane przejazdy i zaplanowane trasy jako GPX. Strona Scenic Premium podaje eksport jako funkcję Scenic Premium.',
    '<b>Zaimportuj przejazdy.</b> W Traceata stuknij „Importuj” na karcie Podróże i wybierz pliki albo otwórz je z Plików, Poczty lub przez AirDrop. Każdy przejazd staje się podróżą, a zdjęcia zrobione w jego trakcie dołączają do niego na mapie. <a href="/blog/import-gpx-fit-apple-health/">Więcej o imporcie</a>.',
    '<b>Przenieś też trasy.</b> Na karcie Plany wybierz „Importuj trasę”. Przy następnym przejeździe będzie gotowa do jazdy zakręt po zakręcie.',
  ],
  faqs,
  /** Where the claims about Scenic come from. Keep each url as it is. */
  sources: [
    {
      label: 'Scenic Premium: funkcje darmowe i premium',
      url: 'https://scenic.app/premium/',
    },
    {
      label: 'Scenic Motorcycle Navigation w App Store, w tym prywatność w aplikacji',
      url: 'https://apps.apple.com/app/id1089668246',
    },
    {
      label: 'Polityka prywatności Scenic',
      url: 'https://scenic.app/privacy-policy',
    },
    {
      label: 'Logowanie do aplikacji webowej Scenic („Create one in the Scenic mobile app”)',
      url: 'https://scenicapp.space',
    },
  ],
  /** The page's own feature sections, keyed by section. alt describes the screenshot; paragraphs and more are HTML. */
  features: {
    riders: {
      alt: 'Nagrywanie nocą: mapa 3D z banerem zakrętu, godzina przyjazdu oraz przyciski Pauza i Dodaj notatkę',
      heading: 'Stworzona do jazdy',
      paragraphs: [
        'Wybierz Turystykę motocyklową lub Motocykl adventure (ADV), stuknij „Nagraj” i schowaj telefon. Traceata działa dalej za aplikacją do nawigacji, a przejazd widać na ekranie blokady i w Dynamic Island. Zaplanuj wypad na cały dzień, ustawiając przystanki: Traceata wyznaczy trasę drogową z Apple Maps, a po wyznaczeniu prowadzenie nią działa offline.',
      ],
      more: 'Wyprawa na tydzień? <a href="/blog/multi-day-adventure/">Nagraj całą podróż jako jedną przygodę →</a>',
    },
    rideVideo: {
      alt: 'Zdjęcia wybrane do filmu z podróży, dobrane automatycznie, ze wskazówką: stuknij, aby usunąć, dotknij i przytrzymaj, aby zobaczyć',
      heading: 'Twój przejazd jako film z Twoimi zdjęciami',
      paragraphs: [
        'Po powrocie zamień przejazd w krótki film: trasa rysuje się sama na mapie, a zdjęcia zrobione po drodze pojawiają się tam, gdzie były postoje. Traceata wybiera zdjęcia i renderuje film na Twoim iPhonie, bez wysyłania. <a href="/trip-video/">Jak działają filmy z podróży →</a>',
      ],
    },
  },
};

export default copy;
