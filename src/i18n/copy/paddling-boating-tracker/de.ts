import type { Faq } from '../../../site';
import type { PaddlingBoatingTrackerCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Kann ich eine SUP-, Kajak- oder Kanutour auf meinem iPhone aufzeichnen?',
    a: 'Ja. Wähle in Traceata Stand-Up-Paddeln, Kajakfahren oder Kanufahren und tippe auf „Aufzeichnen“. Deine Route auf dem Wasser wird mit Strecke, Zeit und Tempo gespeichert, und die Fotos, die du unterwegs machst, erscheinen auf der Karte dort, wo du sie gemacht hast. Kein Konto nötig.',
  },
  {
    q: 'Funktioniert es mit dem iPhone im Trockenbeutel?',
    a: 'Ja. Traceata zeichnet im Hintergrund bei ausgeschaltetem Bildschirm auf, sodass das iPhone die ganze Tour über in einem Trockenbeutel oder einer wasserdichten Hülle bleiben kann. Hol es für Fotos heraus, wann du willst.',
  },
  {
    q: 'Zeigt es Knoten und Seemeilen an?',
    a: 'Segeln und Yachten zeigen das Tempo in Knoten und die Strecke in Seemeilen. Paddeln und andere Wasseraktivitäten nutzen Kilometer oder Meilen, ganz wie du möchtest.',
    link: { href: '/pace-speed-converter/', label: 'Knoten in km/h umrechnen' },
  },
  {
    q: 'Kann ich eine Bootsfahrt als Passagier aufzeichnen?',
    a: 'Ja. Zeichne jede Bootsfahrt auf, eine Fährüberfahrt, eine Walbeobachtung oder eine Flusskreuzfahrt, und mach unterwegs Fotos und Notizen. Passt keine Aktivität, erstelle deine eigene, etwa „Fähre“, mit dem Typ Wasser.',
  },
  {
    q: 'Welche Wasseraktivitäten gibt es?',
    a: 'Stand-Up-Paddeln, Kajakfahren, Kanufahren, Paddelsport, Rudern, Wildwasser-Rafting, Segeln, Yachten, Motorbootfahren, Jetski, Angeln, Windsurfen, Kiteboarden, Surfen, Schwimmen, Tauchen und Wassersport. Du kannst außerdem so viele eigene erstellen, wie du magst.',
  },
  {
    q: 'Kann ich ein Video von der Tour machen?',
    a: 'Ja. Die Route zeichnet sich selbst über das Wasser und deine Fotos tauchen dort auf, wo du sie gemacht hast, erstellt auf deinem iPhone.',
  },
  {
    q: 'Ist es kostenlos?',
    a: 'Bis zu 5 Touren kannst du kostenlos behalten, für immer. Eine einzige Zahlung schaltet unbegrenzte Touren und vollständige Videos frei. Kein Abo.',
  },
];

