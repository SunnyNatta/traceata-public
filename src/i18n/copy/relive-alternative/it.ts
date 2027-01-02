// Words of the "Relive alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { ReliveAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Esiste un’alternativa a Relive che funzioni senza account?',
    a: 'Traceata crea video dei viaggi con le tue foto e non richiede alcun account. Non ha server: i tuoi viaggi e le tue foto restano sul tuo iPhone, e il video viene creato lì.',
  },
  {
    q: 'Esiste un’alternativa a Relive senza abbonamento?',
    a: 'Traceata non ha abbonamenti. Puoi conservare gratis fino a 5 viaggi; un unico pagamento sblocca viaggi illimitati e video completi: tutti i formati, fino a 60 secondi, 4K o 60 fps, mappe satellitari e fino a 20 foto.',
  },
  {
    q: 'In cosa un video di Traceata è diverso da un video di Relive?',
    a: 'Entrambi mostrano il tuo percorso con le foto lungo il tragitto. I video di Relive sono in 3D e, con Relive Plus, possono avere musica e clip video. I video di Traceata non hanno musica: fissano foto e note nei luoghi in cui le hai scattate e scritte, e vengono creati sul tuo iPhone, senza nulla da caricare.',
  },
  {
    q: 'Quante foto può avere un video gratuito?',
    a: 'In Traceata, un video gratuito mostra fino a 3 foto e 3 note, e lo sblocco porta il limite a 20 foto. Il centro assistenza di Relive dice che la versione gratuita consente fino a 10 tra foto e clip, e Relive Plus fino a 100.',
  },
  {
    q: 'Posso spostare le mie attività da Relive a Traceata?',
    a: 'Sì, come file GPX. Il centro assistenza di Relive dice di andare su relive.com/settings/my-data e fare clic su Download GPX. Poi importa i file in Traceata. Se le tue attività arrivavano da Apple Health o da un Garmin, puoi anche importarle direttamente da lì.',
  },
  {
    q: 'Traceata importa in automatico da Garmin, Suunto o Polar come Relive?',
    a: 'No. Traceata importa gli allenamenti di Apple Health, in automatico se lo attivi, e apre file GPX, KML e FIT, come i file FIT creati dagli orologi e dai ciclocomputer Garmin. Non si collega agli account Garmin Connect, Suunto o Polar.',
  },
  {
    q: 'Traceata è disponibile su Android?',
    a: 'No. Traceata è solo per iPhone.',
  },
];

