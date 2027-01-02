import type { GeotagPhotosCopy } from './en';

const copy: GeotagPhotosCopy = {
  title: 'Geotagga le foto da una traccia GPX, gratis | Traceata',
  description:
    'Aggiungi la posizione GPS alle foto della fotocamera abbinando l’orario alla tua traccia GPX. Gratis e privato: foto e traccia restano nel browser.',
  faqs: [
    {
      q: 'Le mie foto vengono caricate?',
      a: 'No. Le foto e la traccia vengono lette nel tuo browser, sul tuo dispositivo. Non vengono mai caricate, salvate o inviate altrove, e quando chiudi la pagina non resta nulla. L’unica cosa che la pagina scarica è lo sfondo della mappa, da OpenFreeMap.',
    },
    {
      q: 'L’orologio della fotocamera era sbagliato. Cosa faccio?',
      a: 'Scegli il fuso orario su cui era impostato l’orologio della fotocamera. Se andava avanti o indietro, inserisci di quanti minuti e secondi, oppure premi Questa foto è stata scattata qui su una foto e scegli il suo punto sulla traccia: la correzione si ricava da lì, e tutte le foto si spostano di conseguenza.',
    },
    {
      q: 'Perché alcune foto sono lontane dalla traccia?',
      a: 'Ogni foto va al punto della traccia più vicino al suo orario. Una foto scattata prima dell’inizio della traccia, dopo la fine o durante un’interruzione della registrazione finisce nel punto più vicino, e la sua riga indica quanto è distante. Controlla prima il fuso orario e l’orologio della fotocamera.',
    },
    {
      q: 'Funziona con le foto RAW o HEIC?',
      a: 'Non ancora. Per ora sono supportate solo le foto JPEG. Su iPhone, Impostazioni › Fotocamera › Formati › Più compatibile salva le nuove foto in JPEG, e condividendo da Foto puoi esportare un JPEG.',
    },
    {
      q: 'Lightroom e Google Foto vedranno la posizione?',
      a: 'La posizione viene scritta come dati GPS EXIF standard, nello stesso punto in cui la mettono altre fotocamere e telefoni, quindi le app che leggono la posizione di una foto la leggono. Viene aggiunta solo la posizione: l’immagine viene copiata esattamente, e i tuoi campi di data e ora restano come erano.',
    },
    {
      q: 'Mi serve se uso Traceata?',
      a: 'No. Traceata, la nostra app per iPhone, colloca sul percorso di ogni viaggio le foto che hai scattato, in base all’orario, anche quelle senza posizione, e le tiene sul tuo telefono.',
    },
  ],
  og: {
    title: 'Geotagga le foto da una traccia GPX, nel browser',
    description:
      'Abbina le foto della fotocamera alla tua traccia GPX in base all’orario e scarica copie con il luogo scritto dentro. Non viene caricato nulla.',
  },
  tool: {
    name: 'Geotag foto di Traceata',
    requirements: 'Richiede un browser con WebGL per la mappa',
  },
  steps: [
    { title: 'Apri la traccia.', body: 'Trascina un file .gpx qui sopra, oppure sceglilo.' },
    { title: 'Aggiungi le foto.', body: 'Scegli le foto JPEG della tua fotocamera.' },
    {
      title: 'Allinea gli orologi.',
      body: 'Scegli il fuso orario della fotocamera, oppure premi il punto di una foto sulla traccia per impostare la correzione.',
    },
    { title: 'Scarica.', body: 'Copie con la posizione scritta dentro; gli originali non vengono modificati.' },
  ],
  privacy: [
    'Le foto e la traccia vengono lette nel tuo browser e non vengono mai caricate.',
    'Le immagini vengono copiate esattamente: nulla viene ricompresso.',
    'Per disegnare la mappa, il tuo browser carica le tessere da <a href="https://openfreemap.org/">OpenFreeMap</a>. Il server delle tessere vede quale zona stai guardando, mai i tuoi file.',
  ],
  app: {
    heading: 'Foto sul percorso, in automatico',
    body: 'Traceata, la nostra app per iPhone, colloca le tue foto sul percorso di ogni viaggio in base all’orario, anche quelle senza posizione, e le tiene sul tuo telefono. Nessun account.',
  },
  kicker: 'Geotag foto gratuito',
  heading: 'Metti sulla mappa le foto della tua fotocamera.',
  dek: 'La fotocamera sa quando è stata scattata ogni foto; la traccia GPX sa dove ti trovavi. Abbinale, e scrivi il luogo in copie delle tue foto. Tutto avviene qui, nel tuo browser.',
  toolLabel: 'Geotag foto',
  howToHeading: 'Come geotaggare le foto da un file GPX',
  dropTitle: 'Trascina prima la tua traccia GPX',
  dropButton: 'Scegli un file GPX',
};

export default copy;
