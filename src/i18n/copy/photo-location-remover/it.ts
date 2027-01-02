import type { PhotoLocationRemoverCopy } from './en';

const copy: PhotoLocationRemoverCopy = {
  title: 'Rimuovi la posizione dalle foto, gratis e in privato | Traceata',
  description:
    'Scopri quali foto rivelano dove sono state scattate e rimuovi la posizione GPS prima di condividerle. Nel browser: le foto non vengono mai caricate.',
  faqs: [
    {
      q: 'Le mie foto vengono caricate?',
      a: 'No. Lo strumento legge le foto nel tuo browser, sul tuo dispositivo. Non vengono mai caricate, salvate o inviate altrove, e quando chiudi la pagina non resta nulla. L’unica cosa che la pagina può scaricare è lo sfondo della mappa, e solo se apri la mappa.',
    },
    {
      q: 'Rimuovere la posizione riduce la qualità?',
      a: 'No. L’immagine viene copiata esattamente com’è, byte per byte. Nulla viene decodificato o ricompresso, quindi la copia ripulita è identica all’originale. Vengono rimossi solo i dati nascosti attorno all’immagine.',
    },
    {
      q: 'Instagram, WhatsApp e gli altri non rimuovono già la posizione?',
      a: 'Alcuni sì e altri no, e la cosa può cambiare. Le foto inviate come file o documenti, per email o tramite un link a una cartella nel cloud di solito mantengono la posizione. Se non sei sicuro, crea prima una copia qui.',
    },
    {
      q: 'Le foto che scelgo su iPhone hanno ancora la posizione?',
      a: 'Dipende dal tuo iPhone e dalla versione di iOS, e dal fatto che tu scelga dalla libreria di Foto o da File. Aggiungi una foto e guarda l’elenco: se mostra il badge Posizione, la foto porta ancora con sé il luogo. Se lo strumento dice che le foto HEIC non si possono leggere, esporta prima la foto in JPEG (Impostazioni › Fotocamera › Formati › Più compatibile).',
    },
    {
      q: 'Può leggere le foto HEIC?',
      a: 'Non ancora. Per ora sono supportate solo le foto JPEG. Su iPhone, Impostazioni › Fotocamera › Formati › Più compatibile salva le nuove foto in JPEG, e condividendo da Foto puoi esportare un JPEG.',
    },
    {
      q: 'Cos’altro c’è nei dati nascosti di una foto?',
      a: 'La data e l’ora, la fotocamera e l’obiettivo, le impostazioni di esposizione e spesso una piccola anteprima. Alcune app aggiungono una descrizione, il nome di una città o di un luogo e una nota sul software. Scegli Tutti i dati nascosti per rimuovere tutto; l’immagine, il suo profilo colore e l’orientamento vengono conservati.',
    },
  ],
  og: {
    title: 'Scopri dove sono state scattate le tue foto e togli la posizione',
    description:
      'Controlla se le tue foto hanno una posizione nascosta e creane copie senza. Tutto avviene nel tuo browser: le foto non lasciano mai il tuo dispositivo.',
  },
  tool: {
    name: 'Rimozione posizione dalle foto di Traceata',
  },
  steps: [
    { title: 'Aggiungi le foto.', body: 'Trascina qui sopra le foto JPEG, oppure sceglile.' },
    {
      title: 'Scopri quali ti tradiscono.',
      body: 'Le foto con una posizione sono elencate per prime. Apri la mappa per vedere i luoghi.',
    },
    {
      title: 'Scegli cosa rimuovere.',
      body: 'Solo la posizione mantiene data e fotocamera; Tutti i dati nascosti rimuove tutto.',
    },
    {
      title: 'Scarica le copie.',
      body: 'Gli originali non vengono modificati. Su iPhone, Salva o condividi rimette le copie in Foto.',
    },
  ],
  privacy: [
    'Le tue foto vengono lette nel tuo browser. Non vengono mai caricate, salvate o inviate altrove.',
    'Le immagini vengono copiate esattamente: nulla viene ricompresso, quindi non c’è perdita di qualità.',
    'La mappa resta spenta finché non la apri. Quando lo fai, il tuo browser carica le tessere da <a href="https://openfreemap.org/">OpenFreeMap</a> per i luoghi in cui sono state scattate le foto. Il server delle tessere vede quelle zone, mai le tue foto.',
  ],
  app: {
    heading: 'Foto sul percorso, al riparo',
    body: 'Traceata, la nostra app per iPhone, mette sul percorso di ogni viaggio le foto che hai scattato e le tiene sul tuo telefono. Non viene caricato nulla, e decidi tu cosa condividere.',
  },
  kicker: 'Rimozione posizione dalle foto gratuita',
  heading: 'Scopri dove è stata scattata una foto e togli la posizione.',
  dek: 'I telefoni scrivono il luogo in ogni foto. Controlla le tue foto prima di pubblicarle o inviarle, e creane copie senza posizione. Le foto vengono lette qui, nel tuo browser, e non lasciano mai il tuo dispositivo.',
  toolLabel: 'Rimozione posizione dalle foto',
  howToHeading: 'Come rimuovere la posizione dalle foto',
  /** The line under the tool; the link goes to the photo geotagger. */
  reference: 'Vuoi invece aggiungere una posizione? <a href="/geotag-photos/">Geotagga le foto da una traccia GPX</a>.',
};

export default copy;
