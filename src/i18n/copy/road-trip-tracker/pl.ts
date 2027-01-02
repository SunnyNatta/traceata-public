import type { Faq } from '../../../site';
import type { RoadTripTrackerCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Jaki jest dobry tracker podróży samochodem na iPhone’a?',
    a: 'Traceata nagrywa Twoją podróż samochodem i zachowuje ją jako stronę dziennika: trasę na mapie, zdjęcia tam, gdzie je zrobiono, Twoje notatki i przejechany dystans. Nie wymaga konta i trzyma wszystko na Twoim iPhonie.',
  },
  {
    q: 'Jak nagrać kilkudniową podróż samochodem?',
    a: 'Wybierz wielodniową przygodę i stuknij „Nagraj” pierwszego ranka. Nagrywa całą podróż jako jedną, od miasta do miasta, przy około 5% baterii dziennie, gdy zostajesz w jednym miejscu, i około 15% w dzień pełen jazdy. Ostatniego wieczoru stuknij „Zakończ”.',
  },
  {
    q: 'A jeden dzień jazdy w pełnej szczegółowości?',
    a: 'Wybierz Podróż samochodem / overland. GPS jest w pełni włączony od „Nagraj” do „Zakończ”, więc linia podąża za każdym zakrętem drogi.',
  },
  {
    q: 'Czy moje zdjęcia będą na mapie?',
    a: 'Tak. Zdjęcia zrobione dowolną aplikacją aparatu pojawiają się na trasie tam, gdzie je zrobiono. Zostają w Twojej bibliotece zdjęć i nigdy nie są nigdzie wysyłane.',
  },
  {
    q: 'Czy mogę zrobić z podróży film?',
    a: 'Tak. Trasa rysuje się sama na mapie, a zdjęcia pojawiają się tam, gdzie je zrobiono, a film powstaje na Twoim iPhonie. Darmowy film jest pionowy, trwa 15 sekund i ma 1080p; odblokowanie dodaje format kwadratowy i panoramiczny, do 60 sekund, 4K i mapy satelitarne.',
  },
  {
    q: 'Czy mogę udostępnić podróż bez konta?',
    a: 'Tak. Wyślij film lub zestaw zdjęć, czyli okładkę i slajdy z Twoich zdjęć, dowolną aplikacją. Możesz też wyeksportować trasę jako GPX, KML lub FIT. Nic nie jest udostępniane, dopóki tego nie wyślesz.',
  },
  {
    q: 'Czy to jest darmowe?',
    a: 'Do 5 podróży możesz trzymać za darmo, na zawsze, a wielodniowa przygoda liczy się jako jedna, bez względu na to, ile tygodni trwa. Jedna płatność odblokowuje podróże bez limitu i pełne filmy. Bez subskrypcji.',
  },
];

