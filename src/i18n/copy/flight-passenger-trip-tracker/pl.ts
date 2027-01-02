import type { Faq } from '../../../site';
import type { FlightPassengerTripTrackerCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Czy mogę nagrać trasę lotu jako pasażer na iPhonie?',
    a: 'Tak. Wybierz w Traceata aktywność Podróż lotnicza, stworzoną do lotów jako pasażer od bramki do bramki, i stuknij „Nagraj”. Twoja trasa zostaje zapisana na mapie, ze zdjęciami zrobionymi przez okno tam, gdzie je zrobiono, i wszystkimi dodanymi notatkami.',
  },
  {
    q: 'Czy mogę nagrać podróż pociągiem lub autobusem?',
    a: 'Tak. Wybierz Podróż pociągiem lub Podróż autobusem. Siedzisz wygodnie, robisz zdjęcia przez okno i dodajesz notatki; Traceata rysuje podróż i umieszcza je na mapie.',
  },
  {
    q: 'Jakie są aktywności lotnicze?',
    /** The list is the app's own activity names. */
    a: 'Podróż lotnicza do lotów jako pasażer, Lot balonem, Paralotniarstwo, Lotniarstwo, Motoparalotnia (PPG), Skoki spadochronowe i Lotnictwo ogólne. Aktywności lotnicze pokazują prędkość w węzłach, a wysokość w stopach.',
  },
  {
    q: 'Czy mogę nagrać lot balonem?',
    a: 'Tak. Wybierz Lot balonem i stuknij „Nagraj” przed startem. Dryf lotu zostaje narysowany na mapie, z wysokością w stopach, a zdjęcia z kosza pojawiają się tam, gdzie je zrobiono.',
  },
  {
    q: 'A jeśli nie ma mojego rodzaju podróży?',
    a: 'Utwórz własną aktywność, tyle, ile chcesz: kolejkę linową, lot helikopterem, przejazd tramwajem. Nadaj jej nazwę, opis, ikonę i kolor oraz wybierz typ, aby nagrywała się we właściwy sposób.',
  },
  {
    q: 'Czy mogę zrobić z podróży film?',
    a: 'Tak. Trasa rysuje się sama na mapie, a zdjęcia pojawiają się tam, gdzie je zrobiono, a film powstaje na Twoim iPhonie.',
  },
  {
    q: 'Czy to jest darmowe?',
    a: 'Do 5 podróży możesz trzymać za darmo, na zawsze. Jedna płatność odblokowuje podróże bez limitu i pełne filmy. Bez subskrypcji.',
  },
];

const copy: FlightPassengerTripTrackerCopy = {
  heroAlt:
    'Strona podróży w Traceata z lotem na 1207 km do Bratysławy nagranym z miejsca przy oknie, przybliżona na ostatni odcinek od Lublina do mety w Krakowie, ze zdjęciem skrzydła o zachodzie słońca przypiętym na linii',
  title: 'Nagraj lot, pociąg lub lot balonem na iPhonie | Traceata',
  description:
    'Nagraj lot, podróż pociągiem lub lot balonem jako pasażer na iPhonie, ze zdjęciami i notatkami na mapie. Bez konta, bez wysyłania.',
  og: {
    title: 'Nagraj lot, podróż pociągiem lub lot balonem jako pasażer',
    description:
      'Usiądź wygodnie, rób zdjęcia przez okno i odzyskaj podróż na mapie ze zdjęciami tam, gdzie je zrobiono.',
  },
  kicker: 'W powietrzu i w roli pasażera',
  h1: 'Nagraj podróż, nawet gdy to nie Ty prowadzisz.',
  dek: 'Lot samolotem, pociąg przez góry, balon o wschodzie słońca. Nie musisz sterować, żeby zachować podróż: stuknij „Nagraj”, rób zdjęcia przez okno, dodaj notatkę, a Traceata umieści wszystko na mapie. Bez konta i bez wysyłania.',
  activitiesIntro:
    'Traceata ma aktywności do latania i do podróżowania jako pasażer. Wybierz jedną na karcie Nagrywanie.',
  /** `name` is a group heading; the activity names inside `detail` are the app's own words. */
  activities: [
    {
      name: 'Jako pasażer',
      detail: 'Podróż lotnicza do lotów od bramki do bramki, Podróż pociągiem i Podróż autobusem.',
    },
    {
      name: 'W powietrzu',
      detail:
        'Lot balonem, Paralotniarstwo, Lotniarstwo, Motoparalotnia (PPG), Skoki spadochronowe i Lotnictwo ogólne, w węzłach i stopach.',
    },
    { name: 'Własne', detail: 'kolejka linowa, lot helikopterem, prom: utwórz aktywność, tyle, ile chcesz.' },
  ],
  stepsHeading: 'Jak wygląda podróż',
  steps: [
    '<b>Wybierz aktywność i stuknij „Nagraj”</b> przed wyruszeniem. Ustaw położenie na „Zawsze”.',
    '<b>Usiądź wygodnie.</b> Traceata nagrywa w tle, więc między zdjęciami telefon może spać w kieszeni lub torbie.',
    '<b>Rób zdjęcia przez okno.</b> Dowolną aplikacją aparatu. Dodaj notatkę o górze pod skrzydłem albo mieście za oknem pociągu.',
    '<b>Po dotarciu na miejsce stuknij „Zakończ”.</b> Podróż jest na mapie, ze zdjęciami i notatkami tam, gdzie powstały.',
    '<b>Zrób z niej film.</b> Trasa rysuje się sama, a zdjęcia pojawiają się wzdłuż niej.',
  ],
  faqs,
  related: [
    {
      href: '/blog/multi-day-adventure/',
      title: 'Wielodniowe podróże',
      text: 'Loty, pociągi i miasta jako jedna podróż.',
    },
    { href: '/trip-video/', title: 'Filmy z podróży', text: 'Twoja trasa i zdjęcia jako krótki film.' },
    { href: '/blog/how-to-record-a-trip/', title: 'Nagraj podróż', text: 'Pięć kroków, dla każdego rodzaju podróży.' },
  ],
  activityTypes: {
    /** "Aerial and Aviation" is the app's own category name. */
    alt: 'Wybór aktywności w Traceata z aktywnościami z grupy Powietrze i lotnictwo, od Podróży lotniczej po Lot balonem',
    heading: 'Od miejsca przy oknie po kosz balonu',
    /** HTML. */
    body: 'Podróż lotnicza jest stworzona do latania jako pasażer. Aktywności lotnicze, od balonu po mały samolot, liczą prędkość w węzłach, a wysokość w stopach. Na długiej podróży z lotami, pociągami i miastami po drodze <a href="/blog/multi-day-adventure/">wielodniowa przygoda</a> zachowa całą wyprawę jako jedną podróż, a każdy lot będzie prostą linią między lotniskami.',
  },
  custom: {
    /** "Island ferries" is the name typed in the screenshot. */
    alt: 'Tworzenie aktywności w Traceata: nazwa Island ferries, opis i otwarte menu Typ z siedmioma typami',
    heading: 'Twórz własne aktywności',
    /** HTML. "Aerial &amp; Aviation" is the app's own type name. */
    body: 'Kolejka linowa na górę, lot helikopterem, nocny prom: utwórz dla nich aktywność, z nazwą, opisem, ikoną i kolorem. Jej typ, np. Powietrze i lotnictwo, ustala, jak się nagrywa. Twórz ich tyle, ile chcesz.',
  },
};

export default copy;
