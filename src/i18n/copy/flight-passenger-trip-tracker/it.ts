import type { Faq } from '../../../site';
import type { FlightPassengerTripTrackerCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Posso registrare la rotta del mio volo da passeggero con l’iPhone?',
    a: 'Sì. In Traceata scegli Viaggio in aereo, pensato per i voli da passeggero da gate a gate, e tocca Registra. Il tuo percorso viene salvato su una mappa, con le foto scattate dal finestrino dove le hai scattate e le note che aggiungi.',
  },
  {
    q: 'Posso registrare un viaggio in treno o in autobus?',
    a: 'Sì. Scegli Viaggio in treno o Tour in autobus. Ti rilassi, scatti foto dal finestrino e aggiungi note; Traceata disegna il tragitto e mette tutto sulla mappa.',
  },
  {
    q: 'Quali attività di volo ci sono?',
    a: 'Viaggio in aereo per i voli da passeggero, Mongolfiera, Parapendio, Deltaplano, Paramotore (PPG), Paracadutismo e Aviazione generale / volo. Le attività di volo mostrano la velocità in nodi e la quota in piedi.',
  },
  {
    q: 'Posso registrare un volo in mongolfiera?',
    a: 'Sì. Scegli Mongolfiera e tocca Registra prima del decollo. La deriva del volo viene disegnata sulla mappa, con la quota in piedi, e le foto scattate dalla cesta compaiono dove le hai scattate.',
  },
  {
    q: 'E se il mio tipo di viaggio non c’è?',
    a: 'Crea la tua attività, quante ne vuoi: una funivia, un giro in elicottero, un tragitto in tram. Dagli un nome, una descrizione, un’icona e un colore, e scegli il tipo perché registri nel modo giusto.',
  },
  {
    q: 'Posso trasformare il tragitto in un video?',
    a: 'Sì. Il percorso si disegna da solo sulla mappa e le tue foto compaiono dove le hai scattate, tutto creato sul tuo iPhone.',
  },
  {
    q: 'È gratis?',
    a: 'Puoi conservare gratis fino a 5 viaggi, per sempre. Un unico pagamento sblocca viaggi e video completi senza limiti. Nessun abbonamento.',
  },
];

const copy: FlightPassengerTripTrackerCopy = {
  heroAlt:
    'La pagina di un viaggio in Traceata per un volo di 1.207 km verso Bratislava registrato dal posto al finestrino, ingrandita sull’ultimo tratto da Lublino all’arrivo a Cracovia, con una foto dell’ala al tramonto fissata sulla linea',
  title: 'Registra un volo, un treno o la mongolfiera su iPhone | Traceata',
  description:
    'Registra da passeggero su iPhone un volo, un viaggio in treno o un giro in mongolfiera, con foto e note sulla mappa. Niente account né upload.',
  og: {
    title: 'Registra un volo, un viaggio in treno o in mongolfiera, da passeggero',
    description:
      'Rilassati, scatta foto dal finestrino e ritrova il tragitto su una mappa con le foto dove le hai scattate.',
  },
  kicker: 'In volo, e da passeggero',
  h1: 'Registra il tragitto, anche quando non sei tu alla guida.',
  dek: 'Un volo, un treno tra le montagne, una mongolfiera all’alba. Non devi essere al comando per conservare il viaggio: premi Registra, scatta foto dal finestrino, aggiungi una nota e Traceata mette tutto sulla mappa. Niente account e niente upload.',
  activitiesIntro: 'Traceata ha attività per il volo e per chi viaggia da passeggero. Scegline una in Registra.',
  activities: [
    {
      name: 'Da passeggero',
      detail: 'Viaggio in aereo per i voli da gate a gate, Viaggio in treno e Tour in autobus.',
    },
    {
      name: 'In aria',
      detail:
        'Mongolfiera, Parapendio, Deltaplano, Paramotore (PPG), Paracadutismo e Aviazione generale / volo, in nodi e piedi.',
    },
    { name: 'Le tue', detail: 'una funivia, un giro in elicottero, un traghetto: crea un’attività, quante ne vuoi.' },
  ],
  stepsHeading: 'Com’è un tragitto',
  steps: [
    '<b>Scegli l’attività e tocca Registra</b> prima di partire. Imposta la posizione su Sempre.',
    '<b>Rilassati.</b> Traceata registra in background, così il telefono può restare in standby in tasca o nella borsa tra una foto e l’altra.',
    '<b>Scatta foto dal finestrino.</b> Usa qualsiasi app fotocamera. Aggiungi una nota per la montagna che hai sorvolato o la città in cui è passato il treno.',
    '<b>Tocca Termina quando arrivi.</b> Il tragitto è sulla mappa, con le foto e le note dove sono nate.',
    '<b>Fanne un video.</b> Il percorso si disegna da solo e le tue foto compaiono lungo la strada.',
  ],
  faqs,
  related: [
    {
      href: '/blog/multi-day-adventure/',
      title: 'Viaggi di più giorni',
      text: 'Voli, treni e città, come un unico viaggio.',
    },
    { href: '/trip-video/', title: 'Video dei viaggi', text: 'Il tuo percorso e le tue foto in un breve filmato.' },
    {
      href: '/blog/how-to-record-a-trip/',
      title: 'Registrare un viaggio',
      text: 'I cinque passaggi, per qualsiasi tipo di viaggio.',
    },
  ],
  activityTypes: {
    alt: 'Il selettore di attività di Traceata con le attività di Aria e aviazione, da Viaggio in aereo a Mongolfiera',
    heading: 'Dal posto al finestrino alla cesta della mongolfiera',
    body: 'Viaggio in aereo è pensato per chi vola da passeggero. Le attività di volo, dalla mongolfiera al piccolo aereo, contano la velocità in nodi e la quota in piedi. In un lungo viaggio fatto di voli, treni e città, un’<a href="/blog/multi-day-adventure/">Avventura di più giorni</a> conserva l’intero tragitto come un unico viaggio, con ogni volo come una linea retta tra due aeroporti.',
  },
  custom: {
    alt: 'Creazione di un’attività in Traceata: il nome Island ferries, una descrizione e il menu Tipo aperto sui suoi sette tipi',
    heading: 'Crea le tue attività',
    body: 'Una funivia verso la vetta, un giro in elicottero, il traghetto notturno: crea un’attività per ciascuno, con un nome, una descrizione, un’icona e un colore. Il suo tipo, per esempio Aria e aviazione, stabilisce come registra. Creane quante ne vuoi.',
  },
};

export default copy;
