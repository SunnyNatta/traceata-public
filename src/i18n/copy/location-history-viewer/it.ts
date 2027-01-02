import type { LocationHistoryViewerCopy } from './en';

/** Google's own help page on exporting the Timeline (linked from an answer and a step). */
const GOOGLE_HELP = 'https://support.google.com/maps/answer/6258979';

const copy: LocationHistoryViewerCopy = {
  title: 'Visualizzatore della cronologia di Google, privato | Traceata',
  description:
    'Apri nel browser l’export della tua Timeline di Google Maps: mappa di calore, viaggi, luoghi e paesi per anno. La cronologia non viene mai caricata.',
  faqs: [
    {
      q: 'La mia cronologia delle posizioni viene caricata?',
      a: 'No. Il visualizzatore legge il file nel tuo browser, sul tuo dispositivo. Non viene mai caricato, salvato o inviato altrove, e chiudendo la pagina viene cancellato. L’unica cosa che lascia il tuo dispositivo è una richiesta di tessere della mappa, e solo dopo che premi Mostra su una mappa.',
    },
    {
      q: 'Come esporto la mia Timeline di Google Maps?',
      a: 'Google lo spiega nella propria pagina di assistenza. I passaggi cambiano in base al telefono e alla versione dell’app, quindi segui la pagina di Google invece di una sua copia qui.',
      link: { href: GOOGLE_HELP, label: 'Gestire la tua Timeline di Google Maps (Guida di Google Maps)' },
    },
    {
      q: 'Quali file può aprire?',
      a: 'Gli export della Timeline dall’app Google Maps, in entrambe le forme che l’app scrive (un oggetto con semanticSegments o un elenco di segmenti), e il vecchio Records.json di Google Takeout. Gli altri file JSON vengono rifiutati con un messaggio.',
    },
    {
      q: 'Perché mancano alcuni viaggi?',
      a: 'Un viaggio richiede almeno una notte a più di 100 km da dove abiti, e il visualizzatore lo ricava da dove ti trovavi alle 3 del mattino. Se l’export ha dei vuoti, o hai passato la notte a meno di 100 km, non viene elencato nessun viaggio.',
    },
    {
      q: 'Il mio file è enorme. Si aprirà?',
      a: 'Si possono aprire file fino a 512 MB. Un computer se la cava meglio di un telefono: l’intero file deve entrare nella memoria del browser. Se il browser la esaurisce, la pagina te lo dice.',
    },
    {
      q: 'Posso mettere un viaggio nell’app Traceata?',
      a: 'Sì. Premi Salva come GPX su un viaggio o un giorno, poi importa il file nell’app Traceata, che legge i GPX.',
    },
  ],
  og: {
    title: 'Guarda la tua cronologia delle posizioni senza cederla a nessuno',
    description:
      'Apri il file della Timeline che hai esportato da Google Maps e scopri dove sei stato, anno per anno. Viene letto nel tuo browser e non lascia mai il tuo dispositivo.',
  },
  tool: { name: 'Visualizzatore della cronologia delle posizioni di Traceata' },
  steps: [
    {
      title: 'Esporta la tua Timeline.',
      body: `Nell’app Google Maps, cerca l’opzione per esportare i dati della Timeline, oppure usa un vecchio export di Google Takeout. Consulta la <a href="${GOOGLE_HELP}" rel="noopener">pagina di assistenza di Google</a>.`,
    },
    {
      title: 'Apri qui il file.',
      body: 'Trascinalo sulla pagina o sceglilo. Viene letto sul tuo dispositivo.',
    },
    { title: 'Scegli un anno.', body: 'Guarda la mappa di calore, i tuoi viaggi, i luoghi e i paesi.' },
    {
      title: 'Salva un viaggio come GPX.',
      body: 'Aprilo nel visualizzatore GPX o importalo nell’app Traceata.',
    },
  ],
  privacy: [
    'La tua cronologia delle posizioni viene letta nel tuo browser. Non viene mai caricata, salvata o inviata altrove, e chiudendo la pagina viene cancellata.',
    'Il luogo in cui abiti viene ricavato sul tuo dispositivo per trovare i tuoi viaggi. Non viene mai mostrato, ed è escluso dai file GPX che salvi.',
    'La mappa resta spenta finché non la apri. Allora il tuo browser carica le tessere da OpenFreeMap per le zone che guardi; il server delle tessere vede quelle zone, mai il tuo file.',
  ],
  app: {
    heading: 'Conserva i tuoi viaggi, non ogni tuo spostamento',
    body: 'Traceata, la nostra app per iPhone, registra i viaggi che scegli tu, con le tue foto e note, e li tiene sul tuo telefono. Importa i file GPX, quindi un viaggio salvato qui può entrare direttamente. <a href="/google-maps-timeline-alternative/">Confrontala con la Timeline di Google Maps</a>.',
  },
  kicker: 'Visualizzatore della cronologia delle posizioni gratuito',
  heading: 'Guarda la tua cronologia delle posizioni senza cederla.',
  dek: 'Apri il file della Timeline che hai esportato da Google Maps e scopri dove sei stato, anno dopo anno, con i tuoi viaggi, luoghi e paesi. Il file viene letto qui, nel tuo browser, e non lascia mai il tuo dispositivo.',
  toolLabel: 'Visualizzatore della cronologia delle posizioni',
  howToHeading: 'Come visualizzare la tua Timeline di Google Maps',
  /** The tool itself (components/tools/LocationHistory.astro). */
  workspace: {
    dropTitle: 'Trascina qui il file della tua cronologia delle posizioni',
    dropButton: 'Scegli il file',
    dropFine:
      'La tua cronologia delle posizioni viene letta in questo browser. Non viene mai caricata e non resta nulla, nemmeno dopo aver ricaricato la pagina.',
    again: 'Apri un altro file',
    units: 'Unità',
    kilometres: 'Chilometri',
    miles: 'Miglia',
    nautical: 'Miglia nautiche',
    year: 'Anno',
    month: 'Mese',
    stats: {
      distance: 'Distanza percorsa',
      places: 'Luoghi visitati',
      countries: 'Paesi',
      days: 'Giorni registrati',
    },
    ways: 'Mezzi di spostamento',
    waysEmpty: 'Nessuno spostamento con una distanza in questo periodo.',
    waysCaption: 'Distanza per mezzo di spostamento',
    wayColumn: 'Mezzo di spostamento',
    distanceColumn: 'Distanza',
    shareColumn: 'Percentuale',
    countries: 'Paesi',
    countriesEmpty: 'Nessun paese trovato in questo periodo.',
    map: 'Mappa',
    mapShow: 'Mostra su una mappa',
    mapHint:
      'Carica le tessere della mappa da OpenFreeMap per le zone che guardi. Il server delle tessere vede quelle zone, mai il tuo file.',
    mapLabel: 'Mappa della tua cronologia delle posizioni',
    mapUnavailable: 'Questo browser non può disegnare la mappa. I numeri qui sopra funzionano comunque.',
    fit: 'Mostra tutto',
    trips: 'Viaggi',
    tripsHint:
      'Un viaggio è una serie di notti trascorse a più di 100 km da dove abiti. Il luogo in cui abiti viene ricavato su questo dispositivo e non viene mai mostrato.',
    tripsEmpty: 'Nessun viaggio trovato in questo periodo.',
    day: 'Un giorno',
    pickDay: 'Scegli un giorno',
    dayEmpty: 'In questo giorno non è stato registrato nulla.',
    hide: 'Nascondi intorno a casa',
    hideHint:
      'Esclude dai file GPX che salvi tutto ciò che si trova entro 500 m da dove abiti. Non viene mai mostrato né scritto.',
  },
};

export default copy;
