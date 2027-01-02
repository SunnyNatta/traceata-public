import type { TripVideoCopy } from './en';
import type { Faq } from '../../../site';

const faqs: Faq[] = [
  {
    q: 'Jak zamienić podróż w film z moimi zdjęciami?',
    a: 'Nagraj podróż w Traceata albo ją zaimportuj, potem otwórz ją i utwórz film z podróży. Traceata sama wybiera zdjęcia z tej podróży. Wybierz wygląd, format i długość, a film powstanie na Twoim iPhonie.',
  },
  {
    q: 'Czy potrzebuję konta albo muszę wysyłać swoją podróż?',
    a: 'Nie. Traceata nie ma konta ani serwerów. Twoja trasa i zdjęcia są czytane na iPhonie i tam też renderuje się film, bez wysyłania i bez kolejki. Twoja podróż nie jest nigdzie wysyłana, dopóki jej nie udostępnisz. Obrazy map pochodzą z Apple Maps.',
  },
  {
    q: 'Skąd aplikacja wie, gdzie umieścić moje zdjęcia?',
    a: 'Traceata sprawdza, kiedy i gdzie zrobiono każde zdjęcie w Twojej bibliotece, i umieszcza je na trasie. Bez tagowania i bez przeciągania. Sama wybiera zdjęcia do filmu, a Ty możesz zdecydować, które pokazać. Twoje zdjęcia zostają w bibliotece Zdjęć; Traceata nigdy ich nie kopiuje ani nie wysyła.',
  },
  {
    q: 'Czy mogę zrobić film z podróży sprzed lat?',
    a: 'Tak. Zaimportuj dawny ślad jako plik GPX, KML lub FIT. Jeśli plik zawiera czasy, zdjęcia z Twojej biblioteki dołączą do podróży według czasu, a podróż może stać się filmem jak każda inna.',
  },
  {
    q: 'Czy mogę zamienić trening z Apple Health lub Apple Watch w film z podróży?',
    a: 'Tak. Traceata zapisuje jako podróże treningi z Apple Health, które mają trasę GPS, na przykład wędrówkę, jazdę lub spływ, a każda podróż może stać się filmem. Import z Apple Health jest darmowy.',
  },
  {
    q: 'Jakie formaty i długości może mieć film?',
    a: 'Za darmo: pionowy do relacji, 15 sekund, 1080p, z maksymalnie 3 zdjęciami i 3 notatkami. Z jednorazowym odblokowaniem: pionowy, kwadratowy lub panoramiczny, 15, 30 lub 60 sekund, do 4K lub 60 kl./s, mapy satelitarne i do 20 zdjęć.',
  },
  {
    q: 'Czy mogę zrobić film z wielodniowej podróży?',
    a: 'Tak. Wielodniowa przygoda zapisuje podróż trwającą dni lub tygodnie jako jedną podróż, a zdjęcia zrobione po drodze są na mapie, więc cała wyprawa może stać się jednym filmem.',
  },
  {
    q: 'Ile to kosztuje?',
    a: 'Pobranie Traceata jest darmowe i możesz zachować do 5 podróży za darmo, na zawsze. Podróże bez limitu oraz pełne filmy z podróży i zestawy zdjęć dostajesz za jedną płatność; App Store pokazuje cenę w Twojej walucie. Bez subskrypcji.',
  },
];

