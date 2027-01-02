import type { Faq } from '../../../site';
import type { HikingJournalCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Was ist eine gute Wandertagebuch-App fürs iPhone?',
    a: 'Traceata zeichnet deine Wanderungen auf und bewahrt jede als Tagebuchseite auf: die Route auf einer Karte, die Fotos dort, wo du sie gemacht hast, deine Notizen und das Höhenprofil. Es braucht kein Konto und behält alles auf deinem iPhone.',
  },
  {
    q: 'Kann ich meine Wanderung mit meinen Fotos auf der Karte sehen?',
    a: 'Ja. Mach während der Wanderung Fotos mit einer beliebigen Kamera-App. Öffnest du sie in Traceata, liegen die Fotos aus deiner Mediathek, die während der Wanderung entstanden sind, auf der Route dort, wo du sie gemacht hast. Sie bleiben in deiner Fotos-Mediathek und werden nie hochgeladen.',
  },
  {
    q: 'Zeigt es die Höhe an?',
    a: 'Ja. Jede Wanderung hat ein Höhenprofil, über das du mit dem Finger fahren kannst, mit dem höchsten und dem tiefsten Punkt und den Höhenmetern im Aufstieg.',
  },
  {
    q: 'Ich zeichne Wanderungen mit meiner Apple Watch auf. Kann ich die nutzen?',
    a: 'Ja. Importiere Apple-Watch-Workouts aus Apple Health, von Hand oder automatisch für die Arten, die du auswählst. Jedes wird in Traceata zu einer Wanderung, mit deinen Fotos auf der Route. Der Import aus Health ist kostenlos.',
  },
  {
    q: 'Kann ich eine Wanderung planen und ihr folgen?',
    a: 'Ja. Leg die Punkte fest, an denen du vorbeikommen willst, und Traceata erstellt mit Apple Maps eine Fußroute, oder importiere einen Weg aus einer GPX-, KML- oder FIT-Datei. Folge ihm, während du aufzeichnest; ist eine Route einmal erstellt, funktioniert das Folgen auch offline.',
  },
  {
    q: 'Wie lange dauert meine Wanderung?',
    a: 'Du planst eine Tageswanderung? Probier den Wanderzeit-Rechner: Er berechnet deine Wanderzeit aus Strecke und Anstieg oder aus einer GPX-Datei der Route.',
    link: { href: '/hiking-time-calculator/', label: 'Wanderzeit-Rechner öffnen' },
  },
  {
    q: 'Und eine Wanderung über mehrere Tage?',
    a: 'Wähle Trekking, um sie in allen Details aufzuzeichnen. Für eine lange Trekkingtour von einer Woche oder mehr, bei der der Akku wichtiger ist als jede Serpentine, zeichnet ein mehrtägiges Abenteuer die ganze Strecke als eine Tour auf, bei etwa 5 % Akku pro Tag, solange du an einem Ort bleibst.',
  },
  {
    q: 'Ist es kostenlos?',
    a: 'Bis zu 5 Wanderungen kannst du kostenlos behalten, für immer. Eine einzige Zahlung schaltet unbegrenzte Wanderungen und vollständige Videos frei. Kein Abo.',
  },
];

