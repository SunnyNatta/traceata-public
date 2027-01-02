import type { PluralForms } from '../../../lib/calc/words';
import type { VideoUi } from './en';

const forms = (set: PluralForms): PluralForms => set;

const ui: VideoUi = {
  panel: {
    title: 'Titel',
    shape: 'Format',
    length: 'Länge',
    quality: 'Qualität',
    map: 'Karte',
    show: 'Anzeigen',
    makeVideo: 'Video erstellen',
    makingVideo: 'Video wird erstellt…',
    downloadMp4: 'MP4 herunterladen',
    share: 'Teilen',
    changeSettings: 'Einstellungen ändern und noch eins erstellen',
    tooShort: 'Diese Spur ist zu kurz zum Zeichnen.',
  },
  shapes: { tall: 'Hochformat 9:16', square: 'Quadrat', wide: 'Querformat 16:9' },
  lengthLabel: '{n} s',
  maps: { night: 'Night', paper: 'Paper' },
  switches: {
    title: { label: 'Titel', hint: 'Titel und Datum oben' },
    stats: { hint: 'Zählen hoch, während sich die Route zeichnet' },
    elevation: { label: 'Höhenprofil', hint: 'Füllt sich am unteren Rand' },
    photos: { label: 'Fotos' },
  },
  notes: {
    noTimes: 'Diese Spur hat keine Zeiten, daher fehlt die Zeit',
    noElevation: 'Diese Spur hat keine Höhendaten',
    addPhotos: 'Füge Fotos im Tab Fotos hinzu',
    photosNeedTimes: 'Braucht Zeiten in der Spur, um Fotos zu platzieren',
  },
  stats: {
    all: 'Distanz, Zeit und Anstieg',
    time: 'Distanz und Zeit',
    climb: 'Distanz und Anstieg',
    distance: 'Distanz',
  },
  photosHint: forms({ one: '{n} Foto im Tab Fotos platziert', other: '{n} Fotos im Tab Fotos platziert' }),
  make: {
    underAMinute: 'Dauert weniger als eine Minute',
    minutes: forms({ one: 'Dauert etwa {n} Minute', other: 'Dauert etwa {n} Minuten' }),
  },
  summary: '{width} × {height}, {seconds} s. {make}, etwa {size}.',
  preview: {
    heading: 'Vorschau',
    play: 'Vorschau abspielen',
    pause: 'Vorschau pausieren',
    position: 'Position der Vorschau',
    updating: 'Karte wird aktualisiert…',
    credit: '© OpenMapTiles © OpenStreetMap contributors',
    note: 'Die Vorschau nutzt den echten Renderer in kleiner Größe. Karte © OpenMapTiles © OpenStreetMap contributors, auch im Video vermerkt.',
    size: '{width} × {height} · {fps} fps',
    canvasLabel: 'Eine Vorschau des Videos',
  },
  making: {
    heading: 'Dein Video wird erstellt',
    mapLoaded: 'Karte geladen',
    drawing: 'Bilder werden gezeichnet',
    saving: 'MP4 wird gespeichert',
    keepOpen:
      'Lass diesen Tab geöffnet. Am schnellsten geht es, solange der Tab im Vordergrund ist; im Hintergrund bremst der Browser.',
    cancel: 'Abbrechen',
    noUpload: 'Nichts wird hochgeladen. Das Video entsteht auf diesem Gerät.',
    workingOut: 'Restzeit wird berechnet…',
    line: '{width} × {height}, {seconds} s, Karte {map}',
    secondsLeft: 'Noch etwa {n} s',
    minutesLeft: 'Noch etwa {n} min',
  },
  ready: {
    heading: 'Dein Video ist fertig',
    appTitle: 'Deine Fotos, für dich ausgewählt.',
    appBody:
      ' Die Traceata-App erstellt dieses Video auf dem iPhone mit Satellitenkarten, Notizen und bis zu 20 Fotos, gefunden danach, wann und wo du sie aufgenommen hast.',
    appLink: { label: 'Tourvideos ansehen', href: '/trip-video/' },
    madeIn: 'In {duration} auf diesem Gerät erstellt.',
    file: 'MP4 · {width} × {height} · {seconds} s · {size}',
    videoLabel: 'Dein fertiges Video',
    fileSuffix: 'video',
    stepLabel: 'Video erstellt',
  },
  frame: {
    distance: 'Distanz',
    time: 'Zeit',
    climb: 'Anstieg',
    madeWith: 'Erstellt mit Traceata · traceata.com',
    total: '{value} {unit}',
    climbTotal: '{value} {unit} Anstieg',
    separator: ' · ',
    hours: 'h',
    minutes: 'min',
  },
  noEncoder: {
    title: 'Dieser Browser kann keine Videos erstellen',
    body: 'Er kann die Vorschau zeigen, aber kein MP4 speichern. Ein aktuelles Chrome, Edge, Safari oder Firefox kann es.',
  },
  no1080: { title: 'Dieser Browser kann kein 1080p-Video erstellen.', body: 'Wähle 720p.' },
  backToSettings: 'Zurück zu den Einstellungen',
  tryAgain: 'Erneut versuchen',
  tryAt720: 'Erneut mit 720p versuchen',
  failures: {
    mapTitle: 'Die Karte wurde nicht geladen',
    mapBody: 'Das Video braucht den Kartenhintergrund. Prüfe deine Verbindung und versuche es dann erneut.',
    finishTitle: 'Das Video konnte nicht fertiggestellt werden',
    memory1080: 'Dem Browser ist bei 1080p der Speicher ausgegangen. Versuche 720p oder ein kürzeres Video.',
    memory: 'Dem Browser ist der Speicher ausgegangen. Versuche ein kürzeres Video.',
    other: 'Beim Erstellen des Videos ist etwas schiefgelaufen. Versuche es erneut.',
  },
};

export default ui;
