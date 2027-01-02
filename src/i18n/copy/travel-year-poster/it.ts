import type { TravelYearPosterCopy } from './en';

const copy: TravelYearPosterCopy = {
  title: 'Il tuo anno di viaggi in un poster, da GPX | Traceata',
  description:
    'Trasforma un anno di file GPX in un poster di tutti i percorsi, con distanza, dislivello, giorni in movimento e paesi. Gratis, privato, nel browser.',
  faqs: [
    {
      q: 'I miei file vengono caricati?',
      a: 'No. Lo strumento legge i tuoi file GPX nel tuo browser, sul tuo dispositivo, e disegna lì anche il poster. Nulla viene caricato, salvato o inviato altrove, e quando chiudi la pagina non resta nulla. Non viene usato nessun servizio di mappe.',
    },
    {
      q: 'Da dove vengono i confini?',
      a: 'Da Natural Earth, un insieme di dati cartografici di pubblico dominio: i paesi e, al loro interno, gli stati, le province o le contee. I confini sono inclusi in questo sito e semplificati, quindi vengono disegnati sul tuo dispositivo e la pagina non chiede nulla a nessun servizio di mappe. Le regioni di un paese vengono caricate solo quando una delle tue tracce lo attraversa.',
    },
    {
      q: 'Cosa conta come regione?',
      a: 'Il primo livello all’interno di un paese, come lo disegna Natural Earth: gli stati negli Stati Uniti, le province in Canada, i Länder in Germania. Alcuni paesi sono divisi più finemente, così il Regno Unito mostra le contee e la Francia i dipartimenti. Una regione conta quando almeno 3 punti delle tue tracce semplificate cadono al suo interno. Quando tutti i tuoi viaggi restano in un solo paese, il poster elenca le tue regioni al posto del paese.',
    },
    {
      q: 'Perché manca un paese che ho attraversato?',
      a: 'Un paese viene elencato quando almeno 3 punti delle tue tracce semplificate cadono al suo interno, così una strada che sfiora appena un confine non aggiunge il paese vicino. Anche i confini sono semplificati, quindi un paese molto piccolo, o un breve tratto vicino a una costa, può sfuggire.',
    },
    {
      q: 'Posso fare un poster di tutti i miei anni?',
      a: 'Sì. Scegli Tutti gli anni nell’elenco Anno. I file senza orari compaiono solo lì, perché lo strumento non può sapere a quale anno appartengono.',
    },
    {
      q: 'Quali app possono esportare file GPX?',
      a: 'La maggior parte delle app di tracciamento, ciclismo o escursionismo può esportare un’uscita o un’escursione in GPX, di solito dalla pagina dell’attività o dal menu di condivisione. La pagina sull’alternativa a Strava di questo sito mostra un esempio di come esportare e portare qui le tue uscite.',
    },
    {
      q: 'Posso stamparlo?',
      a: 'Sì. Il formato Stampa è un A3 verticale a 200 dpi (2339 × 3307 pixel), quindi si stampa nitido in A3 e nei formati più piccoli. Quadrato e Storia sono pensati per essere condivisi su uno schermo.',
    },
  ],
  og: {
    title: 'Il tuo anno di viaggi in un solo poster',
    description:
      'Trascina i tuoi file GPX e ottieni tutti i percorsi in un’unica immagine, con i totali e i paesi. Tutto avviene nel tuo browser: i file non lasciano mai il tuo dispositivo.',
  },
  tool: { name: 'Poster dell’anno di viaggi di Traceata' },
  steps: [
    { title: 'Aggiungi i tuoi file.', body: 'Trascina un anno di file GPX, o anche più anni.' },
    { title: 'Scegli l’anno e lo stile.', body: 'Night o Paper; quadrato, storia o formato stampa.' },
    { title: 'Controlla i numeri.', body: 'Totali, paesi e regioni vengono dai file stessi.' },
    { title: 'Scarica.', body: 'Un PNG pronto da condividere o stampare.' },
  ],
  privacy: [
    'I tuoi file vengono letti nel tuo browser e non vengono mai caricati.',
    'Il poster viene disegnato sul tuo dispositivo. Non viene usato nessun servizio di mappe, quindi nessuno scopre dove sei stato.',
    'L’inizio e la fine di ogni traccia sono esclusi in partenza, così casa tua non si vede.',
  ],
  app: {
    heading: 'L’anno prossimo, conserva ogni viaggio con le sue foto',
    body: 'Traceata, la nostra app per iPhone, registra i tuoi viaggi e li tiene sul telefono con le tue foto e note, e li trasforma in brevi video. Nessun account.',
  },
  kicker: 'Poster di viaggio gratuito',
  heading: 'Il tuo anno di viaggi in un solo poster.',
  dek: 'Trascina i tuoi file GPX e ottieni tutti i percorsi in un’unica immagine, con distanza, dislivello, giorni in movimento e i paesi che hai attraversato. Creato nel tuo browser: i file non lasciano mai il tuo dispositivo.',
  toolLabel: 'Poster dell’anno di viaggi',
  howToHeading: 'Come creare il tuo poster di viaggio',
  counted: {
    heading: 'Come vengono calcolati i numeri',
    /** Each row is labelled with the poster's own label for that number (i18n/ui/poster totals). */
    rows: [
      { id: 'distance' as const, body: 'La distanza tra ogni coppia di punti di ogni file, sommata.' },
      {
        id: 'climb' as const,
        body: 'Le salite tra i punti, ignorando le variazioni sotto i 3 metri, che sono per lo più rumore del GPS.',
      },
      {
        id: 'moving' as const,
        body: 'Dal primo all’ultimo punto di ogni file, sommato. Conta solo i file che hanno orari.',
      },
      {
        id: 'days' as const,
        body: 'I diversi giorni di calendario con almeno un punto, nel fuso orario indicato dal file, o in quello del tuo dispositivo se il file non ne indica nessuno.',
      },
      { id: 'trips' as const, body: 'Il numero di file nel poster.' },
      {
        id: 'countries' as const,
        body: 'I paesi con almeno 3 punti delle tue tracce semplificate al loro interno, elencati nell’ordine in cui li hai raggiunti la prima volta.',
      },
      {
        id: 'regions' as const,
        body: 'Stati, province o contee con almeno 3 punti delle tue tracce semplificate al loro interno. Quando ogni viaggio resta in un solo paese, Regioni prende il posto di Paesi e il poster elenca le tue regioni.',
      },
    ],
    note: 'Un totale che sarebbe 0 perché i tuoi file non hanno orari o quote viene escluso dal poster.',
  },
  /** The tool itself (components/tools/TravelPoster.astro). */
  workspace: {
    dropTitle: 'Trascina qui i tuoi file GPX',
    dropButton: 'Scegli file GPX',
    dropFine: 'I tuoi file vengono letti in questo browser. Non vengono mai caricati e non resta nulla.',
    addMore: 'Aggiungi altri file',
    year: 'Anno',
    titleLabel: 'Titolo',
    subtitle: 'Sottotitolo',
    look: 'Stile',
    night: 'Night',
    paper: 'Paper',
    size: 'Formato',
    square: 'Quadrato',
    story: 'Storia',
    print: 'Stampa',
    units: 'Unità',
    kilometres: 'Chilometri',
    miles: 'Miglia',
    nautical: 'Miglia nautiche',
    hide: 'Nascondi l’inizio e la fine di ogni traccia',
    hideHint: 'Esclude 200 m a ogni estremità, così il poster non mostra dove abiti.',
    download: 'Scarica il poster (PNG)',
    share: 'Condividi…',
    preview: 'Anteprima del poster',
    credit: 'Confini di paesi e regioni: <a href="https://www.naturalearthdata.com/">Natural Earth</a>.',
  },
};

export default copy;
