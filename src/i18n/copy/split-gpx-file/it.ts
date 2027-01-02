import type { SplitGpxFileCopy } from './en';

const copy: SplitGpxFileCopy = {
  title: 'Dividi un file GPX per giorno o distanza, gratis | Traceata',
  description:
    'Dividi una traccia GPX in giorni, tappe o parti uguali, oppure tagliala dove vuoi. Gratis e nel browser: il file non viene mai caricato.',

  faqs: [
    {
      q: 'Il mio file GPX viene caricato?',
      a: 'No. Lo strumento legge il file nel tuo browser, sul tuo dispositivo. Non viene mai caricato, salvato o inviato altrove, e quando chiudi la pagina non resta nulla. L’unica cosa che la pagina scarica è lo sfondo della mappa, da OpenFreeMap.',
    },
    {
      q: 'Quale fuso orario usa la divisione per giorno?',
      a: 'Di norma, il fuso orario scritto negli orari del file stesso, così un giorno finisce a mezzanotte nel luogo in cui ti trovavi. Puoi passare invece al fuso orario di questo dispositivo. I giorni senza punti non creano nessuna parte.',
    },
    {
      q: 'Perché il punto di taglio è in entrambe le parti?',
      a: 'Quando dividi in parti uguali o nei punti che scegli, il punto di taglio chiude una parte e apre la successiva, così le parti si congiungono sulla mappa senza vuoti. Dividendo per giorno o alle soste, ogni punto finisce in una sola parte.',
    },
    {
      q: 'Cosa succede ai punti di passaggio e ai percorsi?',
      a: 'Ogni punto di passaggio va nella parte con il punto più vicino, oppure in tutte le parti se spunti Copia i punti di passaggio in ogni parte. I percorsi pianificati nel file restano nella parte 1. Frequenza cardiaca, cadenza e le altre estensioni restano su ogni punto.',
    },
    {
      q: 'Come apro lo ZIP su iPhone?',
      a: 'Tocca lo ZIP nell’app File e l’iPhone lo estrae in una cartella. Per usare una parte, aprila da lì, oppure usa Scarica su una singola parte.',
    },
    {
      q: 'C’è un limite di dimensione?',
      a: 'Fino a 100 MB per il file che apri, lo stesso limite dell’app Traceata. Puoi dividerlo in un massimo di 100 parti.',
    },
  ],

  og: {
    title: 'Dividi un file GPX: un file per giorno o tappa, mai caricato',
    description:
      'Trascina un file GPX, scegli come tagliarlo e scarica le parti una alla volta o in uno ZIP. Tutto avviene nel tuo browser.',
  },
  tool: {
    name: 'Dividi GPX di Traceata',
    requirements: 'Richiede un browser con WebGL per la mappa',
  },
  steps: [
    { title: 'Scegli il file.', body: 'Trascina un file .gpx qui sopra, oppure sceglilo.' },
    {
      title: 'Scegli come dividerlo.',
      body: 'Per giorno, alle soste, in parti uguali o nei punti che scegli sulla mappa.',
    },
    {
      title: 'Controlla le parti.',
      body: 'Ogni parte è elencata con distanza e tempo, e disegnata con il suo colore.',
    },
    { title: 'Scarica.', body: 'Una parte alla volta, oppure tutte in uno ZIP.' },
  ],
  privacy: [
    'Lo strumento legge il file nel tuo browser. Non viene mai caricato, salvato o inviato altrove.',
    'Il file originale non viene modificato. Ogni download è un nuovo file.',
    'Per disegnare la mappa, il tuo browser carica le tessere da <a href="https://openfreemap.org/">OpenFreeMap</a>. Il server delle tessere vede quale zona stai guardando, mai il tuo file.',
  ],
  app: {
    heading: 'Un viaggio, giorno per giorno',
    body: 'Traceata, la nostra app per iPhone, importa file GPX, KML e FIT e tiene ogni viaggio con le sue foto e note, sul tuo telefono. Nessun account.',
  },
  kicker: 'Dividi GPX gratuito',
  heading: 'Dividi un file GPX in giorni o tappe.',
  dek: 'Spezza una lunga registrazione in un file per giorno, alle soste lunghe, in parti uguali o dove preferisci. Il file viene letto qui, nel tuo browser, e non lascia mai il tuo dispositivo.',
  toolLabel: 'Dividi GPX',
  howToHeading: 'Come dividere un file GPX',
  dropTitle: 'Trascina qui un file GPX da dividere',
  dropButton: 'Scegli un file GPX',
};

export default copy;
