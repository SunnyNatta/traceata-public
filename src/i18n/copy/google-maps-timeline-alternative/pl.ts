// Words of the "Google Maps Timeline alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { GoogleMapsTimelineAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Jaka jest prywatna alternatywa dla Google Maps Timeline?',
    a: 'Traceata nagrywa wybrane przez Ciebie podróże i trzyma je na Twoim iPhonie, ze zdjęciami i notatkami na trasie. Nie wymaga konta. W przeciwieństwie do Timeline nie zapisuje Twoich dni sama: to Ty stukasz „Nagraj”.',
  },
  {
    q: 'Czy Traceata śledzi mnie przez cały dzień jak Timeline?',
    a: 'Nie. Nagrywa od chwili, gdy stukniesz „Nagraj”, do chwili, gdy stukniesz „Zakończ”. Na wakacje wielodniowa przygoda nagrywa całą podróż jako jedną, przez dni lub tygodnie, i zużywa około 5% baterii dziennie, gdy zwykle zostajesz w jednym miejscu.',
  },
  {
    q: 'Jak wyeksportować Timeline na iPhonie?',
    a: 'W aplikacji Google Maps stuknij swoje zdjęcie profilowe, potem Ustawienia, potem Lokalizacja i prywatność, i stuknij opcję eksportu danych osi czasu. Google zapisze je jako location-history.json. Menu mogą się zmieniać, więc jeśli u Ciebie wyglądają inaczej, sprawdź stronę pomocy Google.',
    link: {
      href: 'https://support.google.com/maps/answer/6258979',
      label: 'Zarządzanie Google Maps Timeline (Pomoc Map Google)',
    },
  },
  {
    q: 'Czy mogę zaimportować Timeline do Traceata?',
    a: 'Po jednej podróży, jako GPX. Otwórz eksport w darmowej przeglądarce historii lokalizacji na tej stronie, znajdź podróż lub dzień, stuknij „Zapisz jako GPX” i zaimportuj ten plik do Traceata. Sama aplikacja nie otwiera pliku Timeline.',
  },
  {
    q: 'Czy stracę Timeline, jeśli usunę Google Maps?',
    a: 'Według strony pomocy Google usunięcie Google Maps lub przywrócenie telefonu do ustawień fabrycznych usuwa dane Timeline na tym urządzeniu. Najpierw włącz jego zaszyfrowaną kopię zapasową albo wyeksportuj kopię.',
  },
  {
    q: 'Czy Traceata kosztuje?',
    a: 'Traceata jest darmowa do pobrania, a do 5 podróży możesz trzymać za darmo, na zawsze. Jedna płatność odblokowuje podróże bez limitu i pełne filmy. Nie ma subskrypcji.',
  },
  {
    q: 'Czy Traceata jest na Androida?',
    a: 'Nie. Traceata jest tylko na iPhone’a.',
  },
];

