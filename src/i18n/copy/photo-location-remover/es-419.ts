import type { PhotoLocationRemoverCopy } from './en';

const copy: PhotoLocationRemoverCopy = {
  title: 'Quitar la ubicación de tus fotos, gratis y privado | Traceata',
  description:
    'Mira qué fotos muestran dónde se tomaron y quita la ubicación GPS antes de compartirlas. En tu navegador: las fotos nunca se suben.',
  faqs: [
    {
      q: '¿Mis fotos se suben?',
      a: 'No. La herramienta lee tus fotos en tu navegador, en tu propio dispositivo. Nunca se suben, se guardan ni se envían a ningún lado, y no queda nada cuando cierras la página. Lo único que la página puede descargar es el fondo del mapa, y solo si abres el mapa.',
    },
    {
      q: '¿Quitar la ubicación baja la calidad?',
      a: 'No. La imagen se copia exactamente como está, byte por byte. No se decodifica ni se vuelve a comprimir nada, así que la copia limpia se ve igual que el original. Solo se quitan los datos ocultos que rodean la imagen.',
    },
    {
      q: '¿Instagram, WhatsApp y otras apps no quitan la ubicación de todos modos?',
      a: 'Algunas sí y otras no, y eso puede cambiar. Las fotos enviadas como archivos o documentos, por correo, o como enlace a una carpeta en la nube por lo general conservan su ubicación. Si no estás seguro, haz primero una copia aquí.',
    },
    {
      q: '¿Las fotos que elijo en iPhone todavía tienen su ubicación?',
      a: 'Depende de tu iPhone y de tu versión de iOS, y de si eliges desde la fototeca de Fotos o desde Archivos. Agrega una foto y mira la lista: si muestra la etiqueta Ubicación, la foto todavía lleva su lugar. Si la herramienta dice que no puede leer las fotos HEIC, exporta primero la foto como JPEG (Configuración › Cámara › Formatos › Más compatible).',
    },
    {
      q: '¿Puede leer fotos HEIC?',
      a: 'Todavía no. Por ahora solo se admiten fotos JPEG. En iPhone, Configuración › Cámara › Formatos › Más compatible hace que las fotos nuevas sean JPEG, y al compartir desde Fotos se puede exportar un JPEG.',
    },
    {
      q: '¿Qué más hay en los datos ocultos de una foto?',
      a: 'La fecha y la hora, la cámara y el lente, los ajustes de exposición y, a menudo, una pequeña vista previa. Algunas apps agregan una descripción, el nombre de una ciudad o un lugar, y una nota sobre el software. Elige Todos los datos ocultos para quitarlo todo; se conservan la imagen, su perfil de color y su orientación.',
    },
  ],
  og: {
    title: 'Mira dónde se tomaron tus fotos, y quítalo',
    description:
      'Revisa si tus fotos tienen una ubicación oculta y haz copias sin ella. Todo pasa en tu navegador: las fotos nunca salen de tu dispositivo.',
  },
  tool: {
    name: 'Eliminador de ubicación de fotos de Traceata',
  },
  steps: [
    { title: 'Agrega las fotos.', body: 'Suelta fotos JPEG arriba, o elígelas.' },
    {
      title: 'Mira cuáles te delatan.',
      body: 'Las fotos con ubicación aparecen primero en la lista. Abre el mapa para ver los lugares.',
    },
    {
      title: 'Elige qué quitar.',
      body: 'Solo la ubicación conserva la fecha y la cámara; Todos los datos ocultos lo quita todo.',
    },
    {
      title: 'Descarga las copias.',
      body: 'Tus originales no cambian. En iPhone, Guardar o compartir devuelve las copias a Fotos.',
    },
  ],
  privacy: [
    'Tus fotos se leen en tu navegador. Nunca se suben, se guardan ni se envían a ningún lado.',
    'Las imágenes se copian tal cual: no se vuelve a comprimir nada, así que no se pierde calidad.',
    'El mapa está apagado hasta que lo abres. Cuando lo abres, tu navegador carga mosaicos del mapa de <a href="https://openfreemap.org/">OpenFreeMap</a> para los lugares donde se tomaron tus fotos. El servidor de mosaicos ve esas áreas, nunca tus fotos.',
  ],
  app: {
    heading: 'Fotos en la ruta, siempre privadas',
    body: 'Traceata, nuestra app para iPhone, coloca en la ruta de cada viaje las fotos que tomaste, y las guarda en tu celular. No se sube nada, y tú decides qué compartir.',
  },
  kicker: 'Eliminador de ubicación de fotos gratis',
  heading: 'Mira dónde se tomó una foto, y quítalo.',
  dek: 'Los celulares escriben el lugar en cada foto. Revisa tus fotos antes de publicarlas o enviarlas, y haz copias sin la ubicación. Tu navegador lee las fotos aquí mismo, y nunca salen de tu dispositivo.',
  toolLabel: 'Eliminador de ubicación de fotos',
  howToHeading: 'Cómo quitar la ubicación de las fotos',
  /** The line under the tool; the link goes to the photo geotagger. */
  reference: '¿Quieres agregar una ubicación? <a href="/geotag-photos/">Geoetiqueta tus fotos con un track GPX</a>.',
};

export default copy;