const copy: HikingJournalCopy = {
  title: 'Wandertagebuch fürs iPhone: Wanderungen mit Fotos | Traceata',
  description:
    'Zeichne deine Wanderungen auf dem iPhone auf und bewahre jede als Tagebuchseite auf: Route, Höhe und deine Fotos am Ort. Kein Konto, kein Upload.',
  og: {
    title: 'Ein privates Wandertagebuch fürs iPhone',
    description:
      'Deine Wanderungen mit Route, Höhe und den Fotos, die du unterwegs gemacht hast, auf deinem iPhone aufbewahrt.',
  },
  heroAlt:
    'Eine Traceata-Tourseite einer 6 km langen Wanderung rund um Machu Picchu, mit drei Fotos auf dem Weg unterhalb des Huayna Picchu',
  kicker: 'Wandern',
  h1: 'Ein Wandertagebuch, das deine Fotos auf dem Weg behält.',
  dek: 'Zeichne eine Wanderung auf oder hol sie dir von deiner Apple Watch. Traceata bewahrt sie als Seite auf, die du wieder lesen kannst: der Weg auf einer Karte, die Fotos dort, wo du sie gemacht hast, die Höhe und deine Notizen. Kein Konto und kein Upload.',
  activityShotAlt:
    'Die Aktivitätsauswahl von Traceata bei Zu Fuß: Trekking, Klettern, Wandern, Nordic Walking, Straßenlauf und Scrambling',
  activitiesIntro:
    'Traceata hat Aktivitäten fürs Unterwegssein zu Fuß. Wähle eine bei „Aufzeichnen“; sie legt fest, wie genau deine Route verfolgt wird.',
  activities: [
    { name: 'Wandern', detail: 'auf Wegen durch Wald, Berge und Hinterland.' },
    { name: 'Trekking', detail: 'mehrtägige Touren durch die Wildnis, mit deiner Ausrüstung auf dem Rücken.' },
    { name: 'Traillauf', detail: 'Laufen abseits der Straße über natürliches Gelände.' },
    {
      name: 'Spazieren & Stadterkundung',
      detail: 'durch die Stadt streifen, im Park spazieren und Sehenswürdigkeiten anschauen.',
    },
  ],
  stepsHeading: 'So läuft eine Wanderung',
  steps: [
    '<b>Plane sie, wenn du magst.</b> Leg im Tab „Pläne“ die Punkte fest, an denen du vorbeikommen willst, und Traceata erstellt eine Fußroute, oder importiere einen Weg aus einer GPX-Datei.',
    '<b>Tippe am Ausgangspunkt auf „Aufzeichnen“.</b> Stell den Standort auf „Immer“ und steck das iPhone weg. Traceata zeichnet bei ausgeschaltetem Bildschirm weiter auf.',
    '<b>Mach unterwegs Fotos.</b> Mit einer beliebigen Kamera-App. Tippe auf „Notiz hinzufügen“, um einen Gedanken an einen Aussichtspunkt oder eine Abzweigung zu heften.',
    '<b>Schau hin, wann du willst.</b> Der Kompass, die Zeit unterwegs oder die Live-Karte.',
    '<b>Tippe am Ende auf „Beenden“.</b> Die Wanderung ist gespeichert, mit Route, Strecke, Zeit und Höhe und deinen Fotos dort, wo du sie gemacht hast.',
  ],
  faqs,
  related: [
    {
      href: '/blog/import-gpx-fit-apple-health/',
      title: 'Wanderungen von der Apple Watch',
      text: 'Deine Routen aus Apple Health mit deinen Fotos.',
    },
    { href: '/strava-alternative/', title: 'Du kommst von Strava', text: 'Ein Tagebuch statt eines Feeds.' },
    {
      href: '/alltrails-alternative/',
      title: 'Du kommst von AllTrails',
      text: 'Nimm deine aufgezeichneten Wanderungen mit.',
    },
    { href: '/trip-video/', title: 'Tourvideos', text: 'Deine Wanderung und Fotos als kurzer Film.' },
  ],
  page: {
    alt: 'Die Wanderung in Machu Picchu, gelesen wie ein Tagebuch: ein Kapitel um 12:54 PM mit den Inka-Terrassen, die ins Tal abfallen, und einem Foto aus den Ruinen',
    heading: 'Eine Seite für jede Wanderung',
    body: 'Traceata fasst deine Fotos unterwegs in Kapitel zusammen, sodass sich eine Wanderung wie ein Tagebuch liest: der Start, der Aufstieg, der Blick vom Gipfel. Deine Notizen stehen dort, wo du sie geschrieben hast. Jahre später ist alles noch da, auf deinem iPhone.',
    more: { href: '/private-trip-journal/', label: 'Was privat bei Traceata bedeutet →' },
  },
  elevation: {
    alt: 'Das Höhenprofil der Wanderung, von 2.384 m hinunter auf etwa 2.000 m über 6 km, über dem ersten ihrer drei Fotos, einem Lama vor den Ruinen',
    heading: 'Jeder Anstieg im Profil',
    body: [
      'Fahr mit dem Finger über das Höhenprofil, um zu sehen, wie hoch du an jedem Punkt warst und wie schnell du unterwegs warst. Die Wanderung zeigt ihren höchsten und tiefsten Punkt und wie viele Höhenmeter du insgesamt aufgestiegen bist. Du denkst in Pace? <a href="/pace-speed-converter/">Rechne deine Pace in km/h um</a>.',
      'Mach aus einer Wanderung ein <a href="/trip-video/">Video, in dem deine Fotos entlang des Wegs auftauchen</a>, oder exportiere sie als GPX, KML oder FIT.',
    ],
  },
};

export default copy;
