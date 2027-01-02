import type { PluralForms } from '../../../lib/calc/words';
import type { VideoUi } from './en';

const forms = (set: PluralForms): PluralForms => set;

const ui: VideoUi = {
  panel: {
    title: 'Titolo',
    shape: 'Formato',
    length: 'Durata',
    quality: 'Qualità',
    map: 'Mappa',
    show: 'Mostra',
    makeVideo: 'Crea video',
    makingVideo: 'Creazione del video…',
    downloadMp4: 'Scarica MP4',
    share: 'Condividi',
    changeSettings: 'Cambia impostazioni e creane un altro',
    tooShort: 'Questa traccia è troppo corta da disegnare.',
  },
  shapes: { tall: 'Verticale 9:16', square: 'Quadrato', wide: 'Orizzontale 16:9' },
  lengthLabel: '{n} s',
  maps: { night: 'Night', paper: 'Paper' },
  switches: {
    title: { label: 'Titolo', hint: 'Il titolo e la data in alto' },
    stats: { hint: 'Salgono mentre il percorso si disegna' },
    elevation: { label: 'Profilo altimetrico', hint: 'Si riempie lungo il bordo inferiore' },
    photos: { label: 'Foto' },
  },
  notes: {
    noTimes: 'Questa traccia non ha orari, quindi il tempo viene omesso',
    noElevation: 'Questa traccia non ha dati di altitudine',
    addPhotos: 'Aggiungi foto nella scheda Foto',
    photosNeedTimes: 'Servono gli orari nella traccia per posizionare le foto',
  },
  stats: {
    all: 'Distanza, tempo e dislivello',
    time: 'Distanza e tempo',
    climb: 'Distanza e dislivello',
    distance: 'Distanza',
  },
  photosHint: forms({
    one: '{n} foto posizionata nella scheda Foto',
    many: '{n} di foto posizionate nella scheda Foto',
    other: '{n} foto posizionate nella scheda Foto',
  }),
  make: {
    underAMinute: 'Meno di un minuto per crearlo',
    minutes: forms({
      one: 'Circa {n} minuto per crearlo',
      many: 'Circa {n} di minuti per crearlo',
      other: 'Circa {n} minuti per crearlo',
    }),
  },
  summary: '{width} × {height}, {seconds} s. {make}, circa {size}.',
  preview: {
    heading: 'Anteprima',
    play: 'Riproduci anteprima',
    pause: 'Metti in pausa l’anteprima',
    position: 'Posizione dell’anteprima',
    updating: 'Aggiornamento della mappa…',
    credit: '© OpenMapTiles © OpenStreetMap contributors',
    note: 'L’anteprima usa il vero motore di rendering in piccolo. Mappa © OpenMapTiles © OpenStreetMap contributors, scritto anche nel video.',
    size: '{width} × {height} · {fps} fps',
    canvasLabel: 'Un’anteprima del video',
  },
  making: {
    heading: 'Creazione del tuo video',
    mapLoaded: 'Mappa caricata',
    drawing: 'Disegno dei fotogrammi',
    saving: 'Salvataggio dell’MP4',
    keepOpen:
      'Tieni aperta questa scheda. È più veloce quando la scheda è in primo piano; in background il browser la rallenta.',
    cancel: 'Annulla',
    noUpload: 'Non viene caricato nulla. Il video viene creato su questo dispositivo.',
    workingOut: 'Calcolo del tempo rimanente…',
    line: '{width} × {height}, {seconds} s, mappa {map}',
    secondsLeft: 'Circa {n} s rimanenti',
    minutesLeft: 'Circa {n} min rimanenti',
  },
  ready: {
    heading: 'Il tuo video è pronto',
    appTitle: 'Le tue foto, scelte per te.',
    appBody:
      ' L’app Traceata crea questo video su iPhone con mappe satellitari, note e fino a 20 foto, trovate in base a quando e dove le hai scattate.',
    appLink: { label: 'Scopri i video dei viaggi', href: '/trip-video/' },
    madeIn: 'Creato in {duration} su questo dispositivo.',
    file: 'MP4 · {width} × {height} · {seconds} s · {size}',
    videoLabel: 'Il tuo video finito',
    fileSuffix: 'video',
    stepLabel: 'Video creato',
  },
  frame: {
    distance: 'Distanza',
    time: 'Tempo',
    climb: 'Dislivello',
    madeWith: 'Creato con Traceata · traceata.com',
    total: '{value} {unit}',
    climbTotal: '{value} {unit} di dislivello',
    separator: ' · ',
    hours: 'h',
    minutes: 'min',
  },
  noEncoder: {
    title: 'Questo browser non può creare video',
    body: 'Può mostrare l’anteprima, ma non può salvare un MP4. Un Chrome, Edge, Safari o Firefox recente può farlo.',
  },
  no1080: { title: 'Questo browser non può creare un video a 1080p.', body: 'Scegli 720p.' },
  backToSettings: 'Torna alle impostazioni',
  tryAgain: 'Riprova',
  tryAt720: 'Riprova a 720p',
  failures: {
    mapTitle: 'La mappa non si è caricata',
    mapBody: 'Il video ha bisogno dello sfondo della mappa. Controlla la connessione, poi riprova.',
    finishTitle: 'Impossibile completare il video',
    memory1080: 'Il browser ha esaurito la memoria a 1080p. Prova 720p o un video più corto.',
    memory: 'Il browser ha esaurito la memoria. Prova un video più corto.',
    other: 'Qualcosa è andato storto durante la creazione del video. Riprova.',
  },
};

export default ui;
