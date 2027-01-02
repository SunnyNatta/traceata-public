// Words of the "Scenic alternative" page in Latin American Spanish. Names of apps and services stay as they are.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { ScenicAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: '¿Hay una alternativa a Scenic sin cuenta?',
    a: 'Traceata graba tus rodadas en moto sin ninguna cuenta. No tiene servidores, así que tus rodadas, fotos y rutas se quedan en tu iPhone.',
  },
  {
    q: '¿Puedo importar y exportar GPX sin suscripción?',
    a: 'Sí. En Traceata, importar archivos GPX, KML y FIT y exportar tus rodadas como GPX, KML o FIT es gratis. Scenic incluye la importación y exportación de GPX entre las funciones de Scenic Premium.',
  },
  {
    q: '¿Puedo pasar mis rodadas y rutas de Scenic a Traceata?',
    a: 'Sí, como archivos GPX. Expórtalas desde Scenic, lo que requiere Scenic Premium, y luego importa las rodadas en Traceata desde la pestaña Viajes. Una ruta que planeaste puede entrar como plan, lista para seguir.',
  },
  {
    q: '¿Traceata encuentra caminos con curvas como Scenic?',
    a: 'No. Traceata arma con Apple Maps la ruta entre las paradas que marcas, y puede seguirla giro a giro mientras grabas. No tiene rutas por curvas ni por paisaje, ni una base de datos pública de rutas. Scenic tiene las dos cosas.',
  },
  {
    q: '¿Puedo hacer un video de mi rodada?',
    a: 'Sí. Cualquier rodada puede convertirse en un video corto en el que la ruta se dibuja sola y tus fotos aparecen donde las tomaste, hecho en tu iPhone. Un video gratis es vertical, de 15 segundos y en 1080p; el desbloqueo agrega otros formatos, hasta 60 segundos y 4K.',
  },
  {
    q: '¿Sigue grabando detrás de mi app de navegación?',
    a: 'Sí. Toca Grabar y guarda el celular. Traceata sigue grabando en segundo plano, incluso con otra app en pantalla, y muestra tu rodada en la pantalla bloqueada y en la Dynamic Island.',
  },
  {
    q: '¿Traceata cuesta dinero?',
    a: 'Puedes conservar hasta 5 rodadas y 5 rutas planeadas gratis, para siempre. Un solo pago desbloquea rodadas y rutas ilimitadas y videos completos. Sin suscripción.',
  },
];

