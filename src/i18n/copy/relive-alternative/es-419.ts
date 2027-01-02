// Words of the "Relive alternative" page in Latin American Spanish. Names of apps and services stay as they are.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { ReliveAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: '¿Hay una alternativa a Relive que funcione sin cuenta?',
    a: 'Traceata hace videos de viaje con tus fotos y no necesita ninguna cuenta. No tiene servidores: tus viajes y tus fotos se quedan en tu iPhone, y el video se genera ahí.',
  },
  {
    q: '¿Hay una alternativa a Relive sin suscripción?',
    a: 'Traceata no tiene suscripción. Puedes conservar hasta 5 viajes gratis; un solo pago desbloquea viajes ilimitados y videos completos: todos los formatos, hasta 60 segundos, 4K o 60 fps, mapas satelitales y hasta 20 fotos.',
  },
  {
    q: '¿En qué se diferencia un video de Traceata de uno de Relive?',
    a: 'Los dos muestran tu ruta con fotos a lo largo de ella. Los videos de Relive son en 3D y, con Relive Plus, pueden llevar música y clips de video. Los videos de Traceata no tienen música; colocan tus fotos y notas en los lugares donde las tomaste, y se hacen en tu iPhone, sin nada que subir.',
  },
  {
    q: '¿Cuántas fotos puede tener un video gratis?',
    a: 'En Traceata, un video gratis muestra hasta 3 fotos y 3 notas, y el desbloqueo lo amplía a 20 fotos. El centro de ayuda de Relive dice que su versión gratuita permite hasta 10 fotos y clips, y Relive Plus hasta 100.',
  },
  {
    q: '¿Puedo pasar mis actividades de Relive a Traceata?',
    a: 'Sí, como archivos GPX. El centro de ayuda de Relive indica ir a relive.com/settings/my-data y hacer clic en Download GPX. Luego importa los archivos en Traceata. Si tus actividades venían de Apple Health o de un Garmin, también puedes traerlas directamente desde ahí.',
  },
  {
    q: '¿Traceata importa automáticamente desde Garmin, Suunto o Polar como Relive?',
    a: 'No. Traceata importa entrenamientos de Apple Health, automáticamente si lo activas, y abre archivos GPX, KML y FIT, como los archivos FIT que generan los relojes y ciclocomputadoras Garmin. No se conecta a cuentas de Garmin Connect, Suunto ni Polar.',
  },
  {
    q: '¿Traceata está en Android?',
    a: 'No. Traceata es solo para iPhone.',
  },
];

