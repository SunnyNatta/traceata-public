import type { Faq } from '../../../site';
import type { HikingJournalCopy } from './en';

const faqs: Faq[] = [
  {
    q: '¿Qué app sirve como diario de senderismo en el iPhone?',
    a: 'Traceata graba tus excursiones y guarda cada una como una página de diario: la ruta en un mapa, las fotos que hiciste en el sitio donde las hiciste, tus notas y el perfil de altitud. No necesita cuenta y lo guarda todo en tu iPhone.',
  },
  {
    q: '¿Puedo ver mi excursión con mis fotos en el mapa?',
    a: 'Sí. Haz fotos con cualquier app de cámara durante la excursión. Cuando la abras en Traceata, las fotos de tu fototeca hechas durante la excursión estarán sobre la ruta, donde las hiciste. Se quedan en tu fototeca y nunca se suben.',
  },
  {
    q: '¿Muestra la altitud?',
    a: 'Sí. Cada excursión tiene un perfil de altitud que puedes recorrer, con los puntos más alto y más bajo y cuánto has subido.',
  },
  {
    q: 'Grabo mis excursiones con el Apple Watch. ¿Puedo usarlas?',
    a: 'Sí. Importa los entrenamientos del Apple Watch desde Apple Health, a mano o de forma automática para los tipos que elijas. Cada uno se convierte en una excursión en Traceata con tus fotos sobre su ruta. Importar desde Apple Health es gratis.',
  },
  {
    q: '¿Puedo planificar una excursión y seguirla?',
    a: 'Sí. Marca los puntos por los que quieres pasar y Traceata crea una ruta a pie con Apple Maps, o importa un sendero desde un archivo GPX, KML o FIT. Síguelo mientras grabas; una vez creada la ruta, seguirla funciona sin conexión.',
  },
  {
    q: '¿Cuánto tardaré en hacer mi excursión?',
    a: '¿Planeas una excursión de un día? Prueba la calculadora de tiempo de ruta, que calcula el tiempo a pie a partir de la distancia y el desnivel, o de un GPX de la ruta.',
    link: { href: '/hiking-time-calculator/', label: 'Abrir la calculadora de tiempo de ruta' },
  },
  {
    q: '¿Y una travesía de varios días?',
    a: 'Elige Mochileo para grabarla con todo detalle. Para un trekking largo de una semana o más, en el que la batería importa más que cada zigzag, una Aventura de varios días graba todo el viaje como uno solo, gastando alrededor de un 5 % de batería al día mientras no te mueves.',
  },
  {
    q: '¿Es gratis?',
    a: 'Puedes guardar hasta 5 excursiones gratis, para siempre. Un único pago desbloquea excursiones ilimitadas y vídeos completos. Sin suscripción.',
  },
];

const copy: HikingJournalCopy = {
  title: 'Diario de senderismo para iPhone: tus rutas con fotos | Traceata',
  description:
    'Graba tus excursiones con el iPhone y guarda cada una como una página de diario: la ruta, la altitud y tus fotos donde las hiciste. Sin cuenta ni subidas.',
  og: {
    title: 'Un diario de senderismo privado para iPhone',
    description:
      'Tus excursiones con su ruta, su altitud y las fotos que hiciste por el camino, guardadas en tu iPhone.',
  },
  heroAlt:
    'Una página de viaje de Traceata de una excursión de 6 km por Machu Picchu, con tres fotos fijadas en el sendero bajo el Huayna Picchu',
  kicker: 'Senderismo',
  h1: 'Un diario de senderismo que deja tus fotos en el sendero.',
  dek: 'Graba una excursión o tráela desde tu Apple Watch. Traceata la guarda como una página que puedes releer: el sendero en un mapa, las fotos que hiciste en el sitio donde las hiciste, la altitud y tus notas. Sin cuenta y sin subidas.',
  activityShotAlt:
    'El selector de actividades de Traceata en A pie y en tierra: Mochileo, Escalada, Senderismo, Marcha nórdica, Running en asfalto y Trepada',
  activitiesIntro:
    'Traceata tiene actividades para ir a pie. Elige una en Grabar; define con cuánto detalle se sigue tu ruta.',
  activities: [
    { name: 'Senderismo', detail: 'por senderos de bosque, de montaña y por zonas remotas.' },
    { name: 'Mochileo', detail: 'travesías de varios días por la naturaleza, cargando con tu equipo.' },
    { name: 'Trail running', detail: 'correr fuera del asfalto, por terreno natural.' },
    { name: 'Caminar y explorar la ciudad', detail: 'pasear por la ciudad y los parques y hacer turismo.' },
  ],
  stepsHeading: 'Cómo va una excursión',
  steps: [
    '<b>Planifícala, si quieres.</b> Marca los puntos por los que quieres pasar en la pestaña Planes y Traceata crea una ruta a pie, o importa un sendero desde un archivo GPX.',
    '<b>Toca Grabar al inicio del sendero.</b> Pon la ubicación en «Siempre» y guarda el móvil. Traceata sigue grabando con la pantalla apagada.',
    '<b>Haz fotos por el camino.</b> Usa cualquier app de cámara. Toca Añadir nota para fijar una idea en un mirador o en un cruce.',
    '<b>Échale un vistazo cuando quieras.</b> La brújula, el tiempo en ruta o el mapa en directo.',
    '<b>Toca Terminar al final.</b> La excursión se guarda con su ruta, distancia, tiempo y altitud, y tus fotos donde las hiciste.',
  ],
  faqs,
  related: [
    {
      href: '/blog/import-gpx-fit-apple-health/',
      title: 'Excursiones del Apple Watch',
      text: 'Tus rutas de Apple Health con tus fotos.',
    },
    { href: '/strava-alternative/', title: 'Si vienes de Strava', text: 'Un diario en lugar de un feed.' },
    { href: '/alltrails-alternative/', title: 'Si vienes de AllTrails', text: 'Tráete tus excursiones grabadas.' },
    { href: '/trip-video/', title: 'Vídeos de viaje', text: 'Tu excursión y tus fotos en una película corta.' },
  ],
  page: {
    alt: 'La excursión a Machu Picchu leída como un diario: un capítulo a las 12:54 PM con las terrazas incas cayendo hacia el valle y una foto hecha en las ruinas',
    heading: 'Una página para cada excursión',
    body: 'Traceata agrupa tus fotos en capítulos a lo largo del camino, así que una excursión se lee como un diario: la salida, la subida, la vista desde arriba. Tus notas están donde las escribiste. Años después, sigue ahí, en tu móvil.',
    more: { href: '/private-trip-journal/', label: 'Qué significa privado en Traceata →' },
  },
  elevation: {
    alt: 'El perfil de altitud de la excursión, de 2384 m a unos 2000 m en 6 km, sobre la primera de sus tres fotos, una llama delante de las ruinas',
    heading: 'Cada subida, en el perfil',
    body: [
      'Recorre el perfil de altitud para ver a qué altura estabas en cualquier punto y a qué velocidad ibas. La excursión muestra sus puntos más alto y más bajo y cuánto subiste en total. ¿Sueles pensar en ritmo? <a href="/pace-speed-converter/">Convierte tu ritmo a km/h</a>.',
      'Convierte una excursión en un <a href="/trip-video/">vídeo en el que tus fotos aparecen a lo largo del sendero</a>, o expórtala en GPX, KML o FIT.',
    ],
  },
};

export default copy;
