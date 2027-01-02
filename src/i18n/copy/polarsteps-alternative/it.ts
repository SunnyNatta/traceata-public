// Words of the "Polarsteps alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { PolarstepsAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Esiste un’alternativa a Polarsteps senza account?',
    a: 'Traceata tiene un diario di viaggio senza alcun account. Non ha server, follower né profilo pubblico: i tuoi viaggi, foto e note restano sul tuo iPhone, a meno che tu non li invii a qualcuno.',
  },
  {
    q: 'Posso esportare un viaggio di Polarsteps in GPX?',
    a: 'Il centro assistenza di Polarsteps non cita il GPX. Il download dei dati contiene le tue foto e dei file JSON, con le tue posizioni e il testo dei tuoi step.',
  },
  {
    q: 'Posso spostare i miei viaggi di Polarsteps in Traceata?',
    a: 'Non direttamente. Traceata apre file GPX, KML e FIT, mentre Polarsteps ti dà file JSON. Se hai registrato il viaggio anche con un orologio o con un’altra app, importa quella traccia, e le foto della tua libreria si aggiungono in base all’ora in cui sono state scattate.',
  },
  {
    q: 'La mia famiglia può seguire il mio viaggio dal vivo in Traceata?',
    a: 'No. Traceata non ha la condivisione dal vivo. Strada facendo puoi inviare un video, delle cartoline o una serie di foto con qualsiasi app. Se chi è a casa vuole seguire la tua mappa mentre viaggi, Polarsteps lo fa bene.',
  },
  {
    q: 'Traceata può registrare un viaggio di diverse settimane?',
    a: 'Sì. Scegli Avventura di più giorni e tocca Registra il primo giorno. Registra l’intero viaggio come uno solo ed è pensata per usare circa il 5% di batteria al giorno quando resti quasi sempre fermo. Conta come un solo viaggio.',
  },
  {
    q: 'Posso creare un libro del mio viaggio?',
    a: 'In PDF, sì. Riunisci i viaggi di una vacanza in un Viaggio, leggilo come un libro nell’app e condividilo in PDF in uno dei cinque stili, gratis. Traceata non stampa né spedisce libri. Polarsteps vende i Travel Book stampati.',
  },
  {
    q: 'Traceata è a pagamento?',
    a: 'Traceata si scarica gratis e puoi conservare gratis fino a 5 viaggi, per sempre. Un unico pagamento sblocca viaggi e video completi senza limiti. Non c’è nessun abbonamento, ed è solo per iPhone.',
  },
];

