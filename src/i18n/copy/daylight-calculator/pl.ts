// The daylight calculator page (src/pages/[...lang]/daylight-calculator.astro) and its tool's markup
// (src/components/tools/Daylight.astro). Words the script also shows are in src/i18n/ui/daylight.
import type { DaylightCalculatorCopy } from './en';

const copy: DaylightCalculatorCopy = {
  title: 'Wschód i zachód słońca, kalkulator długości dnia | Traceata',
  description:
    'Wschód i zachód słońca, zmierzch i złota godzina dla dowolnego miejsca i daty oraz czy wrócisz przed zmrokiem. Liczone na Twoim urządzeniu.',
  faqs: [
    {
      q: 'Co to jest zmierzch cywilny?',
      a: 'Czas tuż przed wschodem i tuż po zachodzie słońca, gdy słońce jest mniej niż 6° pod horyzontem. Jest wtedy na tyle jasno, że można iść lub jechać bez latarki. Jego początek nazywamy „pierwszym światłem”, a koniec „ostatnim światłem”, i to ostatnie światło jest brane pod uwagę przy sprawdzaniu „powrotu przed zmrokiem”.',
    },
    {
      q: 'Czym różni się złota godzina od niebieskiej?',
      a: 'Złota godzina trwa, gdy słońce jest nisko, między 4° pod a 6° nad horyzontem, a światło jest ciepłe i miękkie. Niebieska godzina przychodzi tuż przed nią rano i tuż po niej wieczorem, gdy słońce jest od 6° do 4° pod horyzontem, a niebo robi się głęboko niebieskie.',
    },
    {
      q: 'Dlaczego muszę wybrać strefę czasową?',
      a: 'Przeglądarka nie ustali strefy czasowej miejsca na podstawie współrzędnych bez dużej mapy granic stref, której ta strona nie zawiera. Dlatego pokazuje godziny w wybranej strefie: domyślnie w strefie Twojego urządzenia, w dowolnej strefie z listy albo z przesunięciem podanym w pliku GPX. Wybierz strefę miejsca, do którego się wybierasz. Jeśli strefa wydaje się daleka od miejsca, strona zapyta.',
    },
    {
      q: 'Jak dokładne są godziny?',
      a: 'Z dokładnością do minuty względem kalkulatora słonecznego NOAA do 65° szerokości północnej lub południowej i do około pięciu minut do 72°, gdzie załamanie światła przy horyzoncie sprawia, że dokładny moment jest niepewny. Dotyczą płaskiego, odsłoniętego horyzontu: góry i doliny zasłaniają nisko stojące słońce, więc w dolinie słońce zachodzi wcześniej, a ostatnie światło kończy się szybciej, niż pokazano.',
    },
    {
      q: 'Czy moja lokalizacja jest gdzieś wysyłana?',
      a: 'Nie. Godziny są obliczane w Twojej przeglądarce i nie jest pytana żadna usługa. Jeśli naciśniesz „Użyj mojej lokalizacji”, przeglądarka ją odczyta i zostawi na Twoim urządzeniu; jeśli naciśniesz „Wybierz na mapie”, przeglądarka wczyta kafelki mapy z OpenFreeMap, które widzą oglądany obszar, ale nie Twoje współrzędne. Nic nie jest zapisywane.',
    },
    {
      q: 'Co dzieje się w pobliżu biegunów?',
      a: 'Latem słońce może nie zachodzić przez całą dobę (dzień polarny), a zimą może nie wschodzić (noc polarna). Strona wtedy o tym informuje, pokazuje 24 h lub 0 h jako długość dnia i nadal pokazuje zmierzch, jeśli występuje. Każda pora, która nie występuje, jest oznaczona „Nie występuje tego dnia”.',
    },
  ],
  og: {
    title: 'Czy wrócisz przed zmrokiem?',
    description:
      'Wybierz miejsce i datę, aby zobaczyć wschód i zachód słońca, zmierzch i złotą godzinę, a potem sprawdź swój plan względem ostatniego światła.',
  },
  toolName: 'Kalkulator długości dnia Traceata',
  steps: [
    {
      title: 'Wybierz miejsce.',
      body: 'Wpisz współrzędne, wskaż je na mapie, użyj swojej lokalizacji albo upuść plik GPX.',
    },
    {
      title: 'Wybierz datę i strefę czasową.',
      body: 'Godziny są pokazywane w wybranej strefie: w strefie miejsca, do którego się wybierasz.',
    },
    {
      title: 'Odczytaj światło.',
      body: 'Ostatnie światło to koniec zmierzchu cywilnego: potem potrzebujesz latarki.',
    },
    { title: 'Sprawdź swój plan.', body: 'Wpisz godzinę startu i to, jak długo będziesz w terenie.' },
  ],
  privacy: [
    'Pory słońca są obliczane w Twojej przeglądarce; nie jest pytana żadna usługa. Twoja lokalizacja, jeśli ją udostępnisz, zostaje na Twoim urządzeniu. Mapa jest wyłączona, dopóki jej nie otworzysz; wtedy przeglądarka wczytuje kafelki z OpenFreeMap.',
  ],
  app: {
    heading: 'Zachowaj zaplanowany dzień',
    body: 'Traceata, nasza aplikacja na iPhone’a, nagrywa Twoją podróż na telefonie z trasą, godzinami i zdjęciami i tam ją trzyma. Bez konta.',
  },
  kicker: 'Darmowy kalkulator długości dnia',
  heading: 'Czy wrócisz przed zmrokiem?',
  dek: 'Wybierz miejsce i datę, aby zobaczyć wschód i zachód słońca, zmierzch i złotą godzinę, a potem sprawdź swój plan względem ostatniego światła. Wszystko jest obliczane na Twoim urządzeniu.',
  toolLabel: 'Kalkulator długości dnia',
  howToHeading: 'Jak planować z uwzględnieniem światła dziennego',
  table: {
    heading: 'Długość dnia w ciągu roku',
    label: 'Długość dnia według miesiąca i szerokości geograficznej',
    caption:
      'Długość dnia 21. dnia każdego miesiąca, półkula północna. Na półkuli południowej zamień miesiące: czerwiec ↔ grudzień.',
    month: 'Miesiąc',
    /** A column heading; {n} is a latitude in degrees north. */
    latitude: '{n}° N',
    note: 'Obliczone dla 21. dnia miesiąca na południku zerowym.',
    hiking: 'Oblicz, ile potrwa wędrówka',
  },
  /** The calculator's markup (Daylight.astro). */
  tool: {
    noScript:
      'Kalkulator wymaga JavaScriptu. Tabela poniżej pokazuje długość dnia w ciągu roku na kilku szerokościach geograficznych.',
    formLabel: 'Miejsce, dzień i strefa czasowa',
    placeHeading: 'Miejsce',
    lat: {
      label: 'Szerokość geograficzna',
      placeholder: 'np. 48,8584 N',
      hint: 'Stopnie na północ lub południe, od -90 do 90.',
    },
    lon: {
      label: 'Długość geograficzna',
      placeholder: 'np. 2,2945 E',
      hint: 'Stopnie na wschód lub zachód, od -180 do 180.',
    },
    useLocation: 'Użyj mojej lokalizacji',
    pickOnMap: 'Wybierz na mapie',
    mapTiles: 'Wczytuje kafelki mapy z OpenFreeMap.',
    dropTitle: 'Upuść plik GPX, aby użyć jego startu',
    dayHeading: 'Dzień i strefa czasowa',
    date: 'Data',
    zone: 'Strefa czasowa',
    zoneHint: 'Godziny są pokazywane w tej strefie. Wybierz strefę miejsca, do którego się wybierasz.',
    resultsHeading: 'Światło dzienne',
    rows: {
      civil: 'Zmierzch cywilny',
      sunrise: 'Wschód słońca',
      sunset: 'Zachód słońca',
      length: 'Długość dnia',
      noon: 'Górowanie słońca',
      golden: 'Złota godzina',
      blue: 'Niebieska godzina',
      nautical: 'Zmierzch żeglarski (12° pod horyzontem)',
      astronomical: 'Zmierzch astronomiczny (18° pod horyzontem)',
    },
    civilNote:
      'Zmierzch cywilny trwa, gdy słońce jest do 6° pod horyzontem: jest na tyle jasno, że można iść bez latarki.',
    moreTwilight: 'Więcej pór zmierzchu',
    backHeading: 'Czy wrócę przed zmrokiem?',
    start: 'Godzina startu',
    duration: { label: 'Czas trwania', placeholder: 'np. 5:30', hint: 'Godziny i minuty, np. 5:30.' },
    hiking: 'Oblicz czas swojej wędrówki',
    year: {
      heading: 'Wschód i zachód słońca w ciągu roku',
      date: 'Data',
      sunrise: 'Wschód słońca',
      sunset: 'Zachód słońca',
      length: 'Długość dnia',
    },
    map: {
      label: 'Wybierz miejsce na mapie',
      note: 'Naciśnij mapę, aby wybrać miejsce. Pola powyżej działają z klawiatury.',
      done: 'Gotowe',
      mapLabel: 'Mapa do wyboru miejsca',
      unavailable: 'W tej przeglądarce nie można wyświetlić mapy. Zamiast tego wpisz współrzędne.',
    },
  },
};

export default copy;
