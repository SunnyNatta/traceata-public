import type { HomeCopy } from './en';

const copy: HomeCopy = {
  title: 'Traceata: diario de viaje privado para iPhone',
  description:
    'Un diario de viaje privado para iPhone. Registra rutas, guarda fotos y notas, crea videos de viaje. Sin cuenta, sin nube. Hasta cinco viajes gratis.',
  jsonLd: {
    alternateName: 'Traceata: diario de viaje privado',
    description:
      'Un diario de viaje privado para iPhone. Registra cualquier viaje, guarda fotos y notas donde ocurrieron, convierte tus viajes en videos y series de fotos, y sigue una ruta con indicaciones giro a giro. Sin cuenta, sin nube.',
    featureList: [
      'Privado: sin cuenta, sin nube, sin feed',
      'Videos de viaje con tus fotos a lo largo de la ruta',
      'Viajes de varios días con muy poca batería',
      'Importa y exporta GPX, KML y FIT',
      'Importa entrenamientos de Apple Health',
      'Series de fotos para compartir',
      'Planes de ruta con navegación giro a giro',
    ],
    offer:
      'Descarga gratis; conserva hasta 5 viajes gratis, para siempre. Una compra única dentro de la app desbloquea viajes ilimitados.',
  },
  hero: {
    eyebrow: 'Diario de viaje privado para iPhone',
    heading: 'Tu diario de viaje privado.',
    pronunciation: 'Traceata se pronuncia <i>TREI-sa-ta</i>.',
    tagline:
      'Registra tu ruta, guarda tus fotos y notas donde ocurrieron y convierte cada viaje en un video o una serie de fotos. Todo se queda, en privado, en tu iPhone.',
    sub: 'Sin cuenta, sin nube, sin feed. Solo tus viajes, guardados para ti.',
    more: 'Qué hace Traceata →',
  },
  chipsLabel: 'De un vistazo',
  chips: [
    '<b>5 viajes</b> gratis, para siempre',
    '<b>Paga una vez</b> para desbloquear más',
    '<b>Sin</b> suscripción',
    '<b>100%</b> en el dispositivo',
    '<b>Sin</b> cuenta, nunca',
  ],
  get: {
    heading: 'Descarga Traceata',
    status: '<b>Ya disponible en el App Store.</b> Empezar toma un minuto:',
    steps: [
      {
        title: 'Descárgala',
        body: 'Abre el enlace del App Store en tu iPhone, o busca <b>Traceata</b>, y toca Obtener. Es gratis.',
      },
      { title: 'Ábrela', body: 'Sin cuenta ni registro. Se abre directo en Grabar, lista para empezar.' },
      {
        title: 'Permite la ubicación',
        body: 'Toca Grabar y elige <b>Siempre</b>, para que la grabación siga en tu bolsillo o detrás de tu app de navegación.',
      },
    ],
    costHeading: 'Cuánto cuesta',
    cost: 'Se descarga gratis y puedes conservar hasta 5 viajes gratis, para siempre. Borra uno y hay lugar para el siguiente. Sin periodo de prueba, sin cuenta regresiva. ¿Quieres viajes ilimitados, videos de viaje y series de fotos? Paga una sola vez; el App Store muestra el precio en tu moneda. Sin suscripción, y puedes compartirla con tu familia.',
  },
  features: {
    heading: 'Qué incluye',
    items: {
      journal: {
        title: 'Diario de viaje',
        body: 'Cada viaje se convierte en una página con tu ruta, tus fotos y tus notas, justo donde ocurrieron.',
        alt: 'Una página de viaje con la ruta por un salar y las fotos fijadas donde se tomaron',
      },
      video: {
        title: 'Videos de viaje',
        body: 'Mapa, fotos y notas en una película corta, hecha en tu iPhone.',
        alt: 'Creando un video de viaje a partir de un mapa y cuatro fotos',
      },
      photoset: {
        title: 'Series de fotos',
        body: 'Diapositivas y collages para compartir de cualquier viaje.',
        alt: 'La portada de una serie de fotos con un mapa de la ruta y fotos',
      },
      record: {
        title: 'Registra cualquier viaje',
        body: 'Toca Grabar y guarda el celular. También puedes traer viajes anteriores.',
        alt: 'Grabando un viaje en un mapa en vivo',
      },
      plans: {
        title: 'Navega',
        body: 'Sigue una ruta giro a giro, o ábrela en Apple Maps.',
        alt: 'Siguiendo una ruta con un aviso de giro y la hora de llegada',
      },
    },
  },
  blog: { heading: 'Del blog', all: 'Todas las publicaciones →' },
  support: {
    heading: 'Soporte',
    body: 'Preguntas, reportes de errores o sugerencias de funciones.',
    button: 'Escribir a soporte',
  },
};

export default copy;
