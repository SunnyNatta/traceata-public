import type { Faq } from '../../../site';
import type { MotorcycleRideTrackerCopy } from './en';

const faqs: Faq[] = [
  {
    q: '¿Cuál es un buen registrador privado de rodadas en moto para iPhone?',
    a: 'Traceata graba tus rodadas sin cuenta y las guarda en tu iPhone. Cada rodada se guarda con su ruta, distancia, tiempo, velocidad y altitud, y las fotos que tomaste en el camino aparecen en el mapa donde las tomaste.',
  },
  {
    q: '¿Sigue grabando mientras uso una app de navegación?',
    a: 'Sí. Toca Grabar y guarda el celular. Con la ubicación en «Siempre», Traceata graba en segundo plano, detrás de cualquier app de navegación, y muestra la rodada en la pantalla bloqueada y en la Dynamic Island.',
  },
  {
    q: '¿Puedo planear una rodada y seguirla?',
    a: 'Sí. Marca tus paradas y Traceata arma la ruta por carretera con Apple Maps; síguela giro a giro mientras grabas. Una vez creada la ruta, seguirla funciona sin conexión. También puedes importar una ruta desde un archivo GPX, KML o FIT. Puedes tener 5 rutas planeadas gratis.',
  },
  {
    q: '¿Hasta dónde me alcanza el tanque?',
    a: '¿Planeas una rodada larga por zonas despobladas? Prueba la calculadora de autonomía, que calcula hasta dónde llegas según tu tanque, tu consumo y tu reserva, y dónde cargar gasolina a lo largo de un GPX de tu ruta.',
    link: { href: '/motorcycle-fuel-range-calculator/', label: 'Abrir la calculadora de autonomía' },
  },
  {
    q: '¿Puedo hacer un video de mi rodada?',
    a: 'Sí. Cualquier rodada puede convertirse en un video corto en el que la ruta se dibuja sola y tus fotos aparecen donde las tomaste, hecho en tu iPhone. Un video gratis es vertical, de 15 segundos y en 1080p; el desbloqueo agrega formato cuadrado y panorámico, hasta 60 segundos, 4K y mapas satelitales.',
  },
  {
    q: '¿Cómo grabo un viaje en moto que dura una semana?',
    a: 'Usa una Aventura de varios días. Graba todo el recorrido como un solo viaje, con una línea más aproximada, con cerca del 5% de batería al día mientras no te mueves. Para un día que quieras con todo detalle, grábalo como una rodada aparte con Mototurismo o Motociclismo de aventura.',
  },
  {
    q: '¿Puedo exportar mis rodadas?',
    a: 'Sí. Exporta cualquier rodada como GPX, KML o FIT, gratis, o haz un respaldo de todo en un archivo que tú conservas.',
  },
  {
    q: '¿Es gratis?',
    a: 'Puedes conservar hasta 5 rodadas gratis, para siempre. Un solo pago desbloquea rodadas, rutas y videos completos ilimitados. Sin suscripción.',
  },
];

