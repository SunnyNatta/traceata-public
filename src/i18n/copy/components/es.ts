import type { ComponentsCopy } from './en';

const copy: ComponentsCopy = {
  faq: { heading: 'Preguntas' },
  appStoreBadge: { alt: 'Descárgalo en el App Store' },
  privacyBadges: {
    label: 'Privado por defecto',
    items: [
      { bold: 'Sin', rest: 'cuenta, nunca' },
      { bold: 'Sin', rest: 'nube ni feed' },
      { bold: '100%', rest: 'en tu iPhone' },
      { bold: 'Sin', rest: 'suscripción' },
    ],
  },
  relatedTools: { heading: 'Más herramientas gratis', seeAll: 'Ver todas las herramientas gratis' },
  toolPage: {
    privateHeading: 'Privada por diseño',
    privacyPolicy: 'Consulta la <a href="/privacy/">política de privacidad</a>.',
    getApp: 'Descarga Traceata en el App Store',
  },
  tripVideoHook: {
    videoLabel:
      'Un vídeo de viaje de Traceata: la ruta se dibuja sola en el mapa mientras aparecen las fotos donde se hicieron',
    stillLabel: 'Una página de viaje de Traceata: la ruta por un salar con las fotos fijadas donde se hicieron',
    videoCaption: 'La ruta se dibuja sola y tus fotos aparecen donde las hiciste.',
    stillCaption:
      'Tu ruta, con cada foto fijada donde la hiciste. En el vídeo, aparecen mientras la ruta se dibuja sola.',
  },
  routeMap: {
    label: 'Ruta y fotos',
    hint: 'Toca un marcador para ver la foto que se hizo allí. El inicio es el punto blanco y el final, el naranja.',
  },
  landing: {
    freeTrips: 'Guarda hasta 5 viajes gratis.',
    ctaNote: 'Gratis en el App Store. Guarda hasta 5 viajes gratis, para siempre.',
    more: 'Más de Traceata',
    videoName: 'Un vídeo de viaje de Traceata',
    videoDescription: 'Un viaje reproducido como vídeo: la ruta se dibuja sola y las fotos aparecen donde se hicieron.',
  },
  activityPage: {
    activitiesHeading: 'Elige tu actividad',
    activitiesMore:
      'Traceata tiene 68 actividades: a pie, sobre ruedas, en el agua, en la nieve y en el aire. ¿No ves la tuya? Crea la tuya propia, con un nombre, un icono y un color, y elige su tipo para que grabe como debe. Crea todas las que quieras.',
  },
  alternativePage: {
    moveHeading: 'Tráete tu historial de {other}',
    compareHeading: '{other} y Traceata, cara a cara',
    compareNote:
      'Comparado con las propias páginas de {other} en {checked}. Las apps cambian, así que comprueba los detalles que te importen.',
    strongerHeading: 'En qué {other} ofrece más',
    strongerIntro:
      'Traceata es un diario privado, no una comunidad ni un navegador completo. Quédate con {other} si dependes de:',
    related: [
      { href: '/trip-video/', title: 'Vídeos de viaje', text: 'Tu ruta y tus fotos en una película corta.' },
      {
        href: '/private-trip-journal/',
        title: 'Un diario de viaje privado',
        text: 'Cada viaje guardado como una página, solo en tu teléfono.',
      },
      {
        href: '/blog/import-gpx-fit-apple-health/',
        title: 'Tráete viajes antiguos',
        text: 'GPX, KML, FIT y Apple Health.',
      },
    ],
    sourcesHeading: 'Fuentes',
    sourcesNote:
      'Lo que esta página dice de {other} procede de estas páginas, consultadas en {checked}. {other} es una marca de su propietario; Traceata no tiene relación con ella.',
  },
};

export default copy;
