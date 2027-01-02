// Words of the "AllTrails alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { AllTrailsAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Esiste un’alternativa ad AllTrails senza account?',
    a: 'Traceata registra le tue escursioni senza alcun account. Non ha server né feed della community: le tue escursioni, foto e note restano sul tuo iPhone. Non ha un archivio di sentieri, quindi il sentiero lo porti tu o pianifichi tu il percorso.',
  },
  {
    q: 'Posso esportare gratis le mie escursioni da AllTrails?',
    a: 'Sì, dal sito di AllTrails. Il centro assistenza di AllTrails dice che gli iscritti possono esportare lì le proprie attività in diversi formati di file. L’esportazione dall’app mobile, e quella di sentieri verificati o percorsi personalizzati, richiede AllTrails Plus o Peak.',
  },
  {
    q: 'Come sposto le mie escursioni di AllTrails in Traceata?',
    a: 'Sul sito di AllTrails, apri il tuo profilo, vai in Attività, apri un’escursione e scegli Scarica percorso dal suo menu. Scegli GPX Track, poi importa il file in Traceata dalla scheda Viaggi.',
  },
  {
    q: 'Traceata trova sentieri vicino a me?',
    a: 'No. Traceata non ha un archivio di sentieri, recensioni né condizioni dei sentieri. Usa AllTrails, il sito di un parco o una guida per scegliere il sentiero, e Traceata per registrare la giornata e ricordarla.',
  },
  {
    q: 'Posso seguire un sentiero in Traceata?',
    a: 'Sì, se lo hai come file GPX, KML o FIT; oppure puoi impostare i punti da cui vuoi passare e Traceata calcola un percorso a piedi con Apple Maps. Seguilo mentre registri; una volta calcolato il percorso, la navigazione funziona anche offline.',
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

const copy: AllTrailsAlternativeCopy = {
  title: 'Alternativa ad AllTrails, privata e senza account | Traceata',
  description:
    'Cerchi un’alternativa ad AllTrails per le tue escursioni? Traceata le registra sul tuo iPhone, con foto sul percorso ed esportazione GPX gratis. Nessun account.',
  og: {
    title: 'Un’alternativa privata ad AllTrails per le escursioni che conservi',
    description:
      'Registra le tue escursioni senza account. Foto sul percorso, importazione ed esportazione GPX gratis, tutto sul tuo iPhone.',
  },
  kicker: 'Alternativa ad AllTrails',
  h1: 'Un’alternativa privata ad AllTrails per le escursioni che vuoi ricordare.',
  dek: 'AllTrails ti aiuta a trovare un sentiero. Traceata conserva la giornata che ci hai passato: il percorso, le foto dove le hai scattate, le tue note e la salita. Non c’è nessun account né abbonamento, e tutto resta sul tuo iPhone.',
  checked: 'dicembre 2026',
  strengths: [
    'Trovare un sentiero: oltre 500.000, con recensioni, foto e condizioni da altri escursionisti.',
    'Mappe offline di sentieri e zone, avvisi di svolta sbagliata e condivisione dal vivo con amici e familiari (Plus o Peak).',
    'Un costruttore di percorsi avanzato (Peak) e mappe di calore della community (Plus o Peak).',
    'Invio dei percorsi agli orologi Garmin e COROS (Plus o Peak).',
    'Un’app per Android e il supporto per Wear OS.',
  ],
  rows: [
    {
      label: 'Pensato per',
      other: 'Trovare sentieri e orientarsi lungo il cammino',
      traceata: 'Registrare le tue escursioni e rileggerle',
    },
    {
      label: 'Account',
      other: 'Un account AllTrails per conservare ed esportare le tue attività',
      traceata: 'Nessuno, mai',
    },
    {
      label: 'Chi vede le tue escursioni',
      other: 'Scegli un’impostazione di privacy per ogni attività, per esempio follower o Solo io',
      traceata: 'Solo tu. Non viene condiviso nulla se non lo invii tu',
    },
    {
      label: 'Dati collegati a te (dettagli sulla privacy dell’App Store)',
      other: 'Posizione, informazioni di contatto, contatti, identificatori, dati di utilizzo e diagnostica',
      traceata: 'Nessuno: Traceata non ha server e non raccoglie nulla',
    },
    {
      label: 'Esportare le tue escursioni',
      other: 'Gratis sul sito; nell’app mobile con Plus o Peak',
      traceata: 'Gratis nell’app: GPX, KML o FIT',
    },
    {
      label: 'Esportare un sentiero o un percorso pianificato',
      other: 'Plus o Peak, fino a 10 file in 24 ore e 50 in 7 giorni',
      traceata: 'Nessun archivio di sentieri. Importa un file di sentiero che hai già e seguilo',
    },
    {
      label: 'Prezzo',
      other: 'Gratis con pubblicità occasionale, o un abbonamento annuale Plus o Peak',
      traceata: '5 viaggi gratis, o paghi una volta sola',
    },
  ],
  moveSteps: [
    '<b>Scarica le tue escursioni dal sito di AllTrails.</b> Da un computer, accedi, apri il tuo profilo e vai in Attività. Apri un’escursione, scegli Scarica percorso dal menu con i tre puntini e scegli GPX Track. È gratis per le tue attività. Per dare prima un’occhiata a un file, aprilo nel <a href="/gpx-viewer/">visualizzatore GPX</a> gratuito.',
    '<b>Importa in Traceata.</b> Tocca Importa nella scheda Viaggi e scegli i file, oppure aprili da File, Mail o AirDrop. Se un file contiene gli orari, le foto scattate durante l’escursione si aggiungono sulla mappa. Senza lo sblocco Traceata conserva 5 viaggi, quindi inizia dai tuoi preferiti. <a href="/blog/import-gpx-fit-apple-health/">Di più sulle importazioni</a>.',
    '<b>Registrata con un Apple Watch?</b> Se l’escursione è un allenamento in Apple Health, importala da lì, senza alcun file.',
  ],
  faqs,
  sources: [
    {
      label: 'Assistenza AllTrails: scaricare ed esportare file',
      url: 'https://support.alltrails.com/hc/en-us/articles/37230403315476-Downloading-and-exporting-files-from-AllTrails',
    },
    {
      label: 'Assistenza AllTrails: i vantaggi dell’abbonamento premium',
      url: 'https://support.alltrails.com/hc/en-us/articles/43589223010708-The-benefits-of-AllTrails-premium-membership',
    },
    {
      label: 'Assistenza AllTrails: chi può vedere le foto che carico',
      url: 'https://support.alltrails.com/hc/en-us/articles/4409891648148-Who-can-see-my-uploaded-photos',
    },
    {
      label: 'AllTrails sull’App Store, con la privacy dell’app',
      url: 'https://apps.apple.com/us/app/alltrails-hike-bike-run/id405075943',
    },
  ],
  features: {
    after: {
      alt: 'L’escursione a Machu Picchu letta come un diario: un capitolo alle 12:54 PM con le terrazze inca che scendono verso la valle e una foto scattata tra le rovine',
      heading: 'Per il dopo sentiero',
      paragraphs: [
        'Un’escursione finita diventa una pagina da rileggere: il percorso su una mappa, le foto scattate lungo la strada dove le hai scattate, le tue note e la giornata tappa per tappa. Non c’è niente da recensire e nessuno da seguire.',
        'Ne stai pianificando una? <a href="/hiking-time-calculator/">Stima il tempo della tua escursione</a> nel browser, gratis e senza account.',
      ],
      more: '<a href="/hiking-journal/">Come funziona Traceata per l’escursionismo →</a>',
    },
    both: {
      alt: 'Il profilo altimetrico dell’escursione, da 2.384 m fino a circa 2.000 m in 6 km, sopra la foto di un lama davanti alle rovine',
      heading: 'Puoi usarli entrambi',
      paragraphs: [
        'Scegli il sentiero in AllTrails, poi premi Registra in Traceata e metti via il telefono. Continua a registrare in background, anche con un’altra app sullo schermo. Dopo, salita, distanza e foto sono sul tuo telefono, e puoi esportare la traccia quando vuoi.',
      ],
    },
  },
};

export default copy;
