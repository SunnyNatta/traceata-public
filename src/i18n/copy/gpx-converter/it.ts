import type { GpxConverterCopy } from './en';

const copy: GpxConverterCopy = {
  title: 'Convertitore GPX: KML, KMZ, GeoJSON, TCX, CSV | Traceata',
  description:
    'Converti GPX in KML, KMZ, GeoJSON, TCX o CSV, e viceversa. Gratis, e il file viene convertito nel tuo browser: non viene mai caricato.',

  faqs: [
    {
      q: 'Il mio file viene caricato?',
      a: 'No. Il convertitore legge il file nel tuo browser, sul tuo dispositivo, e scrive lì anche il nuovo file. Non viene mai caricato, salvato o inviato altrove, e quando chiudi la pagina non resta nulla. L’unica cosa che la pagina scarica è lo sfondo della mappa, da OpenFreeMap.',
    },
    {
      q: 'Può convertire i file FIT?',
      a: 'Non ancora. FIT è un formato binario di Garmin e di altri produttori, e per leggerlo serve molto più codice che per gli altri formati. L’app Traceata su iPhone importa i file FIT, oltre a GPX e KML.',
    },
    {
      q: 'Perché sono spariti i colori del mio KML?',
      a: 'Un file KML può contenere colori, icone e cartelle, ma una traccia in GPX, GeoJSON, TCX o CSV non ha spazio per questi elementi, quindi il convertitore non li legge. Il KML scritto qui ha un solo stile di linea, oro, uguale per ogni traccia.',
    },
    {
      q: 'Come apro un CSV in Excel con gli accenti giusti?',
      a: 'Il CSV viene salvato in UTF-8 con un byte order mark, che Excel e Numbers usano per mostrare correttamente gli accenti. Aprilo con File, Apri, oppure trascinalo sull’app. Se Excel mostra ancora caratteri strani, usa Dati, Da testo/CSV e scegli UTF-8.',
    },
    {
      q: 'Cos’è un file KMZ?',
      a: 'Un KMZ è un file KML compresso in ZIP, spesso con icone o foto accanto. Google Earth li salva così. Il convertitore apre il KML contenuto, e salva il KMZ come ZIP con dentro solo un doc.kml.',
    },
    {
      q: 'Perché TCX è disattivato?',
      a: 'TCX è un formato per le attività e richiede un orario su ogni punto. Un percorso creato con uno strumento di pianificazione, o un file che ha perso gli orari, non ne ha, quindi TCX non è disponibile. GPX, KML, GeoJSON e CSV funzionano comunque.',
    },
  ],

  og: {
    title: 'Convertitore GPX: KML, KMZ, GeoJSON, TCX, CSV, senza caricare nulla',
    description:
      'Trascina un file GPS, controllalo sulla mappa e salvalo come GPX, KML, KMZ, GeoJSON, TCX o CSV. Tutto avviene nel tuo browser.',
  },
  tool: {
    name: 'Convertitore di file GPS di Traceata',
    requirements: 'Richiede un browser con WebGL per la mappa',
  },
  steps: [
    {
      title: 'Scegli il file.',
      body: 'GPX, KML, KMZ, GeoJSON, TCX o CSV; il formato viene riconosciuto in automatico.',
    },
    { title: 'Controlla la mappa.', body: 'Mostra ciò che è stato letto.' },
    { title: 'Scegli il nuovo formato.', body: 'Le note ti dicono cosa non viene trasferito.' },
    { title: 'Scarica.', body: 'Il nuovo file viene salvato sul tuo dispositivo.' },
  ],
  privacy: [
    'Il convertitore legge il file nel tuo browser. Non viene mai caricato, salvato o inviato altrove.',
    'Il file originale non viene modificato. Scarica salva un nuovo file.',
    'Per disegnare la mappa, il tuo browser carica le tessere da <a href="https://openfreemap.org/">OpenFreeMap</a>. Il server delle tessere vede quale zona stai guardando, mai il tuo file.',
  ],
  app: {
    heading: 'Porta le tue tracce in un diario di viaggio',
    body: 'Traceata, la nostra app per iPhone, importa file GPX, KML e FIT e tiene ogni viaggio sul telefono con le sue foto e note. Nessun account.',
  },
  kicker: 'Convertitore di file GPS gratuito',
  heading: 'Converti GPX, KML, GeoJSON, TCX e CSV.',
  dek: 'Sposta una traccia tra app, mappe e fogli di calcolo. Il file viene convertito qui, nel tuo browser, e non lascia mai il tuo dispositivo.',
  toolLabel: 'Convertitore di file GPS',
  howToHeading: 'Come convertire un file GPS',
  dropTitle: 'Trascina qui un file GPS da convertire',
  dropButton: 'Scegli un file',
  dropFine: 'GPX, KML, KMZ, GeoJSON, TCX o CSV. Il file viene letto in questo browser e non viene mai caricato.',
  reference: {
    heading: 'Cosa conserva ogni formato',
    intro:
      'Ogni formato conserva la linea di una traccia. Cambia quello che possono contenere in più, quindi la scheda Esporta elenca cosa non verrà trasferito prima che tu scarichi.',
    /** The table's accessible name (the table scrolls sideways on a phone). */
    regionLabel: 'Cosa conserva ogni formato',
    formatColumn: 'Formato',
    columns: ['Tracce', 'Orari', 'Quota', 'Punti di passaggio', 'Dati dei sensori'],
    yes: 'Sì',
    no: 'No',
  },
};

export default copy;
