// Words of the "Google Maps Timeline alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { GoogleMapsTimelineAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: '¿Cuál es una alternativa privada a Google Maps Timeline?',
    a: 'Traceata graba los viajes que eliges y los guarda en tu iPhone, con tus fotos y notas sobre la ruta. No necesita cuenta. A diferencia de Timeline, no registra tus días por su cuenta: eres tú quien pulsa Grabar.',
  },
  {
    q: '¿Traceata me sigue todo el día como Timeline?',
    a: 'No. Graba desde que pulsas Grabar hasta que pulsas Terminar. Para unas vacaciones, Aventura de varios días graba todo el viaje como uno solo, durante días o semanas, y está pensada para gastar alrededor de un 5 % de batería al día cuando casi no te mueves.',
  },
  {
    q: '¿Cómo exporto mi Timeline en un iPhone?',
    a: 'En la app Google Maps, toca tu foto de perfil, luego Ajustes, luego Ubicación y privacidad, y toca Exportar datos de Cronología. Google lo guarda como location-history.json. Los menús pueden cambiar, así que consulta la página de ayuda de Google si los tuyos son distintos.',
    link: {
      href: 'https://support.google.com/maps/answer/6258979',
      label: 'Gestionar tu Google Maps Timeline (Ayuda de Google Maps)',
    },
  },
  {
    q: '¿Puedo importar mi Timeline en Traceata?',
    a: 'Viaje a viaje, en GPX. Abre tu exportación en el visor del historial de ubicaciones gratuito de esta web, busca un viaje o un día, pulsa Guardar como GPX e importa ese archivo en Traceata. La app no abre directamente el archivo de Timeline.',
  },
  {
    q: '¿Perderé mi Timeline si borro Google Maps?',
    a: 'La página de ayuda de Google dice que borrar Google Maps, o restablecer el móvil a los ajustes de fábrica, elimina los datos de Timeline de ese dispositivo. Activa antes su copia de seguridad cifrada o exporta una copia.',
  },
  {
    q: '¿Traceata cuesta dinero?',
    a: 'Traceata se descarga gratis y puedes guardar hasta 5 viajes gratis, para siempre. Un único pago desbloquea viajes ilimitados y vídeos completos. No hay suscripción.',
  },
  {
    q: '¿Está Traceata en Android?',
    a: 'No. Traceata es solo para iPhone.',
  },
];

