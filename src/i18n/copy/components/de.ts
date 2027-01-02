import type { ComponentsCopy } from './en';

const copy: ComponentsCopy = {
  faq: { heading: 'Fragen' },
  appStoreBadge: { alt: 'Laden im App Store' },
  privacyBadges: {
    label: 'Von Haus aus privat',
    items: [
      { bold: 'Kein', rest: 'Konto, niemals' },
      { bold: 'Keine', rest: 'Cloud, kein Feed' },
      { bold: '100 %', rest: 'auf deinem iPhone' },
      { bold: 'Kein', rest: 'Abo' },
    ],
  },
  relatedTools: { heading: 'Weitere Gratis-Tools', seeAll: 'Alle Gratis-Tools ansehen' },
  toolPage: {
    privateHeading: 'Privat von Grund auf',
    privacyPolicy: 'Mehr in der <a href="/privacy/">Datenschutzerklärung</a>.',
    getApp: 'Traceata im App Store laden',
  },
  tripVideoHook: {
    videoLabel:
      'Ein Tourvideo aus Traceata: Die Route zeichnet sich über die Karte, während Fotos dort auftauchen, wo sie entstanden sind',
    stillLabel:
      'Eine Tourseite in Traceata: die Route über einen Salzsee, mit Fotos dort angeheftet, wo sie entstanden sind',
    videoCaption: 'Die Route zeichnet sich selbst, und deine Fotos tauchen dort auf, wo du sie gemacht hast.',
    stillCaption:
      'Deine Route, jedes Foto dort angeheftet, wo du es gemacht hast. Im Video tauchen sie auf, während sich die Route zeichnet.',
  },
  routeMap: {
    label: 'Route und Fotos',
    hint: 'Tippe auf eine Stecknadel, um das Foto von dort zu sehen. Der Start ist der weiße Punkt, das Ende der orangefarbene.',
  },
  landing: {
    freeTrips: 'Bis zu 5 Touren kostenlos behalten.',
    ctaNote: 'Kostenlos im App Store. Bis zu 5 Touren für immer kostenlos behalten.',
    more: 'Mehr von Traceata',
    videoName: 'Ein Tourvideo aus Traceata',
    videoDescription:
      'Eine Tour als Video abgespielt: Die Route zeichnet sich selbst, und Fotos tauchen dort auf, wo sie entstanden sind.',
  },
  activityPage: {
    activitiesHeading: 'Wähle deine Aktivität',
    activitiesMore:
      'Traceata kennt 68 Aktivitäten: zu Fuß, auf Rädern, auf dem Wasser, im Schnee und in der Luft. Deine ist nicht dabei? Erstelle deine eigene, mit Namen, Symbol und Farbe, und wähle ihren Typ, damit sie richtig aufzeichnet. Lege so viele an, wie du willst.',
  },
  alternativePage: {
    moveHeading: 'Nimm deine bisherigen Touren aus {other} mit',
    compareHeading: '{other} und Traceata im Vergleich',
    compareNote:
      'Abgeglichen mit den eigenen Seiten von {other}, Stand {checked}. Apps ändern sich, prüf also die Details, die dir wichtig sind.',
    strongerHeading: 'Wo {other} mehr kann',
    strongerIntro:
      'Traceata ist ein privates Tagebuch, keine Community und keine komplette Navigationslösung. Bleib bei {other}, wenn du auf Folgendes angewiesen bist:',
    related: [
      { href: '/trip-video/', title: 'Tourvideos', text: 'Deine Route und Fotos als kurzer Film.' },
      {
        href: '/private-trip-journal/',
        title: 'Ein privates Reisetagebuch',
        text: 'Jede Tour als eigene Seite, nur auf deinem Handy.',
      },
      {
        href: '/blog/import-gpx-fit-apple-health/',
        title: 'Alte Touren mitbringen',
        text: 'GPX, KML, FIT und Apple Health.',
      },
    ],
    sourcesHeading: 'Quellen',
    sourcesNote:
      'Was diese Seite über {other} sagt, stammt von diesen Seiten, gelesen im {checked}. {other} ist eine Marke des jeweiligen Inhabers; Traceata ist damit nicht verbunden.',
  },
};

export default copy;
