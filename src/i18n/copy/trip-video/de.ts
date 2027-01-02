import type { TripVideoCopy } from './en';
import type { Faq } from '../../../site';

const faqs: Faq[] = [
  {
    q: 'Wie mache ich aus meiner Tour ein Video mit meinen Fotos?',
    a: 'Zeichne die Tour in Traceata auf oder importiere sie, öffne sie dann und erstelle ein Tourvideo. Traceata wählt die Fotos dieser Tour für dich aus. Wähle den Look, das Format und die Länge, und das Video entsteht auf deinem iPhone.',
  },
  {
    q: 'Brauche ich ein Konto, oder muss ich meine Tour hochladen?',
    a: 'Nein. Traceata hat kein Konto und keine Server. Deine Route und deine Fotos werden auf deinem iPhone gelesen, und das Video wird dort erstellt, ohne Upload und ohne Warteschlange. Deine Tour wird nur hochgeladen, wenn du sie teilst. Die Kartenbilder kommen von Apple Maps.',
  },
  {
    q: 'Woher weiß die App, wohin meine Fotos gehören?',
    a: 'Traceata schaut, wann und wo jedes Foto in deiner Mediathek entstanden ist, und setzt es auf die Route. Kein Markieren, kein Ziehen. Die App wählt Fotos für das Video aus, und du kannst bestimmen, welche gezeigt werden. Deine Fotos bleiben in deiner Fotomediathek; Traceata kopiert sie nie und lädt sie nie hoch.',
  },
  {
    q: 'Kann ich ein Video von einer Tour machen, die Jahre zurückliegt?',
    a: 'Ja. Importiere die alte Spur als GPX-, KML- oder FIT-Datei. Enthält die Datei Zeiten, werden Fotos aus deiner Mediathek der Tour anhand der Zeit zugeordnet, und die Tour kann wie jede andere zum Video werden.',
  },
  {
    q: 'Kann ich ein Workout aus Apple Health oder von der Apple Watch in ein Tourvideo verwandeln?',
    a: 'Ja. Traceata sichert Workouts aus Apple Health mit GPS-Route, etwa eine Wanderung, Fahrt oder Paddeltour, als Touren, und jede Tour kann zum Video werden. Der Import aus Apple Health ist kostenlos.',
  },
  {
    q: 'Welche Formate und Längen kann das Video haben?',
    a: 'Kostenlos: hochkant für Storys, 15 Sekunden, 1080p, mit bis zu 3 Fotos und 3 Notizen. Mit der einmaligen Freischaltung: hochkant, quadratisch oder Breitbild, 15, 30 oder 60 Sekunden, bis 4K oder 60 fps, Satellitenkarten und bis zu 20 Fotos.',
  },
  {
    q: 'Kann ich ein Video von einer mehrtägigen Tour machen?',
    a: 'Ja. Ein mehrtägiges Abenteuer zeichnet eine Tour über Tage oder Wochen als eine Tour auf, mit den Fotos, die du unterwegs gemacht hast, auf der Karte, sodass die ganze Reise zu einem Video werden kann.',
  },
  {
    q: 'Was kostet es?',
    a: 'Traceata ist kostenlos zum Herunterladen, und du kannst bis zu 5 Touren für immer kostenlos behalten. Unbegrenzt viele Touren und vollständige Tourvideos und Fotoserien bekommst du mit einer einmaligen Zahlung; der App Store zeigt den Preis in deiner Währung. Kein Abo.',
  },
];

