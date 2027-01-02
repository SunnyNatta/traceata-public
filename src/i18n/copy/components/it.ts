import type { ComponentsCopy } from './en';

const copy: ComponentsCopy = {
  faq: { heading: 'Domande' },
  appStoreBadge: { alt: 'Scarica su App Store' },
  privacyBadges: {
    label: 'Privato di serie',
    items: [
      { bold: 'Nessun', rest: 'account, mai' },
      { bold: 'Niente', rest: 'cloud, niente feed' },
      { bold: '100%', rest: 'sul tuo iPhone' },
      { bold: 'Nessun', rest: 'abbonamento' },
    ],
  },
  relatedTools: { heading: 'Altri strumenti gratuiti', seeAll: 'Vedi tutti gli strumenti gratuiti' },
  toolPage: {
    privateHeading: 'Privato per come è fatto',
    privacyPolicy: 'Leggi l’<a href="/privacy/">informativa sulla privacy</a>.',
    getApp: 'Scarica Traceata su App Store',
  },
  tripVideoHook: {
    videoLabel:
      'Un video di viaggio di Traceata: il percorso si disegna da solo sulla mappa mentre le foto compaiono dove sono state scattate',
    stillLabel:
      'Una pagina di viaggio di Traceata: il percorso attraverso un deserto di sale con le foto fissate dove sono state scattate',
    videoCaption: 'Il percorso si disegna da solo e le tue foto compaiono dove le hai scattate.',
    stillCaption:
      'Il tuo percorso, con ogni foto fissata dove l’hai scattata. Nel video compaiono mentre il percorso si disegna da solo.',
  },
  routeMap: {
    label: 'Percorso e foto',
    hint: 'Tocca un segnaposto per vedere la foto scattata lì. La partenza è il punto bianco, l’arrivo quello arancione.',
  },
  landing: {
    freeTrips: 'Conserva fino a 5 viaggi gratis.',
    ctaNote: 'Gratis su App Store. Conserva fino a 5 viaggi gratis, per sempre.',
    more: 'Altro da Traceata',
    videoName: 'Un video di viaggio di Traceata',
    videoDescription:
      'Un viaggio riprodotto come video: il percorso si disegna da solo e le foto compaiono dove sono state scattate.',
  },
  activityPage: {
    activitiesHeading: 'Scegli la tua attività',
    activitiesMore:
      'Traceata ha 68 attività: a piedi, su ruote, sull’acqua, sulla neve e in volo. Non trovi la tua? Creala tu, con un nome, un’icona e un colore, e scegline il tipo perché registri nel modo giusto. Creane quante vuoi.',
  },
  alternativePage: {
    moveHeading: 'Porta con te la tua cronologia di {other}',
    compareHeading: '{other} e Traceata a confronto',
    compareNote:
      'Verificato sulle pagine di {other} a {checked}. Le app cambiano, quindi controlla i dettagli che contano per te.',
    strongerHeading: 'Dove {other} offre di più',
    strongerIntro:
      'Traceata è un diario privato, non una community né una suite di navigazione completa. Resta con {other} se ti affidi a:',
    related: [
      { href: '/trip-video/', title: 'Video dei viaggi', text: 'Il tuo percorso e le tue foto in un breve filmato.' },
      {
        href: '/private-trip-journal/',
        title: 'Un diario di viaggio privato',
        text: 'Ogni viaggio conservato come una pagina, solo sul tuo telefono.',
      },
      {
        href: '/blog/import-gpx-fit-apple-health/',
        title: 'Porta i vecchi viaggi',
        text: 'GPX, KML, FIT e Apple Health.',
      },
    ],
    sourcesHeading: 'Fonti',
    sourcesNote:
      'Quello che questa pagina dice di {other} viene da queste pagine, lette a {checked}. {other} è un marchio del suo proprietario; Traceata non è affiliata.',
  },
};

export default copy;
