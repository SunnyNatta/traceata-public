import type { PluralForms } from '../../../lib/calc/words';
import type { PhotosUi } from './en';

/** Widens a plural set to every form a language may need. */
const forms = (set: PluralForms): PluralForms => set;

const ui: PhotosUi = {
  messages: {
    unsupported: {
      heic: 'Las fotos HEIC todavía no se pueden leer. Compártelas o expórtalas como JPEG (en iPhone: Ajustes › Cámara › Formatos › Más compatible, o compártelas desde Fotos).',
      unsupported: 'De momento solo se admiten fotos JPEG.',
      damaged: 'No se ha podido leer esta foto. Puede que esté dañada.',
    },
    tooBig: '{name} supera los 50 MB y no se ha añadido.',
    tooMany: forms({
      one: 'Solo se pueden revisar 500 fotos a la vez. {n} foto no se ha añadido.',
      many: 'Solo se pueden revisar 500 fotos a la vez. {n} de fotos no se han añadido.',
      other: 'Solo se pueden revisar 500 fotos a la vez. {n} fotos no se han añadido.',
    }),
    summary: {
      noneOne: 'Esta foto no muestra dónde se hizo.',
      noneMany: forms({
        many: 'Ninguna de estas {n} de fotos muestra dónde se hizo.',
        other: 'Ninguna de estas {n} fotos muestra dónde se hizo.',
      }),
      lead: forms({
        one: '{located} de {total} foto',
        many: '{located} de {total} de fotos',
        other: '{located} de {total} fotos',
      }),
      rest: forms({
        one: ' muestra dónde se hizo.',
        many: ' muestran dónde se hicieron.',
        other: ' muestran dónde se hicieron.',
      }),
    },
    cleaned: forms({
      one: '{n} copia limpia creada. Tus fotos originales no cambian.',
      many: '{n} de copias limpias creadas. Tus fotos originales no cambian.',
      other: '{n} copias limpias creadas. Tus fotos originales no cambian.',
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
    shareFailed: 'La hoja de compartir no se ha abierto. Pulsa otra vez Guardar o compartir, o usa Descargar.',
    cleanFailed: 'Algunas fotos no se han podido limpiar. Están marcadas en la lista.',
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
    before: 'Hecha {duration} antes de que empiece el track',
    after: 'Hecha {duration} después de que termine el track',
    gap: 'Hecha durante un hueco de {duration} en el track',
    gapUnknown: 'Hecha durante un hueco en el track',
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
      one: 'Se ha añadido {n} punto de ruta con foto',
      many: 'Se han añadido {n} de puntos de ruta con fotos',
      other: 'Se han añadido {n} puntos de ruta con fotos',
    }),
  },

  geotag: {
    archiveSuffix: 'fotos-geoetiquetadas',
    failed: 'Algunas fotos no se han podido escribir. Están marcadas en la lista.',
    download: {
      empty: 'Descargar fotos geoetiquetadas',
      count: forms({
        one: 'Descargar {n} foto geoetiquetada',
        many: 'Descargar {n} de fotos geoetiquetadas',
        other: 'Descargar {n} fotos geoetiquetadas',
      }),
    },
    tooMuchData: '{name} tiene demasiados datos para añadirle una ubicación.',
    done: forms({
      one: '{n} copia geoetiquetada creada. Tus fotos originales no cambian.',
      many: '{n} de copias geoetiquetadas creadas. Tus fotos originales no cambian.',
      other: '{n} copias geoetiquetadas creadas. Tus fotos originales no cambian.',
    }),
    progress: forms({
      one: 'Añadiendo la ubicación a {done} de {total} foto…',
      many: 'Añadiendo ubicaciones a {done} de {total} de fotos…',
      other: 'Añadiendo ubicaciones a {done} de {total} fotos…',
    }),
    failedNote: 'No se ha podido leer {name} para añadirle una ubicación. Puede que esté dañada.',
  },

  remover: {
    dropTitle: 'Suelta las fotos aquí',
    dropButton: 'Elegir fotos',
    dropFine: 'Tus fotos se leen en este navegador. Nunca se suben, y las imágenes en sí nunca se modifican.',
    addMore: 'Añadir más fotos',
    clear: 'Vaciar lista',
    unitsLegend: 'Unidades de altitud',
    metres: 'Metros',
    feet: 'Pies',
    showMap: 'Ver las fotos en un mapa',
    hideMap: 'Ocultar mapa',
    mapHint: 'Carga teselas de mapa de OpenFreeMap para los lugares donde se hicieron tus fotos.',
    mapLabel: 'Mapa de dónde se hicieron las fotos',
    mapUnavailable: 'Este navegador no puede dibujar el mapa. La lista muestra todos los lugares.',
    cleanTitle: 'Crear copias sin la ubicación',
    removeLegend: 'Qué quitar',
    locationOnly: 'Solo la ubicación',
    allData: 'Todos los datos ocultos',
    hintLocation: 'La opción más segura para compartir, y conserva los detalles de tus fotos.',
    hintAll: 'También quita la fecha, la cámara y todo lo demás.',
    share: 'Guardar o compartir…',
    include: 'Incluir {name}',
    badge: 'Ubicación',
    noLocation: 'Sin ubicación',
    cleanedRow: 'Limpiada',
    showOnMap: 'Ver en el mapa',
    showOnMapLabel: 'Ver en el mapa: {name}',
    pinLabel: '{name}, hecha el {taken}',
  },

  mode: {
    heading: 'Fotos',
    add: 'Añadir fotos',
    hint: 'Fotos JPEG, hasta 500. Cada una se coloca donde estabas cuando la hiciste, según la hora.',
    clockLegend: 'El reloj de la cámara',
    zoneLabel: 'El reloj de la cámara estaba en',
    correctionTitle: 'El reloj de la cámara iba',
    minutes: 'minutos',
    seconds: 'segundos',
    directionLabel: 'Adelantado o atrasado',
    ahead: 'adelantado',
    behind: 'atrasado',
    correctionHint: 'Si el reloj de la cámara iba 2 minutos adelantado, elige 2 minutos adelantado.',
    pickTitle: '¿Dónde se hizo esta foto?',
    placeLabel: 'Lugar en el track',
    set: 'Fijar',
    cancel: 'Cancelar',
    listLabel: 'Fotos',
    geotagHeading: 'Copias geoetiquetadas',
    geotagHint:
      'Descarga copias de tus fotos con el lugar escrito en ellas, para que otras apps puedan mostrarlas en un mapa. Solo se incluyen las fotos que no tienen ubicación propia.',
    replace: 'Reemplazar las ubicaciones existentes',
    share: 'Guardar o compartir…',
    copiesNote: 'Tus archivos de fotos no cambian; una descarga siempre es una copia.',
    appLine:
      'Traceata, nuestra app para iPhone, lo hace con cada viaje, automáticamente. <a href="{href}">Descárgala en la App Store</a>.',
    unsorted: 'Las horas del track no están en orden; las fotos se han colocado según las horas ordenadas.',
    noTime: 'Esta foto no tiene hora',
    ownLocation: 'Tiene ubicación propia',
    fromPhoto: '{taken} (de la foto)',
    tooFar: 'Eso está a más de una semana del track. Comprueba primero la zona horaria de la cámara.',
    nothingToAdd: 'Añade fotos que tengan hora para añadirlas como puntos de ruta.',
    showOnMap: 'Ver en el mapa',
    showOnMapLabel: 'Ver en el mapa: {name}',
    takenHere: 'Esta foto se hizo aquí',
    takenHereLabel: 'Esta foto se hizo aquí: {name}',
    include: 'Incluir',
    includeLabel: 'Incluir {name} en las copias geoetiquetadas',
    placedAt: 'Colocada en {place}',
    pinLabel: '{name}, hecha el {taken}',
    noPhotos: 'Aún no has añadido fotos.',
    addAsWaypoints: 'Añadir como puntos de ruta',
    pickTitleNamed: '¿Dónde se hizo {name}?',
    pickGuide: 'Pulsa el lugar del track donde se hizo {name}.',
    clockSet: {
      ahead: 'Reloj de la cámara ajustado a {minutes} minutos {seconds} segundos adelantado.',
      behind: 'Reloj de la cámara ajustado a {minutes} minutos {seconds} segundos atrasado.',
    },
    photoAlt: 'Foto {name}',
  },
};

export default ui;
