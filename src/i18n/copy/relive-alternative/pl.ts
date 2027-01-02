// Words of the "Relive alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { ReliveAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Czy jest alternatywa dla Relive, która działa bez konta?',
    a: 'Traceata robi filmy z podróży z Twoimi zdjęciami i zupełnie nie wymaga konta. Nie ma serwerów: Twoje podróże i zdjęcia zostają na Twoim iPhonie i tam też renderuje się film.',
  },
  {
    q: 'Czy jest alternatywa dla Relive bez subskrypcji?',
    a: 'Traceata nie ma subskrypcji. Do 5 podróży możesz trzymać za darmo; jedna płatność odblokowuje podróże bez limitu i pełne filmy: wszystkie formaty, do 60 sekund, 4K lub 60 kl./s, mapy satelitarne i do 20 zdjęć.',
  },
  {
    q: 'Czym film z Traceata różni się od filmu z Relive?',
    a: 'Oba pokazują trasę ze zdjęciami wzdłuż niej. Filmy Relive są w 3D i z Relive Plus mogą mieć muzykę i klipy wideo. Filmy Traceata nie mają muzyki; przypinają zdjęcia i notatki do miejsc, w których powstały, i są tworzone na Twoim iPhonie, bez niczego do wysyłania.',
  },
  {
    q: 'Ile zdjęć może mieć darmowy film?',
    a: 'W Traceata darmowy film pokazuje do 3 zdjęć i 3 notatek, a odblokowanie podnosi limit do 20 zdjęć. Według centrum pomocy Relive wersja darmowa pozwala na maksymalnie 10 zdjęć i klipów, a Relive Plus na maksymalnie 100.',
  },
  {
    q: 'Czy mogę przenieść aktywności z Relive do Traceata?',
    a: 'Tak, jako pliki GPX. Według centrum pomocy Relive trzeba wejść na relive.com/settings/my-data i kliknąć Download GPX. Potem zaimportuj pliki do Traceata. Jeśli aktywności pochodzą z Apple Health lub z Garmina, możesz też przenieść je stamtąd bezpośrednio.',
  },
  {
    q: 'Czy Traceata importuje automatycznie z Garmina, Suunto lub Polara jak Relive?',
    a: 'Nie. Traceata importuje treningi z Apple Health, automatycznie, jeśli to włączysz, i otwiera pliki GPX, KML i FIT, np. pliki FIT z zegarków i liczników rowerowych Garmina. Nie łączy się z kontami Garmin Connect, Suunto ani Polar.',
  },
  {
    q: 'Czy Traceata jest na Androida?',
    a: 'Nie. Traceata jest tylko na iPhone’a.',
  },
];

