// Words of the "Google Maps Timeline alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { GoogleMapsTimelineAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Qual è un’alternativa privata a Google Maps Timeline?',
    a: 'Traceata registra i viaggi che scegli tu e li conserva sul tuo iPhone, con foto e note sul percorso. Non serve un account. A differenza di Timeline non registra le tue giornate da solo: sei tu a premere Registra.',
  },
  {
    q: 'Traceata mi traccia tutto il giorno come Timeline?',
    a: 'No. Registra da quando premi Registra a quando premi Termina. Per una vacanza, Avventura di più giorni registra l’intero viaggio come uno solo, per giorni o settimane, ed è pensata per usare circa il 5% di batteria al giorno quando resti quasi sempre fermo.',
  },
  {
    q: 'Come esporto la mia Timeline su iPhone?',
    a: 'Nell’app Google Maps, tocca la tua foto del profilo, poi Impostazioni, poi Posizione e privacy, e tocca Esporta i dati della cronologia. Google la salva come location-history.json. I menu possono cambiare, quindi controlla la pagina di assistenza di Google se i tuoi sono diversi.',
    link: {
      href: 'https://support.google.com/maps/answer/6258979',
      label: 'Gestire la Timeline di Google Maps (Guida di Google Maps)',
    },
  },
  {
    q: 'Posso importare la mia Timeline in Traceata?',
    a: 'Un viaggio alla volta, in GPX. Apri l’esportazione nel visualizzatore gratuito della cronologia delle posizioni di questo sito, trova un viaggio o una giornata, premi Salva come GPX e importa quel file in Traceata. L’app non apre direttamente il file della Timeline.',
  },
  {
    q: 'Perdo la mia Timeline se elimino Google Maps?',
    a: 'La pagina di assistenza di Google dice che eliminare Google Maps, o ripristinare il telefono alle impostazioni di fabbrica, elimina i dati della Timeline su quel dispositivo. Prima attiva il suo backup crittografato o esportane una copia.',
  },
  {
    q: 'Traceata è a pagamento?',
    a: 'Traceata si scarica gratis e puoi conservare gratis fino a 5 viaggi, per sempre. Un unico pagamento sblocca viaggi e video completi senza limiti. Non c’è nessun abbonamento.',
  },
  {
    q: 'Traceata è disponibile su Android?',
    a: 'No. Traceata è solo per iPhone.',
  },
];