const copy: ScenicAlternativeCopy = {
  title: 'Alternativa a Scenic: bitácora privada de rodadas | Traceata',
  description:
    '¿Buscas una alternativa a Scenic? Traceata graba tus rodadas en moto en tu iPhone, con importación y exportación GPX gratis y videos. Sin cuenta.',
  og: {
    title: 'Una alternativa privada a Scenic: tus rodadas, guardadas en tu iPhone',
    description:
      'Graba rodadas sin cuenta. Importación y exportación GPX gratis, y videos de tus rodadas con tus fotos, hechos en tu iPhone.',
  },
  kicker: 'Alternativa a Scenic',
  h1: 'Una alternativa privada a Scenic para registrar tus rodadas.',
  dek: 'Traceata graba tus rodadas en moto y guarda cada una como una página que puedes volver a leer: la ruta, tus fotos donde las tomaste y las cifras. No hay cuenta, la importación y exportación GPX son gratis, y todo se queda en tu iPhone.',
  checked: 'diciembre de 2026',
  strengths: [
    'Generación de rutas por curvas y por paisaje, y recorridos circulares aleatorios (Scenic Premium).',
    'Una base de datos de rutas públicas compartidas por otros motociclistas.',
    'Mapas sin conexión, alertas de radares de velocidad, y cierres e incidentes en la carretera (Scenic Premium).',
    'Apple CarPlay y una app para Android.',
  ],
  rows: [
    {
      label: 'Cuenta',
      other: 'Una cuenta de Scenic, creada en la app; tus datos se guardan en la base de datos de Scenic',
      traceata: 'Ninguna, nunca',
    },
    {
      label: 'Datos vinculados a ti (detalles de privacidad del App Store)',
      other: 'Ubicación precisa, correo electrónico, tu contenido, ID de usuario y datos de uso',
      traceata: 'Ninguno: Traceata no tiene servidores y no recopila nada',
    },
    {
      label: 'Datos usados para rastrearte (detalles de privacidad del App Store)',
      other: 'Identificadores',
      traceata: 'Ninguno',
    },
    {
      label: 'Importación y exportación GPX',
      other: 'Scenic Premium',
      traceata: 'Gratis: GPX, KML y FIT',
    },
    {
      label: 'Seguir una ruta planeada',
      other: 'Seguir la línea gratis; giro a giro con Scenic Premium',
      traceata: 'Giro a giro; 5 rutas planeadas gratis',
    },
    {
      label: 'Tus fotos',
      other: 'Agrega fotos durante tus rodadas',
      traceata: 'Las fotos de tu fototeca aparecen solas en la ruta y pueden convertirse en un video de la rodada',
    },
    {
      label: 'Precio',
      other: 'Gratis, con una suscripción Scenic Premium',
      traceata: 'Conserva 5 rodadas gratis, o paga una sola vez',
    },
  ],
  moveSteps: [
    '<b>Exporta desde Scenic.</b> Exporta tus rodadas grabadas y tus rutas planeadas como GPX. La página premium de Scenic incluye la exportación entre las funciones de Scenic Premium.',
    '<b>Importa tus rodadas.</b> En Traceata, toca Importar en la pestaña Viajes y elige los archivos, o ábrelos desde Archivos, Mail o AirDrop. Cada rodada se convierte en un viaje, y las fotos que tomaste durante ella se suman en el mapa. <a href="/blog/import-gpx-fit-apple-health/">Más sobre importar</a>.',
    '<b>Trae también tus rutas.</b> En la pestaña Planes, elige Importar una ruta. Queda lista para seguirla giro a giro en tu próxima rodada.',
  ],
  faqs,
  sources: [
    {
      label: 'Scenic Premium: funciones gratuitas y premium',
      url: 'https://scenic.app/premium/',
    },
    {
      label: 'Scenic Motorcycle Navigation en el App Store, incluida la privacidad de la app',
      url: 'https://apps.apple.com/app/id1089668246',
    },
    {
      label: 'Política de privacidad de Scenic',
      url: 'https://scenic.app/privacy-policy',
    },
    {
      label: 'Inicio de sesión de la app web de Scenic («Create one in the Scenic mobile app»)',
      url: 'https://scenicapp.space',
    },
  ],
  features: {
    riders: {
      alt: 'Grabando de noche: un mapa 3D con un aviso de giro, la hora de llegada y los botones Pausa y Agregar nota',
      heading: 'Hecho para rodar contigo',
      paragraphs: [
        'Elige Mototurismo o Motociclismo de aventura (ADV), toca Grabar y guarda el celular. Traceata sigue grabando detrás de tu app de navegación, con la rodada en la pantalla bloqueada y en la Dynamic Island. Planea una salida de un día marcando tus paradas: Traceata arma la ruta por carretera con Apple Maps y, una vez creada, seguirla funciona sin conexión.',
      ],
      more: '¿Una semana de viaje? <a href="/blog/multi-day-adventure/">Graba todo el viaje como una sola aventura →</a>',
    },
    rideVideo: {
      alt: 'Fotos seleccionadas para un video de viaje, elegidas para ti, con la indicación Toca para quitar, mantén presionado para ver',
      heading: 'Tu rodada como video, con tus fotos',
      paragraphs: [
        'De vuelta en casa, convierte la rodada en un cortometraje: la ruta se dibuja sola sobre el mapa y las fotos que tomaste en el camino aparecen donde te detuviste. Traceata elige las fotos y genera el video en tu iPhone, sin subir nada. <a href="/trip-video/">Cómo funcionan los videos de viaje →</a>',
      ],
    },
  },
};

export default copy;
