import type { MergeGpxFilesCopy } from './en';

const copy: MergeGpxFilesCopy = {
  title: 'Unisci file GPX online, gratis e in privato | Traceata',
  description:
    'Unisci più file GPX in un’unica traccia, in ordine di tempo, conservando i punti di passaggio. Gratis e nel browser: i file non vengono mai caricati.',

  faqs: [
    {
      q: 'I miei file GPX vengono caricati?',
      a: 'No. Lo strumento legge i file nel tuo browser, sul tuo dispositivo. Non vengono mai caricati, salvati o inviati altrove, e quando chiudi la pagina non resta nulla. L’unica cosa che la pagina scarica è lo sfondo della mappa, da OpenFreeMap.',
    },
    {
      /** Not translated: the merge tool links to this answer by its id. */
      id: 'why-do-two-of-my-files-overlap',
      q: 'Perché due dei miei file si sovrappongono?',
      a: 'Di solito due dispositivi hanno registrato la stessa uscita, per esempio un orologio e un telefono, oppure una registrazione è partita prima che la precedente fosse fermata. L’unione funziona lo stesso, ma il tratto sovrapposto viene disegnato due volte. Se vuoi l’uscita una sola volta, togli uno dei due file dall’elenco.',
    },
    {
      q: 'L’unione conserva la frequenza cardiaca e gli altri dati?',
      a: 'Sì. Ogni punto conserva frequenza cardiaca, cadenza, temperatura e le altre estensioni esattamente come erano scritte. Se due file usano lo stesso prefisso per estensioni diverse, il prefisso del file successivo viene rinominato così entrambi restano validi.',
    },
    {
      q: 'Cosa succede ai punti di passaggio?',
      a: 'I punti di passaggio di tutti i file vengono conservati, nell’ordine dell’elenco. Un punto di passaggio con lo stesso nome di uno precedente, ed entro 10 metri da esso, conta come doppione e viene escluso. I percorsi pianificati vengono conservati tutti.',
    },
    {
      q: 'Quanti file posso unire?',
      a: 'Fino a 50 file alla volta e 200 MB in totale, con al massimo 100 MB per singolo file. Equivale a qualche mese di uscite quotidiane.',
    },
    {
      q: 'Posso unire file GPX su iPhone?',
      a: 'Sì. Tocca Scegli file GPX e seleziona più file insieme in File, oppure scegline uno e aggiungi gli altri con Aggiungi file.',
    },
  ],

  og: {
    title: 'Unisci file GPX: un viaggio in un’unica traccia, mai caricato',
    description:
      'Trascina più file GPX, controlla il loro ordine e scarica un unico file. Tutto avviene nel tuo browser.',
  },
  tool: {
    name: 'Unisci GPX di Traceata',
    requirements: 'Richiede un browser con WebGL per la mappa',
  },
  steps: [
    {
      title: 'Aggiungi i file.',
      body: 'Trascinali tutti qui sopra, oppure sceglili; puoi aggiungerne altri in qualsiasi momento.',
    },
    { title: 'Controlla l’ordine.', body: 'I file sono ordinati per tempo. Sposta un file su o giù, se serve.' },
    {
      title: 'Scegli come collegarli.',
      body: 'Una traccia mantiene i vuoti tra i file; una linea li collega; tracce separate tengono ogni file a sé.',
    },
    {
      title: 'Applica e scarica.',
      body: 'Controlla l’intero viaggio, poi usa Scarica GPX. I file originali non vengono modificati.',
    },
  ],
  privacy: [
    'Lo strumento legge i file nel tuo browser. Non vengono mai caricati, salvati o inviati altrove.',
    'I file originali non vengono modificati. Scarica GPX salva un nuovo file.',
    'Per disegnare la mappa, il tuo browser carica le tessere da <a href="https://openfreemap.org/">OpenFreeMap</a>. Il server delle tessere vede quale zona stai guardando, mai i tuoi file.',
  ],
  app: {
    heading: 'Tutto il viaggio in un unico posto',
    body: 'Traceata, la nostra app per iPhone, importa file GPX, KML e FIT in viaggi che tieni sul telefono, con le tue foto sul percorso. Nessun account.',
  },
  kicker: 'Unisci GPX gratuito',
  heading: 'Unisci file GPX in un unico viaggio.',
  dek: 'Riunisci una settimana di tracce giornaliere, o un’uscita registrata a pezzi, in un unico file GPX. I file vengono letti qui, nel tuo browser, e non lasciano mai il tuo dispositivo.',
  toolLabel: 'Unisci GPX',
  howToHeading: 'Come unire file GPX',
  dropTitle: 'Trascina qui i file GPX da unire',
  dropButton: 'Scegli file GPX',
};

export default copy;
