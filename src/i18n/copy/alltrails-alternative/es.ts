// Words of the "AllTrails alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { AllTrailsAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: '¿Hay una alternativa a AllTrails sin cuenta?',
    a: 'Traceata graba tus excursiones sin ninguna cuenta. No tiene servidores ni feed de comunidad: tus excursiones, fotos y notas se quedan en tu iPhone. No tiene una base de datos de senderos, así que el sendero lo traes tú o planificas tú la ruta.',
  },
  {
    q: '¿Puedo exportar gratis mis propias excursiones de AllTrails?',
    a: 'Sí, desde la web de AllTrails. El centro de ayuda de AllTrails dice que los miembros pueden exportar allí sus propias actividades en varios formatos de archivo. Exportar desde la app móvil, y exportar senderos verificados o rutas personalizadas, requiere AllTrails Plus o Peak.',
  },
  {
    q: '¿Cómo paso mis excursiones de AllTrails a Traceata?',
    a: 'En la web de AllTrails, abre tu perfil, ve a Actividades, abre una excursión y elige Descargar ruta en su menú. Elige GPX Track y luego importa el archivo en Traceata desde la pestaña Viajes.',
  },
  {
    q: '¿Puede Traceata encontrar senderos cerca de mí?',
    a: 'No. Traceata no tiene base de datos de senderos, reseñas ni estado de los senderos. Usa AllTrails, la web de un parque o una guía para elegir el sendero, y Traceata para grabar el día y recordarlo.',
  },
  {
    q: '¿Puedo seguir un sendero en Traceata?',
    a: 'Sí, si lo tienes como archivo GPX, KML o FIT; también puedes marcar los puntos por los que quieres pasar y Traceata crea una ruta a pie con Apple Maps. Síguela mientras grabas; una vez creada la ruta, seguirla funciona sin conexión.',
  },
  {
    q: '¿Traceata cuesta dinero?',
    a: 'Traceata se descarga gratis y puedes guardar hasta 5 viajes gratis, para siempre. Un único pago desbloquea viajes ilimitados y vídeos completos. No hay suscripción.',
  },
  {
    q: '¿Está Traceata en Android?',
    a: 'No. Traceata es solo para iPhone.',
  },
];

