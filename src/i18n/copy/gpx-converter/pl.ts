import type { GpxConverterCopy } from './en';

const copy: GpxConverterCopy = {
  title: 'Konwerter GPX: KML, KMZ, GeoJSON, TCX, CSV | Traceata',
  description:
    'Zamień GPX na KML, KMZ, GeoJSON, TCX lub CSV i z powrotem. Za darmo, a plik jest konwertowany w przeglądarce: nigdy nie jest przesyłany.',

  faqs: [
    {
      q: 'Czy mój plik jest przesyłany?',
      a: 'Nie. Konwerter odczytuje plik w Twojej przeglądarce, na Twoim własnym urządzeniu, i tam też zapisuje nowy plik. Nigdy nie jest przesyłany, przechowywany ani nigdzie wysyłany, a po zamknięciu strony nic nie zostaje. Jedyne, co strona pobiera, to tło mapy z OpenFreeMap.',
    },
    {
      q: 'Czy konwertuje pliki FIT?',
      a: 'Jeszcze nie. FIT to format binarny firmy Garmin i innych, a jego odczyt wymaga znacznie więcej kodu niż pozostałe formaty. Aplikacja Traceata na iPhonie importuje pliki FIT, a także GPX i KML.',
    },
    {
      q: 'Dlaczego zniknęły kolory z mojego KML?',
      a: 'Plik KML może zawierać kolory, ikony i foldery, ale ślad w GPX, GeoJSON, TCX czy CSV nie ma na nie miejsca, więc konwerter ich nie odczytuje. KML zapisany tutaj ma jeden styl linii, złoty, taki sam dla każdego śladu.',
    },
    {
      q: 'Jak otworzyć CSV w Excelu z poprawnymi polskimi znakami?',
      a: 'Plik CSV jest zapisywany w UTF-8 ze znacznikiem kolejności bajtów, dzięki któremu Excel i Numbers poprawnie pokazują znaki diakrytyczne. Otwórz go przez Plik, Otwórz albo przeciągnij go na aplikację. Jeśli Excel nadal pokazuje dziwne znaki, użyj Dane, Z tekstu/pliku CSV i wybierz UTF-8.',
    },
    {
      q: 'Czym jest plik KMZ?',
      a: 'KMZ to spakowany plik KML, często z ikonami lub zdjęciami obok. Zapisuje je Google Earth. Konwerter otwiera KML ze środka, a KMZ zapisuje jako plik ZIP zawierający tylko doc.kml.',
    },
    {
      q: 'Dlaczego TCX jest wyszarzony?',
      a: 'TCX to format aktywności i wymaga czasu w każdym punkcie. Trasa z narzędzia do planowania albo plik, który utracił czasy, ich nie ma, więc TCX jest dla niego wyłączony. GPX, KML, GeoJSON i CSV nadal działają.',
    },
  ],

  og: {
    title: 'Konwerter GPX: KML, KMZ, GeoJSON, TCX, CSV, bez przesyłania',
    description:
      'Upuść plik GPS, sprawdź go na mapie i zapisz jako GPX, KML, KMZ, GeoJSON, TCX lub CSV. Wszystko dzieje się w Twojej przeglądarce.',
  },
  tool: {
    name: 'Konwerter plików GPS Traceata',
    requirements: 'Wymaga przeglądarki z obsługą WebGL do wyświetlenia mapy',
  },
  steps: [
    { title: 'Wybierz plik.', body: 'GPX, KML, KMZ, GeoJSON, TCX lub CSV; format zostanie rozpoznany automatycznie.' },
    { title: 'Sprawdź mapę.', body: 'Pokazuje, co zostało odczytane.' },
    { title: 'Wybierz nowy format.', body: 'Uwagi podpowiedzą, co nie zostanie przeniesione.' },
    { title: 'Pobierz.', body: 'Nowy plik zostanie zapisany na Twoim urządzeniu.' },
  ],
  privacy: [
    'Konwerter odczytuje plik w Twojej przeglądarce. Nigdy nie jest on przesyłany, przechowywany ani nigdzie wysyłany.',
    'Twój oryginalny plik się nie zmienia. Pobieranie zapisuje nowy plik.',
    'Aby narysować mapę, Twoja przeglądarka wczytuje kafelki mapy z <a href="https://openfreemap.org/">OpenFreeMap</a>. Serwer kafelków widzi, który obszar oglądasz, ale nigdy Twojego pliku.',
  ],
  app: {
    heading: 'Przenieś swoje ślady do dziennika podróży',
    body: 'Traceata, nasza aplikacja na iPhone’a, importuje pliki GPX, KML i FIT i trzyma każdą podróż na Twoim telefonie, razem ze zdjęciami i notatkami. Bez konta.',
  },
  kicker: 'Darmowy konwerter plików GPS',
  heading: 'Konwertuj GPX, KML, GeoJSON, TCX i CSV.',
  dek: 'Przenoś ślad między aplikacjami, mapami i arkuszami kalkulacyjnymi. Plik jest konwertowany tutaj, w Twojej przeglądarce, i nigdy nie opuszcza Twojego urządzenia.',
  toolLabel: 'Konwerter plików GPS',
  howToHeading: 'Jak przekonwertować plik GPS',
  dropTitle: 'Upuść plik GPS do konwersji',
  dropButton: 'Wybierz plik',
  dropFine:
    'GPX, KML, KMZ, GeoJSON, TCX lub CSV. Plik jest odczytywany w tej przeglądarce i nigdy nie jest przesyłany.',
  reference: {
    heading: 'Co zachowuje każdy format',
    intro:
      'Każdy format zachowuje linię śladu. Różnią się tym, co jeszcze mogą zawierać, dlatego karta „Eksport” przed pobraniem wymienia, co nie zostanie przeniesione.',
    regionLabel: 'Co zachowuje każdy format',
    formatColumn: 'Format',
    columns: ['Ślady', 'Czasy', 'Wysokość', 'Punkty trasy', 'Dane czujników'],
    yes: 'Tak',
    no: 'Nie',
  },
};

export default copy;
