import type { Faq } from '../../../site';
import type { RoadTripTrackerCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Qual è una buona app per registrare un road trip su iPhone?',
    a: 'Traceata registra il tuo road trip e lo conserva come una pagina di diario: il percorso su una mappa, le foto scattate dove le hai scattate, le tue note e quanta strada hai fatto. Non serve un account e tutto resta sul tuo iPhone.',
  },
  {
    q: 'Come registro un road trip di più giorni?',
    a: 'Scegli Avventura di più giorni e tocca Registra la prima mattina. Registra l’intero viaggio come uno solo, di città in città, con circa il 5% di batteria al giorno quando resti fermo e intorno al 15% in una giornata intera di guida. Tocca Termina l’ultima sera.',
  },
  {
    q: 'E una sola giornata di guida in pieno dettaglio?',
    a: 'Scegli Auto / road trip overland. Il GPS resta sempre attivo da Registra a Termina, così la linea segue ogni curva della strada.',
  },
  {
    q: 'Le mie foto saranno sulla mappa?',
    a: 'Sì. Le foto che scatti con qualsiasi app fotocamera compaiono sul percorso dove le hai scattate. Restano nella tua libreria Foto e non vengono mai caricate.',
  },
  {
    q: 'Posso trasformare il road trip in un video?',
    a: 'Sì. Il percorso si disegna da solo sulla mappa e le tue foto compaiono dove le hai scattate, tutto creato sul tuo iPhone. Un video gratuito è verticale, dura 15 secondi ed è in 1080p; lo sblocco aggiunge i formati quadrato e panoramico, fino a 60 secondi, il 4K e le mappe satellitari.',
  },
  {
    q: 'Posso condividere il viaggio senza un account?',
    a: 'Sì. Invia il video o una serie di foto, cioè una copertina e delle slide create con le tue foto, con qualsiasi app. Puoi anche esportare il percorso in GPX, KML o FIT. Non viene condiviso nulla se non lo invii tu.',
  },
  {
    q: 'È gratis?',
    a: 'Puoi conservare gratis fino a 5 viaggi, per sempre, e un’Avventura di più giorni conta come uno, per quante settimane duri. Un unico pagamento sblocca viaggi e video completi senza limiti. Nessun abbonamento.',
  },
];

