import type { GpxViewerCopy } from './en';

const copy: GpxViewerCopy = {
  title: 'Visualizzatore ed editor GPX gratis, senza upload | Traceata',
  description:
    'Guarda un file GPX sulla mappa con i suoi dati, poi taglialo, nascondi casa tua o uniscilo ad altri file. Gratis, e non viene caricato nulla.',

  faqs: [
    {
      q: 'Il mio file GPX viene caricato da qualche parte?',
      a: 'No. Il file viene letto dal tuo browser, sul tuo dispositivo. Non viene mai caricato, salvato o inviato altrove, e quando chiudi la pagina non resta nulla. L’unica cosa che la pagina scarica è lo sfondo della mappa, da OpenFreeMap.',
    },
    {
      q: 'Costa qualcosa o serve un account?',
      a: 'No. Il visualizzatore GPX è gratuito, non richiede un account e non ha limiti al numero di file che apri. Aprire un altro file sostituisce semplicemente quello sullo schermo.',
    },
    {
      q: 'Funziona su iPhone?',
      a: 'Sì. Tocca Scegli un file GPX e prendilo da File, iCloud Drive o dalla cartella in cui l’hai salvato da Mail o AirDrop. Usa due dita per spostare la mappa, così con un dito scorri ancora la pagina.',
    },
    {
      q: 'Perché il dislivello è più basso che in un’altra app?',
      a: 'Ogni app leviga la quota in modo diverso. Questo visualizzatore calcola salita e discesa come fa l’app Traceata: somma le variazioni tra i punti e ignora quelle inferiori a 3 metri, così filtra il rumore del GPS.',
    },
    {
      q: 'Perché non vedo tempo e velocità?',
      a: 'Tempo e velocità richiedono un orario su ogni punto. I file creati con strumenti di pianificazione o generatori di percorsi spesso hanno solo le posizioni, quindi il visualizzatore mostra distanza e quota e tralascia tempo e velocità.',
    },
    {
      q: 'Posso modificare un file GPX qui?',
      a: 'Sì. La scheda Taglia accorcia l’inizio e la fine della traccia, nasconde tutto ciò che è vicino a casa tua o al punto in cui hai finito e rimuove gli orari o i dati sulla frequenza cardiaca. La scheda Pulisci elimina i picchi GPS e gli ammassi di punti delle soste lunghe e può ridurre la traccia entro un limite di punti. La scheda Dividi spezza una traccia lunga in giorni, tappe o parti uguali. La scheda Foto colloca le tue foto sulla traccia in base all’orario e può aggiungerle come punti di passaggio. Ogni modifica si può annullare, e Scarica GPX salva il risultato in un nuovo file.',
    },
    {
      q: 'Posso creare un video della mia traccia?',
      a: 'Sì. La scheda Video trasforma la traccia in un MP4 in cui il percorso si disegna da solo sulla mappa, mentre distanza, tempo e dislivello salgono. Viene creato nel tuo browser e non viene caricato nulla.',
    },
    {
      q: 'Posso vedere le mie foto sulla traccia?',
      a: 'Sì. Aggiungi foto JPEG nella scheda Foto. Ognuna viene collocata dove ti trovavi quando l’hai scattata, abbinata in base all’orario, come fa l’app Traceata. Le tue foto non vengono caricate né modificate.',
    },
    {
      q: 'Posso unire file GPX qui?',
      a: 'Sì. Trascina più file insieme, oppure aprine uno e usa la scheda Unisci per aggiungere gli altri. Vengono messi in ordine di tempo, scegli tu come collegarli, e Scarica GPX salva l’intero viaggio in un unico file.',
    },
    {
      q: 'Il file originale viene modificato?',
      a: 'No. Nel tuo file non viene mai riscritto nulla. Scarica GPX salva una nuova copia, e quello che hai aperto resta esattamente com’era.',
    },
    {
      q: 'Può aprire file KML, FIT o TCX?',
      a: 'Sì per KML, KMZ, GeoJSON, TCX e CSV: si aprono come un GPX, ed Esporta li salva in un altro formato. FIT non è ancora supportato; l’app Traceata su iPhone importa i file FIT.',
    },
    {
      q: 'Quanto può essere grande il file?',
      a: 'Fino a 100 MB, lo stesso limite dell’app Traceata. Un’escursione di un giorno si apre subito; i file con settimane di punti possono richiedere qualche secondo su un telefono.',
    },
  ],

  og: {
    title: 'Visualizzatore GPX gratis: la tua traccia sulla mappa, mai caricata',
    description:
      'Trascina un file GPX per vedere percorso, distanza, tempo, velocità, dislivello e quota. Tutto avviene nel tuo browser.',
  },
  tool: {
    name: 'Visualizzatore ed editor GPX di Traceata',
    requirements: 'Richiede un browser con WebGL per la mappa',
  },
  steps: [
    {
      title: 'Scegli il file.',
      body: 'Trascina un file .gpx nel riquadro qui sopra, oppure sceglilo (si aprono anche KML, KMZ, GeoJSON, TCX e CSV). Su iPhone si apre da File, quindi funzionano i file GPX salvati da Mail, AirDrop o iCloud Drive.',
    },
    {
      title: 'Guardalo sulla mappa.',
      body: 'Ogni traccia e ogni percorso ha il suo colore, con i percorsi tratteggiati. Il segnaposto tondo è la partenza e la bandierina l’arrivo. Tocca lo spillo di un punto di passaggio per leggerne il nome e la nota.',
    },
    {
      title: 'Leggi il pannello.',
      body: 'Distanza, tempo, velocità, dislivello e il punto più alto e più basso sono nel pannello informazioni. Su un telefono, trascinalo in alto per vedere di più, o in basso per vedere più mappa. Scorri lungo i grafici di velocità e quota per vedere dove si è svolta ogni parte del viaggio.',
    },
    {
      title: 'Modificalo, se serve.',
      body: 'Usa le schede in cima al pannello per tagliare il file, eliminare i picchi GPS, dividerlo in giorni o tappe, unirlo ad altri o esportarlo in KML, GeoJSON, TCX o CSV. Ogni modifica si può annullare, e Scarica GPX salva il risultato.',
    },
    {
      title: 'Apri il prossimo.',
      body: 'Un nuovo file sostituisce quello sullo schermo. Per unire più file, invece, trascinali insieme o usa la scheda Unisci, oppure aggiungi le tue foto per vederle sul percorso. Non viene salvato nulla.',
    },
  ],
  privacy: [
    'La maggior parte dei visualizzatori GPX online carica il tuo file sul proprio server per disegnarlo. Questo no: il file viene letto dal tuo browser, sul tuo dispositivo, e sparisce quando chiudi la pagina. Nessun account, nessun cookie, nessuna copia conservata.',
    'Per disegnare strade e rilievi, il tuo browser scarica le tessere della mappa da <a href="https://openfreemap.org/">OpenFreeMap</a>. Come per qualsiasi sito, il server delle tessere vede il tuo indirizzo IP e la zona della mappa che stai guardando, ma mai la tua traccia.',
  ],
  app: {
    heading: 'Conserva i tuoi viaggi insieme alle foto',
    body: 'Traceata, la nostra app per iPhone, importa file GPX, KML e FIT e gli allenamenti di Apple Health (<a href="/blog/import-gpx-fit-apple-health/">come importare i vecchi viaggi</a>), e mette sul percorso le foto che hai scattato. Come questo visualizzatore, tiene tutto sul tuo dispositivo.',
  },
  kicker: 'Visualizzatore ed editor GPX gratuito',
  heading: 'Guarda e modifica un file GPX, senza caricarlo.',
  dek: 'Trascina un file GPX per vedere il percorso, i suoi dati e i grafici, poi taglialo, nascondi dove abiti e scarica una copia pulita. Il file viene letto qui, nel tuo browser, e non lascia mai il tuo dispositivo.',
  toolLabel: 'Area di lavoro GPX',
  howToHeading: 'Come visualizzare un file GPX',
  reference: {
    heading: 'Cosa significano i numeri',
    intro:
      'Il visualizzatore calcola ogni numero come fa l’app Traceata quando importa un GPX, così un file mostra gli stessi valori qui e nell’app. Tutte le tracce, i segmenti e i percorsi del file contano come un unico viaggio.',
    rows: [
      {
        label: 'Distanza',
        body: 'La distanza tra ogni coppia di punti, misurata sulla superficie terrestre, sommata.',
      },
      { label: 'Tempo', body: 'Dall’orario del primo punto a quello dell’ultimo. Serve un orario su ogni punto.' },
      { label: 'Velocità media', body: 'La distanza divisa per il tempo.' },
      {
        label: 'Velocità massima',
        body: 'Il tratto più veloce di 5–10 secondi, dopo aver scartato i salti del GPS, così un solo punto sbagliato non può mostrare 300 km/h.',
      },
      {
        label: 'Salita e discesa',
        body: 'I saliscendi tra i punti, ignorando le variazioni sotto i 3 metri, che sono per lo più rumore del GPS.',
      },
      { label: 'Punto più alto e più basso', body: 'La quota massima e minima nel file.' },
      {
        label: 'Sovrapposizione sulla mappa',
        body: 'Colora il percorso in base alla velocità (da veloce a fermo, su una scala per camminata, bici o auto) o alla quota. Servono orari o quote nel file.',
      },
    ],
  },
};

export default copy;