const copy: ReliveAlternativeCopy = {
  title: 'Alternativa a Relive: videos privados, sin cuenta | Traceata',
  description:
    '¿Buscas una alternativa a Relive? Traceata convierte caminatas, rodadas y viajes en videos con tus fotos, hechos en tu iPhone. Sin cuenta ni suscripción.',
  og: {
    title: 'Una alternativa privada a Relive: videos de viaje hechos en tu iPhone',
    description:
      'Tu ruta se dibuja sola y tus fotos aparecen donde las tomaste. Sin cuenta, sin suscripción y sin subir nada.',
  },
  kicker: 'Alternativa a Relive',
  h1: 'Una alternativa privada a Relive: tus viajes en video, hechos en tu iPhone.',
  dek: 'Traceata convierte una caminata, una rodada o un viaje por carretera en un video corto: la ruta se dibuja sola sobre el mapa y tus fotos aparecen donde las tomaste. No hay cuenta ni suscripción, y el video se hace en tu celular, sin nada que subir.',
  checked: 'diciembre de 2026',
  strengths: [
    'Videos en 3D, con música y clips de video (Relive Plus).',
    'Más fotos en un video gratis: hasta 10 fotos y clips, frente a las 3 de Traceata.',
    'Importación automática desde Garmin Connect, Suunto, Polar y otros servicios.',
    'Una app para Android.',
  ],
  rows: [
    {
      label: 'Cuenta',
      other: 'Una cuenta de Relive; la exportación GPX está en relive.com',
      traceata: 'Ninguna, nunca',
    },
    {
      label: 'Datos vinculados a ti (detalles de privacidad del App Store)',
      other:
        'Salud y actividad física, ubicación precisa, nombre y correo electrónico, contactos, fotos y videos, historial de búsqueda, identificadores, uso y diagnóstico',
      traceata: 'Ninguno: Traceata no tiene servidores y no recopila nada',
    },
    {
      label: 'Video gratis',
      other: 'Hasta 10 fotos y clips',
      traceata: 'Vertical, 15 segundos, 1080p, hasta 3 fotos y 3 notas',
    },
    {
      label: 'Video de pago',
      other: 'Relive Plus: hasta 100 fotos y clips, música, HD, edición tantas veces como quieras',
      traceata: 'Todos los formatos, hasta 60 segundos, 4K o 60 fps, mapas satelitales, hasta 20 fotos',
    },
    {
      label: 'De dónde vienen las actividades',
      other: 'Grabadas en la app, o importadas de Apple Health, Garmin Connect, Suunto, Polar y más',
      traceata: 'Grabadas en la app, o importadas de Apple Health y de archivos GPX, KML o FIT',
    },
    {
      label: 'Precio',
      other: 'Relive Plus, una suscripción mensual o anual',
      traceata: 'Conserva 5 viajes gratis, o paga una sola vez',
    },
  ],
  moveSteps: [
    '<b>Descarga tu GPX de Relive.</b> El centro de ayuda de Relive indica ir a relive.com/settings/my-data y hacer clic en Download GPX.',
    '<b>O ve a la fuente.</b> Si una actividad venía de Apple Health, mejor impórtala en Traceata desde Health. Los relojes y ciclocomputadoras Garmin generan archivos FIT, que Traceata también abre.',
    '<b>Importa en Traceata.</b> Toca Importar en la pestaña Viajes y elige los archivos, o ábrelos desde Archivos, Mail o AirDrop. Si un archivo tiene horas, las fotos de tu fototeca tomadas durante la actividad se suman a ella en el mapa. <a href="/blog/import-gpx-fit-apple-health/">Más sobre importar</a>.',
  ],
  faqs,
  sources: [
    {
      label: 'Relive en el App Store, incluida la privacidad de la app',
      url: 'https://apps.apple.com/app/id1201703657',
    },
    {
      label: 'Ayuda de Relive: número de fotos y videos en tu video de Relive',
      url: 'https://support.relive.com/kb/guide/en/number-of-photos-and-or-videos-in-your-relive-video-HA9dqhYzNZ/Steps/3669589',
    },
    {
      label: 'Ayuda de Relive: cómo exportar una actividad',
      url: 'https://support.relive.com/kb/guide/en/how-can-i-export-an-activity-from-relive-YvLbReNWjt/Steps/3692538',
    },
  ],
  features: {
    video: {
      alt: 'Fotos seleccionadas para un video de viaje, elegidas para ti: vías de tren, un tren oxidado, sal en una mano, un cactus y banderas',
      heading: 'El video, sin subir nada',
      paragraphs: [
        'Abre un viaje y crea un video. Traceata elige por ti las fotos entre las que tomaste durante el viaje, según cuándo y dónde las tomaste, y puedes cambiarlas. Velo en vista previa y luego genéralo en tu iPhone. Tu viaje no se sube a menos que lo compartas. <a href="/trip-video/">Cómo funcionan los videos de viaje →</a>',
      ],
    },
    journal: {
      alt: 'Una página de viaje leída como un diario: un capítulo con dos personas con los brazos en alto en un salar y 14 fotos más',
      heading: 'Y un diario que conservas',
      paragraphs: [
        'El video es solo una parte. Cada viaje es también una página que puedes volver a leer: la ruta en un mapa, tus fotos y notas donde ocurrieron, el día parada por parada, y las gráficas de velocidad y altitud. Todo se queda en tu celular.',
      ],
      more: '<a href="/private-trip-journal/">Qué significa privado en Traceata →</a>',
    },
  },
};

export default copy;
