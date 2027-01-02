import type { Faq } from '../../../site';
import type { FlightPassengerTripTrackerCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Kann ich meine Flugroute als Passagier auf dem iPhone aufzeichnen?',
    a: 'Ja. Wähle in Traceata Flugreise, gemacht für Flüge als Passagier von Gate zu Gate, und tippe auf „Aufzeichnen“. Deine Route wird auf einer Karte gespeichert, mit den Fotos, die du aus dem Fenster machst, dort, wo du sie gemacht hast, und allen Notizen, die du hinzufügst.',
  },
  {
    q: 'Kann ich eine Zug- oder Busfahrt aufzeichnen?',
    a: 'Ja. Wähle Zugtouren oder Bustouren. Du lehnst dich zurück, machst Fotos aus dem Fenster und fügst Notizen hinzu; Traceata zeichnet die Strecke und legt alles auf die Karte.',
  },
  {
    q: 'Welche Flugaktivitäten gibt es?',
    a: 'Flugreise für Flüge als Passagier, Heißluftballonfahren, Gleitschirmfliegen, Drachenfliegen, Paramotor (PPG), Fallschirmspringen und Allgemeine Luftfahrt / Fliegen. Die Flugaktivitäten zeigen das Tempo in Knoten und die Höhe in Fuß.',
  },
  {
    q: 'Kann ich eine Heißluftballonfahrt aufzeichnen?',
    a: 'Ja. Wähle Heißluftballonfahren und tippe vor dem Abheben auf „Aufzeichnen“. Die Drift der Fahrt wird auf der Karte gezeichnet, mit der Höhe in Fuß, und deine Fotos aus dem Korb erscheinen dort, wo du sie gemacht hast.',
  },
  {
    q: 'Was, wenn meine Art von Tour nicht dabei ist?',
    a: 'Erstelle deine eigene Aktivität, so viele du magst: eine Seilbahn, einen Hubschrauberrundflug, eine Straßenbahnfahrt. Gib ihr einen Namen, eine Beschreibung, ein Symbol und eine Farbe und wähle ihren Typ, damit sie richtig aufzeichnet.',
  },
  {
    q: 'Kann ich aus der Strecke ein Video machen?',
    a: 'Ja. Die Route zeichnet sich selbst über die Karte und deine Fotos tauchen dort auf, wo du sie gemacht hast, erstellt auf deinem iPhone.',
  },
  {
    q: 'Ist es kostenlos?',
    a: 'Bis zu 5 Touren kannst du kostenlos behalten, für immer. Eine einzige Zahlung schaltet unbegrenzte Touren und vollständige Videos frei. Kein Abo.',
  },
];

