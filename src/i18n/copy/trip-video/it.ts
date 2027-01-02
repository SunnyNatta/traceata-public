import type { Faq } from '../../../site';
import type { TripVideoCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Come trasformo il mio viaggio in un video con le mie foto?',
    a: 'Registra il viaggio in Traceata, oppure importalo, poi aprilo e crea un video del viaggio. Traceata sceglie per te le foto di quel viaggio. Scegli lo stile, il formato e la durata, e il video viene creato sul tuo iPhone.',
  },
  {
    q: 'Mi serve un account, o devo caricare il mio viaggio?',
    a: 'No. Traceata non ha account né server. Il tuo percorso e le tue foto vengono letti sul tuo iPhone e il video viene creato lì, senza upload e senza code. Il tuo viaggio non viene caricato se non lo condividi. Le immagini della mappa arrivano da Apple Maps.',
  },
  {
    q: 'Come fa a sapere dove vanno le mie foto?',
    a: 'Traceata guarda quando e dove è stata scattata ogni foto della tua libreria e la colloca sul percorso. Niente tag e niente trascinamenti. Sceglie le foto per il video, e puoi decidere tu quali mostrare. Le tue foto restano nella tua libreria di Foto; Traceata non le copia né le carica mai.',
  },
  {
    q: 'Posso fare un video di un viaggio di anni fa?',
    a: 'Sì. Importa la vecchia traccia come file GPX, KML o FIT. Se il file ha gli orari, le foto della tua libreria si uniscono al viaggio in base all’ora, e il viaggio può diventare un video come qualsiasi altro.',
  },
  {
    q: 'Posso trasformare un allenamento di Apple Health o Apple Watch in un video del viaggio?',
    a: 'Sì. Traceata salva come viaggi gli allenamenti di Apple Health che hanno un percorso GPS, come un’escursione, un giro in bici o una pagaiata, e qualsiasi viaggio può diventare un video. L’importazione da Apple Health è gratuita.',
  },
  {
    q: 'Che formati e durate può avere il video?',
    a: 'Gratis: verticale per le storie, 15 secondi, 1080p, con fino a 3 foto e 3 note. Con lo sblocco unico: verticale, quadrato o panoramico, 15, 30 o 60 secondi, fino a 4K o 60 fps, mappe satellitari e fino a 20 foto.',
  },
  {
    q: 'Posso fare un video di un viaggio di più giorni?',
    a: 'Sì. Un’Avventura di più giorni registra un viaggio di giorni o settimane come un unico viaggio, con sulla mappa le foto che hai scattato lungo la strada, così l’intero viaggio può diventare un solo video.',
  },
  {
    q: 'Quanto costa?',
    a: 'Traceata si scarica gratis e puoi conservare fino a 5 viaggi gratis, per sempre. Viaggi illimitati, video dei viaggi e serie di foto completi arrivano con un unico pagamento; App Store mostra il prezzo nella tua valuta. Nessun abbonamento.',
  },
];

