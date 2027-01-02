import type { GpxCleanerCopy } from './en';

const copy: GpxCleanerCopy = {
  title: 'Pulisci GPX: elimina i picchi GPS e riduci i punti | Traceata',
  description:
    'Elimina picchi GPS e ammassi di punti delle soste da una traccia GPX e riducila a 500, 2.000 o 10.000 punti. Gratis, nel browser: mai caricata.',

  faqs: [
    {
      q: 'Il mio file viene caricato?',
      a: 'No. Lo strumento legge il file nel tuo browser, sul tuo dispositivo. Non viene mai caricato, salvato o inviato altrove, e quando chiudi la pagina non resta nulla. L’unica cosa che la pagina scarica è lo sfondo della mappa, da OpenFreeMap.',
    },
    {
      q: 'Perché la mia traccia ha dei picchi?',
      a: 'Il segnale GPS può rimbalzare su edifici, gallerie e pareti di canyon, così un singolo punto finisce a centinaia di metri da dove ti trovavi. La traccia salta fuori e torna subito indietro. I picchi aggiungono distanza che non hai mai percorso e una velocità massima che non hai mai raggiunto.',
    },
    {
      q: 'La pulizia cambierà la mia distanza?',
      a: 'Di solito la accorcia un po’, e parecchio quando c’erano picchi. La tabella Prima e dopo mostra punti, distanza, velocità massima e dislivello per entrambe le versioni, e segna ogni valore che cambia di più dell’1 percento.',
    },
    {
      q: 'Quanti punti accetta il mio dispositivo GPS?',
      a: 'Dipende dal dispositivo. Cerca nel manuale o nella pagina di assistenza il numero massimo di punti per traccia, poi scegli un limite pari o inferiore. Lo strumento tiene le curve che contano e conserva sempre l’inizio e la fine di ogni segmento, così la forma del percorso resta.',
    },
    {
      q: 'Conserva i dati sulla frequenza cardiaca?',
      a: 'Sì, su ogni punto che tiene. Un punto rimosso porta con sé la propria frequenza cardiaca, cadenza e gli altri dati dei sensori, e i punti che restano non vengono modificati. I punti di passaggio e i percorsi pianificati non vengono mai toccati.',
    },
    {
      q: 'Può aggiungere la quota mancante?',
      a: 'No. Servirebbe un servizio di quote, cioè inviare la tua traccia al server di qualcun altro. Lo strumento rimuove soltanto punti; non aggiunge né modifica mai dati.',
    },
  ],

  og: {
    title: 'Pulisci GPX: elimina i picchi GPS e riduci i punti, senza caricare nulla',
    description:
      'Trascina un file GPX, guarda i picchi e gli ammassi delle soste che verrebbero rimossi e scarica una traccia più pulita. Tutto avviene nel tuo browser.',
  },
  tool: {
    name: 'Pulisci GPX di Traceata',
    requirements: 'Richiede un browser con WebGL per la mappa',
  },
  steps: [
    { title: 'Scegli il file.', body: 'Trascina un file .gpx qui sopra, oppure sceglilo.' },
    { title: 'Controlla cosa viene rimosso.', body: 'I picchi appaiono come punti rossi sulla mappa.' },
    {
      title: 'Riduci, se serve.',
      body: 'Scegli un limite di punti per i dispositivi GPS meno recenti o per i siti web.',
    },
    { title: 'Applica e scarica.', body: 'Se cambi idea, c’è Annulla.' },
  ],
  privacy: [
    'Lo strumento legge il file nel tuo browser. Non viene mai caricato, salvato o inviato altrove.',
    'Il file originale non viene modificato. Scarica salva un nuovo file.',
    'Per disegnare la mappa, il tuo browser carica le tessere da <a href="https://openfreemap.org/">OpenFreeMap</a>. Il server delle tessere vede quale zona stai guardando, mai il tuo file.',
  ],
  app: {
    heading: 'Tracce giuste fin dall’inizio',
    body: 'Traceata, la nostra app per iPhone, registra i tuoi viaggi sul telefono e li tiene lì, con le tue foto e le tue note. Importa anche file GPX, KML e FIT.',
  },
  kicker: 'Pulisci GPX gratuito',
  heading: 'Ripulisci una traccia GPX.',
  dek: 'Elimina i salti del GPS e il groviglio di punti delle soste lunghe, e riduci la traccia ai punti che il tuo dispositivo può gestire. Il file viene letto qui, nel tuo browser, e non lascia mai il tuo dispositivo.',
  toolLabel: 'Pulisci GPX',
  howToHeading: 'Come pulire un file GPX',
  dropTitle: 'Trascina qui un file GPX da pulire',
  dropButton: 'Scegli un file GPX',
  reference: {
    heading: 'Cosa fa ogni regola',
    intro:
      'Le regole vengono applicate in questo ordine. Ognuna mostra quanti punti rimuove, e la tabella mostra i numeri prima e dopo.',
    rows: [
      {
        label: 'Elimina i picchi GPS',
        body: 'Un punto è un picco quando la traccia ci salta e se ne allontana molto più in fretta di quanto permetta la tua attività (30 km/h a piedi, 120 km/h in bici, 300 km/h in auto, 1.000 km/h in barca, sulla neve o in volo) oppure, senza orari, quando dista più di 50 m da entrambi i vicini e molto più di quanto questi distino tra loro. Il primo o l’ultimo punto viene tolto solo se dista più di 500 m dal resto della traccia.',
      },
      {
        label: 'Unisci gli ammassi delle soste',
        body: 'Una serie di punti che resta entro 5, 10 o 25 m da dove è iniziata per almeno un minuto (o cinque punti, senza orari) tiene solo il primo e l’ultimo punto, così la durata della sosta resta nel file.',
      },
      {
        label: 'Elimina i punti doppi',
        body: 'Un punto nello stesso luogo, e allo stesso orario, di quello precedente.',
      },
      {
        label: 'Riduci a un massimo di',
        body: 'Scarta i punti che contano meno per la forma, finché la traccia rientra nel limite che scegli. L’inizio e la fine di ogni segmento restano. Il suggerimento indica quanto deve essere ampia una curva per restare.',
      },
    ],
  },
};

export default copy;
