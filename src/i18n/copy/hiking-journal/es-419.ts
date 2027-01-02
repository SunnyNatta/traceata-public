import type { Faq } from '../../../site';
import type { HikingJournalCopy } from './en';

const faqs: Faq[] = [
  {
    q: '¿Cuál es una buena app de diario de senderismo para iPhone?',
    a: 'Traceata graba tus caminatas y guarda cada una como una página de diario: la ruta en un mapa, las fotos que tomaste donde las tomaste, tus notas y el perfil de altitud. No necesita cuenta y guarda todo en tu iPhone.',
  },
  {
    q: '¿Puedo ver mi caminata con mis fotos en el mapa?',
    a: 'Sí. Toma fotos con cualquier app de cámara durante la caminata. Cuando la abras en Traceata, las fotos de tu fototeca tomadas durante la caminata aparecen en la ruta donde las tomaste. Se quedan en tu fototeca de Fotos y nunca se suben a internet.',
  },
  {
    q: '¿Muestra la altitud?',
    a: 'Sí. Cada caminata tiene un perfil de altitud que puedes recorrer, con los puntos más alto y más bajo y cuánto subiste.',
  },
  {
    q: 'Grabo mis caminatas con mi Apple Watch. ¿Puedo usarlas?',
    a: 'Sí. Importa entrenamientos del Apple Watch desde Apple Health, a mano o automáticamente para los tipos que elijas. Cada uno se convierte en una caminata en Traceata con tus fotos en su ruta. Importar desde Health es gratis.',
  },
  {
    q: '¿Puedo planear una caminata y seguirla?',
    a: 'Sí. Marca los puntos por los que quieres pasar y Traceata arma una ruta a pie con Apple Maps, o importa un sendero desde un archivo GPX, KML o FIT. Síguela mientras grabas; una vez creada la ruta, seguirla funciona sin conexión.',
  },
  {
    q: '¿Cuánto tiempo me llevará la caminata?',
    a: '¿Planeas una caminata de un día? Prueba la calculadora de tiempo de senderismo, que calcula cuánto vas a caminar según la distancia y el desnivel, o a partir de un GPX de la ruta.',
    link: { href: '/hiking-time-calculator/', label: 'Abrir la calculadora de tiempo de senderismo' },
  },
  {
    q: '¿Y una caminata de varios días?',
    a: 'Elige Mochileo para grabarla con todo detalle. Para una travesía larga de una semana o más, en la que la batería importa más que cada zigzag del sendero, una Aventura de varios días graba todo el recorrido como un solo viaje con cerca del 5% de batería al día mientras no te mueves.',
  },
  {
    q: '¿Es gratis?',
    a: 'Puedes conservar hasta 5 caminatas gratis, para siempre. Un solo pago desbloquea caminatas y videos completos ilimitados. Sin suscripción.',
  },
];

const copy: HikingJournalCopy = {
  title: 'Diario de senderismo para iPhone: caminatas con fotos | Traceata',
  description:
    'Graba tus caminatas en iPhone y guarda cada una como una página de diario: la ruta, la altitud y tus fotos donde las tomaste. Sin cuenta ni subidas.',
  og: {
    title: 'Un diario de senderismo privado para iPhone',
    description: 'Tus caminatas con su ruta, su altitud y las fotos que tomaste en el camino, guardadas en tu iPhone.',
  },
  heroAlt:
    'Una página de viaje de Traceata de una caminata de 6 km alrededor de Machu Picchu, con tres fotos marcadas en el sendero bajo el Huayna Picchu',
  kicker: 'Senderismo',
  h1: 'Un diario de senderismo que deja tus fotos en el sendero.',
  dek: 'Graba una caminata o tráela desde tu Apple Watch. Traceata la guarda como una página que puedes volver a leer: el sendero en un mapa, las fotos que tomaste donde las tomaste, la altitud y tus notas. Sin cuenta y sin subir nada.',
  activityShotAlt:
    'El selector de actividades de Traceata en A pie y en tierra: Mochileo, Escalada, Senderismo, Caminata nórdica, Carrera en asfalto y Trepada de rocas',
  activitiesIntro:
    'Traceata tiene actividades para moverte a pie. Elige una en Grabar; define con cuánto detalle se sigue tu ruta.',
  activities: [
    { name: 'Senderismo', detail: 'caminatas por senderos de bosque, montaña y zonas remotas.' },
    { name: 'Mochileo', detail: 'travesías de varios días por zonas silvestres, cargando tu equipo.' },
    { name: 'Trail running', detail: 'correr fuera del asfalto, por terreno natural.' },
    { name: 'Caminata y exploración urbana', detail: 'recorridos por la ciudad, paseos por parques y turismo.' },
  ],
  stepsHeading: 'Así va una caminata',
  steps: [
    '<b>Planéala, si quieres.</b> Marca los puntos por los que quieres pasar en la pestaña Planes y Traceata arma una ruta a pie, o importa un sendero desde un archivo GPX.',
    '<b>Toca Grabar al inicio del sendero.</b> Pon la ubicación en «Siempre» y guarda el celular. Traceata sigue grabando con la pantalla apagada.',
    '<b>Toma fotos sobre la marcha.</b> Usa cualquier app de cámara. Toca Agregar nota para dejar una idea en un mirador o en un cruce.',
    '<b>Échale un ojo cuando quieras.</b> La brújula, el tiempo en ruta o el mapa en vivo.',
    '<b>Toca Terminar al final.</b> La caminata queda guardada con su ruta, distancia, tiempo y altitud, y tus fotos donde las tomaste.',
  ],
  faqs,
  related: [
    {
      href: '/blog/import-gpx-fit-apple-health/',
      title: 'Caminatas del Apple Watch',
      text: 'Tus rutas de Apple Health con tus fotos.',
    },
    { href: '/strava-alternative/', title: 'Si vienes de Strava', text: 'Un diario en lugar de un feed.' },
    { href: '/alltrails-alternative/', title: 'Si vienes de AllTrails', text: 'Trae contigo tus caminatas grabadas.' },
    { href: '/trip-video/', title: 'Videos de viaje', text: 'Tu caminata y tus fotos como un cortometraje.' },
  ],
  page: {
    alt: 'La caminata de Machu Picchu leída como un diario: un capítulo a las 12:54 PM con las terrazas incas que bajan hacia el valle y una foto tomada en las ruinas',
    heading: 'Una página para cada caminata',
    body: 'Traceata agrupa tus fotos en capítulos a lo largo del camino, para que una caminata se lea como un diario: la salida, la subida, la vista desde la cima. Tus notas están donde las escribiste. Años después, sigue ahí, en tu celular.',
    more: { href: '/private-trip-journal/', label: 'Qué significa privado en Traceata →' },
  },
  elevation: {
    alt: 'El perfil de altitud de la caminata, de 2,384 m a unos 2,000 m a lo largo de 6 km, sobre la primera de sus tres fotos, una llama frente a las ruinas',
    heading: 'Cada subida, en el perfil',
    body: [
      'Recorre el perfil de altitud para ver a qué altura estabas en cualquier punto y qué tan rápido ibas. La caminata muestra sus puntos más alto y más bajo y cuánto subiste en total. ¿Acostumbras pensar en ritmo? <a href="/pace-speed-converter/">Convierte tu ritmo a km/h</a>.',
      'Convierte una caminata en un <a href="/trip-video/">video donde tus fotos aparecen a lo largo del sendero</a>, o expórtala como GPX, KML o FIT.',
    ],
  },
};

export default copy;