const copy: TripVideoCopy = {
  title: 'Video del viaggio con le foto sulla mappa, su iPhone | Traceata',
  description:
    'Trasforma un’escursione, un giro o un viaggio in auto in un video: il percorso si disegna e le foto compaiono dove le hai scattate. Su iPhone. Niente account.',
  faqs,
  video: {
    name: 'Il Salar de Uyuni in Land Cruiser: un video di viaggio di Traceata',
    description:
      'Una giornata di 160 km attraverso il Salar de Uyuni, in Bolivia, riprodotta come video: il percorso si disegna da solo su una mappa satellitare e le foto del viaggio compaiono dove sono state scattate. Creato su iPhone con Traceata.',
  },
  og: {
    title: 'Il tuo viaggio in video, con le foto dove le hai scattate',
    description:
      'Il percorso si disegna da solo sulla mappa e le tue foto compaiono lungo la strada. Creato sul tuo iPhone, senza account e senza upload.',
  },
  kicker: 'Video dei viaggi',
  heading: 'Il tuo viaggio in video, con le foto dove le hai scattate.',
  dek: 'Scegli un viaggio e Traceata lo trasforma in un breve filmato. Il percorso si disegna da solo sulla mappa, e le tue foto e note compaiono nei punti in cui sono nate. Tutto viene creato sul tuo iPhone, senza nulla da caricare.',
  fine: 'Conserva fino a 5 viaggi gratis.',
  example: {
    heading: 'Un esempio: una giornata sul Salar de Uyuni',
    body: '160 km attraverso il deserto di sale in Land Cruiser, dal cimitero dei treni al tramonto, trasformati in un video con Traceata. Guarda le foto comparire dove sono state scattate mentre il percorso si disegna da solo.',
  },
  how: {
    heading: 'Come trasformare un viaggio in un video',
    steps: [
      {
        title: 'Registra il viaggio, oppure importalo.',
        body: 'Premi Registra e metti via il telefono, oppure importa una vecchia traccia da un file GPX, KML o FIT o da un allenamento di Apple Health.',
      },
      {
        title: 'Scatta foto come fai sempre.',
        body: 'Va bene qualsiasi app fotocamera. Traceata le trova dopo, in base a quando e dove le hai scattate.',
      },
      {
        title: 'Apri il viaggio e crea un video.',
        body: 'Traceata sceglie le foto per te. Un video gratuito è verticale e dura 15 secondi; lo sblocco aggiunge i formati quadrato e panoramico, le durate di 30 e 60 secondi e le mappe satellitari.',
      },
      {
        title: 'Guarda l’anteprima, poi crealo sul telefono.',
        body: 'Senza upload e senza code, in 1080p, o fino a 4K con lo sblocco. Poi condividilo, o tienilo per te.',
      },
    ],
    note: 'Hai un file GPX e nessun iPhone a portata di mano? <a href="/gpx-to-video/">Crea un semplice video del viaggio nel tuo browser</a>.',
  },
  shape: {
    heading: 'Le foto le sceglie Traceata per te',
    body: 'Nessuna timeline da modificare e nessuna clip da tagliare. Traceata sceglie le foto del viaggio e fissa ognuna nel punto in cui l’hai scattata, così il video segue la giornata come è andata: la partenza, il panorama in cima, il bar sulla via del ritorno. Ogni foto e nota mette in pausa l’animazione per un momento, perché si veda bene. Cambia le foto se vuoi, scegli lo stile e la durata, e al resto pensa lui.',
    more: 'Guarda un viaggio vero, dieci anni dopo →',
    alt: 'Foto selezionate, scelte per te: binari che attraversano il deserto, un treno arrugginito, sale in una mano, un cactus e una fila di bandiere, con il suggerimento «Tap to remove, touch and hold to view»',
  },
  any: {
    heading: 'Per un’escursione, un giro, un viaggio in auto o un intero viaggio',
    body: 'Tutto quello che registri o importi può diventare un video: un’escursione al mattino, un giro in moto, una pagaiata, una giornata in barca a vela o un viaggio in auto attraverso un paese. Un’<a href="/blog/multi-day-adventure/">Avventura di più giorni</a> tiene insieme un viaggio di giorni o settimane, così l’intero viaggio diventa un solo filmato. Funzionano anche le vecchie tracce: importale da <a href="/blog/import-gpx-fit-apple-health/">GPX, FIT o Apple Health</a> e le foto di quel giorno trovano il loro posto.',
    alt: 'Impostazioni del video: formato 9:16, 1:1 o 16:9, durata 15, 30 o 60 secondi, qualità 1080p30, 1080p60 o 4K30, e una riga che dice «5 pauses, 6.0 s of your 30 s video», sopra i pulsanti «Preview» e «Render»',
  },
  private: {
    heading: 'Creato sul tuo iPhone, non sul server di qualcun altro',
    intro:
      'Molti strumenti per i video dei percorsi funzionano online: ti iscrivi, carichi la traccia e le foto e aspetti che il video torni indietro. Traceata fa il contrario.',
    table: {
      online: 'Creatori di video online',
      traceata: 'Traceata',
      rows: [
        { label: 'Account', online: 'Di solito necessario', traceata: 'Nessuno, mai' },
        {
          label: 'La tua traccia e le tue foto',
          online: 'Caricate per creare il video',
          traceata: 'Restano sul tuo iPhone',
        },
        {
          label: 'Creazione del video',
          online: 'Sui loro server, a volte in coda',
          traceata: 'Sul tuo telefono, subito',
        },
        {
          label: 'Prezzo',
          online: 'Spesso un abbonamento',
          traceata: '5 viaggi gratis, o paghi una volta per averli illimitati',
        },
      ],
    },
    servers:
      'Traceata non ha alcun server, quindi i tuoi viaggi non hanno dove andare. <a href="/private-trip-journal/">Perché la privacy conta per un diario di viaggio →</a>',
    compare:
      'Arrivi da un’altra app? Guarda come si confronta Traceata con <a href="/relive-alternative/">Relive</a>, <a href="/strava-alternative/">Strava</a>, <a href="/rever-alternative/">REVER</a> e <a href="/scenic-alternative/">Scenic</a>.',
  },
  faqHeading: 'Domande',
  more: {
    heading: 'Altro da Traceata',
    links: [
      {
        href: '/private-trip-journal/',
        title: 'Un diario di viaggio privato',
        text: 'Ogni viaggio conservato come una pagina, solo sul tuo telefono.',
      },
      {
        href: '/blog/multi-day-adventure/',
        title: 'Avventure di più giorni',
        text: 'Un solo viaggio per una settimana fuori, con poca batteria.',
      },
      {
        href: '/blog/import-gpx-fit-apple-health/',
        title: 'Porta i vecchi viaggi',
        text: 'GPX, KML, FIT e Apple Health.',
      },
    ],
  },
  cta: 'Gratis su App Store. Conserva fino a 5 viaggi gratis, per sempre.',
};

export default copy;
