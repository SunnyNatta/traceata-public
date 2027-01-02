import type { PrivateTripJournalCopy } from './en';
import type { Faq } from '../../../site';

const faqs: Faq[] = [
  {
    q: 'Gibt es eine Reisetagebuch-App, die ohne Konto funktioniert?',
    a: 'Ja. Traceata hat überhaupt keine Konten. Du öffnest die App und landest bei „Aufzeichnen“. Es gibt nichts zu registrieren, keine E-Mail und kein Passwort.',
  },
  {
    q: 'Wo werden meine Touren gespeichert?',
    a: 'Nur auf deinem iPhone, im privaten Speicher der App: Spuren, Notizen, Titel, gespeicherte Orte und aus Apple Health importierte Touren. Traceata hat keine Server und erhält deine Touren daher nie. Wenn du dein iPhone in iCloud oder auf einem Computer sicherst, sind die Daten der App in dieser Sicherung enthalten, wie die jeder anderen App.',
  },
  {
    q: 'Lädt Traceata meine Fotos hoch oder kopiert sie?',
    a: 'Nein. Deine Fotos bleiben in deiner Fotomediathek. Traceata liest sie direkt auf deinem iPhone, um die während einer Tour gemachten dort zu zeigen, wo sie entstanden sind.',
  },
  {
    q: 'Funktioniert es offline?',
    a: 'Die Aufzeichnung nutzt das GPS deines iPhones, und deine Touren, Notizen und Statistiken liegen auf dem Handy, es gibt also kein Konto und keinen Server, der erreichbar sein muss. Die Kartenbilder werden von Apple Maps geladen.',
  },
  {
    q: 'Kann ich eine Tour aufzeichnen, ohne dass der Akku leer wird?',
    a: 'Bei einer Wanderung, Fahrt oder Paddeltour lässt Traceata das GPS voll eingeschaltet, für eine detaillierte Route. Für eine Tour über Tage oder Wochen zeichnet ein mehrtägiges Abenteuer eine gröbere Route auf und nutzt den Standort nicht, solange du an einem Ort bleibst. Es ist darauf ausgelegt, etwa 5 % Akku pro Tag zu verbrauchen, wenn du meist an einem Ort bleibst.',
  },
  {
    q: 'Bekomme ich meine Touren wieder heraus?',
    a: 'Ja. Traceata nutzt offene Formate: Du kannst Touren als GPX, KML oder FIT exportieren und Spuren aus anderen Apps, von Geräten und aus Apple Health importieren. Exportiert wird nur, wenn du darauf tippst.',
  },
  {
    q: 'Kann ich eine Tour trotzdem teilen?',
    a: 'Wenn du willst. Mach aus einer Tour ein Video oder eine Fotoserie und schick sie, wohin du magst. Deine Tour wird nur hochgeladen, wenn du sie teilst, und es gibt keinen öffentlichen Feed und kein Profil.',
  },
  {
    q: 'Was kostet es?',
    a: 'Kostenlos zum Herunterladen, und du kannst bis zu 5 Touren für immer kostenlos behalten. Unbegrenzt viele Touren und vollständige Tourvideos und Fotoserien bekommst du mit einer einmaligen Zahlung; der App Store zeigt den Preis in deiner Währung. Kein Abo.',
  },
];

