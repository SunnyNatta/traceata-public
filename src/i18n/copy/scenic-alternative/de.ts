// Words of the "Scenic alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { ScenicAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Gibt es eine Scenic-Alternative ohne Konto?',
    a: 'Traceata zeichnet deine Motorradfahrten ganz ohne Konto auf. Es hat keine Server, also bleiben deine Fahrten, Fotos und Routen auf deinem iPhone.',
  },
  {
    q: 'Kann ich GPX ohne Abo importieren und exportieren?',
    a: 'Ja. In Traceata sind der Import von GPX-, KML- und FIT-Dateien und der Export deiner Fahrten als GPX, KML oder FIT kostenlos. Bei Scenic stehen GPX-Import und -Export unter den Funktionen von Scenic Premium.',
  },
  {
    q: 'Kann ich meine Fahrten und Routen von Scenic zu Traceata umziehen?',
    a: 'Ja, als GPX-Dateien. Exportiere sie aus Scenic, wofür du Scenic Premium brauchst, und importiere die Fahrten dann in Traceata im Tab „Touren“. Eine geplante Route kommt als Plan herein, bereit zum Folgen.',
  },
  {
    q: 'Findet Traceata kurvige Straßen wie Scenic?',
    a: 'Nein. Traceata erstellt die Route zwischen den Stopps, die du festlegst, mit Apple Maps und kann ihr mit Abbiegehinweisen folgen, während du aufzeichnest. Es hat keine Routenberechnung für kurvige oder schöne Strecken und keine öffentliche Routendatenbank. Scenic bietet beides.',
  },
  {
    q: 'Kann ich ein Video von meiner Fahrt machen?',
    a: 'Ja. Aus jeder Fahrt wird ein kurzes Video, in dem sich die Route selbst zeichnet und deine Fotos dort auftauchen, wo du sie gemacht hast, erstellt auf deinem iPhone. Ein kostenloses Video ist hochkant, 15 Sekunden lang und in 1080p; die Freischaltung bringt weitere Formate, bis zu 60 Sekunden und 4K.',
  },
  {
    q: 'Zeichnet es hinter meiner Navi-App weiter auf?',
    a: 'Ja. Tippe auf „Aufzeichnen“ und steck das iPhone weg. Traceata zeichnet im Hintergrund weiter auf, auch wenn eine andere App auf dem Bildschirm ist, und zeigt deine Fahrt auf dem Sperrbildschirm und in der Dynamic Island.',
  },
  {
    q: 'Kostet Traceata Geld?',
    a: 'Bis zu 5 Fahrten und 5 geplante Routen kannst du kostenlos behalten, für immer. Eine einzige Zahlung schaltet unbegrenzte Fahrten und Routen und vollständige Videos frei. Kein Abo.',
  },
];