const copy: PolarstepsAlternativeCopy = {
  title: 'Alternativa a Polarsteps: diario di viaggio privato | Traceata',
  description:
    'Cerchi un’alternativa privata a Polarsteps? Traceata tiene il tuo diario di viaggio sull’iPhone: percorso, foto, note e libri PDF. Niente account né follower.',
  og: {
    title: 'Un’alternativa privata a Polarsteps: i tuoi viaggi, sul tuo iPhone',
    description:
      'Un diario di viaggio senza account e senza follower. Il tuo percorso, le tue foto e le tue note, sul tuo telefono.',
  },
  kicker: 'Alternativa a Polarsteps',
  h1: 'Un’alternativa privata a Polarsteps per i viaggi che tieni per te.',
  dek: 'Traceata registra il tuo viaggio e lo trasforma in un diario: il percorso, le foto dove le hai scattate e le tue note. Niente account, niente follower e niente profilo, e tutto resta sul tuo iPhone.',
  checked: 'dicembre 2026',
  strengths: [
    'Amici e familiari che seguono il tuo viaggio mentre accade, anche senza account.',
    'Travel Book stampati, con copertina rigida, consegnati a casa.',
    'Viaggiare insieme: più persone che contribuiscono allo stesso viaggio.',
    'Pianificazione: un pianificatore di itinerari e idee da altri viaggiatori.',
    'Un’app per Android e un sito web, con i tuoi viaggi su entrambi.',
  ],
  rows: [
    {
      label: 'Account',
      other: 'Un account Polarsteps; i tuoi viaggi sono conservati da Polarsteps',
      traceata: 'Nessuno, mai',
    },
    {
      label: 'Chi vede i tuoi viaggi',
      other:
        'Solo io, Follower o Tutti, per ogni viaggio. I nuovi viaggi partono come Follower, e approvi tu chi ti segue',
      traceata: 'Solo tu. Non viene condiviso nulla se non lo invii tu',
    },
    {
      label: 'Profilo pubblico',
      other: 'Nome, foto, città e paese di residenza possono essere trovati da altri; è consentito uno pseudonimo',
      traceata: 'Nessuno',
    },
    {
      label: 'Dati collegati a te (dettagli sulla privacy dell’App Store)',
      other:
        'Acquisti, informazioni finanziarie, posizione, informazioni di contatto, contatti, foto e video, cronologia delle ricerche, identificatori, utilizzo e diagnostica',
      traceata: 'Nessuno: Traceata non ha server e non raccoglie nulla',
    },
    {
      label: 'Dati usati per tracciarti (dettagli sulla privacy dell’App Store)',
      other: 'Acquisti, identificatori e dati di utilizzo',
      traceata: 'Nessuno',
    },
    {
      label: 'Come viene registrato il percorso',
      other: 'Su iPhone, soprattutto dai segnali Wi-Fi e della rete mobile, con circa il 4% di batteria al giorno',
      traceata:
        'GPS completo per un’escursione, un giro o un tragitto in auto; un percorso più leggero e approssimativo in un’Avventura di più giorni, circa il 5% al giorno quando resti quasi sempre fermo',
    },
    {
      label: 'Esportazione',
      other: 'Le tue foto e file JSON, tramite un link via email',
      traceata: 'GPX, KML o FIT dall’app, e un backup completo in un file che conservi tu',
    },
    {
      label: 'Libri',
      other: 'Travel Book stampati, venduti a copia',
      traceata: 'Libri PDF in cinque stili, gratis',
    },
    {
      label: 'Prezzo',
      other: 'Gratis, con un abbonamento Plus facoltativo per mappe 3D, statistiche extra e altro',
      traceata: '5 viaggi gratis, o paghi una volta sola',
    },
  ],
  moveHeading: 'Cosa puoi portare da Polarsteps',
  moveSteps: [
    '<b>Prima salva una copia dei tuoi dati.</b> In Polarsteps, apri Impostazioni, poi Account, e tocca Scarica i miei dati. Ricevi un’email con un link alle tue foto, alle tue posizioni e al testo dei tuoi step. Vale la pena averla, qualunque cosa tu decida.',
    '<b>Conosci il limite.</b> Le posizioni sono in un file JSON, e Traceata non apre i JSON. Importa GPX, KML e FIT, quindi un viaggio di Polarsteps non può arrivare così com’è.',
    '<b>Usa un’altra traccia, se ne hai una.</b> Un orologio, un ciclocomputer o un’altra app potrebbero aver registrato gli stessi giorni. Importa quel file, o l’allenamento da Apple Health, e le foto scattate in quei momenti si aggiungono sulla mappa. <a href="/blog/import-gpx-fit-apple-health/">Di più sulle importazioni</a>.',
    '<b>Oppure parti dal prossimo viaggio.</b> Lascia i vecchi dove sono e registra il prossimo in Traceata. <a href="/blog/multi-day-adventure/">Come registrare un viaggio di più giorni</a>.',
  ],
  faqs,
  sources: [
    {
      label: 'Assistenza Polarsteps: esportare una copia dei miei dati',
      url: 'https://support.polarsteps.com/hc/en-us/articles/24266264821138-How-can-I-export-a-copy-of-my-data',
    },
    {
      label: 'Assistenza Polarsteps: chi può vedere la mia posizione',
      url: 'https://support.polarsteps.com/hc/en-us/articles/38644843536018-Who-can-see-my-location-on-Polarsteps',
    },
    {
      label: 'Assistenza Polarsteps: quali parti del mio profilo sono pubbliche',
      url: 'https://support.polarsteps.com/hc/en-us/articles/38224904688786-Which-parts-of-my-profile-can-other-people-see-publicly',
    },
    {
      label: 'Assistenza Polarsteps: come funziona il Travel Tracker',
      url: 'https://support.polarsteps.com/hc/en-us/articles/24266585115026-How-does-the-Travel-Tracker-work-Does-it-use-GPS',
    },
    {
      label: 'Assistenza Polarsteps: quanta batteria usa l’app',
      url: 'https://support.polarsteps.com/hc/en-us/articles/24268094419474-How-much-battery-does-the-app-use',
    },
    {
      label: 'Assistenza Polarsteps: Polarsteps è gratis?',
      url: 'https://support.polarsteps.com/hc/en-us/articles/29003435822866-Is-Polarsteps-free',
    },
    {
      label: 'Polarsteps sull’App Store, con la privacy dell’app',
      url: 'https://apps.apple.com/us/app/polarsteps/id947925763',
    },
  ],
  features: {
    journal: {
      alt: 'La pagina di un viaggio letta come un diario: un capitolo con due persone a braccia alzate su una distesa di sale e altre 14 foto',
      heading: 'Scritto per te, non per i follower',
      paragraphs: [
        'Ogni viaggio è una pagina da rileggere anche dopo anni: il percorso su una mappa, le foto dove le hai scattate e le tue note. Le tue foto restano nella tua libreria Foto; Traceata le legge lì e non le carica mai.',
      ],
      more: '<a href="/private-trip-journal/">Cosa significa privato in Traceata →</a>',
    },
    book: {
      alt: 'Una pagina del PDF di un Viaggio nello stile Fotolibro: una grande foto che arriva ai bordi della pagina, sopra un capitolo e una piccola mappa',
      heading: 'Un libro di tutto il viaggio',
      paragraphs: [
        'Riunisci in un Viaggio i viaggi che vanno insieme e leggilo come un unico libro, con una copertina, una mappa e una parte per ogni viaggio. Condividilo in PDF in cinque stili: Fotolibro, Racconto, Rivista, Atlante o Album dei ricordi. Tutti e cinque sono gratis. <a href="/blog/traceata-1-4-journeys-pdf-looks-postcards/">Guarda i cinque stili →</a>',
      ],
    },
  },
};

export default copy;