const copy: GoogleMapsTimelineAlternativeCopy = {
  title: 'Alternatywa dla Google Maps Timeline na iPhone’a | Traceata',
  description:
    'Prywatna alternatywa dla Google Maps Timeline: Traceata nagrywa na iPhonie wybrane podróże ze zdjęciami i notatkami. Bez konta. Stare podróże dodasz z GPX.',
  og: {
    title: 'Alternatywa dla Google Maps Timeline na podróże, które się liczą',
    description: 'Nagrywaj wybrane podróże ze zdjęciami na trasie. Bez konta, a wszystko zostaje na Twoim iPhonie.',
  },
  kicker: 'Alternatywa dla Google Maps Timeline',
  h1: 'Alternatywa dla Google Maps Timeline na podróże, które się liczą.',
  dek: 'Timeline zapisuje, gdzie bywasz. Traceata zachowuje podróże, które chcesz zapamiętać: stukasz „Nagraj”, a trasa, zdjęcia i notatki stają się stroną, do której można wracać. Nie ma konta, a wszystko zostaje na Twoim iPhonie.',
  /** The month the claims about Google Maps Timeline were last checked; shown in the template's sentences. */
  checked: 'grudzień 2026',
  /** What Google Maps Timeline does that Traceata doesn't. */
  strengths: [
    'Samodzielne nagrywanie każdego dnia, bez uruchamiania czegokolwiek.',
    'Nazywanie odwiedzonych miejsc i porządkowanie ich według miejsc, miast i krajów.',
    'Zaszyfrowana kopia zapasowa na serwerach Google, którą przeniesiesz na nowy telefon.',
    'Aplikacja na Androida.',
  ],
  /** The comparison table: row label, then Google Maps Timeline's cell and Traceata's cell. */
  rows: [
    {
      label: 'Co nagrywa',
      other: 'Twoje wizyty i trasy, automatycznie, gdy Timeline jest włączone',
      traceata: 'Wybrane przez Ciebie podróże, od „Nagraj” do „Zakończ”',
    },
    {
      label: 'Konto',
      other: 'Konto Google',
      traceata: 'Żadnego, nigdy',
    },
    {
      label: 'Gdzie jest przechowywane',
      other: 'Na każdym zalogowanym urządzeniu, z opcjonalną zaszyfrowaną kopią zapasową na serwerach Google',
      traceata: 'Na Twoim iPhonie, z pełną kopią zapasową do pliku, który zachowasz u siebie',
    },
    {
      label: 'Gdy usuniesz aplikację',
      other: 'Timeline na tym urządzeniu zostaje usunięte; kopię zapasową można zaimportować ponownie',
      traceata: 'Podróże w aplikacji zostają usunięte; zapisany plik kopii zapasowej można otworzyć ponownie',
    },
    {
      label: 'Dane powiązane z Tobą (informacje o prywatności w App Store)',
      other:
        'Dla całych Google Maps: położenie, dane kontaktowe, kontakty, historia wyszukiwania i przeglądania, zdjęcia, zakupy, identyfikatory, dane o użyciu i więcej',
      traceata: 'Żadne: Traceata nie ma serwerów i niczego nie zbiera',
    },
    {
      label: 'Eksport',
      other: 'Jeden plik JSON z Twoim Timeline',
      traceata: 'GPX, KML lub FIT dla każdej podróży',
    },
    {
      label: 'Cena',
      other: 'Za darmo',
      traceata: '5 podróży za darmo albo jednorazowa płatność',
    },
  ],
  moveHeading: 'Zabierz ze sobą najlepsze podróże z Timeline',
  /** HTML. */
  moveSteps: [
    '<b>Wyeksportuj Timeline.</b> W Google Maps na iPhonie stuknij swoje zdjęcie profilowe, potem Ustawienia, potem Lokalizacja i prywatność, i stuknij opcję eksportu danych osi czasu. Zapisz plik w Plikach.',
    '<b>Otwórz go w darmowej <a href="/location-history-viewer/">przeglądarce historii lokalizacji</a>.</b> Czyta plik w Twojej przeglądarce internetowej i nigdy go nie wysyła. Wybierz rok i znajdź swoje podróże.',
    '<b>Zapisz podróż jako GPX i zaimportuj ją.</b> Stuknij „Zapisz jako GPX”, a potem „Importuj” na karcie Podróże w Traceata. Zdjęcia zrobione podczas podróży dołączą do niej na mapie. Trasa jest tylko tak szczegółowa, jak to, co nagrało Timeline.',
  ],
  faqs,
  /** Where the claims about Google Maps Timeline come from. Keep each url as it is. */
  sources: [
    {
      label: 'Pomoc Map Google: zarządzanie Google Maps Timeline (iPhone i iPad)',
      url: 'https://support.google.com/maps/answer/6258979?hl=en&co=GENIE.Platform%3DiOS',
    },
    {
      label: 'Google Maps w App Store, w tym prywatność w aplikacji',
      url: 'https://apps.apple.com/us/app/google-maps/id585027354',
    },
  ],
  /** The page's own feature sections, keyed by section. alt describes the screenshot; paragraphs and more are HTML. */
  features: {
    chosen: {
      alt: 'Strona podróży w Traceata: notatka pisana jakby odręcznie, That was an epic 3-day adventure!, nad zdjęciami torów kolejowych zrobionymi o 11:57 AM',
      heading: 'Twoje podróże, nie każdy Twój krok',
      paragraphs: [
        'Większość dni nie potrzebuje zapisu. Te, które go potrzebują, zasługują na więcej niż linię na mapie. Stuknij „Nagraj”, gdy wyruszasz, a Traceata zachowa trasę, umieści zdjęcia tam, gdzie je zrobiono, i zapisze obok nich Twoje notatki.',
      ],
      more: '<a href="/private-trip-journal/">Co znaczy prywatność w Traceata →</a>',
    },
    holiday: {
      alt: 'Strona podróży po Czarnogórze przewinięta do zdjęć: wybrzeże widziane z górskiej drogi i samochód zaparkowany na zakręcie pod skalną ścianą',
      heading: 'Jedno „Nagraj” na całe wakacje',
      paragraphs: [
        'Wybierz wielodniową przygodę, a podróż nagra się jako jedna, przez dni lub tygodnie. Gdy zostajesz w miejscu, przestaje używać położenia, aby oszczędzać baterię. Ostatniego wieczoru stuknij „Zakończ”, a wakacje staną się jedną stroną. <a href="/blog/multi-day-adventure/">Jak działają wielodniowe podróże →</a>',
      ],
    },
  },
};

export default copy;