const copy: AllTrailsAlternativeCopy = {
  title: 'Alternativa a AllTrails: diario privado de excursiones | Traceata',
  description:
    '¿Quieres una alternativa a AllTrails para tus propias excursiones? Traceata las graba en tu iPhone, con fotos en la ruta y exportación GPX gratis. Sin cuenta.',
  og: {
    title: 'Una alternativa privada a AllTrails para las excursiones que guardas',
    description:
      'Graba tus excursiones sin cuenta. Fotos sobre la ruta, importación y exportación GPX gratis, todo en tu iPhone.',
  },
  kicker: 'Alternativa a AllTrails',
  h1: 'Una alternativa privada a AllTrails para las excursiones que quieres recordar.',
  dek: 'AllTrails te ayuda a encontrar un sendero. Traceata guarda el día que pasaste en él: la ruta, tus fotos donde las hiciste, tus notas y la subida. No hay cuenta ni suscripción, y todo se queda en tu iPhone.',
  checked: 'diciembre de 2026',
  strengths: [
    'Encontrar un sendero: más de 500 000, con reseñas, fotos y estado actual aportados por otros senderistas.',
    'Mapas de senderos y zonas sin conexión, avisos de desvío y ubicación en directo con amigos y familia (Plus o Peak).',
    'Un creador de rutas avanzado (Peak) y mapas de calor de la comunidad (Plus o Peak).',
    'Envío de rutas a relojes Garmin y COROS (Plus o Peak).',
    'Una app para Android y compatibilidad con Wear OS.',
  ],
  rows: [
    {
      label: 'Pensada para',
      other: 'Encontrar senderos y orientarte por ellos',
      traceata: 'Grabar tus propias excursiones y releerlas',
    },
    {
      label: 'Cuenta',
      other: 'Una cuenta de AllTrails para guardar y exportar tus actividades',
      traceata: 'Ninguna, nunca',
    },
    {
      label: 'Quién ve tus excursiones',
      other: 'Eliges un ajuste de privacidad para cada actividad, como seguidores o Solo yo',
      traceata: 'Solo tú. No se comparte nada a menos que lo envíes',
    },
    {
      label: 'Datos vinculados a ti (detalles de privacidad del App Store)',
      other: 'Ubicación, información de contacto, contactos, identificadores, datos de uso y diagnóstico',
      traceata: 'Ninguno: Traceata no tiene servidores y no recoge nada',
    },
    {
      label: 'Exportar tus propias excursiones',
      other: 'Gratis en la web; en la app móvil con Plus o Peak',
      traceata: 'Gratis en la app: GPX, KML o FIT',
    },
    {
      label: 'Exportar un sendero o una ruta planificada',
      other: 'Plus o Peak, hasta 10 archivos en 24 horas y 50 en 7 días',
      traceata: 'Sin base de datos de senderos. Importa un archivo de sendero que ya tengas y síguelo',
    },
    {
      label: 'Precio',
      other: 'Gratis con algún anuncio, o una suscripción anual Plus o Peak',
      traceata: 'Guarda 5 viajes gratis o paga una sola vez',
    },
  ],
  moveSteps: [
    '<b>Descarga tus excursiones desde la web de AllTrails.</b> En un ordenador, inicia sesión, abre tu perfil y ve a Actividades. Abre una excursión, elige Descargar ruta en el menú de tres puntos y elige GPX Track. Es gratis para tus propias actividades. Para echar un vistazo a un archivo antes, ábrelo en el <a href="/gpx-viewer/">visor de GPX</a> gratuito.',
    '<b>Importa en Traceata.</b> Toca Importar en la pestaña Viajes y elige los archivos, o ábrelos desde Archivos, Mail o AirDrop. Si un archivo tiene horas, las fotos que hiciste durante la excursión se unen a ella en el mapa. Sin el desbloqueo, Traceata guarda 5 viajes, así que empieza por tus favoritas. <a href="/blog/import-gpx-fit-apple-health/">Más sobre la importación</a>.',
    '<b>¿La grabaste con un Apple Watch?</b> Si la excursión es un entrenamiento en Apple Health, tráela desde allí sin ningún archivo.',
  ],
  faqs,
  sources: [
    {
      label: 'Ayuda de AllTrails: descargar y exportar archivos',
      url: 'https://support.alltrails.com/hc/en-us/articles/37230403315476-Downloading-and-exporting-files-from-AllTrails',
    },
    {
      label: 'Ayuda de AllTrails: las ventajas de la suscripción premium',
      url: 'https://support.alltrails.com/hc/en-us/articles/43589223010708-The-benefits-of-AllTrails-premium-membership',
    },
    {
      label: 'Ayuda de AllTrails: quién puede ver mis fotos subidas',
      url: 'https://support.alltrails.com/hc/en-us/articles/4409891648148-Who-can-see-my-uploaded-photos',
    },
    {
      label: 'AllTrails en el App Store, con la privacidad de la app',
      url: 'https://apps.apple.com/us/app/alltrails-hike-bike-run/id405075943',
    },
  ],
  features: {
    after: {
      alt: 'La excursión a Machu Picchu leída como un diario: un capítulo a las 12:54 PM con las terrazas incas cayendo hacia el valle y una foto hecha en las ruinas',
      heading: 'Para después del sendero',
      paragraphs: [
        'Una excursión terminada se convierte en una página que puedes releer: la ruta en un mapa, las fotos que hiciste por el camino colocadas donde las hiciste, tus notas y el día parada a parada. No hay nada que reseñar ni nadie a quien seguir.',
        '¿Planeas una? <a href="/hiking-time-calculator/">Calcula tu tiempo de senderismo</a> en tu navegador, gratis y sin cuenta.',
      ],
      more: '<a href="/hiking-journal/">Cómo funciona Traceata para el senderismo →</a>',
    },
    both: {
      alt: 'El perfil de altitud de la excursión, de 2384 m a unos 2000 m en 6 km, sobre una foto de una llama delante de las ruinas',
      heading: 'Puedes usar las dos',
      paragraphs: [
        'Elige el sendero en AllTrails, luego pulsa Grabar en Traceata y guarda el móvil. Sigue grabando en segundo plano, incluso con otra app en pantalla. Después, la subida, la distancia y tus fotos están en tu móvil, y puedes exportar el track cuando quieras.',
      ],
    },
  },
};

export default copy;
