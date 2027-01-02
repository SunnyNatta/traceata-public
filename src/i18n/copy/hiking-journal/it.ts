import type { Faq } from '../../../site';
import type { HikingJournalCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Qual è una buona app per un diario delle escursioni su iPhone?',
    a: 'Traceata registra le tue escursioni e conserva ognuna come una pagina di diario: il percorso su una mappa, le foto scattate dove le hai scattate, le tue note e il profilo altimetrico. Non serve un account e tutto resta sul tuo iPhone.',
  },
  {
    q: 'Posso vedere l’escursione con le mie foto sulla mappa?',
    a: 'Sì. Durante l’escursione scatta foto con qualsiasi app fotocamera. Quando la apri in Traceata, le foto della tua libreria scattate durante l’escursione sono sul percorso, dove le hai scattate. Restano nella tua libreria Foto e non vengono mai caricate.',
  },
  {
    q: 'Mostra l’altitudine?',
    a: 'Sì. Ogni escursione ha un profilo altimetrico da scorrere, con il punto più alto, quello più basso e il dislivello in salita.',
  },
  {
    q: 'Registro le escursioni con l’Apple Watch. Posso usarle?',
    a: 'Sì. Importa gli allenamenti dell’Apple Watch da Apple Health, a mano o in automatico per i tipi che scegli. Ognuno diventa un’escursione in Traceata, con le tue foto sul percorso. L’importazione da Apple Health è gratuita.',
  },
  {
    q: 'Posso pianificare un’escursione e seguirla?',
    a: 'Sì. Imposta i punti da cui vuoi passare e Traceata calcola un percorso a piedi con Apple Maps, oppure importa un sentiero da un file GPX, KML o FIT. Seguilo mentre registri; una volta calcolato il percorso, la navigazione funziona anche offline.',
  },
  {
    q: 'Quanto durerà la mia escursione?',
    a: 'Stai pianificando un’escursione in giornata? Prova il calcolatore dei tempi di escursione, che stima il tempo di cammino dalla distanza e dal dislivello, oppure da un GPX del percorso.',
    link: { href: '/hiking-time-calculator/', label: 'Apri il calcolatore dei tempi di escursione' },
  },
  {
    q: 'E un’escursione di più giorni?',
    a: 'Scegli Trekking con zaino per registrarla in pieno dettaglio. Per un trekking lungo, di una settimana o più, in cui la batteria conta più di ogni tornante, un’Avventura di più giorni registra l’intero viaggio come uno solo, con circa il 5% di batteria al giorno quando resti fermo.',
  },
  {
    q: 'È gratis?',
    a: 'Puoi conservare gratis fino a 5 escursioni, per sempre. Un unico pagamento sblocca escursioni e video completi senza limiti. Nessun abbonamento.',
  },
];

const copy: HikingJournalCopy = {
  title: 'Diario delle escursioni per iPhone, con le tue foto | Traceata',
  description:
    'Registra le tue escursioni su iPhone e conserva ognuna come una pagina di diario: percorso, altitudine e foto dove le hai scattate. Niente account né upload.',
  og: {
    title: 'Un diario privato delle escursioni per iPhone',
    description:
      'Le tue escursioni con percorso, altitudine e le foto scattate lungo la strada, conservate sul tuo iPhone.',
  },
  heroAlt:
    'La pagina di un viaggio in Traceata per un’escursione di 6 km intorno a Machu Picchu, con tre foto fissate sul sentiero sotto lo Huayna Picchu',
  kicker: 'Escursionismo',
  h1: 'Un diario delle escursioni che tiene le tue foto sul sentiero.',
  dek: 'Registra un’escursione, o importala dal tuo Apple Watch. Traceata la conserva come una pagina da rileggere: il sentiero su una mappa, le foto scattate dove le hai scattate, l’altitudine e le tue note. Niente account e niente upload.',
  activityShotAlt:
    'Il selettore di attività di Traceata su A piedi e a terra: Trekking con zaino, Arrampicata, Escursionismo, Nordic walking, Corsa su strada e Arrampicata facile su roccia',
  activitiesIntro:
    'Traceata ha attività per muoversi a piedi. Scegline una in Registra: stabilisce quanto da vicino viene seguito il tuo percorso.',
  activities: [
    { name: 'Escursionismo', detail: 'escursioni su sentiero in boschi, montagne e zone selvagge.' },
    { name: 'Trekking con zaino', detail: 'trekking di più giorni nella natura, con l’attrezzatura in spalla.' },
    { name: 'Trail running', detail: 'corsa fuoristrada su terreno naturale.' },
    { name: 'Camminata ed esplorazione urbana', detail: 'giri in città, passeggiate nei parchi e visite turistiche.' },
  ],
  stepsHeading: 'Com’è un’escursione',
  steps: [
    '<b>Pianificala, se vuoi.</b> Imposta nella scheda Piani i punti da cui vuoi passare e Traceata calcola un percorso a piedi, oppure importa un sentiero da un file GPX.',
    '<b>Tocca Registra all’inizio del sentiero.</b> Imposta la posizione su Sempre e metti via il telefono. Traceata continua a registrare a schermo spento.',
    '<b>Scatta foto strada facendo.</b> Usa qualsiasi app fotocamera. Tocca Aggiungi nota per fissare un pensiero a un belvedere o a un bivio.',
    '<b>Dai un’occhiata quando vuoi.</b> La bussola, il tempo in viaggio o la mappa dal vivo.',
    '<b>Tocca Termina alla fine.</b> L’escursione è salvata con percorso, distanza, tempo e altitudine, e con le tue foto dove le hai scattate.',
  ],
  faqs,
  related: [
    {
      href: '/blog/import-gpx-fit-apple-health/',
      title: 'Escursioni con l’Apple Watch',
      text: 'I tuoi percorsi di Apple Health, con le tue foto.',
    },
    { href: '/strava-alternative/', title: 'Se arrivi da Strava', text: 'Un diario al posto di un feed.' },
    {
      href: '/alltrails-alternative/',
      title: 'Se arrivi da AllTrails',
      text: 'Porta con te le escursioni registrate.',
    },
    { href: '/trip-video/', title: 'Video dei viaggi', text: 'La tua escursione e le tue foto in un breve filmato.' },
  ],
  page: {
    alt: 'L’escursione a Machu Picchu letta come un diario: un capitolo alle 12:54 PM con le terrazze inca che scendono verso la valle e una foto scattata tra le rovine',
    heading: 'Una pagina per ogni escursione',
    body: 'Traceata raggruppa le tue foto in capitoli lungo il cammino, così un’escursione si legge come un diario: la partenza, la salita, la vista dalla cima. Le tue note restano dove le hai scritte. Anni dopo è ancora lì, sul tuo telefono.',
    more: { href: '/private-trip-journal/', label: 'Cosa significa privato in Traceata →' },
  },
  elevation: {
    alt: 'Il profilo altimetrico dell’escursione, da 2.384 m fino a circa 2.000 m in 6 km, sopra la prima delle sue tre foto, un lama davanti alle rovine',
    heading: 'Ogni salita, sul profilo',
    body: [
      'Scorri lungo il profilo altimetrico per vedere a che quota eri in ogni punto e quanto andavi veloce. L’escursione mostra il punto più alto, quello più basso e il dislivello totale in salita. Ragioni in termini di passo? <a href="/pace-speed-converter/">Converti il tuo passo in km/h</a>.',
      'Trasforma un’escursione in un <a href="/trip-video/">video in cui le foto compaiono lungo il sentiero</a>, oppure esportala in GPX, KML o FIT.',
    ],
  },
};

export default copy;
