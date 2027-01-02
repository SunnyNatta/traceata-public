import type { PhotoLocationRemoverCopy } from './en';

const copy: PhotoLocationRemoverCopy = {
  title: 'Quitar la ubicación de las fotos, gratis y privado | Traceata',
  description:
    'Mira qué fotos muestran dónde se hicieron y quita la ubicación GPS antes de compartirlas. En tu navegador: las fotos nunca se suben.',
  faqs: [
    {
      q: '¿Se suben mis fotos?',
      a: 'No. La herramienta lee tus fotos en tu navegador, en tu propio dispositivo. Nunca se suben, se guardan ni se envían a ningún sitio, y no queda nada al cerrar la página. Lo único que puede descargar la página es el fondo del mapa, y solo si abres el mapa.',
    },
    {
      q: '¿Quitar la ubicación reduce la calidad?',
      a: 'No. La imagen se copia exactamente como está, byte a byte. No se descodifica ni se vuelve a comprimir nada, así que la copia limpia se ve igual que el original. Solo se quitan los datos ocultos que rodean la imagen.',
    },
    {
      q: '¿Instagram, WhatsApp y otros no quitan ya la ubicación?',
      a: 'Algunos sí y otros no, y puede cambiar. Las fotos enviadas como archivos o documentos, por correo electrónico o como enlace a una carpeta en la nube suelen conservar su ubicación. Si no lo tienes claro, haz primero una copia aquí.',
    },
    {
      q: '¿Las fotos que elijo en el iPhone conservan su ubicación?',
      a: 'Depende de tu iPhone y de la versión de iOS, y de si eliges desde la fototeca de Fotos o desde Archivos. Añade una foto y mira la lista: si muestra la etiqueta Ubicación, la foto sigue llevando su lugar. Si la herramienta dice que no puede leer las fotos HEIC, exporta primero la foto como JPEG (Ajustes › Cámara › Formatos › Más compatible).',
    },
    {
      q: '¿Puede leer fotos HEIC?',
      a: 'Todavía no. Por ahora solo se admiten fotos JPEG. En el iPhone, Ajustes › Cámara › Formatos › Más compatible hace que las fotos nuevas sean JPEG, y al compartir desde Fotos se puede exportar un JPEG.',
    },
    {
      q: '¿Qué más hay en los datos ocultos de una foto?',
      a: 'La fecha y la hora, la cámara y el objetivo, los ajustes de exposición y, a menudo, una pequeña imagen de vista previa. Algunas apps añaden una descripción, el nombre de una ciudad o de un lugar y una nota sobre el software. Elige Todos los datos ocultos para quitarlo todo; se conservan la imagen, su perfil de color y su orientación.',
    },
  ],
  og: {
    title: 'Mira dónde se hicieron tus fotos y quítalo',
    description:
      'Revisa si tus fotos tienen una ubicación oculta y haz copias sin ella. Todo ocurre en tu navegador: las fotos nunca salen de tu dispositivo.',
  },
  tool: {
    name: 'Quitar ubicación de fotos de Traceata',
  },
  steps: [
    { title: 'Añade las fotos.', body: 'Suelta fotos JPEG arriba o elígelas.' },
    {
      title: 'Mira cuáles te delatan.',
      body: 'Las fotos con ubicación aparecen primero. Abre el mapa para ver los lugares.',
    },
    {
      title: 'Elige qué quitar.',
      body: 'Solo la ubicación conserva la fecha y la cámara; Todos los datos ocultos lo quita todo.',
    },
    {
      title: 'Descarga las copias.',
      body: 'Tus originales no se modifican. En el iPhone, Guardar o compartir vuelve a poner las copias en Fotos.',
    },
  ],
  privacy: [
    'Tus fotos se leen en tu navegador. Nunca se suben, se guardan ni se envían a ningún sitio.',
    'Las imágenes se copian tal cual: no se vuelve a comprimir nada, así que no se pierde calidad.',
    'El mapa está desactivado hasta que lo abres. Cuando lo haces, tu navegador carga teselas de <a href="https://openfreemap.org/">OpenFreeMap</a> de los lugares donde se hicieron tus fotos. El servidor de teselas ve esas zonas, nunca tus fotos.',
  ],
  app: {
    heading: 'Fotos en la ruta, siempre privadas',
    body: 'Traceata, nuestra app para iPhone, coloca en la ruta de cada viaje las fotos que hiciste y las guarda en tu móvil. No se sube nada, y tú decides qué compartes.',
  },
  kicker: 'Quitar la ubicación de fotos, gratis',
  heading: 'Mira dónde se hizo una foto y quítalo.',
  dek: 'Los móviles guardan el lugar en cada foto. Revisa tus fotos antes de publicarlas o enviarlas, y haz copias sin la ubicación. Tus fotos se leen aquí, en tu navegador, y nunca salen de tu dispositivo.',
  toolLabel: 'Quitar ubicación de fotos',
  howToHeading: 'Cómo quitar la ubicación de las fotos',
  /** The line under the tool; the link goes to the photo geotagger. */
  reference: '¿Prefieres añadir una ubicación? <a href="/geotag-photos/">Geoetiqueta fotos con un track GPX</a>.',
};

export default copy;
