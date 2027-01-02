// Words of the "Polarsteps alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { PolarstepsAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Czy jest alternatywa dla Polarsteps bez konta?',
    a: 'Traceata prowadzi dziennik podróży zupełnie bez konta. Nie ma serwerów, obserwujących ani publicznego profilu: Twoje podróże, zdjęcia i notatki zostają na Twoim iPhonie, dopóki komuś ich nie wyślesz.',
  },
  {
    q: 'Czy mogę wyeksportować podróż z Polarsteps jako GPX?',
    a: 'Centrum pomocy Polarsteps nie wymienia GPX. Pobrane dane zawierają Twoje zdjęcia i pliki JSON, w tym Twoje położenia i tekst Twoich kroków.',
  },
  {
    q: 'Czy mogę przenieść podróże z Polarsteps do Traceata?',
    a: 'Nie bezpośrednio. Traceata otwiera pliki GPX, KML i FIT, a Polarsteps daje pliki JSON. Jeśli podróż była też nagrywana zegarkiem lub inną aplikacją, zaimportuj zamiast tego tamten ślad, a zdjęcia z Twojej biblioteki dołączą do niego według czasu zrobienia.',
  },
  {
    q: 'Czy rodzina może śledzić moją podróż na żywo w Traceata?',
    a: 'Nie. Traceata nie ma udostępniania na żywo. Po drodze możesz wysłać film, pocztówki lub zestaw zdjęć dowolną aplikacją. Jeśli bliscy w domu chcą śledzić Twoją mapę na bieżąco, Polarsteps robi to dobrze.',
  },
  {
    q: 'Czy Traceata nagra podróż na kilka tygodni?',
    a: 'Tak. Wybierz wielodniową przygodę i stuknij „Nagraj” pierwszego dnia. Nagrywa całą podróż jako jedną i zużywa około 5% baterii dziennie, gdy zwykle zostajesz w jednym miejscu. Liczy się jako jedna podróż.',
  },
  {
    q: 'Czy mogę zrobić książkę z mojej podróży?',
    a: 'Jako PDF, tak. Połącz podróże z jednych wakacji w wyprawę, czytaj ją w aplikacji jak książkę i udostępnij jako PDF w jednym z pięciu stylów, za darmo. Traceata nie drukuje ani nie wysyła książek. Polarsteps sprzedaje drukowane Travel Books.',
  },
  {
    q: 'Czy Traceata kosztuje?',
    a: 'Traceata jest darmowa do pobrania, a do 5 podróży możesz trzymać za darmo, na zawsze. Jedna płatność odblokowuje podróże bez limitu i pełne filmy. Nie ma subskrypcji, a aplikacja jest tylko na iPhone’a.',
  },
];

