import type { PaceSpeedConverterCopy } from './en';

const copy: PaceSpeedConverterCopy = {
  title: 'Pace in km/h umrechnen: min/km, km/h und mph | Traceata',
  description:
    'Rechne Pace in km/h oder mph um und km/h in min/km: 12 km/h sind 5:00 pro km. Gib eine Pace oder ein Tempo ein oder lies es in der Tabelle ab. Kostenlos.',
  faqs: [
    {
      q: 'Wie rechne ich min/km in km/h um?',
      a: 'Teile 60 durch die Pace in Minuten. Eine Pace von 5:30 sind 5,5 Minuten, also 60 ÷ 5,5 = 10,9 km/h. Für die Gegenrichtung teilst du 60 durch das Tempo: 12 km/h sind 60 ÷ 12 = 5 Minuten pro Kilometer, also 5:00. Gib oben einen der beiden Werte ein, und der andere füllt sich aus.',
    },
    {
      q: 'Was ist ein gutes Gehtempo?',
      a: 'Die meisten Erwachsenen gehen auf ebenem Boden 4 bis 6 km/h, das sind 15:00 bis 10:00 pro Kilometer oder 2,5 bis 3,7 mph. Bergauf, mit Rucksack oder auf unebenem Boden geht es langsamer. Es gibt keine richtige Zahl: Es ist das Tempo, das du bequem halten kannst.',
    },
    {
      q: 'Was ist ein Knoten?',
      a: 'Eine Seemeile pro Stunde. Eine Seemeile sind 1.852 Meter, also ist ein Knoten 1,852 km/h oder etwa 1,15 mph. Boote, Schiffe und Flugzeuge nutzen Knoten, und ebenso das Tempo im Traceata-Viewer, wenn du Seemeilen als Einheit wählst.',
    },
    {
      q: 'Wie viel min/mi sind 10 km/h?',
      a: '10 km/h sind 6:00 pro Kilometer, und eine Meile sind 1,609 km, also 9:39 pro Meile oder 6,2 mph. Die Schnellauswahl-Tasten und der Umrechner geben für jedes Tempo dieselbe Antwort.',
    },
    {
      q: 'Was ist eine 500-m-Zwischenzeit?',
      a: 'Die Zeit, die ein Ruderer oder Paddler für 500 Meter braucht, die übliche Art, eine Pace auf dem Rudergerät und im Boot zu lesen. Eine Zwischenzeit von 2:00 sind 15,0 km/h. Eine niedrigere Zwischenzeit ist schneller, wie bei min/km.',
    },
  ],
  og: {
    title: 'Pace in km/h, mph und min/km umrechnen',
    description:
      'Gib eine Pace in min/km oder min/mi ein und sieh sie in km/h, mph und Knoten, oder rechne von km/h in min/km. Berechne dann Zeit, Distanz oder Pace.',
  },
  toolName: 'Traceata Pace- und Tempo-Umrechner',
  steps: [
    { title: 'Pace ist Zeit pro Strecke.', body: '5:00 pro km heißt fünf Minuten für jeden Kilometer.' },
    { title: 'Tempo ist Strecke pro Zeit.', body: '12 km/h heißt zwölf Kilometer in einer Stunde.' },
    { title: 'Das eine ist der Kehrwert des anderen.', body: '60 geteilt durch die Pace in Minuten ergibt das Tempo.' },
    { title: 'Knoten sind Seemeilen pro Stunde.', body: 'Ein Knoten sind 1,852 km/h.' },
  ],
  privacy: ['Der Umrechner läuft in deinem Browser. Nichts, was du eingibst, wird irgendwohin gesendet.'],
  app: {
    heading: 'Sieh bei jeder Tour dein echtes Tempo',
    body: 'Traceata, unsere iPhone-App, zeichnet deine Spaziergänge, Fahrten und Paddeltouren mit Tempo, Distanz und Zeit auf und behält sie mit deinen Fotos auf deinem Handy. Kein Konto.',
  },
  kicker: 'Kostenloser Pace-Umrechner',
  heading: 'Pace in km/h, mph und min/km umrechnen.',
  dek: 'Gib eine Pace in min/km oder min/mi ein und sieh sie in km/h, mph und Knoten, oder rechne von km/h in min/km. Berechne dann Zeit, Distanz oder Pace.',
  toolLabel: 'Pace- und Tempo-Umrechner',
  howToHeading: 'Wie Pace und Tempo zusammenhängen',
  tables: {
    pace: {
      heading: 'Pace in km/h und mph',
      caption: 'Von 3:00 bis 12:00 pro Kilometer, in Schritten von 30 Sekunden',
    },
    kmh: {
      heading: 'km/h in min/km',
      caption: 'Von 8 bis 21 km/h, mit der Pace pro Kilometer und pro Meile',
    },
    mph: {
      heading: 'mph in min/km und min/mi',
      caption: 'Von 3 bis 13 mph, mit der Pace pro Kilometer und pro Meile',
      note: '1 Meile = 1,609 km, 1 Knoten = 1,852 km/h.',
    },
  },
  tool: {
    noScript:
      'Der Umrechner braucht JavaScript. Die Tabellen unten rechnen gängige Paces zwischen min/km, min/mi, km/h und mph um.',
    convertLabel: 'Pace und Tempo umrechnen',
    pace: 'Pace',
    speed: 'Tempo',
    placeholders: {
      paceKm: 'z. B. 5:30',
      paceMi: 'z. B. 8:50',
      pace500m: 'z. B. 2:45',
      kmh: 'z. B. 11',
      mph: 'z. B. 6,8',
      knots: 'z. B. 5,9',
      mps: 'z. B. 3,03',
      time: 'z. B. 1:45:00',
    },
    knots: 'Knoten',
    moreUnits: 'Weitere Einheiten',
    picksLabel: 'Gängige Tempi',
    solveHeading: 'Zeit, Distanz, Pace',
    workOut: 'Berechnen',
    time: 'Zeit',
    distance: 'Distanz',
    presetLabel: 'Distanz-Vorauswahl',
    showSplits: 'Zwischenzeiten zeigen',
    splitsLimit: 'Zwischenzeiten werden für Distanzen bis 200 gezeigt.',
    splitsLabel: 'Zwischenzeiten bei gleichmäßiger Pace',
  },
};

export default copy;
