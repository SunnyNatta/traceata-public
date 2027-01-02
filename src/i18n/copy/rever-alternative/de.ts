// Words of the "REVER alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { ReverAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Gibt es eine REVER-Alternative ohne Konto und ohne Abo?',
    a: 'Traceata zeichnet Motorradfahrten ganz ohne Konto auf und hat kein Abo: Bis zu 5 Touren kannst du kostenlos behalten, und eine einzige Zahlung schaltet unbegrenzte Touren frei. Deine Fahrten bleiben auf deinem iPhone.',
  },
  {
    q: 'Kann ich meine Fahrten von REVER zu Traceata umziehen?',
    a: 'Ja, als GPX-Dateien. Laut den FAQ von REVER können Pro-Mitglieder Fahrten auf der REVER-Website als GPX exportieren, auch gesammelt auf einmal. Importiere diese Dateien in Traceata im Tab „Touren“ oder öffne sie über die Dateien-App oder AirDrop.',
  },
  {
    q: 'Plant Traceata kurvige Routen wie REVER?',
    a: 'Nein. Mit Traceata legst du eine Route mit Stopps auf der Karte an und folgst ihr mit Abbiegehinweisen oder öffnest sie in Apple Maps, aber es hat keine Routenberechnung für kurvige Straßen und keine kuratierten Straßenempfehlungen. REVER bietet beides.',
  },
  {
    q: 'Kann ich ein Video von meiner Fahrt machen?',
    a: 'Ja. Aus jeder Fahrt wird ein kurzes Video, in dem sich die Route selbst zeichnet und deine Fotos dort auftauchen, wo du sie gemacht hast. Es wird auf deinem iPhone erstellt. Ein kostenloses Video ist hochkant, 15 Sekunden lang und in 1080p; die Freischaltung bringt weitere Formate, bis zu 60 Sekunden und 4K.',
  },
  {
    q: 'Zeichnet es eine lange Tour über mehrere Tage auf?',
    a: 'Ja. Ein mehrtägiges Abenteuer zeichnet eine Tour über Tage oder Wochen als eine Tour auf und braucht etwa 5 % Akku pro Tag, solange du dich nicht bewegst. Für eine einzelne Tagesfahrt in allen Details nutze Motorradtouren oder Adventure-Motorrad.',
  },
  {
    q: 'Zeichnet es hinter meiner Navi-App weiter auf?',
    a: 'Ja. Tippe auf „Aufzeichnen“ und steck das iPhone weg; Traceata zeichnet im Hintergrund weiter auf, auch wenn eine andere Navi-App auf dem Bildschirm ist, und zeigt deine Fahrt auf dem Sperrbildschirm und in der Dynamic Island.',
  },
  {
    q: 'Gibt es Traceata für Android?',
    a: 'Nein. Traceata gibt es nur fürs iPhone.',
  },
];

