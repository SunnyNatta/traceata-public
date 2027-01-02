import type { PluralForms } from '../../../lib/calc/words';
import type { PhotosUi } from './en';

/** Widens a plural set to every form a language may need. */
const forms = (set: PluralForms): PluralForms => set;

const ui: PhotosUi = {
  messages: {
    unsupported: {
      heic: 'Las fotos HEIC todavía no se pueden leer. Compártelas o expórtalas como JPEG (en iPhone: Configuración › Cámara › Formatos › Más compatible, o compártelas desde Fotos).',
      unsupported: 'Por ahora solo se admiten fotos JPEG.',
      damaged: 'No se pudo leer esta foto. Puede estar dañada.',
    },
    tooBig: '{name} pesa más de 50 MB y no se agregó.',
    tooMany: forms({
      one: 'Solo se pueden revisar 500 fotos a la vez. No se agregó {n} foto.',
      many: 'Solo se pueden revisar 500 fotos a la vez. No se agregaron {n} de fotos.',
      other: 'Solo se pueden revisar 500 fotos a la vez. No se agregaron {n} fotos.',
    }),
    summary: {
      noneOne: 'Esta foto no muestra dónde se tomó.',
      noneMany: forms({
        many: 'Ninguna de estas {n} de fotos muestra dónde se tomó.',
        other: 'Ninguna de estas {n} fotos muestra dónde se tomó.',
      }),
      lead: forms({
        one: '{located} de {total} foto',
        many: '{located} de {total} de fotos',
        other: '{located} de {total} fotos',
      }),
      rest: forms({ one: ' muestra dónde se tomó.', other: ' muestran dónde se tomaron.' }),
    },
    cleaned: forms({
      one: 'Se creó {n} copia limpia. Tus fotos originales no cambian.',
      many: 'Se crearon {n} de copias limpias. Tus fotos originales no cambian.',
      other: 'Se crearon {n} copias limpias. Tus fotos originales no cambian.',
    }),
    download: {
      empty: 'Descargar fotos limpias',
      count: forms({
        one: 'Descargar {n} foto limpia',
        many: 'Descargar {n} de fotos limpias',
        other: 'Descargar {n} fotos limpias',
      }),
    },
    tooBigBatch: 'Estas fotos suman más de 1 GB. Desmarca algunas para descargarlas en lotes más pequeños.',
    shareLimit: 'Comparte hasta 50 fotos a la vez.',
    shareFailed: 'La hoja para compartir no se abrió. Vuelve a presionar Guardar o compartir, o usa Descargar.',
    cleanFailed: 'Algunas fotos no se pudieron limpiar. Están marcadas en la lista.',
    cleaning: forms({
      one: 'Limpiando {done} de {total} foto…',
      many: 'Limpiando {done} de {total} de fotos…',
      other: 'Limpiando {done} de {total} fotos…',
    }),
    reading: forms({
      one: 'Leyendo {done} de {total} foto…',
      many: 'Leyendo {done} de {total} de fotos…',
      other: 'Leyendo {done} de {total} fotos…',
    }),
    coordinate: '{lat}° {ns}, {lon}° {ew}',
    hemisphere: { north: 'N', south: 'S', east: 'E', west: 'O' },
    archive: { location: 'fotos-sin-ubicacion.zip', all: 'fotos-sin-metadatos.zip' },
  },

  place: {
    before: 'Tomada {duration} antes de que empiece el track',
    after: 'Tomada {duration} después de que termine el track',
    gap: 'Tomada durante un hueco de {duration} en el track',
    gapUnknown: 'Tomada durante un hueco en el track',
    summary: {
      onTrack: forms({
        one: '{n} foto en el track',
        many: '{n} de fotos en el track',
        other: '{n} fotos en el track',
      }),
      own: forms({ one: '{n} con ubicación propia', other: '{n} con ubicación propia' }),
      withoutTime: forms({ one: '{n} sin hora', other: '{n} sin hora' }),
      separator: ' · ',
    },
    waypoints: forms({
      one: 'Se agregó {n} punto de ruta de foto',
      many: 'Se agregaron {n} de puntos de ruta de fotos',
      other: 'Se agregaron {n} puntos de ruta de fotos',
    }),
  },

  geotag: {
    archiveSuffix: 'fotos-geoetiquetadas',
    failed: 'Algunas fotos no se pudieron escribir. Están marcadas en la lista.',
    download: {
      empty: 'Descargar fotos geoetiquetadas',
      count: forms({
        one: 'Descargar {n} foto geoetiquetada',
        many: 'Descargar {n} de fotos geoetiquetadas',
        other: 'Descargar {n} fotos geoetiquetadas',
      }),
    },
    tooMuchData: '{name} tiene demasiados datos para agregarle una ubicación.',
    done: forms({
      one: 'Se creó {n} copia geoetiquetada. Tus fotos originales no cambian.',
      many: 'Se crearon {n} de copias geoetiquetadas. Tus fotos originales no cambian.',
      other: 'Se crearon {n} copias geoetiquetadas. Tus fotos originales no cambian.',
    }),
    progress: forms({
      one: 'Agregando ubicación a {done} de {total} foto…',
      many: 'Agregando ubicaciones a {done} de {total} de fotos…',
      other: 'Agregando ubicaciones a {done} de {total} fotos…',
    }),
    failedNote: 'No se pudo leer {name} para agregarle una ubicación. Puede estar dañada.',
  },

  remover: {
    dropTitle: 'Suelta las fotos aquí',
    dropButton: 'Elegir fotos',
    dropFine: 'Tus fotos se leen en este navegador. Nunca se suben, y las imágenes en sí nunca se modifican.',
    addMore: 'Agregar más fotos',
    clear: 'Vaciar lista',
    unitsLegend: 'Unidades de altitud',
    metres: 'Metros',
    feet: 'Pies',
    showMap: 'Mostrar fotos en un mapa',
    hideMap: 'Ocultar mapa',
    mapHint: 'Carga mosaicos de mapa desde OpenFreeMap para los lugares donde tomaste tus fotos.',
    mapLabel: 'Mapa de dónde se tomaron las fotos',
    mapUnavailable: 'Este navegador no puede dibujar el mapa. La lista muestra cada lugar.',
    cleanTitle: 'Crear copias sin estos datos',
    removeLegend: 'Qué quitar',
    locationOnly: 'Solo la ubicación',
    allData: 'Todos los datos ocultos',
    hintLocation: 'La opción más segura para compartir que conserva los detalles de tus fotos.',
    hintAll: 'También quita la fecha, la cámara y todo lo demás.',
    share: 'Guardar o compartir…',
    include: 'Incluir {name}',
    badge: 'Ubicación',
    noLocation: 'Sin ubicación',
    cleanedRow: 'Limpia',
    showOnMap: 'Ver en el mapa',
    showOnMapLabel: 'Ver en el mapa: {name}',
    pinLabel: '{name}, tomada el {taken}',
  },

  mode: {
    heading: 'Fotos',
    add: 'Agregar fotos',
    hint: 'Fotos JPEG, hasta 500. Cada una se ubica donde estabas cuando la tomaste, según la hora.',
    clockLegend: 'El reloj de la cámara',
    zoneLabel: 'El reloj de la cámara estaba configurado en',
    correctionTitle: 'El reloj de la cámara estaba',
    minutes: 'minutos',
    seconds: 'segundos',
    directionLabel: 'Adelantado o atrasado',
    ahead: 'adelantado',
    behind: 'atrasado',
    correctionHint: 'Si el reloj de la cámara iba 2 minutos adelantado, elige 2 minutos adelantado.',
    pickTitle: '¿Dónde se tomó esta foto?',
    placeLabel: 'Lugar en el track',
    set: 'Fijar',
    cancel: 'Cancelar',
    listLabel: 'Fotos',
    geotagHeading: 'Copias geoetiquetadas',
    geotagHint:
      'Descarga copias de tus fotos con el lugar escrito en ellas, para que otras apps puedan mostrarlas en un mapa. Solo se incluyen las fotos que no tienen ubicación propia.',
    replace: 'Reemplazar ubicaciones existentes',
    share: 'Guardar o compartir…',
    copiesNote: 'Tus archivos de fotos no cambian; una descarga siempre es una copia.',
    appLine:
      'Traceata, nuestra app para iPhone, hace esto automáticamente en cada viaje. <a href="{href}">Descárgala en el App Store</a>.',
    unsorted: 'Las horas del track no están en orden; las fotos se ubicaron según las horas ordenadas.',
    noTime: 'Esta foto no tiene hora de captura',
    ownLocation: 'Tiene ubicación propia',
    fromPhoto: '{taken} (de la foto)',
    tooFar: 'Eso está a más de una semana del track. Primero revisa la zona horaria de la cámara.',
    nothingToAdd: 'Agrega fotos que tengan hora para agregarlas como puntos de ruta.',
    showOnMap: 'Ver en el mapa',
    showOnMapLabel: 'Ver en el mapa: {name}',
    takenHere: 'Esta foto se tomó aquí',
    takenHereLabel: 'Esta foto se tomó aquí: {name}',
    include: 'Incluir',
    includeLabel: 'Incluir {name} en las copias geoetiquetadas',
    placedAt: 'Ubicada en {place}',
    pinLabel: '{name}, tomada el {taken}',
    noPhotos: 'Todavía no hay fotos.',
    addAsWaypoints: 'Agregar como puntos de ruta',
    pickTitleNamed: '¿Dónde se tomó {name}?',
    pickGuide: 'Presiona el lugar del track donde se tomó {name}.',
    clockSet: {
      ahead: 'Reloj de la cámara fijado en {minutes} minutos {seconds} segundos adelantado.',
      behind: 'Reloj de la cámara fijado en {minutes} minutos {seconds} segundos atrasado.',
    },
    photoAlt: 'Foto {name}',
  },
};

export default ui;
