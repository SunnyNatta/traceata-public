// Words of the "AllTrails alternative" page in Latin American Spanish. Names of apps and services stay as they are.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { AllTrailsAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: '¿Hay una alternativa a AllTrails sin cuenta?',
    a: 'Traceata graba tus caminatas sin ninguna cuenta. No tiene servidores ni feed de comunidad: tus caminatas, fotos y notas se quedan en tu iPhone. No tiene una base de datos de senderos, así que tú traes el sendero o planeas la ruta.',
  },
  {
    q: '¿Puedo exportar gratis mis propias caminatas de AllTrails?',
    a: 'Sí, desde el sitio web de AllTrails. El centro de ayuda de AllTrails dice que los miembros pueden exportar ahí sus propias actividades en varios formatos de archivo. Exportar desde la app móvil, y exportar senderos verificados o rutas personalizadas, requiere AllTrails Plus o Peak.',
  },
  {
    q: '¿Cómo paso mis caminatas de AllTrails a Traceata?',
    a: 'En el sitio web de AllTrails, abre tu perfil, ve a Actividades, abre una caminata y elige Descargar ruta en su menú. Elige GPX Track y luego importa el archivo en Traceata desde la pestaña Viajes.',
  },
  {
    q: '¿Traceata puede encontrar senderos cerca de mí?',
    a: 'No. Traceata no tiene base de datos de senderos, reseñas ni estado de los senderos. Usa AllTrails, el sitio web de un parque o una guía para elegir el sendero, y Traceata para grabar el día y recordarlo.',
  },
  {
    q: '¿Puedo seguir un sendero en Traceata?',
    a: 'Sí, si lo tienes como archivo GPX, KML o FIT; o puedes marcar los puntos por los que quieres pasar y Traceata arma una ruta a pie con Apple Maps. Síguela mientras grabas; una vez creada la ruta, seguirla funciona sin conexión.',
  },
  {
    q: '¿Traceata cuesta dinero?',
    a: 'Traceata se descarga gratis y puedes conservar hasta 5 viajes gratis, para siempre. Un solo pago desbloquea viajes ilimitados y videos completos. No hay suscripción.',
  },
  {
    q: '¿Traceata está en Android?',
    a: 'No. Traceata es solo para iPhone.',
  },
];

