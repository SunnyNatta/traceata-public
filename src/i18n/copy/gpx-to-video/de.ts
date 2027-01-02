import type { GpxToVideoCopy } from './en';

const copy: GpxToVideoCopy = {
  title: 'GPX zu Video: Route animieren, kostenlos, ohne Upload | Traceata',
  description:
    'Mach aus einer GPX-Datei ein Tourvideo: Die Route zeichnet sich auf der Karte, während Distanz, Zeit und Anstieg hochzählen. Kostenlos, im Browser.',
  faqs: [
    {
      q: 'Wird meine GPX-Datei für das Video hochgeladen?',
      a: 'Nein. Dein Browser liest die Datei und zeichnet jedes Bild auf deinem Gerät. Nur der Kartenhintergrund wird heruntergeladen, von OpenFreeMap.',
    },
    {
      q: 'Was bekomme ich?',
      a: 'Eine MP4-Datei in 720p oder 1080p, hoch, quadratisch oder breit, 15, 30 oder 60 Sekunden lang, fertig für Instagram, TikTok, YouTube oder eine Nachricht.',
    },
    {
      q: 'Funktioniert es auf iPhone und Android?',
      a: 'Ja, in einer aktuellen Version von Safari, Chrome, Edge oder Firefox. Ein Handy braucht für das Video etwas länger als ein Computer.',
    },
    {
      q: 'Meine Datei hat keine Zeiten. Kann daraus trotzdem ein Video werden?',
      a: 'Ja. Die Route zeichnet sich dann gleichmäßig über ihre Länge, und die Zeit fehlt in den Werten.',
    },
    {
      q: 'Warum steht in der Ecke ein Kartenvermerk?',
      a: 'Die Karte beruht auf Daten von OpenStreetMap, deren Lizenz überall dort eine Quellenangabe verlangt, wo die Karte gezeigt wird, auch in einem Video.',
    },
  ],
  og: {
    title: 'GPX zu Video: deine Route im Browser animieren',
    description:
      'Zieh eine GPX-Datei hierher und bekomme ein MP4, in dem sich die Route auf der Karte zeichnet, während Distanz, Zeit und Anstieg hochzählen. Ohne Upload.',
  },
  tool: {
    name: 'Traceata GPX zu Video',
    requirements: 'Braucht einen Browser mit WebGL und WebCodecs-Videokodierung',
  },
  steps: [
    {
      title: 'Öffne die Spur.',
      body: 'Zieh eine GPX-Datei hierher, oder eine KML-, TCX- oder GeoJSON-Datei. Füge im Tab „Fotos“ Fotos hinzu, wenn du sie im Video haben willst.',
    },
    {
      title: 'Wähle Format und Länge.',
      body: 'Hoch für Storys, quadratisch für einen Feed, breit für einen Bildschirm. 15, 30 oder 60 Sekunden, in 720p oder 1080p.',
    },
    {
      title: 'Erstelle es und speichere das MP4.',
      body: 'Dein Browser zeichnet jedes Bild und speichert ein MP4, das du überall posten kannst. Nichts wird hochgeladen.',
    },
  ],
  privacy: [
    'Deine Spur und deine Fotos werden in deinem Browser gelesen. Das Video entsteht auf deinem Gerät, und nichts davon wird hochgeladen, gespeichert oder irgendwohin gesendet.',
    'Um die Karte zu zeichnen, lädt dein Browser Kartenkacheln von <a href="https://openfreemap.org/">OpenFreeMap</a>. Der Kachelserver sieht, welchen Bereich du anschaust, aber nie deine Dateien.',
  ],
  app: {
    heading: 'Lieber Satellitenkarten und automatisch ausgewählte Fotos?',
    body: 'Die Traceata-App auf dem iPhone zeichnet die Tour auf, findet deine Fotos anhand von Zeit und Ort und erstellt das Video mit Satellitenkarten, Notizen und bis zu 4K. Bis zu 5 Touren behältst du kostenlos. <a href="/trip-video/">Tourvideos in der App ansehen</a>.',
  },
  kicker: 'Kostenloses Tool',
  heading: 'Mach aus einer GPX-Datei ein Tourvideo',
  dek: 'Die Route zeichnet sich über die Karte, während Distanz, Zeit und Anstieg hochzählen. Deine Fotos können dort auftauchen, wo du sie aufgenommen hast. Alles entsteht in deinem Browser, und nichts wird hochgeladen.',
  toolLabel: 'GPX zu Video',
  howToHeading: 'So machst du aus einer GPX-Datei ein Video',
  dropTitle: 'GPX-Datei für ein Video hierher ziehen',
  dropButton: 'GPX-Datei wählen',
};

export default copy;
