// Words of the "Scenic alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { ScenicAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Esiste un’alternativa a Scenic senza account?',
    a: 'Traceata registra i tuoi giri in moto senza alcun account. Non ha server, quindi i tuoi giri, le tue foto e i tuoi percorsi restano sul tuo iPhone.',
  },
  {
    q: 'Posso importare ed esportare GPX senza abbonamento?',
    a: 'Sì. In Traceata, importare file GPX, KML e FIT ed esportare i tuoi giri in GPX, KML o FIT è gratis. Scenic indica l’importazione e l’esportazione GPX tra le funzioni di Scenic Premium.',
  },
  {
    q: 'Posso spostare i miei giri e percorsi da Scenic a Traceata?',
    a: 'Sì, come file GPX. Esportali da Scenic, cosa che richiede Scenic Premium, poi importa i giri in Traceata dalla scheda Viaggi. Un percorso pianificato può arrivare come piano, pronto da seguire.',
  },
  {
    q: 'Traceata trova strade piene di curve come Scenic?',
    a: 'No. Traceata calcola con Apple Maps il percorso tra le tappe che imposti e può seguirlo svolta per svolta mentre registri. Non ha percorsi curvy o panoramici né un archivio pubblico di percorsi. Scenic offre entrambi.',
  },
  {
    q: 'Posso creare un video del mio giro?',
    a: 'Sì. Ogni giro può diventare un breve video in cui il percorso si disegna da solo e le tue foto compaiono dove le hai scattate, creato sul tuo iPhone. Un video gratuito è verticale, dura 15 secondi ed è in 1080p; lo sblocco aggiunge altri formati, fino a 60 secondi e il 4K.',
  },
  {
    q: 'Continua a registrare dietro la mia app di navigazione?',
    a: 'Sì. Premi Registra e metti via il telefono. Traceata continua a registrare in background, anche con un’altra app sullo schermo, e mostra il giro sulla schermata di blocco e nella Dynamic Island.',
  },
  {
    q: 'Traceata è a pagamento?',
    a: 'Puoi conservare gratis fino a 5 giri e 5 percorsi pianificati, per sempre. Un unico pagamento sblocca giri, percorsi e video completi senza limiti. Nessun abbonamento.',
  },
];