const copy: TripVideoCopy = {
  title: 'Tourvideo mit deinen Fotos auf der Karte, fürs iPhone | Traceata',
  description:
    'Mach aus einer Wanderung, Fahrt oder einem Roadtrip ein Video: Die Route zeichnet sich, deine Fotos tauchen dort auf, wo du sie gemacht hast. Kein Konto.',
  faqs,
  video: {
    name: 'Im Land Cruiser über den Salar de Uyuni: ein Tourvideo aus Traceata',
    description:
      'Ein Tag mit 160 km über den Salar de Uyuni in Bolivien, als Video abgespielt: Die Route zeichnet sich auf einer Satellitenkarte, und die Fotos der Tour tauchen dort auf, wo sie entstanden sind. Auf dem iPhone mit Traceata erstellt.',
  },
  og: {
    title: 'Deine Tour als Video, mit Fotos dort, wo du sie gemacht hast',
    description:
      'Die Route zeichnet sich über die Karte, und deine Fotos tauchen entlang des Wegs auf. Erstellt auf deinem iPhone, ohne Konto und ohne Upload.',
  },
  kicker: 'Tourvideos',
  heading: 'Deine Tour als Video, mit deinen Fotos dort, wo du sie gemacht hast.',
  dek: 'Wähle eine Tour, und Traceata macht daraus einen kurzen Film. Die Route zeichnet sich über die Karte, und deine Fotos und Notizen tauchen an den Stellen auf, wo sie entstanden sind. Alles entsteht auf deinem iPhone, ohne dass du etwas hochladen musst.',
  fine: 'Bis zu 5 Touren kostenlos behalten.',
  example: {
    heading: 'Ein Beispiel: ein Tag auf dem Salar de Uyuni',
    body: '160 km über den Salzsee in einem Land Cruiser, vom Zugfriedhof bis zum Sonnenuntergang, in Traceata zu einem Video gemacht. Sieh zu, wie die Fotos dort auftauchen, wo sie entstanden sind, während sich die Route zeichnet.',
  },
  how: {
    heading: 'So wird aus einer Tour ein Video',
    steps: [
      {
        title: 'Zeichne die Tour auf oder importiere sie.',
        body: 'Tippe auf „Aufzeichnen“ und steck das Handy weg, oder importiere eine alte Spur aus einer GPX-, KML- oder FIT-Datei oder ein Workout aus Apple Health.',
      },
      {
        title: 'Fotografiere wie immer.',
        body: 'Jede Kamera-App funktioniert. Traceata findet die Fotos später anhand von Zeit und Ort der Aufnahme.',
      },
      {
        title: 'Öffne die Tour und erstelle ein Video.',
        body: 'Traceata wählt die Fotos für dich aus. Ein kostenloses Video ist hochkant und 15 Sekunden lang; die Freischaltung bringt quadratisch und Breitbild, 30 und 60 Sekunden und Satellitenkarten.',
      },
      {
        title: 'Sieh dir die Vorschau an und erstelle es auf deinem Handy.',
        body: 'Kein Upload und keine Warteschlange, in 1080p oder mit der Freischaltung bis 4K. Dann teile es oder behalte es für dich.',
      },
    ],
    note: 'Du hast eine GPX-Datei, aber kein iPhone zur Hand? <a href="/gpx-to-video/">Erstelle ein einfaches Tourvideo in deinem Browser</a>.',
  },
  shape: {
    heading: 'Die Fotos werden für dich ausgewählt',
    body: 'Keine Zeitleiste zum Bearbeiten, keine Clips zum Schneiden. Traceata wählt Fotos der Tour aus und heftet jedes an den Ort, an dem du es gemacht hast, sodass das Video dem Tag folgt, wie er war: der Start, die Aussicht oben, das Café auf dem Heimweg. Bei jedem Foto und jeder Notiz hält die Fahrt kurz an, damit man sie sieht. Tausch die Fotos, wenn du willst, wähle Look und Länge, und den Rest erledigt die App.',
    more: 'Eine echte Tour ansehen, zehn Jahre später →',
    alt: 'Ausgewählte Fotos, für dich ausgesucht: Bahngleise durch die Wüste, ein rostiger Zug, Salz in einer Hand, ein Kaktus und eine Reihe Fahnen, mit dem Hinweis „Tap to remove, touch and hold to view“',
  },
  any: {
    heading: 'Für eine Wanderung, eine Fahrt, einen Roadtrip oder eine ganze Reise',
    body: 'Alles, was du aufzeichnest oder importierst, kann zum Video werden: eine Morgenwanderung, eine Motorradtour, eine Paddeltour, ein Segeltag oder eine Fahrt quer durch ein Land. Ein <a href="/blog/multi-day-adventure/">mehrtägiges Abenteuer</a> hält eine Tour über Tage oder Wochen als eine fest, sodass die ganze Reise zu einem Film wird. Alte Spuren funktionieren auch: Hol sie aus <a href="/blog/import-gpx-fit-apple-health/">GPX, FIT oder Apple Health</a> herein, und die Fotos von jenem Tag finden ihren Platz.',
    alt: 'Videoeinstellungen: Format 9:16, 1:1 oder 16:9, Länge 15, 30 oder 60 Sekunden, Qualität 1080p30, 1080p60 oder 4K30 und eine Zeile mit dem Text „5 Pausen, 6,0 s deines 30-s-Videos“ über den Tasten „Vorschau“ und „Erstellen“',
  },
  private: {
    heading: 'Erstellt auf deinem iPhone, nicht auf fremden Servern',
    intro:
      'Viele Tools für Routenvideos arbeiten online: Du registrierst dich, lädst deine Spur und Fotos hoch und wartest, bis das Video zurückkommt. Traceata macht es umgekehrt.',
    table: {
      online: 'Online-Videotools',
      traceata: 'Traceata',
      rows: [
        { label: 'Konto', online: 'Meist nötig', traceata: 'Keins, niemals' },
        { label: 'Deine Spur und Fotos', online: 'Zum Erstellen hochgeladen', traceata: 'Bleiben auf deinem iPhone' },
        {
          label: 'Erstellung',
          online: 'Auf deren Servern, manchmal in einer Warteschlange',
          traceata: 'Auf deinem Handy, sofort',
        },
        { label: 'Preis', online: 'Oft ein Abo', traceata: '5 Touren gratis oder einmal zahlen für unbegrenzt' },
      ],
    },
    servers:
      'Traceata hat überhaupt keine Server, also gibt es keinen Ort, an den deine Touren gehen könnten. <a href="/private-trip-journal/">Warum Privatsphäre bei einem Reisetagebuch zählt →</a>',
    compare:
      'Du kommst von einer anderen App? Sieh dir an, wie sich Traceata mit <a href="/relive-alternative/">Relive</a>, <a href="/strava-alternative/">Strava</a>, <a href="/rever-alternative/">REVER</a> und <a href="/scenic-alternative/">Scenic</a> vergleicht.',
  },
  faqHeading: 'Fragen',
  more: {
    heading: 'Mehr von Traceata',
    links: [
      {
        href: '/private-trip-journal/',
        title: 'Ein privates Reisetagebuch',
        text: 'Jede Tour als eigene Seite, nur auf deinem Handy.',
      },
      {
        href: '/blog/multi-day-adventure/',
        title: 'Mehrtägige Abenteuer',
        text: 'Eine Tour für eine Woche unterwegs, mit wenig Akku.',
      },
      {
        href: '/blog/import-gpx-fit-apple-health/',
        title: 'Alte Touren mitbringen',
        text: 'GPX, KML, FIT und Apple Health.',
      },
    ],
  },
  cta: 'Kostenlos im App Store. Bis zu 5 Touren für immer kostenlos behalten.',
};

export default copy;
