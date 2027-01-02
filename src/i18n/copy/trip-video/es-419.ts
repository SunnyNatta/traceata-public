import type { Faq } from '../../../site';
import type { TripVideoCopy } from './en';

const faqs: Faq[] = [
  {
    q: '¿Cómo convierto mi viaje en un video con mis fotos?',
    a: 'Graba el viaje en Traceata, o impórtalo, y luego ábrelo y crea un video del viaje. Traceata elige fotos de ese viaje por ti. Elige el estilo, el formato y la duración, y el video se hace en tu iPhone.',
  },
  {
    q: '¿Necesito una cuenta o tengo que subir mi viaje?',
    a: 'No. Traceata no tiene cuenta ni servidores. Tu ruta y tus fotos se leen en tu iPhone y el video se genera ahí, sin subir nada y sin esperar en fila. Tu viaje no se sube a menos que lo compartas. Las imágenes del mapa vienen de Apple Maps.',
  },
  {
    q: '¿Cómo sabe dónde van mis fotos?',
    a: 'Traceata mira cuándo y dónde se tomó cada foto de tu fototeca y la coloca en la ruta. Sin etiquetar y sin arrastrar. Elige fotos para el video, y tú puedes decidir cuáles mostrar. Tus fotos se quedan en tu fototeca; Traceata nunca las copia ni las sube.',
  },
  {
    q: '¿Puedo hacer un video de un viaje que hice hace años?',
    a: 'Sí. Importa el track anterior como archivo GPX, KML o FIT. Si el archivo tiene horas, las fotos de tu fototeca se unen al viaje por la hora, y el viaje puede convertirse en un video como cualquier otro.',
  },
  {
    q: '¿Puedo convertir un entrenamiento de Apple Health o del Apple Watch en un video de viaje?',
    a: 'Sí. Traceata guarda como viajes los entrenamientos de Apple Health que tienen una ruta GPS, como una caminata, una salida en bici o en kayak, y cualquier viaje puede convertirse en un video. Importar desde Apple Health es gratis.',
  },
  {
    q: '¿Qué formatos y duraciones puede tener el video?',
    a: 'Gratis: vertical para historias, 15 segundos, 1080p, con hasta 3 fotos y 3 notas. Con el desbloqueo único: vertical, cuadrado o panorámico, 15, 30 o 60 segundos, hasta 4K o 60 fps, mapas de satélite y hasta 20 fotos.',
  },
  {
    q: '¿Puedo hacer un video de un viaje de varios días?',
    a: 'Sí. Una Aventura de varios días graba un viaje de días o semanas como un solo viaje, con las fotos que tomaste en el camino sobre el mapa, así que todo el recorrido puede convertirse en un solo video.',
  },
  {
    q: '¿Cuánto cuesta?',
    a: 'Traceata se descarga gratis y puedes conservar hasta 5 viajes gratis, para siempre. Los viajes ilimitados y los videos de viaje y series de fotos completos vienen con un solo pago; el App Store muestra el precio en tu moneda. Sin suscripción.',
  },
];

