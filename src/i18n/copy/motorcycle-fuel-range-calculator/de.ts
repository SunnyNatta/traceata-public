import type { MotorcycleFuelRangeCalculatorCopy } from './en';

const copy: MotorcycleFuelRangeCalculatorCopy = {
  title: 'Motorrad-Reichweitenrechner: Tank und Verbrauch | Traceata',
  description:
    'Wie weit kommst du mit deinem Tank? Berechne die Reichweite deines Motorrads und wo du auf einer GPX-Route tankst. Liter, Gallonen, mpg und L/100 km.',
  faqs: [
    {
      q: 'Wie viel Reserve sollte ich einplanen?',
      a: 'Das hängt von der Gegend ab, in der du fährst. In dicht besiedelten Gegenden reicht eine kleine Reserve, weil die nächste Tankstelle nie weit ist. In menschenleeren Gegenden, auf den Hochpässen der Alpen oder an einer langen Küste ohne Fähre plane mehr ein: 15 % ist hier der Ausgangswert, und viele Fahrer heben die Reserve für Notfälle auf und planen, vorher zu tanken.',
    },
    {
      q: 'Wie finde ich meinen echten Verbrauch heraus?',
      a: 'Tank voll, fahr los und tank dann wieder voll. Teile die nachgefüllten Liter durch die gefahrene Strecke und multipliziere mit 100 für L/100 km. Mach das über ein paar Tankfüllungen und auf der Art Straße, die du fahren willst, denn Stadt, Autobahn und Berge unterscheiden sich deutlich.',
    },
    {
      q: 'Warum ist meine Reichweite geringer als im Handbuch?',
      a: 'Hersteller messen den Verbrauch bei gleichmäßigem, mäßigem Tempo, mit einem leichten Fahrer und ohne Gepäck. Tempo, Gegenwind, ein Sozius, Gepäck, Kälte und Steigungen erhöhen den Verbrauch. Füge im Rechner einen Aufschlag für sportliches Fahren hinzu, um die Wirkung zu sehen.',
    },
    {
      q: 'Weiß der Rechner, wo Tankstellen sind?',
      a: 'Nein. Er berechnet den Punkt auf deiner Route, an dem der Tank die Reserve erreicht, und rät dir, an der letzten Tankstelle davor zu tanken. Such Tankstellen auf deiner Karte und plane eine frühere ein, wo die nächste weit entfernt ist.',
    },
    {
      q: 'Wird meine GPX-Datei hochgeladen?',
      a: 'Nein. Die Datei wird in deinem Browser gelesen, auf deinem eigenen Gerät. Sie wird nie hochgeladen, gespeichert oder irgendwohin gesendet, und wenn du die Seite schließt, ist sie gelöscht.',
    },
    {
      q: 'Funktioniert es auch für Autos und Transporter?',
      a: 'Ja. Die Rechnung ist dieselbe: nutzbarer Kraftstoff geteilt durch den Verbrauch. Die Seite ist für Motorradfahrer geschrieben, aber die Zahlen passen für jedes Fahrzeug mit einem Tank zwischen 1 und 60 Litern.',
    },
  ],
  og: {
    title: 'Wie weit kommst du mit diesem Tank?',
    description:
      'Gib Tank, Verbrauch und Reserve ein, um deine Reichweite zu sehen, und zieh eine GPX-Datei deiner Route hierher, um zu sehen, wo du tanken musst.',
  },
  toolName: 'Traceata Reichweitenrechner',
  steps: [
    { title: 'Nutzbarer Kraftstoff.', body: 'Der Tank minus die Reserve, die du behältst.' },
    { title: 'Echter Verbrauch.', body: 'Dein Durchschnitt plus ein Aufschlag für sportliches Fahren.' },
    { title: 'Reichweite.', body: 'Nutzbarer Kraftstoff geteilt durch den Verbrauch.' },
    { title: 'Tankstopps.', body: 'Wo der Tank entlang deiner Route die Reserve erreicht.' },
  ],
  privacy: [
    'Der Rechner läuft in deinem Browser. Eine GPX-Datei, die du hierher ziehst, wird auf deinem Gerät gelesen und nie hochgeladen. Die Karte lädt Kacheln von OpenFreeMap; der Kachelserver sieht den Bereich, aber nie deine Routendatei.',
  ],
  app: {
    heading: 'Fahr sie, dann behalte sie',
    body: 'Traceata, unsere iPhone-App, zeichnet deine Fahrten mit Tempo, Distanz und deinen Fotos auf der Route auf deinem Handy auf und macht kurze Videos daraus. Kein Konto.',
  },
  kicker: 'Kostenloser Reichweitenrechner',
  heading: 'Wie weit kommst du mit diesem Tank?',
  dek: 'Gib Tank, Verbrauch und Reserve ein, um deine Reichweite zu sehen, und zieh eine GPX-Datei deiner Route hierher, um zu sehen, wo du tanken musst.',
  toolLabel: 'Reichweitenrechner',
  howToHeading: 'So wird die Reichweite berechnet',
  table: {
    heading: 'Reichweite für gängige Tanks',
    caption: 'Reichweite mit vollem Tank, {pct} % Reserve behalten, auf 5 km gerundet',
    tank: 'Tank',
    note: '1 US gal = 3,79 L, 1 UK gal = 4,55 L, 100 km = 62 mi.',
  },
  tool: {
    noScript: 'Der Rechner braucht JavaScript. Die Tabelle unten zeigt die Reichweite gängiger Tanks und Verbräuche.',
    formLabel: 'Dein Motorrad und deine Route',
    bikeHeading: 'Dein Motorrad',
    tank: 'Tankgröße',
    consumption: 'Verbrauch',
    reserveMode: { legend: 'Reserve', percent: 'Prozent', amount: 'Menge' },
    reserve: 'Reserve behalten',
    reserveHint: 'Was du als Sicherheitsreserve im Tank behältst. Viele Fahrer heben die Reserve für Notfälle auf.',
    margin: {
      label: 'Aufschlag für sportliches Fahren',
      none: 'Keiner',
      more: '+{n} % Verbrauch',
      hint: 'Schnelles Fahren, Gegenwind, ein Sozius, Gepäck oder Berge brauchen mehr Kraftstoff.',
    },
    distanceUnit: { label: 'Distanzen in', km: 'Kilometern', mi: 'Meilen' },
    routeHeading: 'Deine Route (optional)',
    route: 'Routendistanz',
    routeHint: 'Lass das Feld leer, um nur deine Reichweite zu sehen.',
    dropTitle: 'Zieh eine GPX-Datei deiner Route hierher',
    start: {
      label: 'Tankinhalt beim Start',
      full: 'Voller Tank',
      threeQuarters: '3/4 Tank',
      half: '1/2 Tank',
      quarter: '1/4 Tank',
    },
    resultsHeading: 'Deine Reichweite',
    rows: { full: 'Reichweite mit vollem Tank', usable: 'Reichweite bis zur Reserve' },
    noRoute: 'Füge eine Routendistanz oder eine GPX-Datei hinzu, um deine Tankstopps zu planen.',
    routeResultsHeading: 'Deine Route',
    stops: 'Tankstopps',
    tripFuel: 'Kraftstoff für die Tour',
    fillHeading: 'Spätestens hier tanken',
    fillNote: 'Tanke an der letzten Tankstelle vor jedem Punkt. Dieser Rechner weiß nicht, wo Tankstellen sind.',
    caveat:
      'Schätzungen aus den Zahlen, die du eingibst. Der echte Verbrauch ändert sich mit Tempo, Wind, Beladung und Straße, also plane einen Puffer ein und prüfe, wo die nächste Tankstelle ist.',
    map: {
      label: 'Deine Route mit den Punkten, bis zu denen du tanken solltest',
      unavailable: 'Die Karte kann in diesem Browser nicht angezeigt werden. Die Liste oben enthält jeden Punkt.',
    },
  },
};

export default copy;