const copy: FlightPassengerTripTrackerCopy = {
  heroAlt:
    'Eine Traceata-Tourseite eines 1.207 km langen Flugs nach Bratislava, vom Fensterplatz aus aufgezeichnet, herangezoomt auf das letzte Stück von Lublin bis zum Ziel in Kraków, mit einem Foto der Tragfläche bei Sonnenuntergang auf der Linie',
  title: 'Flug, Zug oder Ballonfahrt mit dem iPhone aufzeichnen | Traceata',
  description:
    'Zeichne einen Flug, eine Zugfahrt oder eine Heißluftballonfahrt als Passagier auf dem iPhone auf, mit Fotos und Notizen auf der Karte. Kein Konto, kein Upload.',
  og: {
    title: 'Zeichne einen Flug, eine Zugfahrt oder eine Ballonfahrt als Passagier auf',
    description:
      'Lehn dich zurück, mach Fotos aus dem Fenster und sieh die Strecke danach auf einer Karte, mit deinen Fotos dort, wo du sie gemacht hast.',
  },
  kicker: 'In der Luft und als Passagier',
  h1: 'Zeichne die Strecke auf, auch wenn du nicht selbst am Steuer sitzt.',
  dek: 'Ein Flug, ein Zug über die Berge, ein Heißluftballon bei Sonnenaufgang. Du musst nicht selbst steuern, um die Tour festzuhalten: Tippe auf „Aufzeichnen“, mach Fotos aus dem Fenster, füge eine Notiz hinzu, und Traceata legt alles auf die Karte. Kein Konto und kein Upload.',
  activitiesIntro: 'Traceata hat Aktivitäten fürs Fliegen und fürs Reisen als Passagier. Wähle eine bei „Aufzeichnen“.',
  activities: [
    { name: 'Als Passagier', detail: 'Flugreise für Flüge von Gate zu Gate, Zugtouren und Bustouren.' },
    {
      name: 'Hoch in der Luft',
      detail:
        'Heißluftballonfahren, Gleitschirmfliegen, Drachenfliegen, Paramotor (PPG), Fallschirmspringen und Allgemeine Luftfahrt / Fliegen, in Knoten und Fuß.',
    },
    {
      name: 'Deine eigenen',
      detail: 'eine Seilbahn, ein Hubschrauberrundflug, eine Fähre: Erstelle eine Aktivität, so viele du magst.',
    },
  ],
  stepsHeading: 'So läuft es unterwegs',
  steps: [
    '<b>Wähle deine Aktivität und tippe auf „Aufzeichnen“</b>, bevor es losgeht. Stell den Standort auf „Immer“.',
    '<b>Lehn dich zurück.</b> Traceata zeichnet im Hintergrund auf, sodass das iPhone zwischen den Fotos in deiner Tasche oder deinem Rucksack ruhen kann.',
    '<b>Mach Fotos aus dem Fenster.</b> Mit einer beliebigen Kamera-App. Füge eine Notiz hinzu für den Berg, den du überflogen hast, oder die Stadt, an der der Zug vorbeikam.',
    '<b>Tippe bei der Ankunft auf „Beenden“.</b> Die Strecke ist auf der Karte, mit deinen Fotos und Notizen dort, wo sie entstanden sind.',
    '<b>Mach ein Video daraus.</b> Die Route zeichnet sich selbst und deine Fotos tauchen entlang der Linie auf.',
  ],
  faqs,
  related: [
    { href: '/blog/multi-day-adventure/', title: 'Mehrtägige Touren', text: 'Flüge, Züge und Städte als eine Tour.' },
    { href: '/trip-video/', title: 'Tourvideos', text: 'Deine Route und Fotos als kurzer Film.' },
    {
      href: '/blog/how-to-record-a-trip/',
      title: 'Eine Tour aufzeichnen',
      text: 'Die fünf Schritte, für jede Art von Tour.',
    },
  ],
  activityTypes: {
    alt: 'Die Aktivitätsauswahl von Traceata mit den Aktivitäten bei Luft, von Flugreise bis Heißluftballonfahren',
    heading: 'Vom Fensterplatz bis in den Ballonkorb',
    body: 'Flugreise ist fürs Fliegen als Passagier gemacht. Die Flugaktivitäten, vom Heißluftballon bis zum Kleinflugzeug, rechnen das Tempo in Knoten und die Höhe in Fuß. Auf einer langen Tour mit Flügen, Zügen und Städten dazwischen behält ein <a href="/blog/multi-day-adventure/">mehrtägiges Abenteuer</a> die ganze Strecke als eine Tour, mit jedem Flug als gerader Linie zwischen den Flughäfen.',
  },
  custom: {
    alt: 'Eine Aktivität in Traceata erstellen: der Name Island ferries, eine Beschreibung und das Menü „Typ“ mit seinen sieben Typen geöffnet',
    heading: 'Erstelle eigene Aktivitäten',
    body: 'Eine Seilbahn auf den Berg, ein Hubschrauberrundflug, die Nachtfähre: Erstelle eine Aktivität dafür, mit Namen, Beschreibung, Symbol und Farbe. Ihr Typ, etwa Luft, legt fest, wie sie aufzeichnet. Erstelle so viele, wie du magst.',
  },
};

export default copy;