const copy: TripVideoCopy = {
  title: 'Video de viaje con tus fotos en el mapa, en tu iPhone | Traceata',
  description:
    'Convierte una caminata, una salida en moto o un viaje por carretera en un video: la ruta se dibuja sola y tus fotos aparecen donde las tomaste.',
  faqs,
  video: {
    name: 'El Salar de Uyuni en Land Cruiser: un video de viaje de Traceata',
    description:
      'Un día de 160 km por el Salar de Uyuni, en Bolivia, reproducido como video: la ruta se dibuja sola sobre un mapa satelital y las fotos del viaje aparecen donde se tomaron. Hecho en iPhone con Traceata.',
  },
  og: {
    title: 'Tu viaje como video, con tus fotos donde las tomaste',
    description:
      'La ruta se dibuja sola en el mapa y tus fotos aparecen a lo largo de ella. Hecho en tu iPhone, sin cuenta y sin subir nada.',
  },
  kicker: 'Videos de viaje',
  heading: 'Tu viaje como video, con tus fotos donde las tomaste.',
  dek: 'Elige un viaje y Traceata lo convierte en una película corta. La ruta se dibuja sola en el mapa, y tus fotos y notas aparecen en los lugares donde ocurrieron. Todo se hace en tu iPhone, sin nada que subir.',
  fine: 'Conserva hasta 5 viajes gratis.',
  example: {
    heading: 'Un ejemplo: un día en el Salar de Uyuni',
    body: '160 km por el salar en una Land Cruiser, del cementerio de trenes al atardecer, convertidos en video en Traceata. Mira cómo las fotos aparecen donde se tomaron mientras la ruta se dibuja sola.',
  },
  how: {
    heading: 'Cómo convertir un viaje en un video',
    steps: [
      {
        title: 'Graba el viaje, o tráelo.',
        body: 'Toca Grabar y guarda el celular, o importa un track anterior desde un archivo GPX, KML o FIT o un entrenamiento de Apple Health.',
      },
      {
        title: 'Toma fotos como siempre.',
        body: 'Sirve cualquier app de cámara. Traceata las encuentra después según cuándo y dónde las tomaste.',
      },
      {
        title: 'Abre el viaje y crea un video.',
        body: 'Traceata elige las fotos por ti. Un video gratis es vertical y de 15 segundos; el desbloqueo agrega cuadrado y panorámico, 30 y 60 segundos, y mapas de satélite.',
      },
      {
        title: 'Mira la vista previa y luego genéralo en tu celular.',
        body: 'Sin subir nada y sin esperar en fila, en 1080p, o hasta 4K con el desbloqueo. Luego compártelo, o quédatelo para ti.',
      },
    ],
    note: '¿Tienes un archivo GPX y no tienes el iPhone a mano? <a href="/gpx-to-video/">Haz un video de viaje sencillo en tu navegador</a>.',
  },
  shape: {
    heading: 'Las fotos se eligen por ti',
    body: 'Sin línea de tiempo que editar y sin clips que recortar. Traceata elige fotos del viaje y fija cada una en el lugar donde la tomaste, así que el video sigue el día tal como pasó: la salida, la vista desde la cima, el café de camino a casa. Cada foto y nota detiene el recorrido un momento, para que se vea. Cambia las fotos si quieres, elige el estilo y la duración, y Traceata hace el resto.',
    more: 'Ve un viaje real, diez años después →',
    alt: 'Fotos seleccionadas, elegidas para ti: vías de tren que cruzan el desierto, un tren oxidado, sal en una mano, un cactus y una fila de banderas, con la indicación Tap to remove, touch and hold to view',
  },
  any: {
    heading: 'Para una caminata, una salida en moto, un viaje por carretera o un recorrido entero',
    body: 'Todo lo que grabes o importes puede convertirse en un video: una caminata por la mañana, una salida en moto, una salida en kayak, un día de vela o un viaje en auto de un extremo a otro de un país. Una <a href="/blog/multi-day-adventure/">Aventura de varios días</a> guarda un viaje de días o semanas como uno solo, así que todo el recorrido se convierte en una sola película. Los tracks anteriores también sirven: tráelos desde <a href="/blog/import-gpx-fit-apple-health/">GPX, FIT o Apple Health</a> y las fotos de ese día encuentran su lugar.',
    alt: 'Ajustes del video: formato 9:16, 1:1 o 16:9, duración de 15, 30 o 60 segundos, calidad 1080p30, 1080p60 o 4K30, y una línea que dice 5 pausas, 6,0 s de tu video de 30 s, sobre los botones Vista previa y Generar',
  },
  private: {
    heading: 'Hecho en tu iPhone, no en el servidor de alguien más',
    intro:
      'Muchas herramientas de videos de ruta funcionan en línea: te registras, subes tu track y tus fotos, y esperas a que vuelva el video. Traceata lo hace al revés.',
    table: {
      online: 'Creadores de video en línea',
      traceata: 'Traceata',
      rows: [
        { label: 'Cuenta', online: 'Casi siempre se necesita', traceata: 'Ninguna, nunca' },
        { label: 'Tu track y tus fotos', online: 'Se suben para generarlo', traceata: 'Se quedan en tu iPhone' },
        {
          label: 'Generación',
          online: 'En sus servidores, a veces en una fila de espera',
          traceata: 'En tu celular, al instante',
        },
        {
          label: 'Precio',
          online: 'A menudo una suscripción',
          traceata: '5 viajes gratis, o un solo pago para ilimitados',
        },
      ],
    },
    servers:
      'Traceata no tiene ningún servidor, así que tus viajes no tienen a dónde ir. <a href="/private-trip-journal/">Por qué la privacidad importa en un diario de viaje →</a>',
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
        text: 'Cada viaje guardado como una página, solo en tu celular.',
      },
      {
        href: '/blog/multi-day-adventure/',
        title: 'Aventuras de varios días',
        text: 'Un solo viaje para una semana fuera, con poca batería.',
      },
      {
        href: '/blog/import-gpx-fit-apple-health/',
        title: 'Trae viajes anteriores',
        text: 'GPX, KML, FIT y Apple Health.',
      },
    ],
  },
  cta: 'Gratis en el App Store. Conserva hasta 5 viajes gratis, para siempre.',
};

export default copy;
