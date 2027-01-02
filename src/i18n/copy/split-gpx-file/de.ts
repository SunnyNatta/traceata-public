import type { SplitGpxFileCopy } from './en';

const copy: SplitGpxFileCopy = {
  title: 'GPX-Datei nach Tag oder Distanz teilen, kostenlos | Traceata',
  description:
    'Teile eine GPX-Spur in Tage, Etappen oder gleiche Teile, oder schneide sie, wo du willst. Kostenlos im Browser: Die Datei wird nie hochgeladen.',

  faqs: [
    {
      q: 'Wird meine GPX-Datei hochgeladen?',
      a: 'Nein. Das Tool liest deine Datei in deinem Browser, auf deinem eigenen Gerät. Sie wird nie hochgeladen, gespeichert oder irgendwohin gesendet, und sobald du die Seite schließt, bleibt nichts zurück. Das Einzige, was die Seite herunterlädt, ist der Kartenhintergrund von OpenFreeMap.',
    },
    {
      q: 'Welche Zeitzone nutzt „Teilen nach Tag“?',
      a: 'Standardmäßig die Zeitzone, die in den Zeiten der Datei selbst steht, sodass ein Tag um Mitternacht dort endet, wo du unterwegs warst. Du kannst stattdessen auf die Zeitzone dieses Geräts umschalten. Tage ohne Punkte ergeben keinen Teil.',
    },
    {
      q: 'Warum ist der Schnittpunkt in beiden Teilen?',
      a: 'Wenn du in gleiche Teile oder an selbst gewählten Punkten teilst, beendet der Schnittpunkt einen Teil und beginnt den nächsten, damit die Teile auf der Karte lückenlos aneinanderschließen. Beim Teilen nach Tag oder an Stopps landet jeder Punkt in genau einem Teil.',
    },
    {
      q: 'Was passiert mit Wegpunkten und Routen?',
      a: 'Jeder Wegpunkt kommt in den Teil mit dem Punkt, der ihm am nächsten liegt, oder in jeden Teil, wenn du „Wegpunkte in jeden Teil kopieren“ ankreuzt. Geplante Routen in der Datei bleiben in Teil 1. Herzfrequenz, Trittfrequenz und andere Erweiterungen bleiben an jedem Punkt.',
    },
    {
      q: 'Wie öffne ich das ZIP auf dem iPhone?',
      a: 'Tippe in der App „Dateien“ auf das ZIP, und das iPhone entpackt es in einen Ordner. Um einen Teil zu nutzen, öffne ihn von dort, oder lade stattdessen einen einzelnen Teil herunter.',
    },
    {
      q: 'Gibt es eine Größengrenze?',
      a: 'Bis zu 100 MB für die Datei, die du öffnest, dieselbe Grenze wie in der Traceata-App. Sie lässt sich in bis zu 100 Teile teilen.',
    },
  ],

  og: {
    title: 'GPX-Datei teilen: eine Datei pro Tag oder Etappe, ohne Upload',
    description:
      'Zieh eine GPX-Datei hierher, wähle, wie sie geteilt wird, und lade die Teile einzeln oder als ZIP herunter. Alles passiert in deinem Browser.',
  },
  tool: {
    name: 'Traceata GPX-Teiler',
    requirements: 'Braucht einen Browser mit WebGL für die Karte',
  },
  steps: [
    { title: 'Wähle die Datei.', body: 'Zieh eine .gpx-Datei nach oben oder wähle eine aus.' },
    {
      title: 'Wähle, wie geteilt wird.',
      body: 'Nach Tag, an Stopps, in gleiche Teile oder an Punkten, die du auf der Karte wählst.',
    },
    {
      title: 'Prüfe die Teile.',
      body: 'Jeder Teil steht mit Distanz und Zeit in der Liste und wird in seiner eigenen Farbe gezeichnet.',
    },
    { title: 'Herunterladen.', body: 'Einen Teil nach dem anderen oder alle zusammen als ZIP.' },
  ],
  privacy: [
    'Das Tool liest deine Datei in deinem Browser. Sie wird nie hochgeladen, gespeichert oder irgendwohin gesendet.',
    'Deine Originaldatei wird nicht verändert. Jeder Download ist eine neue Datei.',
    'Um die Karte zu zeichnen, lädt dein Browser Kartenkacheln von <a href="https://openfreemap.org/">OpenFreeMap</a>. Der Kachelserver sieht, welchen Bereich du anschaust, aber nie deine Datei.',
  ],
  app: {
    heading: 'Eine Tour, jeder Tag davon',
    body: 'Traceata, unsere iPhone-App, importiert GPX-, KML- und FIT-Dateien und behält jede Tour mit ihren Fotos und Notizen auf deinem Handy. Kein Konto.',
  },
  kicker: 'Kostenlos GPX teilen',
  heading: 'Eine GPX-Datei in Tage oder Etappen teilen.',
  dek: 'Teile eine lange Aufzeichnung in eine Datei pro Tag, an langen Stopps, in gleiche Teile oder wo immer du willst. Die Datei wird hier in deinem Browser gelesen und verlässt nie dein Gerät.',
  toolLabel: 'GPX teilen',
  howToHeading: 'So teilst du eine GPX-Datei',
  dropTitle: 'GPX-Datei zum Teilen hierher ziehen',
  dropButton: 'GPX-Datei wählen',
};

export default copy;
