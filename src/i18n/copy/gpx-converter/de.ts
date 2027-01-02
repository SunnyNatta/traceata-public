import type { GpxConverterCopy } from './en';

const copy: GpxConverterCopy = {
  title: 'GPX-Konverter: KML, KMZ, GeoJSON, TCX, CSV | Traceata',
  description:
    'Wandle GPX in KML, KMZ, GeoJSON, TCX oder CSV um und zurück. Kostenlos, und die Datei wird in deinem Browser umgewandelt: nie hochgeladen.',

  faqs: [
    {
      q: 'Wird meine Datei hochgeladen?',
      a: 'Nein. Der Konverter liest deine Datei in deinem Browser, auf deinem eigenen Gerät, und schreibt dort auch die neue Datei. Sie wird nie hochgeladen, gespeichert oder irgendwohin gesendet, und sobald du die Seite schließt, bleibt nichts zurück. Das Einzige, was die Seite herunterlädt, ist der Kartenhintergrund von OpenFreeMap.',
    },
    {
      q: 'Kann er FIT-Dateien umwandeln?',
      a: 'Noch nicht. FIT ist ein Binärformat von Garmin und anderen, und es zu lesen braucht viel mehr Code als die anderen Formate. Die Traceata-App auf dem iPhone importiert FIT-Dateien, ebenso wie GPX und KML.',
    },
    {
      q: 'Warum sind meine KML-Farben weg?',
      a: 'Eine KML-Datei kann Farben, Symbole und Ordner enthalten, aber eine Spur in GPX, GeoJSON, TCX oder CSV hat keinen Platz dafür, deshalb liest der Konverter sie nicht. KML, das du hier schreibst, hat einen einzigen Linienstil, Gold, für jede Spur gleich.',
    },
    {
      q: 'Wie öffne ich eine CSV in Excel mit den richtigen Umlauten?',
      a: 'Die CSV wird als UTF-8 mit Byte-Order-Mark gespeichert, an dem Excel und Numbers erkennen, wie Umlaute und Akzente richtig angezeigt werden. Öffne sie über „Datei“ > „Öffnen“ oder zieh sie auf die App. Zeigt Excel trotzdem seltsame Zeichen, nutze „Daten“ > „Aus Text/CSV“ und wähle UTF-8.',
    },
    {
      q: 'Was ist eine KMZ-Datei?',
      a: 'Eine KMZ ist eine gezippte KML-Datei, oft mit Symbolen oder Fotos daneben. Google Earth speichert solche Dateien. Der Konverter öffnet die KML darin und speichert KMZ als ZIP, das nur eine doc.kml enthält.',
    },
    {
      q: 'Warum ist TCX ausgegraut?',
      a: 'TCX ist ein Aktivitätsformat und braucht an jedem Punkt eine Zeit. Eine Route aus einem Planungs-Tool oder eine Datei, die ihre Zeiten verloren hat, hat keine, deshalb ist TCX dafür aus. GPX, KML, GeoJSON und CSV funktionieren trotzdem.',
    },
  ],

  og: {
    title: 'GPX-Konverter: KML, KMZ, GeoJSON, TCX, CSV, nie hochgeladen',
    description:
      'Zieh eine GPS-Datei hierher, prüfe sie auf der Karte und speichere sie als GPX, KML, KMZ, GeoJSON, TCX oder CSV. Alles passiert in deinem Browser.',
  },
  tool: {
    name: 'Traceata GPS-Dateikonverter',
    requirements: 'Braucht einen Browser mit WebGL für die Karte',
  },
  steps: [
    { title: 'Wähle die Datei.', body: 'GPX, KML, KMZ, GeoJSON, TCX oder CSV; das Format wird für dich erkannt.' },
    { title: 'Prüfe die Karte.', body: 'Sie zeigt, was gelesen wurde.' },
    { title: 'Wähle das neue Format.', body: 'Hinweise sagen dir, was nicht übernommen wird.' },
    { title: 'Herunterladen.', body: 'Die neue Datei wird auf deinem Gerät gespeichert.' },
  ],
  privacy: [
    'Der Konverter liest deine Datei in deinem Browser. Sie wird nie hochgeladen, gespeichert oder irgendwohin gesendet.',
    'Deine Originaldatei wird nicht verändert. Beim Herunterladen entsteht eine neue Datei.',
    'Um die Karte zu zeichnen, lädt dein Browser Kartenkacheln von <a href="https://openfreemap.org/">OpenFreeMap</a>. Der Kachelserver sieht, welchen Bereich du anschaust, aber nie deine Datei.',
  ],
  app: {
    heading: 'Hol deine Spuren in ein Reisetagebuch',
    body: 'Traceata, unsere iPhone-App, importiert GPX-, KML- und FIT-Dateien und behält jede Tour mit ihren Fotos und Notizen auf deinem Handy. Kein Konto.',
  },
  kicker: 'Kostenloser GPS-Dateikonverter',
  heading: 'GPX, KML, GeoJSON, TCX und CSV umwandeln.',
  dek: 'Bring eine Spur zwischen Apps, Karten und Tabellen hin und her. Die Datei wird hier in deinem Browser umgewandelt und verlässt nie dein Gerät.',
  toolLabel: 'GPS-Dateikonverter',
  howToHeading: 'So wandelst du eine GPS-Datei um',
  dropTitle: 'GPS-Datei zum Umwandeln hierher ziehen',
  dropButton: 'Datei wählen',
  dropFine: 'GPX, KML, KMZ, GeoJSON, TCX oder CSV. Deine Datei wird in diesem Browser gelesen und nie hochgeladen.',
  reference: {
    heading: 'Was jedes Format behält',
    intro:
      'Jedes Format behält die Linie einer Spur. Sie unterscheiden sich darin, was sie sonst noch enthalten können, deshalb listet der Tab „Exportieren“ vor dem Herunterladen auf, was nicht übernommen wird.',
    regionLabel: 'Was jedes Format behält',
    formatColumn: 'Format',
    columns: ['Spuren', 'Zeiten', 'Höhe', 'Wegpunkte', 'Sensordaten'],
    yes: 'Ja',
    no: 'Nein',
  },
};

export default copy;
