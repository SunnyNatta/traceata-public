import type { Faq } from '../../../site';
import type { TripVideoCopy } from './en';

const faqs: Faq[] = [
  {
    q: '¿Cómo convierto mi viaje en un vídeo con mis fotos?',
    a: 'Graba el viaje en Traceata, o impórtalo, y después ábrelo y crea un vídeo del viaje. Traceata elige por ti fotos de ese viaje. Elige el estilo, el formato y la duración, y el vídeo se crea en tu iPhone.',
  },
  {
    q: '¿Necesito una cuenta o tengo que subir mi viaje?',
    a: 'No. Traceata no tiene cuenta ni servidores. Tu ruta y tus fotos se leen en tu iPhone y el vídeo se genera allí, sin subir nada y sin esperas. Tu viaje no se sube a ningún sitio salvo que lo compartas. Las imágenes del mapa vienen de Apple Maps.',
  },
  {
    q: '¿Cómo sabe dónde van mis fotos?',
    a: 'Traceata mira cuándo y dónde se hizo cada foto de tu fototeca y la coloca en la ruta. Sin etiquetar y sin arrastrar nada. Elige fotos para el vídeo y tú puedes decidir cuáles se muestran. Tus fotos se quedan en tu fototeca; Traceata nunca las copia ni las sube.',
  },
  {
    q: '¿Puedo hacer un vídeo de un viaje de hace años?',
    a: 'Sí. Importa el track antiguo como archivo GPX, KML o FIT. Si el archivo tiene horas, las fotos de tu fototeca se unen al viaje por la hora, y el viaje puede convertirse en un vídeo como cualquier otro.',
  },
  {
    q: '¿Puedo convertir un entrenamiento de Apple Health o del Apple Watch en un vídeo de viaje?',
    a: 'Sí. Traceata guarda como viajes los entrenamientos de Apple Health que tienen una ruta GPS, como una ruta a pie, en bici o en kayak, y cualquier viaje puede convertirse en vídeo. La importación desde Apple Health es gratis.',
  },
  {
    q: '¿Qué formatos y duraciones puede tener el vídeo?',
    a: 'Gratis: vertical para historias, 15 segundos, 1080p, con hasta 3 fotos y 3 notas. Con el desbloqueo único: vertical, cuadrado o panorámico, 15, 30 o 60 segundos, hasta 4K o 60 fps, mapas de satélite y hasta 20 fotos.',
  },
  {
    q: '¿Puedo hacer un vídeo de un viaje de varios días?',
    a: 'Sí. Una aventura de varios días graba un viaje de días o semanas como un solo viaje, con las fotos que hiciste por el camino en el mapa, así que todo el recorrido puede convertirse en un solo vídeo.',
  },
  {
    q: '¿Cuánto cuesta?',
    a: 'Traceata se descarga gratis y puedes guardar hasta 5 viajes gratis, para siempre. Los viajes ilimitados y los vídeos de viaje y series de fotos completos llegan con un único pago; el App Store te muestra el precio en tu moneda. Sin suscripción.',
  },
];