const copy: TripVideoCopy = {
  title: 'Film z podróży ze zdjęciami na mapie, na iPhonie | Traceata',
  description:
    'Zamień wędrówkę, jazdę lub podróż samochodem w film: trasa sama się rysuje, a zdjęcia pojawiają się tam, gdzie je zrobiono. Na iPhonie. Bez konta.',
  faqs,
  video: {
    name: 'Przez Salar de Uyuni Land Cruiserem: film z podróży w Traceata',
    description:
      'Dzień i 160 km przez Salar de Uyuni w Boliwii, odtworzone jako film: trasa sama rysuje się na mapie satelitarnej, a zdjęcia z podróży pojawiają się tam, gdzie je zrobiono. Zrobione na iPhonie w Traceata.',
  },
  og: {
    title: 'Twoja podróż jako film, ze zdjęciami tam, gdzie je zrobiono',
    description:
      'Trasa sama rysuje się na mapie, a Twoje zdjęcia pojawiają się wzdłuż niej. Powstaje na Twoim iPhonie, bez konta i bez wysyłania.',
  },
  kicker: 'Filmy z podróży',
  heading: 'Twoja podróż jako film, ze zdjęciami tam, gdzie je zrobiono.',
  dek: 'Wybierz podróż, a Traceata zamieni ją w krótki film. Trasa sama rysuje się na mapie, a Twoje zdjęcia i notatki pojawiają się w miejscach, w których powstały. Wszystko powstaje na Twoim iPhonie, nie trzeba niczego wysyłać.',
  fine: 'Do 5 podróży za darmo.',
  example: {
    heading: 'Przykład: dzień na Salar de Uyuni',
    body: '160 km przez solnisko Land Cruiserem, od cmentarzyska pociągów do zachodu słońca, zamienione w film w Traceata. Zobacz, jak zdjęcia pojawiają się tam, gdzie je zrobiono, gdy trasa sama się rysuje.',
  },
  how: {
    heading: 'Jak zamienić podróż w film',
    steps: [
      {
        title: 'Nagraj podróż albo ją przenieś.',
        body: 'Naciśnij „Nagraj” i schowaj telefon albo zaimportuj dawny ślad z pliku GPX, KML lub FIT lub trening z Apple Health.',
      },
      {
        title: 'Rób zdjęcia jak zawsze.',
        body: 'Działa każda aplikacja aparatu. Traceata znajdzie je później według czasu i miejsca ich zrobienia.',
      },
      {
        title: 'Otwórz podróż i utwórz film.',
        body: 'Traceata sama wybiera zdjęcia. Darmowy film jest pionowy i trwa 15 sekund; odblokowanie dodaje format kwadratowy i panoramiczny, 30 i 60 sekund oraz mapy satelitarne.',
      },
      {
        title: 'Obejrzyj podgląd, a potem wyrenderuj film na telefonie.',
        body: 'Bez wysyłania i bez kolejki, w 1080p albo do 4K po odblokowaniu. Potem udostępnij go albo zachowaj dla siebie.',
      },
    ],
    note: 'Masz plik GPX, a iPhone’a nie ma pod ręką? <a href="/gpx-to-video/">Zrób prosty film z podróży w przeglądarce</a>.',
  },
  shape: {
    heading: 'Zdjęcia są wybierane za Ciebie',
    body: 'Bez osi czasu do edycji i bez klipów do przycinania. Traceata wybiera zdjęcia z podróży i przypina każde w miejscu, w którym je zrobiono, więc film idzie za dniem tak, jak minął: start, widok ze szczytu, kawiarnia w drodze powrotnej. Przy każdym zdjęciu i notatce jazda na chwilę się zatrzymuje, żeby je było widać. Jeśli chcesz, zamień zdjęcia, wybierz wygląd i długość, a resztę zrobi aplikacja.',
    more: 'Zobacz prawdziwą podróż, dziesięć lat później →',
    alt: 'Wybrane zdjęcia, dobrane za Ciebie: tory kolejowe przez pustynię, zardzewiały pociąg, sól w dłoni, kaktus i rząd flag, z podpowiedzią Tap to remove, touch and hold to view',
  },
  any: {
    heading: 'Na wędrówkę, przejażdżkę, podróż samochodem lub całą wyprawę',
    body: 'Wszystko, co nagrasz lub zaimportujesz, może stać się filmem: poranna wędrówka, przejażdżka motocyklem, spływ, dzień pod żaglami albo przejazd przez cały kraj. <a href="/blog/multi-day-adventure/">Wielodniowa przygoda</a> zachowuje podróż trwającą dni lub tygodnie jako jedną, więc cała wyprawa staje się jednym filmem. Dawne ślady też się nadają: przenieś je z <a href="/blog/import-gpx-fit-apple-health/">GPX, FIT lub Apple Health</a>, a zdjęcia z tamtego dnia znajdą swoje miejsce.',
    alt: 'Ustawienia filmu: format 9:16, 1:1 lub 16:9, długość 15, 30 lub 60 sekund, jakość 1080p30, 1080p60 lub 4K30 oraz wiersz z informacją o 5 pauzach, 6,0 s z 30-sekundowego filmu, nad przyciskami Podgląd i Renderuj',
  },
  private: {
    heading: 'Powstaje na Twoim iPhonie, a nie na czyimś serwerze',
    intro:
      'Wiele narzędzi do filmów z trasy działa online: zakładasz konto, wysyłasz ślad i zdjęcia i czekasz, aż film wróci. Traceata robi to odwrotnie.',
    table: {
      online: 'Kreatory filmów online',
      traceata: 'Traceata',
      rows: [
        { label: 'Konto', online: 'Zwykle wymagane', traceata: 'Brak, nigdy' },
        { label: 'Twój ślad i zdjęcia', online: 'Wysyłane do renderowania', traceata: 'Zostają na Twoim iPhonie' },
        {
          label: 'Renderowanie',
          online: 'Na ich serwerach, czasem w kolejce',
          traceata: 'Na Twoim telefonie, od razu',
        },
        {
          label: 'Cena',
          online: 'Często subskrypcja',
          traceata: '5 podróży za darmo albo jedna płatność za podróże bez limitu',
        },
      ],
    },
    servers:
      'Traceata w ogóle nie ma serwerów, więc Twoje podróże nie mają dokąd trafić. <a href="/private-trip-journal/">Dlaczego prywatność jest ważna w dzienniku podróży →</a>',
    compare:
      'Przechodzisz z innej aplikacji? Zobacz, jak Traceata wypada w porównaniu z <a href="/relive-alternative/">Relive</a>, <a href="/strava-alternative/">Strava</a>, <a href="/rever-alternative/">REVER</a> i <a href="/scenic-alternative/">Scenic</a>.',
  },
  faqHeading: 'Pytania',
  more: {
    heading: 'Więcej od Traceata',
    links: [
      {
        href: '/private-trip-journal/',
        title: 'Prywatny dziennik podróży',
        text: 'Każda podróż zapisana jako strona, tylko na Twoim telefonie.',
      },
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
