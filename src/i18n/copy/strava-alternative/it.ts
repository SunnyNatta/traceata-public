// Words of the "Strava alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { StravaAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Esiste un’alternativa a Strava senza account?',
    a: 'Traceata registra escursioni, giri, corse e viaggi senza alcun account. Non ha server né feed: i tuoi viaggi restano sul tuo iPhone e nessuno li vede se non li invii tu.',
  },
  {
    q: 'Esiste un’alternativa a Strava senza funzioni social?',
    a: 'Sì. Traceata non ha follower, kudos, club né classifiche. È un diario privato: ogni viaggio è una pagina con il tuo percorso, le foto dove le hai scattate e le tue note.',
  },
  {
    q: 'Traceata può sostituire Strava per l’allenamento?',
    a: 'No. Traceata mostra distanza, tempo, velocità e altitudine, ma non ha segmenti, punteggio di forma né analisi dell’allenamento. Se ti alleni con Strava, tienilo per quello e usa Traceata per i viaggi che vuoi ricordare.',
  },
  {
    q: 'Posso spostare le mie attività da Strava a Traceata?',
    a: 'Sì. Sul sito di Strava puoi esportare una singola attività in GPX, oppure scaricare l’intero account dalle Impostazioni. Importa i file in Traceata dalla scheda Viaggi. Le attività registrate con un Apple Watch possono invece arrivare direttamente da Apple Health.',
  },
  {
    q: 'Posso creare un video di un’attività con le mie foto?',
    a: 'Sì. Ogni viaggio in Traceata può diventare un breve video in cui il percorso si disegna da solo e le tue foto compaiono dove le hai scattate. Viene creato sul tuo iPhone, senza upload.',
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

const copy: StravaAlternativeCopy = {
  title: 'Alternativa privata a Strava: niente account né feed | Traceata',
  description:
    'Vuoi un’alternativa a Strava senza feed social? Traceata registra escursioni, giri e viaggi e li conserva sul tuo iPhone. Niente account né abbonamento.',
  og: {
    title: 'Un’alternativa privata a Strava: niente account, niente feed',
    description:
      'Registra escursioni, giri e viaggi solo per te. Foto sul percorso, video creati sul tuo iPhone, nulla caricato online.',
  },
  kicker: 'Alternativa a Strava',
  h1: 'Un’alternativa privata a Strava, per i viaggi che tieni per te.',
  dek: 'Traceata registra le tue escursioni, i tuoi giri, le tue corse e i tuoi viaggi, e conserva ognuno come una pagina da rileggere: il percorso, le foto dove le hai scattate e le tue note. Niente account, niente follower, niente feed. Tutto resta sul tuo iPhone.',
  checked: 'dicembre 2026',
  strengths: [
    'Un social network per sportivi: follower, kudos, club e attività di gruppo.',
    'Segmenti e classifiche.',
    'Allenamento: la tua forma nel tempo, obiettivi e analisi degli allenamenti.',
    'Percorsi creati per te e mappe offline (abbonamento Strava).',
    'Attività da molti orologi e ciclocomputer, e un’app per Android.',
  ],
  rows: [
    {
      label: 'Account',
      other: 'Un account Strava; le tue attività e le tue foto sono conservate da Strava',
      traceata: 'Nessuno, mai',
    },
    {
      label: 'Chi vede le tue attività',
      other:
        'Tutti, Follower o Solo tu, per ogni attività; la visibilità della mappa può nascondere dove parti e arrivi',
      traceata: 'Solo tu. Non viene condiviso nulla se non lo invii tu',
    },
    {
      label: 'Dati collegati a te (dettagli sulla privacy dell’App Store)',
      other:
        'Salute e fitness, posizione, nome ed email, contatti, foto e video, acquisti, cronologia delle ricerche, identificatori, utilizzo e diagnostica',
      traceata: 'Nessuno: Traceata non ha server e non raccoglie nulla',
    },
    {
      label: 'Dati usati per tracciarti (dettagli sulla privacy dell’App Store)',
      other: 'Acquisti e identificatori',
      traceata: 'Nessuno',
    },
    {
      label: 'Esportazione',
      other: 'GPX per ogni attività, o l’intero account, dal sito di Strava',
      traceata: 'GPX, KML o FIT dall’app, e un backup completo in un file che conservi tu',
    },
    {
      label: 'Prezzo',
      other:
        'Gratis, con un abbonamento Strava per percorsi, mappe offline, classifiche dei segmenti e analisi dell’allenamento',
      traceata: '5 viaggi gratis, o paghi una volta sola',
    },
  ],
  moveSteps: [
    '<b>Scegli i tuoi preferiti, o prendi tutto.</b> Sul sito di Strava, apri un’attività e scegli Esporta GPX dal suo menu. Per tutta la cronologia, vai in Impostazioni, poi Il mio account, e richiedi il download del tuo account; Strava ti invia un link via email. Per dare prima un’occhiata a un file, aprilo nel <a href="/gpx-viewer/">visualizzatore GPX</a> gratuito.',
    '<b>Importa in Traceata.</b> Tocca Importa nella scheda Viaggi e scegli i file, oppure aprili da File, Mail o AirDrop. Se un file termina con .gz, decomprimilo prima. Senza lo sblocco Traceata conserva 5 viaggi, quindi inizia da quelli che contano. <a href="/blog/import-gpx-fit-apple-health/">Di più sulle importazioni</a>.',
    '<b>Oppure passa direttamente da Apple Health.</b> Gli allenamenti di un Apple Watch possono arrivare da Apple Health, senza alcun file. <a href="/blog/import-gpx-fit-apple-health/">I percorsi di Apple Health con le tue foto</a>.',
  ],
  faqs,
  sources: [
    {
      label: 'Strava sull’App Store, con la privacy dell’app',
      url: 'https://apps.apple.com/us/app/strava-run-bike-walk/id426826309',
    },
    {
      label: 'Assistenza Strava: esportare i tuoi dati ed esportazione in blocco',
      url: 'https://support.strava.com/hc/en-us/articles/216918437-Exporting-your-Data-and-Bulk-Export',
    },
    {
      label: 'Assistenza Strava: controlli della privacy delle attività',
      url: 'https://support.strava.com/en-us/articles/15401987-how-do-my-activity-privacy-controls-work-on-strava',
    },
    {
      label: 'Assistenza Strava: visibilità della mappa',
      url: 'https://support.strava.com/en-us/articles/15402012-how-do-i-edit-my-map-visibility-on-strava',
    },
    {
      label: 'Abbonamento Strava',
      url: 'https://www.strava.com/subscribe',
    },
  ],
  features: {
    journal: {
      alt: 'La pagina di un viaggio letta come un diario: un capitolo con due persone a braccia alzate su una distesa di sale e altre 14 foto',
      heading: 'Un diario, non un feed',
      paragraphs: [
        'Strava è fatta per condividere. Traceata è fatta per ricordare. Ogni viaggio è una pagina da rileggere anche dopo anni: il percorso su una mappa, le foto scattate lungo la strada dove le hai scattate, le tue note e la giornata tappa per tappa. Nessun altro la vede, e non c’è nessun pubblico per cui registrare.',
        'Pianifichi il prossimo? <a href="/hiking-time-calculator/">Stima il tempo della tua escursione</a> nel browser, gratis e senza account.',
      ],
      more: '<a href="/private-trip-journal/">Cosa significa privato in Traceata →</a>',
    },
    video: {
      alt: 'Foto selezionate per il video di un viaggio, scelte per te, con il suggerimento Tocca per rimuovere, tieni premuto per vedere',
      heading: 'Il tuo viaggio in un video, creato sul telefono',
      paragraphs: [
        'Trasforma un’escursione o un giro in un breve filmato: il percorso si disegna da solo sulla mappa e le tue foto compaiono dove le hai scattate. Traceata sceglie le foto e crea il video sul tuo iPhone. Condividilo, se vuoi; non viene caricato nulla se non lo fai tu. <a href="/trip-video/">Come funzionano i video dei viaggi →</a>',
      ],
    },
  },
};

export default copy;
