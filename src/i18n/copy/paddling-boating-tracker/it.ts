import type { Faq } from '../../../site';
import type { PaddlingBoatingTrackerCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Posso registrare un’uscita in SUP, kayak o canoa con l’iPhone?',
    a: 'Sì. In Traceata scegli Stand-up paddle (SUP), Kayak o Canoa e tocca Registra. Il tuo percorso sull’acqua viene salvato con distanza, tempo e velocità, e le foto scattate lungo la strada compaiono sulla mappa dove le hai scattate. Non serve un account.',
  },
  {
    q: 'Funziona con il telefono in una sacca stagna?',
    a: 'Sì. Traceata registra in background a schermo spento, quindi il telefono può restare in una sacca stagna o in una custodia impermeabile per tutta l’uscita. Tiralo fuori per le foto quando vuoi.',
  },
  {
    q: 'Mostra nodi e miglia nautiche?',
    a: 'Vela e Yachting mostrano la velocità in nodi e la distanza in miglia nautiche. La pagaia e le altre attività in acqua usano chilometri o miglia, come preferisci.',
    link: { href: '/pace-speed-converter/', label: 'Converti i nodi in km/h' },
  },
  {
    q: 'Posso registrare una gita in barca da passeggero?',
    a: 'Sì. Registra qualsiasi gita in barca, una traversata in traghetto, un’uscita per vedere le balene o una crociera sul fiume, e aggiungi foto e note strada facendo. Se nessuna attività fa al caso tuo, creane una, per esempio “Traghetto”, con il tipo acquatico.',
  },
  {
    q: 'Quali attività in acqua ci sono?',
    a: 'Stand-up paddle (SUP), Kayak, Canoa, Sport con la pagaia, Canottaggio, Rafting, Vela, Yachting, Motonautica, Moto d’acqua, Pesca, Windsurf, Kiteboarding, Surf, Nuoto, Immersioni e Sport acquatici. Puoi anche crearne di tue, quante ne vuoi.',
  },
  {
    q: 'Posso creare un video dell’uscita?',
    a: 'Sì. Il percorso si disegna da solo sull’acqua e le tue foto compaiono dove le hai scattate, tutto creato sul tuo iPhone.',
  },
  {
    q: 'È gratis?',
    a: 'Puoi conservare gratis fino a 5 viaggi, per sempre. Un unico pagamento sblocca viaggi e video completi senza limiti. Nessun abbonamento.',
  },
];

const copy: PaddlingBoatingTrackerCopy = {
  heroAlt:
    'La pagina di un viaggio in Traceata per un giro ad anello di 5,4 km in paddleboard sul Bonnie Lake, con tre foto fissate sul percorso sull’acqua',
  title: 'Registra uscite in SUP, kayak e barca su iPhone | Traceata',
  description:
    'Registra uscite in SUP, kayak, canoa, vela e barca su iPhone: il percorso sull’acqua, le foto dove le hai scattate, un video da condividere. Nessun account.',
  og: {
    title: 'Un’app per registrare uscite in SUP, kayak e barca su iPhone',
    description:
      'Il tuo percorso sull’acqua, con le foto dove le hai scattate. In pagaia, a vela, in motoscafo o da passeggero. Nessun account.',
  },
  kicker: 'Sull’acqua',
  h1: 'La tua uscita in pagaia, a vela o in barca, sulla mappa con le tue foto.',
  dek: 'SUP, kayak, canoa, vela, un motoscafo o un traghetto su cui viaggi e basta. Traceata registra il tuo percorso sull’acqua, mette le foto dove le hai scattate e conserva tutto sul tuo iPhone. Nessun account.',
  activitiesIntro:
    'Traceata ha attività per l’acqua. Scegline una in Registra: stabilisce quanto da vicino viene seguita l’uscita e quali unità vedi.',
  activities: [
    {
      name: 'In pagaia',
      detail:
        'Stand-up paddle (SUP), Kayak, Canoa, Canottaggio, Rafting e Sport con la pagaia per qualsiasi altra imbarcazione a pagaia.',
    },
    {
      name: 'A vela e a motore',
      detail: 'Vela e Yachting in nodi e miglia nautiche, Motonautica, Moto d’acqua e Pesca.',
    },
    {
      name: 'Sulle onde e sott’acqua',
      detail: 'Windsurf, Kiteboarding, Surf, Nuoto, Immersioni e Sport acquatici per tutto il resto.',
    },
    {
      name: 'Le tue',
      detail:
        'un traghetto, una barca sui canali, una crociera sul fiume: crea un’attività con il tipo acquatico, quante ne vuoi.',
    },
  ],
  stepsHeading: 'Com’è un’uscita sull’acqua',
  steps: [
    '<b>Scegli l’attività e tocca Registra</b> sulla riva o al molo. Imposta la posizione su Sempre.',
    '<b>Metti via il telefono.</b> Va bene una sacca stagna o una custodia impermeabile: Traceata registra a schermo spento.',
    '<b>Scatta foto quando ti fermi.</b> Usa qualsiasi app fotocamera. Aggiungi una nota per segnare la spiaggia, la foca o il posto del pranzo.',
    '<b>Tocca Termina di nuovo a terra.</b> Il tuo percorso sull’acqua è salvato con distanza, tempo e velocità, e con le tue foto dove le hai scattate.',
  ],
  faqs,
  related: [
    { href: '/trip-video/', title: 'Video dei viaggi', text: 'Il tuo percorso e le tue foto in un breve filmato.' },
    {
      href: '/blog/multi-day-adventure/',
      title: 'Viaggi di più giorni',
      text: 'Una settimana tra un’isola e l’altra come un unico viaggio.',
    },
    {
      href: '/private-trip-journal/',
      title: 'Un diario di viaggio privato',
      text: 'Ogni viaggio conservato solo sul tuo telefono.',
    },
  ],
  activityTypes: {
    alt: 'Il selettore di attività di Traceata con le attività di Imbarcazioni e nautica',
    heading: 'Un’attività per ogni modo di andare sull’acqua',
    body: 'Ogni attività stabilisce quanto da vicino viene seguita l’uscita e quando una sosta conta come pausa. Vela e Yachting contano in nodi e miglia nautiche. Non trovi la tua? Creala, con nome, icona e colore propri.',
  },
  shore: {
    alt: 'L’uscita in pagaia sul Bonnie Lake in Traceata, scorsa fino alle foto: il paddleboard turchese sull’acqua e la riva di pini del lago, sopra i 5,4 km del viaggio e 1:31:23 di tempo in movimento',
    heading: 'Di nuovo a riva, l’uscita e le sue foto',
    body: 'Questo giro ad anello sul Bonnie Lake è arrivato da Apple Health come allenamento di Sport con la pagaia. Le foto del lago sono sul percorso e il viaggio conserva distanza e tempo in movimento. Registrare direttamente in Traceata funziona allo stesso modo, con qualsiasi attività in acqua.',
  },
  custom: {
    alt: 'Creazione di un’attività in Traceata: il nome Island ferries, una descrizione e il menu Tipo aperto sui suoi sette tipi',
    heading: 'Le tue attività, quante ne vuoi',
    body: 'Crea “Traghetto”, “Barca sui canali” o “Dragon boat”: dagli un nome, una descrizione, un’icona e un colore, e scegli il tipo, Imbarcazioni e nautica, così registra come le altre attività in acqua. Poi trasforma l’uscita in un <a href="/trip-video/">video con le tue foto</a>.',
  },
};

export default copy;
