import type { PolicyBlock, PrivacyCopy } from './en';

const blocks: PolicyBlock[] = [
  { kind: 'h2', text: 'No recopilamos nada' },
  {
    kind: 'p',
    html: 'La app Traceata no tiene cuentas, ni servidores, ni analíticas, ni publicidad. No recibimos, almacenamos ni procesamos ninguno de los datos de tu app. No hay nada que pueda filtrarse, venderse ni ser requerido por orden judicial. Sencillamente, no lo tenemos.',
  },
  { kind: 'h2', text: 'Lo que se queda en tu iPhone' },
  {
    kind: 'p',
    html: 'Tus tracks grabados, las notas y los títulos de tus viajes, los lugares guardados, los viajes importados de Apple Health y los ajustes de la app se guardan solo en tu dispositivo, dentro del almacenamiento privado de la app.',
  },
  {
    kind: 'p',
    html: 'Traceata no copia, importa ni almacena tus fotos y videos. Con tu permiso, usa el framework Photos de Apple para mostrar las fotos y los videos tomados durante el periodo de un viaje, y para buscar viajes pasados en tu fototeca. Los pies de foto que escribes en Traceata se guardan en esas fotos. Se quedan en tu fototeca: Traceata los lee en tu dispositivo y nunca los sube. Puede descargar un elemento desde tus propias Fotos de iCloud para mostrarlo.',
  },
  {
    kind: 'p',
    html: 'Si respaldas tu iPhone, en iCloud o en tu computadora, los datos de la app se incluyen en ese respaldo como los de cualquier otra app. Ese respaldo es tuyo, está cifrado y queda entre tú y Apple. Nosotros nunca lo vemos.',
  },
  { kind: 'h2', text: 'Ubicación, movimiento y notificaciones' },
  {
    kind: 'p',
    html: '<b>Ubicación.</b> Traceata usa tu ubicación para grabar tus viajes y mostrar dónde estás en el mapa. Mientras se graba un viaje, sigue grabando en segundo plano. Si configuras la ubicación en «Siempre», la grabación continúa de forma más confiable con la app cerrada, y una Aventura de varios días la necesita, porque graba durante días. Tus viajes se guardan solo en tu iPhone y nunca se nos envían. Algunas funciones envían ubicaciones a Apple o a OpenStreetMap: consulta <a href="#what-leaves">Lo que sale de tu iPhone</a>.',
  },
  {
    kind: 'p',
    html: '<b>Movimiento y forma física.</b> Traceata usa los datos de movimiento para notar cuándo no te mueves, de modo que una Aventura de varios días pueda dejar de usar la ubicación y ahorrar batería, y lee el barómetro para registrar la altitud. Los datos de movimiento se quedan en tu iPhone y nunca se envían a ningún lado.',
  },
  {
    kind: 'p',
    html: '<b>Notificaciones.</b> Los recordatorios, como el aviso de la tarde durante una Aventura de varios días, los programa la app en tu iPhone. No hay servidor de notificaciones push, y nada sobre tu viaje sale de tu dispositivo para enviarlos.',
  },
  { kind: 'h2', text: 'Lo que sale de tu iPhone', id: 'what-leaves' },
  {
    kind: 'p',
    html: 'Traceata no tiene servidores, así que nada de esto llega a nosotros. Estas solicitudes van directamente de tu iPhone al servicio indicado, que también ve tu dirección IP, como cualquier servidor.',
  },
  {
    kind: 'ul',
    items: [
      '<b>Nombres de lugares.</b> Para dar nombre a tus viajes y a los lugares que recorren, incluidos los viajes que importas desde archivos o desde Apple Health, Traceata envía una coordenada a <a href="https://www.apple.com/legal/privacy/">Apple</a>. Esto ocurre con los títulos de los viajes, la historia del viaje y el Diario, los PDF, los viajes agrupados, las postales y los planes.',
      '<b>Viajes de tus fotos.</b> A partir de la versión 1.5.0, Traceata puede encontrar viajes pasados a partir de cuándo y dónde se tomaron tus fotos. La búsqueda se hace en tu iPhone. Para dar nombre a un viaje encontrado y a sus lugares, envía sus coordenadas a <a href="https://www.apple.com/legal/privacy/">Apple</a>. Tus fotos no se envían.',
      '<b>Planificación, búsqueda y recálculo de ruta.</b> Crear una ruta envía sus puntos a <a href="https://www.apple.com/legal/privacy/">Apple Maps</a>. Buscar un lugar envía las palabras que buscas y la zona del mapa. Si te sales de una ruta que estás siguiendo y se traza un nuevo camino de regreso, también se envían tu posición y un punto de la ruta.',
      '<b>Señales de alto.</b> Cuando sigues una ruta por carretera o en bici, Traceata le pide a <a href="https://osmfoundation.org/wiki/Privacy_Policy">OpenStreetMap</a>, a través de overpass-api.de, las señales de alto de los cuadros del mapa (de unos 2 km) que cruza la ruta. No envía tu posición, tu ruta ni tus viajes, pero los cuadros muestran aproximadamente por dónde va la ruta. El servicio también ve la versión de la app. Los cuadros se guardan en tu iPhone durante 30 días. Datos de señales de alto © colaboradores de OpenStreetMap.',
      '<b>Mapas.</b> Mostrar un mapa, o dibujarlo en un video, una imagen o un PDF, carga imágenes de mapa de <a href="https://www.apple.com/legal/privacy/">Apple Maps</a>, así que Apple ve la zona.',
    ],
  },
  { kind: 'h2', text: 'Fotos' },
  {
    kind: 'p',
    html: 'Con tu permiso, Traceata lee las fotos de tu fototeca en tu iPhone: para asociarlas con el periodo de un viaje y para buscar viajes pasados en la fototeca a partir de cuándo y dónde se tomaron. Cuando escribes un pie de foto, Traceata lo guarda en esa foto. Para mostrar un elemento guardado en Fotos de iCloud, puede descargarlo de tu propio iCloud. Las fotos no se copian a la app y Traceata nunca las sube.',
  },
  { kind: 'h2', text: 'Apple Health' },
  {
    kind: 'p',
    html: 'Si decides importar desde Apple Health, Traceata pide acceso de solo lectura a tus entrenamientos y sus rutas GPS. Lee el tipo, la fecha, la duración, la distancia y la ruta de cada entrenamiento para que puedas ver la lista de tus entrenamientos y guardar como viajes los que tienen una ruta. Los entrenamientos sin ruta GPS no se guardan. Traceata nunca escribe nada en Apple Health.',
  },
  {
    kind: 'p',
    html: 'Un viaje guardado a partir de un entrenamiento se almacena solo en tu iPhone, como cualquier otro viaje. Tus datos de salud nunca se nos envían, ni se venden, ni se usan para publicidad. Como cualquier viaje, un viaje guardado a partir de un entrenamiento puede enviar una coordenada a Apple para darle nombre. Traceata no tiene servidores.',
  },
  {
    kind: 'p',
    html: 'La importación automática es opcional y está desactivada hasta que la actives, un tipo de entrenamiento a la vez. Los entrenamientos pasados se importan solo si así lo eliges al activar un tipo. Una vez activada, iOS puede despertar a Traceata en segundo plano cuando se registra un entrenamiento nuevo, para que la app lo revise y lo guarde como viaje. Solo revisa mientras la importación automática está activada y solo para los tipos de entrenamiento que seleccionaste. Desactivar un tipo detiene esto para ese tipo y conserva los viajes que ya tienes.',
  },
  {
    kind: 'p',
    html: 'Puedes cambiar o retirar el acceso en cualquier momento en la app Salud (tu perfil y luego Apps) o en los Ajustes de iOS, luego Salud y luego Acceso a datos y dispositivos. Borrar un viaje en Traceata nunca cambia ni borra nada en Apple Health.',
  },
  { kind: 'h2', text: 'Mapas' },
  {
    kind: 'p',
    html: 'Las imágenes del mapa se cargan desde Apple Maps y están sujetas a la <a href="https://www.apple.com/legal/privacy/">Política de privacidad de Apple</a>. Traceata no sube tus tracks grabados.',
  },
  { kind: 'h2', text: 'Dictado, diagnóstico y compras' },
  {
    kind: 'p',
    html: 'Dictar una nota usa el reconocimiento de voz en tu iPhone. Un archivo de diagnóstico, sin ubicaciones ni contenido de viajes, sale de tu iPhone solo si tú lo envías. Apple gestiona las compras; no recibimos ningún dato de pago.',
  },
  { kind: 'h2', text: 'Compartir' },
  {
    kind: 'p',
    html: 'Las exportaciones y la hoja para compartir de iOS solo ocurren cuando las tocas. Una vez que compartes algo, esa copia queda sujeta a las reglas del lugar al que la enviaste.',
  },
  { kind: 'h2', text: 'Este sitio web' },
  {
    kind: 'p',
    html: 'Este sitio web (no la app) usa Cloudflare Web Analytics para contar las visitas en conjunto: qué páginas se ven, el sitio de procedencia, y el país, el navegador y el tipo de dispositivo. Esta analítica no usa cookies, no guarda nada en tu dispositivo, no rastrea a visitantes individuales ni te sigue de un sitio a otro. La app Traceata no contiene analíticas de ningún tipo.',
  },
  {
    kind: 'p',
    html: 'Si eliges un idioma en este sitio web, guardamos esa elección en el almacenamiento local de tu navegador para que las páginas se abran en ese idioma la próxima vez. Se queda en tu dispositivo y nunca se nos envía. Puedes eliminarla borrando los datos de este sitio web en tu navegador.',
  },
  {
    kind: 'p',
    html: 'Los enlaces de este sitio web al App Store indican en qué tipo de página están, como una herramienta o el blog, o, en las páginas traducidas, el idioma de la página. No dicen nada sobre ti. Apple solo nos muestra totales: cuántas descargas empezaron desde cada tipo de página o idioma.',
  },
  {
    kind: 'p',
    html: 'Las <a href="/tools/">herramientas gratis</a> de este sitio web leen tus archivos en tu navegador. Los archivos nunca se suben, guardan ni envían, ni a nosotros ni a nadie más, y no se conserva nada una vez que cierras la página. Para dibujar un mapa, tu navegador carga mosaicos de mapa desde OpenFreeMap, que se entregan a través de Cloudflare. Esas solicitudes muestran tu dirección IP y la zona del mapa que estás viendo, pero no tus archivos. La herramienta de ubicación de fotos carga mosaicos de mapa solo cuando abres su mapa. La herramienta GPX a video dibuja el mapa en el video con los mismos mosaicos; el video se hace en tu dispositivo y nunca se sube. El póster de viajes dibuja su mapa por sí mismo a partir de fronteras incluidas en la página, así que no carga mosaicos de mapa. El visor del historial de ubicaciones calcula dónde vives en tu dispositivo para encontrar viajes; nunca lo muestra ni lo pone en archivos. Su mapa carga mosaicos solo cuando tocas Mostrar en un mapa. La calculadora de luz del día puede usar la ubicación de tu dispositivo si se lo pides; la ubicación se queda en tu dispositivo. Su mapa carga mosaicos solo cuando tocas Elegir en un mapa.',
    id: 'map-tiles',
  },
  { kind: 'h2', text: 'Niños' },
  {
    kind: 'p',
    html: 'La app Traceata no recopila a sabiendas datos de nadie, incluidos los niños menores de 13 años, porque no recopila datos de nadie en absoluto.',
  },
  { kind: 'h2', text: 'Cambios' },
  {
    kind: 'p',
    html: 'Si esta política cambia alguna vez, la versión actualizada se publicará aquí con una nueva fecha de entrada en vigor. Dado el diseño de la app, cualquier cambio sería para describir algo que empezamos a hacer, y eso también se describiría en la propia app.',
  },
  { kind: 'h2', text: 'Contacto' },
  {
    kind: 'p',
    html: 'Preguntas sobre esta política: <a href="mailto:support@traceata.com">support@traceata.com</a>',
  },
];

const copy: PrivacyCopy = {
  title: 'Política de privacidad — Traceata',
  description: 'Traceata no recopila nada. La política de privacidad completa de la app Traceata para iOS.',
  heading: 'Política de privacidad de Traceata',
  effective: '<b>Fecha de entrada en vigor:</b> {date}',
  summary:
    'Traceata es un diario de viaje privado que guarda tus viajes en tu dispositivo. No tenemos servidores y no recibimos nada. Algunas funciones necesitan Apple Maps u OpenStreetMap, y esta página dice exactamente qué se les envía.',
  blocks,
};

export default copy;
