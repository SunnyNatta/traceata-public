// The pace and speed converter page (src/pages/[...lang]/pace-speed-converter.astro) and its tool's markup
// (src/components/tools/PaceSpeed.astro). Words the script also shows are in src/i18n/ui/pace.
import type { PaceSpeedConverterCopy } from './en';

const copy: PaceSpeedConverterCopy = {
  title: 'Convertitore da passo a km/h: min/km, km/h e mph | Traceata',
  description:
    'Converti il passo in km/h o mph, e i km/h in min/km: 12 km/h sono 5:00 al km. Scrivi un passo o una velocità, o leggilo nella tabella. Gratis, nel browser.',
  faqs: [
    {
      q: 'Come converto i min/km in km/h?',
      a: 'Dividi 60 per il passo in minuti. Un passo di 5:30 equivale a 5,5 minuti, quindi 60 ÷ 5,5 fa 10,9 km/h. Per il calcolo inverso, dividi 60 per la velocità: 12 km/h sono 60 ÷ 12 = 5 minuti al chilometro, cioè 5:00. Scrivi uno dei due valori qui sopra e l’altro si compila da solo.',
    },
    {
      q: 'Qual è un buon passo di camminata?',
      a: 'La maggior parte degli adulti cammina a 4–6 km/h in piano, cioè da 15:00 a 10:00 al chilometro, o da 2,5 a 3,7 mph. In salita, con uno zaino o su terreno accidentato si va più piano. Non esiste un numero giusto: è il passo che riesci a tenere comodamente.',
    },
    {
      q: 'Che cos’è un nodo?',
      a: 'Un miglio nautico all’ora. Un miglio nautico è 1.852 metri, quindi un nodo è 1,852 km/h, circa 1,15 mph. Barche, navi e aerei usano i nodi, e li usa anche la velocità nel visualizzatore Traceata quando scegli le unità nautiche.',
    },
    {
      q: 'A quanti min/mi corrispondono 10 km/h?',
      a: '10 km/h sono 6:00 al chilometro, e un miglio è 1,609 km, quindi fanno 9:39 al miglio, cioè 6,2 mph. I pulsanti di scelta rapida e il convertitore danno la stessa risposta per qualsiasi velocità.',
    },
    {
      q: 'Cos’è un parziale sui 500 m?',
      a: 'Il tempo che un vogatore o un canoista impiega a percorrere 500 metri, il modo standard di leggere il passo su un vogatore e in barca. Un parziale di 2:00 equivale a 15,0 km/h. Un parziale più basso è più veloce, come per i min/km.',
    },
  ],
  og: {
    title: 'Converti il passo in km/h, mph e min/km',
    description:
      'Scrivi un passo in min/km o min/mi per vederlo in km/h, mph e nodi, o passa dai km/h ai min/km. Poi calcola tempo, distanza o passo.',
  },
  toolName: 'Convertitore di passo e velocità di Traceata',
  steps: [
    { title: 'Il passo è tempo per distanza.', body: '5:00 al km significa cinque minuti per ogni chilometro.' },
    { title: 'La velocità è distanza per tempo.', body: '12 km/h significa dodici chilometri in un’ora.' },
    { title: 'Uno è l’inverso dell’altra.', body: '60 diviso il passo in minuti dà la velocità.' },
    { title: 'I nodi sono miglia nautiche all’ora.', body: 'Un nodo è 1,852 km/h.' },
  ],
  privacy: ['Il convertitore funziona nel tuo browser. Nulla di ciò che scrivi viene inviato altrove.'],
  app: {
    heading: 'Scopri il tuo vero passo in ogni viaggio',
    body: 'Traceata, la nostra app per iPhone, registra camminate, giri in bici e uscite in pagaia con velocità, distanza e tempo, e li tiene sul tuo telefono con le tue foto. Nessun account.',
  },
  kicker: 'Convertitore di passo gratuito',
  heading: 'Converti il passo in km/h, mph e min/km.',
  dek: 'Scrivi un passo in min/km o min/mi per vederlo in km/h, mph e nodi, o passa dai km/h ai min/km. Poi calcola tempo, distanza o passo.',
  toolLabel: 'Convertitore di passo e velocità',
  howToHeading: 'Come si legano passo e velocità',
  tables: {
    pace: {
      heading: 'Dal passo a km/h e mph',
      caption: 'Da 3:00 a 12:00 al chilometro, a intervalli di 30 secondi',
    },
    kmh: {
      heading: 'Da km/h a min/km',
      caption: 'Da 8 a 21 km/h, con il passo al chilometro e al miglio',
    },
    mph: {
      heading: 'Da mph a min/km e min/mi',
      caption: 'Da 3 a 13 mph, con il passo al chilometro e al miglio',
      note: '1 miglio = 1,609 km, 1 nodo = 1,852 km/h.',
    },
  },
  /** The converter's markup (PaceSpeed.astro). */
  tool: {
    noScript:
      'Il convertitore richiede JavaScript. Le tabelle qui sotto convertono i passi più comuni tra min/km, min/mi, km/h e mph.',
    convertLabel: 'Converti passo e velocità',
    pace: 'Passo',
    speed: 'Velocità',
    /** Example values in the empty fields. */
    placeholders: {
      paceKm: 'es. 5:30',
      paceMi: 'es. 8:50',
      pace500m: 'es. 2:45',
      kmh: 'es. 11',
      mph: 'es. 6.8',
      knots: 'es. 5.9',
      mps: 'es. 3.03',
      time: 'es. 1:45:00',
    },
    /** The knots field's label (a unit written as a word). */
    knots: 'nodi',
    moreUnits: 'Altre unità',
    picksLabel: 'Velocità comuni',
    solveHeading: 'Tempo, distanza, passo',
    workOut: 'Calcola',
    time: 'Tempo',
    distance: 'Distanza',
    presetLabel: 'Distanza predefinita',
    showSplits: 'Mostra i parziali',
    splitsLimit: 'I parziali vengono mostrati per distanze fino a 200.',
    splitsLabel: 'Parziali a passo costante',
  },
};

export default copy;
