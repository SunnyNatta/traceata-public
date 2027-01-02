import type { Faq } from '../../../site';
import type { PrivateTripJournalCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Esiste un’app di diario di viaggio che funziona senza account?',
    a: 'Sì. Traceata non ha account di nessun tipo. La apri e ti trovi su Registra. Non c’è nulla a cui iscriversi, nessuna email e nessuna password.',
  },
  {
    q: 'Dove vengono salvati i miei viaggi?',
    a: 'Solo sul tuo iPhone, nello spazio privato dell’app: tracce, note, titoli, luoghi salvati e viaggi importati da Apple Health. Traceata non ha server, quindi non riceve mai i tuoi viaggi. Se fai il backup del tuo iPhone su iCloud o su un computer, i dati dell’app sono in quel backup come quelli di qualsiasi altra app.',
  },
  {
    q: 'Traceata carica o copia le mie foto?',
    a: 'No. Le tue foto restano nella tua libreria di Foto. Traceata le legge sul posto, sul tuo iPhone, per mostrarti quelle scattate durante un viaggio, nel punto in cui sono state scattate.',
  },
  {
    q: 'Funziona offline?',
    a: 'La registrazione usa il GPS del tuo iPhone, e i tuoi viaggi, le note e le statistiche restano sul telefono, quindi non c’è nessun account o server da raggiungere. Le immagini della mappa vengono caricate da Apple Maps.',
  },
  {
    q: 'Posso registrare un viaggio senza scaricare la batteria?',
    a: 'Per un’escursione, un giro in bici o in moto o una pagaiata, Traceata tiene il GPS sempre attivo per un percorso dettagliato. Per un viaggio di giorni o settimane, un’Avventura di più giorni registra un percorso più approssimativo e smette di usare la posizione finché resti nello stesso posto. È pensata per consumare circa il 5% di batteria al giorno quando resti quasi sempre fermo.',
  },
  {
    q: 'Posso riavere i miei viaggi fuori dall’app?',
    a: 'Sì. Traceata usa formati aperti: puoi esportare i viaggi in GPX, KML o FIT e importare tracce da altre app, dispositivi e Apple Health. Le esportazioni avvengono solo quando le tocchi.',
  },
  {
    q: 'Posso comunque condividere un viaggio?',
    a: 'Se vuoi, sì. Trasforma un viaggio in un video o in una serie di foto e mandalo dove preferisci. Il tuo viaggio non viene caricato se non lo condividi, e non c’è nessun feed o profilo pubblico.',
  },
  {
    q: 'Quanto costa?',
    a: 'Il download è gratuito e puoi conservare fino a 5 viaggi gratis, per sempre. Viaggi illimitati, video dei viaggi e serie di foto completi arrivano con un unico pagamento; App Store mostra il prezzo nella tua valuta. Nessun abbonamento.',
  },
];