const copy: TripVideoCopy = {
  title: 'Vídeo de viaje con tus fotos en el mapa, en tu iPhone | Traceata',
  description:
    'Convierte una ruta a pie, en moto o por carretera en un vídeo: la ruta se dibuja sola y tus fotos aparecen donde las hiciste. En tu iPhone. Sin cuenta.',
  faqs,
  video: {
    name: 'El Salar de Uyuni en Land Cruiser: un vídeo de viaje de Traceata',
    description:
      'Un día de 160 km por el Salar de Uyuni, en Bolivia, reproducido como vídeo: la ruta se dibuja sola en un mapa de satélite y las fotos del viaje aparecen donde se hicieron. Hecho en iPhone con Traceata.',
  },
  og: {
    title: 'Tu viaje en vídeo, con tus fotos donde las hiciste',
    description:
      'La ruta se dibuja sola en el mapa y tus fotos aparecen a lo largo de ella. Hecho en tu iPhone, sin cuenta y sin subir nada.',
  },
  kicker: 'Vídeos de viaje',
  heading: 'Tu viaje en vídeo, con tus fotos donde las hiciste.',
  dek: 'Elige un viaje y Traceata lo convierte en una película corta. La ruta se dibuja sola en el mapa, y tus fotos y notas aparecen en los lugares donde ocurrieron. Todo se hace en tu iPhone, sin subir nada.',
  fine: 'Guarda hasta 5 viajes gratis.',
  example: {
    heading: 'Un ejemplo: un día en el Salar de Uyuni',
    body: '160 km por el salar en un Land Cruiser, del cementerio de trenes a la puesta de sol, convertidos en vídeo en Traceata. Mira cómo aparecen las fotos donde se hicieron mientras la ruta se dibuja sola.',
  },
  how: {
    heading: 'Cómo convertir un viaje en un vídeo',
    steps: [
      {
        title: 'Graba el viaje o tráelo.',
        body: 'Pulsa Grabar y guarda el teléfono, o importa un track antiguo desde un archivo GPX, KML o FIT o un entrenamiento de Apple Health.',
      },
      {
        title: 'Haz fotos como siempre.',
        body: 'Sirve cualquier app de cámara. Traceata las encuentra después según cuándo y dónde las hiciste.',
      },
      {
        title: 'Abre el viaje y crea un vídeo.',
        body: 'Traceata elige las fotos por ti. Un vídeo gratis es vertical y de 15 segundos; el desbloqueo añade el formato cuadrado y el panorámico, 30 y 60 segundos, y mapas de satélite.',
      },
      {
        title: 'Míralo en vista previa y genéralo en tu teléfono.',
        body: 'Sin subir nada y sin esperas, en 1080p, o hasta 4K con el desbloqueo. Después compártelo o guárdalo para ti.',
      },
    ],
    note: '¿Tienes un archivo GPX y no tienes un iPhone a mano? <a href="/gpx-to-video/">Haz un vídeo de viaje sencillo en tu navegador</a>.',
  },
  shape: {
    heading: 'Las fotos se eligen por ti',
    body: 'Sin línea de tiempo que editar ni clips que recortar. Traceata elige fotos del viaje y fija cada una en el lugar donde la hiciste, así que el vídeo sigue el día tal como fue: la salida, las vistas desde la cima, el café de vuelta a casa. Cada foto y cada nota detienen el recorrido un momento, para que se vean. Cambia las fotos si quieres, elige el estilo y la duración, y Traceata hace el resto.',
    more: 'Mira un viaje real, diez años después →',
    alt: 'Fotos seleccionadas, elegidas para ti: vías de tren que cruzan el desierto, un tren oxidado, sal en una mano, un cactus y una fila de banderas, con la indicación Tap to remove, touch and hold to view',
  },
  any: {
    heading: 'Para una ruta a pie, en moto, por carretera o un viaje entero',
    body: 'Todo lo que grabes o importes puede convertirse en vídeo: una ruta a pie por la mañana, una salida en moto, una travesía en kayak, un día de vela o un viaje en coche por todo un país. Una <a href="/blog/multi-day-adventure/">aventura de varios días</a> guarda un viaje de días o semanas como uno solo, así que todo el recorrido se convierte en una sola película. Los tracks antiguos también sirven: tráelos desde <a href="/blog/import-gpx-fit-apple-health/">GPX, FIT o Apple Health</a> y las fotos de ese día encuentran su sitio.',
    alt: 'Ajustes del vídeo: formato 9:16, 1:1 o 16:9, duración de 15, 30 o 60 segundos, calidad 1080p30, 1080p60 o 4K30, y una línea que dice 5 pausas · 6,0 s de tu vídeo de 30 s, sobre los botones Vista previa y Generar',
  },
  private: {
    heading: 'Hecho en tu iPhone, no en el servidor de otro',
    intro:
      'Muchas herramientas de vídeos de rutas funcionan en línea: te registras, subes tu track y tus fotos, y esperas a que te devuelvan el vídeo. Traceata lo hace al revés.',
    table: {
      online: 'Creadores de vídeo en línea',
      traceata: 'Traceata',
      rows: [
        { label: 'Cuenta', online: 'Normalmente obligatoria', traceata: 'Ninguna, nunca' },
        { label: 'Tu track y tus fotos', online: 'Se suben para generar el vídeo', traceata: 'Se quedan en tu iPhone' },
        {
          label: 'Generación',
          online: 'En sus servidores, a veces en cola',
          traceata: 'En tu teléfono, al momento',
        },
        {
          label: 'Precio',
          online: 'A menudo una suscripción',
          traceata: '5 viajes gratis, o paga una vez para tener ilimitados',
        },
      ],
    },
    servers:
      'Traceata no tiene ningún servidor, así que tus viajes no tienen adónde ir. <a href="/private-trip-journal/">Por qué la privacidad importa en un diario de viaje →</a>',
    compare:
      '¿Vienes de otra app? Mira cómo se compara Traceata con <a href="/relive-alternative/">Relive</a>, <a href="/strava-alternative/">Strava</a>, <a href="/rever-alternative/">REVER</a> y <a href="/scenic-alternative/">Scenic</a>.',
  },
  faqHeading: 'Preguntas',
  more: {
    heading: 'Más de Traceata',
    links: [
      {
        href: '/private-trip-journal/',
        title: 'Un diario de viaje privado',
        text: 'Cada viaje guardado como una página, solo en tu teléfono.',
      },
      {
        href: '/blog/multi-day-adventure/',
        title: 'Aventuras de varios días',
        text: 'Un solo viaje para una semana fuera, con poca batería.',
      },
      {
        href: '/blog/import-gpx-fit-apple-health/',
        title: 'Tráete viajes antiguos',
        text: 'GPX, KML, FIT y Apple Health.',
      },
    ],
  },
  cta: 'Gratis en el App Store. Guarda hasta 5 viajes gratis, para siempre.',
};

export default copy;