const copy: PolarstepsAlternativeCopy = {
  title: 'Alternatywa dla Polarsteps: prywatny dziennik podróży | Traceata',
  description:
    'Szukasz prywatnej alternatywy dla Polarsteps? Traceata trzyma dziennik podróży na iPhonie: trasę, zdjęcia, notatki i książki PDF. Bez konta i obserwujących.',
  og: {
    title: 'Prywatna alternatywa dla Polarsteps: Twoje podróże na Twoim iPhonie',
    description:
      'Dziennik podróży bez konta i bez obserwujących. Twoja trasa, Twoje zdjęcia i Twoje notatki na Twoim telefonie.',
  },
  kicker: 'Alternatywa dla Polarsteps',
  h1: 'Prywatna alternatywa dla Polarsteps, na podróże tylko dla Ciebie.',
  dek: 'Traceata nagrywa Twoją podróż i zamienia ją w dziennik: trasę, zdjęcia tam, gdzie je zrobiono, i Twoje notatki. Nie ma konta, obserwujących ani profilu, a wszystko zostaje na Twoim iPhonie.',
  /** The month the claims about Polarsteps were last checked; shown in the template's sentences. */
  checked: 'grudzień 2026',
  /** What Polarsteps does that Traceata doesn't. */
  strengths: [
    'Znajomi i rodzina śledzą Twoją podróż na bieżąco, nawet bez konta.',
    'Drukowane Travel Books w twardej oprawie, dostarczane do domu.',
    'Wspólne podróżowanie: kilka osób dodaje treści do jednej podróży.',
    'Planowanie: planer trasy podróży i pomysły od innych podróżników.',
    'Aplikacja na Androida i strona internetowa, z Twoimi podróżami w obu miejscach.',
  ],
  /** The comparison table: row label, then Polarsteps's cell and Traceata's cell. */
  rows: [
    {
      label: 'Konto',
      other: 'Konto Polarsteps; Twoje podróże przechowuje Polarsteps',
      traceata: 'Żadnego, nigdy',
    },
    {
      label: 'Kto widzi Twoje podróże',
      other:
        'Tylko ja, obserwujący lub wszyscy, dla każdej podróży osobno. Nowe podróże zaczynają jako widoczne dla obserwujących, a Ty zatwierdzasz, kto Cię obserwuje',
      traceata: 'Tylko Ty. Nic nie jest udostępniane, dopóki tego nie wyślesz',
    },
    {
      label: 'Publiczny profil',
      other:
        'Twoje imię, zdjęcie, miasto i kraj zamieszkania mogą być znalezione przez innych; dozwolony jest pseudonim',
      traceata: 'Brak',
    },
    {
      label: 'Dane powiązane z Tobą (informacje o prywatności w App Store)',
      other:
        'Zakupy, informacje finansowe, położenie, dane kontaktowe, kontakty, zdjęcia i filmy, historia wyszukiwania, identyfikatory, dane o użyciu i diagnostyka',
      traceata: 'Żadne: Traceata nie ma serwerów i niczego nie zbiera',
    },
    {
      label: 'Dane używane do śledzenia Cię (informacje o prywatności w App Store)',
      other: 'Zakupy, identyfikatory i dane o użyciu',
      traceata: 'Żadne',
    },
    {
      label: 'Jak nagrywana jest trasa',
      other: 'Na iPhonie głównie z sygnałów Wi-Fi i sieci komórkowej, przy około 4% baterii dziennie',
      traceata:
        'Pełny GPS na wędrówkę, przejazd rowerem lub samochodem; lżejsza, bardziej przybliżona trasa w wielodniowej przygodzie, około 5% dziennie, gdy zwykle zostajesz w jednym miejscu',
    },
    {
      label: 'Eksport',
      other: 'Twoje zdjęcia i pliki JSON, przez link w e-mailu',
      traceata: 'GPX, KML lub FIT z aplikacji oraz pełna kopia zapasowa do pliku, który zachowasz u siebie',
    },
    {
      label: 'Książki',
      other: 'Drukowane Travel Books, płatne za każdą książkę',
      traceata: 'Książki PDF w pięciu stylach, za darmo',
    },
    {
      label: 'Cena',
      other: 'Za darmo, z opcjonalną subskrypcją Plus na mapy 3D, dodatkowe statystyki i więcej',
      traceata: '5 podróży za darmo albo jednorazowa płatność',
    },
  ],
  moveHeading: 'Co możesz przenieść z Polarsteps',
  /** HTML. */
  moveSteps: [
    '<b>Najpierw zapisz kopię swoich danych.</b> W Polarsteps otwórz ustawienia, potem konto, i stuknij opcję pobrania danych. Dostaniesz e-mail z linkiem do zdjęć, położeń i tekstu Twoich kroków. Warto je mieć, bez względu na to, co zdecydujesz.',
    '<b>Poznaj ograniczenie.</b> Położenia są w pliku JSON, a Traceata nie otwiera plików JSON. Importuje GPX, KML i FIT, więc podróży z Polarsteps nie da się przenieść bezpośrednio.',
    '<b>Użyj innego śladu, jeśli go masz.</b> Zegarek, licznik rowerowy lub inna aplikacja mogły nagrać te same dni. Zaimportuj ten plik albo trening z Apple Health, a zdjęcia zrobione w tym czasie dołączą do niego na mapie. <a href="/blog/import-gpx-fit-apple-health/">Więcej o imporcie</a>.',
    '<b>Albo zacznij od następnej podróży.</b> Zostaw stare tam, gdzie są, a następną nagraj w Traceata. <a href="/blog/multi-day-adventure/">Jak nagrać kilkudniową podróż</a>.',
  ],
  faqs,
  /** Where the claims about Polarsteps come from. Keep each url as it is. */
  sources: [
    {
      label: 'Pomoc Polarsteps: eksport kopii danych',
      url: 'https://support.polarsteps.com/hc/en-us/articles/24266264821138-How-can-I-export-a-copy-of-my-data',
    },
    {
      label: 'Pomoc Polarsteps: kto widzi moje położenie',
      url: 'https://support.polarsteps.com/hc/en-us/articles/38644843536018-Who-can-see-my-location-on-Polarsteps',
    },
    {
      label: 'Pomoc Polarsteps: które części profilu są publiczne',
      url: 'https://support.polarsteps.com/hc/en-us/articles/38224904688786-Which-parts-of-my-profile-can-other-people-see-publicly',
    },
    {
      label: 'Pomoc Polarsteps: jak działa Travel Tracker',
      url: 'https://support.polarsteps.com/hc/en-us/articles/24266585115026-How-does-the-Travel-Tracker-work-Does-it-use-GPS',
    },
    {
      label: 'Pomoc Polarsteps: ile baterii zużywa aplikacja',
      url: 'https://support.polarsteps.com/hc/en-us/articles/24268094419474-How-much-battery-does-the-app-use',
    },
    {
      label: 'Pomoc Polarsteps: czy Polarsteps jest darmowy',
      url: 'https://support.polarsteps.com/hc/en-us/articles/29003435822866-Is-Polarsteps-free',
    },
    {
      label: 'Polarsteps w App Store, w tym prywatność w aplikacji',
      url: 'https://apps.apple.com/us/app/polarsteps/id947925763',
    },
  ],
  /** The page's own feature sections, keyed by section. alt describes the screenshot; paragraphs and more are HTML. */
  features: {
    journal: {
      alt: 'Strona podróży czytana jak pamiętnik: rozdział z dwiema osobami z uniesionymi rękami na solnisku i 14 kolejnymi zdjęciami',
      heading: 'Dla Ciebie, nie dla obserwujących',
      paragraphs: [
        'Każda podróż jest stroną, do której można wrócić po latach: trasa na mapie, zdjęcia tam, gdzie je zrobiono, i Twoje notatki. Zdjęcia zostają w Twojej bibliotece zdjęć; Traceata czyta je na miejscu i nigdy ich nie wysyła.',
      ],
      more: '<a href="/private-trip-journal/">Co znaczy prywatność w Traceata →</a>',
    },
    book: {
      alt: 'Strona PDF wyprawy w stylu Fotoksiążka: duże zdjęcie aż do krawędzi strony nad rozdziałem i małą mapą',
      heading: 'Książka z całej wyprawy',
      paragraphs: [
        'Połącz podróże, które do siebie pasują, w wyprawę i czytaj ją jak jedną książkę, z okładką, mapą i częścią dla każdej podróży. Udostępnij ją jako PDF w pięciu stylach: Fotoksiążka, Opowieść, Magazyn, Atlas lub Album. Wszystkie pięć jest za darmo. <a href="/blog/traceata-1-4-journeys-pdf-looks-postcards/">Zobacz pięć stylów →</a>',
      ],
    },
  },
};

export default copy;
