// Words of the "Polarsteps alternative" page in Latin American Spanish. Names of apps and services stay as they are.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { PolarstepsAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: '¿Hay una alternativa a Polarsteps sin cuenta?',
    a: 'Traceata lleva un diario de viaje sin ninguna cuenta. No tiene servidores, seguidores ni perfil público: tus viajes, fotos y notas se quedan en tu iPhone a menos que se los envíes a alguien.',
  },
  {
    q: '¿Puedo exportar un viaje de Polarsteps como GPX?',
    a: 'El centro de ayuda de Polarsteps no menciona GPX. Su descarga de datos contiene tus fotos y archivos JSON, incluidas tus ubicaciones y el texto de tus pasos.',
  },
  {
    q: '¿Puedo pasar mis viajes de Polarsteps a Traceata?',
    a: 'No directamente. Traceata abre archivos GPX, KML y FIT, y Polarsteps te da JSON. Si también grabaste el viaje con un reloj u otra app, importa ese track, y las fotos de tu fototeca se suman según la hora en que se tomaron.',
  },
  {
    q: '¿Mi familia puede seguir mi viaje en vivo en Traceata?',
    a: 'No. Traceata no comparte en vivo. Puedes enviar un video, postales o una serie de fotos durante el viaje con cualquier app. Si en casa quieren seguir tu mapa mientras avanzas, Polarsteps lo hace bien.',
  },
  {
    q: '¿Traceata puede grabar un viaje de varias semanas?',
    a: 'Sí. Elige Aventura de varios días y toca Grabar el primer día. Graba todo el viaje como uno solo, y está pensada para usar cerca del 5% de batería al día cuando casi no te mueves. Cuenta como un solo viaje.',
  },
  {
    q: '¿Puedo hacer un libro de mi viaje?',
    a: 'En PDF, sí. Agrupa los viajes de unas vacaciones en un solo viaje, léelo como un libro en la app y compártelo en PDF con uno de cinco estilos, gratis. Traceata no imprime ni envía libros. Polarsteps vende Travel Books impresos.',
  },
  {
    q: '¿Traceata cuesta dinero?',
    a: 'Traceata se descarga gratis y puedes conservar hasta 5 viajes gratis, para siempre. Un solo pago desbloquea viajes ilimitados y videos completos. No hay suscripción, y es solo para iPhone.',
  },
];