const copy: PrivateTripJournalCopy = {
  title: 'Privates Reisetagebuch und GPS-Logger fürs iPhone | Traceata',
  description:
    'Ein Reisetagebuch, das nur du lesen kannst: Route, Fotos und Notizen auf deinem iPhone. Kein Konto, keine Cloud, kein Feed. Jede Tour auch als Video.',
  faqs,
  video: {
    name: 'Ein Tourvideo aus Traceata',
    description:
      'Eine Tour aus einem privaten Reisetagebuch, als Video abgespielt: Die Route zeichnet sich selbst, und Fotos tauchen dort auf, wo sie entstanden sind.',
  },
  og: {
    title: 'Ein privates Reisetagebuch: deine Touren, nur auf deinem iPhone',
    description:
      'Route, Fotos und Notizen auf einer Seite, ohne Konto, ohne Cloud und ohne Feed. Mach aus jeder Tour ein Video oder eine Fotoserie.',
  },
  kicker: 'Privates Reisetagebuch',
  heading: 'Ein Reisetagebuch, das nur du lesen kannst.',
  dek: 'Traceata zeichnet auf, wo du warst, und bewahrt jede Tour als Tagebuchseite auf: die Route, deine Fotos und Notizen dort, wo sie entstanden sind, und die Zahlen. Alles liegt auf deinem iPhone. Es gibt kein Konto, keine Cloud und keinen Feed, denn Traceata hat überhaupt keine Server.',
  fine: 'Bis zu 5 Touren kostenlos behalten.',
  private: {
    heading: 'Was „privat“ hier heißt',
    intro: 'Viele Apps sagen privat und meinen „privates Profil“. Traceata meint: Am anderen Ende sitzt niemand.',
    points: [
      {
        title: 'Kein Konto.',
        body: 'Keine E-Mail, kein Passwort, kein Registrierungsbildschirm. Öffne die App, und du bist bei „Aufzeichnen“.',
      },
      {
        title: 'Keine Server.',
        body: 'Deine Routen, Notizen, Orte und importierten Workouts sind nur auf deinem iPhone gespeichert. Wir können sie weder sehen noch verkaufen noch verlieren, weil wir sie nie haben.',
      },
      {
        title: 'Keine Kopien deiner Fotos.',
        body: 'Sie bleiben in deiner Fotomediathek und werden direkt dort gelesen, um sie bei der Tour zu zeigen.',
      },
      {
        title: 'Kein Feed.',
        body: 'Keine Follower, keine Likes, kein öffentliches Profil. Teile eine Tour nur, wenn du es willst.',
      },
      {
        title: 'Keine Analysedienste und keine Werbung in der App.',
        body: '<a href="/privacy/">Die Datenschutzerklärung</a> ist mit Absicht kurz.',
      },
    ],
  },
  journal: {
    heading: 'Jede Tour wird zu einer Seite, die du wieder lesen wirst',
    body: 'Wenn du fertig bist, wird die Tour zu einer Tagebuchseite: die Route auf der Karte, nach Tempo eingefärbt, mit Strecke, Zeit und Höhe. Deine Fotos und Notizen sitzen dort, wo sie entstanden sind, und der Tag entfaltet sich Stopp für Stopp wie ein Tagebuch. Kein Markieren: Traceata findet die Fotos anhand von Zeit und Ort der Aufnahme.',
    more: 'Eine echte Tourseite ansehen →',
    alt: 'Eine Tourseite, gelesen wie ein Tagebuch: ein Kapitel um 1:30 PM mit zwei Menschen mit erhobenen Armen auf einem Salzsee und 14 weiteren Fotos, danach das nächste Kapitel',
  },
  log: {
    heading: 'Auch ein privater GPS-Tourlogger',
    body: 'Wandern, Rad oder Motorrad fahren, paddeln, Auto fahren, segeln oder am Zugfenster sitzen: Tippe auf „Aufzeichnen“ und steck das Handy weg. Traceata zeichnet im Hintergrund weiter auf, auch hinter deiner Navi-App. Länger unterwegs? Ein <a href="/blog/multi-day-adventure/">mehrtägiges Abenteuer</a> hält Tage oder Wochen als eine Tour fest, mit etwa 5 % Akku pro Tag, solange du an einem Ort bleibst. Alte Spuren kommen aus <a href="/blog/import-gpx-fit-apple-health/">GPX, KML, FIT und Apple Health</a> herein und gehen in denselben offenen Formaten wieder hinaus.',
    alt: 'Aufzeichnung bei Nacht: eine 3D-Karte mit Abbiegebanner, der Ankunftszeit und den Tasten „Pause“ und „Notiz hinzufügen“',
  },
  share: {
    heading: 'Privat heißt nicht, dass du nicht teilen kannst',
    body: 'Mach aus jeder Tour ein <a href="/trip-video/">Tourvideo</a>, in dem sich die Route selbst zeichnet und deine Fotos dort auftauchen, wo du sie gemacht hast, oder eine Fotoserie für den Gruppenchat. Beides entsteht auf deinem iPhone. Du entscheidest, was es verlässt und wohin.',
    alts: [
      'Ein Tourvideo erstellen: Karte oder Satellit und vier für dich ausgewählte Fotos von der Tour',
      'Eine Fotoserie: ein Collage-Titelbild mit Routenkarte und Fotos, dazu die Tasten „Teilen“ und „In Fotos sichern“',
    ],
  },
  faqHeading: 'Fragen',
  more: {
    heading: 'Mehr von Traceata',
    links: [
      { href: '/trip-video/', title: 'Tourvideos', text: 'Deine Route und Fotos als kurzer Film.' },
      {
        href: '/blog/multi-day-adventure/',
        title: 'Mehrtägige Abenteuer',
        text: 'Eine Tour für eine Woche unterwegs, mit wenig Akku.',
      },
      {
        href: '/blog/import-gpx-fit-apple-health/',
        title: 'Alte Touren mitbringen',
        text: 'GPX, KML, FIT und Apple Health.',
      },
    ],
  },
  cta: 'Kostenlos im App Store. Bis zu 5 Touren für immer kostenlos behalten.',
};

export default copy;
