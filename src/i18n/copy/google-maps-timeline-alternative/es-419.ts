// Words of the "Google Maps Timeline alternative" page in Latin American Spanish. Names of apps and services stay as
// they are. Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { GoogleMapsTimelineAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: '¿Cuál es una alternativa privada a Google Maps Timeline?',
    a: 'Traceata graba los viajes que tú eliges y los guarda en tu iPhone, con tus fotos y notas en la ruta. No necesita cuenta. A diferencia de Timeline, no registra tus días por su cuenta: tú tocas Grabar.',
  },
  {
    q: '¿Traceata me rastrea todo el día como Timeline?',
    a: 'No. Graba desde que tocas Grabar hasta que tocas Terminar. Para unas vacaciones, Aventura de varios días graba todo el viaje como uno solo, durante días o semanas, y está pensada para usar cerca del 5% de batería al día cuando casi no te mueves.',
  },
  {
    q: '¿Cómo exporto mi Timeline en un iPhone?',
    a: 'En la app Google Maps, toca tu foto de perfil, luego Configuración, luego Ubicación y privacidad, y toca Exportar datos de Cronología. Google lo guarda como location-history.json. Los menús pueden cambiar, así que consulta la página de ayuda de Google si los tuyos se ven distintos.',
    link: {
      href: 'https://support.google.com/maps/answer/6258979',
      label: 'Administra tu Cronología de Google Maps (Ayuda de Google Maps)',
    },
  },
  {
    q: '¿Puedo importar mi Timeline en Traceata?',
    a: 'Un viaje a la vez, como GPX. Abre tu exportación en el visor del historial de ubicaciones gratuito de este sitio, busca un viaje o un día, toca Guardar como GPX e importa ese archivo en Traceata. La app no abre el archivo de Timeline directamente.',
  },
  {
    q: '¿Pierdo mi Timeline si elimino Google Maps?',
    a: 'La página de ayuda de Google dice que eliminar Google Maps, o restablecer el celular a los valores de fábrica, borra los datos de Timeline de ese dispositivo. Activa antes su respaldo cifrado o exporta una copia.',
  },
  {
    q: '¿Traceata cuesta dinero?',
    a: 'Traceata se descarga gratis y puedes conservar hasta 5 viajes gratis, para siempre. Un solo pago desbloquea viajes ilimitados y videos completos. No hay suscripción.',
  },
  {
    q: '¿Traceata está en Android?',
    a: 'No. Traceata es solo para iPhone.',
  },
];

