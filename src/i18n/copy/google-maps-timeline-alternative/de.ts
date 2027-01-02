// Words of the "Google Maps Timeline alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { GoogleMapsTimelineAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Was ist eine private Alternative zu Google Maps Timeline?',
    a: 'Traceata zeichnet die Touren auf, die du auswählst, und behält sie auf deinem iPhone, mit deinen Fotos und Notizen auf der Route. Es braucht kein Konto. Anders als Timeline protokolliert es deine Tage nicht von selbst: Du tippst auf „Aufzeichnen“.',
  },
  {
    q: 'Verfolgt mich Traceata den ganzen Tag wie Timeline?',
    a: 'Nein. Es zeichnet auf, von dem Moment, in dem du auf „Aufzeichnen“ tippst, bis du auf „Beenden“ tippst. Für einen Urlaub zeichnet ein mehrtägiges Abenteuer die ganze Tour am Stück auf, über Tage oder Wochen, und ist darauf ausgelegt, etwa 5 % Akku pro Tag zu brauchen, wenn du meist an einem Ort bleibst.',
  },
  {
    q: 'Wie exportiere ich meine Timeline auf einem iPhone?',
    a: 'Tippe in der Google-Maps-App auf dein Profilbild, dann auf „Settings“, dann „Location & Privacy“, und tippe auf „Export Timeline data“. Google speichert sie als location-history.json. Die Menüs können sich ändern und in deiner Sprache anders heißen, also sieh auf der Hilfeseite von Google nach, wenn deine anders aussehen.',
    link: {
      href: 'https://support.google.com/maps/answer/6258979',
      label: 'Google Maps Timeline verwalten (Google Maps-Hilfe)',
    },
  },
  {
    q: 'Kann ich meine Timeline in Traceata importieren?',
    a: 'Eine Tour nach der anderen, als GPX. Öffne deinen Export im kostenlosen Standortverlauf-Viewer auf dieser Website, such eine Tour oder einen Tag aus, tippe auf „Als GPX speichern“ und importiere diese Datei in Traceata. Die App öffnet die Timeline-Datei selbst nicht.',
  },
  {
    q: 'Verliere ich meine Timeline, wenn ich Google Maps lösche?',
    a: 'Laut der Hilfeseite von Google löscht das Entfernen von Google Maps oder das Zurücksetzen des Telefons auf die Werkseinstellungen die Timeline-Daten auf diesem Gerät. Schalte vorher die verschlüsselte Sicherung ein oder exportiere eine Kopie.',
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

const copy: GoogleMapsTimelineAlternativeCopy = {
  title: 'Google Maps Timeline-Alternative fürs iPhone | Traceata',
  description:
    'Private Alternative zu Google Maps Timeline: Traceata zeichnet die Touren deiner Wahl mit Fotos und Notizen auf dem iPhone auf. Kein Konto. Alte Touren per GPX.',
  og: {
    title: 'Eine Alternative zu Google Maps Timeline für die Touren, die zählen',
    description:
      'Zeichne die Touren auf, die du auswählst, mit deinen Fotos auf der Route. Kein Konto, und alles bleibt auf deinem iPhone.',
  },
  kicker: 'Google Maps Timeline-Alternative',
  h1: 'Eine Alternative zu Google Maps Timeline für die Touren, die zählen.',
  dek: 'Timeline protokolliert, wo du warst. Traceata bewahrt die Touren auf, an die du dich erinnern willst: Du tippst auf „Aufzeichnen“, und Route, Fotos und Notizen werden zu einer Seite, die du wieder lesen kannst. Es gibt kein Konto, und alles bleibt auf deinem iPhone.',
  checked: 'Dezember 2026',
  strengths: [
    'Zeichnet von selbst auf, jeden Tag, ohne dass du etwas startest.',
    'Benennt die Orte, die du besucht hast, und sortiert sie nach Orten, Städten und Ländern.',
    'Eine verschlüsselte Sicherung auf den Servern von Google, die du auf ein neues Telefon mitnehmen kannst.',
    'Eine Android-App.',
  ],
  rows: [
    {
      label: 'Was aufgezeichnet wird',
      other: 'Deine Besuche und Wege, automatisch, sobald Timeline an ist',
      traceata: 'Die Touren, die du auswählst, von „Aufzeichnen“ bis „Beenden“',
    },
    {
      label: 'Konto',
      other: 'Ein Google-Konto',
      traceata: 'Keins, niemals',
    },
    {
      label: 'Wo es gespeichert ist',
      other: 'Auf jedem angemeldeten Gerät, mit einer optionalen verschlüsselten Sicherung auf den Servern von Google',
      traceata: 'Auf deinem iPhone, mit einer vollständigen Sicherung in einer Datei, die du behältst',
    },
    {
      label: 'Wenn du die App löschst',
      other: 'Die Timeline auf diesem Gerät wird gelöscht; eine Sicherung kann wieder importiert werden',
      traceata: 'Die Touren in der App werden gelöscht; eine gespeicherte Sicherungsdatei kann wieder geöffnet werden',
    },
    {
      label: 'Mit dir verknüpfte Daten (Datenschutzangaben im App Store)',
      other:
        'Für ganz Google Maps: Standort, Kontaktinfos, Kontakte, Such- und Browserverlauf, Fotos, Käufe, Kennungen, Nutzung und mehr',
      traceata: 'Keine: Traceata hat keine Server und sammelt nichts',
    },
    {
      label: 'Export',
      other: 'Eine JSON-Datei mit deiner Timeline',
      traceata: 'GPX, KML oder FIT für jede Tour',
    },
    {
      label: 'Preis',
      other: 'Kostenlos',
      traceata: '5 Touren kostenlos behalten oder einmal zahlen',
    },
  ],
  moveHeading: 'Nimm deine besten Timeline-Touren mit',
  moveSteps: [
    '<b>Exportiere deine Timeline.</b> Tippe in Google Maps auf deinem iPhone auf dein Profilbild, dann auf „Settings“, dann „Location &amp; Privacy“, und tippe auf „Export Timeline data“. Speichere die Datei in der Dateien-App.',
    '<b>Öffne sie im kostenlosen <a href="/location-history-viewer/">Standortverlauf-Viewer</a>.</b> Er liest die Datei in deinem Browser und lädt sie nie hoch. Wähle ein Jahr und such deine Touren.',
    '<b>Speichere eine Tour als GPX und importiere sie.</b> Tippe auf „Als GPX speichern“ und dann in Traceata im Tab „Touren“ auf „Importieren“. Fotos, die du während der Tour gemacht hast, kommen mit auf die Karte. Die Route ist nur so genau wie das, was Timeline aufgezeichnet hat.',
  ],
  faqs,
  sources: [
    {
      label: 'Google Maps-Hilfe: Google Maps Timeline verwalten (iPhone und iPad)',
      url: 'https://support.google.com/maps/answer/6258979?hl=en&co=GENIE.Platform%3DiOS',
    },
    {
      label: 'Google Maps im App Store, einschließlich App-Datenschutz',
      url: 'https://apps.apple.com/us/app/google-maps/id585027354',
    },
  ],
  features: {
    chosen: {
      alt: 'Eine Tourseite in Traceata: eine Notiz im Handschrift-Stil, That was an epic 3-day adventure!, über Fotos von Bahngleisen, aufgenommen um 11:57 AM',
      heading: 'Deine Touren, nicht jeder deiner Schritte',
      paragraphs: [
        'Die meisten Tage brauchen kein Protokoll. Die, die eines brauchen, verdienen mehr als eine Linie auf einer Karte. Tippe beim Aufbruch auf „Aufzeichnen“, und Traceata behält die Route, legt deine Fotos dorthin, wo du sie gemacht hast, und speichert deine Notizen daneben.',
      ],
      more: '<a href="/private-trip-journal/">Was privat bei Traceata bedeutet →</a>',
    },
    holiday: {
      alt: 'Die Tourseite aus Montenegro, zu den Fotos gescrollt: die Küste von der Bergstraße aus und das Auto, geparkt in einer Kurve unter einer Felswand',
      heading: 'Einmal „Aufzeichnen“ für den ganzen Urlaub',
      paragraphs: [
        'Wähle „Mehrtägiges Abenteuer“, und die Tour wird am Stück aufgezeichnet, über Tage oder Wochen. Solange du an einem Ort bleibst, nutzt es den Standort nicht, um Akku zu sparen. Tippe am letzten Abend auf „Beenden“, und der ganze Urlaub ist eine Seite. <a href="/blog/multi-day-adventure/">So funktionieren mehrtägige Touren →</a>',
      ],
    },
  },
};

export default copy;
