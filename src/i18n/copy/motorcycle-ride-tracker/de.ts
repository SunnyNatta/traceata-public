import type { Faq } from '../../../site';
import type { MotorcycleRideTrackerCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Was ist ein guter privater Motorrad-Tracker fürs iPhone?',
    a: 'Traceata zeichnet deine Fahrten ohne Konto auf und behält sie auf deinem iPhone. Jede Fahrt wird mit Route, Strecke, Zeit, Tempo und Höhe gespeichert, und die Fotos, die du unterwegs gemacht hast, erscheinen auf der Karte dort, wo du sie gemacht hast.',
  },
  {
    q: 'Zeichnet es weiter auf, während ich eine Navi-App nutze?',
    a: 'Ja. Tippe auf „Aufzeichnen“ und steck das iPhone weg. Mit dem Standort auf „Immer“ zeichnet Traceata im Hintergrund auf, hinter jeder Navi-App, und zeigt die Fahrt auf dem Sperrbildschirm und in der Dynamic Island.',
  },
  {
    q: 'Kann ich eine Fahrt planen und ihr folgen?',
    a: 'Ja. Leg deine Stopps fest, und Traceata erstellt die Straßenroute mit Apple Maps; folge ihr mit Abbiegehinweisen, während du aufzeichnest. Ist eine Route einmal erstellt, funktioniert das Folgen auch offline. Du kannst auch eine Route aus einer GPX-, KML- oder FIT-Datei importieren. 5 geplante Routen kannst du kostenlos behalten.',
  },
  {
    q: 'Wie weit komme ich mit meinem Tank?',
    a: 'Du planst eine lange Fahrt durch menschenleere Gegenden? Probier den Tankreichweiten-Rechner: Er berechnet deine Reichweite aus Tank, Verbrauch und Reserve und zeigt, wo du entlang einer GPX-Datei deiner Route tanken solltest.',
    link: { href: '/motorcycle-fuel-range-calculator/', label: 'Tankreichweiten-Rechner öffnen' },
  },
  {
    q: 'Kann ich ein Video von meiner Fahrt machen?',
    a: 'Ja. Aus jeder Fahrt wird ein kurzes Video, in dem sich die Route selbst zeichnet und deine Fotos dort auftauchen, wo du sie gemacht hast, erstellt auf deinem iPhone. Ein kostenloses Video ist hochkant, 15 Sekunden lang und in 1080p; die Freischaltung bringt quadratisch und Breitbild, bis zu 60 Sekunden, 4K und Satellitenkarten.',
  },
  {
    q: 'Wie zeichne ich eine Motorradtour auf, die eine Woche dauert?',
    a: 'Nutze ein mehrtägiges Abenteuer. Es zeichnet die ganze Motorradtour als eine einzige Tour auf, mit einer gröberen Linie, bei etwa 5 % Akku pro Tag, solange du an einem Ort bleibst. Einen Tag, den du in allen Details willst, zeichnest du als eigene Fahrt mit Motorradtouren oder Adventure-Motorrad auf.',
  },
  {
    q: 'Kann ich meine Fahrten exportieren?',
    a: 'Ja. Exportiere jede Fahrt kostenlos als GPX, KML oder FIT, oder sichere alles in einer Datei, die du behältst.',
  },
  {
    q: 'Ist es kostenlos?',
    a: 'Bis zu 5 Fahrten kannst du kostenlos behalten, für immer. Eine einzige Zahlung schaltet unbegrenzte Fahrten, Routen und vollständige Videos frei. Kein Abo.',
  },
];

