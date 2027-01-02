import type { GpxToVideoCopy } from './en';

const copy: GpxToVideoCopy = {
  title: 'Da GPX a video: anima il tuo percorso, gratis | Traceata',
  description:
    'Trasforma un file GPX in un video del viaggio: il percorso si disegna sulla mappa mentre distanza, tempo e dislivello salgono. Gratis, nel browser.',
  faqs: [
    {
      q: 'Il mio file GPX viene caricato per creare il video?',
      a: 'No. Il tuo browser legge il file e disegna ogni fotogramma sul tuo dispositivo. Viene scaricato solo lo sfondo della mappa, da OpenFreeMap.',
    },
    {
      q: 'Cosa ottengo?',
      a: 'Un file MP4 in 720p o 1080p, verticale, quadrato o orizzontale, lungo 15, 30 o 60 secondi, pronto per Instagram, TikTok, YouTube o un messaggio.',
    },
    {
      q: 'Funziona su iPhone e Android?',
      a: 'Sì, in una versione recente di Safari, Chrome, Edge o Firefox. Su un telefono creare il video richiede un po’ più di tempo che su un computer.',
    },
    {
      q: 'Il mio file non ha orari. Può diventare comunque un video?',
      a: 'Sì. In quel caso il percorso si disegna a ritmo costante lungo tutta la sua lunghezza, e il tempo non compare tra i dati.',
    },
    {
      q: 'Perché c’è un credito della mappa nell’angolo?',
      a: 'La mappa è creata con i dati di OpenStreetMap, la cui licenza chiede di citare la fonte ovunque la mappa venga mostrata, anche in un video.',
    },
  ],
  og: {
    title: 'Da GPX a video: anima il tuo percorso nel browser',
    description:
      'Trascina un file GPX e ottieni un MP4 in cui il percorso si disegna sulla mappa mentre distanza, tempo e dislivello salgono. Non viene caricato nulla.',
  },
  tool: {
    name: 'Da GPX a video di Traceata',
    requirements: 'Richiede un browser con WebGL e codifica video WebCodecs',
  },
  steps: [
    {
      title: 'Apri la traccia.',
      body: 'Trascina un file GPX, oppure un KML, TCX o GeoJSON. Aggiungi le foto nella scheda Foto se vuoi che compaiano nel video.',
    },
    {
      title: 'Scegli formato e durata.',
      body: 'Verticale per le storie, quadrato per il feed, orizzontale per uno schermo. 15, 30 o 60 secondi, in 720p o 1080p.',
    },
    {
      title: 'Crealo e salva l’MP4.',
      body: 'Il tuo browser disegna ogni fotogramma e salva un MP4 che puoi pubblicare ovunque. Non viene caricato nulla.',
    },
  ],
  privacy: [
    'La traccia e le foto vengono lette nel tuo browser. Il video viene creato sul tuo dispositivo, e nulla viene caricato, salvato o inviato altrove.',
    'Per disegnare la mappa, il tuo browser carica le tessere da <a href="https://openfreemap.org/">OpenFreeMap</a>. Il server delle tessere vede quale zona stai guardando, mai i tuoi file.',
  ],
  app: {
    heading: 'Vuoi mappe satellitari e foto scelte per te?',
    body: 'L’app Traceata su iPhone registra il viaggio, trova le tue foto per orario e luogo e crea il video con mappe satellitari, note e fino al 4K. Puoi tenere fino a 5 viaggi gratis. <a href="/trip-video/">Scopri i video del viaggio nell’app</a>.',
  },
  kicker: 'Strumento gratuito',
  heading: 'Trasforma un file GPX in un video del viaggio',
  dek: 'Il percorso si disegna sulla mappa mentre distanza, tempo e dislivello salgono. Le tue foto possono comparire dove le hai scattate. Tutto viene creato nel tuo browser, e non viene caricato nulla.',
  toolLabel: 'Da GPX a video',
  howToHeading: 'Come trasformare un file GPX in un video',
  dropTitle: 'Trascina qui un file GPX per creare un video',
  dropButton: 'Scegli un file GPX',
};

export default copy;
