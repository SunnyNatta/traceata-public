// The hiking time calculator page (src/pages/[...lang]/hiking-time-calculator.astro) and its tool's markup
// (src/components/tools/HikingTime.astro). Words the script shows are in src/i18n/ui/hiking.
import type { HikingTimeCalculatorCopy } from './en';

const copy: HikingTimeCalculatorCopy = {
  title: 'Tempi di escursione: km o miglia, con dislivello | Traceata',
  description:
    'Quanto ci vuole per 5 miglia a piedi? Circa 1 h 37 min in piano, 2 h 7 min con 1.000 ft di salita. Calcola la tua escursione da distanza, dislivello e passo.',
  faqs: [
    {
      q: 'Quanto ci vuole per fare 5 miglia a piedi?',
      a: 'Circa 1 h 37 min su terreno pianeggiante a passo medio, e circa 2 h 7 min con 1.000 ft di salita, secondo la regola di Naismith e senza pause. Terreno accidentato, uno zaino pesante o un gruppo richiedono più tempo.',
    },
    {
      q: 'Qual è il passo medio in escursione?',
      a: 'La regola di Naismith usa 5 km/h, cioè 3,1 mph, in piano. Sono 12:00 al chilometro o 19:19 al miglio, prima di aggiungere il tempo per la salita e le pause.',
      link: { href: '/pace-speed-converter/', label: 'Converti il tuo passo in escursione in km/h o mph' },
    },
    {
      q: 'Che cos’è la regola di Naismith?',
      a: 'Una regola empirica del 1892: calcola un’ora ogni 5 km in piano, e aggiungi un’ora ogni 600 m di salita. In seguito Langmuir aggiunse delle correzioni per la discesa: una discesa dolce fa risparmiare un po’ di tempo, una ripida ne fa perdere.',
    },
    {
      q: 'Cosa è più preciso, Naismith o Tobler?',
      a: 'Rispondono in modo diverso, quindi i due tempi non coincidono. Naismith richiede solo la distanza e la salita totale. Tobler calcola una velocità per ogni pendenza, quindi con un GPX segue i veri saliscendi del percorso, e di solito è il più vicino dei due per un sentiero lungo e vario. Considerali entrambi delle stime.',
    },
    {
      q: 'Come calcolo la salita da una mappa?',
      a: 'Somma ogni tratto in salita lungo il percorso, non solo la differenza tra la partenza e il punto più alto. Su una mappa, conta ogni curva di livello che attraversi salendo. Un percorso che sale e scende tutto il giorno ha molta più salita di quanto facciano pensare il punto più alto e quello più basso.',
    },
    {
      q: 'Perché un GPX dà una salita diversa dalla mia mappa?',
      a: 'La quota GPS è imprecisa, e una registrazione somma come salita ogni piccola oscillazione. Come il visualizzatore GPX, il calcolatore ignora i dislivelli inferiori a 3 m, ma un file può comunque risultare più alto o più basso di una mappa. Confrontalo con la mappa, e inserisci il tuo valore se ti fidi di più.',
    },
    {
      q: 'Funziona per il trail running?',
      a: 'No. Entrambe le regole valgono per chi cammina. Chi corre copre lo stesso terreno molto più in fretta, e la salita lo rallenta in modo diverso, quindi questi tempi sarebbero troppo lunghi.',
    },
    {
      q: 'Il mio GPX viene caricato?',
      a: 'No. Il file viene letto nel tuo browser, sul tuo dispositivo. Non viene mai caricato, salvato o inviato altrove, e chiudendo la pagina viene cancellato.',
    },
  ],
  og: {
    title: 'Quanto durerà questa escursione?',
    description:
      'Inserisci distanza e dislivello, oppure trascina un GPX del percorso, e scopri il tempo di cammino, pause comprese, e a che ora tornerai.',
  },
  toolName: 'Calcolatore dei tempi di escursione di Traceata',
  steps: [
    {
      title: 'La regola di Naismith.',
      body: '5 km all’ora in piano, più un’ora ogni 600 m di salita.',
    },
    { title: 'Le correzioni di Langmuir.', body: 'Le discese dolci sono un po’ più veloci, quelle ripide più lente.' },
    {
      title: 'La funzione di Tobler.',
      body: 'Una velocità di cammino per ogni pendenza, massima in leggera discesa.',
    },
    { title: 'Il tuo passo e le pause.', body: 'Adatta il calcolo a come cammini e a quanto spesso ti fermi.' },
  ],
  privacy: [
    'Il calcolatore funziona nel tuo browser. Un file GPX che trascini viene letto sul tuo dispositivo e non viene mai caricato.',
  ],
  app: {
    heading: 'Conserva l’escursione, non solo il piano',
    body: 'Traceata, la nostra app per iPhone, registra la tua escursione sul telefono con distanza, tempo e dislivello, e mette le tue foto sul percorso. Nessun account.',
  },
  kicker: 'Calcolatore dei tempi di escursione gratuito',
  heading: 'Calcolo dei tempi di escursione: quanto ci vorrà?',
  dek: 'Inserisci la distanza in miglia o chilometri e il dislivello, oppure trascina un GPX del percorso, e scopri il tempo di cammino, pause comprese, e a che ora tornerai.',
  toolLabel: 'Calcolatore dei tempi di escursione',
  howToHeading: 'Come si calcola il tempo di escursione',
  tables: {
    miles: {
      heading: 'Quanto ci vuole per fare da 2 a 12 miglia a piedi?',
      caption: 'Tempo di cammino secondo Naismith in miglia e piedi, passo medio, senza pause',
      /** A column heading; {n} is a climb in feet. */
      climb: '{n} ft di salita',
    },
    km: {
      heading: 'Tempi di Naismith in chilometri',
      caption: 'Tempo di cammino secondo Naismith, passo medio, senza pause',
      /** A column heading; {n} is a climb in metres. */
      climb: '{n} m di salita',
      note: '1 km = 0,62 mi, 100 m = 328 ft.',
    },
    distance: 'Distanza',
  },
  /** The calculator's markup (HikingTime.astro). */
  tool: {
    noScript:
      'Il calcolatore richiede JavaScript. Le tabelle qui sotto mostrano i tempi di Naismith per le escursioni più comuni.',
    formLabel: 'La tua escursione',
    hikeHeading: 'La tua escursione',
    distance: 'Distanza',
    climb: 'Salita totale',
    descent: 'Discesa totale',
    descentHint:
      'Uguale alla salita, a meno che tu non la cambi (la maggior parte delle escursioni finisce dove è iniziata).',
    steepness: {
      label: 'Pendenza della discesa',
      gentle: 'Dolce (5–12°)',
      steep: 'Ripida (oltre 12°)',
      mixed: 'Mista',
    },
    gpxHeading: 'Oppure usa un file GPX',
    dropTitle: 'Trascina qui un GPX del percorso',
    paceHeading: 'Passo e soste',
    pace: {
      label: 'Passo',
      relaxed: 'Tranquillo',
      average: 'Medio',
      fit: 'Allenato',
      hint: 'Medio corrisponde ai 5 km/h in piano di Naismith.',
    },
    breaks: {
      label: 'Pause',
      none: 'Nessuna',
      /** {n} is minutes. */
      every: '{n} min ogni ora',
    },
    lunch: {
      label: 'Pausa pranzo',
      none: 'Nessuna',
      /** {n} is minutes. */
      minutes: '{n} min',
    },
    start: 'Ora di partenza',
    resultsHeading: 'Il tuo tempo',
    methods: {
      naismith: { name: 'Regola di Naismith', note: 'con le correzioni di Langmuir' },
      tobler: { name: 'Funzione di Tobler', note: 'pendenza per pendenza' },
    },
    rows: { moving: 'Tempo in movimento', total: 'Con le pause', back: 'Rientro entro le' },
    caveat:
      'Stime per un adulto allenato su un buon sentiero. Terreno accidentato, neve, caldo, zaini pesanti e gruppi richiedono più tempo. Controlla il meteo e le ore di luce prima di partire.',
    daylight: 'Controlla le ore di luce',
  },
};

export default copy;