const copy: MotorcycleRideTrackerCopy = {
  title: 'Privater Motorrad-Tracker fürs iPhone | Traceata',
  description:
    'Zeichne deine Motorradfahrten auf dem iPhone ohne Konto auf: Route, Tempo und Fotos auf der Karte, Videos und GPX-Export. Deine Fahrten bleiben bei dir.',
  og: {
    title: 'Ein privater Motorrad-Tracker fürs iPhone',
    description:
      'Zeichne Fahrten hinter deiner Navi-App auf, sieh deine Fotos auf der Route und mach aus einer Fahrt ein Video. Kein Konto.',
  },
  heroAlt:
    'Eine Traceata-Tourseite einer 209 km langen Motorradfahrt durch die Ontario Highlands, mit drei Fotos des Motorrads entlang der Route vorbei am Algonquin Park',
  kicker: 'Motorradfahrten',
  h1: 'Ein privater Tracker für dein Motorrad.',
  dek: 'Zeichne eine Fahrt auf, steck das iPhone weg, und zu Hause wartet die Route auf der Karte, mit den Fotos dort, wo du sie gemacht hast. Traceata behält jede Fahrt auf deinem iPhone, ohne Konto und ohne Feed.',
  activityShotAlt:
    'Die Aktivitätsauswahl von Traceata bei Motor: Adventure-Motorrad, Enduro / Dirtbike, Motorradtouren und Autoreisen / Overlanding',
  activitiesIntro:
    'Traceata hat Aktivitäten fürs Fahren. Wähle eine bei „Aufzeichnen“; sie legt fest, wie genau die Fahrt verfolgt wird.',
  activities: [
    { name: 'Motorradtouren', detail: 'lange Strecken auf Autobahn, Landstraße und asphaltierten Panoramastraßen.' },
    { name: 'Adventure-Motorrad (ADV)', detail: 'Dual-Sport über gemischten Asphalt, Schotter und Trails.' },
    { name: 'Mehrtägiges Abenteuer', detail: 'eine Tour über Tage oder Wochen am Stück, bei sehr wenig Akku.' },
  ],
  stepsHeading: 'So läuft eine Fahrt',
  steps: [
    '<b>Plane sie, wenn du magst.</b> Leg deine Stopps im Tab „Pläne“ fest; Traceata erstellt die Straßenroute mit Apple Maps. Oder importiere eine Route aus einer GPX-Datei.',
    '<b>Tippe auf „Aufzeichnen“ und fahr los.</b> Stell den Standort auf „Immer“, steck das iPhone in die Halterung oder die Tasche und öffne deine Navi-App, wenn du eine nutzt. Traceata zeichnet dahinter weiter auf.',
    '<b>Schau hin, wann du willst.</b> Ein großer Tacho, ein Kompass, die Zeit unterwegs oder die Live-Karte, dazu die Fahrt auf dem Sperrbildschirm und in der Dynamic Island. Folgst du einem Plan? Das Abbiegebanner zeigt die nächste Abzweigung.',
    '<b>Halte für Fotos an.</b> Mach sie mit einer beliebigen Kamera-App. Tippe auf „Notiz hinzufügen“, um einen Gedanken an die Stelle zu heften.',
    '<b>Tippe auf „Beenden“.</b> Die Fahrt ist gespeichert: die Route nach Tempo eingefärbt, Strecke, Zeit, Höhe und deine Fotos dort, wo du sie gemacht hast.',
  ],
  faqs,
  related: [
    {
      href: '/rever-alternative/',
      title: 'Du kommst von REVER',
      text: 'Ein ehrlicher Vergleich und wie du deine Fahrten mitnimmst.',
    },
    {
      href: '/scenic-alternative/',
      title: 'Du kommst von Scenic',
      text: 'Kostenloser GPX-Import und -Export, kein Konto.',
    },
    {
      href: '/blog/multi-day-adventure/',
      title: 'Mehrtägige Touren',
      text: 'Eine Woche auf dem Motorrad als eine Tour.',
    },
  ],
  ride: {
    alt: 'Aufzeichnung bei Nacht: eine 3D-Karte mit einem Abbiegebanner „Turn right onto Fv63“ in 100 m, der Ankunftszeit und den Tasten „Pause“ und „Notiz hinzufügen“',
    heading: 'Gemacht zum Fahren',
    body: 'Traceata zeichnet von „Aufzeichnen“ bis „Beenden“ im Hintergrund auf, mit voll eingeschaltetem GPS, damit die Linie jeder Kurve folgt. Beendet iOS die App, setzt die Aufzeichnung am letzten gespeicherten Punkt wieder ein. Folgst du einer geplanten Route, bleiben Abbiegebanner und Ankunftszeit auf dem Bildschirm, und die Route funktioniert offline, sobald sie erstellt ist.',
  },
  home: {
    alt: 'Die Seite der Fahrt, zu den Fotos gescrollt: das Motorrad an einer Leitplanke über einem See, dann geparkt vor einer weißen Dorfkirche, und die Strecke der Fahrt von 209,3 km',
    heading: 'Zurück zu Hause: die ganze Fahrt',
    body: 'Öffne die Fahrt, und deine Fotos sind schon da, in der Reihenfolge deiner Stopps: der See, die Kirche, der letzte Tankstopp. Fahr mit dem Finger über das Tempo- und Höhenprofil, um jeden Punkt der Fahrt zu sehen. Mach aus der Fahrt ein <a href="/trip-video/">Video</a> oder eine Fotoserie zum Verschicken, oder exportiere sie als GPX.',
  },
};

export default copy;
