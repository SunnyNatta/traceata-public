import type { GpxCleanerCopy } from './en';

const copy: GpxCleanerCopy = {
  title: 'GPX bereinigen: GPS-Ausreißer weg, weniger Punkte | Traceata',
  description:
    'Entferne GPS-Ausreißer und Stopp-Knäuel aus einer GPX-Spur und bring sie auf 500, 2.000 oder 10.000 Punkte. Kostenlos im Browser, ohne Upload.',

  faqs: [
    {
      q: 'Wird meine Datei hochgeladen?',
      a: 'Nein. Das Tool liest deine Datei in deinem Browser, auf deinem eigenen Gerät. Sie wird nie hochgeladen, gespeichert oder irgendwohin gesendet, und sobald du die Seite schließt, bleibt nichts zurück. Das Einzige, was die Seite herunterlädt, ist der Kartenhintergrund von OpenFreeMap.',
    },
    {
      q: 'Warum hat meine Spur Ausreißer?',
      a: 'Ein GPS-Signal kann von Gebäuden, Tunneln und Felswänden abprallen, sodass ein einzelner Punkt Hunderte Meter neben deinem wirklichen Standort landet. Die Spur springt hinaus und gleich wieder zurück. Ausreißer fügen Strecke hinzu, die du nie gefahren bist, und ein Höchsttempo, das du nie erreicht hast.',
    },
    {
      q: 'Ändert das Bereinigen meine Distanz?',
      a: 'Meist wird sie etwas kürzer, und deutlich kürzer, wenn es Ausreißer gab. Die Tabelle „Vorher und nachher“ zeigt Punkte, Distanz, max. Tempo und Anstieg für beide Versionen und markiert jeden Wert, der sich um mehr als 1 Prozent ändert.',
    },
    {
      q: 'Wie viele Punkte verträgt mein GPS-Gerät?',
      a: 'Das hängt vom Gerät ab. Sieh in seiner Anleitung oder auf seiner Supportseite nach, wie viele Punkte eine Spur höchstens haben darf, und wähle eine Grenze in dieser Höhe oder darunter. Das Tool behält die wichtigen Kurven und immer Anfang und Ende jedes Segments, damit die Form der Route erhalten bleibt.',
    },
    {
      q: 'Bleiben Herzfrequenzdaten erhalten?',
      a: 'Ja, an jedem Punkt, der bleibt. Ein entfernter Punkt nimmt seine eigene Herzfrequenz, Trittfrequenz und andere Sensordaten mit, und die verbleibenden Punkte werden nicht verändert. Wegpunkte und geplante Routen werden nie angerührt.',
    },
    {
      q: 'Kann es fehlende Höhendaten ergänzen?',
      a: 'Nein. Dafür bräuchte es einen Höhendienst, und deine Spur müsste an den Server eines anderen gesendet werden. Das Tool entfernt nur Punkte; es fügt nie Daten hinzu und ändert keine.',
    },
  ],

  og: {
    title: 'GPX bereinigen: GPS-Ausreißer entfernen, Punkte reduzieren',
    description:
      'Zieh eine GPX-Datei hierher, sieh die Ausreißer und Stopp-Knäuel, die entfernt würden, und lade eine saubere Spur herunter. Alles passiert in deinem Browser.',
  },
  tool: {
    name: 'Traceata GPX-Bereiniger',
    requirements: 'Braucht einen Browser mit WebGL für die Karte',
  },
  steps: [
    { title: 'Wähle die Datei.', body: 'Zieh eine .gpx-Datei nach oben oder wähle eine aus.' },
    { title: 'Prüfe, was entfernt wird.', body: 'Ausreißer erscheinen als rote Punkte auf der Karte.' },
    { title: 'Reduziere bei Bedarf.', body: 'Wähle eine Punktgrenze für ältere GPS-Geräte oder Websites.' },
    {
      title: 'Anwenden und herunterladen.',
      body: 'Mit „Widerrufen“ machst du es rückgängig, falls du es dir anders überlegst.',
    },
  ],
  privacy: [
    'Das Tool liest deine Datei in deinem Browser. Sie wird nie hochgeladen, gespeichert oder irgendwohin gesendet.',
    'Deine Originaldatei wird nicht verändert. Beim Herunterladen entsteht eine neue Datei.',
    'Um die Karte zu zeichnen, lädt dein Browser Kartenkacheln von <a href="https://openfreemap.org/">OpenFreeMap</a>. Der Kachelserver sieht, welchen Bereich du anschaust, aber nie deine Datei.',
  ],
  app: {
    heading: 'Spuren, die von Anfang an stimmen',
    body: 'Traceata, unsere iPhone-App, zeichnet deine Touren auf deinem Handy auf und behält sie dort, mit deinen Fotos und Notizen. Sie importiert auch GPX-, KML- und FIT-Dateien.',
  },
  kicker: 'Kostenlos GPX bereinigen',
  heading: 'Eine GPX-Spur bereinigen.',
  dek: 'Entferne GPS-Sprünge und das Punktgewirr langer Stopps, und bring die Spur auf so viele Punkte, wie dein Gerät verträgt. Deine Datei wird hier in deinem Browser gelesen und verlässt nie dein Gerät.',
  toolLabel: 'GPX bereinigen',
  howToHeading: 'So bereinigst du eine GPX-Datei',
  dropTitle: 'GPX-Datei zum Bereinigen hierher ziehen',
  dropButton: 'GPX-Datei wählen',
  reference: {
    heading: 'Was jede Regel macht',
    intro:
      'Die Regeln laufen in dieser Reihenfolge. Jede zeigt, wie viele Punkte sie entfernt, und die Tabelle zeigt die Zahlen vorher und nachher.',
    rows: [
      {
        label: 'GPS-Ausreißer entfernen',
        body: 'Ein Punkt ist ein Ausreißer, wenn die Spur viel schneller zu ihm und wieder weg springt, als deine Aktivität es zulässt (30 km/h zu Fuß, 120 km/h auf dem Rad, 300 km/h im Auto, 1.000 km/h auf dem Wasser, im Schnee oder in der Luft), oder, ohne Zeiten, wenn er mehr als 50 m von beiden Nachbarn entfernt ist und viel weiter, als diese voneinander entfernt sind. Der erste oder letzte Punkt fällt nur weg, wenn er mehr als 500 m vom Rest der Spur entfernt ist.',
      },
      {
        label: 'Stopp-Knäuel zusammenfassen',
        body: 'Von einer Folge von Punkten, die mindestens eine Minute lang (oder fünf Punkte lang, ohne Zeiten) innerhalb von 5, 10 oder 25 m um ihren Anfang bleibt, bleiben nur der erste und der letzte Punkt, damit die Dauer des Stopps in der Datei erhalten bleibt.',
      },
      {
        label: 'Doppelte Punkte entfernen',
        body: 'Ein Punkt am selben Ort, und zur selben Zeit, wie der vorige.',
      },
      {
        label: 'Reduzieren auf höchstens',
        body: 'Lässt die Punkte weg, die für die Form am wenigsten zählen, bis die Spur in die gewählte Grenze passt. Anfang und Ende jedes Segments bleiben. Der Hinweis sagt, wie weit eine Kurve sein muss, um erhalten zu bleiben.',
      },
    ],
  },
};

export default copy;
