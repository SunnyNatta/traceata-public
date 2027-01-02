// Words of the "Strava alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { StravaAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Czy jest alternatywa dla Stravy bez konta?',
    a: 'Traceata nagrywa wędrówki, przejazdy, biegi i podróże zupełnie bez konta. Nie ma serwerów ani feedu: Twoje podróże zostają na Twoim iPhonie i nikt ich nie zobaczy, dopóki ich nie wyślesz.',
  },
  {
    q: 'Czy jest alternatywa dla Stravy bez funkcji społecznościowych?',
    a: 'Tak. Traceata nie ma obserwujących, kudosów, klubów ani rankingów. To prywatny dziennik: każda podróż jest stroną z trasą, zdjęciami tam, gdzie je zrobiono, i Twoimi notatkami.',
  },
  {
    q: 'Czy Traceata zastąpi trening ze Stravą?',
    a: 'Nie. Traceata pokazuje dystans, czas, prędkość i wysokość, ale nie ma segmentów, wskaźnika formy ani analizy treningów. Jeśli trenujesz ze Stravą, zostaw ją do tego, a Traceata używaj do podróży, które chcesz zapamiętać.',
  },
  {
    q: 'Czy mogę przenieść aktywności ze Stravy do Traceata?',
    a: 'Tak. Na stronie internetowej Stravy możesz wyeksportować pojedynczą aktywność jako GPX albo pobrać całe konto w ustawieniach. Zaimportuj pliki do Traceata na karcie Podróże. Aktywności nagrane na Apple Watchu mogą też trafić prosto z Apple Health.',
  },
  {
    q: 'Czy mogę zrobić film z aktywności z moimi zdjęciami?',
    a: 'Tak. Z każdej podróży w Traceata może powstać krótki film, w którym trasa rysuje się sama, a zdjęcia pojawiają się tam, gdzie je zrobiono. Film powstaje na Twoim iPhonie, bez wysyłania.',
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

const copy: StravaAlternativeCopy = {
  title: 'Prywatna alternatywa dla Stravy: bez konta i feedu | Traceata',
  description:
    'Szukasz alternatywy dla Stravy bez feedu społecznościowego? Traceata nagrywa wędrówki, przejazdy i podróże i trzyma je na iPhonie. Bez konta i subskrypcji.',
  og: {
    title: 'Prywatna alternatywa dla Stravy: bez konta, bez feedu',
    description:
      'Nagrywaj wędrówki, przejazdy i podróże dla siebie. Zdjęcia na trasie, filmy tworzone na iPhonie, nic nie jest wysyłane.',
  },
  kicker: 'Alternatywa dla Stravy',
  h1: 'Prywatna alternatywa dla Stravy, na podróże tylko dla Ciebie.',
  dek: 'Traceata nagrywa Twoje wędrówki, przejazdy, biegi i podróże i zachowuje każdą jako stronę, do której można wracać: trasę, zdjęcia tam, gdzie je zrobiono, i Twoje notatki. Bez konta, bez obserwujących, bez feedu. Wszystko zostaje na Twoim iPhonie.',
  /** The month the claims about Strava were last checked; shown in the template's sentences. */
  checked: 'grudzień 2026',
  /** What Strava does that Traceata doesn't. */
  strengths: [
    'Sieć społecznościowa dla sportowców: obserwujący, kudosy, kluby i aktywności grupowe.',
    'Segmenty i rankingi.',
    'Trening: forma w czasie, cele i analiza treningów.',
    'Trasy przygotowane dla Ciebie i mapy offline (subskrypcja Strava).',
    'Aktywności z wielu zegarków i liczników rowerowych oraz aplikacja na Androida.',
  ],
  /** The comparison table: row label, then Strava's cell and Traceata's cell. */
  rows: [
    {
      label: 'Konto',
      other: 'Konto Strava; Twoje aktywności i zdjęcia przechowuje Strava',
      traceata: 'Żadnego, nigdy',
    },
    {
      label: 'Kto widzi Twoje aktywności',
      other:
        'Wszyscy, obserwujący lub tylko Ty, dla każdej aktywności osobno; widoczność mapy może ukryć miejsce startu i mety',
      traceata: 'Tylko Ty. Nic nie jest udostępniane, dopóki tego nie wyślesz',
    },
    {
      label: 'Dane powiązane z Tobą (informacje o prywatności w App Store)',
      other:
        'Zdrowie i fitness, położenie, imię i nazwisko oraz e-mail, kontakty, zdjęcia i filmy, zakupy, historia wyszukiwania, identyfikatory, dane o użyciu i diagnostyka',
      traceata: 'Żadne: Traceata nie ma serwerów i niczego nie zbiera',
    },
    {
      label: 'Dane używane do śledzenia Cię (informacje o prywatności w App Store)',
      other: 'Zakupy i identyfikatory',
      traceata: 'Żadne',
    },
    {
      label: 'Eksport',
      other: 'GPX dla każdej aktywności lub całe konto, ze strony internetowej Stravy',
      traceata: 'GPX, KML lub FIT z aplikacji oraz pełna kopia zapasowa do pliku, który zachowasz u siebie',
    },
    {
      label: 'Cena',
      other: 'Za darmo, z subskrypcją Strava na trasy, mapy offline, rankingi segmentów i analizę treningów',
      traceata: '5 podróży za darmo albo jednorazowa płatność',
    },
  ],
  /** HTML. */
  moveSteps: [
    '<b>Wybierz ulubione albo weź wszystko.</b> Na stronie internetowej Stravy otwórz aktywność i wybierz w jej menu Export GPX. Aby pobrać całą historię, przejdź do Settings, a potem My Account, i poproś o pobranie konta; Strava wyśle Ci link e-mailem. Aby najpierw obejrzeć plik, otwórz go w darmowej <a href="/gpx-viewer/">przeglądarce GPX</a>.',
    '<b>Zaimportuj do Traceata.</b> Stuknij „Importuj” na karcie Podróże i wybierz pliki albo otwórz je z Plików, Poczty lub przez AirDrop. Jeśli plik kończy się na .gz, najpierw go rozpakuj. Bez odblokowania Traceata trzyma 5 podróży, więc zacznij od tych najważniejszych. <a href="/blog/import-gpx-fit-apple-health/">Więcej o imporcie</a>.',
    '<b>Albo sięgnij prosto do Apple Health.</b> Treningi z Apple Watcha mogą trafić z Apple Health bez żadnych plików. <a href="/blog/import-gpx-fit-apple-health/">Trasy z Apple Health z Twoimi zdjęciami</a>.',
  ],
  faqs,
  /** Where the claims about Strava come from. Keep each url as it is. */
  sources: [
    {
      label: 'Strava w App Store, w tym prywatność w aplikacji',
      url: 'https://apps.apple.com/us/app/strava-run-bike-walk/id426826309',
    },
    {
      label: 'Pomoc Strava: eksport danych i eksport zbiorczy',
      url: 'https://support.strava.com/hc/en-us/articles/216918437-Exporting-your-Data-and-Bulk-Export',
    },
    {
      label: 'Pomoc Strava: ustawienia prywatności aktywności',
      url: 'https://support.strava.com/en-us/articles/15401987-how-do-my-activity-privacy-controls-work-on-strava',
    },
    {
      label: 'Pomoc Strava: widoczność mapy',
      url: 'https://support.strava.com/en-us/articles/15402012-how-do-i-edit-my-map-visibility-on-strava',
    },
    {
      label: 'Subskrypcja Strava',
      url: 'https://www.strava.com/subscribe',
    },
  ],
  /** The page's own feature sections, keyed by section. alt describes the screenshot; paragraphs and more are HTML. */
  features: {
    journal: {
      alt: 'Strona podróży czytana jak pamiętnik: rozdział z dwiema osobami z uniesionymi rękami na solnisku i 14 kolejnymi zdjęciami',
      heading: 'Dziennik, nie feed',
      paragraphs: [
        'Strava powstała do dzielenia się. Traceata powstała do pamiętania. Każda podróż jest stroną, do której można wrócić po latach: trasa na mapie, zdjęcia zrobione po drodze tam, gdzie powstały, Twoje notatki i dzień przystanek po przystanku. Nikt inny jej nie widzi i nie ma publiczności, dla której trzeba nagrywać.',
        'Planujesz następną? <a href="/hiking-time-calculator/">Oszacuj czas wędrówki</a> w przeglądarce, za darmo i bez konta.',
      ],
      more: '<a href="/private-trip-journal/">Co znaczy prywatność w Traceata →</a>',
    },
    video: {
      alt: 'Zdjęcia wybrane do filmu z podróży, dobrane automatycznie, ze wskazówką: stuknij, aby usunąć, dotknij i przytrzymaj, aby zobaczyć',
      heading: 'Twoja podróż jako film, tworzony na telefonie',
      paragraphs: [
        'Zamień wędrówkę lub przejazd w krótki film: trasa rysuje się sama na mapie, a zdjęcia pojawiają się tam, gdzie je zrobiono. Traceata wybiera zdjęcia i renderuje film na Twoim iPhonie. Udostępnij go, jeśli chcesz; nic nie jest wysyłane, dopóki tego nie zrobisz. <a href="/trip-video/">Jak działają filmy z podróży →</a>',
      ],
    },
  },
};

export default copy;
