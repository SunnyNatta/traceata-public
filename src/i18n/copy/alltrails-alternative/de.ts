// Words of the "AllTrails alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { AllTrailsAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Gibt es eine AllTrails-Alternative ohne Konto?',
    a: 'Traceata zeichnet deine Wanderungen ganz ohne Konto auf. Es hat keine Server und keinen Community-Feed: Deine Wanderungen, Fotos und Notizen bleiben auf deinem iPhone. Es hat keine Wegedatenbank, also bringst du den Weg selbst mit oder planst die Route selbst.',
  },
  {
    q: 'Kann ich meine eigenen Wanderungen kostenlos aus AllTrails exportieren?',
    a: 'Ja, über die AllTrails-Website. Laut dem Hilfe-Center von AllTrails können Mitglieder ihre eigenen Aktivitäten dort in mehreren Dateiformaten exportieren. Der Export in der mobilen App und der Export verifizierter Wege oder eigener Routen erfordern AllTrails Plus oder Peak.',
  },
  {
    q: 'Wie ziehe ich meine AllTrails-Wanderungen zu Traceata um?',
    a: 'Öffne auf der AllTrails-Website dein Profil, geh zu „Activities“, öffne eine Wanderung und wähle in ihrem Menü „Download route“. Wähle „GPX Track“ und importiere die Datei dann in Traceata im Tab „Touren“.',
  },
  {
    q: 'Findet Traceata Wege in meiner Nähe?',
    a: 'Nein. Traceata hat keine Wegedatenbank, keine Bewertungen und keine Wegzustände. Nutze AllTrails, die Website eines Nationalparks oder einen Wanderführer, um den Weg auszusuchen, und Traceata, um den Tag aufzuzeichnen und dich daran zu erinnern.',
  },
  {
    q: 'Kann ich in Traceata einem Weg folgen?',
    a: 'Ja, wenn du ihn als GPX-, KML- oder FIT-Datei hast, oder du legst die Punkte fest, an denen du vorbeikommen willst, und Traceata erstellt mit Apple Maps eine Fußroute. Folge ihr, während du aufzeichnest; ist eine Route einmal erstellt, funktioniert das Folgen auch offline.',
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

const copy: AllTrailsAlternativeCopy = {
  title: 'AllTrails-Alternative: privates Wanderbuch, kein Konto | Traceata',
  description:
    'Du suchst eine AllTrails-Alternative für deine Wanderungen? Traceata zeichnet sie auf dem iPhone auf, mit Fotos auf der Route und GPX-Export. Kein Konto.',
  og: {
    title: 'Eine private AllTrails-Alternative für die Wanderungen, die du behältst',
    description:
      'Zeichne deine Wanderungen ohne Konto auf. Fotos auf der Route, kostenloser GPX-Import und -Export, alles auf deinem iPhone.',
  },
  kicker: 'AllTrails-Alternative',
  h1: 'Eine private AllTrails-Alternative für Wanderungen, an die du dich erinnern willst.',
  dek: 'AllTrails hilft dir, einen Weg zu finden. Traceata bewahrt den Tag auf, den du dort erlebt hast: die Route, deine Fotos dort, wo du sie gemacht hast, deine Notizen und den Anstieg. Es gibt kein Konto und kein Abo, und alles bleibt auf deinem iPhone.',
  checked: 'Dezember 2026',
  strengths: [
    'Wege finden: mehr als 500.000, mit Bewertungen, Fotos und Wegzuständen von anderen Wanderern.',
    'Offline-Karten für Wege und Gebiete, Warnungen bei falscher Abzweigung und Live-Teilen mit Freunden und Familie (Plus oder Peak).',
    'Ein erweiterter Routenplaner (Peak) und Community-Heatmaps (Plus oder Peak).',
    'Routen an Garmin- und COROS-Uhren senden (Plus oder Peak).',
    'Eine Android-App und Unterstützung für Wear OS.',
  ],
  rows: [
    {
      label: 'Gemacht für',
      other: 'Wege finden und auf ihnen navigieren',
      traceata: 'Die eigenen Wanderungen aufzeichnen und wieder lesen',
    },
    {
      label: 'Konto',
      other: 'Ein AllTrails-Konto, um deine Aktivitäten zu behalten und zu exportieren',
      traceata: 'Keins, niemals',
    },
    {
      label: 'Wer deine Wanderungen sieht',
      other: 'Du wählst für jede Aktivität eine Privatsphäre-Einstellung, etwa Follower oder nur ich',
      traceata: 'Nur du. Geteilt wird nur, was du selbst verschickst',
    },
    {
      label: 'Mit dir verknüpfte Daten (Datenschutzangaben im App Store)',
      other: 'Standort, Kontaktinfos, Kontakte, Kennungen, Nutzungsdaten und Diagnose',
      traceata: 'Keine: Traceata hat keine Server und sammelt nichts',
    },
    {
      label: 'Eigene Wanderungen exportieren',
      other: 'Kostenlos auf der Website; in der mobilen App mit Plus oder Peak',
      traceata: 'Kostenlos in der App: GPX, KML oder FIT',
    },
    {
      label: 'Einen Weg oder eine geplante Route exportieren',
      other: 'Plus oder Peak, bis zu 10 Dateien in 24 Stunden und 50 in 7 Tagen',
      traceata: 'Keine Wegedatenbank. Importiere eine Wegdatei, die du schon hast, und folge ihr',
    },
    {
      label: 'Preis',
      other: 'Kostenlos mit gelegentlicher Werbung oder ein Plus- bzw. Peak-Jahresabo',
      traceata: '5 Touren kostenlos behalten oder einmal zahlen',
    },
  ],
  moveSteps: [
    '<b>Lade deine Wanderungen von der AllTrails-Website herunter.</b> Melde dich am Computer an, öffne dein Profil und geh zu „Activities“. Öffne eine Wanderung, wähle im Drei-Punkte-Menü „Download route“ und dann „GPX Track“. Für deine eigenen Aktivitäten ist das kostenlos. Um eine Datei vorher anzusehen, öffne sie im kostenlosen <a href="/gpx-viewer/">GPX-Viewer</a>.',
    '<b>In Traceata importieren.</b> Tippe im Tab „Touren“ auf „Importieren“ und wähle die Dateien aus, oder öffne sie über die Dateien-App, Mail oder AirDrop. Enthält eine Datei Zeiten, kommen die Fotos, die du während der Wanderung gemacht hast, mit auf die Karte. Ohne Freischaltung behält Traceata 5 Touren, also fang mit deinen Lieblingen an. <a href="/blog/import-gpx-fit-apple-health/">Mehr zum Import</a>.',
    '<b>Mit einer Apple Watch aufgezeichnet?</b> Ist die Wanderung ein Workout in Apple Health, hol sie von dort, ganz ohne Dateien.',
  ],
  faqs,
  sources: [
    {
      label: 'AllTrails-Hilfe: Dateien herunterladen und exportieren',
      url: 'https://support.alltrails.com/hc/en-us/articles/37230403315476-Downloading-and-exporting-files-from-AllTrails',
    },
    {
      label: 'AllTrails-Hilfe: die Vorteile der Premium-Mitgliedschaft',
      url: 'https://support.alltrails.com/hc/en-us/articles/43589223010708-The-benefits-of-AllTrails-premium-membership',
    },
    {
      label: 'AllTrails-Hilfe: wer meine hochgeladenen Fotos sehen kann',
      url: 'https://support.alltrails.com/hc/en-us/articles/4409891648148-Who-can-see-my-uploaded-photos',
    },
    {
      label: 'AllTrails im App Store, einschließlich App-Datenschutz',
      url: 'https://apps.apple.com/us/app/alltrails-hike-bike-run/id405075943',
    },
  ],
  features: {
    after: {
      alt: 'Die Wanderung in Machu Picchu, gelesen wie ein Tagebuch: ein Kapitel um 12:54 PM mit den Inka-Terrassen, die ins Tal abfallen, und einem Foto aus den Ruinen',
      heading: 'Für die Zeit nach dem Weg',
      paragraphs: [
        'Eine fertige Wanderung wird zu einer Seite, die du wieder lesen kannst: die Route auf einer Karte, die Fotos, die du unterwegs gemacht hast, dort, wo du sie gemacht hast, deine Notizen und der Tag Stopp für Stopp. Es gibt nichts zu bewerten und niemandem zu folgen.',
        'Du planst eine? <a href="/hiking-time-calculator/">Schätze deine Wanderzeit</a> in deinem Browser, kostenlos und ohne Konto.',
      ],
      more: '<a href="/hiking-journal/">So funktioniert Traceata beim Wandern →</a>',
    },
    both: {
      alt: 'Das Höhenprofil der Wanderung, von 2.384 m hinunter auf etwa 2.000 m über 6 km, über einem Foto eines Lamas vor den Ruinen',
      heading: 'Du kannst beides nutzen',
      paragraphs: [
        'Such dir den Weg in AllTrails aus, tippe dann in Traceata auf „Aufzeichnen“ und steck das iPhone weg. Es zeichnet im Hintergrund weiter auf, auch wenn eine andere App auf dem Bildschirm ist. Danach sind Anstieg, Strecke und deine Fotos auf deinem iPhone, und du kannst die Spur exportieren, wann immer du willst.',
      ],
    },
  },
};

export default copy;
