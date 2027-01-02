import type { PrivateTripJournalCopy } from './en';
import type { Faq } from '../../../site';

const faqs: Faq[] = [
  {
    q: 'Czy jest aplikacja do dziennika podróży, która działa bez konta?',
    a: 'Tak. Traceata w ogóle nie ma kont. Otwierasz aplikację i od razu widzisz ekran „Nagraj”. Nie trzeba się nigdzie rejestrować, nie ma adresu e-mail ani hasła.',
  },
  {
    q: 'Gdzie są przechowywane moje podróże?',
    a: 'Tylko na Twoim iPhonie, w prywatnej pamięci aplikacji: ślady, notatki, tytuły, zapisane miejsca i podróże zaimportowane z Apple Health. Traceata nie ma serwerów, więc nigdy nie dostaje Twoich podróży. Jeśli robisz kopię zapasową iPhone’a w iCloud lub na komputerze, dane aplikacji są w tej kopii jak dane każdej innej aplikacji.',
  },
  {
    q: 'Czy Traceata wysyła lub kopiuje moje zdjęcia?',
    a: 'Nie. Twoje zdjęcia zostają w bibliotece Zdjęć. Traceata czyta je na miejscu, na Twoim iPhonie, aby pokazać te zrobione podczas podróży, tam, gdzie je zrobiono.',
  },
  {
    q: 'Czy działa offline?',
    a: 'Nagrywanie korzysta z GPS Twojego iPhone’a, a podróże, notatki i statystyki są przechowywane na telefonie, więc nie ma konta ani serwera, z którym trzeba się łączyć. Obrazy map są wczytywane z Apple Maps.',
  },
  {
    q: 'Czy mogę zapisywać podróż bez drenowania baterii?',
    a: 'Podczas wędrówki, jazdy lub spływu Traceata trzyma GPS w pełni włączony, aby trasa była dokładna. W podróży trwającej dni lub tygodnie Wielodniowa przygoda zapisuje przybliżoną trasę i przestaje używać położenia, gdy zostajesz w miejscu. Jest zaprojektowana tak, aby zużywać około 5% baterii dziennie, gdy przez większość czasu zostajesz w miejscu.',
  },
  {
    q: 'Czy mogę potem wydobyć swoje podróże?',
    a: 'Tak. Traceata używa otwartych formatów: możesz eksportować podróże jako GPX, KML lub FIT oraz importować ślady z innych aplikacji, urządzeń i Apple Health. Eksport odbywa się tylko wtedy, gdy go wybierzesz.',
  },
  {
    q: 'Czy mogę mimo to udostępnić podróż?',
    a: 'Jeśli chcesz. Zamień podróż w film lub zestaw zdjęć i wyślij, gdzie tylko chcesz. Twoja podróż nie jest nigdzie wysyłana, dopóki jej nie udostępnisz, i nie ma publicznego feedu ani profilu.',
  },
  {
    q: 'Ile to kosztuje?',
    a: 'Pobranie jest darmowe i możesz zachować do 5 podróży za darmo, na zawsze. Podróże bez limitu oraz pełne filmy z podróży i zestawy zdjęć dostajesz za jedną płatność; App Store pokazuje cenę w Twojej walucie. Bez subskrypcji.',
  },
];

