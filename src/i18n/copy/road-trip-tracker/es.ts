import type { Faq } from '../../../site';
import type { RoadTripTrackerCopy } from './en';

const faqs: Faq[] = [
  {
    q: '¿Qué app sirve para registrar un viaje por carretera con el iPhone?',
    a: 'Traceata graba tu viaje por carretera y lo guarda como una página de diario: la ruta en un mapa, las fotos que hiciste en el sitio donde las hiciste, tus notas y cuánto recorriste. No necesita cuenta y lo guarda todo en tu iPhone.',
  },
  {
    q: '¿Cómo grabo un viaje por carretera de varios días?',
    a: 'Elige Aventura de varios días y toca Grabar la primera mañana. Graba todo el viaje como uno solo, de pueblo en pueblo, gastando alrededor de un 5 % de batería al día mientras no te mueves y cerca de un 15 % en un día entero de conducción. Toca Terminar la última tarde.',
  },
  {
    q: '¿Y un solo día de conducción con todo detalle?',
    a: 'Elige Automovilismo / Viajes overland. El GPS se queda siempre activo de Grabar a Terminar, para que la línea siga cada curva de la carretera.',
  },
  {
    q: '¿Estarán mis fotos en el mapa?',
    a: 'Sí. Las fotos que hagas con cualquier app de cámara aparecen sobre la ruta donde las hiciste. Se quedan en tu fototeca y nunca se suben.',
  },
  {
    q: '¿Puedo convertir el viaje por carretera en un vídeo?',
    a: 'Sí. La ruta se dibuja sola sobre el mapa y tus fotos aparecen donde las hiciste, creado en tu iPhone. Un vídeo gratis es vertical, de 15 segundos y 1080p; el desbloqueo añade los formatos cuadrado y panorámico, hasta 60 segundos, 4K y mapas de satélite.',
  },
  {
    q: '¿Puedo compartir el viaje sin una cuenta?',
    a: 'Sí. Envía el vídeo o una serie de fotos, una portada y diapositivas hechas con tus fotos, con cualquier app. También puedes exportar la ruta en GPX, KML o FIT. No se comparte nada a menos que lo envíes tú.',
  },
  {
    q: '¿Es gratis?',
    a: 'Puedes guardar hasta 5 viajes gratis, para siempre, y una Aventura de varios días cuenta como uno, dure las semanas que dure. Un único pago desbloquea viajes ilimitados y vídeos completos. Sin suscripción.',
  },
];

