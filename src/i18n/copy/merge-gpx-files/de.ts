import type { MergeGpxFilesCopy } from './en';

const copy: MergeGpxFilesCopy = {
  title: 'GPX-Dateien online zusammenfügen, kostenlos | Traceata',
  description:
    'Füge mehrere GPX-Dateien zu einer Spur zusammen, nach Zeit geordnet, mit allen Wegpunkten. Kostenlos im Browser: Deine Dateien werden nie hochgeladen.',

  faqs: [
    {
      q: 'Werden meine GPX-Dateien hochgeladen?',
      a: 'Nein. Das Tool liest deine Dateien in deinem Browser, auf deinem eigenen Gerät. Sie werden nie hochgeladen, gespeichert oder irgendwohin gesendet, und sobald du die Seite schließt, bleibt nichts zurück. Das Einzige, was die Seite herunterlädt, ist der Kartenhintergrund von OpenFreeMap.',
    },
    {
      id: 'why-do-two-of-my-files-overlap',
      q: 'Warum überschneiden sich zwei meiner Dateien?',
      a: 'Meist haben zwei Geräte dieselbe Fahrt aufgezeichnet, etwa eine Uhr und ein Handy, oder eine Aufzeichnung wurde gestartet, bevor die vorige beendet war. Das Zusammenfügen funktioniert trotzdem, aber der überlappende Abschnitt wird doppelt gezeichnet. Wenn du die Fahrt nur einmal haben willst, entferne eine der beiden Dateien aus der Liste.',
    },
    {
      q: 'Bleiben Herzfrequenz und andere Daten beim Zusammenfügen erhalten?',
      a: 'Ja. Jeder Punkt behält seine Herzfrequenz, Trittfrequenz, Temperatur und andere Erweiterungen genau so, wie sie geschrieben wurden. Nutzen zwei Dateien dasselbe Präfix für unterschiedliche Erweiterungen, wird das Präfix der späteren Datei umbenannt, damit beide gültig bleiben.',
    },
    {
      q: 'Was passiert mit Wegpunkten?',
      a: 'Die Wegpunkte aus allen Dateien bleiben erhalten, in der Reihenfolge der Liste. Ein Wegpunkt mit demselben Namen wie ein früherer und höchstens 10 Meter davon entfernt gilt als Duplikat und wird weggelassen. Geplante Routen bleiben alle erhalten.',
    },
    {
      q: 'Wie viele Dateien kann ich zusammenfügen?',
      a: 'Bis zu 50 Dateien auf einmal und 200 MB insgesamt, höchstens 100 MB pro Datei. Das reicht für ein paar Monate täglicher Fahrten.',
    },
    {
      q: 'Kann ich GPX-Dateien auf dem iPhone zusammenfügen?',
      a: 'Ja. Tippe auf „GPX-Dateien wählen“ und wähle in „Dateien“ mehrere auf einmal aus, oder wähle eine und füge die anderen mit „Dateien hinzufügen“ hinzu.',
    },
  ],

  og: {
    title: 'GPX-Dateien zusammenfügen: eine Tour als eine Spur, ohne Upload',
    description:
      'Zieh mehrere GPX-Dateien hierher, prüfe ihre Reihenfolge und lade eine Datei herunter. Alles passiert in deinem Browser.',
  },
  tool: {
    name: 'Traceata GPX-Zusammenführung',
    requirements: 'Braucht einen Browser mit WebGL für die Karte',
  },
  steps: [
    {
      title: 'Füge die Dateien hinzu.',
      body: 'Zieh sie alle nach oben oder wähle sie aus; du kannst jederzeit weitere hinzufügen.',
    },
    {
      title: 'Prüfe die Reihenfolge.',
      body: 'Die Dateien sind nach Zeit sortiert. Verschiebe eine Datei bei Bedarf nach oben oder unten.',
    },
    {
      title: 'Wähle, wie sie verbunden werden.',
      body: 'Eine Spur behält Lücken zwischen den Dateien; eine Linie verbindet sie; getrennte Spuren halten jede Datei für sich.',
    },
    {
      title: 'Anwenden und herunterladen.',
      body: 'Prüfe die ganze Tour und tippe dann auf „GPX herunterladen“. Deine Originale werden nicht verändert.',
    },
  ],
  privacy: [
    'Das Tool liest deine Dateien in deinem Browser. Sie werden nie hochgeladen, gespeichert oder irgendwohin gesendet.',
    'Deine Originaldateien werden nicht verändert. „GPX herunterladen“ speichert eine neue Datei.',
    'Um die Karte zu zeichnen, lädt dein Browser Kartenkacheln von <a href="https://openfreemap.org/">OpenFreeMap</a>. Der Kachelserver sieht, welchen Bereich du anschaust, aber nie deine Dateien.',
  ],
  app: {
    heading: 'Die ganze Tour an einem Ort',
    body: 'Traceata, unsere iPhone-App, importiert GPX-, KML- und FIT-Dateien als Touren, die du auf deinem Handy behältst, mit deinen Fotos auf der Route. Kein Konto.',
  },
  kicker: 'Kostenlos GPX zusammenfügen',
  heading: 'GPX-Dateien zu einer Tour zusammenfügen.',
  dek: 'Füge eine Woche täglicher Spuren oder eine in Teilen aufgezeichnete Fahrt zu einer GPX-Datei zusammen. Die Dateien werden hier in deinem Browser gelesen und verlassen nie dein Gerät.',
  toolLabel: 'GPX zusammenfügen',
  howToHeading: 'So fügst du GPX-Dateien zusammen',
  dropTitle: 'GPX-Dateien zum Zusammenfügen hierher ziehen',
  dropButton: 'GPX-Dateien wählen',
};

export default copy;
