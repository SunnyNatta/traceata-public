// Words of the "Relive alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { ReliveAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Gibt es eine Relive-Alternative, die ohne Konto funktioniert?',
    a: 'Traceata macht Tourvideos mit deinen Fotos und braucht überhaupt kein Konto. Es hat keine Server: Deine Touren und Fotos bleiben auf deinem iPhone, und das Video wird dort gerendert.',
  },
  {
    q: 'Gibt es eine Relive-Alternative ohne Abo?',
    a: 'Traceata hat kein Abo. Bis zu 5 Touren kannst du kostenlos behalten; eine einzige Zahlung schaltet unbegrenzte Touren und vollständige Videos frei: jedes Format, bis zu 60 Sekunden, 4K oder 60 fps, Satellitenkarten und bis zu 20 Fotos.',
  },
  {
    q: 'Was unterscheidet ein Traceata-Video von einem Relive-Video?',
    a: 'Beide zeigen deine Route mit Fotos entlang des Wegs. Relive-Videos sind 3D und können mit Relive Plus Musik und Videoclips enthalten. Traceata-Videos haben keine Musik; sie heften deine Fotos und Notizen an die Orte, an denen du sie gemacht hast, und sie werden auf deinem iPhone erstellt, ohne dass etwas hochgeladen wird.',
  },
  {
    q: 'Wie viele Fotos kann ein kostenloses Video haben?',
    a: 'In Traceata zeigt ein kostenloses Video bis zu 3 Fotos und 3 Notizen, und die Freischaltung erhöht das auf 20 Fotos. Laut dem Hilfe-Center von Relive erlaubt die kostenlose Version bis zu 10 Fotos und Clips, Relive Plus bis zu 100.',
  },
  {
    q: 'Kann ich meine Aktivitäten von Relive zu Traceata umziehen?',
    a: 'Ja, als GPX-Dateien. Laut dem Hilfe-Center von Relive gehst du auf relive.com/settings/my-data und klickst auf „Download GPX“. Dann importierst du die Dateien in Traceata. Stammen deine Aktivitäten aus Apple Health oder von einem Garmin, kannst du sie auch direkt von dort holen.',
  },
  {
    q: 'Importiert Traceata automatisch von Garmin, Suunto oder Polar wie Relive?',
    a: 'Nein. Traceata importiert Workouts aus Apple Health, automatisch, wenn du das einschaltest, und öffnet GPX-, KML- und FIT-Dateien, etwa die FIT-Dateien von Garmin-Uhren und -Fahrradcomputern. Es verbindet sich nicht mit Konten bei Garmin Connect, Suunto oder Polar.',
  },
  {
    q: 'Gibt es Traceata für Android?',
    a: 'Nein. Traceata gibt es nur fürs iPhone.',
  },
];

