import type { Faq } from '../../../site';
import type { PrivateTripJournalCopy } from './en';

const faqs: Faq[] = [
  {
    q: '¿Hay alguna app de diario de viaje que funcione sin cuenta?',
    a: 'Sí. Traceata no tiene cuentas. La abres y llegas a Grabar. No hay nada en lo que registrarse, ni correo ni contraseña.',
  },
  {
    q: '¿Dónde se guardan mis viajes?',
    a: 'Solo en tu iPhone, en el almacenamiento privado de la app: tracks, notas, títulos, lugares guardados y viajes importados de Apple Health. Traceata no tiene servidores, así que nunca recibe tus viajes. Si haces una copia de seguridad de tu iPhone en iCloud o en un ordenador, los datos de la app están en esa copia, como los de cualquier otra app.',
  },
  {
    q: '¿Traceata sube o copia mis fotos?',
    a: 'No. Tus fotos se quedan en tu fototeca. Traceata las lee en su sitio, en tu iPhone, para mostrar las que hiciste durante un viaje y dónde las hiciste.',
  },
  {
    q: '¿Funciona sin conexión?',
    a: 'La grabación usa el GPS de tu iPhone, y tus viajes, notas y estadísticas están en el teléfono, así que no hay ninguna cuenta ni servidor al que conectarse. Las imágenes del mapa se cargan desde Apple Maps.',
  },
  {
    q: '¿Puedo registrar un viaje sin agotar la batería?',
    a: 'Para una ruta a pie, en bici o en kayak, Traceata mantiene el GPS siempre activo para tener una ruta detallada. Para un viaje de días o semanas, una aventura de varios días graba una ruta más aproximada y deja de usar la ubicación mientras te quedas en el mismo sitio. Está pensada para gastar alrededor de un 5 % de batería al día cuando pasas la mayor parte del tiempo en el mismo sitio.',
  },
  {
    q: '¿Puedo volver a sacar mis viajes?',
    a: 'Sí. Traceata usa formatos abiertos: puedes exportar los viajes como GPX, KML o FIT, e importar tracks de otras apps, dispositivos y Apple Health. Las exportaciones solo se hacen cuando las tocas.',
  },
  {
    q: '¿Puedo seguir compartiendo un viaje?',
    a: 'Si quieres, sí. Convierte un viaje en un vídeo o en una serie de fotos y envíalo adonde quieras. Tu viaje no se sube a ningún sitio salvo que lo compartas, y no hay feed público ni perfil.',
  },
  {
    q: '¿Cuánto cuesta?',
    a: 'La descarga es gratis y puedes guardar hasta 5 viajes gratis, para siempre. Los viajes ilimitados y los vídeos de viaje y series de fotos completos llegan con un único pago; el App Store te muestra el precio en tu moneda. Sin suscripción.',
  },
];

const copy: PrivateTripJournalCopy = {
  title: 'Diario de viaje privado y registro GPS para iPhone | Traceata',
  description:
    'Un diario de viaje que solo tú puedes leer: ruta, fotos y notas guardadas en tu iPhone. Sin cuenta ni nube ni feed. Registra cualquier viaje y hazlo vídeo.',
  faqs,
  video: {
    name: 'Un vídeo de viaje de Traceata',
    description:
      'Un viaje de un diario de viaje privado, reproducido como vídeo: la ruta se dibuja sola y las fotos aparecen donde se hicieron.',
  },
  og: {
    title: 'Un diario de viaje privado: tus viajes, solo en tu iPhone',
    description:
      'Ruta, fotos y notas en una página, sin cuenta, sin nube y sin feed. Convierte cualquier viaje en un vídeo o una serie de fotos.',
  },
  kicker: 'Diario de viaje privado',
  heading: 'Un diario de viaje que solo tú puedes leer.',
  dek: 'Traceata registra por dónde has ido y guarda cada viaje como una página de diario: la ruta, tus fotos y notas donde ocurrieron, y las cifras. Todo vive en tu iPhone. No hay cuenta, ni nube, ni feed, porque Traceata no tiene ningún servidor.',
  fine: 'Guarda hasta 5 viajes gratis.',
  private: {
    heading: 'Qué significa «privado» aquí',
    intro:
      'Muchas apps dicen privado y quieren decir «perfil privado». Traceata quiere decir que no hay nadie al otro lado.',
    points: [
      {
        title: 'Sin cuenta.',
        body: 'Sin correo, sin contraseña, sin pantalla de registro. Abres la app y estás en Grabar.',
      },
      {
        title: 'Sin servidores.',
        body: 'Tus rutas, notas, lugares y entrenamientos importados se guardan solo en tu iPhone. No podemos verlos, venderlos ni perderlos, porque nunca los tenemos.',
      },
      {
        title: 'Sin copias de tus fotos.',
        body: 'Se quedan en tu fototeca y se leen en su sitio para mostrarlas en el viaje.',
      },
      {
        title: 'Sin feed.',
        body: 'Sin seguidores, sin «me gusta» y sin perfil público. Comparte un viaje solo cuando tú quieras.',
      },
      {
        title: 'Sin analíticas ni anuncios en la app.',
        body: '<a href="/privacy/">La política de privacidad</a> es breve a propósito.',
      },
    ],
  },
  journal: {
    heading: 'Cada viaje se convierte en una página que releerás',
    body: 'Cuando terminas, el viaje se convierte en una página de diario: la ruta en un mapa, coloreada según la velocidad, con distancia, tiempo y altitud. Tus fotos y notas están donde ocurrieron, y el día se despliega parada a parada, como un diario. Sin etiquetar nada: Traceata encuentra las fotos según cuándo y dónde las hiciste.',
    more: 'Mira una página de viaje real →',
    alt: 'Una página de viaje leída como un diario: un capítulo de la 1:30 PM con dos personas con los brazos en alto en un salar y 14 fotos más, seguido del siguiente capítulo',
  },
  log: {
    heading: 'También un registrador GPS de viajes privado',
    body: 'Senderismo, moto, kayak, coche, vela o mirar por la ventanilla del tren: pulsa Grabar y guarda el teléfono. Traceata sigue registrando en segundo plano, incluso detrás de tu app de navegación. ¿Te vas por más tiempo? Una <a href="/blog/multi-day-adventure/">aventura de varios días</a> guarda días o semanas como un solo viaje con alrededor de un 5 % de batería al día mientras te quedas en el mismo sitio. Los tracks antiguos entran desde <a href="/blog/import-gpx-fit-apple-health/">GPX, KML, FIT y Apple Health</a>, y vuelven a salir en los mismos formatos abiertos.',
    alt: 'Grabando de noche: un mapa 3D con un aviso de giro, la hora de llegada y los botones Pausa y Añadir nota',
  },
  share: {
    heading: 'Privado no significa que no puedas compartir',
    body: 'Convierte cualquier viaje en un <a href="/trip-video/">vídeo de viaje</a>, en el que la ruta se dibuja sola y tus fotos aparecen donde las hiciste, o en una serie de fotos para un chat de grupo. Ambos se crean en tu iPhone. Tú decides qué sale de él y adónde va.',
    alts: [
      'Creando un vídeo de viaje: mapa o satélite, y cuatro fotos del viaje elegidas para ti',
      'Una serie de fotos: una portada en collage con un mapa de la ruta y fotos, y los botones Compartir y Guardar en Fotos',
    ],
  },
  faqHeading: 'Preguntas',
  more: {
    heading: 'Más de Traceata',
    links: [
      { href: '/trip-video/', title: 'Vídeos de viaje', text: 'Tu ruta y tus fotos en una película corta.' },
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