const copy: RoadTripTrackerCopy = {
  title: 'Registro e diario dei road trip per iPhone | Traceata',
  description:
    'Registra un road trip su iPhone, di un giorno o di settimane: percorso di città in città, foto dove le hai scattate e un video da condividere. Senza account.',
  heroAlt:
    'La pagina di un viaggio in Traceata per un tragitto in auto di 122 km lungo la costa del Montenegro fino al lago di Scutari, con sette foto fissate lungo il percorso',
  og: {
    title: 'Un’app per registrare e raccontare i road trip su iPhone',
    description:
      'Il tuo road trip su un’unica mappa, con le foto dove le hai scattate e un video da condividere. Nessun account.',
  },
  kicker: 'Road trip',
  h1: 'Il tuo road trip su un’unica mappa, con ogni foto dove l’hai scattata.',
  dek: 'Registra una giornata in auto o un mese in viaggio. Traceata disegna il tuo percorso, ci mette sopra le tue foto e lo trasforma in un video da condividere quando sei a casa. Nessun account, e tutto resta sul tuo iPhone.',
  activityShotAlt:
    'Il selettore di attività di Traceata su Motori e powersport, con Auto / road trip overland, Tour in autobus e Avventura di più giorni',
  activitiesIntro: 'Scegli in Registra quanto da vicino seguire il viaggio.',
  activities: [
    {
      name: 'Auto / road trip overland',
      detail: 'una giornata di guida in pieno dettaglio, dalle autostrade all’overlanding.',
    },
    {
      name: 'Avventura di più giorni',
      detail: 'un viaggio di giorni o settimane come uno solo, di città in città, con pochissima batteria.',
    },
    { name: 'Moto turismo', detail: 'lo stesso road trip, su due ruote.' },
  ],
  stepsHeading: 'Com’è un road trip',
  steps: [
    '<b>Pianifica la giornata, se vuoi.</b> Imposta le tappe nella scheda Piani e Traceata calcola il percorso stradale con Apple Maps, da seguire svolta per svolta.',
    '<b>Tocca Registra e parti.</b> Imposta la posizione su Sempre e tieni sullo schermo la tua app di mappe, se ne usi una. Traceata registra dietro di essa.',
    '<b>Fermati per le foto.</b> Scattale con qualsiasi app fotocamera e aggiungi una nota per ricordare la trattoria, il belvedere o la gomma a terra.',
    '<b>Tocca Termina quando arrivi.</b> In un’Avventura di più giorni, è l’ultima sera del viaggio.',
    '<b>Condividilo.</b> Crea un <a href="/trip-video/">video</a> o una serie di foto e inviali a chi era in macchina con te.',
  ],
  faqs,
  related: [
    {
      href: '/blog/multi-day-adventure/',
      title: 'Viaggi di più giorni',
      text: 'Una settimana on the road come un unico viaggio.',
    },
    {
      href: '/blog/salar-de-uyuni-ten-years-later/',
      title: 'Un viaggio, dieci anni dopo',
      text: 'Il Salar de Uyuni, riletto in Traceata.',
    },
    { href: '/trip-video/', title: 'Video dei viaggi', text: 'Il tuo percorso e le tue foto in un breve filmato.' },
    { href: '/polarsteps-alternative/', title: 'Se arrivi da Polarsteps', text: 'Un diario di viaggio senza account.' },
  ],
  video: {
    name: 'Una giornata sulla costa del Montenegro: video di un road trip creato con Traceata',
    description:
      'Un tragitto in auto di 122 km dalla costa adriatica fino al lago di Scutari, in Montenegro: il percorso si disegna da solo sulla mappa e le foto della giornata compaiono dove sono state scattate. Creato su iPhone con Traceata.',
  },
  example: {
    heading: 'Una giornata in auto in Montenegro',
    alt: 'Il video del road trip in Montenegro: il percorso si disegna lungo la costa e verso l’interno mentre le foto compaiono dove sono state scattate',
    caption:
      'Verticale, 15 secondi di percorso più il titolo e la mappa finale, 1080p sulla mappa standard: le impostazioni di un video gratuito.',
    body: '122 km in auto, dalla costa adriatica su per la strada di montagna e giù fino al lago di Scutari, trasformati in un video in Traceata.',
  },
  page: {
    alt: 'La pagina del viaggio in Montenegro scorsa fino alle foto: la costa vista dalla strada di montagna e l’auto parcheggiata in una curva sotto una parete di roccia',
    heading: 'Il viaggio, conservato come una pagina',
    body: 'A casa, l’intero road trip è su un’unica mappa, con le foto fissate nei punti in cui hai fatto sosta. Leggilo capitolo per capitolo, tappa per tappa. Anni dopo è ancora sul tuo telefono, e ancora tuo.',
    more: { href: '/blog/salar-de-uyuni-ten-years-later/', label: 'La pagina di un viaggio, dieci anni dopo →' },
  },
  weeks: {
    alt: 'Condividi come serie di foto per il viaggio in Montenegro: una copertina a collage con la mappa del percorso, slide delle foto della costa e cinque delle sette foto selezionate',
    heading: 'Settimane on the road, un solo viaggio',
    body: 'Un’Avventura di più giorni registra un lungo viaggio dalla prima mattina all’ultima sera come un unico viaggio, e smette di usare la posizione mentre sei fermo. A casa, invia una serie di foto, con una copertina con il percorso e le slide delle tue foto, a tutti quelli che erano con te.',
    more: { href: '/blog/multi-day-adventure/', label: 'Come registrare un viaggio di più giorni →' },
  },
};

export default copy;