const copy: ScenicAlternativeCopy = {
  title: 'Alternativa a Scenic: registro privato dei giri | Traceata',
  description:
    'Cerchi un’alternativa a Scenic? Traceata registra i tuoi giri in moto sul tuo iPhone, con importazione ed esportazione GPX gratis e video. Nessun account.',
  og: {
    title: 'Un’alternativa privata a Scenic: i tuoi giri, conservati sul tuo iPhone',
    description:
      'Registra i giri senza account. Importazione ed esportazione GPX gratis, e video dei giri con le tue foto, creati sul tuo iPhone.',
  },
  kicker: 'Alternativa a Scenic',
  h1: 'Un’alternativa privata a Scenic per registrare i tuoi giri.',
  dek: 'Traceata registra i tuoi giri in moto e conserva ognuno come una pagina da rileggere: il percorso, le foto dove le hai scattate e i numeri. Non c’è nessun account, l’importazione e l’esportazione GPX sono gratis, e tutto resta sul tuo iPhone.',
  checked: 'dicembre 2026',
  strengths: [
    'Generazione di percorsi curvy e panoramici, e giri ad anello casuali (Scenic Premium).',
    'Un archivio di percorsi pubblici condivisi da altri motociclisti.',
    'Mappe offline, avvisi degli autovelox, chiusure stradali e incidenti (Scenic Premium).',
    'Apple CarPlay e un’app per Android.',
  ],
  rows: [
    {
      label: 'Account',
      other: 'Un account Scenic, creato nell’app; i tuoi dati sono conservati nel database di Scenic',
      traceata: 'Nessuno, mai',
    },
    {
      label: 'Dati collegati a te (dettagli sulla privacy dell’App Store)',
      other: 'Posizione precisa, email, i tuoi contenuti, ID utente e dati di utilizzo',
      traceata: 'Nessuno: Traceata non ha server e non raccoglie nulla',
    },
    {
      label: 'Dati usati per tracciarti (dettagli sulla privacy dell’App Store)',
      other: 'Identificatori',
      traceata: 'Nessuno',
    },
    {
      label: 'Importazione ed esportazione GPX',
      other: 'Scenic Premium',
      traceata: 'Gratis: GPX, KML e FIT',
    },
    {
      label: 'Seguire un percorso pianificato',
      other: 'Seguire la linea è gratis; svolta per svolta con Scenic Premium',
      traceata: 'Svolta per svolta; 5 percorsi pianificati gratis',
    },
    {
      label: 'Le tue foto',
      other: 'Aggiungi foto durante i giri',
      traceata: 'Le foto della tua libreria finiscono da sole sul percorso e possono diventare un video del giro',
    },
    {
      label: 'Prezzo',
      other: 'Gratis, con un abbonamento Scenic Premium',
      traceata: '5 giri gratis, o paghi una volta sola',
    },
  ],
  moveSteps: [
    '<b>Esporta da Scenic.</b> Esporta in GPX i giri registrati e i percorsi pianificati. La pagina Premium di Scenic indica l’esportazione come funzione di Scenic Premium.',
    '<b>Importa i tuoi giri.</b> In Traceata, tocca Importa nella scheda Viaggi e scegli i file, oppure aprili da File, Mail o AirDrop. Ogni giro diventa un viaggio, e le foto scattate durante il giro si aggiungono sulla mappa. <a href="/blog/import-gpx-fit-apple-health/">Di più sulle importazioni</a>.',
    '<b>Porta anche i tuoi percorsi.</b> Nella scheda Piani, scegli Importa un percorso. Sarà pronto da seguire svolta per svolta nel tuo prossimo giro.',
  ],
  faqs,
  sources: [
    {
      label: 'Scenic Premium: funzioni gratuite e premium',
      url: 'https://scenic.app/premium/',
    },
    {
      label: 'Scenic Motorcycle Navigation sull’App Store, con la privacy dell’app',
      url: 'https://apps.apple.com/app/id1089668246',
    },
    {
      label: 'Informativa sulla privacy di Scenic',
      url: 'https://scenic.app/privacy-policy',
    },
    {
      label: 'Accesso alla web app di Scenic (“Create one in the Scenic mobile app”)',
      url: 'https://scenicapp.space',
    },
  ],
  features: {
    riders: {
      alt: 'Registrazione di notte: una mappa 3D con un banner di svolta, l’orario di arrivo e i pulsanti Pausa e Aggiungi nota',
      heading: 'Fatto per guidare',
      paragraphs: [
        'Scegli Moto turismo o Moto avventura (ADV), premi Registra e metti via il telefono. Traceata continua dietro la tua app di navigazione, con il giro sulla schermata di blocco e nella Dynamic Island. Pianifica una giornata in sella impostando le tappe: Traceata calcola il percorso stradale con Apple Maps e, una volta calcolato, la navigazione funziona anche offline.',
      ],
      more: 'In tour per una settimana? <a href="/blog/multi-day-adventure/">Registra tutto il viaggio come un’unica avventura →</a>',
    },
    rideVideo: {
      alt: 'Foto selezionate per il video di un viaggio, scelte per te, con il suggerimento Tocca per rimuovere, tieni premuto per vedere',
      heading: 'Il tuo giro in un video, con le tue foto',
      paragraphs: [
        'A casa, trasforma il giro in un breve filmato: il percorso si disegna da solo sulla mappa e le foto scattate lungo la strada compaiono dove hai fatto sosta. Traceata sceglie le foto e crea il video sul tuo iPhone, senza upload. <a href="/trip-video/">Come funzionano i video dei viaggi →</a>',
      ],
    },
  },
};

export default copy;
