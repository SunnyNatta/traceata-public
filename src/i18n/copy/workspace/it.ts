// The markup words of the GPX workspace (src/components/gpx/) and of the drop card every file tool starts from
// (src/components/tools/FileDropZone.astro). Words the scripts also write (tab names, Undo, join modes) are in
// src/i18n/ui/workspace/ and src/i18n/ui/gpx/, so each sentence has one home.
import type { WorkspaceCopy } from './en';

const copy: WorkspaceCopy = {
  dropZone: {
    /** Between the drop card's title and its button: "Drop a GPX file here / or / Choose a GPX file". */
    or: 'oppure',
  },
  workspace: {
    /** The drop card's words when a page gives none (the GPX viewer). */
    dropTitle: 'Trascina qui un file GPX',
    dropButton: 'Scegli un file GPX',
    dropFine: 'Il file viene letto in questo browser. Non viene mai caricato e non resta nulla.',
    stageLabel: 'Area di lavoro GPX',
    zoomIn: 'Ingrandisci',
    zoomOut: 'Riduci',
    fullScreen: 'Schermo intero',
    mapLabel: 'Mappa del file GPX',
    mapLoading: 'Caricamento della mappa…',
    dismiss: 'Ignora',
    undo: 'Annulla',
    closeMessage: 'Chiudi il messaggio',
    dropToOpen: 'Rilascia per aprire',
  },
  panel: {
    label: 'Dettagli del file',
    more: 'Altro',
    openAnother: 'Apri un altro file',
    downloadGpx: 'Scarica GPX',
    closeFile: 'Chiudi il file',
    close: 'Chiudi',
    tabsLabel: 'Strumenti dell’area di lavoro',
    units: 'Unità',
    /** The privacy line under the file's details. */
    note: 'Il file è stato letto in questo browser. Non viene caricato né conservato. Le tessere della mappa vengono da <a href="/privacy/#map-tiles">OpenFreeMap</a>.',
  },
  actionBar: {
    cancel: 'Annulla',
  },
  dialog: {
    cancel: 'Annulla',
  },
  charts: {
    speed: 'Velocità',
    elevation: 'Quota',
    /** The charts' accessible names. */
    speedLabel: 'Velocità lungo la traccia. Usa i tasti freccia per spostarti lungo la traccia.',
    elevationLabel: 'Quota lungo la traccia. Usa i tasti freccia per spostarti lungo la traccia.',
  },
  coloring: {
    legend: 'Sovrapposizione sulla mappa',
    solid: 'Tinta unita',
    speed: 'Velocità',
    elevation: 'Quota',
    needsTimes: 'Servono gli orari nel file',
    needsElevation: 'Servono le quote nel file',
    bands: { fast: 'Veloce', cruise: 'Andatura', slow: 'Lento', crawl: 'A passo d’uomo', stopped: 'Fermo' },
    low: 'Bassa',
    high: 'Alta',
    scale: 'Scala di velocità',
    scales: {
      foot: 'A piedi',
      cycling: 'In bici',
      driving: 'In auto',
      'water-snow-air': 'Acqua, neve e aria',
    },
  },
  trim: {
    keepFrom: 'Tieni da',
    /** The second slider's label, read after "Keep from …". */
    to: 'a',
    zones: 'Zone privacy',
    startZone: 'Nascondi intorno alla partenza',
    endZone: 'Nascondi intorno all’arrivo',
    routesKept: 'I percorsi pianificati nel file restano come sono.',
    alsoRemove: 'Rimuovi anche',
    times: 'Orari',
    timesHint: 'Nasconde quando ti trovavi lì. Senza orari non si possono calcolare velocità e durata.',
    sensor: 'Dati di sensori e dispositivi',
    sensorHint: 'Frequenza cardiaca, cadenza e dati simili.',
  },
  clean: {
    rules: 'Regole',
    spikes: 'Elimina i picchi GPS',
    activity: 'Attività',
    activities: {
      foot: 'A piedi',
      cycling: 'In bici',
      driving: 'In auto',
      'water-snow-air': 'Barca, neve o volo',
    },
    stops: 'Unisci gli ammassi delle soste',
    radius: 'Raggio',
    duplicates: 'Elimina i punti doppi',
    reduce: 'Riduci a un massimo di',
    budget: 'Punti',
    showRemoved: 'Mostra i punti rimossi',
    showRemovedHint: 'I picchi sono punti rossi, le soste unite sono anelli dorati.',
    compare: 'Prima e dopo',
    before: 'Prima',
    after: 'Dopo',
    rows: { points: 'Punti', distance: 'Distanza', maxSpeed: 'Velocità massima', climb: 'Salita' },
  },
  split: {
    by: 'Dividi per',
    day: 'Giorno',
    stops: 'Soste',
    equal: 'Parti uguali',
    points: 'Punti scelti da me',
    zone: 'Fuso orario',
    gap: 'Interruzione di almeno',
    parts: 'Parti',
    cutAt: 'Taglia a',
    addCut: 'Aggiungi un taglio qui',
    cuts: 'Tagli',
    /** `{max}` is the most cuts allowed. */
    cutsHint: 'Premi sulla traccia nella mappa per spostare lì il cursore. Fino a {max} tagli.',
    copyWaypoints: 'Copia i punti di passaggio in ogni parte',
    copyWaypointsHint: 'Disattivato: ogni punto di passaggio va nella parte più vicina.',
    routesKept: 'I percorsi pianificati nel file restano nella parte 1.',
    partsLabel: 'Le parti',
  },
  merge: {
    files: 'File',
    sort: 'Ordina per tempo',
    add: 'Aggiungi file',
    join: 'Come collegarli',
    name: 'Nome',
  },
  export: {
    format: 'Formato',
    tcxNeedsTimes: 'TCX richiede un orario su ogni punto.',
    carriesOver: 'Cosa viene trasferito',
  },
};

export default copy;
