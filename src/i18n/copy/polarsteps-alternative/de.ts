// Words of the "Polarsteps alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { PolarstepsAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Gibt es eine Polarsteps-Alternative ohne Konto?',
    a: 'Traceata führt ein Reisetagebuch ganz ohne Konto. Es hat keine Server, keine Follower und kein öffentliches Profil: Deine Touren, Fotos und Notizen bleiben auf deinem iPhone, außer du schickst sie jemandem.',
  },
  {
    q: 'Kann ich eine Polarsteps-Reise als GPX exportieren?',
    a: 'Das Hilfe-Center von Polarsteps nennt GPX nicht. Der Datendownload enthält deine Fotos und JSON-Dateien, darunter deine Standorte und die Texte deiner Steps.',
  },
  {
    q: 'Kann ich meine Polarsteps-Reisen zu Traceata umziehen?',
    a: 'Nicht direkt. Traceata öffnet GPX-, KML- und FIT-Dateien, und Polarsteps gibt dir JSON. Hast du die Reise auch mit einer Uhr oder einer anderen App aufgezeichnet, importiere stattdessen diese Spur, und die Fotos aus deiner Mediathek kommen anhand ihrer Aufnahmezeit dazu.',
  },
  {
    q: 'Kann die Familie meine Tour in Traceata live verfolgen?',
    a: 'Nein. Traceata hat kein Live-Teilen. Du kannst unterwegs ein Video, Postkarten oder eine Fotoserie mit einer beliebigen App verschicken. Wenn die Leute zu Hause deiner Karte unterwegs folgen wollen, macht Polarsteps das gut.',
  },
  {
    q: 'Kann Traceata eine Tour über mehrere Wochen aufzeichnen?',
    a: 'Ja. Wähle „Mehrtägiges Abenteuer“ und tippe am ersten Tag auf „Aufzeichnen“. Es zeichnet die ganze Tour am Stück auf und ist darauf ausgelegt, etwa 5 % Akku pro Tag zu brauchen, wenn du meist an einem Ort bleibst. Es zählt als eine Tour.',
  },
  {
    q: 'Kann ich ein Buch von meiner Reise machen?',
    a: 'Als PDF, ja. Fasse die Touren eines Urlaubs zu einer Reise zusammen, lies sie in der App als Buch und teile sie als PDF in einem von fünf Stilen, kostenlos. Traceata druckt und verschickt keine Bücher. Polarsteps verkauft gedruckte Travel Books.',
  },
  {
    q: 'Kostet Traceata Geld?',
    a: 'Traceata ist kostenlos zum Herunterladen, und bis zu 5 Touren kannst du kostenlos behalten, für immer. Eine einzige Zahlung schaltet unbegrenzte Touren und vollständige Videos frei. Es gibt kein Abo, und es ist nur fürs iPhone.',
  },
];

