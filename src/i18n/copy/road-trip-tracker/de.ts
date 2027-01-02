import type { Faq } from '../../../site';
import type { RoadTripTrackerCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Was ist ein guter Roadtrip-Tracker fürs iPhone?',
    a: 'Traceata zeichnet deinen Roadtrip auf und bewahrt ihn als Tagebuchseite auf: die Route auf einer Karte, die Fotos dort, wo du sie gemacht hast, deine Notizen und wie weit du gefahren bist. Es braucht kein Konto und behält alles auf deinem iPhone.',
  },
  {
    q: 'Wie zeichne ich einen Roadtrip über mehrere Tage auf?',
    a: 'Wähle „Mehrtägiges Abenteuer“ und tippe am ersten Morgen auf „Aufzeichnen“. Es zeichnet die ganze Tour am Stück auf, von Ort zu Ort, bei etwa 5 % Akku pro Tag, solange du an einem Ort bleibst, und rund 15 % an einem ganzen Fahrtag. Tippe am letzten Abend auf „Beenden“.',
  },
  {
    q: 'Und eine einzelne Tagesfahrt in allen Details?',
    a: 'Wähle Autoreisen / Overlanding. Das GPS bleibt von „Aufzeichnen“ bis „Beenden“ voll eingeschaltet, sodass die Linie jeder Kurve der Straße folgt.',
  },
  {
    q: 'Sind meine Fotos auf der Karte?',
    a: 'Ja. Fotos, die du mit einer beliebigen Kamera-App machst, erscheinen auf der Route dort, wo du sie gemacht hast. Sie bleiben in deiner Fotos-Mediathek und werden nie hochgeladen.',
  },
  {
    q: 'Kann ich aus dem Roadtrip ein Video machen?',
    a: 'Ja. Die Route zeichnet sich selbst über die Karte und deine Fotos tauchen dort auf, wo du sie gemacht hast, erstellt auf deinem iPhone. Ein kostenloses Video ist hochkant, 15 Sekunden lang und in 1080p; die Freischaltung bringt quadratisch und Breitbild, bis zu 60 Sekunden, 4K und Satellitenkarten.',
  },
  {
    q: 'Kann ich die Tour ohne Konto teilen?',
    a: 'Ja. Schick das Video oder eine Fotoserie, also ein Cover und Folien aus deinen Fotos, mit einer beliebigen App. Du kannst die Route auch als GPX, KML oder FIT exportieren. Geteilt wird nur, was du selbst verschickst.',
  },
  {
    q: 'Ist es kostenlos?',
    a: 'Bis zu 5 Touren kannst du kostenlos behalten, für immer, und ein mehrtägiges Abenteuer zählt als eine, egal wie viele Wochen es dauert. Eine einzige Zahlung schaltet unbegrenzte Touren und vollständige Videos frei. Kein Abo.',
  },
];

