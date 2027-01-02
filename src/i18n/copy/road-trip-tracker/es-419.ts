import type { Faq } from '../../../site';
import type { RoadTripTrackerCopy } from './en';

const faqs: Faq[] = [
  {
    q: '¿Cuál es un buen registrador de viajes por carretera para iPhone?',
    a: 'Traceata graba tu viaje por carretera y lo guarda como una página de diario: la ruta en un mapa, las fotos que tomaste donde las tomaste, tus notas y cuánto recorriste. No necesita cuenta y guarda todo en tu iPhone.',
  },
  {
    q: '¿Cómo grabo un viaje por carretera de varios días?',
    a: 'Elige Aventura de varios días y toca Grabar la primera mañana. Graba todo el viaje como uno solo, de pueblo en pueblo, con cerca del 5% de batería al día mientras no te mueves, y alrededor del 15% en un día completo de manejo. Toca Terminar la última noche.',
  },
  {
    q: '¿Y un solo día de manejo con todo detalle?',
    a: 'Elige Automovilismo / Viajes por carretera overland. El GPS se mantiene activo de Grabar a Terminar, para que la línea siga cada curva del camino.',
  },
  {
    q: '¿Mis fotos van a estar en el mapa?',
    a: 'Sí. Las fotos que tomas con cualquier app de cámara aparecen en la ruta donde las tomaste. Se quedan en tu fototeca de Fotos y nunca se suben a internet.',
  },
  {
    q: '¿Puedo convertir el viaje por carretera en un video?',
    a: 'Sí. La ruta se dibuja sola sobre el mapa y tus fotos aparecen donde las tomaste, hecho en tu iPhone. Un video gratis es vertical, de 15 segundos y en 1080p; el desbloqueo agrega formato cuadrado y panorámico, hasta 60 segundos, 4K y mapas satelitales.',
  },
  {
    q: '¿Puedo compartir el viaje sin una cuenta?',
    a: 'Sí. Envía el video o una serie de fotos, una portada y diapositivas hechas con tus fotos, con cualquier app. También puedes exportar la ruta como GPX, KML o FIT. No se comparte nada a menos que tú lo envíes.',
  },
  {
    q: '¿Es gratis?',
    a: 'Puedes conservar hasta 5 viajes gratis, para siempre, y una Aventura de varios días cuenta como uno, sin importar cuántas semanas dure. Un solo pago desbloquea viajes y videos completos ilimitados. Sin suscripción.',
  },
];