const copy: PolarstepsAlternativeCopy = {
  title: 'Polarsteps-Alternative: privates Reisetagebuch | Traceata',
  description:
    'Du suchst eine private Polarsteps-Alternative? Traceata führt dein Reisetagebuch auf dem iPhone: Route, Fotos, Notizen, PDF-Bücher. Ohne Konto, ohne Follower.',
  og: {
    title: 'Eine private Polarsteps-Alternative: deine Reisen auf deinem iPhone',
    description:
      'Ein Reisetagebuch ohne Konto und ohne Follower. Deine Route, deine Fotos und deine Notizen, auf deinem iPhone.',
  },
  kicker: 'Polarsteps-Alternative',
  h1: 'Eine private Polarsteps-Alternative für Reisen, die du für dich behältst.',
  dek: 'Traceata zeichnet deine Tour auf und macht daraus ein Tagebuch: die Route, deine Fotos dort, wo du sie gemacht hast, und deine Notizen. Es gibt kein Konto, keine Follower und kein Profil, und alles bleibt auf deinem iPhone.',
  checked: 'Dezember 2026',
  strengths: [
    'Freunde und Familie verfolgen deine Reise, während sie passiert, sogar ohne Konto.',
    'Gedruckte Travel Books mit festem Einband, zu dir nach Hause geliefert.',
    'Gemeinsam reisen: Mehrere Personen tragen zu einer Reise bei.',
    'Planen: ein Reiseplaner und Ideen von anderen Reisenden.',
    'Eine Android-App und eine Website, mit deinen Reisen auf beiden.',
  ],
  rows: [
    {
      label: 'Konto',
      other: 'Ein Polarsteps-Konto; deine Reisen werden bei Polarsteps gespeichert',
      traceata: 'Keins, niemals',
    },
    {
      label: 'Wer deine Reisen sieht',
      other:
        'Nur ich, Follower oder alle, pro Reise. Neue Reisen starten mit Follower, und du bestätigst, wer dir folgt',
      traceata: 'Nur du. Geteilt wird nur, was du selbst verschickst',
    },
    {
      label: 'Öffentliches Profil',
      other:
        'Dein Name, dein Bild, deine Heimatstadt und dein Land sind für andere auffindbar; ein Pseudonym ist erlaubt',
      traceata: 'Keins',
    },
    {
      label: 'Mit dir verknüpfte Daten (Datenschutzangaben im App Store)',
      other:
        'Käufe, Finanzinfos, Standort, Kontaktinfos, Kontakte, Fotos und Videos, Suchverlauf, Kennungen, Nutzung und Diagnose',
      traceata: 'Keine: Traceata hat keine Server und sammelt nichts',
    },
    {
      label: 'Daten, die zum Tracking verwendet werden (Datenschutzangaben im App Store)',
      other: 'Käufe, Kennungen und Nutzungsdaten',
      traceata: 'Keine',
    },
    {
      label: 'Wie die Route aufgezeichnet wird',
      other: 'Auf dem iPhone meist über WLAN- und Mobilfunksignale, mit etwa 4 % Akku pro Tag',
      traceata:
        'Volles GPS für eine Wanderung, eine Fahrt oder eine Autofahrt; eine leichtere, gröbere Route bei einem mehrtägigen Abenteuer, etwa 5 % pro Tag, wenn du meist an einem Ort bleibst',
    },
    {
      label: 'Export',
      other: 'Deine Fotos und JSON-Dateien, per Link in einer E-Mail',
      traceata: 'GPX, KML oder FIT aus der App und eine vollständige Sicherung in einer Datei, die du behältst',
    },
    {
      label: 'Bücher',
      other: 'Gedruckte Travel Books, pro Buch bezahlt',
      traceata: 'PDF-Bücher in fünf Stilen, kostenlos',
    },
    {
      label: 'Preis',
      other: 'Kostenlos, mit einem optionalen Plus-Abo für 3D-Karten, zusätzliche Statistiken und mehr',
      traceata: '5 Touren kostenlos behalten oder einmal zahlen',
    },
  ],
  moveHeading: 'Was du aus Polarsteps mitnehmen kannst',
  moveSteps: [
    '<b>Sichere zuerst eine Kopie deiner Daten.</b> Öffne in Polarsteps „Settings“, dann „Account“, und tippe auf „Download my data“. Du bekommst eine E-Mail mit einem Link zu deinen Fotos, deinen Standorten und den Texten deiner Steps. Die Kopie lohnt sich, egal wie du dich entscheidest.',
    '<b>Kenne die Grenze.</b> Die Standorte liegen in einer JSON-Datei, und Traceata öffnet kein JSON. Es importiert GPX, KML und FIT, also kann eine Polarsteps-Reise nicht direkt herüberkommen.',
    '<b>Nutze eine andere Spur, wenn du eine hast.</b> Eine Uhr, ein Fahrradcomputer oder eine andere App hat dieselben Tage vielleicht aufgezeichnet. Importiere diese Datei oder das Workout aus Apple Health, und die Fotos, die du damals gemacht hast, kommen mit auf die Karte. <a href="/blog/import-gpx-fit-apple-health/">Mehr zum Import</a>.',
    '<b>Oder fang mit der nächsten Tour an.</b> Lass die alten, wo sie sind, und zeichne die nächste in Traceata auf. <a href="/blog/multi-day-adventure/">So zeichnest du eine mehrtägige Tour auf</a>.',
  ],
  faqs,
  sources: [
    {
      label: 'Polarsteps-Hilfe: eine Kopie meiner Daten exportieren',
      url: 'https://support.polarsteps.com/hc/en-us/articles/24266264821138-How-can-I-export-a-copy-of-my-data',
    },
    {
      label: 'Polarsteps-Hilfe: wer meinen Standort sehen kann',
      url: 'https://support.polarsteps.com/hc/en-us/articles/38644843536018-Who-can-see-my-location-on-Polarsteps',
    },
    {
      label: 'Polarsteps-Hilfe: welche Teile meines Profils öffentlich sind',
      url: 'https://support.polarsteps.com/hc/en-us/articles/38224904688786-Which-parts-of-my-profile-can-other-people-see-publicly',
    },
    {
      label: 'Polarsteps-Hilfe: wie der Travel Tracker funktioniert',
      url: 'https://support.polarsteps.com/hc/en-us/articles/24266585115026-How-does-the-Travel-Tracker-work-Does-it-use-GPS',
    },
    {
      label: 'Polarsteps-Hilfe: wie viel Akku die App braucht',
      url: 'https://support.polarsteps.com/hc/en-us/articles/24268094419474-How-much-battery-does-the-app-use',
    },
    {
      label: 'Polarsteps-Hilfe: ist Polarsteps kostenlos',
      url: 'https://support.polarsteps.com/hc/en-us/articles/29003435822866-Is-Polarsteps-free',
    },
    {
      label: 'Polarsteps im App Store, einschließlich App-Datenschutz',
      url: 'https://apps.apple.com/us/app/polarsteps/id947925763',
    },
  ],
  features: {
    journal: {
      alt: 'Eine Tourseite, gelesen wie ein Tagebuch: ein Kapitel mit zwei Menschen mit erhobenen Armen auf einer Salzebene und 14 weiteren Fotos',
      heading: 'Für dich geschrieben, nicht für Follower',
      paragraphs: [
        'Jede Tour ist eine Seite, die du noch Jahre später lesen kannst: die Route auf einer Karte, die Fotos dort, wo du sie gemacht hast, und deine Notizen. Deine Fotos bleiben in deiner Fotos-Mediathek; Traceata liest sie dort und lädt sie nie hoch.',
      ],
      more: '<a href="/private-trip-journal/">Was privat bei Traceata bedeutet →</a>',
    },
    book: {
      alt: 'Eine Seite eines Reise-PDFs im Stil Fotobuch: ein großes Foto bis an die Seitenränder über einem Kapitel und einer kleinen Karte',
      heading: 'Ein Buch der ganzen Reise',
      paragraphs: [
        'Fasse die Touren, die zusammengehören, zu einer Reise zusammen und lies sie als ein Buch, mit Cover, Karte und einem Teil für jede Tour. Teile sie als PDF in fünf Stilen: Fotobuch, Erzählbuch, Magazin, Atlas oder Sammelalbum. Alle fünf sind kostenlos. <a href="/blog/traceata-1-4-journeys-pdf-looks-postcards/">Sieh dir die fünf Stile an →</a>',
      ],
    },
  },
};

export default copy;
