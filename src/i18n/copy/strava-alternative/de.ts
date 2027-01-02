// Words of the "Strava alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { StravaAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Gibt es eine Strava-Alternative ohne Konto?',
    a: 'Traceata zeichnet Wanderungen, Fahrten, Läufe und Touren ganz ohne Konto auf. Es hat keine Server und keinen Feed: Deine Touren bleiben auf deinem iPhone, und niemand sieht sie, außer du schickst sie jemandem.',
  },
  {
    q: 'Gibt es eine Strava-Alternative ohne soziale Funktionen?',
    a: 'Ja. Traceata hat keine Follower, keine Kudos, keine Clubs und keine Bestenlisten. Es ist ein privates Tagebuch: Jede Tour ist eine Seite mit deiner Route, deinen Fotos dort, wo du sie gemacht hast, und deinen Notizen.',
  },
  {
    q: 'Ersetzt Traceata das Training mit Strava?',
    a: 'Nein. Traceata zeigt Strecke, Zeit, Tempo und Höhe, hat aber keine Segmente, keinen Fitnesswert und keine Trainingsanalyse. Wenn du mit Strava trainierst, behalte es dafür und nutze Traceata für die Touren, an die du dich erinnern willst.',
  },
  {
    q: 'Kann ich meine Aktivitäten von Strava zu Traceata umziehen?',
    a: 'Ja. Auf der Strava-Website kannst du eine einzelne Aktivität als GPX exportieren oder dein ganzes Konto in den Einstellungen herunterladen. Importiere die Dateien in Traceata im Tab „Touren“. Aktivitäten, die mit einer Apple Watch aufgezeichnet wurden, können stattdessen direkt aus Apple Health kommen.',
  },
  {
    q: 'Kann ich ein Video einer Aktivität mit meinen Fotos machen?',
    a: 'Ja. Aus jeder Tour in Traceata wird ein kurzes Video, in dem sich die Route selbst zeichnet und deine Fotos dort auftauchen, wo du sie gemacht hast. Es wird auf deinem iPhone erstellt, ohne Upload.',
  },
  {
    q: 'Kostet Traceata Geld?',
    a: 'Traceata ist kostenlos zum Herunterladen, und bis zu 5 Touren kannst du kostenlos behalten, für immer. Eine einzige Zahlung schaltet unbegrenzte Touren und vollständige Videos frei. Es gibt kein Abo.',
  },
  {
    q: 'Gibt es Traceata für Android?',
    a: 'Nein. Traceata gibt es nur fürs iPhone.',
  },
];