const copy: PrivateTripJournalCopy = {
  title: 'Diario di viaggio privato e GPS logger per iPhone | Traceata',
  description:
    'Un diario di viaggio che puoi leggere solo tu: percorso, foto e note sul tuo iPhone. Niente account, cloud o feed. Registra ogni viaggio e fanne un video.',
  faqs,
  video: {
    name: 'Un video di viaggio di Traceata',
    description:
      'Un viaggio da un diario di viaggio privato, riprodotto come video: il percorso si disegna da solo e le foto compaiono dove sono state scattate.',
  },
  og: {
    title: 'Un diario di viaggio privato: i tuoi viaggi, solo sul tuo iPhone',
    description:
      'Percorso, foto e note in una pagina, senza account, senza cloud e senza feed. Trasforma qualsiasi viaggio in un video o in una serie di foto.',
  },
  kicker: 'Diario di viaggio privato',
  heading: 'Un diario di viaggio che puoi leggere solo tu.',
  dek: 'Traceata registra dove sei andato e conserva ogni viaggio come una pagina di diario: il percorso, le tue foto e note dove sono nate, e i numeri. Tutto vive sul tuo iPhone. Non c’è nessun account, nessun cloud e nessun feed, perché Traceata non ha alcun server.',
  fine: 'Conserva fino a 5 viaggi gratis.',
  private: {
    heading: 'Cosa significa «privato» qui',
    intro:
      'Molte app dicono privato e intendono «profilo privato». Traceata intende che dall’altra parte non c’è nessuno.',
    points: [
      {
        title: 'Nessun account.',
        body: 'Nessuna email, nessuna password, nessuna schermata di registrazione. Apri l’app e sei su Registra.',
      },
      {
        title: 'Nessun server.',
        body: 'I tuoi percorsi, le note, i luoghi e gli allenamenti importati sono salvati solo sul tuo iPhone. Non possiamo vederli, venderli o perderli, perché non li abbiamo mai.',
      },
      {
        title: 'Nessuna copia delle tue foto.',
        body: 'Restano nella tua libreria di Foto e vengono lette sul posto per mostrarle nel viaggio.',
      },
      {
        title: 'Nessun feed.',
        body: 'Niente follower, like o profilo pubblico. Condividi un viaggio solo quando lo decidi tu.',
      },
      {
        title: 'Nessuna analisi e nessuna pubblicità nell’app.',
        body: '<a href="/privacy/">L’informativa sulla privacy</a> è breve di proposito.',
      },
    ],
  },
  journal: {
    heading: 'Ogni viaggio diventa una pagina da rileggere',
    body: 'Quando finisci, il viaggio diventa una pagina di diario: il percorso su una mappa, colorato in base alla velocità, con distanza, tempo e altitudine. Le foto e le note stanno dove sono nate, e la giornata si svolge tappa dopo tappa, come in un diario. Niente tag: Traceata trova le foto in base a quando e dove le hai scattate.',
    more: 'Guarda una vera pagina di viaggio →',
    alt: 'Una pagina di viaggio letta come un diario: un capitolo delle 1:30 PM con due persone a braccia alzate su un deserto di sale e altre 14 foto, seguito dal capitolo successivo',
  },
  log: {
    heading: 'Anche un GPS logger privato per i viaggi',
    body: 'Escursione, bici, moto, pagaia, auto, vela o un viaggio in treno guardando dal finestrino: premi Registra e metti via il telefono. Traceata continua a registrare in background, anche dietro la tua app di navigazione. Parti per più tempo? Un’<a href="/blog/multi-day-adventure/">Avventura di più giorni</a> tiene giorni o settimane come un unico viaggio, con circa il 5% di batteria al giorno finché resti nello stesso posto. Le vecchie tracce entrano da <a href="/blog/import-gpx-fit-apple-health/">GPX, KML, FIT e Apple Health</a> ed escono di nuovo negli stessi formati aperti.',
    alt: 'Registrazione di notte: una mappa 3D con un banner di svolta, l’orario di arrivo e i pulsanti «Pause» e «Add note»',
  },
  share: {
    heading: 'Privato non vuol dire che non puoi condividere',
    body: 'Trasforma qualsiasi viaggio in un <a href="/trip-video/">video del viaggio</a>, in cui il percorso si disegna da solo e le tue foto compaiono dove le hai scattate, oppure in una serie di foto per una chat di gruppo. Entrambi vengono creati sul tuo iPhone. Decidi tu cosa esce dal telefono e dove va.',
    alts: [
      'Creazione di un video del viaggio: mappa o satellite, e quattro foto del viaggio scelte per te',
      'Una serie di foto: una copertina a collage con la mappa del percorso e le foto, e i pulsanti «Share» e «Save to Photos»',
    ],
  },
  faqHeading: 'Domande',
  more: {
    heading: 'Altro da Traceata',
    links: [
      { href: '/trip-video/', title: 'Video dei viaggi', text: 'Il tuo percorso e le tue foto in un breve filmato.' },
      {
        href: '/blog/multi-day-adventure/',
        title: 'Avventure di più giorni',
        text: 'Un solo viaggio per una settimana fuori, con poca batteria.',
      },
      {
        href: '/blog/import-gpx-fit-apple-health/',
        title: 'Porta i vecchi viaggi',
        text: 'GPX, KML, FIT e Apple Health.',
      },
    ],
  },
  cta: 'Gratis su App Store. Conserva fino a 5 viaggi gratis, per sempre.',
};

export default copy;