const copy: RoadTripTrackerCopy = {
  title: 'Roadtrip-Tracker und -Tagebuch fürs iPhone | Traceata',
  description:
    'Zeichne einen Roadtrip auf dem iPhone auf, einen Tag oder mehrere Wochen: deine Route von Ort zu Ort, deine Fotos am Ort und ein Video zum Teilen. Kein Konto.',
  heroAlt:
    'Eine Traceata-Tourseite einer 122 km langen Fahrt entlang der Küste Montenegros und hinauf zum Skutarisee, mit sieben Fotos entlang der Route',
  og: {
    title: 'Ein Roadtrip-Tracker und -Tagebuch fürs iPhone',
    description:
      'Dein Roadtrip auf einer Karte, mit deinen Fotos dort, wo du sie gemacht hast, und ein Video zum Teilen. Kein Konto.',
  },
  kicker: 'Roadtrips',
  h1: 'Dein Roadtrip auf einer Karte, mit jedem Foto dort, wo du es gemacht hast.',
  dek: 'Zeichne eine Tagesfahrt oder einen Monat auf der Straße auf. Traceata zeichnet deine Route, legt deine Fotos daran entlang und macht daraus ein Video zum Teilen, wenn du wieder zu Hause bist. Kein Konto, und alles bleibt auf deinem iPhone.',
  activityShotAlt:
    'Die Aktivitätsauswahl von Traceata bei Motor, mit Autoreisen / Overlanding, Bustouren und Mehrtägiges Abenteuer',
  activitiesIntro: 'Wähle bei „Aufzeichnen“, wie genau die Tour verfolgt wird.',
  activities: [
    {
      name: 'Autoreisen / Overlanding',
      detail: 'ein Fahrtag in allen Details, von der Autobahnfahrt bis zum Overlanding.',
    },
    {
      name: 'Mehrtägiges Abenteuer',
      detail: 'eine Tour über Tage oder Wochen am Stück, von Ort zu Ort, bei sehr wenig Akku.',
    },
    { name: 'Motorradtouren', detail: 'derselbe Roadtrip, auf zwei Rädern.' },
  ],
  stepsHeading: 'So läuft ein Roadtrip',
  steps: [
    '<b>Plane den Tag, wenn du magst.</b> Leg deine Stopps im Tab „Pläne“ fest, und Traceata erstellt die Straßenroute mit Apple Maps, der du mit Abbiegehinweisen folgst.',
    '<b>Tippe auf „Aufzeichnen“ und fahr los.</b> Stell den Standort auf „Immer“ und lass deine Karten-App auf dem Bildschirm, wenn du eine nutzt. Traceata zeichnet dahinter auf.',
    '<b>Halte für Fotos an.</b> Mach sie mit einer beliebigen Kamera-App und füge eine Notiz hinzu, damit du das Diner, den Aussichtspunkt oder die Reifenpanne nicht vergisst.',
    '<b>Tippe bei der Ankunft auf „Beenden“.</b> Bei einem mehrtägigen Abenteuer ist das der letzte Abend der Tour.',
    '<b>Teile sie.</b> Mach ein <a href="/trip-video/">Video</a> oder eine Fotoserie und schick sie allen, die mit im Auto saßen.',
  ],
  faqs,
  related: [
    {
      href: '/blog/multi-day-adventure/',
      title: 'Mehrtägige Touren',
      text: 'Eine Woche auf der Straße als eine Tour.',
    },
    {
      href: '/blog/salar-de-uyuni-ten-years-later/',
      title: 'Eine Tour, zehn Jahre später',
      text: 'Der Salar de Uyuni, in Traceata wiedergelesen.',
    },
    { href: '/trip-video/', title: 'Tourvideos', text: 'Deine Route und Fotos als kurzer Film.' },
    { href: '/polarsteps-alternative/', title: 'Du kommst von Polarsteps', text: 'Ein Reisetagebuch ohne Konto.' },
  ],
  video: {
    name: 'Ein Tag an der Küste Montenegros: ein Roadtrip-Video, erstellt mit Traceata',
    description:
      'Eine 122 km lange Fahrt von der Adriaküste hinauf zum Skutarisee in Montenegro: Die Route zeichnet sich selbst auf der Karte, und die Fotos des Tages tauchen dort auf, wo sie gemacht wurden. Erstellt auf dem iPhone mit Traceata.',
  },
  example: {
    heading: 'Eine Tagesfahrt in Montenegro',
    alt: 'Das Roadtrip-Video aus Montenegro: Die Route zeichnet sich entlang der Küste und ins Landesinnere, während Fotos dort auftauchen, wo sie gemacht wurden',
    caption:
      'Hochkant, 15 Sekunden Route plus Titel und Schlusskarte, 1080p auf der Standardkarte: die Einstellungen eines kostenlosen Videos.',
    body: '122 km mit dem Auto, von der Adriaküste die Bergstraße hinauf und hinunter zum Skutarisee, in Traceata zu einem Video gemacht.',
  },
  page: {
    alt: 'Die Tourseite aus Montenegro, zu den Fotos gescrollt: die Küste von der Bergstraße aus und das Auto, geparkt in einer Kurve unter einer Felswand',
    heading: 'Die Tour, als Seite aufbewahrt',
    body: 'Zurück zu Hause liegt der ganze Roadtrip auf einer Karte, mit deinen Fotos dort, wo du angehalten hast. Lies ihn Kapitel für Kapitel, Stopp für Stopp. Jahre später ist er noch auf deinem iPhone, und er gehört immer noch dir.',
    more: { href: '/blog/salar-de-uyuni-ten-years-later/', label: 'Eine Tourseite, zehn Jahre später →' },
  },
  weeks: {
    alt: '„Als Fotoserie teilen“ für die Tour in Montenegro: ein Collage-Cover mit der Routenkarte, Folien mit den Küstenfotos und fünf der sieben Fotos ausgewählt',
    heading: 'Wochen auf der Straße, eine Tour',
    body: 'Ein mehrtägiges Abenteuer zeichnet eine lange Tour vom ersten Morgen bis zum letzten Abend als eine einzige Tour auf und nutzt den Standort nicht, solange du parkst. Zurück zu Hause schickst du allen, die dabei waren, eine Fotoserie: ein Cover mit der Route und Folien mit deinen Fotos.',
    more: { href: '/blog/multi-day-adventure/', label: 'So zeichnest du eine mehrtägige Tour auf →' },
  },
};

export default copy;
