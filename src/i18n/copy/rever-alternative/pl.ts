// Words of the "REVER alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { ReverAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Czy jest alternatywa dla REVER bez konta i subskrypcji?',
    a: 'Traceata nagrywa przejazdy motocyklem zupełnie bez konta i nie ma subskrypcji: do 5 podróży możesz trzymać za darmo, a jedna płatność odblokowuje podróże bez limitu. Twoje przejazdy zostają na Twoim iPhonie.',
  },
  {
    q: 'Czy mogę przenieść przejazdy z REVER do Traceata?',
    a: 'Tak, jako pliki GPX. Według FAQ REVER członkowie Pro mogą eksportować przejazdy jako GPX ze strony internetowej REVER, także hurtowo. Zaimportuj te pliki do Traceata na karcie Podróże albo otwórz je z Plików lub przez AirDrop.',
  },
  {
    q: 'Czy Traceata planuje kręte trasy jak REVER?',
    a: 'Nie. W Traceata narysujesz trasę z przystankami na mapie i pojedziesz nią zakręt po zakręcie albo otworzysz ją w Apple Maps, ale nie ma silnika wyznaczania krętych dróg ani wybranych rekomendacji dróg. REVER ma jedno i drugie.',
  },
  {
    q: 'Czy mogę zrobić film z przejazdu?',
    a: 'Tak. Z każdego przejazdu powstaje krótki film, w którym trasa rysuje się sama, a zdjęcia pojawiają się tam, gdzie je zrobiono. Film powstaje na Twoim iPhonie. Darmowy film jest pionowy, trwa 15 sekund i ma 1080p; odblokowanie dodaje inne formaty, do 60 sekund i 4K.',
  },
  {
    q: 'Czy nagra długą, kilkudniową wyprawę?',
    a: 'Tak. Wielodniowa przygoda nagrywa wyprawę na dni lub tygodnie jako jedną podróż, zużywając około 5% baterii dziennie, gdy się nie przemieszczasz. Aby nagrać jednodniowy przejazd w pełnej szczegółowości, użyj aktywności Turystyka motocyklowa lub Motocykl adventure.',
  },
  {
    q: 'Czy nagrywa dalej za aplikacją do nawigacji?',
    a: 'Tak. Stuknij „Nagraj” i schowaj telefon; Traceata nagrywa dalej w tle, nawet z inną aplikacją do nawigacji na ekranie, i pokazuje przejazd na ekranie blokady oraz w Dynamic Island.',
  },
  {
    q: 'Czy Traceata jest na Androida?',
    a: 'Nie. Traceata jest tylko na iPhone’a.',
  },
];

