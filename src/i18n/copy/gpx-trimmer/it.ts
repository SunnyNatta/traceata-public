import type { GpxTrimmerCopy } from './en';

const copy: GpxTrimmerCopy = {
  title: 'Taglia GPX: accorcia una traccia e nascondi casa | Traceata',
  description:
    'Taglia l’inizio e la fine di una traccia GPX, nascondi tutto ciò che è vicino a casa e rimuovi gli orari. Gratis, nel browser: il file non viene caricato.',
  faqs: [
    {
      q: 'Il mio file GPX viene caricato?',
      a: 'No. Lo strumento legge il file nel tuo browser, sul tuo dispositivo. Non viene mai caricato, salvato o inviato altrove, e quando chiudi la pagina non resta nulla. L’unica cosa che la pagina scarica è lo sfondo della mappa, da OpenFreeMap.',
    },
    {
      q: 'Conserva frequenza cardiaca e cadenza?',
      a: 'Sì, a meno che tu non attivi Dati di sensori e dispositivi. Frequenza cardiaca, cadenza e le altre estensioni restano in ogni punto che tieni, esattamente come erano scritte.',
    },
    {
      q: 'Perché la zona privacy non è esattamente intorno a casa mia?',
      a: 'Il centro della zona viene spostato un po’ a caso, tra un quarto e metà del suo raggio, così il vuoto nella traccia non punta dritto alla tua porta di casa. La mappa mostra l’area che verrà nascosta.',
    },
    {
      q: 'Posso tagliare un percorso pianificato?',
      a: 'Non ancora. Lo strumento taglia le tracce registrate, e i percorsi pianificati presenti nel file restano come sono.',
    },
    {
      q: 'Le altre app accetteranno il file tagliato?',
      a: 'Il file tagliato è un normale file GPX 1.1 e mantiene i namespace e le estensioni dell’originale. Non possiamo garantire come lo leggerà un altro servizio.',
    },
    {
      q: 'Quanto può essere grande il file?',
      a: 'Fino a 100 MB, lo stesso limite dell’app Traceata. Un’escursione di un giorno si apre subito; i file con settimane di punti possono richiedere qualche secondo su un telefono.',
    },
  ],
  og: {
    title: 'Taglia GPX: accorcia una traccia e nascondi dove abiti',
    description:
      'Trascina un file GPX, taglia l’inizio e la fine, nascondi casa tua e scarica una copia pulita. Tutto avviene nel tuo browser.',
  },
  tool: { name: 'Taglia GPX di Traceata', requirements: 'Richiede un browser con WebGL per la mappa' },
  steps: [
    { title: 'Scegli il file.', body: 'Trascina un file .gpx qui sopra, oppure sceglilo.' },
    {
      title: 'Scegli cosa tenere.',
      body: 'Sposta i cursori Tieni da e a. La mappa mostra in oro ciò che resta.',
    },
    {
      title: 'Nascondi i tuoi luoghi.',
      body: 'Attiva una zona privacy alla partenza o all’arrivo. Tutto ciò che è lì vicino viene rimosso, anche se la traccia ci ripassa più tardi.',
    },
    {
      title: 'Applica e scarica.',
      body: 'Applica il taglio, controlla i numeri, poi usa Scarica GPX. Il file originale non viene modificato.',
    },
  ],
  privacy: [
    'Lo strumento legge il file nel tuo browser. Non viene mai caricato, salvato o inviato altrove.',
    'Le zone privacy vengono spostate un po’ a caso, così il vuoto nella traccia non punta al loro centro.',
    'Per disegnare la mappa, il tuo browser carica le tessere da <a href="https://openfreemap.org/">OpenFreeMap</a>. Il server delle tessere vede quale zona stai guardando, mai il tuo file.',
  ],
  app: {
    heading: 'Registra viaggi che restano privati',
    body: 'Traceata, la nostra app per iPhone, tiene ogni viaggio sul tuo dispositivo: nessun account, nessuna copia nel cloud. Importa file GPX, KML e FIT, e sei tu a scegliere cosa condividere.',
  },
  kicker: 'Taglia GPX gratuito',
  heading: 'Taglia una traccia GPX e nascondi dove abiti.',
  dek: 'Accorcia l’inizio e la fine di una traccia, nascondi tutto ciò che è vicino a casa tua e scarica un GPX pulito da condividere. Il file viene letto qui, nel tuo browser, e non lascia mai il tuo dispositivo.',
  toolLabel: 'Taglia GPX',
  howToHeading: 'Come tagliare un file GPX',
  dropTitle: 'Trascina qui un file GPX da tagliare',
  dropButton: 'Scegli un file GPX',
};

export default copy;
