import type { Faq } from '../../../site';
import type { PaddlingBoatingTrackerCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Czy mogę śledzić wypływ na SUP-ie, kajaku lub kanadyjce na iPhonie?',
    a: 'Tak. Wybierz w Traceata aktywność Deska SUP, Kajakarstwo lub Kajakarstwo kanadyjskie i stuknij „Nagraj”. Twoja trasa na wodzie zostaje zapisana z dystansem, czasem i prędkością, a zdjęcia zrobione po drodze pojawiają się na mapie tam, gdzie je zrobiono. Konto nie jest potrzebne.',
  },
  {
    q: 'Czy działa z telefonem w worku wodoszczelnym?',
    a: 'Tak. Traceata nagrywa w tle przy wyłączonym ekranie, więc telefon może przez cały czas zostać w worku wodoszczelnym lub wodoodpornym etui. Wyjmij go na zdjęcia, kiedy chcesz.',
  },
  {
    q: 'Czy pokazuje węzły i mile morskie?',
    a: 'Żeglarstwo i Jachting pokazują prędkość w węzłach, a dystans w milach morskich. Sporty wiosłowe i inne aktywności wodne używają kilometrów lub mil, jak wolisz.',
    link: { href: '/pace-speed-converter/', label: 'Przelicz węzły na km/h' },
  },
  {
    q: 'Czy mogę nagrać rejs jako pasażer?',
    a: 'Tak. Nagraj dowolny rejs, przeprawę promem, wycieczkę na obserwację wielorybów lub rejs rzeczny, i rób po drodze zdjęcia oraz notatki. Jeśli żadna aktywność nie pasuje, utwórz własną, np. „Prom”, z typem wodnym.',
  },
  {
    q: 'Jakie są aktywności wodne?',
    /** The list is the app's own activity names. */
    a: 'Deska SUP, Kajakarstwo, Kajakarstwo kanadyjskie, Sporty wiosłowe, Wioślarstwo, Rafting, Żeglarstwo, Jachting, Motorowodniactwo, Skuter wodny, Wędkarstwo, Windsurfing, Kiteboarding, Surfing, Pływanie, Nurkowanie i Sporty wodne. Możesz też utworzyć tyle własnych, ile chcesz.',
  },
  {
    q: 'Czy mogę zrobić film z wypływu?',
    a: 'Tak. Trasa rysuje się sama na wodzie, a zdjęcia pojawiają się tam, gdzie je zrobiono, a film powstaje na Twoim iPhonie.',
  },
  {
    q: 'Czy to jest darmowe?',
    a: 'Do 5 podróży możesz trzymać za darmo, na zawsze. Jedna płatność odblokowuje podróże bez limitu i pełne filmy. Bez subskrypcji.',
  },
];

