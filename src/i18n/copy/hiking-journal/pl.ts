import type { Faq } from '../../../site';
import type { HikingJournalCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Jaka aplikacja na iPhone’a nadaje się na dziennik wędrówek?',
    a: 'Traceata nagrywa Twoje wędrówki i zachowuje każdą jako stronę dziennika: trasę na mapie, zdjęcia tam, gdzie je zrobiono, Twoje notatki i profil wysokości. Nie wymaga konta i trzyma wszystko na Twoim iPhonie.',
  },
  {
    q: 'Czy zobaczę wędrówkę ze zdjęciami na mapie?',
    a: 'Tak. Rób zdjęcia podczas wędrówki dowolną aplikacją aparatu. Gdy otworzysz wędrówkę w Traceata, zdjęcia z Twojej biblioteki zrobione w jej trakcie są na trasie tam, gdzie je zrobiono. Zostają w Twojej bibliotece zdjęć i nigdy nie są nigdzie wysyłane.',
  },
  {
    q: 'Czy pokazuje wysokość?',
    a: 'Tak. Każda wędrówka ma profil wysokości, po którym możesz przesuwać palcem, z najwyższym i najniższym punktem oraz sumą podejść.',
  },
  {
    q: 'Nagrywam wędrówki Apple Watchem. Czy mogę ich użyć?',
    a: 'Tak. Zaimportuj treningi z Apple Watcha z Apple Health, ręcznie albo automatycznie dla wybranych rodzajów. Każdy staje się wędrówką w Traceata ze zdjęciami na trasie. Import z Apple Health jest darmowy.',
  },
  {
    q: 'Czy mogę zaplanować wędrówkę i nią iść?',
    a: 'Tak. Ustaw punkty, przez które chcesz przejść, a Traceata wyznaczy trasę pieszą z Apple Maps, albo zaimportuj szlak z pliku GPX, KML lub FIT. Idź nią podczas nagrywania; gdy trasa jest już wyznaczona, prowadzenie działa offline.',
  },
  {
    q: 'Ile potrwa moja wędrówka?',
    a: 'Planujesz jednodniową wędrówkę? Wypróbuj kalkulator czasu wędrówki: oblicza czas marszu z dystansu i przewyższenia albo z pliku GPX trasy.',
    link: { href: '/hiking-time-calculator/', label: 'Otwórz kalkulator czasu wędrówki' },
  },
  {
    q: 'A wędrówka na kilka dni?',
    a: 'Wybierz Backpacking, aby nagrać ją w pełnej szczegółowości. Na długi trekking na tydzień lub dłużej, gdy bateria liczy się bardziej niż każdy zakos, wielodniowa przygoda nagra całą wyprawę jako jedną podróż przy około 5% baterii dziennie, gdy zostajesz w jednym miejscu.',
  },
  {
    q: 'Czy to jest darmowe?',
    a: 'Do 5 wędrówek możesz trzymać za darmo, na zawsze. Jedna płatność odblokowuje wędrówki bez limitu i pełne filmy. Bez subskrypcji.',
  },
];