const copy: ReliveAlternativeCopy = {
  title: 'Alternatywa dla Relive: prywatne filmy z podróży | Traceata',
  description:
    'Szukasz alternatywy dla Relive? Traceata zamienia wędrówki, przejazdy i podróże w filmy z Twoimi zdjęciami, tworzone na iPhonie. Bez konta i subskrypcji.',
  og: {
    title: 'Prywatna alternatywa dla Relive: filmy z podróży tworzone na iPhonie',
    description:
      'Trasa rysuje się sama, a zdjęcia pojawiają się tam, gdzie je zrobiono. Bez konta, bez subskrypcji, bez wysyłania.',
  },
  kicker: 'Alternatywa dla Relive',
  h1: 'Prywatna alternatywa dla Relive: Twoje podróże jako filmy, tworzone na iPhonie.',
  dek: 'Traceata zamienia wędrówkę, przejazd lub podróż samochodem w krótki film: trasa rysuje się sama na mapie, a zdjęcia pojawiają się tam, gdzie je zrobiono. Nie ma konta ani subskrypcji, a film powstaje na Twoim telefonie, bez niczego do wysyłania.',
  /** The month the claims about Relive were last checked; shown in the template's sentences. */
  checked: 'grudzień 2026',
  /** What Relive does that Traceata doesn't. */
  strengths: [
    'Filmy 3D z muzyką i klipami wideo (Relive Plus).',
    'Więcej zdjęć w darmowym filmie: do 10 zdjęć i klipów, wobec 3 w Traceata.',
    'Automatyczny import z Garmin Connect, Suunto, Polar i innych usług.',
    'Aplikacja na Androida.',
  ],
  /** The comparison table: row label, then Relive's cell and Traceata's cell. */
  rows: [
    {
      label: 'Konto',
      other: 'Konto Relive; eksport GPX jest na relive.com',
      traceata: 'Żadnego, nigdy',
    },
    {
      label: 'Dane powiązane z Tobą (informacje o prywatności w App Store)',
      other:
        'Zdrowie i fitness, dokładne położenie, imię i nazwisko oraz e-mail, kontakty, zdjęcia i filmy, historia wyszukiwania, identyfikatory, dane o użyciu i diagnostyka',
      traceata: 'Żadne: Traceata nie ma serwerów i niczego nie zbiera',
    },
    {
      label: 'Darmowy film',
      other: 'Do 10 zdjęć i klipów',
      traceata: 'Pionowy, 15 sekund, 1080p, do 3 zdjęć i 3 notatek',
    },
    {
      label: 'Płatny film',
      other: 'Relive Plus: do 100 zdjęć i klipów, muzyka, HD, edycja dowolnie często',
      traceata: 'Wszystkie formaty, do 60 sekund, 4K lub 60 kl./s, mapy satelitarne, do 20 zdjęć',
    },
    {
      label: 'Skąd pochodzą aktywności',
      other: 'Nagrane w aplikacji lub zaimportowane z Apple Health, Garmin Connect, Suunto, Polar i innych',
      traceata: 'Nagrane w aplikacji lub zaimportowane z Apple Health oraz plików GPX, KML lub FIT',
    },
    {
      label: 'Cena',
      other: 'Relive Plus, subskrypcja miesięczna lub roczna',
      traceata: '5 podróży za darmo albo jednorazowa płatność',
    },
  ],
  /** HTML. */
  moveSteps: [
    '<b>Pobierz swoje pliki GPX z Relive.</b> Według centrum pomocy Relive trzeba wejść na relive.com/settings/my-data i kliknąć Download GPX.',
    '<b>Albo sięgnij do źródła.</b> Jeśli aktywność pochodzi z Apple Health, zaimportuj ją do Traceata z Apple Health. Zegarki i liczniki rowerowe Garmina tworzą pliki FIT, które Traceata też otwiera.',
    '<b>Zaimportuj do Traceata.</b> Stuknij „Importuj” na karcie Podróże i wybierz pliki albo otwórz je z Plików, Poczty lub przez AirDrop. Jeśli plik ma czasy, zdjęcia z Twojej biblioteki zrobione podczas aktywności dołączają do niego na mapie. <a href="/blog/import-gpx-fit-apple-health/">Więcej o imporcie</a>.',
  ],
  faqs,
  /** Where the claims about Relive come from. Keep each url as it is. */
  sources: [
    {
      label: 'Relive w App Store, w tym prywatność w aplikacji',
      url: 'https://apps.apple.com/app/id1201703657',
    },
    {
      label: 'Pomoc Relive: liczba zdjęć i filmów w filmie Relive',
      url: 'https://support.relive.com/kb/guide/en/number-of-photos-and-or-videos-in-your-relive-video-HA9dqhYzNZ/Steps/3669589',
    },
    {
      label: 'Pomoc Relive: jak wyeksportować aktywność',
      url: 'https://support.relive.com/kb/guide/en/how-can-i-export-an-activity-from-relive-YvLbReNWjt/Steps/3692538',
    },
  ],
  /** The page's own feature sections, keyed by section. alt describes the screenshot; paragraphs and more are HTML. */
  features: {
    video: {
      alt: 'Zdjęcia wybrane do filmu z podróży, dobrane automatycznie: tory kolejowe, zardzewiały pociąg, sól w dłoni, kaktus i flagi',
      heading: 'Film bez wysyłania',
      paragraphs: [
        'Otwórz podróż i utwórz film. Traceata sama wybiera zdjęcia spośród tych zrobionych podczas podróży, według czasu i miejsca ich zrobienia, a Ty możesz je zamienić. Obejrzyj podgląd, a potem wyrenderuj film na iPhonie. Twoja podróż nie jest nigdzie wysyłana, dopóki jej nie udostępnisz. <a href="/trip-video/">Jak działają filmy z podróży →</a>',
      ],
    },
    journal: {
      alt: 'Strona podróży czytana jak pamiętnik: rozdział z dwiema osobami z uniesionymi rękami na solnisku i 14 kolejnymi zdjęciami',
      heading: 'I dziennik, który zostaje z Tobą',
      paragraphs: [
        'Film to tylko jedna część. Każda podróż jest też stroną, do której można wracać: trasa na mapie, zdjęcia i notatki tam, gdzie powstały, dzień przystanek po przystanku oraz wykresy prędkości i wysokości. Wszystko zostaje na Twoim telefonie.',
      ],
      more: '<a href="/private-trip-journal/">Co znaczy prywatność w Traceata →</a>',
    },
  },
};

export default copy;
