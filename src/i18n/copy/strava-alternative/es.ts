// Words of the "Strava alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { StravaAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: '¿Hay una alternativa a Strava sin cuenta?',
    a: 'Traceata graba excursiones, salidas en bici o en moto, carreras y viajes sin ninguna cuenta. No tiene servidores ni feed: tus viajes se quedan en tu iPhone y nadie los ve a menos que se los envíes.',
  },
  {
    q: '¿Hay una alternativa a Strava sin funciones sociales?',
    a: 'Sí. Traceata no tiene seguidores, kudos, clubes ni clasificaciones. Es un diario privado: cada viaje es una página con tu ruta, tus fotos donde las hiciste y tus notas.',
  },
  {
    q: '¿Sustituye Traceata al entrenamiento con Strava?',
    a: 'No. Traceata muestra la distancia, el tiempo, la velocidad y la altitud, pero no tiene segmentos, puntuación de forma física ni análisis de entrenamiento. Si entrenas con Strava, sigue usándolo para eso y usa Traceata para los viajes que quieres recordar.',
  },
  {
    q: '¿Puedo pasar mis actividades de Strava a Traceata?',
    a: 'Sí. En la web de Strava puedes exportar una actividad suelta en GPX o descargar toda tu cuenta desde los ajustes. Importa los archivos en Traceata desde la pestaña Viajes. Las actividades grabadas con un Apple Watch pueden llegar directamente desde Apple Health.',
  },
  {
    q: '¿Puedo hacer un vídeo de una actividad con mis fotos?',
    a: 'Sí. Cualquier viaje en Traceata puede convertirse en un vídeo corto en el que la ruta se dibuja sola y tus fotos aparecen donde las hiciste. Se crea en tu iPhone, sin subir nada.',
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

const copy: StravaAlternativeCopy = {
  title: 'Alternativa privada a Strava: sin cuenta ni feed | Traceata',
  description:
    '¿Quieres una alternativa a Strava sin feed social? Traceata graba tus excursiones, salidas y viajes y los guarda en tu iPhone. Sin cuenta ni suscripción.',
  og: {
    title: 'Una alternativa privada a Strava: sin cuenta ni feed',
    description:
      'Graba tus excursiones, salidas y viajes para ti. Fotos sobre la ruta, vídeos creados en tu iPhone, nada subido.',
  },
  kicker: 'Alternativa a Strava',
  h1: 'Una alternativa privada a Strava, para los viajes que guardas para ti.',
  dek: 'Traceata graba tus excursiones, salidas en bici o en moto, carreras y viajes, y guarda cada uno como una página que puedes releer: la ruta, tus fotos donde las hiciste y tus notas. Sin cuenta, sin seguidores, sin feed. Todo se queda en tu iPhone.',
  checked: 'diciembre de 2026',
  strengths: [
    'Una red social para deportistas: seguidores, kudos, clubes y actividades en grupo.',
    'Segmentos y clasificaciones.',
    'Entrenamiento: tu forma física a lo largo del tiempo, objetivos y análisis de entrenamientos.',
    'Rutas creadas para ti y mapas sin conexión (suscripción de Strava).',
    'Actividades de muchos relojes y ciclocomputadores, y una app para Android.',
  ],
  rows: [
    {
      label: 'Cuenta',
      other: 'Una cuenta de Strava; Strava guarda tus actividades y tus fotos',
      traceata: 'Ninguna, nunca',
    },
    {
      label: 'Quién ve tus actividades',
      other:
        'Todos, Seguidores o Solo tú, en cada actividad; la visibilidad del mapa puede ocultar dónde empiezas y terminas',
      traceata: 'Solo tú. No se comparte nada a menos que lo envíes',
    },
    {
      label: 'Datos vinculados a ti (detalles de privacidad del App Store)',
      other:
        'Salud y forma física, ubicación, nombre y correo electrónico, contactos, fotos y vídeos, compras, historial de búsqueda, identificadores, uso y diagnóstico',
      traceata: 'Ninguno: Traceata no tiene servidores y no recoge nada',
    },
    {
      label: 'Datos usados para rastrearte (detalles de privacidad del App Store)',
      other: 'Compras e identificadores',
      traceata: 'Ninguno',
    },
    {
      label: 'Exportación',
      other: 'GPX por actividad, o toda tu cuenta, desde la web de Strava',
      traceata: 'GPX, KML o FIT desde la app, y una copia de seguridad completa en un archivo que guardas tú',
    },
    {
      label: 'Precio',
      other:
        'Gratis, con una suscripción de Strava para rutas, mapas sin conexión, clasificaciones de segmentos y análisis de entrenamiento',
      traceata: 'Guarda 5 viajes gratis o paga una sola vez',
    },
  ],
  moveSteps: [
    '<b>Elige tus favoritas o llévatelo todo.</b> En la web de Strava, abre una actividad y elige Exportar GPX en su menú. Para todo tu historial, ve a Ajustes, luego Mi cuenta, y solicita la descarga de tu cuenta; Strava te envía un enlace por correo. Para echar un vistazo a un archivo antes, ábrelo en el <a href="/gpx-viewer/">visor de GPX</a> gratuito.',
    '<b>Importa en Traceata.</b> Toca Importar en la pestaña Viajes y elige los archivos, o ábrelos desde Archivos, Mail o AirDrop. Si un archivo termina en .gz, descomprímelo antes. Sin el desbloqueo, Traceata guarda 5 viajes, así que empieza por los que más te importan. <a href="/blog/import-gpx-fit-apple-health/">Más sobre la importación</a>.',
    '<b>O ve directamente a Apple Health.</b> Los entrenamientos de un Apple Watch pueden llegar desde Apple Health, sin ningún archivo. <a href="/blog/import-gpx-fit-apple-health/">Rutas de Apple Health con tus fotos</a>.',
  ],
  faqs,
  sources: [
    {
      label: 'Strava en el App Store, con la privacidad de la app',
      url: 'https://apps.apple.com/us/app/strava-run-bike-walk/id426826309',
    },
    {
      label: 'Ayuda de Strava: exportar tus datos y exportación masiva',
      url: 'https://support.strava.com/hc/en-us/articles/216918437-Exporting-your-Data-and-Bulk-Export',
    },
    {
      label: 'Ayuda de Strava: controles de privacidad de las actividades',
      url: 'https://support.strava.com/en-us/articles/15401987-how-do-my-activity-privacy-controls-work-on-strava',
    },
    {
      label: 'Ayuda de Strava: visibilidad del mapa',
      url: 'https://support.strava.com/en-us/articles/15402012-how-do-i-edit-my-map-visibility-on-strava',
    },
    {
      label: 'Suscripción de Strava',
      url: 'https://www.strava.com/subscribe',
    },
  ],
  features: {
    journal: {
      alt: 'Una página de viaje leída como un diario: un capítulo con dos personas con los brazos en alto en un salar y 14 fotos más',
      heading: 'Un diario, no un feed',
      paragraphs: [
        'Strava gira en torno a compartir. Traceata gira en torno a recordar. Cada viaje es una página que puedes releer años después: la ruta en un mapa, las fotos que hiciste por el camino colocadas donde las hiciste, tus notas y el día parada a parada. Nadie más lo ve, y no hay público para el que grabar.',
        '¿Planeas el próximo? <a href="/hiking-time-calculator/">Calcula tu tiempo de senderismo</a> en tu navegador, gratis y sin cuenta.',
      ],
      more: '<a href="/private-trip-journal/">Qué significa privado en Traceata →</a>',
    },
    video: {
      alt: 'Fotos seleccionadas para un vídeo de viaje, elegidas para ti, con la indicación Toca para quitar, mantén pulsado para ver',
      heading: 'Tu viaje en vídeo, creado en tu móvil',
      paragraphs: [
        'Convierte una excursión o una salida en una película corta: la ruta se dibuja sola sobre el mapa y tus fotos aparecen donde las hiciste. Traceata elige las fotos y crea el vídeo en tu iPhone. Compártelo si quieres; no se sube nada a menos que lo hagas. <a href="/trip-video/">Cómo funcionan los vídeos de viaje →</a>',
      ],
    },
  },
};

export default copy;