const copy: ReverAlternativeCopy = {
  title: 'Alternatywa dla REVER bez konta i subskrypcji | Traceata',
  description:
    'Szukasz alternatywy dla REVER? Traceata nagrywa przejazdy i trzyma je na Twoim iPhonie, z filmami z przejazdów i eksportem GPX. Bez konta, bez subskrypcji.',
  og: {
    title: 'Prywatna alternatywa dla REVER: Twoje przejazdy na Twoim iPhonie',
    description:
      'Nagrywaj przejazdy bez konta i bez subskrypcji. Zamieniaj je w filmy ze zdjęciami i eksportuj GPX w dowolnej chwili.',
  },
  kicker: 'Alternatywa dla REVER',
  h1: 'Prywatna alternatywa dla REVER, w której zachowasz swoje przejazdy.',
  dek: 'Traceata nagrywa Twoje przejazdy motocyklem i zachowuje każdy jako stronę dziennika: trasę, zdjęcia tam, gdzie je zrobiono, i liczby. Nie ma konta, do którego trzeba się logować, ani subskrypcji. Twoje przejazdy zostają na Twoim iPhonie.',
  /** The month the claims about REVER were last checked; shown in the template's sentences. */
  checked: 'grudzień 2026',
  /** What REVER does that Traceata doesn't. */
  strengths: [
    'Społeczność motocyklistów, w której dzielą się przygodami i rywalizują w wyzwaniach.',
    'Planowanie tras stworzone dla motocyklistów: wyznaczanie krętych dróg i planer tras off-road.',
    'Wybrane rekomendacje dróg (Butler Maps, z REVER Pro).',
    'Mapy offline, radar pogodowy i alerty oraz LiveRIDE, który wysyła SMS do kontaktu na starcie i na mecie (REVER Pro).',
    'Aplikacja na Androida.',
  ],
  /** The comparison table: row label, then REVER's cell and Traceata's cell. */
  rows: [
    {
      label: 'Konto',
      other: 'Konto REVER; przejazdy synchronizują się z urządzeniami zalogowanymi na to konto',
      traceata: 'Żadnego, nigdy',
    },
    {
      label: 'Dane powiązane z Tobą (informacje o prywatności w App Store)',
      other: 'E-mail, dokładne położenie, kontakty, zdjęcia i filmy, identyfikatory, dane o użyciu',
      traceata: 'Żadne: Traceata nie ma serwerów i niczego nie zbiera',
    },
    {
      label: 'Filmy z przejazdów z Twoimi zdjęciami',
      other: 'Brak; udostępniasz link lub obraz przejazdu',
      traceata: 'Tworzone na Twoim iPhonie',
    },
    {
      label: 'Eksport GPX',
      other: 'REVER Pro, ze strony internetowej REVER',
      traceata: 'GPX, KML lub FIT, z aplikacji, za darmo',
    },
    {
      label: 'Cena',
      other: 'Za darmo, z subskrypcją REVER Pro',
      traceata: '5 podróży za darmo albo jednorazowa płatność',
    },
  ],
  /** HTML. */
  moveSteps: [
    '<b>Wyeksportuj z REVER.</b> Na stronie internetowej REVER wyeksportuj przejazdy jako GPX. Według FAQ REVER wymaga to REVER Pro, a dla wielu przejazdów naraz jest eksport hurtowy.',
    '<b>Zaimportuj do Traceata.</b> Stuknij „Importuj” na karcie Podróże i wybierz pliki albo otwórz je z Plików, Poczty lub przez AirDrop. Każdy przejazd staje się podróżą z trasą, dystansem i czasem. <a href="/blog/import-gpx-fit-apple-health/">Więcej o imporcie</a>.',
    '<b>Zobacz, jak zdjęcia trafiają na swoje miejsce.</b> Jeśli plik GPX ma czasy, zdjęcia z Twojej biblioteki zrobione podczas przejazdu dołączają do niego na mapie.',
  ],
  faqs,
  /** Where the claims about REVER come from. Keep each url as it is. */
  sources: [
    {
      label: 'FAQ REVER (rever.co/faqs)',
      url: 'https://www.rever.co/faqs',
    },
    {
      label: 'REVER w App Store, w tym prywatność w aplikacji',
      url: 'https://apps.apple.com/us/app/rever-discover-map-navigate/id975571447',
    },
  ],
  /** The page's own feature sections, keyed by section. alt describes the screenshot; paragraphs and more are HTML. */
  features: {
    riders: {
      alt: 'Nagrywanie nocą: mapa 3D z banerem zakrętu, godzina przyjazdu oraz przyciski Pauza i Dodaj notatkę',
      heading: 'Stworzona do jazdy',
      paragraphs: [
        'Wybierz Turystykę motocyklową lub Motocykl adventure (ADV), stuknij „Nagraj” i schowaj telefon. Traceata działa dalej za aplikacją do nawigacji, a przejazd widać na ekranie blokady i w Dynamic Island. Zerknij w dół na duży licznik, kompas lub mapę na żywo. Planujesz wypad na cały dzień? Narysuj trasę z przystankami i jedź nią zakręt po zakręcie albo otwórz ją w Apple Maps.',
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
