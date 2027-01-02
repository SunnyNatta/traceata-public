import type { GpxTrimmerCopy } from './en';

const copy: GpxTrimmerCopy = {
  title: 'GPX kürzen: Spur schneiden, Zuhause verbergen | Traceata',
  description:
    'Kürze Anfang und Ende einer GPX-Spur, verbirg alles nahe deinem Zuhause und entferne Zeiten. Kostenlos im Browser: Die Datei wird nie hochgeladen.',
  faqs: [
    {
      q: 'Wird meine GPX-Datei hochgeladen?',
      a: 'Nein. Das Tool liest deine Datei in deinem Browser, auf deinem eigenen Gerät. Sie wird nie hochgeladen, gespeichert oder irgendwohin gesendet, und sobald du die Seite schließt, bleibt nichts zurück. Das Einzige, was die Seite herunterlädt, ist der Kartenhintergrund von OpenFreeMap.',
    },
    {
      q: 'Bleiben Herzfrequenz und Trittfrequenz erhalten?',
      a: 'Ja, solange du „Sensor- und Gerätedaten“ nicht einschaltest. Herzfrequenz, Trittfrequenz und andere Erweiterungen bleiben in jedem Punkt, den du behältst, genau so, wie sie geschrieben wurden.',
    },
    {
      q: 'Warum liegt meine Privatzone nicht genau um mein Zuhause?',
      a: 'Der Mittelpunkt der Zone wird zufällig ein wenig verschoben, um ein Viertel bis die Hälfte ihres Radius, damit die Lücke in deiner Spur nicht direkt auf deine Haustür zeigt. Die Karte zeigt den Bereich, der verborgen wird.',
    },
    {
      q: 'Kann ich eine geplante Route kürzen?',
      a: 'Noch nicht. Das Tool kürzt aufgezeichnete Spuren; geplante Routen in der Datei bleiben, wie sie sind.',
    },
    {
      q: 'Nehmen andere Apps die gekürzte Datei an?',
      a: 'Die gekürzte Datei ist eine normale GPX-1.1-Datei und behält die Namensräume und Erweiterungen des Originals. Wir versprechen nichts darüber, wie ein anderer Dienst sie liest.',
    },
    {
      q: 'Wie groß darf eine Datei sein?',
      a: 'Bis zu 100 MB, dieselbe Grenze wie in der Traceata-App. Eine Tageswanderung öffnet sich sofort; Dateien mit Punkten aus mehreren Wochen können auf einem Handy ein paar Sekunden brauchen.',
    },
  ],
  og: {
    title: 'GPX kürzen: Spur schneiden und verbergen, wo du wohnst',
    description:
      'Zieh eine GPX-Datei hierher, schneide Anfang und Ende ab, verbirg dein Zuhause und lade eine saubere Kopie herunter. Alles passiert in deinem Browser.',
  },
  tool: { name: 'Traceata GPX-Kürzer', requirements: 'Braucht einen Browser mit WebGL für die Karte' },
  steps: [
    { title: 'Wähle die Datei.', body: 'Zieh eine .gpx-Datei nach oben oder wähle eine aus.' },
    {
      title: 'Wähle, was bleibt.',
      body: 'Verschiebe „Behalten von“ und „bis“. Die Karte zeigt in Gold, was bleibt.',
    },
    {
      title: 'Verbirg deine Orte.',
      body: 'Schalte eine Privatzone am Start oder am Ziel ein. Alles in der Nähe wird entfernt, auch wenn die Spur später noch einmal vorbeiführt.',
    },
    {
      title: 'Anwenden und herunterladen.',
      body: 'Wende das Kürzen an, prüfe die Zahlen und tippe dann auf „GPX herunterladen“. Deine Originaldatei wird nicht verändert.',
    },
  ],
  privacy: [
    'Das Tool liest deine Datei in deinem Browser. Sie wird nie hochgeladen, gespeichert oder irgendwohin gesendet.',
    'Privatzonen werden zufällig ein wenig verschoben, damit die Lücke in deiner Spur nicht auf ihren Mittelpunkt zeigt.',
    'Um die Karte zu zeichnen, lädt dein Browser Kartenkacheln von <a href="https://openfreemap.org/">OpenFreeMap</a>. Der Kachelserver sieht, welchen Bereich du anschaust, aber nie deine Datei.',
  ],
  app: {
    heading: 'Touren aufzeichnen, die privat bleiben',
    body: 'Traceata, unsere iPhone-App, behält jede Tour auf deinem Gerät: kein Konto, keine Kopie in der Cloud. Sie importiert GPX-, KML- und FIT-Dateien, und du entscheidest, was du teilst.',
  },
  kicker: 'Kostenlos GPX kürzen',
  heading: 'Eine GPX-Spur kürzen und verbergen, wo du wohnst.',
  dek: 'Schneide Anfang und Ende einer Spur ab, verbirg alles in der Nähe deines Zuhauses und lade eine saubere GPX-Datei zum Teilen herunter. Deine Datei wird hier in deinem Browser gelesen und verlässt nie dein Gerät.',
  toolLabel: 'GPX kürzen',
  howToHeading: 'So kürzt du eine GPX-Datei',
  dropTitle: 'GPX-Datei zum Kürzen hierher ziehen',
  dropButton: 'GPX-Datei wählen',
};

export default copy;
