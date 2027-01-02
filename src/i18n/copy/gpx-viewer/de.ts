import type { GpxViewerCopy } from './en';

const copy: GpxViewerCopy = {
  title: 'Kostenloser GPX-Viewer und -Editor, ohne Upload | Traceata',
  description:
    'Sieh eine GPX-Datei mit ihren Werten auf der Karte, kürze sie, verbirg dein Zuhause oder füge Dateien zusammen. Kostenlos, ohne Upload.',

  faqs: [
    {
      q: 'Wird meine GPX-Datei irgendwo hochgeladen?',
      a: 'Nein. Dein Browser liest die Datei auf deinem eigenen Gerät. Sie wird nie hochgeladen, gespeichert oder irgendwohin gesendet, und sobald du die Seite schließt, bleibt nichts zurück. Das Einzige, was die Seite herunterlädt, ist der Kartenhintergrund von OpenFreeMap.',
    },
    {
      q: 'Kostet das etwas, oder brauche ich ein Konto?',
      a: 'Nein. Der GPX-Viewer ist kostenlos, braucht kein Konto und hat keine Grenze, wie viele Dateien du öffnest. Eine weitere Datei ersetzt einfach die, die gerade angezeigt wird.',
    },
    {
      q: 'Funktioniert das auf dem iPhone?',
      a: 'Ja. Tippe auf „GPX-Datei wählen“ und wähle sie in „Dateien“, in iCloud Drive oder in einem Ordner, in dem du sie aus Mail oder per AirDrop gesichert hast. Verschiebe die Karte mit zwei Fingern, damit du mit einem Finger weiter die Seite scrollen kannst.',
    },
    {
      q: 'Warum ist der Anstieg niedriger als in einer anderen App?',
      a: 'Jede App glättet die Höhe anders. Dieser Viewer zählt Anstieg und Abstieg genauso wie die Traceata-App: Er addiert die Änderungen zwischen den Punkten und ignoriert jede Änderung unter 3 Metern, um GPS-Rauschen herauszufiltern.',
    },
    {
      q: 'Warum sehe ich keine Zeit und kein Tempo?',
      a: 'Zeit und Tempo brauchen eine Zeitangabe an jedem Punkt. Dateien aus Planungs-Tools oder Routenplanern enthalten oft nur Positionen. Dann zeigt der Viewer Distanz und Höhe und lässt Zeit und Tempo weg.',
    },
    {
      q: 'Kann ich hier eine GPX-Datei bearbeiten?',
      a: 'Ja. Der Tab „Kürzen“ schneidet Anfang und Ende der Spur ab, verbirgt alles in der Nähe deines Zuhauses oder des Orts, an dem du angekommen bist, und entfernt Zeiten oder Herzfrequenzdaten. Der Tab „Bereinigen“ entfernt GPS-Ausreißer und Punktknäuel von langen Stopps und kann die Spur auf eine Punktgrenze bringen. Der Tab „Teilen“ zerlegt eine lange Spur in Tage, Etappen oder gleiche Teile. Der Tab „Fotos“ legt deine Fotos über die Zeit auf die Spur und kann sie als Wegpunkte hinzufügen. Jede Änderung lässt sich rückgängig machen, und „GPX herunterladen“ speichert das Ergebnis als neue Datei.',
    },
    {
      q: 'Kann ich ein Video von meiner Spur machen?',
      a: 'Ja. Der Tab „Video“ macht aus der Spur ein MP4, in dem sich die Route auf der Karte selbst zeichnet, während Distanz, Zeit und Anstieg hochzählen. Es entsteht in deinem Browser, und nichts wird hochgeladen.',
    },
    {
      q: 'Kann ich meine Fotos auf der Spur sehen?',
      a: 'Ja. Füge im Tab „Fotos“ JPEG-Fotos hinzu. Jedes landet dort, wo du warst, als du es aufgenommen hast, zugeordnet über die Zeit, so wie in der Traceata-App. Deine Fotos werden weder hochgeladen noch verändert.',
    },
    {
      q: 'Kann ich hier GPX-Dateien zusammenfügen?',
      a: 'Ja. Zieh mehrere Dateien auf einmal hierher, oder öffne eine und füge die anderen im Tab „Zusammenführen“ hinzu. Sie werden nach Zeit geordnet, du wählst, wie sie verbunden werden, und „GPX herunterladen“ speichert die ganze Tour als eine Datei.',
    },
    {
      q: 'Wird die Originaldatei verändert?',
      a: 'Nein. In deine Datei wird nie etwas zurückgeschrieben. „GPX herunterladen“ speichert eine neue Kopie, und die Datei, die du geöffnet hast, bleibt genau so, wie sie war.',
    },
    {
      q: 'Kann der Viewer KML-, FIT- oder TCX-Dateien öffnen?',
      a: 'Ja bei KML, KMZ, GeoJSON, TCX und CSV: Sie öffnen sich wie eine GPX-Datei, und „Exportieren“ speichert sie in einem anderen Format. FIT wird noch nicht unterstützt; die Traceata-App auf dem iPhone importiert FIT-Dateien.',
    },
    {
      q: 'Wie groß darf eine Datei sein?',
      a: 'Bis zu 100 MB, dieselbe Grenze wie in der Traceata-App. Eine Tageswanderung öffnet sich sofort; Dateien mit Punkten aus mehreren Wochen können auf einem Handy ein paar Sekunden brauchen.',
    },
  ],

  og: {
    title: 'Kostenloser GPX-Viewer: deine Spur auf der Karte, nie hochgeladen',
    description:
      'Zieh eine GPX-Datei hierher und sieh Route, Distanz, Zeit, Tempo, Anstieg und Höhe. Alles passiert in deinem Browser.',
  },
  tool: {
    name: 'Traceata GPX-Viewer und -Editor',
    requirements: 'Braucht einen Browser mit WebGL für die Karte',
  },
  steps: [
    {
      title: 'Wähle die Datei.',
      body: 'Zieh eine .gpx-Datei auf das Feld oben oder wähle eine aus (KML, KMZ, GeoJSON, TCX und CSV öffnen sich auch). Auf dem iPhone öffnet sie sich aus „Dateien“, also funktionieren GPX-Dateien, die du aus Mail, per AirDrop oder in iCloud Drive gesichert hast.',
    },
    {
      title: 'Sieh sie auf der Karte.',
      body: 'Jede Spur und jede Route bekommt ihre eigene Farbe, Routen sind gestrichelt. Die runde Markierung ist der Start, die Fahne das Ziel. Tippe auf die Nadel eines Wegpunkts, um seinen Namen und seine Notiz zu lesen.',
    },
    {
      title: 'Lies das Panel.',
      body: 'Distanz, Zeit, Tempo, Anstieg sowie höchster und tiefster Punkt stehen im Infopanel. Auf einem Handy ziehst du es nach oben für mehr Details oder nach unten, um mehr von der Karte zu sehen. Fahr über die Tempo- und Höhendiagramme, um zu sehen, wo jeder Abschnitt der Tour lag.',
    },
    {
      title: 'Bearbeite sie bei Bedarf.',
      body: 'Mit den Tabs oben im Panel kannst du die Datei kürzen, GPS-Ausreißer bereinigen, sie in Tage oder Etappen teilen, mit anderen zusammenfügen oder als KML, GeoJSON, TCX oder CSV exportieren. Jede Änderung lässt sich rückgängig machen, und „GPX herunterladen“ speichert das Ergebnis.',
    },
    {
      title: 'Öffne die nächste.',
      body: 'Eine neue Datei ersetzt die angezeigte. Um stattdessen mehrere Dateien zu verbinden, zieh sie zusammen hierher oder nutze den Tab „Zusammenführen“. Oder füge deine Fotos hinzu, um sie auf der Route zu sehen. Nichts wird gespeichert.',
    },
  ],
  privacy: [
    'Die meisten Online-GPX-Viewer laden deine Datei auf ihren Server hoch, um sie zu zeichnen. Dieser nicht: Dein Browser liest die Datei auf deinem Gerät, und sie ist weg, sobald du die Seite schließt. Kein Konto, keine Cookies, keine gespeicherte Kopie.',
    'Um Straßen und Gelände zu zeichnen, lädt dein Browser Kartenkacheln von <a href="https://openfreemap.org/">OpenFreeMap</a>. Wie bei jeder Website sieht der Kachelserver deine IP-Adresse und welchen Teil der Karte du anschaust, aber nie deine Spur.',
  ],
  app: {
    heading: 'Bewahre deine Touren mit deinen Fotos auf',
    body: 'Traceata, unsere iPhone-App, importiert GPX-, KML- und FIT-Dateien sowie Workouts aus Apple Health (<a href="/blog/import-gpx-fit-apple-health/">so holst du alte Touren in die App</a>) und legt die Fotos, die du gemacht hast, auf die Route. Wie dieser Viewer behält sie alles auf deinem Gerät.',
  },
  kicker: 'Kostenloser GPX-Viewer und -Editor',
  heading: 'Eine GPX-Datei ansehen und bearbeiten, ohne sie hochzuladen.',
  dek: 'Zieh eine GPX-Datei hierher und sieh die Route, ihre Zahlen und Diagramme. Dann kürze sie, verbirg, wo du wohnst, und lade eine saubere Kopie herunter. Deine Datei wird hier in deinem Browser gelesen und verlässt nie dein Gerät.',
  toolLabel: 'GPX-Arbeitsbereich',
  howToHeading: 'So siehst du eine GPX-Datei an',
  reference: {
    heading: 'Was die Zahlen bedeuten',
    intro:
      'Der Viewer berechnet jede Zahl genauso wie die Traceata-App, wenn sie eine GPX-Datei importiert. So zeigt eine Datei hier und in der App dieselben Werte. Alle Spuren, Segmente und Routen in der Datei zählen als eine Tour.',
    rows: [
      {
        label: 'Distanz',
        body: 'Der Abstand zwischen je zwei Punkten, über die Erdoberfläche gemessen und addiert.',
      },
      {
        label: 'Zeit',
        body: 'Von der Zeit des ersten Punkts bis zu der des letzten. Dafür braucht jeder Punkt eine Zeit.',
      },
      { label: 'Durchschnittstempo', body: 'Distanz geteilt durch Zeit.' },
      {
        label: 'Max. Tempo',
        body: 'Der schnellste Abschnitt von 5 bis 10 Sekunden, nachdem GPS-Sprünge entfernt wurden, damit ein einzelner schlechter Punkt nicht 300 km/h anzeigen kann.',
      },
      {
        label: 'Anstieg und Abstieg',
        body: 'Das Auf und Ab zwischen den Punkten, ohne Änderungen unter 3 Metern, die meist GPS-Rauschen sind.',
      },
      { label: 'Höchster und tiefster Punkt', body: 'Die größte und die geringste Höhe in der Datei.' },
      {
        label: 'Kartenebene',
        body: 'Färbt die Route nach Tempo (von schnell bis Stillstand, auf einer Skala für Gehen, Radfahren oder Autofahren) oder nach Höhe. Dafür braucht die Datei Zeiten oder Höhendaten.',
      },
    ],
  },
};

export default copy;