const copy: PolarstepsAlternativeCopy = {
  title: 'Alternativa a Polarsteps: diario de viaje privado | Traceata',
  description:
    '¿Buscas una alternativa privada a Polarsteps? Traceata guarda tu diario de viaje en tu iPhone: ruta, fotos, notas y libros PDF. Sin cuenta ni seguidores.',
  og: {
    title: 'Una alternativa privada a Polarsteps: tus viajes, guardados en tu iPhone',
    description: 'Un diario de viaje sin cuenta y sin seguidores. Tu ruta, tus fotos y tus notas, en tu celular.',
  },
  kicker: 'Alternativa a Polarsteps',
  h1: 'Una alternativa privada a Polarsteps para los viajes que guardas para ti.',
  dek: 'Traceata graba tu viaje y lo convierte en un diario: la ruta, tus fotos donde las tomaste y tus notas. No hay cuenta, ni seguidores, ni perfil, y todo se queda en tu iPhone.',
  checked: 'diciembre de 2026',
  strengths: [
    'Amigos y familia que siguen tu viaje mientras ocurre, incluso sin cuenta.',
    'Travel Books impresos en tapa dura, enviados a tu casa.',
    'Viajar en grupo: varias personas que agregan contenido a un mismo viaje.',
    'Planificación: un planificador de itinerarios e ideas de otros viajeros.',
    'Una app para Android y un sitio web, con tus viajes en ambos.',
  ],
  rows: [
    {
      label: 'Cuenta',
      other: 'Una cuenta de Polarsteps; Polarsteps guarda tus viajes',
      traceata: 'Ninguna, nunca',
    },
    {
      label: 'Quién ve tus viajes',
      other:
        'Solo yo, Seguidores o Todos, por viaje. Los viajes nuevos empiezan como Seguidores, y tú apruebas quién te sigue',
      traceata: 'Solo tú. No se comparte nada a menos que tú lo envíes',
    },
    {
      label: 'Perfil público',
      other: 'Otros pueden encontrar tu nombre, tu foto, tu ciudad y tu país; se permite un seudónimo',
      traceata: 'Ninguno',
    },
    {
      label: 'Datos vinculados a ti (detalles de privacidad del App Store)',
      other:
        'Compras, información financiera, ubicación, información de contacto, contactos, fotos y videos, historial de búsqueda, identificadores, uso y diagnóstico',
      traceata: 'Ninguno: Traceata no tiene servidores y no recopila nada',
    },
    {
      label: 'Datos usados para rastrearte (detalles de privacidad del App Store)',
      other: 'Compras, identificadores y datos de uso',
      traceata: 'Ninguno',
    },
    {
      label: 'Cómo se graba la ruta',
      other: 'En iPhone, sobre todo con señales de Wi-Fi y de la red celular, con cerca del 4% de batería al día',
      traceata:
        'GPS completo para una caminata, una rodada o un recorrido en auto; una ruta más ligera y aproximada en una Aventura de varios días, cerca del 5% al día cuando casi no te mueves',
    },
    {
      label: 'Exportación',
      other: 'Tus fotos y archivos JSON, mediante un enlace por correo',
      traceata: 'GPX, KML o FIT desde la app, y un respaldo completo en un archivo que tú conservas',
    },
    {
      label: 'Libros',
      other: 'Travel Books impresos, que se venden por libro',
      traceata: 'Libros PDF en cinco estilos, gratis',
    },
    {
      label: 'Precio',
      other: 'Gratis, con una suscripción Plus opcional para mapas 3D, estadísticas adicionales y más',
      traceata: 'Conserva 5 viajes gratis, o paga una sola vez',
    },
  ],
  moveHeading: 'Lo que puedes traer de Polarsteps',
  moveSteps: [
    '<b>Primero guarda una copia de tus datos.</b> En Polarsteps, abre Ajustes, luego Cuenta, y toca Descargar mis datos. Recibes un correo con un enlace a tus fotos, tus ubicaciones y el texto de tus pasos. Vale la pena tenerla, decidas lo que decidas.',
    '<b>Conoce el límite.</b> Las ubicaciones están en un archivo JSON, y Traceata no abre JSON. Importa GPX, KML y FIT, así que un viaje de Polarsteps no puede pasar directamente.',
    '<b>Usa otro track si lo tienes.</b> Un reloj, una ciclocomputadora u otra app pueden haber grabado los mismos días. Importa ese archivo, o el entrenamiento de Apple Health, y las fotos que tomaste en ese momento se suman en el mapa. <a href="/blog/import-gpx-fit-apple-health/">Más sobre importar</a>.',
    '<b>O empieza con el próximo viaje.</b> Deja los anteriores donde están y graba el siguiente en Traceata. <a href="/blog/multi-day-adventure/">Cómo grabar un viaje de varios días</a>.',
  ],
  faqs,
  sources: [
    {
      label: 'Ayuda de Polarsteps: exportar una copia de mis datos',
      url: 'https://support.polarsteps.com/hc/en-us/articles/24266264821138-How-can-I-export-a-copy-of-my-data',
    },
    {
      label: 'Ayuda de Polarsteps: quién puede ver mi ubicación',
      url: 'https://support.polarsteps.com/hc/en-us/articles/38644843536018-Who-can-see-my-location-on-Polarsteps',
    },
    {
      label: 'Ayuda de Polarsteps: qué partes de mi perfil son públicas',
      url: 'https://support.polarsteps.com/hc/en-us/articles/38224904688786-Which-parts-of-my-profile-can-other-people-see-publicly',
    },
    {
      label: 'Ayuda de Polarsteps: cómo funciona el Travel Tracker',
      url: 'https://support.polarsteps.com/hc/en-us/articles/24266585115026-How-does-the-Travel-Tracker-work-Does-it-use-GPS',
    },
    {
      label: 'Ayuda de Polarsteps: cuánta batería usa la app',
      url: 'https://support.polarsteps.com/hc/en-us/articles/24268094419474-How-much-battery-does-the-app-use',
    },
    {
      label: 'Ayuda de Polarsteps: ¿Polarsteps es gratis?',
      url: 'https://support.polarsteps.com/hc/en-us/articles/29003435822866-Is-Polarsteps-free',
    },
    {
      label: 'Polarsteps en el App Store, incluida la privacidad de la app',
      url: 'https://apps.apple.com/us/app/polarsteps/id947925763',
    },
  ],
  features: {
    journal: {
      alt: 'Una página de viaje leída como un diario: un capítulo con dos personas con los brazos en alto en un salar y 14 fotos más',
      heading: 'Escrito para ti, no para seguidores',
      paragraphs: [
        'Cada viaje es una página que puedes volver a leer años después: la ruta en un mapa, las fotos colocadas donde las tomaste y tus notas. Tus fotos se quedan en tu fototeca de Fotos; Traceata las lee ahí y nunca las sube.',
      ],
      more: '<a href="/private-trip-journal/">Qué significa privado en Traceata →</a>',
    },
    book: {
      alt: 'Una página del PDF de un viaje con el estilo Álbum de fotos: una foto grande que llega a los bordes de la página sobre un capítulo y un pequeño mapa',
      heading: 'Un libro de todo el viaje',
      paragraphs: [
        'Agrupa en un solo viaje los viajes que van juntos y léelo como un libro, con portada, mapa y una parte para cada viaje. Compártelo en PDF con cinco estilos: álbum de fotos, libro de relatos, revista, atlas o álbum de recortes. Los cinco son gratis. <a href="/blog/traceata-1-4-journeys-pdf-looks-postcards/">Mira los cinco estilos →</a>',
      ],
    },
  },
};

export default copy;
