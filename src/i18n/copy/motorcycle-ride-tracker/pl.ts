import type { Faq } from '../../../site';
import type { MotorcycleRideTrackerCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Jaki jest dobry, prywatny tracker jazdy motocyklem na iPhone’a?',
    a: 'Traceata zapisuje Twoje przejazdy bez konta i trzyma je na Twoim iPhonie. Każdy przejazd zostaje zapisany z trasą, dystansem, czasem, prędkością i wysokością, a zdjęcia zrobione po drodze pojawiają się na mapie tam, gdzie je zrobiono.',
  },
  {
    q: 'Czy nagrywanie trwa, gdy używam aplikacji do nawigacji?',
    a: 'Tak. Stuknij „Nagraj” i schowaj telefon. Gdy położenie jest ustawione na „Zawsze”, Traceata nagrywa w tle, za każdą aplikacją do nawigacji, i pokazuje przejazd na ekranie blokady oraz w Dynamic Island.',
  },
  {
    q: 'Czy mogę zaplanować przejazd i nim jechać?',
    a: 'Tak. Ustaw przystanki, a Traceata wyznaczy trasę drogową z Apple Maps; jedź nią ze wskazówkami zakręt po zakręcie, nagrywając przejazd. Gdy trasa jest już wyznaczona, prowadzenie działa offline. Możesz też zaimportować trasę z pliku GPX, KML lub FIT. 5 zaplanowanych tras możesz trzymać za darmo.',
  },
  {
    q: 'Jak daleko zajadę na jednym baku?',
    a: 'Planujesz długi przejazd przez puste okolice? Wypróbuj kalkulator zasięgu paliwa: oblicza zasięg z pojemności baku, spalania i rezerwy oraz pokazuje, gdzie zatankować wzdłuż pliku GPX Twojej trasy.',
    link: { href: '/motorcycle-fuel-range-calculator/', label: 'Otwórz kalkulator zasięgu paliwa' },
  },
  {
    q: 'Czy mogę zrobić film z przejazdu?',
    a: 'Tak. Z każdego przejazdu powstaje krótki film, w którym trasa rysuje się sama, a zdjęcia pojawiają się tam, gdzie je zrobiono, tworzony na Twoim iPhonie. Darmowy film jest pionowy, trwa 15 sekund i ma 1080p; odblokowanie dodaje format kwadratowy i panoramiczny, do 60 sekund, 4K i mapy satelitarne.',
  },
  {
    q: 'Jak nagrać tydzień motocyklowej wyprawy?',
    a: 'Użyj wielodniowej przygody. Nagrywa całą wyprawę jako jedną podróż, z bardziej przybliżoną linią, przy około 5% baterii dziennie, gdy zostajesz w jednym miejscu. Dzień, który chcesz mieć w pełnej szczegółowości, nagraj jako osobny przejazd z aktywnością Turystyka motocyklowa lub Motocykl adventure.',
  },
  {
    q: 'Czy mogę eksportować przejazdy?',
    a: 'Tak. Każdy przejazd wyeksportujesz za darmo jako GPX, KML lub FIT albo zrobisz kopię zapasową wszystkiego do pliku, który zachowasz u siebie.',
  },
  {
    q: 'Czy to jest darmowe?',
    a: 'Do 5 przejazdów możesz trzymać za darmo, na zawsze. Jedna płatność odblokowuje przejazdy i trasy bez limitu oraz pełne filmy. Bez subskrypcji.',
  },
];

