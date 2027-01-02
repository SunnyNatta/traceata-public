import type { Faq } from '../../../site';
import type { MotorcycleRideTrackerCopy } from './en';

const faqs: Faq[] = [
  {
    q: '¿Qué app privada sirve para registrar salidas en moto con el iPhone?',
    a: 'Traceata graba tus salidas en moto sin cuenta y las guarda en tu iPhone. Cada salida se guarda con su ruta, distancia, tiempo, velocidad y altitud, y las fotos que hiciste por el camino aparecen en el mapa donde las hiciste.',
  },
  {
    q: '¿Sigue grabando mientras uso una app de navegación?',
    a: 'Sí. Pulsa Grabar y guarda el móvil. Con la ubicación en «Siempre», Traceata graba en segundo plano, detrás de cualquier app de navegación, y muestra la salida en la pantalla de bloqueo y en la Dynamic Island.',
  },
  {
    q: '¿Puedo planificar una ruta y seguirla?',
    a: 'Sí. Marca tus paradas y Traceata crea la ruta por carretera con Apple Maps; síguela giro a giro mientras grabas. Una vez creada la ruta, seguirla funciona sin conexión. También puedes importar una ruta desde un archivo GPX, KML o FIT. Puedes tener 5 rutas planificadas gratis.',
  },
  {
    q: '¿Hasta dónde me llega el depósito?',
    a: '¿Planeas una salida larga por zonas despobladas? Prueba la calculadora de autonomía, que calcula tu autonomía a partir del depósito, el consumo y la reserva, y dónde repostar a lo largo del GPX de tu ruta.',
    link: { href: '/motorcycle-fuel-range-calculator/', label: 'Abrir la calculadora de autonomía' },
  },
  {
    q: '¿Puedo hacer un vídeo de mi salida?',
    a: 'Sí. Cualquier salida puede convertirse en un vídeo corto en el que la ruta se dibuja sola y tus fotos aparecen donde las hiciste, creado en tu iPhone. Un vídeo gratis es vertical, de 15 segundos y 1080p; el desbloqueo añade los formatos cuadrado y panorámico, hasta 60 segundos, 4K y mapas de satélite.',
  },
  {
    q: '¿Cómo grabo un viaje en moto que dura una semana?',
    a: 'Usa una Aventura de varios días. Graba todo el viaje como uno solo, con una línea más aproximada, gastando alrededor de un 5 % de batería al día mientras no te mueves. Para un día que quieras con todo detalle, grábalo como una salida aparte con Moto turismo o Moto aventura.',
  },
  {
    q: '¿Puedo exportar mis salidas?',
    a: 'Sí. Exporta cualquier salida en GPX, KML o FIT, gratis, o haz una copia de seguridad de todo en un archivo que guardas tú.',
  },
  {
    q: '¿Es gratis?',
    a: 'Puedes guardar hasta 5 salidas gratis, para siempre. Un único pago desbloquea salidas y rutas ilimitadas y vídeos completos. Sin suscripción.',
  },
];

const copy: MotorcycleRideTrackerCopy = {
  title: 'Registro privado de salidas en moto para iPhone | Traceata',
  description:
    'Graba tus salidas en moto con el iPhone sin cuenta: ruta, velocidad y fotos en el mapa, vídeos y exportación GPX. Tus salidas se quedan en tu móvil.',
  og: {
    title: 'Un registro privado de salidas en moto para iPhone',
    description:
      'Graba salidas detrás de tu app de navegación, mira tus fotos sobre la ruta y convierte una salida en un vídeo. Sin cuenta.',
  },
  heroAlt:
    'Una página de viaje de Traceata de una salida en moto de 209 km por las Ontario Highlands, con tres fotos de la moto fijadas a lo largo de la ruta junto al parque Algonquin',
  kicker: 'Salidas en moto',
  h1: 'Un registro privado de salidas para tu moto.',
  dek: 'Graba una salida, guarda el móvil y, al volver a casa, tendrás la ruta en un mapa con las fotos que hiciste en el sitio donde las hiciste. Traceata guarda cada salida en tu iPhone, sin cuenta y sin feed.',
  activityShotAlt:
    'El selector de actividades de Traceata en Motor y deportes de motor: Moto aventura, Enduro, Moto turismo y Automovilismo / Viajes overland',
  activitiesIntro:
    'Traceata tiene actividades para ir en moto. Elige una en Grabar; define con cuánto detalle se sigue la salida.',
  activities: [
    { name: 'Moto turismo', detail: 'largas distancias por autopista, carreteras panorámicas y asfalto.' },
    { name: 'Moto aventura (ADV)', detail: 'trail por asfalto, pistas de grava y caminos, todo mezclado.' },
    { name: 'Aventura de varios días', detail: 'un viaje de días o semanas como uno solo, con muy poca batería.' },
  ],
  stepsHeading: 'Cómo va una salida',
  steps: [
    '<b>Planifícala, si quieres.</b> Marca tus paradas en la pestaña Planes; Traceata crea la ruta por carretera con Apple Maps. O importa una ruta desde un archivo GPX.',
    '<b>Toca Grabar y arranca.</b> Pon la ubicación en «Siempre», coloca el móvil en el soporte o en el bolsillo y abre tu app de navegación si usas una. Traceata sigue grabando detrás.',
    '<b>Échale un vistazo cuando quieras.</b> Un velocímetro grande, una brújula, el tiempo en ruta o el mapa en directo, y la salida en la pantalla de bloqueo y en la Dynamic Island. ¿Sigues un plan? El aviso de giro muestra el siguiente giro.',
    '<b>Para a hacer fotos.</b> Hazlas con cualquier app de cámara. Toca Añadir nota para fijar una idea en ese punto.',
    '<b>Toca Terminar.</b> La salida se guarda: la ruta coloreada según la velocidad, la distancia, el tiempo, la altitud y tus fotos donde las hiciste.',
  ],
  faqs,
  related: [
    {
      href: '/rever-alternative/',
      title: 'Si vienes de REVER',
      text: 'Una comparación honesta y cómo traer tus salidas.',
    },
    { href: '/scenic-alternative/', title: 'Si vienes de Scenic', text: 'Importa y exporta GPX gratis, sin cuenta.' },
    {
      href: '/blog/multi-day-adventure/',
      title: 'Viajes de varios días',
      text: 'Una semana en moto como un solo viaje.',
    },
  ],
  ride: {
    alt: 'Grabando de noche: un mapa 3D con un aviso de giro que dice Turn right onto Fv63 in 100 m, la hora de llegada y los botones Pausa y Añadir nota',
    heading: 'Hecho para rodar',
    body: 'Traceata graba en segundo plano de Grabar a Terminar, con el GPS siempre activo, para que la línea siga cada curva. Si iOS cierra la app, la grabación continúa desde el último punto guardado. Si sigues una ruta planificada, el aviso de giro y la hora de llegada se quedan en pantalla, y la ruta sigue funcionando sin conexión una vez creada.',
  },
  home: {
    alt: 'La página de la salida desplazada hasta sus fotos: la moto junto a un guardarraíl sobre un lago, después aparcada delante de una iglesia rural blanca, y la distancia de la salida, 209,3 km',
    heading: 'De vuelta en casa, la salida entera',
    body: 'Abre la salida y tus fotos ya están en ella, en el orden en que paraste: el lago, la iglesia, la última gasolinera. Recorre los perfiles de velocidad y altitud para ver cualquier punto de la salida. Convierte la salida en un <a href="/trip-video/">vídeo</a> o en una serie de fotos para enviar, o expórtala en GPX.',
  },
};

export default copy;