const copy: GoogleMapsTimelineAlternativeCopy = {
  title: 'Alternativa a Google Maps Timeline per iPhone | Traceata',
  description:
    'Un’alternativa privata a Google Maps Timeline: Traceata registra i viaggi che scegli, con foto e note, sul tuo iPhone. Senza account. Importa i vecchi in GPX.',
  og: {
    title: 'Un’alternativa a Google Maps Timeline per i viaggi che contano',
    description:
      'Registra i viaggi che scegli, con le foto sul percorso. Nessun account, e tutto resta sul tuo iPhone.',
  },
  kicker: 'Alternativa a Google Maps Timeline',
  h1: 'Un’alternativa a Google Maps Timeline per i viaggi che contano.',
  dek: 'Timeline registra ogni posto in cui passi. Traceata conserva i viaggi che vuoi ricordare: premi Registra, e il percorso, le tue foto e le tue note diventano una pagina da rileggere. Non c’è nessun account, e tutto resta sul tuo iPhone.',
  checked: 'dicembre 2026',
  strengths: [
    'Registra da sola, ogni giorno, senza che tu debba avviare nulla.',
    'Dà un nome ai luoghi visitati e li ordina per luoghi, città e paesi.',
    'Un backup crittografato sui server di Google da portare su un nuovo telefono.',
    'Un’app per Android.',
  ],
  rows: [
    {
      label: 'Cosa registra',
      other: 'Le tue visite e i tuoi spostamenti, in automatico, una volta attivata Timeline',
      traceata: 'I viaggi che scegli, da Registra a Termina',
    },
    {
      label: 'Account',
      other: 'Un account Google',
      traceata: 'Nessuno, mai',
    },
    {
      label: 'Dove è conservato',
      other: 'Su ogni dispositivo collegato, con un backup crittografato facoltativo sui server di Google',
      traceata: 'Sul tuo iPhone, con un backup completo in un file che conservi tu',
    },
    {
      label: 'Se elimini l’app',
      other: 'La Timeline su quel dispositivo viene eliminata; un backup può essere importato di nuovo',
      traceata: 'I viaggi nell’app vengono eliminati; un file di backup che hai salvato può essere riaperto',
    },
    {
      label: 'Dati collegati a te (dettagli sulla privacy dell’App Store)',
      other:
        'Per tutto Google Maps: posizione, informazioni di contatto, contatti, cronologia di ricerca e navigazione, foto, acquisti, identificatori, utilizzo e altro',
      traceata: 'Nessuno: Traceata non ha server e non raccoglie nulla',
    },
    {
      label: 'Esportazione',
      other: 'Un file JSON con la tua Timeline',
      traceata: 'GPX, KML o FIT per ogni viaggio',
    },
    {
      label: 'Prezzo',
      other: 'Gratis',
      traceata: '5 viaggi gratis, o paghi una volta sola',
    },
  ],
  moveHeading: 'Porta con te i viaggi migliori della Timeline',
  moveSteps: [
    '<b>Esporta la tua Timeline.</b> In Google Maps sul tuo iPhone, tocca la tua foto del profilo, poi Impostazioni, poi Posizione e privacy, e tocca Esporta i dati della cronologia. Salvala in File.',
    '<b>Aprila nel <a href="/location-history-viewer/">visualizzatore della cronologia delle posizioni</a> gratuito.</b> Legge il file nel tuo browser e non lo carica mai. Scegli un anno e trova i tuoi viaggi.',
    '<b>Salva un viaggio in GPX e importalo.</b> Premi Salva come GPX, poi tocca Importa nella scheda Viaggi di Traceata. Le foto scattate durante il viaggio si aggiungono sulla mappa. Il percorso è dettagliato solo quanto ciò che ha registrato Timeline.',
  ],
  faqs,
  sources: [
    {
      label: 'Guida di Google Maps: gestire la Timeline di Google Maps (iPhone e iPad)',
      url: 'https://support.google.com/maps/answer/6258979?hl=en&co=GENIE.Platform%3DiOS',
    },
    {
      label: 'Google Maps sull’App Store, con la privacy dell’app',
      url: 'https://apps.apple.com/us/app/google-maps/id585027354',
    },
  ],
  features: {
    chosen: {
      alt: 'La pagina di un viaggio in Traceata: una nota in stile scritto a mano, That was an epic 3-day adventure!, sopra foto di binari scattate alle 11:57 AM',
      heading: 'I tuoi viaggi, non ogni tuo spostamento',
      paragraphs: [
        'La maggior parte delle giornate non ha bisogno di essere registrata. Quelle che lo meritano valgono più di una linea su una mappa. Premi Registra quando parti e Traceata conserva il percorso, mette le foto dove le hai scattate e salva le tue note accanto a loro.',
      ],
      more: '<a href="/private-trip-journal/">Cosa significa privato in Traceata →</a>',
    },
    holiday: {
      alt: 'La pagina del viaggio in Montenegro scorsa fino alle foto: la costa vista dalla strada di montagna e l’auto parcheggiata in una curva sotto una parete di roccia',
      heading: 'Premi Registra una volta per tutta la vacanza',
      paragraphs: [
        'Scegli Avventura di più giorni e il viaggio viene registrato come uno solo, per giorni o settimane. Smette di usare la posizione quando resti fermo, per risparmiare batteria. Tocca Termina l’ultima sera e la vacanza è un’unica pagina. <a href="/blog/multi-day-adventure/">Come funzionano i viaggi di più giorni →</a>',
      ],
    },
  },
};

export default copy;
