import type { PolicyBlock, PrivacyCopy } from './en';

const blocks: PolicyBlock[] = [
  { kind: 'h2', text: 'Non raccogliamo nulla' },
  {
    kind: 'p',
    html: 'L’app Traceata non ha account, server, strumenti di analisi né pubblicità. Non riceviamo, conserviamo né trattiamo alcun dato della tua app. Non c’è nulla che possa essere violato, venduto o richiesto da un’autorità giudiziaria. Semplicemente, non lo abbiamo.',
  },
  { kind: 'h2', text: 'Cosa resta sul tuo iPhone' },
  {
    kind: 'p',
    html: 'Le tracce registrate, le note e i titoli dei viaggi, i luoghi salvati, i viaggi importati da Apple Health e le impostazioni dell’app sono conservati solo sul tuo dispositivo, nello spazio privato dell’app.',
  },
  {
    kind: 'p',
    html: 'Traceata non copia, non importa e non conserva le tue foto e i tuoi video. Con il tuo permesso, usa il framework Foto di Apple per mostrare le foto e i video scattati nell’intervallo di tempo di un viaggio e per cercare nella tua libreria i viaggi passati. Le didascalie che scrivi in Traceata vengono salvate in quelle foto. Restano nella tua libreria di Foto: Traceata le legge sul tuo dispositivo e non le carica mai. Può scaricare un elemento dalle tue Foto di iCloud per mostrarlo.',
  },
  {
    kind: 'p',
    html: 'Se fai il backup del tuo iPhone, su iCloud o sul tuo computer, i dati dell’app sono inclusi in quel backup come quelli di qualsiasi altra app. Quel backup è tuo, cifrato, tra te e Apple. Noi non lo vediamo mai.',
  },
  { kind: 'h2', text: 'Posizione, movimento e notifiche' },
  {
    kind: 'p',
    html: '<b>Posizione.</b> Traceata usa la tua posizione per registrare i tuoi viaggi e per mostrare dove ti trovi sulla mappa. Mentre un viaggio è in registrazione, continua a registrare in background. Se imposti la posizione su Sempre, la registrazione prosegue in modo più affidabile con l’app chiusa, e un’Avventura di più giorni ne ha bisogno, perché registra per giorni. I tuoi viaggi sono conservati solo sul tuo iPhone e non ci vengono mai inviati. Alcune funzioni inviano posizioni ad Apple o a OpenStreetMap: vedi <a href="#what-leaves">Cosa esce dal tuo iPhone</a>.',
  },
  {
    kind: 'p',
    html: '<b>Movimento e fitness.</b> Traceata usa i dati di movimento per capire quando sei fermo, così un’Avventura di più giorni può smettere di usare la posizione e risparmiare batteria, e legge il barometro per registrare l’altitudine. I dati di movimento restano sul tuo iPhone e non vengono mai inviati da nessuna parte.',
  },
  {
    kind: 'p',
    html: '<b>Notifiche.</b> I promemoria, come il resoconto serale durante un’Avventura di più giorni, sono programmati dall’app sul tuo iPhone. Non c’è alcun server push, e nulla del tuo viaggio lascia il dispositivo per inviarli.',
  },
  { kind: 'h2', text: 'Cosa esce dal tuo iPhone', id: 'what-leaves' },
  {
    kind: 'p',
    html: 'Traceata non ha server, quindi nulla di tutto questo arriva a noi. Queste richieste vanno direttamente dal tuo iPhone al servizio indicato, che vede anche il tuo indirizzo IP, come qualsiasi server.',
  },
  {
    kind: 'ul',
    items: [
      '<b>Nomi dei luoghi.</b> Per dare un nome ai tuoi viaggi e ai luoghi che toccano, compresi i viaggi che importi da file o da Apple Health, Traceata invia una coordinata ad <a href="https://www.apple.com/legal/privacy/">Apple</a>. Questo avviene per i titoli dei viaggi, la storia del viaggio e il Diario, i PDF, i viaggi raccolti, le cartoline e i piani.',
      '<b>Viaggi dalle tue foto.</b> Dalla versione 1.5.0, Traceata può trovare i viaggi passati in base a quando e dove sono state scattate le tue foto. La ricerca avviene sul tuo iPhone. Per dare un nome a un viaggio trovato e ai suoi luoghi, ne invia le coordinate ad <a href="https://www.apple.com/legal/privacy/">Apple</a>. Le tue foto non vengono inviate.',
      '<b>Pianificazione, ricerca e ricalcolo del percorso.</b> Creare un percorso invia i suoi punti ad <a href="https://www.apple.com/legal/privacy/">Apple Maps</a>. Cercare un luogo invia le parole cercate e la zona della mappa. Se esci da un percorso che stai seguendo e viene creata una nuova strada per tornare, vengono inviati anche la tua posizione e un punto del percorso.',
      '<b>Segnali di stop.</b> Quando segui un percorso stradale o ciclabile, Traceata chiede a <a href="https://osmfoundation.org/wiki/Privacy_Policy">OpenStreetMap</a>, tramite overpass-api.de, i segnali di stop presenti nei riquadri della mappa (circa 2 km) che il percorso attraversa. Non invia la tua posizione, il tuo percorso né i tuoi viaggi, ma i riquadri mostrano più o meno dove passa il percorso. Il servizio vede anche la versione dell’app. I riquadri restano sul tuo iPhone per 30 giorni. Dati dei segnali di stop © contributori di OpenStreetMap.',
      '<b>Mappe.</b> Mostrare una mappa, o disegnarla in un video, un’immagine o un PDF, carica le immagini della mappa da <a href="https://www.apple.com/legal/privacy/">Apple Maps</a>, quindi Apple vede la zona.',
    ],
  },
  { kind: 'h2', text: 'Foto' },
  {
    kind: 'p',
    html: 'Con il tuo permesso, Traceata legge le foto della tua libreria di Foto sul tuo iPhone: per abbinarle all’intervallo di tempo di un viaggio e per cercare nella libreria i viaggi passati in base a quando e dove sono state scattate. Quando scrivi una didascalia, Traceata la salva in quella foto. Per mostrare un elemento conservato in Foto di iCloud, può scaricarlo dal tuo iCloud. Le foto non vengono copiate nell’app e non vengono mai caricate da Traceata.',
  },
  { kind: 'h2', text: 'Apple Health' },
  {
    kind: 'p',
    html: 'Se scegli di importare da Apple Health, Traceata chiede l’accesso in sola lettura ai tuoi allenamenti e ai loro percorsi GPS. Legge tipo, data, durata, distanza e percorso di ogni allenamento, così puoi vedere l’elenco dei tuoi allenamenti e salvare come viaggi quelli che hanno un percorso. Gli allenamenti senza percorso GPS non vengono salvati. Traceata non scrive mai nulla in Apple Health.',
  },
  {
    kind: 'p',
    html: 'Un viaggio salvato da un allenamento è conservato solo sul tuo iPhone, come qualsiasi altro viaggio. I tuoi dati di Salute non ci vengono mai inviati, non vengono venduti né usati per la pubblicità. Come per qualsiasi viaggio, per dare un nome a un viaggio salvato da un allenamento può essere inviata una coordinata ad Apple. Traceata non ha server.',
  },
  {
    kind: 'p',
    html: 'L’importazione automatica è facoltativa e resta disattivata finché non la attivi, un tipo di allenamento alla volta. Gli allenamenti passati vengono importati solo se lo scegli quando attivi un tipo. Una volta attivata, iOS può riattivare Traceata in background quando viene registrato un nuovo allenamento, così l’app può controllarlo e salvarlo come viaggio. Controlla solo mentre l’importazione automatica è attiva e solo per i tipi di allenamento che hai selezionato. Disattivare un tipo interrompe tutto questo per quel tipo e mantiene i viaggi che hai già.',
  },
  {
    kind: 'p',
    html: 'Puoi modificare o revocare l’accesso in qualsiasi momento nell’app Salute (il tuo profilo, poi App) o in Impostazioni di iOS, poi Salute, poi Accesso ai dati e dispositivi. Eliminare un viaggio in Traceata non modifica né elimina mai nulla in Apple Health.',
  },
  { kind: 'h2', text: 'Mappe' },
  {
    kind: 'p',
    html: 'Le immagini della mappa vengono caricate da Apple Maps e sono soggette all’<a href="https://www.apple.com/legal/privacy/">Informativa sulla privacy di Apple</a>. Traceata non carica le tracce che registri.',
  },
  { kind: 'h2', text: 'Dettatura, diagnostica e acquisti' },
  {
    kind: 'p',
    html: 'Dettare una nota usa il riconoscimento vocale sul tuo iPhone. Un file di diagnostica, senza posizioni né contenuti dei viaggi, lascia il tuo iPhone solo se lo invii tu. Gli acquisti sono gestiti da Apple; non riceviamo alcun dato di pagamento.',
  },
  { kind: 'h2', text: 'Condivisione' },
  {
    kind: 'p',
    html: 'Le esportazioni e il foglio di condivisione di iOS avvengono solo quando li tocchi. Una volta che condividi qualcosa, quella copia è regolata dalle condizioni del luogo in cui l’hai inviata.',
  },
  { kind: 'h2', text: 'Questo sito web' },
  {
    kind: 'p',
    html: 'Questo sito web (non l’app) usa Cloudflare Web Analytics per contare le visite in forma aggregata: quali pagine vengono viste, il sito di provenienza e il paese, il browser e il tipo di dispositivo. Questo strumento non usa cookie, non salva nulla sul tuo dispositivo e non traccia i singoli visitatori né ti segue da un sito all’altro. L’app Traceata non contiene strumenti di analisi di alcun tipo.',
  },
  {
    kind: 'p',
    html: 'Se scegli una lingua su questo sito web, salviamo la scelta nella memoria locale del tuo browser, così la prossima volta le pagine si aprono in quella lingua. Resta sul tuo dispositivo e non ci viene mai inviata. Puoi rimuoverla cancellando i dati di questo sito web nel browser.',
  },
  {
    kind: 'p',
    html: 'I link da questo sito web ad App Store indicano su che tipo di pagina si trovano, come uno strumento o il blog, oppure, nelle pagine tradotte, la lingua della pagina. Non dicono nulla su di te. Apple ci mostra solo dei totali: quanti download sono partiti da ogni tipo di pagina o lingua.',
  },
  {
    kind: 'p',
    html: 'Gli <a href="/tools/">strumenti gratuiti</a> di questo sito web leggono i tuoi file nel tuo browser. I file non vengono mai caricati, conservati o inviati a noi o a chiunque altro, e non resta nulla quando chiudi la pagina. Per disegnare una mappa, il tuo browser carica le tessere della mappa da OpenFreeMap, che vengono distribuite tramite Cloudflare. Queste richieste mostrano il tuo indirizzo IP e la zona della mappa che stai guardando, ma non i tuoi file. Lo strumento per la posizione delle foto carica le tessere della mappa solo quando apri la sua mappa. Lo strumento da GPX a video disegna la mappa nel video con le stesse tessere; il video viene creato sul tuo dispositivo e non viene mai caricato. Il poster dei viaggi disegna la sua mappa da sé, con i confini integrati nella pagina, quindi non carica tessere della mappa. Il visualizzatore della cronologia delle posizioni ricava sul tuo dispositivo dove abiti per trovare i viaggi; non lo mostra mai e non lo inserisce nei file. La sua mappa carica le tessere solo quando premi “Mostra su una mappa”. Il calcolatore delle ore di luce può usare la posizione del tuo dispositivo se glielo chiedi; la posizione resta sul tuo dispositivo. La sua mappa carica le tessere solo quando premi “Scegli su una mappa”.',
    id: 'map-tiles',
  },
  { kind: 'h2', text: 'Minori' },
  {
    kind: 'p',
    html: 'L’app Traceata non raccoglie consapevolmente dati da nessuno, compresi i minori di 13 anni, perché non raccoglie dati da nessuno.',
  },
  { kind: 'h2', text: 'Modifiche' },
  {
    kind: 'p',
    html: 'Se questa informativa dovesse cambiare, la versione aggiornata sarà pubblicata qui con una nuova data di entrata in vigore. Dato il modo in cui l’app è progettata, qualsiasi modifica servirebbe a descrivere qualcosa che abbiamo iniziato a fare, e che verrebbe descritto anche nell’app stessa.',
  },
  { kind: 'h2', text: 'Contatti' },
  {
    kind: 'p',
    html: 'Domande su questa informativa: <a href="mailto:support@traceata.com">support@traceata.com</a>',
  },
];

const copy: PrivacyCopy = {
  title: 'Informativa sulla privacy — Traceata',
  description: 'Traceata non raccoglie nulla. L’informativa sulla privacy completa dell’app Traceata per iOS.',
  heading: 'Informativa sulla privacy di Traceata',
  effective: '<b>Data di entrata in vigore:</b> {date}',
  summary:
    'Traceata è un diario di viaggio privato che conserva i tuoi viaggi sul tuo dispositivo. Non abbiamo server e non riceviamo nulla. Alcune funzioni hanno bisogno di Apple Maps o di OpenStreetMap, e questa pagina dice esattamente cosa viene inviato loro.',
  blocks,
};

export default copy;