const copy: ScenicAlternativeCopy = {
  title: 'Scenic-Alternative: privates Fahrtenbuch, kein Konto | Traceata',
  description:
    'Du suchst eine Scenic-Alternative? Traceata zeichnet deine Motorradfahrten auf dem iPhone auf, mit kostenlosem GPX-Import und -Export und Videos. Kein Konto.',
  og: {
    title: 'Eine private Scenic-Alternative: deine Fahrten auf deinem iPhone',
    description:
      'Zeichne Fahrten ohne Konto auf. Kostenloser GPX-Import und -Export und Fahrtvideos mit deinen Fotos, auf deinem iPhone erstellt.',
  },
  kicker: 'Scenic-Alternative',
  h1: 'Eine private Scenic-Alternative für deine Fahrten.',
  dek: 'Traceata zeichnet deine Motorradfahrten auf und bewahrt jede als Seite auf, die du wieder lesen kannst: die Route, deine Fotos dort, wo du sie gemacht hast, und die Zahlen. Es gibt kein Konto, GPX-Import und -Export sind kostenlos, und alles bleibt auf deinem iPhone.',
  checked: 'Dezember 2026',
  strengths: [
    'Kurvige und landschaftlich schöne Routen und zufällige Rundtouren (Scenic Premium).',
    'Eine Datenbank öffentlicher Routen, geteilt von anderen Fahrern.',
    'Offline-Karten, Blitzerwarnungen sowie Straßensperrungen und Störungen (Scenic Premium).',
    'Apple CarPlay und eine Android-App.',
  ],
  rows: [
    {
      label: 'Konto',
      other: 'Ein Scenic-Konto, in der App erstellt; deine Daten liegen in der Datenbank von Scenic',
      traceata: 'Keins, niemals',
    },
    {
      label: 'Mit dir verknüpfte Daten (Datenschutzangaben im App Store)',
      other: 'Genauer Standort, E-Mail, deine Inhalte, Nutzer-ID und Nutzungsdaten',
      traceata: 'Keine: Traceata hat keine Server und sammelt nichts',
    },
    {
      label: 'Daten, die zum Tracking verwendet werden (Datenschutzangaben im App Store)',
      other: 'Kennungen',
      traceata: 'Keine',
    },
    {
      label: 'GPX-Import und -Export',
      other: 'Scenic Premium',
      traceata: 'Kostenlos: GPX, KML und FIT',
    },
    {
      label: 'Einer geplanten Route folgen',
      other: 'Der Linie folgen kostenlos; Abbiegehinweise mit Scenic Premium',
      traceata: 'Mit Abbiegehinweisen; 5 geplante Routen kostenlos',
    },
    {
      label: 'Deine Fotos',
      other: 'Fotos während der Fahrt hinzufügen',
      traceata: 'Fotos aus deiner Mediathek landen von selbst auf der Route und können zu einem Fahrtvideo werden',
    },
    {
      label: 'Preis',
      other: 'Kostenlos, mit einem Scenic-Premium-Abo',
      traceata: '5 Fahrten kostenlos behalten oder einmal zahlen',
    },
  ],
  moveSteps: [
    '<b>Aus Scenic exportieren.</b> Exportiere deine aufgezeichneten Fahrten und geplanten Routen als GPX. Auf der Premium-Seite von Scenic steht der Export als Funktion von Scenic Premium.',
    '<b>Importiere deine Fahrten.</b> Tippe in Traceata im Tab „Touren“ auf „Importieren“ und wähle die Dateien aus, oder öffne sie über die Dateien-App, Mail oder AirDrop. Jede Fahrt wird zu einer Tour, und Fotos, die du währenddessen gemacht hast, kommen mit auf die Karte. <a href="/blog/import-gpx-fit-apple-health/">Mehr zum Import</a>.',
    '<b>Nimm auch deine Routen mit.</b> Wähle im Tab „Pläne“ „Route importieren“. Bei deiner nächsten Fahrt kannst du ihr mit Abbiegehinweisen folgen.',
  ],
  faqs,
  sources: [
    {
      label: 'Scenic Premium: kostenlose und Premium-Funktionen',
      url: 'https://scenic.app/premium/',
    },
    {
      label: 'Scenic Motorcycle Navigation im App Store, einschließlich App-Datenschutz',
      url: 'https://apps.apple.com/app/id1089668246',
    },
    {
      label: 'Datenschutzerklärung von Scenic',
      url: 'https://scenic.app/privacy-policy',
    },
    {
      label: 'Anmeldung in der Scenic-Web-App („Create one in the Scenic mobile app“)',
      url: 'https://scenicapp.space',
    },
  ],
  features: {
    riders: {
      alt: 'Aufzeichnung bei Nacht: eine 3D-Karte mit einem Abbiegebanner, der Ankunftszeit und den Tasten „Pause“ und „Notiz hinzufügen“',
      heading: 'Gemacht zum Fahren',
      paragraphs: [
        'Wähle Motorradtouren oder Adventure-Motorrad (ADV), tippe auf „Aufzeichnen“ und steck das iPhone weg. Traceata läuft hinter deiner Navi-App weiter, mit der Fahrt auf dem Sperrbildschirm und in der Dynamic Island. Plane einen Tagesausflug, indem du deine Stopps festlegst: Traceata erstellt die Straßenroute mit Apple Maps, und sobald sie erstellt ist, funktioniert das Folgen offline.',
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