const copy: StravaAlternativeCopy = {
  title: 'Private Strava-Alternative: kein Konto, kein Feed | Traceata',
  description:
    'Du willst eine Strava-Alternative ohne sozialen Feed? Traceata zeichnet Wanderungen, Fahrten und Touren auf und behält sie auf dem iPhone. Kein Konto, kein Abo.',
  og: {
    title: 'Eine private Strava-Alternative: kein Konto, kein Feed',
    description:
      'Zeichne deine Wanderungen, Fahrten und Touren für dich selbst auf. Fotos auf der Route, Videos vom iPhone, nichts hochgeladen.',
  },
  kicker: 'Strava-Alternative',
  h1: 'Eine private Strava-Alternative für Touren, die du für dich behältst.',
  dek: 'Traceata zeichnet deine Wanderungen, Fahrten, Läufe und Touren auf und bewahrt jede als Seite auf, die du wieder lesen kannst: die Route, deine Fotos dort, wo du sie gemacht hast, und deine Notizen. Kein Konto, keine Follower, kein Feed. Alles bleibt auf deinem iPhone.',
  checked: 'Dezember 2026',
  strengths: [
    'Ein soziales Netzwerk für Sportler: Follower, Kudos, Clubs und Gruppenaktivitäten.',
    'Segmente und Bestenlisten.',
    'Training: deine Fitness im Zeitverlauf, Ziele und Workout-Analyse.',
    'Für dich erstellte Routen und Offline-Karten (Strava-Abo).',
    'Aktivitäten von vielen Uhren und Fahrradcomputern und eine Android-App.',
  ],
  rows: [
    {
      label: 'Konto',
      other: 'Ein Strava-Konto; deine Aktivitäten und Fotos werden bei Strava gespeichert',
      traceata: 'Keins, niemals',
    },
    {
      label: 'Wer deine Aktivitäten sieht',
      other: 'Alle, Follower oder nur du, pro Aktivität; die Kartensichtbarkeit kann Start und Ziel verbergen',
      traceata: 'Nur du. Geteilt wird nur, was du selbst verschickst',
    },
    {
      label: 'Mit dir verknüpfte Daten (Datenschutzangaben im App Store)',
      other:
        'Gesundheit und Fitness, Standort, Name und E-Mail, Kontakte, Fotos und Videos, Käufe, Suchverlauf, Kennungen, Nutzung und Diagnose',
      traceata: 'Keine: Traceata hat keine Server und sammelt nichts',
    },
    {
      label: 'Daten, die zum Tracking verwendet werden (Datenschutzangaben im App Store)',
      other: 'Käufe und Kennungen',
      traceata: 'Keine',
    },
    {
      label: 'Export',
      other: 'GPX pro Aktivität oder dein ganzes Konto, über die Strava-Website',
      traceata: 'GPX, KML oder FIT aus der App und eine vollständige Sicherung in einer Datei, die du behältst',
    },
    {
      label: 'Preis',
      other: 'Kostenlos, mit einem Strava-Abo für Routen, Offline-Karten, Segment-Bestenlisten und Trainingsanalyse',
      traceata: '5 Touren kostenlos behalten oder einmal zahlen',
    },
  ],
  moveSteps: [
    '<b>Nimm deine Lieblinge mit, oder gleich alles.</b> Öffne auf der Strava-Website eine Aktivität und wähle in ihrem Menü „Export GPX“. Für deinen ganzen Verlauf gehst du zu „Einstellungen“, dann „Mein Konto“, und forderst den Download deines Kontos an; Strava schickt dir einen Link per E-Mail. Um eine Datei vorher anzusehen, öffne sie im kostenlosen <a href="/gpx-viewer/">GPX-Viewer</a>.',
    '<b>In Traceata importieren.</b> Tippe im Tab „Touren“ auf „Importieren“ und wähle die Dateien aus, oder öffne sie über die Dateien-App, Mail oder AirDrop. Endet eine Datei auf .gz, entpacke sie zuerst. Ohne Freischaltung behält Traceata 5 Touren, also fang mit denen an, die dir wichtig sind. <a href="/blog/import-gpx-fit-apple-health/">Mehr zum Import</a>.',
    '<b>Oder geh direkt zu Apple Health.</b> Workouts von einer Apple Watch kommen aus Health, ganz ohne Dateien. <a href="/blog/import-gpx-fit-apple-health/">Routen aus Apple Health mit deinen Fotos</a>.',
  ],
  faqs,
  sources: [
    {
      label: 'Strava im App Store, einschließlich App-Datenschutz',
      url: 'https://apps.apple.com/us/app/strava-run-bike-walk/id426826309',
    },
    {
      label: 'Strava-Hilfe: Daten exportieren und Sammelexport',
      url: 'https://support.strava.com/hc/en-us/articles/216918437-Exporting-your-Data-and-Bulk-Export',
    },
    {
      label: 'Strava-Hilfe: Privatsphäre-Einstellungen für Aktivitäten',
      url: 'https://support.strava.com/en-us/articles/15401987-how-do-my-activity-privacy-controls-work-on-strava',
    },
    {
      label: 'Strava-Hilfe: Kartensichtbarkeit',
      url: 'https://support.strava.com/en-us/articles/15402012-how-do-i-edit-my-map-visibility-on-strava',
    },
    {
      label: 'Strava-Abo',
      url: 'https://www.strava.com/subscribe',
    },
  ],
  features: {
    journal: {
      alt: 'Eine Tourseite, gelesen wie ein Tagebuch: ein Kapitel mit zwei Menschen mit erhobenen Armen auf einer Salzebene und 14 weiteren Fotos',
      heading: 'Ein Tagebuch, kein Feed',
      paragraphs: [
        'Strava ist fürs Teilen gebaut. Traceata ist fürs Erinnern gebaut. Jede Tour ist eine Seite, die du noch Jahre später lesen kannst: die Route auf einer Karte, die Fotos, die du unterwegs gemacht hast, dort, wo du sie gemacht hast, deine Notizen und der Tag Stopp für Stopp. Niemand sonst sieht sie, und es gibt kein Publikum, für das du aufzeichnest.',
        'Du planst die nächste? <a href="/hiking-time-calculator/">Schätze deine Wanderzeit</a> in deinem Browser, kostenlos und ohne Konto.',
      ],
      more: '<a href="/private-trip-journal/">Was privat bei Traceata bedeutet →</a>',
    },
    video: {
      alt: 'Ausgewählte Fotos für ein Tourvideo, für dich ausgewählt, mit dem Hinweis „Tippen zum Entfernen, gedrückt halten zum Ansehen“',
      heading: 'Deine Tour als Video, auf deinem iPhone erstellt',
      paragraphs: [
        'Mach aus einer Wanderung oder einer Fahrt einen kurzen Film: Die Route zeichnet sich selbst über die Karte und deine Fotos tauchen dort auf, wo du sie gemacht hast. Traceata wählt die Fotos aus und rendert das Video auf deinem iPhone. Teile es, wenn du magst; hochgeladen wird nur, was du selbst teilst. <a href="/trip-video/">So funktionieren Tourvideos →</a>',
      ],
    },
  },
};

export default copy;
