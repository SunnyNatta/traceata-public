import type { HikingTimeCalculatorCopy } from './en';

const copy: HikingTimeCalculatorCopy = {
  title: 'Wanderzeit-Rechner: km oder Meilen, mit Anstieg | Traceata',
  description:
    'Wie lange dauern 5 Meilen zu Fuß? Etwa 1 h 37 min in der Ebene, 2 h 7 min mit 1.000 ft Anstieg. Berechne deine Wanderung nach Distanz, Anstieg und Tempo.',
  faqs: [
    {
      q: 'Wie lange braucht man, um 5 Meilen zu wandern?',
      a: 'Etwa 1 h 37 min in der Ebene bei durchschnittlichem Tempo und etwa 2 h 7 min mit 1.000 ft Anstieg, nach der Naismith-Regel und ohne Pausen. Unebenes Gelände, ein schwerer Rucksack oder eine Gruppe brauchen länger.',
    },
    {
      q: 'Was ist ein durchschnittliches Wandertempo?',
      a: 'Die Naismith-Regel rechnet mit 5 km/h, also 3,1 mph, in der Ebene. Das sind 12:00 pro Kilometer oder 19:19 pro Meile, bevor du Zeit für Anstieg und Pausen hinzurechnest.',
      link: { href: '/pace-speed-converter/', label: 'Rechne dein Wandertempo in km/h oder mph um' },
    },
    {
      q: 'Was ist die Naismith-Regel?',
      a: 'Eine Faustregel von 1892: Rechne eine Stunde für je 5 km in der Ebene und eine weitere Stunde für je 600 m Anstieg. Langmuir ergänzte später Korrekturen für den Abstieg: Ein sanfter Abstieg spart etwas Zeit, ein steiler kostet welche.',
    },
    {
      q: 'Was ist genauer, Naismith oder Tobler?',
      a: 'Sie rechnen auf unterschiedliche Weise, deshalb weichen die beiden Zeiten voneinander ab. Naismith braucht nur die Distanz und den gesamten Anstieg. Tobler berechnet für jede Steigung ein Tempo, folgt mit einer GPX-Datei also dem echten Auf und Ab der Route und liegt bei einem langen, abwechslungsreichen Weg meist näher dran. Betrachte beide als Schätzungen.',
    },
    {
      q: 'Wie ermittle ich den Anstieg auf einer Karte?',
      a: 'Addiere jedes Stück bergauf entlang deiner Route, nicht nur den Unterschied zwischen Start und höchstem Punkt. Zähle auf einer Karte jede Höhenlinie, die du bergauf überquerst. Eine Route, die den ganzen Tag auf und ab geht, hat viel mehr Anstieg, als ihr höchster und tiefster Punkt vermuten lassen.',
    },
    {
      q: 'Warum ergibt eine GPX-Datei einen anderen Anstieg als meine Karte?',
      a: 'GPS-Höhen sind verrauscht, und eine Aufzeichnung zählt jedes kleine Wackeln als Anstieg. Wie der GPX-Viewer ignoriert der Rechner Stufen unter 3 m, trotzdem kann eine Datei höher oder niedriger liegen als eine Karte. Vergleiche sie mit der Karte und gib deine eigene Zahl ein, wenn du ihr mehr vertraust.',
    },
    {
      q: 'Funktioniert es für Trailrunning?',
      a: 'Nein. Beide Regeln gelten fürs Gehen. Wer läuft, ist auf derselben Strecke viel schneller, und der Anstieg bremst Läufer anders, daher wären diese Zeiten zu lang.',
    },
    {
      q: 'Wird meine GPX-Datei hochgeladen?',
      a: 'Nein. Die Datei wird in deinem Browser gelesen, auf deinem eigenen Gerät. Sie wird nie hochgeladen, gespeichert oder irgendwohin gesendet, und wenn du die Seite schließt, ist sie gelöscht.',
    },
  ],
  og: {
    title: 'Wie lange dauert diese Wanderung?',
    description:
      'Gib Distanz und Anstieg ein oder zieh eine GPX-Datei der Route hierher und sieh deine Gehzeit mit Pausen und wann du zurück bist.',
  },
  toolName: 'Traceata Wanderzeit-Rechner',
  steps: [
    {
      title: 'Die Naismith-Regel.',
      body: '5 km pro Stunde in der Ebene, plus eine Stunde für je 600 m Anstieg.',
    },
    {
      title: 'Langmuirs Korrekturen.',
      body: 'Sanfte Abstiege gehen etwas schneller, steile langsamer.',
    },
    {
      title: 'Toblers Funktion.',
      body: 'Ein Gehtempo für jede Steigung, am schnellsten leicht bergab.',
    },
    { title: 'Dein Tempo und deine Pausen.', body: 'Passe es daran an, wie du gehst und wie oft du anhältst.' },
  ],
  privacy: [
    'Der Rechner läuft in deinem Browser. Eine GPX-Datei, die du hierher ziehst, wird auf deinem Gerät gelesen und nie hochgeladen.',
  ],
  app: {
    heading: 'Behalte die Wanderung, nicht nur den Plan',
    body: 'Traceata, unsere iPhone-App, zeichnet deine Wanderung mit Distanz, Zeit und Anstieg auf deinem Handy auf und legt deine Fotos auf die Route. Kein Konto.',
  },
  kicker: 'Kostenloser Wanderzeit-Rechner',
  heading: 'Wanderzeit-Rechner: Wie lange dauert diese Wanderung?',
  dek: 'Gib die Distanz in Meilen oder Kilometern und den Anstieg ein oder zieh eine GPX-Datei der Route hierher und sieh deine Gehzeit mit Pausen und wann du zurück bist.',
  toolLabel: 'Wanderzeit-Rechner',
  howToHeading: 'So wird die Wanderzeit berechnet',
  tables: {
    miles: {
      heading: 'Wie lange dauern 2 bis 12 Meilen zu Fuß?',
      caption: 'Gehzeit nach Naismith in Meilen und Fuß, durchschnittliches Tempo, ohne Pausen',
      climb: '{n} ft Anstieg',
    },
    km: {
      heading: 'Naismith-Zeiten in Kilometern',
      caption: 'Gehzeit nach Naismith, durchschnittliches Tempo, ohne Pausen',
      climb: '{n} m Anstieg',
      note: '1 km = 0,62 mi, 100 m = 328 ft.',
    },
    distance: 'Distanz',
  },
  tool: {
    noScript: 'Der Rechner braucht JavaScript. Die Tabellen unten zeigen Naismith-Zeiten für gängige Wanderungen.',
    formLabel: 'Deine Wanderung',
    hikeHeading: 'Deine Wanderung',
    distance: 'Distanz',
    climb: 'Anstieg gesamt',
    descent: 'Abstieg gesamt',
    descentHint: 'Wie der Anstieg, außer du änderst ihn (die meisten Wanderungen enden, wo sie beginnen).',
    steepness: {
      label: 'Steilheit des Abstiegs',
      gentle: 'Sanft (5–12°)',
      steep: 'Steil (über 12°)',
      mixed: 'Gemischt',
    },
    gpxHeading: 'Oder nutze eine GPX-Datei',
    dropTitle: 'Zieh eine GPX-Datei der Route hierher',
    paceHeading: 'Tempo und Pausen',
    pace: {
      label: 'Tempo',
      relaxed: 'Gemütlich',
      average: 'Durchschnitt',
      fit: 'Sportlich',
      hint: 'Durchschnitt sind Naismiths 5 km/h in der Ebene.',
    },
    breaks: {
      label: 'Pausen',
      none: 'Keine',
      every: '{n} min pro Stunde',
    },
    lunch: {
      label: 'Mittagspause',
      none: 'Keine',
      minutes: '{n} min',
    },
    start: 'Startzeit',
    resultsHeading: 'Deine Zeit',
    methods: {
      naismith: { name: 'Naismith-Regel', note: 'mit Langmuirs Korrekturen' },
      tobler: { name: 'Toblers Funktion', note: 'Steigung für Steigung' },
    },
    rows: { moving: 'Gehzeit', total: 'Mit Pausen', back: 'Zurück um' },
    caveat:
      'Schätzungen für einen fitten Erwachsenen auf einem guten Weg. Unebenes Gelände, Schnee, Hitze, schwere Rucksäcke und Gruppen brauchen länger. Prüfe vor dem Aufbruch Wetter und Tageslicht.',
    daylight: 'Tageslicht prüfen',
  },
};

export default copy;
