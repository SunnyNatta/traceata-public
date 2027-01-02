import type { TravelYearPosterCopy } from './en';

const copy: TravelYearPosterCopy = {
  title: 'Dein Reisejahr als Poster, aus GPX-Dateien | Traceata',
  description:
    'Mach aus einem Jahr GPX-Dateien ein Poster mit jeder Route, deiner Distanz, deinem Anstieg, deinen Tagen unterwegs und Ländern. Kostenlos, im Browser.',
  faqs: [
    {
      q: 'Werden meine Dateien hochgeladen?',
      a: 'Nein. Das Tool liest deine GPX-Dateien in deinem Browser, auf deinem eigenen Gerät, und zeichnet dort auch das Poster. Nichts wird hochgeladen, gespeichert oder irgendwohin gesendet, und sobald du die Seite schließt, bleibt nichts zurück. Es wird kein Kartendienst genutzt.',
    },
    {
      q: 'Woher kommen die Grenzen?',
      a: 'Von Natural Earth, einem gemeinfreien Kartendatensatz: Länder und die Bundesstaaten, Provinzen oder Bezirke darin. Die Grenzen werden mit dieser Website ausgeliefert und sind vereinfacht, daher werden sie auf deinem Gerät gezeichnet, und die Seite fragt bei keinem Kartendienst etwas an. Die Regionen eines Landes werden erst geladen, wenn eine deiner Spuren es durchquert.',
    },
    {
      q: 'Was zählt als Region?',
      a: 'Die erste Ebene innerhalb eines Landes, so wie Natural Earth sie zeichnet: Bundesstaaten in den USA, Provinzen in Kanada, Bundesländer in Deutschland. Manche Länder sind feiner unterteilt, so zeigt das Vereinigte Königreich Grafschaften und Frankreich Départements. Eine Region zählt, wenn mindestens 3 Punkte deiner vereinfachten Spuren darin liegen. Bleiben alle deine Touren in einem Land, nennt das Poster statt des Landes deine Regionen.',
    },
    {
      q: 'Warum fehlt ein Land, durch das ich gefahren bin?',
      a: 'Ein Land erscheint, wenn mindestens 3 Punkte deiner vereinfachten Spuren darin liegen. Eine Straße, die eine Grenze nur berührt, fügt also nicht das Nachbarland hinzu. Auch die Grenzen sind vereinfacht, deshalb kann ein sehr kleines Land oder ein kurzes Stück nahe einer Küste fehlen.',
    },
    {
      q: 'Kann ich ein Poster aus allen meinen Jahren machen?',
      a: 'Ja. Wähle „Alle Jahre“ in der Liste „Jahr“. Dateien ohne Zeiten erscheinen nur dort, weil das Tool nicht erkennen kann, zu welchem Jahr sie gehören.',
    },
    {
      q: 'Welche Apps können GPX-Dateien exportieren?',
      a: 'Die meisten Tracker und Rad- oder Wander-Apps können eine Fahrt oder Wanderung als GPX exportieren, meist über die Aktivitätsseite oder das Teilen-Menü. Die Seite zur Strava-Alternative auf dieser Website zeigt an einem Beispiel, wie du deine Fahrten exportierst und mitnimmst.',
    },
    {
      q: 'Kann ich es drucken?',
      a: 'Ja. Die Größe „Druck“ ist A3 hoch mit 200 dpi (2339 × 3307 Pixel), also wird es in A3 und kleiner scharf gedruckt. „Quadrat“ und „Story“ sind zum Teilen auf einem Bildschirm gedacht.',
    },
  ],
  og: {
    title: 'Dein Reisejahr auf einem Poster',
    description:
      'Zieh deine GPX-Dateien hierher: jede Route auf einem Bild, mit Gesamtwerten und Ländern. Alles passiert im Browser, deine Dateien verlassen nie dein Gerät.',
  },
  tool: { name: 'Traceata Reisejahr-Poster' },
  steps: [
    { title: 'Füge deine Dateien hinzu.', body: 'Zieh die GPX-Dateien eines Jahres hierher, oder mehrerer Jahre.' },
    { title: 'Wähle Jahr und Stil.', body: 'Night oder Paper; Quadrat, Story oder Druckgröße.' },
    { title: 'Prüfe die Zahlen.', body: 'Gesamtwerte, Länder und Regionen stammen aus den Dateien selbst.' },
    { title: 'Herunterladen.', body: 'Ein PNG, fertig zum Teilen oder Drucken.' },
  ],
  privacy: [
    'Deine Dateien werden in deinem Browser gelesen und nie hochgeladen.',
    'Das Poster wird auf deinem Gerät gezeichnet. Es wird kein Kartendienst genutzt, also erfährt niemand, wo du warst.',
    'Anfang und Ende jeder Spur werden standardmäßig weggelassen, damit dein Zuhause nicht zu sehen ist.',
  ],
  app: {
    heading: 'Nächstes Jahr: jede Tour mit ihren Fotos aufbewahren',
    body: 'Traceata, unsere iPhone-App, zeichnet deine Touren auf, behält sie mit deinen Fotos und Notizen auf deinem Handy und macht kurze Videos daraus. Kein Konto.',
  },
  kicker: 'Kostenloses Reiseposter',
  heading: 'Dein Reisejahr auf einem Poster.',
  dek: 'Zieh deine GPX-Dateien hierher und bekomme jede Route auf einem Bild, mit deiner Distanz, deinem Anstieg, deinen Tagen unterwegs und den Ländern, die du durchquert hast. Im Browser erstellt: Deine Dateien verlassen nie dein Gerät.',
  toolLabel: 'Reisejahr-Poster',
  howToHeading: 'So machst du dein Reiseposter',
  counted: {
    heading: 'Wie die Zahlen gezählt werden',
    rows: [
      { id: 'distance', body: 'Der Abstand zwischen je zwei Punkten in jeder Datei, addiert.' },
      {
        id: 'climb',
        body: 'Die Anstiege zwischen den Punkten, ohne Änderungen unter 3 Metern, die meist GPS-Rauschen sind.',
      },
      {
        id: 'moving',
        body: 'Vom ersten bis zum letzten Punkt jeder Datei, addiert. Es zählen nur Dateien mit Zeiten.',
      },
      {
        id: 'days',
        body: 'Die verschiedenen Kalendertage mit mindestens einem Punkt, in der Zeitzone, die die Datei nennt, oder der deines Geräts, wenn sie keine nennt.',
      },
      { id: 'trips', body: 'Die Anzahl der Dateien auf dem Poster.' },
      {
        id: 'countries',
        body: 'Länder, in denen mindestens 3 Punkte deiner vereinfachten Spuren liegen, in der Reihenfolge, in der du sie zuerst erreicht hast.',
      },
      {
        id: 'regions',
        body: 'Bundesstaaten, Provinzen oder Bezirke, in denen mindestens 3 Punkte deiner vereinfachten Spuren liegen. Bleibt jede Tour in einem Land, tritt „Regionen“ an die Stelle von „Länder“, und das Poster listet deine Regionen auf.',
      },
    ],
    note: 'Ein Gesamtwert, der 0 wäre, weil deine Dateien keine Zeiten oder keine Höhendaten haben, wird vom Poster weggelassen.',
  },
  workspace: {
    dropTitle: 'Zieh deine GPX-Dateien hierher',
    dropButton: 'GPX-Dateien wählen',
    dropFine: 'Deine Dateien werden in diesem Browser gelesen. Sie werden nie hochgeladen, und nichts wird aufbewahrt.',
    addMore: 'Weitere Dateien hinzufügen',
    year: 'Jahr',
    titleLabel: 'Titel',
    subtitle: 'Untertitel',
    look: 'Stil',
    night: 'Night',
    paper: 'Paper',
    size: 'Größe',
    square: 'Quadrat',
    story: 'Story',
    print: 'Druck',
    units: 'Einheiten',
    kilometres: 'Kilometer',
    miles: 'Meilen',
    nautical: 'Seemeilen',
    hide: 'Anfang und Ende jeder Spur verbergen',
    hideHint: 'Lässt an jedem Ende 200 m weg, damit das Poster nicht zeigt, wo du wohnst.',
    download: 'Poster herunterladen (PNG)',
    share: 'Teilen …',
    preview: 'Poster-Vorschau',
    credit: 'Länder- und Regionsgrenzen: <a href="https://www.naturalearthdata.com/">Natural Earth</a>.',
  },
};

export default copy;