const copy: MotorcycleRideTrackerCopy = {
  title: 'Prywatny tracker jazdy motocyklem na iPhone’a | Traceata',
  description:
    'Nagrywaj przejazdy motocyklem na iPhonie bez konta: trasa, prędkość i zdjęcia na mapie, filmy z przejazdów i eksport GPX. Przejazdy zostają na telefonie.',
  og: {
    title: 'Prywatny tracker jazdy motocyklem na iPhone’a',
    description:
      'Nagrywaj przejazdy za aplikacją do nawigacji, oglądaj zdjęcia na trasie i zrób z przejazdu film. Bez konta.',
  },
  heroAlt:
    'Strona podróży w Traceata z przejazdem motocyklem na 209 km przez Ontario Highlands, z trzema zdjęciami motocykla przypiętymi wzdłuż trasy obok Algonquin Park',
  kicker: 'Przejazdy motocyklem',
  h1: 'Prywatny tracker przejazdów dla Twojego motocykla.',
  dek: 'Nagraj przejazd, schowaj telefon i wróć do domu do trasy na mapie ze zdjęciami tam, gdzie je zrobiono. Traceata trzyma każdy przejazd na Twoim iPhonie, bez konta i bez feedu.',
  /** The activity names (Adventure Motorcycling, Motoring…) are the app's own words. */
  activityShotAlt:
    'Wybór aktywności w Traceata w grupie Motory i sporty silnikowe: Motocykl adventure, Enduro, Turystyka motocyklowa oraz Podróż samochodem / overland',
  activitiesIntro:
    'Traceata ma aktywności do jazdy motocyklem. Wybierz jedną na karcie Nagrywanie; ustala, jak dokładnie śledzony jest przejazd.',
  /** `name` is the app's own activity name. */
  activities: [
    { name: 'Turystyka motocyklowa', detail: 'długie trasy autostradami, drogami widokowymi i asfaltem.' },
    { name: 'Motocykl adventure (ADV)', detail: 'jazda dual-sport po asfalcie, szutrze i szlakach.' },
    {
      name: 'Wielodniowa przygoda',
      detail: 'wyprawa na dni lub tygodnie jako jedna podróż, przy minimalnym zużyciu baterii.',
    },
  ],
  stepsHeading: 'Jak wygląda przejazd',
  steps: [
    '<b>Zaplanuj go, jeśli chcesz.</b> Ustaw przystanki na karcie Plany; Traceata wyznaczy trasę drogową z Apple Maps. Możesz też zaimportować trasę z pliku GPX.',
    '<b>Stuknij „Nagraj” i jedź.</b> Ustaw położenie na „Zawsze”, włóż telefon do uchwytu lub kieszeni i otwórz aplikację do nawigacji, jeśli jej używasz. Traceata nagrywa dalej za nią.',
    '<b>Zerkaj, kiedy chcesz.</b> Duży licznik, kompas, czas w drodze lub mapa na żywo, a przejazd widać na ekranie blokady i w Dynamic Island. Jedziesz według planu? Baner zakrętu pokazuje następny zakręt.',
    '<b>Zatrzymaj się na zdjęcia.</b> Rób je dowolną aplikacją aparatu. Stuknij „Dodaj notatkę”, aby przypiąć myśl do miejsca.',
    '<b>Stuknij „Zakończ”.</b> Przejazd zostaje zapisany: trasa pokolorowana według prędkości, dystans, czas, wysokość i Twoje zdjęcia tam, gdzie je zrobiono.',
  ],
  faqs,
  related: [
    {
      href: '/rever-alternative/',
      title: 'Przesiadka z REVER',
      text: 'Uczciwe porównanie i jak przenieść swoje przejazdy.',
    },
    { href: '/scenic-alternative/', title: 'Przesiadka ze Scenic', text: 'Darmowy import i eksport GPX, bez konta.' },
    {
      href: '/blog/multi-day-adventure/',
      title: 'Wielodniowe wyprawy',
      text: 'Tydzień na motocyklu jako jedna podróż.',
    },
  ],
  ride: {
    /** Fv63 is the road name shown in the screenshot: keep it. */
    alt: 'Nagrywanie nocą: mapa 3D z banerem zakrętu „Turn right onto Fv63 in 100 m”, godzina przyjazdu oraz przyciski Pauza i Dodaj notatkę',
    heading: 'Gotowa do jazdy z Tobą',
    body: 'Traceata nagrywa w tle od „Nagraj” do „Zakończ”, z w pełni włączonym GPS, więc linia podąża za każdym zakrętem. Jeśli iOS zamknie aplikację, nagrywanie wznowi się od ostatniego zapisanego punktu. Gdy jedziesz zaplanowaną trasą, baner zakrętu i godzina przyjazdu zostają na ekranie, a trasa po wyznaczeniu działa dalej offline.',
  },
  home: {
    alt: 'Strona przejazdu przewinięta do zdjęć: motocykl przy barierce nad jeziorem, potem zaparkowany przed białym wiejskim kościołem, oraz dystans przejazdu 209,3 km',
    heading: 'W domu cały przejazd',
    /** HTML. */
    body: 'Otwórz przejazd, a Twoje zdjęcia już na nim są, w kolejności postojów: jezioro, kościół, ostatnie tankowanie. Przesuwaj palcem po profilach prędkości i wysokości, aby zobaczyć dowolny punkt przejazdu. Zrób z przejazdu <a href="/trip-video/">film</a> lub zestaw zdjęć do wysłania albo wyeksportuj go jako GPX.',
  },
};

export default copy;