const copy: RoadTripTrackerCopy = {
  title: 'Registro y diario de viajes por carretera en iPhone | Traceata',
  description:
    'Graba un viaje por carretera en iPhone, de un día o de varias semanas: tu ruta de pueblo en pueblo, tus fotos donde las tomaste y un video. Sin cuenta.',
  heroAlt:
    'Una página de viaje de Traceata de un recorrido en auto de 122 km por la costa de Montenegro y hasta el lago Skadar, con siete fotos marcadas a lo largo de la ruta',
  og: {
    title: 'Un registrador y diario de viajes por carretera para iPhone',
    description:
      'Tu viaje por carretera en un solo mapa, con tus fotos donde las tomaste y un video para compartir. Sin cuenta.',
  },
  kicker: 'Viajes por carretera',
  h1: 'Tu viaje por carretera en un solo mapa, con cada foto donde la tomaste.',
  dek: 'Graba un día de manejo o un mes en la carretera. Traceata dibuja tu ruta, pone tus fotos a lo largo de ella y la convierte en un video para compartir cuando vuelves a casa. Sin cuenta, y todo se queda en tu iPhone.',
  activityShotAlt:
    'El selector de actividades de Traceata en Motor y deportes motorizados, con Automovilismo y Viajes por carretera overland, Viaje en autobús y Aventura de varios días',
  activitiesIntro: 'Elige en Grabar con cuánto detalle seguir el viaje.',
  activities: [
    {
      name: 'Automovilismo / Viajes por carretera overland',
      detail: 'un día de manejo con todo detalle, desde recorridos por autopista hasta expediciones overland.',
    },
    {
      name: 'Aventura de varios días',
      detail: 'un viaje de días o semanas como uno solo, de pueblo en pueblo, con muy poca batería.',
    },
    { name: 'Mototurismo', detail: 'el mismo viaje por carretera, sobre dos ruedas.' },
  ],
  stepsHeading: 'Así va un viaje por carretera',
  steps: [
    '<b>Planea el día, si quieres.</b> Marca tus paradas en la pestaña Planes y Traceata arma la ruta por carretera con Apple Maps, para seguirla giro a giro.',
    '<b>Toca Grabar y maneja.</b> Pon la ubicación en «Siempre» y deja tu app de mapas en pantalla si usas una. Traceata graba detrás.',
    '<b>Detente para tomar fotos.</b> Tómalas con cualquier app de cámara y agrega una nota para acordarte de la fonda, el mirador o la llanta ponchada.',
    '<b>Toca Terminar al llegar.</b> En una Aventura de varios días, eso es la última noche del viaje.',
    '<b>Compártelo.</b> Haz un <a href="/trip-video/">video</a> o una serie de fotos, y envíalo a quienes iban en el auto.',
  ],
  faqs,
  related: [
    {
      href: '/blog/multi-day-adventure/',
      title: 'Viajes de varios días',
      text: 'Una semana en la carretera como un solo viaje.',
    },
    {
      href: '/blog/salar-de-uyuni-ten-years-later/',
      title: 'Un viaje, diez años después',
      text: 'El Salar de Uyuni, releído en Traceata.',
    },
    { href: '/trip-video/', title: 'Videos de viaje', text: 'Tu ruta y tus fotos como un cortometraje.' },
    { href: '/polarsteps-alternative/', title: 'Si vienes de Polarsteps', text: 'Un diario de viaje sin cuenta.' },
  ],
  video: {
    name: 'Un día en la costa de Montenegro: un video de viaje por carretera hecho con Traceata',
    description:
      'Un recorrido en auto de 122 km desde la costa del Adriático hasta el lago Skadar, en Montenegro: la ruta se dibuja sola en el mapa y las fotos del día aparecen donde se tomaron. Hecho en iPhone con Traceata.',
  },
  example: {
    heading: 'Un día de manejo en Montenegro',
    alt: 'El video del viaje por carretera en Montenegro: la ruta se dibuja sola por la costa y tierra adentro mientras las fotos aparecen donde se tomaron',
    caption:
      'Vertical, 15 segundos de ruta más el título y el mapa final, 1080p en el mapa estándar: los ajustes que usa un video gratis.',
    body: '122 km en auto, desde la costa del Adriático, subiendo por el camino de montaña y bajando hasta el lago Skadar, convertidos en un video en Traceata.',
  },
  page: {
    alt: 'La página del viaje a Montenegro desplazada hasta sus fotos: la costa vista desde el camino de montaña y el auto estacionado en una curva bajo una pared de roca',
    heading: 'El viaje, guardado como una página',
    body: 'De vuelta en casa, todo el viaje por carretera está en un solo mapa, con tus fotos marcadas donde te detuviste. Léelo capítulo a capítulo, parada por parada. Años después, sigue en tu celular, y sigue siendo tuyo.',
    more: { href: '/blog/salar-de-uyuni-ten-years-later/', label: 'Una página de viaje, diez años después →' },
  },
  weeks: {
    alt: 'Compartir como serie de fotos para el viaje a Montenegro: una portada tipo collage con el mapa de la ruta, diapositivas de las fotos de la costa y cinco de las siete fotos elegidas',
    heading: 'Semanas en la carretera, un solo viaje',
    body: 'Una Aventura de varios días graba un viaje largo, de la primera mañana a la última noche, como un solo viaje, y deja de usar la ubicación mientras estás estacionado. Cuando vuelvas a casa, envía una serie de fotos, una portada con la ruta y diapositivas de tus fotos, a todos los que te acompañaron.',
    more: { href: '/blog/multi-day-adventure/', label: 'Cómo grabar un viaje de varios días →' },
  },
};

export default copy;
