import type { DaylightCalculatorCopy } from './en';

const copy: DaylightCalculatorCopy = {
  title: 'Sonnenaufgang, Sonnenuntergang und Tageslicht | Traceata',
  description:
    'Sonnenaufgang, Sonnenuntergang, Dämmerung und goldene Stunde für jeden Ort und jedes Datum, und ob du vor Dunkelheit zurück bist. Auf deinem Gerät.',
  faqs: [
    {
      q: 'Was ist die bürgerliche Dämmerung?',
      a: 'Die Zeit kurz vor Sonnenaufgang und kurz nach Sonnenuntergang, in der die Sonne weniger als 6° unter dem Horizont steht. Es ist hell genug, um ohne Lampe zu gehen oder zu fahren. Ihren Beginn nennen wir „erstes Licht“ und ihr Ende „letztes Licht“, und das letzte Licht nutzt die Prüfung „vor Dunkelheit zurück“.',
    },
    {
      q: 'Was ist der Unterschied zwischen goldener und blauer Stunde?',
      a: 'Die goldene Stunde ist, wenn die Sonne tief steht, zwischen 4° unter und 6° über dem Horizont, und das Licht warm und weich ist. Die blaue Stunde kommt morgens direkt davor und abends direkt danach, wenn die Sonne zwischen 6° und 4° unter dem Horizont steht und sich der Himmel tiefblau färbt.',
    },
    {
      q: 'Warum muss ich eine Zeitzone wählen?',
      a: 'Ein Browser kann die Zeitzone eines Orts nicht aus seinen Koordinaten ablesen, ohne eine große Karte der Zonengrenzen, und die hat diese Seite nicht dabei. Deshalb zeigt sie die Zeiten in der Zone, die du wählst: standardmäßig die deines Geräts, eine beliebige Zone aus der Liste oder den Versatz, den eine GPX-Datei nennt. Wähle die Zone des Orts, zu dem du unterwegs bist. Liegt die Zone weit vom Ort entfernt, fragt die Seite nach.',
    },
    {
      q: 'Wie genau sind die Zeiten?',
      a: 'Bis 65° nördlicher oder südlicher Breite auf eine Minute genau wie der NOAA Solar Calculator, und bis 72° auf etwa fünf Minuten, weil dort die Lichtbrechung nahe am Horizont den genauen Moment unsicher macht. Sie gelten für einen flachen, freien Horizont: Berge und Täler verdecken die tief stehende Sonne, in einem Tal geht die Sonne also früher unter und das letzte Licht kommt früher als angezeigt.',
    },
    {
      q: 'Wird mein Standort irgendwohin gesendet?',
      a: 'Nein. Die Zeiten werden in deinem Browser berechnet, und kein Dienst wird gefragt. Tippst du auf „Meinen Standort verwenden“, liest dein Browser ihn aus und behält ihn auf deinem Gerät; tippst du auf „Auf einer Karte wählen“, lädt dein Browser Kartenkacheln von OpenFreeMap, die den angezeigten Bereich sehen, aber nicht deine Koordinaten. Nichts wird gespeichert.',
    },
    {
      q: 'Was passiert in der Nähe der Pole?',
      a: 'Im Sommer kann die Sonne den ganzen Tag über dem Horizont bleiben (die Mitternachtssonne) und im Winter den ganzen Tag darunter (die Polarnacht). Die Seite sagt das dann, zeigt 24 h oder 0 h als Tageslänge und zeigt trotzdem jede Dämmerung, die es gibt. Jede Zeit, die nicht vorkommt, lautet „Gibt es an diesem Tag nicht“.',
    },
  ],
  og: {
    title: 'Bist du vor Dunkelheit zurück?',
    description:
      'Wähle einen Ort und ein Datum, um Sonnenaufgang, Sonnenuntergang, Dämmerung und goldene Stunde zu sehen, und prüfe deinen Plan gegen das letzte Licht.',
  },
  toolName: 'Traceata Tageslichtrechner',
  steps: [
    {
      title: 'Wähle den Ort.',
      body: 'Gib Koordinaten ein, wähle ihn auf der Karte, nutze deinen Standort oder zieh eine GPX-Datei hierher.',
    },
    {
      title: 'Wähle Datum und Zeitzone.',
      body: 'Die Zeiten erscheinen in der Zone, die du wählst: der Zone des Orts, zu dem du unterwegs bist.',
    },
    {
      title: 'Lies das Licht ab.',
      body: 'Das letzte Licht ist das Ende der bürgerlichen Dämmerung: Danach brauchst du eine Lampe.',
    },
    { title: 'Prüfe deinen Plan.', body: 'Gib deine Startzeit ein und wie lange du unterwegs sein wirst.' },
  ],
  privacy: [
    'Die Sonnenzeiten werden in deinem Browser berechnet; kein Dienst wird gefragt. Dein Standort bleibt, wenn du ihn teilst, auf deinem Gerät. Die Karte ist aus, bis du sie öffnest; dann lädt dein Browser Kacheln von OpenFreeMap.',
  ],
  app: {
    heading: 'Behalte den Tag, den du geplant hast',
    body: 'Traceata, unsere iPhone-App, zeichnet deine Tour mit Route, Zeiten und Fotos auf deinem Handy auf und behält sie dort. Kein Konto.',
  },
  kicker: 'Kostenloser Tageslichtrechner',
  heading: 'Bist du vor Dunkelheit zurück?',
  dek: 'Wähle einen Ort und ein Datum, um Sonnenaufgang, Sonnenuntergang, Dämmerung und goldene Stunde zu sehen, und prüfe deinen Plan gegen das letzte Licht. Alles wird auf deinem Gerät berechnet.',
  toolLabel: 'Tageslichtrechner',
  howToHeading: 'So planst du mit dem Tageslicht',
  table: {
    heading: 'Wie lang der Tag im Lauf des Jahres ist',
    label: 'Tageslänge nach Monat und Breitengrad',
    caption:
      'Tageslänge am 21. jedes Monats, Nordhalbkugel. Auf der Südhalbkugel tauschst du die Monate: Juni ↔ Dezember.',
    month: 'Monat',
    latitude: '{n}° N',
    note: 'Berechnet für den 21. des Monats am Nullmeridian.',
    hiking: 'Berechne, wie lange eine Wanderung dauert',
  },
  tool: {
    noScript:
      'Der Rechner braucht JavaScript. Die Tabelle unten zeigt, wie lang der Tag im Lauf des Jahres auf mehreren Breitengraden ist.',
    formLabel: 'Ort, Tag und Zeitzone',
    placeHeading: 'Ort',
    lat: {
      label: 'Breitengrad',
      placeholder: 'z. B. 48,8584 N',
      hint: 'Grad nördlich oder südlich, von -90 bis 90.',
    },
    lon: {
      label: 'Längengrad',
      placeholder: 'z. B. 2,2945 E',
      hint: 'Grad östlich oder westlich, von -180 bis 180.',
    },
    useLocation: 'Meinen Standort verwenden',
    pickOnMap: 'Auf einer Karte wählen',
    mapTiles: 'Lädt Kartenkacheln von OpenFreeMap.',
    dropTitle: 'Zieh eine GPX-Datei hierher, um ihren Start zu nutzen',
    dayHeading: 'Tag und Zeitzone',
    date: 'Datum',
    zone: 'Zeitzone',
    zoneHint: 'Die Zeiten erscheinen in dieser Zone. Wähle die Zone des Orts, zu dem du unterwegs bist.',
    resultsHeading: 'Tageslicht',
    rows: {
      civil: 'Bürgerliche Dämmerung',
      sunrise: 'Sonnenaufgang',
      sunset: 'Sonnenuntergang',
      length: 'Tageslänge',
      noon: 'Sonnenhöchststand',
      golden: 'Goldene Stunde',
      blue: 'Blaue Stunde',
      nautical: 'Nautische Dämmerung (12° darunter)',
      astronomical: 'Astronomische Dämmerung (18° darunter)',
    },
    civilNote:
      'Bürgerliche Dämmerung ist, wenn die Sonne bis zu 6° unter dem Horizont steht: hell genug, um ohne Lampe zu gehen.',
    moreTwilight: 'Weitere Dämmerungszeiten',
    backHeading: 'Bin ich vor Dunkelheit zurück?',
    start: 'Startzeit',
    duration: { label: 'Dauer', placeholder: 'z. B. 5:30', hint: 'Stunden und Minuten, etwa 5:30.' },
    hiking: 'Berechne deine Wanderzeit',
    year: {
      heading: 'Sonnenaufgang und -untergang im Lauf des Jahres',
      date: 'Datum',
      sunrise: 'Sonnenaufgang',
      sunset: 'Sonnenuntergang',
      length: 'Tageslänge',
    },
    map: {
      label: 'Wähle den Ort auf einer Karte',
      note: 'Tippe auf die Karte, um den Ort zu wählen. Die Felder oben funktionieren mit der Tastatur.',
      done: 'Fertig',
      mapLabel: 'Karte zum Wählen des Orts',
      unavailable: 'Die Karte kann in diesem Browser nicht angezeigt werden. Gib stattdessen die Koordinaten ein.',
    },
  },
};

export default copy;