const copy: MotorcycleRideTrackerCopy = {
  title: 'Registrador privado de rodadas en moto para iPhone | Traceata',
  description:
    'Graba tus rodadas en moto en iPhone sin cuenta: ruta, velocidad y fotos en el mapa, videos y exportación GPX. Tus rodadas se quedan en tu celular.',
  og: {
    title: 'Un registrador privado de rodadas en moto para iPhone',
    description:
      'Graba rodadas detrás de tu app de navegación, ve tus fotos en la ruta y convierte una rodada en video. Sin cuenta.',
  },
  heroAlt:
    'Una página de viaje de Traceata de una rodada en moto de 209 km por las Ontario Highlands, con tres fotos de la moto marcadas a lo largo de la ruta junto al parque Algonquin',
  kicker: 'Rodadas en moto',
  h1: 'Un registrador privado de rodadas para tu moto.',
  dek: 'Graba una rodada, guarda el celular y, al volver a casa, encuentra la ruta en un mapa con las fotos que tomaste donde las tomaste. Traceata guarda cada rodada en tu iPhone, sin cuenta y sin feed.',
  activityShotAlt:
    'El selector de actividades de Traceata en Motor y deportes motorizados: Motociclismo de aventura, Enduro, Mototurismo, Automovilismo y Viajes por carretera overland',
  activitiesIntro:
    'Traceata tiene actividades para andar en moto. Elige una en Grabar; define con cuánto detalle se sigue la rodada.',
  activities: [
    { name: 'Mototurismo', detail: 'rodadas largas por autopista, caminos panorámicos y carreteras pavimentadas.' },
    { name: 'Motociclismo de aventura (ADV)', detail: 'rodadas doble propósito entre asfalto, terracería y brechas.' },
    {
      name: 'Aventura de varios días',
      detail: 'un recorrido de días o semanas como un solo viaje, con muy poca batería.',
    },
  ],
  stepsHeading: 'Así va una rodada',
  steps: [
    '<b>Planéala, si quieres.</b> Marca tus paradas en la pestaña Planes; Traceata arma la ruta por carretera con Apple Maps. O importa una ruta desde un archivo GPX.',
    '<b>Toca Grabar y arranca.</b> Pon la ubicación en «Siempre», coloca el celular en su soporte o en tu bolsillo y abre tu app de navegación si usas una. Traceata sigue grabando detrás.',
    '<b>Échale un ojo cuando quieras.</b> Un velocímetro grande, una brújula, el tiempo en ruta o el mapa en vivo, y la rodada en la pantalla bloqueada y en la Dynamic Island. ¿Sigues un plan? El aviso de giro muestra la siguiente vuelta.',
    '<b>Detente para tomar fotos.</b> Tómalas con cualquier app de cámara. Toca Agregar nota para dejar una idea en ese punto.',
    '<b>Toca Terminar.</b> La rodada queda guardada: la ruta coloreada según la velocidad, la distancia, el tiempo, la altitud y tus fotos donde las tomaste.',
  ],
  faqs,
  related: [
    {
      href: '/rever-alternative/',
      title: 'Si vienes de REVER',
      text: 'Una comparación honesta, y cómo traer tus rodadas.',
    },
    {
      href: '/scenic-alternative/',
      title: 'Si vienes de Scenic',
      text: 'Importación y exportación GPX gratis, sin cuenta.',
    },
    {
      href: '/blog/multi-day-adventure/',
      title: 'Viajes de varios días',
      text: 'Una semana en moto como un solo viaje.',
    },
  ],
  ride: {
    alt: 'Grabando de noche: un mapa 3D con un aviso de giro que dice Turn right onto Fv63 in 100 m, la hora de llegada y los botones Pausa y Agregar nota',
    heading: 'Hecho para rodar contigo',
    body: 'Traceata graba en segundo plano de Grabar a Terminar, con el GPS siempre activo, para que la línea siga cada curva. Si iOS cierra la app, la grabación continúa desde el último punto guardado. Al seguir una ruta planeada, el aviso de giro y la hora de llegada se quedan en pantalla, y la ruta sigue funcionando sin conexión una vez creada.',
  },
  home: {
    alt: 'La página de la rodada desplazada hasta sus fotos: la moto junto a una barrera de contención sobre un lago, luego estacionada frente a una iglesia rural blanca, y la distancia de la rodada, 209.3 km',
    heading: 'De vuelta en casa, toda la rodada',
    body: 'Abre la rodada y tus fotos ya están en ella, en el orden en que te detuviste: el lago, la iglesia, la última carga de gasolina. Recorre los perfiles de velocidad y altitud para ver cualquier punto de la rodada. Convierte la rodada en un <a href="/trip-video/">video</a> o en una serie de fotos para enviar, o expórtala como GPX.',
  },
};

export default copy;