const copy: RoadTripTrackerCopy = {
  title: 'Registro y diario de viajes por carretera para iPhone | Traceata',
  description:
    'Graba un viaje por carretera con el iPhone, de un día o de varias semanas: tu ruta de pueblo en pueblo, tus fotos donde las hiciste y un vídeo. Sin cuenta.',
  heroAlt:
    'Una página de viaje de Traceata de un trayecto de 122 km por la costa de Montenegro y hasta el lago Skadar, con siete fotos fijadas a lo largo de la ruta',
  og: {
    title: 'Un registro y diario de viajes por carretera para iPhone',
    description:
      'Tu viaje por carretera en un solo mapa, con tus fotos donde las hiciste y un vídeo para compartir. Sin cuenta.',
  },
  kicker: 'Viajes por carretera',
  h1: 'Tu viaje por carretera en un solo mapa, con cada foto donde la hiciste.',
  dek: 'Graba un día de conducción o un mes en la carretera. Traceata dibuja tu ruta, coloca tus fotos a lo largo de ella y la convierte en un vídeo para compartir cuando vuelvas a casa. Sin cuenta, y todo se queda en tu iPhone.',
  activityShotAlt:
    'El selector de actividades de Traceata en Motor y deportes de motor, con Automovilismo / Viajes overland, Viaje en autobús y Aventura de varios días',
  activitiesIntro: 'Elige en Grabar con cuánto detalle quieres seguir el viaje.',
  activities: [
    {
      name: 'Automovilismo / Viajes overland',
      detail: 'un día de conducción con todo detalle, de la autopista al overlanding.',
    },
    {
      name: 'Aventura de varios días',
      detail: 'un viaje de días o semanas como uno solo, de pueblo en pueblo, con muy poca batería.',
    },
    { name: 'Moto turismo', detail: 'el mismo viaje por carretera, sobre dos ruedas.' },
  ],
  stepsHeading: 'Cómo va un viaje por carretera',
  steps: [
    '<b>Planifica el día, si quieres.</b> Marca tus paradas en la pestaña Planes y Traceata crea la ruta por carretera con Apple Maps, para seguirla giro a giro.',
    '<b>Toca Grabar y conduce.</b> Pon la ubicación en «Siempre» y deja tu app de mapas en pantalla si usas una. Traceata graba detrás.',
    '<b>Para a hacer fotos.</b> Hazlas con cualquier app de cámara y añade una nota para recordar el restaurante de carretera, el mirador o el pinchazo.',
    '<b>Toca Terminar al llegar.</b> En una Aventura de varios días, eso es la última tarde del viaje.',
    '<b>Compártelo.</b> Haz un <a href="/trip-video/">vídeo</a> o una serie de fotos y envíalo a quienes iban en el coche.',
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
    { href: '/trip-video/', title: 'Vídeos de viaje', text: 'Tu ruta y tus fotos en una película corta.' },
    { href: '/polarsteps-alternative/', title: 'Si vienes de Polarsteps', text: 'Un diario de viaje sin cuenta.' },
  ],
  video: {
    name: 'Un día en la costa de Montenegro: un vídeo de viaje por carretera hecho con Traceata',
    description:
      'Un trayecto de 122 km desde la costa del Adriático hasta el lago Skadar, en Montenegro: la ruta se dibuja sola en el mapa y las fotos del día aparecen donde se hicieron. Hecho en el iPhone con Traceata.',
  },
  example: {
    heading: 'Un día de conducción en Montenegro',
    alt: 'El vídeo del viaje por carretera en Montenegro: la ruta se dibuja sola a lo largo de la costa y hacia el interior mientras las fotos aparecen donde se hicieron',
    caption:
      'Vertical, 15 segundos de ruta más el título y el mapa final, 1080p con el mapa estándar: los ajustes de un vídeo gratis.',
    body: '122 km en coche, de la costa del Adriático por la carretera de montaña y de bajada hasta el lago Skadar, convertidos en un vídeo en Traceata.',
  },
  page: {
    alt: 'La página del viaje por Montenegro desplazada hasta sus fotos: la costa vista desde la carretera de montaña y el coche aparcado en una curva bajo una pared de roca',
    heading: 'El viaje, guardado como una página',
    body: 'De vuelta en casa, todo el viaje por carretera está en un solo mapa, con tus fotos fijadas donde paraste. Léelo capítulo a capítulo, parada a parada. Años después, sigue en tu móvil, y sigue siendo tuyo.',
    more: { href: '/blog/salar-de-uyuni-ten-years-later/', label: 'Una página de viaje, diez años después →' },
  },
  weeks: {
    alt: 'Compartir como serie de fotos para el viaje por Montenegro: una portada tipo collage con el mapa de la ruta, diapositivas de las fotos de la costa y cinco de las siete fotos elegidas',
    heading: 'Semanas en la carretera, un solo viaje',
    body: 'Una Aventura de varios días graba un viaje largo, de la primera mañana a la última tarde, como un solo viaje, y deja de usar la ubicación mientras estás aparcado. Cuando vuelvas a casa, envía una serie de fotos, una portada con la ruta y diapositivas de tus fotos, a todos los que te acompañaron.',
    more: { href: '/blog/multi-day-adventure/', label: 'Cómo grabar un viaje de varios días →' },
  },
};

export default copy;