const copy: ReliveAlternativeCopy = {
  title: 'Alternativa a Relive: video privati, senza account | Traceata',
  description:
    'Cerchi un’alternativa a Relive? Traceata trasforma escursioni, giri e viaggi in video con le tue foto, creati sul tuo iPhone. Niente account né abbonamento.',
  og: {
    title: 'Un’alternativa privata a Relive: video dei viaggi creati sul tuo iPhone',
    description:
      'Il percorso si disegna da solo e le tue foto compaiono dove le hai scattate. Niente account, niente abbonamento, niente upload.',
  },
  kicker: 'Alternativa a Relive',
  h1: 'Un’alternativa privata a Relive: i tuoi viaggi in video, creati sul tuo iPhone.',
  dek: 'Traceata trasforma un’escursione, un giro o un road trip in un breve video: il percorso si disegna da solo sulla mappa e le tue foto compaiono dove le hai scattate. Non c’è nessun account né abbonamento, e il video viene creato sul tuo telefono, senza nulla da caricare.',
  checked: 'dicembre 2026',
  strengths: [
    'Video in 3D, con musica e clip video (Relive Plus).',
    'Più foto in un video gratuito: fino a 10 tra foto e clip, contro le 3 di Traceata.',
    'Importazioni automatiche da Garmin Connect, Suunto, Polar e altri servizi.',
    'Un’app per Android.',
  ],
  rows: [
    {
      label: 'Account',
      other: 'Un account Relive; l’esportazione GPX è su relive.com',
      traceata: 'Nessuno, mai',
    },
    {
      label: 'Dati collegati a te (dettagli sulla privacy dell’App Store)',
      other:
        'Salute e fitness, posizione precisa, nome ed email, contatti, foto e video, cronologia delle ricerche, identificatori, utilizzo e diagnostica',
      traceata: 'Nessuno: Traceata non ha server e non raccoglie nulla',
    },
    {
      label: 'Video gratuito',
      other: 'Fino a 10 tra foto e clip',
      traceata: 'Verticale, 15 secondi, 1080p, fino a 3 foto e 3 note',
    },
    {
      label: 'Video a pagamento',
      other: 'Relive Plus: fino a 100 tra foto e clip, musica, HD, modifiche quante vuoi',
      traceata: 'Tutti i formati, fino a 60 secondi, 4K o 60 fps, mappe satellitari, fino a 20 foto',
    },
    {
      label: 'Da dove arrivano le attività',
      other: 'Registrate nell’app, o importate da Apple Health, Garmin Connect, Suunto, Polar e altri',
      traceata: 'Registrate nell’app, o importate da Apple Health e da file GPX, KML o FIT',
    },
    {
      label: 'Prezzo',
      other: 'Relive Plus, un abbonamento mensile o annuale',
      traceata: '5 viaggi gratis, o paghi una volta sola',
    },
  ],
  moveSteps: [
    '<b>Scarica i tuoi GPX da Relive.</b> Il centro assistenza di Relive dice di andare su relive.com/settings/my-data e fare clic su Download GPX.',
    '<b>Oppure vai alla fonte.</b> Se un’attività arrivava da Apple Health, importala in Traceata direttamente da lì. Gli orologi e i ciclocomputer Garmin creano file FIT, che Traceata apre.',
    '<b>Importa in Traceata.</b> Tocca Importa nella scheda Viaggi e scegli i file, oppure aprili da File, Mail o AirDrop. Se un file contiene gli orari, le foto della tua libreria scattate durante l’attività si aggiungono sulla mappa. <a href="/blog/import-gpx-fit-apple-health/">Di più sulle importazioni</a>.',
  ],
  faqs,
  sources: [
    {
      label: 'Relive sull’App Store, con la privacy dell’app',
      url: 'https://apps.apple.com/app/id1201703657',
    },
    {
      label: 'Assistenza Relive: numero di foto e video nel tuo video Relive',
      url: 'https://support.relive.com/kb/guide/en/number-of-photos-and-or-videos-in-your-relive-video-HA9dqhYzNZ/Steps/3669589',
    },
    {
      label: 'Assistenza Relive: come esportare un’attività',
      url: 'https://support.relive.com/kb/guide/en/how-can-i-export-an-activity-from-relive-YvLbReNWjt/Steps/3692538',
    },
  ],
  features: {
    video: {
      alt: 'Foto selezionate per il video di un viaggio, scelte per te: binari, un treno arrugginito, sale in una mano, un cactus e delle bandiere',
      heading: 'Il video, senza upload',
      paragraphs: [
        'Apri un viaggio e crea un video. Traceata sceglie per te le foto tra quelle scattate durante il viaggio, in base a quando e dove le hai scattate, e puoi sostituirle. Guarda l’anteprima, poi crea il video sul tuo iPhone. Il tuo viaggio non viene caricato se non lo condividi. <a href="/trip-video/">Come funzionano i video dei viaggi →</a>',
      ],
    },
    journal: {
      alt: 'La pagina di un viaggio letta come un diario: un capitolo con due persone a braccia alzate su una distesa di sale e altre 14 foto',
      heading: 'E un diario da conservare',
      paragraphs: [
        'Il video è solo una parte. Ogni viaggio è anche una pagina da rileggere: il percorso su una mappa, le foto e le note dove sono nate, la giornata tappa per tappa e i grafici di velocità e altitudine. Tutto resta sul tuo telefono.',
      ],
      more: '<a href="/private-trip-journal/">Cosa significa privato in Traceata →</a>',
    },
  },
};

export default copy;
