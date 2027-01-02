import type { LocationHistoryViewerCopy } from './en';

/** Google's own help page on exporting the Timeline (linked from an answer and a step). */
const GOOGLE_HELP = 'https://support.google.com/maps/answer/6258979';

const copy: LocationHistoryViewerCopy = {
  title: 'Google-Standortverlauf ansehen, privat | Traceata',
  description:
    'Öffne deinen Google Maps Timeline-Export im Browser: Heatmap, Touren, Orte und Länder nach Jahr. Dein Standortverlauf wird nie hochgeladen.',
  faqs: [
    {
      q: 'Wird mein Standortverlauf hochgeladen?',
      a: 'Nein. Der Viewer liest deine Datei in deinem Browser, auf deinem eigenen Gerät. Sie wird nie hochgeladen, gespeichert oder irgendwohin gesendet, und wenn du die Seite schließt, ist sie gelöscht. Das Einzige, was dein Gerät verlässt, ist eine Anfrage nach Kartenkacheln, und zwar erst, nachdem du auf „Auf einer Karte zeigen“ getippt hast.',
    },
    {
      q: 'Wie exportiere ich meine Google Maps Timeline?',
      a: 'Google erklärt es auf seiner eigenen Hilfeseite. Die Schritte unterscheiden sich je nach Handy und App-Version, folge also Googles Seite statt einer Kopie davon hier.',
      link: { href: GOOGLE_HELP, label: 'Google Maps Timeline verwalten (Google Maps-Hilfe)' },
    },
    {
      q: 'Welche Dateien kann er öffnen?',
      a: 'Timeline-Exporte aus der Google Maps-App, in beiden Formen, die die App schreibt (ein Objekt mit semanticSegments oder eine Liste von Segmenten), und die ältere Records.json aus Google Takeout. Andere JSON-Dateien werden mit einer Meldung abgelehnt.',
    },
    {
      q: 'Warum fehlen manche Touren?',
      a: 'Eine Tour braucht mindestens eine Nacht mehr als 100 km von deinem Wohnort entfernt, und der Viewer ermittelt das daraus, wo du um 3 Uhr morgens warst. Hat der Export Lücken oder hast du die Nacht näher als 100 km verbracht, wird keine Tour angezeigt.',
    },
    {
      q: 'Meine Datei ist riesig. Öffnet sie sich?',
      a: 'Dateien bis 512 MB lassen sich öffnen. Ein Computer schafft das besser als ein Handy: Die ganze Datei muss in den Speicher deines Browsers passen. Reicht der Speicher nicht, sagt die Seite es dir.',
    },
    {
      q: 'Kann ich eine Tour in die Traceata-App übernehmen?',
      a: 'Ja. Tippe bei einer Tour oder einem Tag auf „Als GPX speichern“ und importiere die Datei dann in die Traceata-App, die GPX liest.',
    },
  ],
  og: {
    title: 'Sieh deinen Standortverlauf, ohne ihn herzugeben',
    description:
      'Öffne deine aus Google Maps exportierte Timeline-Datei und sieh, wo du warst, nach Jahr. Sie wird im Browser gelesen und verlässt nie dein Gerät.',
  },
  tool: { name: 'Traceata Standortverlauf-Viewer' },
  steps: [
    {
      title: 'Exportiere deine Timeline.',
      body: `Such in der Google Maps-App die Option, deine Timeline-Daten zu exportieren, oder nutze einen älteren Export aus Google Takeout. Siehe <a href="${GOOGLE_HELP}" rel="noopener">Googles Hilfeseite</a>.`,
    },
    {
      title: 'Öffne die Datei hier.',
      body: 'Zieh sie auf die Seite oder wähle sie aus. Sie wird auf deinem Gerät gelesen.',
    },
    { title: 'Wähle ein Jahr.', body: 'Sieh die Heatmap, deine Touren, Orte und Länder.' },
    {
      title: 'Speichere eine Tour als GPX.',
      body: 'Öffne sie im GPX-Viewer oder importiere sie in die Traceata-App.',
    },
  ],
  privacy: [
    'Dein Standortverlauf wird in deinem Browser gelesen. Er wird nie hochgeladen, gespeichert oder irgendwohin gesendet, und wenn du die Seite schließt, ist er gelöscht.',
    'Wo du wohnst, wird auf deinem Gerät ermittelt, um deine Touren zu finden. Es wird nie angezeigt und bleibt aus den GPX-Dateien, die du speicherst, heraus.',
    'Die Karte ist aus, bis du sie öffnest. Dann lädt dein Browser Kartenkacheln von OpenFreeMap für die Bereiche, die du anschaust; der Kachelserver sieht diese Bereiche, aber nie deine Datei.',
  ],
  app: {
    heading: 'Behalte deine Touren, nicht jeden deiner Schritte',
    body: 'Traceata, unsere iPhone-App, zeichnet die Touren auf, die du auswählst, mit deinen Fotos und Notizen, und behält sie auf deinem Handy. Sie importiert GPX-Dateien, also kann eine hier gespeicherte Tour direkt hinein. <a href="/google-maps-timeline-alternative/">Vergleiche sie mit Google Maps Timeline</a>.',
  },
  kicker: 'Kostenloser Standortverlauf-Viewer',
  heading: 'Sieh deinen Standortverlauf, ohne ihn herzugeben.',
  dek: 'Öffne die Timeline-Datei, die du aus Google Maps exportiert hast, und sieh Jahr für Jahr, wo du warst, mit deinen Touren, Orten und Ländern. Die Datei wird hier in deinem Browser gelesen und verlässt nie dein Gerät.',
  toolLabel: 'Standortverlauf-Viewer',
  howToHeading: 'So siehst du deine Google Maps Timeline an',
  workspace: {
    dropTitle: 'Zieh deine Standortverlauf-Datei hierher',
    dropButton: 'Datei wählen',
    dropFine:
      'Dein Standortverlauf wird in diesem Browser gelesen. Er wird nie hochgeladen, und nichts wird aufbewahrt, auch nicht nach einem Neuladen.',
    again: 'Andere Datei öffnen',
    units: 'Einheiten',
    kilometres: 'Kilometer',
    miles: 'Meilen',
    nautical: 'Seemeilen',
    year: 'Jahr',
    month: 'Monat',
    stats: {
      distance: 'Zurückgelegte Distanz',
      places: 'Besuchte Orte',
      countries: 'Länder',
      days: 'Aufgezeichnete Tage',
    },
    ways: 'Fortbewegungsarten',
    waysEmpty: 'In diesem Zeitraum gibt es keine Bewegungen mit Distanz.',
    waysCaption: 'Distanz nach Fortbewegungsart',
    wayColumn: 'Fortbewegungsart',
    distanceColumn: 'Distanz',
    shareColumn: 'Anteil',
    countries: 'Länder',
    countriesEmpty: 'In diesem Zeitraum wurden keine Länder gefunden.',
    map: 'Karte',
    mapShow: 'Auf einer Karte zeigen',
    mapHint:
      'Lädt Kartenkacheln von OpenFreeMap für die Bereiche, die du anschaust. Der Kachelserver sieht diese Bereiche, aber nie deine Datei.',
    mapLabel: 'Karte deines Standortverlaufs',
    mapUnavailable: 'Dieser Browser kann die Karte nicht zeichnen. Die Zahlen oben funktionieren trotzdem.',
    fit: 'Alles zeigen',
    trips: 'Touren',
    tripsHint:
      'Eine Tour ist eine Folge von Nächten, die du mehr als 100 km von deinem Wohnort entfernt verbracht hast. Wo du wohnst, wird auf diesem Gerät ermittelt und nie angezeigt.',
    tripsEmpty: 'In diesem Zeitraum wurden keine Touren gefunden.',
    day: 'Ein Tag',
    pickDay: 'Tag wählen',
    dayEmpty: 'An diesem Tag wurde nichts aufgezeichnet.',
    hide: 'Rund um dein Zuhause verbergen',
    hideHint:
      'Lässt in den GPX-Dateien, die du speicherst, alles im Umkreis von 500 m um deinen Wohnort weg. Er wird nie angezeigt oder geschrieben.',
  },
};

export default copy;