const copy: ReverAlternativeCopy = {
  title: 'REVER-Alternative ohne Konto und ohne Abo | Traceata',
  description:
    'Du suchst eine REVER-Alternative? Traceata zeichnet deine Fahrten auf und behält sie auf deinem iPhone, mit Videos und GPX-Export. Kein Konto, kein Abo.',
  og: {
    title: 'Eine private REVER-Alternative: deine Fahrten auf deinem iPhone',
    description:
      'Zeichne Fahrten ohne Konto und ohne Abo auf. Mach Videos mit deinen Fotos daraus und exportiere jederzeit GPX.',
  },
  kicker: 'REVER-Alternative',
  h1: 'Eine private REVER-Alternative für deine Fahrten.',
  dek: 'Traceata zeichnet deine Motorradfahrten auf und bewahrt jede als Tagebuchseite auf: die Route, deine Fotos dort, wo du sie gemacht hast, und die Zahlen. Es gibt kein Konto zum Anmelden und kein Abo. Deine Fahrten bleiben auf deinem iPhone.',
  checked: 'Dezember 2026',
  strengths: [
    'Eine Community, in der Fahrer ihre Abenteuer teilen und bei Challenges gegeneinander antreten.',
    'Routenplanung für Motorradfahrer: Routen über kurvige Straßen und ein Offroad-Planer.',
    'Kuratierte Straßenempfehlungen (Butler Maps, mit REVER Pro).',
    'Offline-Karten, Wetterradar und -warnungen sowie LiveRIDE, das einem Kontakt beim Start und am Ziel eine SMS schickt (REVER Pro).',
    'Eine Android-App.',
  ],
  rows: [
    {
      label: 'Konto',
      other: 'Ein REVER-Konto; Fahrten werden mit den angemeldeten Geräten synchronisiert',
      traceata: 'Keins, niemals',
    },
    {
      label: 'Mit dir verknüpfte Daten (Datenschutzangaben im App Store)',
      other: 'E-Mail, genauer Standort, Kontakte, Fotos und Videos, Kennungen, Nutzungsdaten',
      traceata: 'Keine: Traceata hat keine Server und sammelt nichts',
    },
    {
      label: 'Fahrtvideos mit deinen Fotos',
      other: 'Nicht verfügbar; du teilst einen Link oder ein Bild der Fahrt',
      traceata: 'Auf deinem iPhone erstellt',
    },
    {
      label: 'GPX-Export',
      other: 'REVER Pro, über die REVER-Website',
      traceata: 'GPX, KML oder FIT, aus der App, kostenlos',
    },
    {
      label: 'Preis',
      other: 'Kostenlos, mit einem REVER-Pro-Abo',
      traceata: '5 Touren kostenlos behalten oder einmal zahlen',
    },
  ],
  moveSteps: [
    '<b>Aus REVER exportieren.</b> Exportiere deine Fahrten auf der REVER-Website als GPX. Laut den FAQ von REVER braucht das REVER Pro, und für viele Fahrten auf einmal gibt es einen Sammelexport.',
    '<b>In Traceata importieren.</b> Tippe im Tab „Touren“ auf „Importieren“ und wähle die Dateien aus, oder öffne sie über die Dateien-App, Mail oder AirDrop. Jede Fahrt wird zu einer Tour mit Route, Strecke und Zeit. <a href="/blog/import-gpx-fit-apple-health/">Mehr zum Import</a>.',
    '<b>Sieh zu, wie deine Fotos ihren Platz finden.</b> Enthält die GPX-Datei Zeiten, kommen die Fotos aus deiner Mediathek, die während der Fahrt entstanden sind, mit auf die Karte.',
  ],
  faqs,
  sources: [
    {
      label: 'FAQ von REVER (rever.co/faqs)',
      url: 'https://www.rever.co/faqs',
    },
    {
      label: 'REVER im App Store, einschließlich App-Datenschutz',
      url: 'https://apps.apple.com/us/app/rever-discover-map-navigate/id975571447',
    },
  ],
  features: {
    riders: {
      alt: 'Aufzeichnung bei Nacht: eine 3D-Karte mit einem Abbiegebanner, der Ankunftszeit und den Tasten „Pause“ und „Notiz hinzufügen“',
      heading: 'Gemacht zum Fahren',
      paragraphs: [
        'Wähle Motorradtouren oder Adventure-Motorrad (ADV), tippe auf „Aufzeichnen“ und steck das iPhone weg. Traceata läuft hinter deiner Navi-App weiter, mit der Fahrt auf dem Sperrbildschirm und in der Dynamic Island. Ein Blick nach unten zeigt dir einen großen Tacho, einen Kompass oder die Live-Karte. Du planst einen Tagesausflug? Leg die Route mit Stopps an und folge ihr mit Abbiegehinweisen, oder öffne sie in Apple Maps.',
      ],
      more: 'Eine Woche auf Tour? <a href="/blog/multi-day-adventure/">Zeichne die ganze Tour als ein Abenteuer auf →</a>',
    },
    rideVideo: {
      alt: 'Ausgewählte Fotos für ein Tourvideo, für dich ausgewählt, mit dem Hinweis „Tippen zum Entfernen, gedrückt halten zum Ansehen“',
      heading: 'Deine Fahrt als Video, mit deinen Fotos',
      paragraphs: [
        'Zurück zu Hause machst du aus der Fahrt einen kurzen Film: Die Route zeichnet sich selbst über die Karte und die Fotos, die du unterwegs gemacht hast, tauchen dort auf, wo du angehalten hast. Traceata wählt die Fotos aus und rendert das Video auf deinem iPhone, ohne Upload. <a href="/trip-video/">So funktionieren Tourvideos →</a>',
      ],
    },
  },
};

export default copy;
