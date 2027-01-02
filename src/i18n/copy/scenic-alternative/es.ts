// Words of the "Scenic alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { ScenicAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: '¿Hay una alternativa a Scenic sin cuenta?',
    a: 'Traceata graba tus salidas en moto sin ninguna cuenta. No tiene servidores, así que tus salidas, fotos y rutas se quedan en tu iPhone.',
  },
  {
    q: '¿Puedo importar y exportar GPX sin suscripción?',
    a: 'Sí. En Traceata, importar archivos GPX, KML y FIT y exportar tus salidas en GPX, KML o FIT es gratis. Scenic incluye la importación y la exportación GPX entre las funciones de Scenic Premium.',
  },
  {
    q: '¿Puedo pasar mis salidas y rutas de Scenic a Traceata?',
    a: 'Sí, como archivos GPX. Expórtalas desde Scenic, lo que requiere Scenic Premium, y luego importa las salidas en Traceata desde la pestaña Viajes. Una ruta que planificaste puede llegar como un plan, lista para seguirla.',
  },
  {
    q: '¿Traceata encuentra carreteras con curvas como Scenic?',
    a: 'No. Traceata crea con Apple Maps la ruta entre las paradas que marcas, y puede seguirla giro a giro mientras grabas. No tiene rutas por curvas ni por belleza, ni una base de datos pública de rutas. Scenic tiene las dos cosas.',
  },
  {
    q: '¿Puedo hacer un vídeo de mi salida?',
    a: 'Sí. Cualquier salida puede convertirse en un vídeo corto en el que la ruta se dibuja sola y tus fotos aparecen donde las hiciste, creado en tu iPhone. Un vídeo gratis es vertical, de 15 segundos y 1080p; el desbloqueo añade otros formatos, hasta 60 segundos y 4K.',
  },
  {
    q: '¿Sigue grabando detrás de mi app de navegación?',
    a: 'Sí. Pulsa Grabar y guarda el móvil. Traceata sigue grabando en segundo plano, incluso con otra app en pantalla, y muestra tu salida en la pantalla de bloqueo y en la Dynamic Island.',
  },
  {
    q: '¿Traceata cuesta dinero?',
    a: 'Puedes guardar hasta 5 salidas y 5 rutas planificadas gratis, para siempre. Un único pago desbloquea salidas y rutas ilimitadas y vídeos completos. Sin suscripción.',
  },
];

const copy: ScenicAlternativeCopy = {
  title: 'Alternativa a Scenic: registro privado de salidas | Traceata',
  description:
    '¿Buscas una alternativa a Scenic? Traceata graba tus salidas en moto en tu iPhone, con importación y exportación GPX gratis y vídeos. Sin cuenta.',
  og: {
    title: 'Una alternativa privada a Scenic: tus salidas, guardadas en tu iPhone',
    description:
      'Graba salidas sin cuenta. Importación y exportación GPX gratis, y vídeos de tus salidas con tus fotos, creados en tu iPhone.',
  },
  kicker: 'Alternativa a Scenic',
  h1: 'Una alternativa privada a Scenic para registrar tus salidas.',
  dek: 'Traceata graba tus salidas en moto y guarda cada una como una página que puedes releer: la ruta, tus fotos donde las hiciste y las cifras. No hay cuenta, importar y exportar GPX es gratis, y todo se queda en tu iPhone.',
  checked: 'diciembre de 2026',
  strengths: [
    'Generación de rutas por curvas y por belleza, y rutas circulares aleatorias (Scenic Premium).',
    'Una base de datos de rutas públicas compartidas por otros moteros.',
    'Mapas sin conexión, avisos de radares, y cortes e incidencias en la carretera (Scenic Premium).',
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
      traceata: 'Ninguno: Traceata no tiene servidores y no recoge nada',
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
      label: 'Seguir una ruta planificada',
      other: 'Seguir la línea, gratis; giro a giro con Scenic Premium',
      traceata: 'Giro a giro; 5 rutas planificadas gratis',
    },
    {
      label: 'Tus fotos',
      other: 'Añade fotos durante tus salidas',
      traceata: 'Las fotos de tu fototeca se colocan solas en la ruta y pueden convertirse en un vídeo de la salida',
    },
    {
      label: 'Precio',
      other: 'Gratis, con una suscripción Scenic Premium',
      traceata: 'Guarda 5 salidas gratis o paga una sola vez',
    },
  ],
  moveSteps: [
    '<b>Exporta desde Scenic.</b> Exporta tus salidas grabadas y tus rutas planificadas en GPX. La página Premium de Scenic incluye la exportación entre las funciones de Scenic Premium.',
    '<b>Importa tus salidas.</b> En Traceata, toca Importar en la pestaña Viajes y elige los archivos, o ábrelos desde Archivos, Mail o AirDrop. Cada salida se convierte en un viaje, y las fotos que hiciste durante ella se unen en el mapa. <a href="/blog/import-gpx-fit-apple-health/">Más sobre la importación</a>.',
    '<b>Tráete también tus rutas.</b> En la pestaña Planes, elige Importar una ruta. Queda lista para seguirla giro a giro en tu próxima salida.',
  ],
  faqs,
  sources: [
    {
      label: 'Scenic Premium: funciones gratuitas y premium',
      url: 'https://scenic.app/premium/',
    },
    {
      label: 'Scenic Motorcycle Navigation en el App Store, con la privacidad de la app',
      url: 'https://apps.apple.com/app/id1089668246',
    },
    {
      label: 'Política de privacidad de Scenic',
      url: 'https://scenic.app/privacy-policy',
    },
    {
      label: 'Inicio de sesión en la app web de Scenic («Create one in the Scenic mobile app»)',
      url: 'https://scenicapp.space',
    },
  ],
  features: {
    riders: {
      alt: 'Grabando de noche: un mapa 3D con un aviso de giro, la hora de llegada y los botones Pausa y Añadir nota',
      heading: 'Hecho para rodar',
      paragraphs: [
        'Elige Moto turismo o Moto aventura (ADV), pulsa Grabar y guarda el móvil. Traceata sigue grabando detrás de tu app de navegación, con la salida en la pantalla de bloqueo y en la Dynamic Island. Planifica una salida de un día marcando tus paradas: Traceata crea la ruta por carretera con Apple Maps y, una vez creada, seguirla funciona sin conexión.',
      ],
      more: '¿Una semana de viaje? <a href="/blog/multi-day-adventure/">Graba todo el viaje como una sola aventura →</a>',
    },
    rideVideo: {
      alt: 'Fotos seleccionadas para un vídeo de viaje, elegidas para ti, con la indicación Toca para quitar, mantén pulsado para ver',
      heading: 'Tu salida en vídeo, con tus fotos',
      paragraphs: [
        'De vuelta en casa, convierte la salida en una película corta: la ruta se dibuja sola sobre el mapa y las fotos que hiciste por el camino aparecen donde paraste. Traceata elige las fotos y crea el vídeo en tu iPhone, sin subir nada. <a href="/trip-video/">Cómo funcionan los vídeos de viaje →</a>',
      ],
    },
  },
};

export default copy;
