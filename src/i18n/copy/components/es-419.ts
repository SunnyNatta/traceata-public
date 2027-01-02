import type { ComponentsCopy } from './en';

const copy: ComponentsCopy = {
  faq: { heading: 'Preguntas' },
  appStoreBadge: { alt: 'Descargar en el App Store' },
  privacyBadges: {
    label: 'Privado de forma predeterminada',
    items: [
      { bold: 'Sin', rest: 'cuenta, nunca' },
      { bold: 'Sin', rest: 'nube ni feed' },
      { bold: '100%', rest: 'en tu iPhone' },
      { bold: 'Sin', rest: 'suscripción' },
    ],
  },
  relatedTools: { heading: 'Más herramientas gratis', seeAll: 'Ver todas las herramientas gratis' },
  toolPage: {
    privateHeading: 'Privado por diseño',
    privacyPolicy: 'Consulta la <a href="/privacy/">política de privacidad</a>.',
    getApp: 'Descarga Traceata en el App Store',
  },
  tripVideoHook: {
    videoLabel:
      'Un video de viaje de Traceata: la ruta se dibuja sola en el mapa mientras aparecen las fotos donde se tomaron',
    stillLabel: 'Una página de viaje de Traceata: la ruta por un salar con las fotos fijadas donde se tomaron',
    videoCaption: 'La ruta se dibuja sola y tus fotos aparecen donde las tomaste.',
    stillCaption:
      'Tu ruta, con cada foto fijada donde la tomaste. En el video, aparecen mientras la ruta se dibuja sola.',
  },
  routeMap: {
    label: 'Ruta y fotos',
    hint: 'Toca un pin para ver la foto tomada ahí. El inicio es el punto blanco; el final, el naranja.',
  },
  landing: {
    freeTrips: 'Conserva hasta 5 viajes gratis.',
    ctaNote: 'Gratis en el App Store. Conserva hasta 5 viajes gratis, para siempre.',
    more: 'Más de Traceata',
    videoName: 'Un video de viaje de Traceata',
    videoDescription: 'Un viaje reproducido como video: la ruta se dibuja sola y las fotos aparecen donde se tomaron.',
  },
  activityPage: {
    activitiesHeading: 'Elige tu actividad',
    activitiesMore:
      'Traceata tiene 68 actividades: a pie, sobre ruedas, en el agua, en la nieve y en el aire. ¿No ves la tuya? Crea la tuya propia, con nombre, ícono y color, y elige su tipo para que grabe de la forma correcta. Crea todas las que quieras.',
  },
  alternativePage: {
    moveHeading: 'Trae contigo tu historial de {other}',
    compareHeading: '{other} y Traceata, lado a lado',
    compareNote:
      'Comparado con las páginas de {other} en {checked}. Las apps cambian, así que revisa los detalles que te importan.',
    strongerHeading: 'En qué {other} ofrece más',
    strongerIntro:
      'Traceata es un diario privado, no una comunidad ni una suite completa de navegación. Quédate con {other} si dependes de:',
    related: [
      { href: '/trip-video/', title: 'Videos de viaje', text: 'Tu ruta y tus fotos en una película corta.' },
      {
        href: '/private-trip-journal/',
        title: 'Un diario de viaje privado',
        text: 'Cada viaje guardado como una página, solo en tu celular.',
      },
      {
        href: '/blog/import-gpx-fit-apple-health/',
        title: 'Trae viajes anteriores',
        text: 'GPX, KML, FIT y Apple Health.',
      },
    ],
    sourcesHeading: 'Fuentes',
    sourcesNote:
      'Lo que esta página dice sobre {other} viene de estas páginas, consultadas en {checked}. {other} es una marca de su propietario; Traceata no está afiliada a ella.',
  },
};

export default copy;