const copy: ReliveAlternativeCopy = {
  title: 'Relive-Alternative: private Tourvideos, kein Konto | Traceata',
  description:
    'Du suchst eine Relive-Alternative? Traceata macht aus Wanderungen, Fahrten und Touren Videos mit deinen Fotos, auf deinem iPhone. Kein Konto, kein Abo.',
  og: {
    title: 'Eine private Relive-Alternative: Tourvideos, auf deinem iPhone erstellt',
    description:
      'Deine Route zeichnet sich selbst und deine Fotos tauchen dort auf, wo du sie gemacht hast. Kein Konto, kein Abo, kein Upload.',
  },
  kicker: 'Relive-Alternative',
  h1: 'Eine private Relive-Alternative: deine Touren als Videos, auf deinem iPhone erstellt.',
  dek: 'Traceata macht aus einer Wanderung, einer Fahrt oder einem Roadtrip ein kurzes Video: Die Route zeichnet sich selbst über die Karte und deine Fotos tauchen dort auf, wo du sie gemacht hast. Es gibt kein Konto und kein Abo, und das Video entsteht auf deinem iPhone, ohne dass etwas hochgeladen wird.',
  checked: 'Dezember 2026',
  strengths: [
    '3D-Videos, mit Musik und Videoclips (Relive Plus).',
    'Mehr Fotos in einem kostenlosen Video: bis zu 10 Fotos und Clips, gegenüber 3 bei Traceata.',
    'Automatische Importe von Garmin Connect, Suunto, Polar und anderen Diensten.',
    'Eine Android-App.',
  ],
  rows: [
    {
      label: 'Konto',
      other: 'Ein Relive-Konto; der GPX-Export läuft über relive.com',
      traceata: 'Keins, niemals',
    },
    {
      label: 'Mit dir verknüpfte Daten (Datenschutzangaben im App Store)',
      other:
        'Gesundheit und Fitness, genauer Standort, Name und E-Mail, Kontakte, Fotos und Videos, Suchverlauf, Kennungen, Nutzung und Diagnose',
      traceata: 'Keine: Traceata hat keine Server und sammelt nichts',
    },
    {
      label: 'Kostenloses Video',
      other: 'Bis zu 10 Fotos und Clips',
      traceata: 'Hochkant, 15 Sekunden, 1080p, bis zu 3 Fotos und 3 Notizen',
    },
    {
      label: 'Bezahltes Video',
      other: 'Relive Plus: bis zu 100 Fotos und Clips, Musik, HD, beliebig oft bearbeiten',
      traceata: 'Jedes Format, bis zu 60 Sekunden, 4K oder 60 fps, Satellitenkarten, bis zu 20 Fotos',
    },
    {
      label: 'Woher Aktivitäten kommen',
      other: 'In der App aufgezeichnet oder importiert aus Apple Health, Garmin Connect, Suunto, Polar und mehr',
      traceata: 'In der App aufgezeichnet oder importiert aus Apple Health und GPX-, KML- oder FIT-Dateien',
    },
    {
      label: 'Preis',
      other: 'Relive Plus, ein Monats- oder Jahresabo',
      traceata: '5 Touren kostenlos behalten oder einmal zahlen',
    },
  ],
  moveSteps: [
    '<b>Lade deine GPX-Dateien bei Relive herunter.</b> Laut dem Hilfe-Center von Relive gehst du auf relive.com/settings/my-data und klickst auf „Download GPX“.',
    '<b>Oder geh zur Quelle.</b> Stammt eine Aktivität aus Apple Health, importiere sie stattdessen aus Health in Traceata. Garmin-Uhren und -Fahrradcomputer erzeugen FIT-Dateien, die Traceata ebenfalls öffnet.',
    '<b>In Traceata importieren.</b> Tippe im Tab „Touren“ auf „Importieren“ und wähle die Dateien aus, oder öffne sie über die Dateien-App, Mail oder AirDrop. Enthält eine Datei Zeiten, kommen die Fotos aus deiner Mediathek, die während der Aktivität entstanden sind, mit auf die Karte. <a href="/blog/import-gpx-fit-apple-health/">Mehr zum Import</a>.',
  ],
  faqs,
  sources: [
    {
      label: 'Relive im App Store, einschließlich App-Datenschutz',
      url: 'https://apps.apple.com/app/id1201703657',
    },
    {
      label: 'Relive-Hilfe: Anzahl der Fotos und Videos in deinem Relive-Video',
      url: 'https://support.relive.com/kb/guide/en/number-of-photos-and-or-videos-in-your-relive-video-HA9dqhYzNZ/Steps/3669589',
    },
    {
      label: 'Relive-Hilfe: eine Aktivität exportieren',
      url: 'https://support.relive.com/kb/guide/en/how-can-i-export-an-activity-from-relive-YvLbReNWjt/Steps/3692538',
    },
  ],
  features: {
    video: {
      alt: 'Ausgewählte Fotos für ein Tourvideo, für dich ausgewählt: Bahngleise, ein rostiger Zug, Salz in einer Hand, ein Kaktus und Flaggen',
      heading: 'Das Video, ohne Upload',
      paragraphs: [
        'Öffne eine Tour und erstelle ein Video. Traceata wählt die Fotos für dich aus denen aus, die du während der Tour gemacht hast, nach Zeit und Ort der Aufnahme, und du kannst sie austauschen. Sieh dir die Vorschau an und render das Video dann auf deinem iPhone. Deine Tour wird nicht hochgeladen, außer du teilst sie. <a href="/trip-video/">So funktionieren Tourvideos →</a>',
      ],
    },
    journal: {
      alt: 'Eine Tourseite, gelesen wie ein Tagebuch: ein Kapitel mit zwei Menschen mit erhobenen Armen auf einer Salzebene und 14 weiteren Fotos',
      heading: 'Und ein Tagebuch, das du behältst',
      paragraphs: [
        'Das Video ist nur ein Teil. Jede Tour ist auch eine Seite, die du wieder lesen kannst: die Route auf einer Karte, deine Fotos und Notizen dort, wo sie entstanden sind, der Tag Stopp für Stopp und die Tempo- und Höhendiagramme. All das bleibt auf deinem iPhone.',
      ],
      more: '<a href="/private-trip-journal/">Was privat bei Traceata bedeutet →</a>',
    },
  },
};

export default copy;
