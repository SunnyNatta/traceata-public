import type { PolicyBlock, PrivacyCopy } from './en';

const blocks: PolicyBlock[] = [
  { kind: 'h2', text: 'No recopilamos nada' },
  {
    kind: 'p',
    html: 'La app Traceata no tiene cuentas, ni servidores, ni analíticas, ni publicidad. No recibimos, guardamos ni tratamos ninguno de los datos de tu app. No hay nada que pueda filtrarse, venderse o reclamarse por vía judicial. Sencillamente, no lo tenemos.',
  },
  { kind: 'h2', text: 'Lo que se queda en tu iPhone' },
  {
    kind: 'p',
    html: 'Tus tracks grabados, las notas y los títulos de tus viajes, los lugares guardados, los viajes importados de Apple Health y los ajustes de la app se guardan solo en tu dispositivo, en el almacenamiento privado de la app.',
  },
  {
    kind: 'p',
    html: 'Traceata no copia, importa ni guarda tus fotos y vídeos. Con tu permiso, usa el framework Photos de Apple para mostrar las fotos y los vídeos hechos durante el periodo de un viaje y para buscar viajes pasados en tu fototeca. Los pies de foto que escribes en Traceata se guardan en esas fotos. Se quedan en tu fototeca: Traceata los lee en tu dispositivo y nunca los sube. Puede descargar un elemento de tu propia fototeca de Fotos en iCloud para mostrarlo.',
  },
  {
    kind: 'p',
    html: 'Si haces una copia de seguridad de tu iPhone, en iCloud o en tu ordenador, los datos de la app se incluyen en esa copia, como los de cualquier otra app. Esa copia es tuya, está cifrada y queda entre tú y Apple. Nosotros nunca la vemos.',
  },
  { kind: 'h2', text: 'Ubicación, movimiento y notificaciones' },
  {
    kind: 'p',
    html: '<b>Ubicación.</b> Traceata usa tu ubicación para grabar tus viajes y mostrar dónde estás en el mapa. Mientras se graba un viaje, sigue grabando en segundo plano. Si pones la ubicación en «Siempre», la grabación continúa de forma más fiable con la app cerrada, y una aventura de varios días lo necesita, porque graba durante días. Tus viajes se guardan solo en tu iPhone y nunca se nos envían. Algunas funciones envían ubicaciones a Apple o a OpenStreetMap: consulta <a href="#what-leaves">Lo que sale de tu iPhone</a>.',
  },
  {
    kind: 'p',
    html: '<b>Movimiento y forma física.</b> Traceata usa los datos de movimiento para saber cuándo estás quieto, de modo que una aventura de varios días pueda dejar de usar la ubicación y ahorrar batería, y lee el barómetro para registrar la altitud. Los datos de movimiento se quedan en tu iPhone y nunca se envían a ningún sitio.',
  },
  {
    kind: 'p',
    html: '<b>Notificaciones.</b> Los recordatorios, como el aviso de la tarde durante una aventura de varios días, los programa la app en tu iPhone. No hay servidor de notificaciones push, y nada de tu viaje sale de tu dispositivo para enviarlos.',
  },
  { kind: 'h2', text: 'Lo que sale de tu iPhone', id: 'what-leaves' },
  {
    kind: 'p',
    html: 'Traceata no tiene servidores, así que nada de esto nos llega. Estas solicitudes van directamente de tu iPhone al servicio indicado, que también ve tu dirección IP, como cualquier servidor.',
  },
  {
    kind: 'ul',
    items: [
      '<b>Nombres de lugares.</b> Para poner nombre a tus viajes y a los lugares que contienen, incluidos los viajes que importas desde archivos o desde Apple Health, Traceata envía una coordenada a <a href="https://www.apple.com/legal/privacy/">Apple</a>. Esto ocurre con los títulos de los viajes, la historia del viaje y el Diario, los PDF, los viajes agrupados, las postales y los planes.',
      '<b>Viajes de tus fotos.</b> Desde la versión 1.5.0, Traceata puede encontrar viajes pasados a partir de cuándo y dónde se hicieron tus fotos. La búsqueda se hace en tu iPhone. Para poner nombre a un viaje encontrado y a sus lugares, envía sus coordenadas a <a href="https://www.apple.com/legal/privacy/">Apple</a>. Tus fotos no se envían.',
      '<b>Planificación, búsqueda y recálculo de ruta.</b> Al crear una ruta, sus puntos se envían a <a href="https://www.apple.com/legal/privacy/">Apple Maps</a>. Al buscar un lugar, se envían las palabras de la búsqueda y la zona del mapa. Si te sales de una ruta que estás siguiendo y se calcula un nuevo camino de vuelta, también se envían tu posición y un punto de la ruta.',
      '<b>Señales de stop.</b> Cuando sigues una ruta por carretera o en bici, Traceata pide a <a href="https://osmfoundation.org/wiki/Privacy_Policy">OpenStreetMap</a>, a través de overpass-api.de, las señales de stop de las cuadrículas del mapa (de unos 2 km) que cruza la ruta. No envía tu posición, tu ruta ni tus viajes, pero las cuadrículas muestran aproximadamente por dónde pasa la ruta. El servicio también ve la versión de la app. Las cuadrículas se guardan en tu iPhone durante 30 días. Datos de señales de stop © colaboradores de OpenStreetMap.',
      '<b>Mapas.</b> Mostrar un mapa, o dibujarlo en un vídeo, una imagen o un PDF, carga imágenes del mapa desde <a href="https://www.apple.com/legal/privacy/">Apple Maps</a>, así que Apple ve la zona.',
    ],
  },
  { kind: 'h2', text: 'Fotos' },
  {
    kind: 'p',
    html: 'Con tu permiso, Traceata lee las fotos de tu fototeca en tu iPhone: para relacionarlas con el periodo de un viaje y para buscar en la fototeca viajes pasados a partir de cuándo y dónde se hicieron. Cuando escribes un pie de foto, Traceata lo guarda en esa foto. Para mostrar un elemento guardado en Fotos en iCloud, puede descargarlo de tu propio iCloud. Las fotos no se copian en la app y Traceata nunca las sube.',
  },
  { kind: 'h2', text: 'Apple Health' },
  {
    kind: 'p',
    html: 'Si decides importar desde Apple Health, Traceata pide acceso de solo lectura a tus entrenamientos y a sus rutas GPS. Lee el tipo, la fecha, la duración, la distancia y la ruta de cada entrenamiento para que puedas ver la lista de tus entrenamientos y guardar como viajes los que tienen ruta. Los entrenamientos sin ruta GPS no se guardan. Traceata nunca escribe nada en Apple Health.',
  },
  {
    kind: 'p',
    html: 'Un viaje guardado a partir de un entrenamiento se guarda solo en tu iPhone, como cualquier otro viaje. Tus datos de salud nunca se nos envían, ni se venden, ni se usan para publicidad. Como con cualquier viaje, es posible que se envíe a Apple una coordenada de un viaje guardado a partir de un entrenamiento para ponerle nombre. Traceata no tiene servidores.',
  },
  {
    kind: 'p',
    html: 'La importación automática es opcional y está desactivada hasta que la activas, tipo de entrenamiento a tipo de entrenamiento. Los entrenamientos pasados solo se importan si así lo eliges al activar un tipo. Una vez activada, iOS puede activar Traceata en segundo plano cuando se registra un entrenamiento nuevo, para que la app lo compruebe y lo guarde como viaje. Solo lo comprueba mientras la importación automática está activada y solo para los tipos de entrenamiento que seleccionaste. Desactivar un tipo detiene esto para ese tipo y conserva los viajes que ya tienes.',
  },
  {
    kind: 'p',
    html: 'Puedes cambiar o retirar el acceso en cualquier momento en la app Salud (tu perfil y, después, Apps) o en los Ajustes de iOS, en Salud y, después, Acceso a datos y dispositivos. Borrar un viaje en Traceata nunca cambia ni borra nada en Apple Health.',
  },
  { kind: 'h2', text: 'Mapas' },
  {
    kind: 'p',
    html: 'Las imágenes del mapa se cargan desde Apple Maps y están sujetas a la <a href="https://www.apple.com/legal/privacy/">Política de privacidad de Apple</a>. Traceata no sube tus tracks grabados.',
  },
  { kind: 'h2', text: 'Dictado, diagnóstico y compras' },
  {
    kind: 'p',
    html: 'Dictar una nota usa el reconocimiento de voz de tu iPhone. Un archivo de diagnóstico, sin ubicaciones ni contenido de viajes, solo sale de tu iPhone si tú lo envías. Las compras las gestiona Apple; no recibimos ningún dato de pago.',
  },
  { kind: 'h2', text: 'Compartir' },
  {
    kind: 'p',
    html: 'Las exportaciones y la hoja para compartir de iOS solo se usan cuando las tocas. Una vez que compartes algo, esa copia queda sujeta a las condiciones del lugar al que la enviaste.',
  },
  { kind: 'h2', text: 'Este sitio web' },
  {
    kind: 'p',
    html: 'Este sitio web (no la app) usa Cloudflare Web Analytics para contar las visitas de forma agregada: qué páginas se ven, el sitio de procedencia, y el país, el navegador y el tipo de dispositivo. Esta analítica no usa cookies, no guarda nada en tu dispositivo y no rastrea a visitantes individuales ni te sigue de un sitio a otro. La app Traceata no contiene analíticas de ningún tipo.',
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
    html: 'Las <a href="/tools/">herramientas gratis</a> de este sitio web leen tus archivos en tu navegador. Los archivos nunca se suben, guardan ni envían, ni a nosotros ni a nadie, y no se conserva nada cuando cierras la página. Para dibujar un mapa, tu navegador carga las teselas del mapa desde OpenFreeMap, que se sirve a través de Cloudflare. Esas solicitudes muestran tu dirección IP y la zona del mapa que estás viendo, pero no tus archivos. La herramienta de ubicación de fotos solo carga teselas cuando abres su mapa. La herramienta GPX a vídeo dibuja el mapa en el vídeo con esas mismas teselas; el vídeo se crea en tu dispositivo y nunca se sube. El póster de viajes dibuja su mapa por sí mismo a partir de fronteras incluidas en la página, así que no carga teselas. El visor del historial de ubicaciones calcula en tu dispositivo dónde vives para encontrar viajes; nunca lo muestra ni lo incluye en archivos. Su mapa solo carga teselas cuando pulsas Mostrar en un mapa. La calculadora de horas de luz puede usar la ubicación de tu dispositivo si se lo pides; la ubicación se queda en tu dispositivo. Su mapa solo carga teselas cuando pulsas Elegir en un mapa.',
    id: 'map-tiles',
  },
  { kind: 'h2', text: 'Menores' },
  {
    kind: 'p',
    html: 'La app Traceata no recopila a sabiendas datos de nadie, tampoco de menores de 13 años, porque no recopila datos de nadie en absoluto.',
  },
  { kind: 'h2', text: 'Cambios' },
  {
    kind: 'p',
    html: 'Si esta política cambia alguna vez, la versión actualizada se publicará aquí con una nueva fecha de entrada en vigor. Dado el diseño de la app, cualquier cambio sería para describir algo que hubiéramos empezado a hacer, y eso también se describiría en la propia app.',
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
    'Traceata es un diario de viaje privado que guarda tus viajes en tu dispositivo. No tenemos servidores y no recibimos nada. Algunas funciones necesitan Apple Maps u OpenStreetMap, y esta página explica exactamente qué se les envía.',
  blocks,
};

export default copy;
