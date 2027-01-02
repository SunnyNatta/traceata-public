// The markup words of the GPX workspace (src/components/gpx/) and of the drop card every file tool starts from
// (src/components/tools/FileDropZone.astro). Words the scripts also write (tab names, Undo, join modes) are in
// src/i18n/ui/workspace/ and src/i18n/ui/gpx/, so each sentence has one home.
import type { WorkspaceCopy } from './en';

const copy: WorkspaceCopy = {
  dropZone: {
    /** Between the drop card's title and its button: "Drop a GPX file here / or / Choose a GPX file". */
    or: 'lub',
  },
  workspace: {
    /** The drop card's words when a page gives none (the GPX viewer). */
    dropTitle: 'Upuść tutaj plik GPX',
    dropButton: 'Wybierz plik GPX',
    dropFine: 'Plik jest odczytywany w tej przeglądarce. Nigdy nie jest przesyłany i nic nie jest zachowywane.',
    stageLabel: 'Obszar roboczy GPX',
    zoomIn: 'Powiększ',
    zoomOut: 'Pomniejsz',
    fullScreen: 'Pełny ekran',
    mapLabel: 'Mapa pliku GPX',
    mapLoading: 'Ładowanie mapy…',
    dismiss: 'Odrzuć',
    undo: 'Cofnij',
    closeMessage: 'Zamknij komunikat',
    dropToOpen: 'Upuść, aby otworzyć',
  },
  panel: {
    label: 'Szczegóły pliku',
    more: 'Więcej',
    openAnother: 'Otwórz inny plik',
    downloadGpx: 'Pobierz GPX',
    closeFile: 'Zamknij plik',
    close: 'Zamknij',
    tabsLabel: 'Narzędzia obszaru roboczego',
    units: 'Jednostki',
    /** The privacy line under the file's details. */
    note: 'Plik został odczytany w tej przeglądarce. Nie jest przesyłany ani zachowywany. Kafelki mapy pochodzą z <a href="/privacy/#map-tiles">OpenFreeMap</a>.',
  },
  actionBar: {
    cancel: 'Anuluj',
  },
  dialog: {
    cancel: 'Anuluj',
  },
  charts: {
    speed: 'Prędkość',
    elevation: 'Wysokość',
    /** The charts' accessible names. */
    speedLabel: 'Prędkość wzdłuż śladu. Poruszaj się po nim klawiszami strzałek.',
    elevationLabel: 'Wysokość wzdłuż śladu. Poruszaj się po nim klawiszami strzałek.',
  },
  coloring: {
    legend: 'Nakładka mapy',
    solid: 'Jednolita',
    speed: 'Prędkość',
    elevation: 'Wysokość',
    needsTimes: 'Wymaga czasów w pliku',
    needsElevation: 'Wymaga wysokości w pliku',
    bands: { fast: 'Szybko', cruise: 'Przelotowo', slow: 'Wolno', crawl: 'Bardzo wolno', stopped: 'Postój' },
    low: 'Nisko',
    high: 'Wysoko',
    scale: 'Skala prędkości',
    scales: {
      foot: 'Pieszo',
      cycling: 'Rower',
      driving: 'Samochód',
      'water-snow-air': 'Woda, śnieg i powietrze',
    },
  },
  trim: {
    keepFrom: 'Zachowaj od',
    /** The second slider's label, read after "Keep from …". */
    to: 'do',
    zones: 'Strefy prywatności',
    startZone: 'Ukryj okolice startu',
    endZone: 'Ukryj okolice końca',
    routesKept: 'Zaplanowane trasy w pliku zostają bez zmian.',
    alsoRemove: 'Usuń też',
    times: 'Czasy',
    timesHint:
      'Ukrywa, kiedy ślad przechodził przez dane miejsce. Bez czasów nie da się obliczyć prędkości ani czasu trwania.',
    sensor: 'Dane czujników i urządzenia',
    sensorHint: 'Tętno, kadencja i podobne dane.',
  },
  clean: {
    rules: 'Reguły',
    spikes: 'Usuń skoki GPS',
    activity: 'Aktywność',
    activities: {
      foot: 'Pieszo',
      cycling: 'Rower',
      driving: 'Samochód',
      'water-snow-air': 'Łódź, śnieg lub powietrze',
    },
    stops: 'Scal skupiska z postojów',
    radius: 'Promień',
    duplicates: 'Usuń powtórzone punkty',
    reduce: 'Zmniejsz do najwyżej',
    budget: 'Punkty',
    showRemoved: 'Pokaż usunięte punkty',
    showRemovedHint: 'Skoki to czerwone kropki, scalone postoje to złote pierścienie.',
    compare: 'Przed i po',
    before: 'Przed',
    after: 'Po',
    rows: { points: 'Punkty', distance: 'Dystans', maxSpeed: 'Maks. prędkość', climb: 'Podejście' },
  },
  split: {
    by: 'Podziel według',
    day: 'Dni',
    stops: 'Postoje',
    equal: 'Równe części',
    points: 'Wybrane punkty',
    zone: 'Strefa czasowa',
    gap: 'Przerwa co najmniej',
    parts: 'Części',
    cutAt: 'Przetnij w',
    addCut: 'Dodaj cięcie tutaj',
    cuts: 'Cięcia',
    /** `{max}` is the most cuts allowed. */
    cutsHint: 'Naciśnij ślad na mapie, aby przesunąć tam suwak. Maksymalnie {max} cięć.',
    copyWaypoints: 'Kopiuj punkty trasy do każdej części',
    copyWaypointsHint: 'Wyłączone: każdy punkt trasy trafia do najbliższej części.',
    routesKept: 'Zaplanowane trasy w pliku zostają w części 1.',
    partsLabel: 'Części',
  },
  merge: {
    files: 'Pliki',
    sort: 'Sortuj według czasu',
    add: 'Dodaj pliki',
    join: 'Sposób łączenia',
    name: 'Nazwa',
  },
  export: {
    format: 'Format',
    tcxNeedsTimes: 'TCX wymaga czasu w każdym punkcie.',
    carriesOver: 'Co zostanie przeniesione',
  },
};

export default copy;
