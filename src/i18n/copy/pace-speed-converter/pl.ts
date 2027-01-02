// The pace and speed converter page (src/pages/[...lang]/pace-speed-converter.astro) and its tool's markup
// (src/components/tools/PaceSpeed.astro). Words the script also shows are in src/i18n/ui/pace.
import type { PaceSpeedConverterCopy } from './en';

const copy: PaceSpeedConverterCopy = {
  title: 'Przelicznik tempa na km/h: min/km, km/h i mph | Traceata',
  description:
    'Przelicz tempo na km/h lub mph, a km/h na min/km: 12 km/h to 5:00 na km. Wpisz dowolne tempo lub prędkość albo odczytaj z tabeli. Za darmo, w przeglądarce.',
  faqs: [
    {
      q: 'Jak przeliczyć min/km na km/h?',
      a: 'Podziel 60 przez tempo w minutach. Tempo 5:30 to 5,5 minuty, więc 60 ÷ 5,5 daje 10,9 km/h. W drugą stronę podziel 60 przez prędkość: 12 km/h to 60 ÷ 12 = 5 minut na kilometr, czyli 5:00. Wpisz jedną z wartości powyżej, a druga uzupełni się sama.',
    },
    {
      q: 'Jakie tempo marszu jest dobre?',
      a: 'Większość dorosłych chodzi po płaskim z prędkością od 4 do 6 km/h, czyli od 15:00 do 10:00 na kilometr, albo od 2,5 do 3,7 mph. Pod górę, z plecakiem lub po nierównym terenie idzie się wolniej. Nie ma jednej właściwej liczby: to tempo, które możesz wygodnie utrzymać.',
    },
    {
      q: 'Co to jest węzeł?',
      a: 'Jedna mila morska na godzinę. Mila morska to 1852 metry, więc jeden węzeł to 1,852 km/h, czyli około 1,15 mph. Węzłów używa się na łodziach, statkach i w lotnictwie, a także w przeglądarce Traceata, gdy wybierzesz jednostki morskie.',
    },
    {
      q: 'Ile to 10 km/h w min/mi?',
      a: '10 km/h to 6:00 na kilometr, a mila to 1,609 km, więc wychodzi 9:39 na milę, czyli 6,2 mph. Przyciski szybkiego wyboru i przelicznik dają ten sam wynik dla każdej prędkości.',
    },
    {
      q: 'Co to jest międzyczas na 500 m?',
      a: 'Czas, w jakim wioślarz lub kajakarz pokonuje 500 metrów, standardowy sposób podawania tempa na ergometrze wioślarskim i w łodzi. Międzyczas 2:00 to 15,0 km/h. Niższy międzyczas oznacza szybsze tempo, tak jak przy min/km.',
    },
  ],
  og: {
    title: 'Przelicz tempo na km/h, mph i min/km',
    description:
      'Wpisz tempo w min/km lub min/mi, aby zobaczyć je w km/h, mph i węzłach, albo przelicz km/h na min/km. Potem oblicz czas, dystans lub tempo.',
  },
  toolName: 'Przelicznik tempa i prędkości Traceata',
  steps: [
    { title: 'Tempo to czas na odległość.', body: '5:00 na km oznacza pięć minut na każdy kilometr.' },
    { title: 'Prędkość to odległość na czas.', body: '12 km/h oznacza dwanaście kilometrów w godzinę.' },
    { title: 'Jedno jest odwrotnością drugiego.', body: '60 podzielone przez tempo w minutach daje prędkość.' },
    { title: 'Węzły to mile morskie na godzinę.', body: 'Jeden węzeł to 1,852 km/h.' },
  ],
  privacy: ['Przelicznik działa w Twojej przeglądarce. Nic, co wpiszesz, nie jest nigdzie wysyłane.'],
  app: {
    heading: 'Zobacz swoje prawdziwe tempo w każdej podróży',
    body: 'Traceata, nasza aplikacja na iPhone’a, nagrywa Twoje spacery, przejazdy i spływy z prędkością, dystansem i czasem i trzyma je na Twoim telefonie razem ze zdjęciami. Bez konta.',
  },
  kicker: 'Darmowy przelicznik tempa',
  heading: 'Przelicz tempo na km/h, mph i min/km.',
  dek: 'Wpisz tempo w min/km lub min/mi, aby zobaczyć je w km/h, mph i węzłach, albo przelicz km/h na min/km. Potem oblicz czas, dystans lub tempo.',
  toolLabel: 'Przelicznik tempa i prędkości',
  howToHeading: 'Jak tempo ma się do prędkości',
  tables: {
    pace: {
      heading: 'Tempo na km/h i mph',
      caption: 'Od 3:00 do 12:00 na kilometr, co 30 sekund',
    },
    kmh: {
      heading: 'km/h na min/km',
      caption: 'Od 8 do 21 km/h, z tempem na kilometr i na milę',
    },
    mph: {
      heading: 'mph na min/km i min/mi',
      caption: 'Od 3 do 13 mph, z tempem na kilometr i na milę',
      note: '1 mila = 1,609 km, 1 węzeł = 1,852 km/h.',
    },
  },
  /** The converter's markup (PaceSpeed.astro). */
  tool: {
    noScript:
      'Przelicznik wymaga JavaScriptu. Tabele poniżej przeliczają typowe tempa między min/km, min/mi, km/h i mph.',
    convertLabel: 'Przelicz tempo i prędkość',
    pace: 'Tempo',
    speed: 'Prędkość',
    /** Example values in the empty fields. */
    placeholders: {
      paceKm: 'np. 5:30',
      paceMi: 'np. 8:50',
      pace500m: 'np. 2:45',
      kmh: 'np. 11',
      mph: 'np. 6,8',
      knots: 'np. 5,9',
      mps: 'np. 3,03',
      time: 'np. 1:45:00',
    },
    /** The knots field's label (a unit written as a word). */
    knots: 'węzły',
    moreUnits: 'Więcej jednostek',
    picksLabel: 'Typowe prędkości',
    solveHeading: 'Czas, dystans, tempo',
    workOut: 'Oblicz',
    time: 'Czas',
    distance: 'Dystans',
    presetLabel: 'Gotowy dystans',
    showSplits: 'Pokaż międzyczasy',
    splitsLimit: 'Międzyczasy są pokazywane dla dystansów do 200.',
    splitsLabel: 'Międzyczasy przy równym tempie',
  },
};

export default copy;
