// The daylight calculator page (src/pages/[...lang]/daylight-calculator.astro) and its tool's markup
// (src/components/tools/Daylight.astro). Words the script also shows are in src/i18n/ui/daylight.
import type { DaylightCalculatorCopy } from './en';

const copy: DaylightCalculatorCopy = {
  title: 'Calcolatore di alba, tramonto e ore di luce | Traceata',
  description:
    'Alba, tramonto, crepuscolo e ora d’oro per qualsiasi luogo e data, e se rientrerai prima del buio. Tutto calcolato sul tuo dispositivo.',
  faqs: [
    {
      q: 'Che cos’è il crepuscolo civile?',
      a: 'Il momento poco prima dell’alba e poco dopo il tramonto in cui il sole è meno di 6° sotto l’orizzonte. C’è abbastanza luce per camminare o pedalare senza torcia. Chiamiamo il suo inizio “prima luce” e la sua fine “ultima luce”, ed è l’ultima luce che usa il controllo “rientro prima del buio”.',
    },
    {
      q: 'Che differenza c’è tra ora d’oro e ora blu?',
      a: 'L’ora d’oro è quando il sole è basso, tra 4° sotto e 6° sopra l’orizzonte, e la luce è calda e morbida. L’ora blu arriva subito prima al mattino e subito dopo alla sera, con il sole tra 6° e 4° sotto l’orizzonte, quando il cielo diventa blu intenso.',
    },
    {
      q: 'Perché devo scegliere un fuso orario?',
      a: 'Un browser non può ricavare il fuso orario di un luogo dalle sue coordinate senza una grande mappa dei confini dei fusi, che questa pagina non contiene. Quindi mostra gli orari nel fuso che scegli: di norma quello del tuo dispositivo, qualsiasi fuso dell’elenco o lo scostamento indicato da un file GPX. Scegli il fuso del luogo in cui stai andando. Se il fuso sembra lontano dal luogo, la pagina te lo chiede.',
    },
    {
      q: 'Quanto sono precisi gli orari?',
      a: 'Entro un minuto rispetto al NOAA Solar Calculator fino a 65° nord o sud, ed entro circa cinque minuti fino a 72°, dove la luce che si piega vicino all’orizzonte rende incerto il momento esatto. Valgono per un orizzonte piatto e libero: montagne e valli nascondono il sole basso, quindi in una valle il sole tramonta prima e l’ultima luce arriva prima di quanto indicato.',
    },
    {
      q: 'La mia posizione viene inviata da qualche parte?',
      a: 'No. Gli orari vengono calcolati nel tuo browser e non viene interpellato nessun servizio. Se premi “Usa la mia posizione”, il browser la legge e la tiene sul tuo dispositivo; se premi “Scegli su una mappa”, il browser carica le tessere della mappa da OpenFreeMap, che vede la zona che guardi ma non le tue coordinate. Non viene salvato nulla.',
    },
    {
      q: 'Cosa succede vicino ai poli?',
      a: 'In estate il sole può restare alto tutto il giorno (il sole di mezzanotte) e in inverno può restare sotto l’orizzonte tutto il giorno (la notte polare). In quel caso la pagina lo segnala, mostra 24 h o 0 h come durata del giorno e mostra comunque l’eventuale crepuscolo. Ogni orario che non si verifica riporta “Non avviene in questo giorno”.',
    },
  ],
  og: {
    title: 'Rientrerai prima del buio?',
    description:
      'Scegli un luogo e una data per vedere alba, tramonto, crepuscolo e ora d’oro, poi confronta il tuo programma con l’ultima luce.',
  },
  toolName: 'Calcolatore delle ore di luce di Traceata',
  steps: [
    {
      title: 'Scegli il luogo.',
      body: 'Scrivi le coordinate, sceglilo sulla mappa, usa la tua posizione o trascina un GPX.',
    },
    {
      title: 'Scegli la data e il fuso orario.',
      body: 'Gli orari vengono mostrati nel fuso che scegli: quello del luogo in cui stai andando.',
    },
    {
      title: 'Leggi la luce.',
      body: 'L’ultima luce è la fine del crepuscolo civile: dopo, ti serve una torcia.',
    },
    { title: 'Controlla il tuo programma.', body: 'Inserisci l’ora di partenza e quanto tempo starai fuori.' },
  ],
  privacy: [
    'Gli orari del sole vengono calcolati nel tuo browser; non viene interpellato nessun servizio. La tua posizione, se la condividi, resta sul tuo dispositivo. La mappa resta spenta finché non la apri; allora il browser carica le tessere da OpenFreeMap.',
  ],
  app: {
    heading: 'Conserva la giornata che hai pianificato',
    body: 'Traceata, la nostra app per iPhone, registra il tuo viaggio sul telefono con il percorso, gli orari e le foto, e lo tiene lì. Nessun account.',
  },
  kicker: 'Calcolatore delle ore di luce gratuito',
  heading: 'Rientrerai prima del buio?',
  dek: 'Scegli un luogo e una data per vedere alba, tramonto, crepuscolo e ora d’oro, poi confronta il tuo programma con l’ultima luce. Tutto viene calcolato sul tuo dispositivo.',
  toolLabel: 'Calcolatore delle ore di luce',
  howToHeading: 'Come pianificare con le ore di luce',
  table: {
    heading: 'Quanto dura il giorno durante l’anno',
    label: 'Durata del giorno per mese e latitudine',
    caption:
      'Durata del giorno il 21 di ogni mese, emisfero boreale. Nell’emisfero australe, scambia i mesi: giugno ↔ dicembre.',
    month: 'Mese',
    /** A column heading; {n} is a latitude in degrees north. */
    latitude: '{n}° N',
    note: 'Calcolato per il giorno 21 sul meridiano di Greenwich.',
    hiking: 'Calcola quanto dura un’escursione',
  },
  /** The calculator's markup (Daylight.astro). */
  tool: {
    noScript:
      'Il calcolatore richiede JavaScript. La tabella qui sotto mostra quanto dura il giorno durante l’anno a diverse latitudini.',
    formLabel: 'Luogo, giorno e fuso orario',
    placeHeading: 'Luogo',
    lat: { label: 'Latitudine', placeholder: 'es. 48.8584 N', hint: 'Gradi nord o sud, da -90 a 90.' },
    lon: { label: 'Longitudine', placeholder: 'es. 2.2945 E', hint: 'Gradi est o ovest, da -180 a 180.' },
    useLocation: 'Usa la mia posizione',
    pickOnMap: 'Scegli su una mappa',
    mapTiles: 'Carica le tessere della mappa da OpenFreeMap.',
    dropTitle: 'Trascina un GPX per usarne la partenza',
    dayHeading: 'Giorno e fuso orario',
    date: 'Data',
    zone: 'Fuso orario',
    zoneHint: 'Gli orari vengono mostrati in questo fuso. Scegli il fuso del luogo in cui stai andando.',
    resultsHeading: 'Ore di luce',
    rows: {
      civil: 'Crepuscolo civile',
      sunrise: 'Alba',
      sunset: 'Tramonto',
      length: 'Durata del giorno',
      noon: 'Mezzogiorno solare',
      golden: 'Ora d’oro',
      blue: 'Ora blu',
      nautical: 'Crepuscolo nautico (12° sotto)',
      astronomical: 'Crepuscolo astronomico (18° sotto)',
    },
    civilNote:
      'Il crepuscolo civile è quando il sole è fino a 6° sotto l’orizzonte: c’è abbastanza luce per camminare senza torcia.',
    moreTwilight: 'Altri orari del crepuscolo',
    backHeading: 'Rientrerò prima del buio?',
    start: 'Ora di partenza',
    duration: { label: 'Durata', placeholder: 'es. 5:30', hint: 'Ore e minuti, come 5:30.' },
    hiking: 'Calcola il tempo della tua escursione',
    year: {
      heading: 'Alba e tramonto durante l’anno',
      date: 'Data',
      sunrise: 'Alba',
      sunset: 'Tramonto',
      length: 'Durata del giorno',
    },
    map: {
      label: 'Scegli il luogo su una mappa',
      note: 'Premi sulla mappa per scegliere il luogo. I campi qui sopra funzionano con la tastiera.',
      done: 'Fine',
      mapLabel: 'Mappa per scegliere il luogo',
      unavailable: 'La mappa non può essere mostrata in questo browser. Scrivi invece le coordinate.',
    },
  },
};

export default copy;
