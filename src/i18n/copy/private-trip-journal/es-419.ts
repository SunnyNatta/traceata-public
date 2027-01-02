import type { Faq } from '../../../site';
import type { PrivateTripJournalCopy } from './en';

const faqs: Faq[] = [
  {
    q: '¿Hay una app de diario de viaje que funcione sin cuenta?',
    a: 'Sí. Traceata no tiene cuentas de ningún tipo. La abres y llegas a Grabar. No hay nada en qué registrarse, ni correo ni contraseña.',
  },
  {
    q: '¿Dónde se guardan mis viajes?',
    a: 'Solo en tu iPhone, dentro del almacenamiento privado de la app: tracks, notas, títulos, lugares guardados y viajes importados de Apple Health. Traceata no tiene servidores, así que nunca recibe tus viajes. Si respaldas tu iPhone en iCloud o en una computadora, los datos de la app están en ese respaldo como los de cualquier otra app.',
  },
  {
    q: '¿Traceata sube o copia mis fotos?',
    a: 'No. Tus fotos se quedan en tu fototeca. Traceata las lee en su lugar, en tu iPhone, para mostrar las que se tomaron durante un viaje y dónde se tomaron.',
  },
  {
    q: '¿Funciona sin conexión?',
    a: 'La grabación usa el GPS de tu iPhone, y tus viajes, notas y estadísticas viven en el celular, así que no hay cuenta ni servidor al que conectarse. Las imágenes del mapa se cargan desde Apple Maps.',
  },
  {
    q: '¿Puedo registrar un viaje sin acabarme la batería?',
    a: 'Para una caminata, una salida en bici o en kayak, Traceata mantiene el GPS siempre encendido para una ruta detallada. Para un viaje de días o semanas, una Aventura de varios días graba una ruta más aproximada y deja de usar la ubicación mientras te quedas en el mismo sitio. Está pensada para usar alrededor del 5% de batería al día cuando casi no te mueves.',
  },
  {
    q: '¿Puedo volver a sacar mis viajes?',
    a: 'Sí. Traceata usa formatos abiertos: puedes exportar viajes como GPX, KML o FIT, e importar tracks de otras apps, dispositivos y Apple Health. Las exportaciones solo ocurren cuando las tocas.',
  },
  {
    q: '¿Puedo compartir un viaje de todos modos?',
    a: 'Si quieres. Convierte un viaje en un video o una serie de fotos y envíalo a donde quieras. Tu viaje no se sube a menos que lo compartas, y no hay feed ni perfil públicos.',
  },
  {
    q: '¿Cuánto cuesta?',
    a: 'Se descarga gratis y puedes conservar hasta 5 viajes gratis, para siempre. Los viajes ilimitados y los videos de viaje y series de fotos completos vienen con un solo pago; el App Store muestra el precio en tu moneda. Sin suscripción.',
  },
];

const copy: PrivateTripJournalCopy = {
  title: 'Diario de viaje privado y registro GPS para iPhone | Traceata',
  description:
    'Un diario de viaje que solo tú puedes leer: ruta, fotos y notas en tu iPhone. Sin cuenta, sin nube, sin feed. Registra un viaje y hazlo video.',
  faqs,
  video: {
    name: 'Un video de viaje de Traceata',
    description:
      'Un viaje de un diario de viaje privado, reproducido como video: la ruta se dibuja sola y las fotos aparecen donde se tomaron.',
  },
  og: {
    title: 'Un diario de viaje privado: tus viajes, solo en tu iPhone',
    description:
      'Ruta, fotos y notas en una página, sin cuenta, sin nube y sin feed. Convierte cualquier viaje en un video o una serie de fotos.',
  },
  kicker: 'Diario de viaje privado',
  heading: 'Un diario de viaje que solo tú puedes leer.',
  dek: 'Traceata registra por dónde anduviste y guarda cada viaje como una página de diario: la ruta, tus fotos y notas donde ocurrieron, y las cifras. Todo vive en tu iPhone. No hay cuenta, ni nube, ni feed, porque Traceata no tiene ningún servidor.',
  fine: 'Conserva hasta 5 viajes gratis.',
  private: {
    heading: 'Qué significa «privado» aquí',
    intro:
      'Muchas apps dicen privado y quieren decir «perfil privado». Para Traceata significa que no hay nadie del otro lado.',
    points: [
      {
        title: 'Sin cuenta.',
        body: 'Sin correo, sin contraseña, sin pantalla de registro. Abre la app y estás en Grabar.',
      },
      {
        title: 'Sin servidores.',
        body: 'Tus rutas, notas, lugares y entrenamientos importados se guardan solo en tu iPhone. No podemos verlos, venderlos ni perderlos, porque nunca los tenemos.',
      },
      {
        title: 'Sin copias de tus fotos.',
        body: 'Se quedan en tu fototeca y se leen en su lugar para mostrarlas en el viaje.',
      },
      {
        title: 'Sin feed.',
        body: 'Sin seguidores, sin likes, sin perfil público. Comparte un viaje solo cuando tú decidas.',
      },
      {
        title: 'Sin analíticas ni anuncios en la app.',
        body: '<a href="/privacy/">La política de privacidad</a> es corta a propósito.',
      },
    ],
  },
  journal: {
    heading: 'Cada viaje se convierte en una página que volverás a leer',
    body: 'Al terminar, el viaje se convierte en una página de diario: la ruta en un mapa, coloreada según la velocidad, con distancia, tiempo y altitud. Tus fotos y notas están donde ocurrieron, y el día se despliega parada por parada, como un diario. Sin etiquetar nada: Traceata encuentra las fotos según cuándo y dónde las tomaste.',
    more: 'Ve una página de viaje real →',
    alt: 'Una página de viaje leída como un diario: un capítulo de la 1:30 PM con dos personas con los brazos en alto en un salar y 14 fotos más, seguido del siguiente capítulo',
  },
  log: {
    heading: 'También un registro GPS de viajes privado',
    body: 'Senderismo, bici, kayak, auto, vela o mirar por la ventana del tren: toca Grabar y guarda el celular. Traceata sigue registrando en segundo plano, incluso detrás de tu app de navegación. ¿Te vas por más tiempo? Una <a href="/blog/multi-day-adventure/">Aventura de varios días</a> guarda días o semanas como un solo viaje con alrededor del 5% de batería al día mientras te quedas en el mismo sitio. Los tracks anteriores entran desde <a href="/blog/import-gpx-fit-apple-health/">GPX, KML, FIT y Apple Health</a>, y vuelven a salir en los mismos formatos abiertos.',
    alt: 'Grabando de noche: un mapa 3D con un aviso de giro, la hora de llegada y los botones Pausa y Agregar nota',
  },
  share: {
    heading: 'Privado no quiere decir que no puedas compartir',
    body: 'Convierte cualquier viaje en un <a href="/trip-video/">video de viaje</a>, donde la ruta se dibuja sola y tus fotos aparecen donde las tomaste, o en una serie de fotos para un chat de grupo. Ambos se hacen en tu iPhone. Tú decides qué sale de él y a dónde va.',
    alts: [
      'Creando un video de viaje: mapa o satélite, y cuatro fotos del viaje elegidas para ti',
      'Una serie de fotos: una portada en collage con un mapa de la ruta y fotos, y los botones Compartir y Guardar en Fotos',
    ],
  },
  faqHeading: 'Preguntas',
  more: {
    heading: 'Más de Traceata',
    links: [
      { href: '/trip-video/', title: 'Videos de viaje', text: 'Tu ruta y tus fotos en una película corta.' },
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