const copy: RoadTripTrackerCopy = {
  title: 'Tracker i dziennik podróży samochodem na iPhone’a | Traceata',
  description:
    'Nagraj podróż samochodem na iPhonie, na dzień lub kilka tygodni: trasę od miasta do miasta, zdjęcia tam, gdzie je zrobiono, i film do wysłania. Bez konta.',
  heroAlt:
    'Strona podróży w Traceata z przejazdem na 122 km wzdłuż wybrzeża Czarnogóry i w górę nad Jezioro Szkoderskie, z siedmioma zdjęciami przypiętymi wzdłuż trasy',
  og: {
    title: 'Tracker i dziennik podróży samochodem na iPhone’a',
    description:
      'Twoja podróż samochodem na jednej mapie, ze zdjęciami tam, gdzie je zrobiono, i filmem do udostępnienia. Bez konta.',
  },
  kicker: 'Podróże samochodem',
  h1: 'Twoja podróż samochodem na jednej mapie, z każdym zdjęciem tam, gdzie je zrobiono.',
  dek: 'Nagraj dzień jazdy albo miesiąc w drodze. Traceata rysuje Twoją trasę, umieszcza na niej zdjęcia i po powrocie robi z niej film do udostępnienia. Bez konta, a wszystko zostaje na Twoim iPhonie.',
  /** The category and activity names are the app's own words. */
  activityShotAlt:
    'Wybór aktywności w Traceata w grupie Motory i sporty silnikowe, z aktywnościami Podróż samochodem / overland, Podróż autobusem i Wielodniowa przygoda',
  activitiesIntro: 'Na karcie Nagrywanie wybierz, jak dokładnie śledzić podróż.',
  /** `name` is the app's own activity name. */
  activities: [
    {
      name: 'Podróż samochodem / overland',
      detail: 'dzień jazdy w pełnej szczegółowości, od przejazdów autostradą po overlanding.',
    },
    {
      name: 'Wielodniowa przygoda',
      detail: 'podróż na dni lub tygodnie jako jedna, od miasta do miasta, przy minimalnym zużyciu baterii.',
    },
    { name: 'Turystyka motocyklowa', detail: 'ta sama podróż, na dwóch kołach.' },
  ],
  stepsHeading: 'Jak wygląda podróż samochodem',
  steps: [
    '<b>Zaplanuj dzień, jeśli chcesz.</b> Ustaw przystanki na karcie Plany, a Traceata wyznaczy trasę drogową z Apple Maps, którą pojedziesz zakręt po zakręcie.',
    '<b>Stuknij „Nagraj” i jedź.</b> Ustaw położenie na „Zawsze” i trzymaj na ekranie aplikację z mapami, jeśli jej używasz. Traceata nagrywa za nią.',
    '<b>Zatrzymaj się na zdjęcia.</b> Rób je dowolną aplikacją aparatu i dodaj notatkę, aby zapamiętać przydrożny bar, punkt widokowy albo złapaną gumę.',
    '<b>Po dotarciu na miejsce stuknij „Zakończ”.</b> W wielodniowej przygodzie to ostatni wieczór podróży.',
    '<b>Udostępnij ją.</b> Zrób <a href="/trip-video/">film</a> lub zestaw zdjęć i wyślij go wszystkim, którzy jechali z Tobą.',
  ],
  faqs,
  related: [
    { href: '/blog/multi-day-adventure/', title: 'Wielodniowe podróże', text: 'Tydzień w drodze jako jedna podróż.' },
    {
      href: '/blog/salar-de-uyuni-ten-years-later/',
      title: 'Podróż dziesięć lat później',
      text: 'Salar de Uyuni, przeczytane na nowo w Traceata.',
    },
    { href: '/trip-video/', title: 'Filmy z podróży', text: 'Twoja trasa i zdjęcia jako krótki film.' },
    { href: '/polarsteps-alternative/', title: 'Przesiadka z Polarsteps', text: 'Dziennik podróży bez konta.' },
  ],
  /** The example video, described to search engines (JSON-LD VideoObject). */
  video: {
    name: 'Dzień na wybrzeżu Czarnogóry: film z podróży samochodem zrobiony w Traceata',
    description:
      'Przejazd na 122 km od wybrzeża Adriatyku w górę nad Jezioro Szkoderskie w Czarnogórze: trasa rysuje się sama na mapie, a zdjęcia z tego dnia pojawiają się tam, gdzie je zrobiono. Zrobione na iPhonie w Traceata.',
  },
  example: {
    heading: 'Dzień jazdy po Czarnogórze',
    alt: 'Film z podróży po Czarnogórze: trasa rysuje się sama wzdłuż wybrzeża i w głąb lądu, a zdjęcia pojawiają się tam, gdzie je zrobiono',
    caption:
      'Pionowy, 15 sekund trasy plus tytuł i mapa na koniec, 1080p na standardowej mapie: ustawienia darmowego filmu.',
    /** HTML. */
    body: '122 km samochodem, od wybrzeża Adriatyku górską drogą w górę i w dół nad Jezioro Szkoderskie, zamienione w film w Traceata.',
  },
  page: {
    alt: 'Strona podróży po Czarnogórze przewinięta do zdjęć: wybrzeże widziane z górskiej drogi i samochód zaparkowany na zakręcie pod skalną ścianą',
    heading: 'Podróż zachowana jako strona',
    /** HTML. */
    body: 'Po powrocie cała podróż jest na jednej mapie, ze zdjęciami przypiętymi tam, gdzie się zatrzymano. Czytaj ją rozdział po rozdziale, przystanek po przystanku. Po latach nadal jest na Twoim telefonie i nadal należy do Ciebie.',
    more: { href: '/blog/salar-de-uyuni-ten-years-later/', label: 'Strona podróży dziesięć lat później →' },
  },
  weeks: {
    /** "Share as Photo Set" is the app's own button name. */
    alt: 'Udostępnij jako zestaw zdjęć dla podróży po Czarnogórze: okładka-kolaż z mapą trasy, slajdy ze zdjęciami wybrzeża i pięć z siedmiu wybranych zdjęć',
    heading: 'Tygodnie w drodze, jedna podróż',
    /** HTML. */
    body: 'Wielodniowa przygoda nagrywa długą podróż od pierwszego ranka do ostatniego wieczoru jako jedną podróż i nie używa położenia, gdy stoisz w miejscu. Po powrocie wyślij zestaw zdjęć, czyli okładkę z trasą i slajdy ze zdjęciami, wszystkim, którzy jechali z Tobą.',
    more: { href: '/blog/multi-day-adventure/', label: 'Jak nagrać wielodniową podróż →' },
  },
};

export default copy;
