// Words of the "AllTrails alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { AllTrailsAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Czy jest alternatywa dla AllTrails bez konta?',
    a: 'Traceata nagrywa Twoje wędrówki zupełnie bez konta. Nie ma serwerów ani feedu społeczności: Twoje wędrówki, zdjęcia i notatki zostają na Twoim iPhonie. Nie ma bazy szlaków, więc szlak przynosisz ze sobą albo planujesz trasę samodzielnie.',
  },
  {
    q: 'Czy mogę za darmo wyeksportować swoje wędrówki z AllTrails?',
    a: 'Tak, ze strony internetowej AllTrails. Według centrum pomocy AllTrails użytkownicy mogą tam eksportować własne aktywności w kilku formatach plików. Eksport w aplikacji mobilnej oraz eksport zweryfikowanych szlaków lub własnych tras wymaga AllTrails Plus lub Peak.',
  },
  {
    q: 'Jak przenieść wędrówki z AllTrails do Traceata?',
    a: 'Na stronie internetowej AllTrails otwórz swój profil, przejdź do Activities, otwórz wędrówkę i wybierz z jej menu Download route. Wybierz GPX Track, a potem zaimportuj plik do Traceata na karcie Podróże.',
  },
  {
    q: 'Czy Traceata znajdzie szlaki w pobliżu?',
    a: 'Nie. Traceata nie ma bazy szlaków, opinii ani informacji o warunkach na szlaku. Do wyboru szlaku użyj AllTrails, strony parku lub przewodnika, a Traceata do nagrania dnia i zapamiętania go.',
  },
  {
    q: 'Czy mogę iść szlakiem w Traceata?',
    a: 'Tak, jeśli masz go jako plik GPX, KML lub FIT; możesz też ustawić punkty, przez które chcesz przejść, a Traceata wyznaczy trasę pieszą z Apple Maps. Idź nią podczas nagrywania; gdy trasa jest już wyznaczona, prowadzenie działa offline.',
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

const copy: AllTrailsAlternativeCopy = {
  title: 'Alternatywa dla AllTrails: prywatny dziennik wędrówek | Traceata',
  description:
    'Szukasz alternatywy dla AllTrails na własne wędrówki? Traceata nagrywa je na iPhonie, ze zdjęciami na trasie i darmowym eksportem GPX. Bez konta.',
  og: {
    title: 'Prywatna alternatywa dla AllTrails na wędrówki, które zachowasz',
    description:
      'Nagrywaj wędrówki bez konta. Zdjęcia na trasie, darmowy import i eksport GPX, wszystko na Twoim iPhonie.',
  },
  kicker: 'Alternatywa dla AllTrails',
  h1: 'Prywatna alternatywa dla AllTrails na wędrówki, które chcesz zapamiętać.',
  dek: 'AllTrails pomaga znaleźć szlak. Traceata zachowuje dzień, który na nim spędzisz: trasę, zdjęcia tam, gdzie je zrobiono, Twoje notatki i podejście. Nie ma konta ani subskrypcji, a wszystko zostaje na Twoim iPhonie.',
  /** The month the claims about AllTrails were last checked; shown in the template's sentences. */
  checked: 'grudzień 2026',
  /** What AllTrails does that Traceata doesn't. */
  strengths: [
    'Wyszukiwanie szlaków: ponad 500 000, z opiniami, zdjęciami i informacjami o warunkach od innych turystów.',
    'Mapy offline szlaków i okolic, ostrzeżenia o zboczeniu z trasy i udostępnianie na żywo znajomym i rodzinie (Plus lub Peak).',
    'Zaawansowany kreator tras (Peak) i mapy cieplne społeczności (Plus lub Peak).',
    'Wysyłanie tras do zegarków Garmin i COROS (Plus lub Peak).',
    'Aplikacja na Androida i obsługa Wear OS.',
  ],
  /** The comparison table: row label, then AllTrails's cell and Traceata's cell. */
  rows: [
    {
      label: 'Do czego służy',
      other: 'Wyszukiwanie szlaków i nawigacja po nich',
      traceata: 'Nagrywanie własnych wędrówek i wracanie do nich',
    },
    {
      label: 'Konto',
      other: 'Konto AllTrails, aby przechowywać i eksportować aktywności',
      traceata: 'Żadnego, nigdy',
    },
    {
      label: 'Kto widzi Twoje wędrówki',
      other: 'Ustawienie prywatności wybierasz dla każdej aktywności, np. obserwujący lub Only me',
      traceata: 'Tylko Ty. Nic nie jest udostępniane, dopóki tego nie wyślesz',
    },
    {
      label: 'Dane powiązane z Tobą (informacje o prywatności w App Store)',
      other: 'Położenie, dane kontaktowe, kontakty, identyfikatory, dane o użyciu i diagnostyka',
      traceata: 'Żadne: Traceata nie ma serwerów i niczego nie zbiera',
    },
    {
      label: 'Eksport własnych wędrówek',
      other: 'Za darmo na stronie internetowej; w aplikacji mobilnej z Plus lub Peak',
      traceata: 'Za darmo w aplikacji: GPX, KML lub FIT',
    },
    {
      label: 'Eksport szlaku lub zaplanowanej trasy',
      other: 'Plus lub Peak, do 10 plików w ciągu 24 godzin i 50 w ciągu 7 dni',
      traceata: 'Brak bazy szlaków. Zaimportuj plik szlaku, który już masz, i idź nim',
    },
    {
      label: 'Cena',
      other: 'Za darmo z okazjonalnymi reklamami albo roczna subskrypcja Plus lub Peak',
      traceata: '5 podróży za darmo albo jednorazowa płatność',
    },
  ],
  /** HTML. */
  moveSteps: [
    '<b>Pobierz wędrówki ze strony internetowej AllTrails.</b> Na komputerze zaloguj się, otwórz swój profil i przejdź do Activities. Otwórz wędrówkę, wybierz Download route z menu z trzema kropkami i wybierz GPX Track. Dla własnych aktywności jest to darmowe. Aby najpierw obejrzeć plik, otwórz go w darmowej <a href="/gpx-viewer/">przeglądarce GPX</a>.',
    '<b>Zaimportuj do Traceata.</b> Stuknij „Importuj” na karcie Podróże i wybierz pliki albo otwórz je z Plików, Poczty lub przez AirDrop. Jeśli plik ma czasy, zdjęcia zrobione podczas wędrówki dołączają do niego na mapie. Bez odblokowania Traceata trzyma 5 podróży, więc zacznij od ulubionych. <a href="/blog/import-gpx-fit-apple-health/">Więcej o imporcie</a>.',
    '<b>Wędrówka z Apple Watcha?</b> Jeśli wędrówka jest treningiem w Apple Health, przenieś ją stamtąd bez żadnych plików.',
  ],
  faqs,
  /** Where the claims about AllTrails come from. Keep each url as it is. */
  sources: [
    {
      label: 'Pomoc AllTrails: pobieranie i eksport plików',
      url: 'https://support.alltrails.com/hc/en-us/articles/37230403315476-Downloading-and-exporting-files-from-AllTrails',
    },
    {
      label: 'Pomoc AllTrails: korzyści z członkostwa premium',
      url: 'https://support.alltrails.com/hc/en-us/articles/43589223010708-The-benefits-of-AllTrails-premium-membership',
    },
    {
      label: 'Pomoc AllTrails: kto widzi przesłane przeze mnie zdjęcia',
      url: 'https://support.alltrails.com/hc/en-us/articles/4409891648148-Who-can-see-my-uploaded-photos',
    },
    {
      label: 'AllTrails w App Store, w tym prywatność w aplikacji',
      url: 'https://apps.apple.com/us/app/alltrails-hike-bike-run/id405075943',
    },
  ],
  /** The page's own feature sections, keyed by section. alt describes the screenshot; paragraphs and more are HTML. */
  features: {
    after: {
      alt: 'Wędrówka po Machu Picchu czytana jak pamiętnik: rozdział o 12:54 PM z tarasami Inków opadającymi w dolinę i zdjęciem zrobionym w ruinach',
      heading: 'Na czas po szlaku',
      paragraphs: [
        'Ukończona wędrówka staje się stroną, do której można wracać: trasa na mapie, zdjęcia zrobione po drodze tam, gdzie powstały, Twoje notatki i dzień przystanek po przystanku. Nie ma czego oceniać ani kogo obserwować.',
        'Planujesz wędrówkę? <a href="/hiking-time-calculator/">Oszacuj czas wędrówki</a> w przeglądarce, za darmo i bez konta.',
      ],
      more: '<a href="/hiking-journal/">Jak Traceata sprawdza się na wędrówkach →</a>',
    },
    both: {
      alt: 'Profil wysokości wędrówki, od 2384 m w dół do około 2000 m na 6 km, nad zdjęciem lamy przed ruinami',
      heading: 'Możesz używać obu',
      paragraphs: [
        'Wybierz szlak w AllTrails, potem stuknij „Nagraj” w Traceata i schowaj telefon. Nagrywanie trwa w tle, nawet z inną aplikacją na ekranie. Potem podejście, dystans i zdjęcia są na Twoim telefonie, a ślad możesz wyeksportować, kiedy chcesz.',
      ],
    },
  },
};

export default copy;