const copy: AllTrailsAlternativeCopy = {
  title: 'Alternativa a AllTrails: bitácora privada de caminatas | Traceata',
  description:
    '¿Quieres una alternativa a AllTrails para tus caminatas? Traceata las graba en tu iPhone, con fotos en la ruta y exportación GPX gratis. Sin cuenta.',
  og: {
    title: 'Una alternativa privada a AllTrails para las caminatas que conservas',
    description:
      'Graba tus caminatas sin cuenta. Fotos en la ruta, importación y exportación GPX gratis, todo en tu iPhone.',
  },
  kicker: 'Alternativa a AllTrails',
  h1: 'Una alternativa privada a AllTrails para las caminatas que quieres recordar.',
  dek: 'AllTrails te ayuda a encontrar un sendero. Traceata guarda el día que viviste en él: la ruta, tus fotos donde las tomaste, tus notas y la subida. No hay cuenta ni suscripción, y todo se queda en tu iPhone.',
  checked: 'diciembre de 2026',
  strengths: [
    'Encontrar un sendero: más de 500,000, con reseñas, fotos y condiciones de otros senderistas.',
    'Mapas de senderos y zonas sin conexión, alertas de desvío y ubicación en vivo compartida con amigos y familia (Plus o Peak).',
    'Un creador de rutas avanzado (Peak) y mapas de calor de la comunidad (Plus o Peak).',
    'Envío de rutas a relojes Garmin y COROS (Plus o Peak).',
    'Una app para Android y compatibilidad con Wear OS.',
  ],
  rows: [
    {
      label: 'Hecho para',
      other: 'Encontrar senderos y orientarte en ellos',
      traceata: 'Grabar tus propias caminatas y volver a leerlas',
    },
    {
      label: 'Cuenta',
      other: 'Una cuenta de AllTrails para guardar y exportar tus actividades',
      traceata: 'Ninguna, nunca',
    },
    {
      label: 'Quién ve tus caminatas',
      other: 'Eliges un ajuste de privacidad para cada actividad, como seguidores o Solo yo',
      traceata: 'Solo tú. No se comparte nada a menos que tú lo envíes',
    },
    {
      label: 'Datos vinculados a ti (detalles de privacidad del App Store)',
      other: 'Ubicación, información de contacto, contactos, identificadores, datos de uso y diagnóstico',
      traceata: 'Ninguno: Traceata no tiene servidores y no recopila nada',
    },
    {
      label: 'Exportar tus propias caminatas',
      other: 'Gratis en el sitio web; en la app móvil con Plus o Peak',
      traceata: 'Gratis en la app: GPX, KML o FIT',
    },
    {
      label: 'Exportar un sendero o una ruta planeada',
      other: 'Plus o Peak, hasta 10 archivos en 24 horas y 50 en 7 días',
      traceata: 'Sin base de datos de senderos. Importa un archivo de sendero que ya tengas y síguelo',
    },
    {
      label: 'Precio',
      other: 'Gratis con anuncios ocasionales, o una suscripción anual Plus o Peak',
      traceata: 'Conserva 5 viajes gratis, o paga una sola vez',
    },
  ],
  moveSteps: [
    '<b>Descarga tus caminatas desde el sitio web de AllTrails.</b> En una computadora, inicia sesión, abre tu perfil y ve a Actividades. Abre una caminata, elige Descargar ruta en el menú de tres puntos y elige GPX Track. Es gratis para tus propias actividades. Para ver un archivo antes, ábrelo en el <a href="/gpx-viewer/">visor de GPX</a> gratuito.',
    '<b>Importa en Traceata.</b> Toca Importar en la pestaña Viajes y elige los archivos, o ábrelos desde Archivos, Mail o AirDrop. Si un archivo tiene horas, las fotos que tomaste durante la caminata se suman a ella en el mapa. Sin el desbloqueo, Traceata conserva 5 viajes, así que empieza por tus favoritas. <a href="/blog/import-gpx-fit-apple-health/">Más sobre importar</a>.',
    '<b>¿La grabaste con un Apple Watch?</b> Si la caminata es un entrenamiento en Apple Health, tráela desde ahí sin ningún archivo.',
  ],
  faqs,
  sources: [
    {
      label: 'Ayuda de AllTrails: descargar y exportar archivos',
      url: 'https://support.alltrails.com/hc/en-us/articles/37230403315476-Downloading-and-exporting-files-from-AllTrails',
    },
    {
      label: 'Ayuda de AllTrails: los beneficios de la membresía premium',
      url: 'https://support.alltrails.com/hc/en-us/articles/43589223010708-The-benefits-of-AllTrails-premium-membership',
    },
    {
      label: 'Ayuda de AllTrails: quién puede ver mis fotos subidas',
      url: 'https://support.alltrails.com/hc/en-us/articles/4409891648148-Who-can-see-my-uploaded-photos',
    },
    {
      label: 'AllTrails en el App Store, incluida la privacidad de la app',
      url: 'https://apps.apple.com/us/app/alltrails-hike-bike-run/id405075943',
    },
  ],
  features: {
    after: {
      alt: 'La caminata de Machu Picchu leída como un diario: un capítulo a las 12:54 PM con las terrazas incas que bajan hacia el valle y una foto tomada en las ruinas',
      heading: 'Para después del sendero',
      paragraphs: [
        'Una caminata terminada se convierte en una página que puedes volver a leer: la ruta en un mapa, las fotos que tomaste en el camino colocadas donde las tomaste, tus notas y el día parada por parada. No hay nada que reseñar ni nadie a quien seguir.',
        '¿Planeas una? <a href="/hiking-time-calculator/">Calcula tu tiempo de caminata</a> en tu navegador, gratis y sin cuenta.',
      ],
      more: '<a href="/hiking-journal/">Cómo funciona Traceata para el senderismo →</a>',
    },
    both: {
      alt: 'El perfil de altitud de la caminata, de 2,384 m a unos 2,000 m a lo largo de 6 km, sobre una foto de una llama frente a las ruinas',
      heading: 'Puedes usar los dos',
      paragraphs: [
        'Elige el sendero en AllTrails, luego toca Grabar en Traceata y guarda el celular. Sigue grabando en segundo plano, incluso con otra app en pantalla. Después, la subida, la distancia y tus fotos están en tu celular, y puedes exportar el track cuando quieras.',
      ],
    },
  },
};

export default copy;