const copy: PaddlingBoatingTrackerCopy = {
  heroAlt:
    'Strona podróży w Traceata z pętlą 5,4 km na desce SUP po Bonnie Lake, z trzema zdjęciami przypiętymi na trasie na wodzie',
  title: 'Tracker SUP, kajaka i rejsów na iPhone’a | Traceata',
  description:
    'Nagrywaj na iPhonie wypływy na SUP-ie, kajaku, kanadyjce, żaglówce i łodzi: trasę na wodzie, zdjęcia tam, gdzie je zrobiono, film do wysłania. Bez konta.',
  og: {
    title: 'Tracker SUP, kajaka i rejsów na iPhone’a',
    description:
      'Twoja trasa na wodzie, ze zdjęciami tam, gdzie je zrobiono. Wiosłowanie, żeglowanie, motorówka albo rejs jako pasażer. Bez konta.',
  },
  kicker: 'Na wodzie',
  h1: 'Twój wypływ na wiosłach, pod żaglami lub łodzią, na mapie ze zdjęciami.',
  dek: 'SUP, kajak, kanadyjka, żaglówka, motorówka albo prom, którym po prostu płyniesz. Traceata nagrywa Twoją trasę na wodzie, umieszcza zdjęcia tam, gdzie je zrobiono, i trzyma wszystko na Twoim iPhonie. Bez konta.',
  activitiesIntro:
    'Traceata ma aktywności na wodę. Wybierz jedną na karcie Nagrywanie; ustala, jak dokładnie śledzona jest trasa i jakie jednostki widzisz.',
  /** `name` is a group heading; the activity names inside `detail` are the app's own words. */
  activities: [
    {
      name: 'Wiosłowanie',
      detail:
        'Deska SUP, Kajakarstwo, Kajakarstwo kanadyjskie, Wioślarstwo, Rafting oraz Sporty wiosłowe dla każdej innej łodzi na wiosła.',
    },
    {
      name: 'Pod żaglami i na silniku',
      detail: 'Żeglarstwo i Jachting w węzłach i milach morskich, Motorowodniactwo, Skuter wodny i Wędkarstwo.',
    },
    {
      name: 'Na falach i pod wodą',
      detail: 'Windsurfing, Kiteboarding, Surfing, Pływanie, Nurkowanie oraz Sporty wodne na wszystko inne.',
    },
    {
      name: 'Własne',
      detail: 'prom, łódź kanałowa, rejs rzeczny: utwórz aktywność z typem wodnym, tyle, ile chcesz.',
    },
  ],
  stepsHeading: 'Jak wygląda wypływ na wodę',
  steps: [
    '<b>Wybierz aktywność i stuknij „Nagraj”</b> na brzegu lub przy pomoście. Ustaw położenie na „Zawsze”.',
    '<b>Schowaj telefon.</b> Worek wodoszczelny lub wodoodporne etui wystarczą: Traceata nagrywa przy wyłączonym ekranie.',
    '<b>Rób zdjęcia na postojach.</b> Dowolną aplikacją aparatu. Dodaj notatkę, aby przypiąć plażę, fokę albo miejsce na lunch.',
    '<b>Po powrocie na ląd stuknij „Zakończ”.</b> Twoja trasa na wodzie zostaje zapisana z dystansem, czasem i prędkością oraz Twoimi zdjęciami tam, gdzie je zrobiono.',
  ],
  faqs,
  related: [
    { href: '/trip-video/', title: 'Filmy z podróży', text: 'Twoja trasa i zdjęcia jako krótki film.' },
    {
      href: '/blog/multi-day-adventure/',
      title: 'Wielodniowe podróże',
      text: 'Tydzień skakania po wyspach jako jedna podróż.',
    },
    {
      href: '/private-trip-journal/',
      title: 'Prywatny dziennik podróży',
      text: 'Każda podróż tylko na Twoim telefonie.',
    },
  ],
  activityTypes: {
    /** "Watercraft and Nautical" is the app's own category name. */
    alt: 'Wybór aktywności w Traceata z aktywnościami z grupy Sporty wodne i żeglarstwo',
    heading: 'Aktywność na każdy sposób wyjścia na wodę',
    /** HTML. */
    body: 'Każda aktywność ustala, jak dokładnie śledzona jest trasa i kiedy postój liczy się jako pauza. Żeglarstwo i Jachting liczą w węzłach i milach morskich. Nie ma Twojej? Utwórz ją, z własną nazwą, ikoną i kolorem.',
  },
  shore: {
    /** 1:31:23 is the moving time shown in the screenshot. */
    alt: 'Wypływ po Bonnie Lake w Traceata, przewinięty do zdjęć: turkusowa deska SUP na wodzie i sosnowy brzeg jeziora, nad 5,4 km i czasem w ruchu 1:31:23',
    heading: 'Z powrotem na brzegu: wypływ i jego zdjęcia',
    /** HTML. "Paddle Sports" is the app's own activity name. */
    body: 'Ta pętla po Bonnie Lake trafiła tu z Apple Health jako trening Sporty wiosłowe. Zdjęcia z jeziora są na trasie, a podróż zachowuje dystans i czas w ruchu. Nagrywanie w samej Traceata działa tak samo, z każdą aktywnością wodną.',
  },
  custom: {
    /** "Island ferries" is the name typed in the screenshot. */
    alt: 'Tworzenie aktywności w Traceata: nazwa Island ferries, opis i otwarte menu Typ z siedmioma typami',
    heading: 'Własne aktywności, tyle, ile chcesz',
    /** HTML. "Watercraft &amp; Nautical" is the app's own type name. */
    body: 'Utwórz „Prom”, „Łódź kanałowa” albo „Smocza łódź”: nadaj nazwę, opis, ikonę i kolor, a jako typ wybierz Sporty wodne i żeglarstwo, aby nagrywała się jak inne aktywności wodne. Potem zrób z podróży <a href="/trip-video/">film ze zdjęciami</a>.',
  },
};

export default copy;