const copy: GoogleMapsTimelineAlternativeCopy = {
  title: 'Alternativa a Google Maps Timeline para iPhone | Traceata',
  description:
    'Una alternativa privada a Google Maps Timeline: Traceata graba los viajes que eliges, con fotos y notas, en tu iPhone. Sin cuenta. Trae viajes viejos en GPX.',
  og: {
    title: 'Una alternativa a Google Maps Timeline para los viajes que importan',
    description: 'Graba los viajes que eliges, con tus fotos en la ruta. Sin cuenta, y todo se queda en tu iPhone.',
  },
  kicker: 'Alternativa a Google Maps Timeline',
  h1: 'Una alternativa a Google Maps Timeline para los viajes que importan.',
  dek: 'Timeline registra dónde has estado. Traceata guarda los viajes que quieres recordar: tocas Grabar, y la ruta, tus fotos y tus notas se convierten en una página que puedes volver a leer. No hay cuenta, y todo se queda en tu iPhone.',
  checked: 'diciembre de 2026',
  strengths: [
    'Graba por su cuenta, todos los días, sin que tengas que iniciar nada.',
    'Pone nombre a los lugares que visitaste y los ordena por lugares, ciudades y países.',
    'Un respaldo cifrado en los servidores de Google que puedes llevar a un celular nuevo.',
    'Una app para Android.',
  ],
  rows: [
    {
      label: 'Qué graba',
      other: 'Tus visitas y rutas, automáticamente, una vez que Timeline está activado',
      traceata: 'Los viajes que eliges, de Grabar a Terminar',
    },
    {
      label: 'Cuenta',
      other: 'Una cuenta de Google',
      traceata: 'Ninguna, nunca',
    },
    {
      label: 'Dónde se guarda',
      other: 'En cada dispositivo con sesión iniciada, con un respaldo cifrado opcional en los servidores de Google',
      traceata: 'En tu iPhone, con un respaldo completo en un archivo que tú conservas',
    },
    {
      label: 'Si eliminas la app',
      other: 'Se borra el Timeline de ese dispositivo; un respaldo se puede volver a importar',
      traceata: 'Se borran los viajes de la app; un archivo de respaldo que guardaste se puede volver a abrir',
    },
    {
      label: 'Datos vinculados a ti (detalles de privacidad del App Store)',
      other:
        'Para todo Google Maps: ubicación, información de contacto, contactos, historial de búsqueda y navegación, fotos, compras, identificadores, uso y más',
      traceata: 'Ninguno: Traceata no tiene servidores y no recopila nada',
    },
    {
      label: 'Exportación',
      other: 'Un archivo JSON con tu Timeline',
      traceata: 'GPX, KML o FIT para cada viaje',
    },
    {
      label: 'Precio',
      other: 'Gratis',
      traceata: 'Conserva 5 viajes gratis, o paga una sola vez',
    },
  ],
  moveHeading: 'Trae contigo tus mejores viajes de Timeline',
  moveSteps: [
    '<b>Exporta tu Timeline.</b> En Google Maps en tu iPhone, toca tu foto de perfil, luego Configuración, luego Ubicación y privacidad, y toca Exportar datos de Cronología. Guárdalo en Archivos.',
    '<b>Ábrelo en el <a href="/location-history-viewer/">visor del historial de ubicaciones</a> gratuito.</b> Lee el archivo en tu navegador y nunca lo sube. Elige un año y busca tus viajes.',
    '<b>Guarda un viaje como GPX e impórtalo.</b> Toca Guardar como GPX y luego toca Importar en la pestaña Viajes de Traceata. Las fotos que tomaste durante el viaje se suman en el mapa. La ruta tiene solo el detalle que Timeline grabó.',
  ],
  faqs,
  sources: [
    {
      label: 'Ayuda de Google Maps: administra tu Cronología de Google Maps (iPhone y iPad)',
      url: 'https://support.google.com/maps/answer/6258979?hl=en&co=GENIE.Platform%3DiOS',
    },
    {
      label: 'Google Maps en el App Store, incluida la privacidad de la app',
      url: 'https://apps.apple.com/us/app/google-maps/id585027354',
    },
  ],
  features: {
    chosen: {
      alt: 'Una página de viaje en Traceata: una nota con estilo manuscrito, That was an epic 3-day adventure!, sobre fotos de vías de tren tomadas a las 11:57 AM',
      heading: 'Tus viajes, no cada uno de tus pasos',
      paragraphs: [
        'La mayoría de los días no necesitan un registro. Los que sí lo necesitan merecen más que una línea en un mapa. Toca Grabar al salir y Traceata guarda la ruta, coloca tus fotos donde las tomaste y guarda tus notas junto a ellas.',
      ],
      more: '<a href="/private-trip-journal/">Qué significa privado en Traceata →</a>',
    },
    holiday: {
      alt: 'La página del viaje a Montenegro desplazada hasta sus fotos: la costa vista desde el camino de montaña y el auto estacionado en una curva bajo una pared de roca',
      heading: 'Toca Grabar una vez para todas las vacaciones',
      paragraphs: [
        'Elige Aventura de varios días y el viaje se graba como uno solo, durante días o semanas. Deja de usar la ubicación mientras no te mueves, para ahorrar batería. Toca Terminar la última noche y las vacaciones quedan en una sola página. <a href="/blog/multi-day-adventure/">Cómo funcionan los viajes de varios días →</a>',
      ],
    },
  },
};

export default copy;