const copy: HikingJournalCopy = {
  title: 'Dziennik wędrówek na iPhone’a: wędrówki ze zdjęciami | Traceata',
  description:
    'Nagrywaj wędrówki na iPhonie i zachowaj każdą jako stronę dziennika: trasę, wysokość i zdjęcia tam, gdzie je zrobiono. Bez konta, bez wysyłania.',
  og: {
    title: 'Prywatny dziennik wędrówek na iPhone’a',
    description: 'Twoje wędrówki z trasą, wysokością i zdjęciami zrobionymi po drodze, zapisane na Twoim iPhonie.',
  },
  heroAlt:
    'Strona podróży w Traceata z 6-kilometrową wędrówką wokół Machu Picchu, z trzema zdjęciami przypiętymi na szlaku poniżej Huayna Picchu',
  kicker: 'Wędrówki',
  h1: 'Dziennik wędrówek, który trzyma Twoje zdjęcia na szlaku.',
  dek: 'Nagraj wędrówkę albo przenieś ją z Apple Watcha. Traceata zachowa ją jako stronę, do której można wracać: szlak na mapie, zdjęcia tam, gdzie je zrobiono, wysokość i Twoje notatki. Bez konta i bez wysyłania.',
  /** The category and activity names are the app's own words. */
  activityShotAlt:
    'Wybór aktywności w Traceata w grupie Pieszo i po ziemi: Backpacking, Wspinaczka, Trekking, Nordic walking, Bieganie po drogach i Scrambling',
  activitiesIntro:
    'Traceata ma aktywności do poruszania się pieszo. Wybierz jedną na karcie Nagrywanie; ustala, jak dokładnie śledzona jest Twoja trasa.',
  /** `name` is the app's own activity name. */
  activities: [
    { name: 'Trekking', detail: 'wędrówki szlakami po lasach, górach i bezdrożach.' },
    { name: 'Backpacking', detail: 'wielodniowy trekking przez dzicz z całym sprzętem na plecach.' },
    { name: 'Biegi trailowe', detail: 'bieganie poza drogami, po naturalnym terenie.' },
    { name: 'Spacery i zwiedzanie miasta', detail: 'włóczenie się po mieście, spacery w parku i zwiedzanie.' },
  ],
  stepsHeading: 'Jak wygląda wędrówka',
  steps: [
    '<b>Zaplanuj ją, jeśli chcesz.</b> Ustaw na karcie Plany punkty, przez które chcesz przejść, a Traceata wyznaczy trasę pieszą, albo zaimportuj szlak z pliku GPX.',
    '<b>Stuknij „Nagraj” na początku szlaku.</b> Ustaw położenie na „Zawsze” i schowaj telefon. Traceata nagrywa dalej przy wyłączonym ekranie.',
    '<b>Rób zdjęcia po drodze.</b> Dowolną aplikacją aparatu. Stuknij „Dodaj notatkę”, aby przypiąć myśl do punktu widokowego lub rozwidlenia.',
    '<b>Zerkaj, kiedy chcesz.</b> Kompas, czas w drodze albo mapa na żywo.',
    '<b>Na końcu stuknij „Zakończ”.</b> Wędrówka zostaje zapisana z trasą, dystansem, czasem i wysokością oraz Twoimi zdjęciami tam, gdzie je zrobiono.',
  ],
  faqs,
  related: [
    {
      href: '/blog/import-gpx-fit-apple-health/',
      title: 'Wędrówki z Apple Watcha',
      text: 'Twoje trasy z Apple Health z Twoimi zdjęciami.',
    },
    { href: '/strava-alternative/', title: 'Przesiadka ze Stravy', text: 'Dziennik zamiast feedu.' },
    { href: '/alltrails-alternative/', title: 'Przesiadka z AllTrails', text: 'Zabierz ze sobą nagrane wędrówki.' },
    { href: '/trip-video/', title: 'Filmy z podróży', text: 'Twoja wędrówka i zdjęcia jako krótki film.' },
  ],
  page: {
    /** 12:54 PM is the time shown in the screenshot. */
    alt: 'Wędrówka po Machu Picchu czytana jak pamiętnik: rozdział o 12:54 PM z tarasami Inków opadającymi w dolinę i zdjęciem zrobionym w ruinach',
    heading: 'Strona dla każdej wędrówki',
    /** HTML. */
    body: 'Traceata grupuje zdjęcia w rozdziały wzdłuż trasy, więc wędrówka czyta się jak pamiętnik: start, podejście, widok ze szczytu. Twoje notatki są tam, gdzie je zapisano. Po latach wszystko nadal tam jest, na Twoim telefonie.',
    more: { href: '/private-trip-journal/', label: 'Co znaczy prywatność w Traceata →' },
  },
  elevation: {
    alt: 'Profil wysokości wędrówki, od 2384 m w dół do około 2000 m na 6 km, nad pierwszym z trzech zdjęć: lamą przed ruinami',
    heading: 'Każde podejście na profilu',
    /** HTML, one string per paragraph. */
    body: [
      'Przesuwaj palcem po profilu wysokości, aby zobaczyć wysokość i prędkość w dowolnym punkcie. Wędrówka pokazuje najwyższy i najniższy punkt oraz łączną sumę podejść. Myślisz w tempie? <a href="/pace-speed-converter/">Przelicz tempo na km/h</a>.',
      'Zrób z wędrówki <a href="/trip-video/">film, w którym zdjęcia pojawiają się wzdłuż szlaku</a>, albo wyeksportuj ją jako GPX, KML lub FIT.',
    ],
  },
};

export default copy;