const copy: PaddlingBoatingTrackerCopy = {
  heroAlt:
    'Eine Traceata-Tourseite einer 5,4 km langen SUP-Runde auf dem Bonnie Lake, mit drei Fotos auf der Route über das Wasser',
  title: 'SUP-, Kajak- und Boots-Tracker fürs iPhone | Traceata',
  description:
    'Zeichne SUP-, Kajak-, Kanu-, Segel- und Bootstouren auf dem iPhone auf: deine Route auf dem Wasser, deine Fotos am Ort, ein Video zum Teilen. Kein Konto.',
  og: {
    title: 'Ein SUP-, Kajak- und Boots-Tracker fürs iPhone',
    description:
      'Deine Route auf dem Wasser, mit deinen Fotos dort, wo du sie gemacht hast. Paddeln, Segeln, Motorboot oder einfach mitfahren. Kein Konto.',
  },
  kicker: 'Auf dem Wasser',
  h1: 'Deine Paddel-, Segel- oder Bootstour auf der Karte, mit deinen Fotos.',
  dek: 'SUP, Kajak, Kanu, Segeln, ein Motorboot oder eine Fähre, auf der du einfach mitfährst. Traceata zeichnet deine Route auf dem Wasser auf, legt deine Fotos dorthin, wo du sie gemacht hast, und behält alles auf deinem iPhone. Kein Konto.',
  activitiesIntro:
    'Traceata hat Aktivitäten fürs Wasser. Wähle eine bei „Aufzeichnen“; sie legt fest, wie genau du verfolgt wirst und welche Einheiten du siehst.',
  activities: [
    {
      name: 'Paddeln',
      detail:
        'Stand-Up-Paddeln (SUP), Kajakfahren, Kanufahren, Rudern, Wildwasser-Rafting und Paddelsport für jedes andere Paddelboot.',
    },
    {
      name: 'Unter Segel und Motor',
      detail: 'Segeln und Yachten in Knoten und Seemeilen, Motorbootfahren, Jetski und Angeln.',
    },
    {
      name: 'Auf und in den Wellen',
      detail: 'Windsurfen, Kiteboarden, Surfen, Schwimmen, Tauchen und Wassersport für alles andere.',
    },
    {
      name: 'Deine eigenen',
      detail:
        'eine Fähre, ein Kanalboot, eine Flusskreuzfahrt: Erstelle eine Aktivität mit dem Typ Wasser, so viele du magst.',
    },
  ],
  stepsHeading: 'So läuft eine Tour auf dem Wasser',
  steps: [
    '<b>Wähle deine Aktivität und tippe auf „Aufzeichnen“</b>, am Ufer oder am Steg. Stell den Standort auf „Immer“.',
    '<b>Steck das iPhone weg.</b> Ein Trockenbeutel oder eine wasserdichte Hülle ist kein Problem: Traceata zeichnet bei ausgeschaltetem Bildschirm auf.',
    '<b>Mach Fotos, wenn du anhältst.</b> Mit einer beliebigen Kamera-App. Füge eine Notiz hinzu, um den Strand, die Robbe oder den Picknickplatz festzuhalten.',
    '<b>Tippe zurück an Land auf „Beenden“.</b> Deine Route auf dem Wasser ist mit Strecke, Zeit und Tempo gespeichert, und deine Fotos dort, wo du sie gemacht hast.',
  ],
  faqs,
  related: [
    { href: '/trip-video/', title: 'Tourvideos', text: 'Deine Route und Fotos als kurzer Film.' },
    { href: '/blog/multi-day-adventure/', title: 'Mehrtägige Touren', text: 'Eine Woche Inselhüpfen als eine Tour.' },
    { href: '/private-trip-journal/', title: 'Ein privates Reisetagebuch', text: 'Jede Tour nur auf deinem iPhone.' },
  ],
  activityTypes: {
    alt: 'Die Aktivitätsauswahl von Traceata mit den Aktivitäten bei Wasser',
    heading: 'Eine Aktivität für jeden Weg aufs Wasser',
    body: 'Jede Aktivität legt fest, wie genau du verfolgt wirst und wann ein Halt als Pause zählt. Segeln und Yachten rechnen in Knoten und Seemeilen. Deine ist nicht dabei? Erstelle sie, mit eigenem Namen, Symbol und eigener Farbe.',
  },
  shore: {
    alt: 'Die Paddeltour auf dem Bonnie Lake in Traceata, zu den Fotos gescrollt: das türkise SUP-Board auf dem Wasser und das Kiefernufer des Sees, über den 5,4 km und 1:31:23 Bewegungszeit der Tour',
    heading: 'Zurück am Ufer: die Paddeltour und ihre Fotos',
    body: 'Diese Runde auf dem Bonnie Lake kam als Paddelsport-Workout aus Apple Health. Fotos vom See liegen auf der Route, und die Tour behält ihre Strecke und Bewegungszeit. Eine Aufzeichnung in Traceata selbst funktioniert genauso, mit jeder Wasseraktivität.',
  },
  custom: {
    alt: 'Eine Aktivität in Traceata erstellen: der Name Island ferries, eine Beschreibung und das Menü „Typ“ mit seinen sieben Typen geöffnet',
    heading: 'Eigene Aktivitäten, so viele du magst',
    body: 'Mach dir „Fähre“, „Kanalboot“ oder „Drachenboot“: Gib ihr einen Namen, eine Beschreibung, ein Symbol und eine Farbe und wähle ihren Typ, Wasser, damit sie wie die anderen Wasseraktivitäten aufzeichnet. Dann mach aus der Tour ein <a href="/trip-video/">Video mit deinen Fotos</a>.',
  },
};

export default copy;