const copy: PrivateTripJournalCopy = {
  title: 'Prywatny dziennik podróży z zapisem GPS na iPhone’a | Traceata',
  description:
    'Dziennik podróży tylko dla Ciebie: trasa, zdjęcia i notatki na Twoim iPhonie. Bez konta, chmury i feedu. Zapisz każdą podróż i zrób z niej film.',
  faqs,
  video: {
    name: 'Film z podróży w Traceata',
    description:
      'Podróż z prywatnego dziennika podróży odtworzona jako film: trasa sama się rysuje, a zdjęcia pojawiają się tam, gdzie je zrobiono.',
  },
  og: {
    title: 'Prywatny dziennik podróży: Twoje podróże tylko na Twoim iPhonie',
    description:
      'Trasa, zdjęcia i notatki na jednej stronie, bez konta, bez chmury i bez feedu. Zamień każdą podróż w film lub zestaw zdjęć.',
  },
  kicker: 'Prywatny dziennik podróży',
  heading: 'Dziennik podróży, który czytasz tylko Ty.',
  dek: 'Traceata zapisuje, gdzie bywasz, i zachowuje każdą podróż jako stronę dziennika: trasę, zdjęcia i notatki tam, gdzie powstały, oraz liczby. Wszystko jest na Twoim iPhonie. Nie ma konta, chmury ani feedu, bo Traceata w ogóle nie ma serwerów.',
  fine: 'Do 5 podróży za darmo.',
  private: {
    heading: 'Co tu znaczy „prywatny”',
    intro:
      'Wiele aplikacji mówi „prywatny”, a ma na myśli „prywatny profil”. Traceata ma na myśli, że po drugiej stronie nikogo nie ma.',
    points: [
      {
        title: 'Bez konta.',
        body: 'Bez adresu e-mail, bez hasła, bez ekranu rejestracji. Otwierasz aplikację i widzisz ekran „Nagraj”.',
      },
      {
        title: 'Bez serwerów.',
        body: 'Twoje trasy, notatki, miejsca i zaimportowane treningi są przechowywane tylko na Twoim iPhonie. Nie możemy ich zobaczyć, sprzedać ani zgubić, bo nigdy ich nie mamy.',
      },
      {
        title: 'Bez kopii Twoich zdjęć.',
        body: 'Zostają w bibliotece Zdjęć i są czytane na miejscu, aby pokazać je w podróży.',
      },
      {
        title: 'Bez feedu.',
        body: 'Bez obserwujących, polubień i publicznego profilu. Udostępniasz podróż tylko wtedy, gdy zechcesz.',
      },
      {
        title: 'Bez analityki i reklam w aplikacji.',
        body: '<a href="/privacy/">Polityka prywatności</a> jest celowo krótka.',
      },
    ],
  },
  journal: {
    heading: 'Każda podróż staje się stroną, do której wrócisz',
    body: 'Gdy skończysz, podróż zamienia się w stronę dziennika: trasa na mapie, pokolorowana według prędkości, z dystansem, czasem i wysokością. Twoje zdjęcia i notatki są tam, gdzie powstały, a dzień rozwija się przystanek po przystanku, jak w pamiętniku. Bez tagowania: Traceata znajduje zdjęcia według czasu i miejsca ich zrobienia.',
    more: 'Zobacz prawdziwą stronę podróży →',
    alt: 'Strona podróży czytana jak pamiętnik: rozdział z 1:30 PM z dwiema osobami z uniesionymi rękami na solnisku i 14 kolejnymi zdjęciami, a za nim następny rozdział',
  },
  log: {
    heading: 'To także prywatny rejestrator podróży GPS',
    body: 'Wędrówka, rower lub motocykl, spływ, samochód, żagle albo miejsce przy oknie pociągu: naciśnij „Nagraj” i schowaj telefon. Traceata zapisuje dalej w tle, nawet pod aplikacją do nawigacji. Wyjeżdżasz na dłużej? <a href="/blog/multi-day-adventure/">Wielodniowa przygoda</a> zachowuje dni lub tygodnie jako jedną podróż i zużywa około 5% baterii dziennie, gdy zostajesz w miejscu. Dawne ślady przenosisz z <a href="/blog/import-gpx-fit-apple-health/">GPX, KML, FIT i Apple Health</a> i eksportujesz je z powrotem w tych samych otwartych formatach.',
    alt: 'Nagrywanie nocą: mapa 3D z banerem zakrętu, godziną przyjazdu oraz przyciskami Pauza i Dodaj notatkę',
  },
  share: {
    heading: 'Prywatnie nie znaczy bez udostępniania',
    body: 'Zamień każdą podróż w <a href="/trip-video/">film z podróży</a>, w którym trasa sama się rysuje, a zdjęcia pojawiają się tam, gdzie je zrobiono, albo w zestaw zdjęć na czat ze znajomymi. Jedno i drugie powstaje na Twoim iPhonie. To Ty decydujesz, co go opuszcza i dokąd trafia.',
    alts: [
      'Tworzenie filmu z podróży: mapa lub satelita i cztery zdjęcia z podróży wybrane za Ciebie',
      'Zestaw zdjęć: okładka-kolaż z mapą trasy i zdjęciami oraz przyciski Udostępnij i Zapisz w Zdjęciach',
    ],
  },
  faqHeading: 'Pytania',
  more: {
    heading: 'Więcej od Traceata',
    links: [
      { href: '/trip-video/', title: 'Filmy z podróży', text: 'Twoja trasa i zdjęcia jako krótki film.' },
      {
        href: '/blog/multi-day-adventure/',
        title: 'Wielodniowe przygody',
        text: 'Jedna podróż na tydzień wyjazdu, przy małym zużyciu baterii.',
      },
      {
        href: '/blog/import-gpx-fit-apple-health/',
        title: 'Przenieś dawne podróże',
        text: 'GPX, KML, FIT i Apple Health.',
      },
    ],
  },
  cta: 'Za darmo w App Store. Do 5 podróży za darmo, na zawsze.',
};

export default copy;