const copy: GoogleMapsTimelineAlternativeCopy = {
  title: 'Alternativa a Google Maps Timeline para iPhone | Traceata',
  description:
    'Una alternativa privada a Google Maps Timeline: Traceata graba los viajes que eliges, con fotos y notas, en tu iPhone. Sin cuenta. Trae viajes antiguos en GPX.',
  og: {
    title: 'Una alternativa a Google Maps Timeline para los viajes que importan',
    description: 'Graba los viajes que eliges, con tus fotos sobre la ruta. Sin cuenta, y todo se queda en tu iPhone.',
  },
  kicker: 'Alternativa a Google Maps Timeline',
  h1: 'Una alternativa a Google Maps Timeline para los viajes que importan.',
  dek: 'Timeline registra dónde has estado. Traceata guarda los viajes que quieres recordar: pulsas Grabar, y la ruta, tus fotos y tus notas se convierten en una página que puedes releer. No hay cuenta, y todo se queda en tu iPhone.',
  checked: 'diciembre de 2026',
  strengths: [
    'Graba por su cuenta, cada día, sin que tengas que iniciar nada.',
    'Pone nombre a los lugares que visitaste y los ordena por lugares, ciudades y países.',
    'Una copia de seguridad cifrada en los servidores de Google que puedes llevar a un móvil nuevo.',
    'Una app para Android.',
  ],
  rows: [
    {
      label: 'Qué graba',
      other: 'Tus visitas y rutas, automáticamente, una vez activado Timeline',
      traceata: 'Los viajes que eliges, de Grabar a Terminar',
    },
    {
      label: 'Cuenta',
      other: 'Una cuenta de Google',
      traceata: 'Ninguna, nunca',
    },
    {
      label: 'Dónde se guarda',
      other:
        'En cada dispositivo con la sesión iniciada, con una copia de seguridad cifrada opcional en los servidores de Google',
      traceata: 'En tu iPhone, con una copia de seguridad completa en un archivo que guardas tú',
    },
    {
      label: 'Si borras la app',
      other: 'Se elimina el Timeline de ese dispositivo; una copia de seguridad se puede volver a importar',
      traceata:
        'Se eliminan los viajes de la app; un archivo de copia de seguridad que guardaste se puede volver a abrir',
    },
    {
      label: 'Datos vinculados a ti (detalles de privacidad del App Store)',
      other:
        'Para todo Google Maps: ubicación, información de contacto, contactos, historial de búsqueda y navegación, fotos, compras, identificadores, uso y más',
      traceata: 'Ninguno: Traceata no tiene servidores y no recoge nada',
    },
    {
      label: 'Exportación',
      other: 'Un archivo JSON con tu Timeline',
      traceata: 'GPX, KML o FIT de cada viaje',
    },
    {
      label: 'Precio',
      other: 'Gratis',
      traceata: 'Guarda 5 viajes gratis o paga una sola vez',
    },
  ],
  moveHeading: 'Tráete tus mejores viajes de Timeline',
  moveSteps: [
    '<b>Exporta tu Timeline.</b> En Google Maps en tu iPhone, toca tu foto de perfil, luego Ajustes, luego Ubicación y privacidad, y toca Exportar datos de Cronología. Guárdalo en Archivos.',
    '<b>Ábrelo en el <a href="/location-history-viewer/">visor del historial de ubicaciones</a> gratuito.</b> Lee el archivo en tu navegador y nunca lo sube. Elige un año y busca tus viajes.',
    '<b>Guarda un viaje como GPX e impórtalo.</b> Pulsa Guardar como GPX y luego toca Importar en la pestaña Viajes de Traceata. Las fotos que hiciste durante el viaje se unen a él en el mapa. La ruta solo tiene el detalle que grabó Timeline.',
  ],
  faqs,
  sources: [
    {
      label: 'Ayuda de Google Maps: gestionar tu Google Maps Timeline (iPhone y iPad)',
      url: 'https://support.google.com/maps/answer/6258979?hl=en&co=GENIE.Platform%3DiOS',
    },
    {
      label: 'Google Maps en el App Store, con la privacidad de la app',
      url: 'https://apps.apple.com/us/app/google-maps/id585027354',
    },
  ],
  features: {
    chosen: {
      alt: 'Una página de viaje en Traceata: una nota con aspecto manuscrito, That was an epic 3-day adventure!, sobre fotos de vías de tren hechas a las 11:57 AM',
      heading: 'Tus viajes, no cada uno de tus movimientos',
      paragraphs: [
        'La mayoría de los días no necesitan quedar registrados. Los que sí, merecen algo más que una línea en un mapa. Pulsa Grabar al salir y Traceata guarda la ruta, coloca tus fotos donde las hiciste y guarda tus notas junto a ellas.',
      ],
      more: '<a href="/private-trip-journal/">Qué significa privado en Traceata →</a>',
    },
    holiday: {
      alt: 'La página del viaje por Montenegro desplazada hasta sus fotos: la costa vista desde la carretera de montaña y el coche aparcado en una curva bajo una pared de roca',
      heading: 'Pulsa Grabar una vez para todas las vacaciones',
      paragraphs: [
        'Elige Aventura de varios días y el viaje se graba como uno solo, durante días o semanas. Deja de usar la ubicación mientras no te mueves, para ahorrar batería. Toca Terminar la última tarde y las vacaciones quedan en una sola página. <a href="/blog/multi-day-adventure/">Cómo funcionan los viajes de varios días →</a>',
      ],
    },
  },
};

export default copy;
