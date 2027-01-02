// Words of the "REVER alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { ReverAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Esiste un’alternativa a REVER senza account né abbonamento?',
    a: 'Traceata registra i giri in moto senza alcun account e non ha abbonamenti: puoi conservare gratis fino a 5 viaggi, e un unico pagamento sblocca viaggi illimitati. I tuoi giri restano sul tuo iPhone.',
  },
  {
    q: 'Posso spostare i miei giri da REVER a Traceata?',
    a: 'Sì, come file GPX. Le FAQ di REVER dicono che gli utenti Pro possono esportare i giri in GPX dal sito di REVER, anche tutti insieme. Importa quei file in Traceata dalla scheda Viaggi, oppure aprili da File o AirDrop.',
  },
  {
    q: 'Traceata pianifica percorsi tortuosi come REVER?',
    a: 'No. Traceata ti permette di disegnare un percorso con tappe sulla mappa e di seguirlo svolta per svolta, o di aprirlo in Apple Maps, ma non ha un motore di calcolo per strade con curve né consigli di strade selezionate. REVER offre entrambi.',
  },
  {
    q: 'Posso creare un video del mio giro?',
    a: 'Sì. Ogni giro può diventare un breve video in cui il percorso si disegna da solo e le tue foto compaiono dove le hai scattate. Viene creato sul tuo iPhone. Un video gratuito è verticale, dura 15 secondi ed è in 1080p; lo sblocco aggiunge altri formati, fino a 60 secondi e il 4K.',
  },
  {
    q: 'Registra un lungo tour di più giorni?',
    a: 'Sì. Un’Avventura di più giorni registra un tour di giorni o settimane come un unico viaggio, con circa il 5% di batteria al giorno quando non ti muovi. Per il giro di una sola giornata in pieno dettaglio, usa Moto turismo o Moto avventura.',
  },
  {
    q: 'Continua a registrare dietro la mia app di navigazione?',
    a: 'Sì. Premi Registra e metti via il telefono; Traceata continua a registrare in background, anche con un’altra app di navigazione sullo schermo, e mostra il giro sulla schermata di blocco e nella Dynamic Island.',
  },
  {
    q: 'Traceata è disponibile su Android?',
    a: 'No. Traceata è solo per iPhone.',
  },
];

const copy: ReverAlternativeCopy = {
  title: 'Alternativa a REVER senza account né abbonamento | Traceata',
  description:
    'Cerchi un’alternativa a REVER? Traceata registra i tuoi giri e li conserva sul tuo iPhone, con video ed esportazione GPX. Niente account né abbonamento.',
  og: {
    title: 'Un’alternativa privata a REVER: i tuoi giri, conservati sul tuo iPhone',
    description:
      'Registra i giri senza account e senza abbonamento. Trasformali in video con le tue foto ed esporta in GPX quando vuoi.',
  },
  kicker: 'Alternativa a REVER',
  h1: 'Un’alternativa privata a REVER per conservare i tuoi giri.',
  dek: 'Traceata registra i tuoi giri in moto e conserva ognuno come una pagina di diario: il percorso, le foto dove le hai scattate e i numeri. Non c’è nessun account a cui accedere e nessun abbonamento. I tuoi giri restano sul tuo iPhone.',
  checked: 'dicembre 2026',
  strengths: [
    'Una community di motociclisti, dove si condividono le avventure e si partecipa a sfide.',
    'Pianificazione pensata per i motociclisti: percorsi su strade con curve e un pianificatore fuoristrada.',
    'Consigli di strade selezionate (Butler Maps, con REVER Pro).',
    'Mappe offline, radar meteo e allerte, e LiveRIDE, che avvisa un contatto con un SMS quando parti e quando arrivi (REVER Pro).',
    'Un’app per Android.',
  ],
  rows: [
    {
      label: 'Account',
      other: 'Un account REVER; i giri si sincronizzano sui dispositivi collegati',
      traceata: 'Nessuno, mai',
    },
    {
      label: 'Dati collegati a te (dettagli sulla privacy dell’App Store)',
      other: 'Email, posizione precisa, contatti, foto e video, identificatori, dati di utilizzo',
      traceata: 'Nessuno: Traceata non ha server e non raccoglie nulla',
    },
    {
      label: 'Video dei giri con le tue foto',
      other: 'Non disponibili; condividi un link o un’immagine del giro',
      traceata: 'Creati sul tuo iPhone',
    },
    {
      label: 'Esportazione GPX',
      other: 'REVER Pro, dal sito di REVER',
      traceata: 'GPX, KML o FIT, dall’app, gratis',
    },
    {
      label: 'Prezzo',
      other: 'Gratis, con abbonamento REVER Pro',
      traceata: '5 viaggi gratis, o paghi una volta sola',
    },
  ],
  moveSteps: [
    '<b>Esporta da REVER.</b> Sul sito di REVER, esporta i tuoi giri in GPX. Le FAQ di REVER dicono che serve REVER Pro e che c’è un’esportazione in blocco per molti giri insieme.',
    '<b>Importa in Traceata.</b> Tocca Importa nella scheda Viaggi e scegli i file, oppure aprili da File, Mail o AirDrop. Ogni giro diventa un viaggio con percorso, distanza e tempo. <a href="/blog/import-gpx-fit-apple-health/">Di più sulle importazioni</a>.',
    '<b>Guarda le foto trovare il loro posto.</b> Se il GPX contiene gli orari, le foto della tua libreria scattate durante il giro si aggiungono sulla mappa.',
  ],
  faqs,
  sources: [
    {
      label: 'FAQ di REVER (rever.co/faqs)',
      url: 'https://www.rever.co/faqs',
    },
    {
      label: 'REVER sull’App Store, con la privacy dell’app',
      url: 'https://apps.apple.com/us/app/rever-discover-map-navigate/id975571447',
    },
  ],
  features: {
    riders: {
      alt: 'Registrazione di notte: una mappa 3D con un banner di svolta, l’orario di arrivo e i pulsanti Pausa e Aggiungi nota',
      heading: 'Fatto per guidare',
      paragraphs: [
        'Scegli Moto turismo o Moto avventura (ADV), premi Registra e metti via il telefono. Traceata continua dietro la tua app di navigazione, con il giro sulla schermata di blocco e nella Dynamic Island. Basta un’occhiata per un grande tachimetro, una bussola o la mappa dal vivo. Pianifichi una giornata in sella? Disegna il percorso con le tappe e seguilo svolta per svolta, oppure aprilo in Apple Maps.',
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
