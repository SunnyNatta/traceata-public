import type { WorkspaceCopy } from './en';

// The markup words of the GPX workspace (src/components/gpx/) and of the drop card every file tool starts from
// (src/components/tools/FileDropZone.astro). Words the scripts also write (tab names, Undo, join modes) are in
// src/i18n/ui/workspace/ and src/i18n/ui/gpx/, so each sentence has one home.
const copy: WorkspaceCopy = {
  dropZone: {
    /** Between the drop card's title and its button: "Drop a GPX file here / or / Choose a GPX file". */
    or: 'o',
  },
  workspace: {
    /** The drop card's words when a page gives none (the GPX viewer). */
    dropTitle: 'Suelta aquí un archivo GPX',
    dropButton: 'Elegir un archivo GPX',
    dropFine: 'Este navegador lee tu archivo. Nunca se sube y no se guarda nada.',
    stageLabel: 'Espacio de trabajo GPX',
    zoomIn: 'Acercar',
    zoomOut: 'Alejar',
    fullScreen: 'Pantalla completa',
    mapLabel: 'Mapa del archivo GPX',
    mapLoading: 'Cargando el mapa…',
    dismiss: 'Descartar',
    undo: 'Deshacer',
    closeMessage: 'Cerrar mensaje',
    dropToOpen: 'Suelta para abrir',
  },
  panel: {
    label: 'Detalles del archivo',
    more: 'Más',
    openAnother: 'Abrir otro archivo',
    downloadGpx: 'Descargar GPX',
    closeFile: 'Cerrar archivo',
    close: 'Cerrar',
    tabsLabel: 'Herramientas del espacio de trabajo',
    units: 'Unidades',
    /** The privacy line under the file's details. */
    note: 'Este navegador leyó tu archivo. No se sube ni se guarda. Los mosaicos del mapa vienen de <a href="/privacy/#map-tiles">OpenFreeMap</a>.',
  },
  actionBar: {
    cancel: 'Cancelar',
  },
  dialog: {
    cancel: 'Cancelar',
  },
  charts: {
    speed: 'Velocidad',
    elevation: 'Elevación',
    /** The charts' accessible names. */
    speedLabel: 'Velocidad a lo largo del track. Usa las flechas del teclado para recorrerlo.',
    elevationLabel: 'Elevación a lo largo del track. Usa las flechas del teclado para recorrerlo.',
  },
  coloring: {
    legend: 'Capa del mapa',
    solid: 'Sólido',
    speed: 'Velocidad',
    elevation: 'Elevación',
    needsTimes: 'Necesita horas en el archivo',
    needsElevation: 'Necesita elevación en el archivo',
    bands: { fast: 'Rápido', cruise: 'Crucero', slow: 'Lento', crawl: 'Muy lento', stopped: 'Detenido' },
    low: 'Baja',
    high: 'Alta',
    scale: 'Escala de velocidad',
    scales: {
      foot: 'A pie',
      cycling: 'En bici',
      driving: 'En auto',
      'water-snow-air': 'Agua, nieve y aire',
    },
  },
  trim: {
    keepFrom: 'Conservar desde',
    /** The second slider's label, read after "Keep from …". */
    to: 'hasta',
    zones: 'Zonas de privacidad',
    startZone: 'Ocultar alrededor del inicio',
    endZone: 'Ocultar alrededor del final',
    routesKept: 'Las rutas planificadas del archivo se conservan tal como están.',
    alsoRemove: 'Quitar también',
    times: 'Horas',
    timesHint: 'Oculta cuándo estuviste ahí. Sin horas no se pueden calcular la velocidad ni la duración.',
    sensor: 'Datos de sensores y dispositivo',
    sensorHint: 'Frecuencia cardiaca, cadencia y datos similares.',
  },
  clean: {
    rules: 'Reglas',
    spikes: 'Quitar saltos del GPS',
    activity: 'Actividad',
    activities: {
      foot: 'A pie',
      cycling: 'En bici',
      driving: 'En auto',
      'water-snow-air': 'Barco, nieve o aire',
    },
    stops: 'Unir grupos de paradas',
    radius: 'Radio',
    duplicates: 'Quitar puntos duplicados',
    reduce: 'Reducir a un máximo de',
    budget: 'Puntos',
    showRemoved: 'Mostrar los puntos quitados',
    showRemovedHint: 'Los saltos son puntos rojos; las paradas unidas, anillos dorados.',
    compare: 'Antes y después',
    before: 'Antes',
    after: 'Después',
    rows: { points: 'Puntos', distance: 'Distancia', maxSpeed: 'Velocidad máxima', climb: 'Desnivel' },
  },
  split: {
    by: 'Dividir por',
    day: 'Día',
    stops: 'Paradas',
    equal: 'Partes iguales',
    points: 'Puntos que elijo',
    zone: 'Zona horaria',
    gap: 'Hueco de al menos',
    parts: 'Partes',
    cutAt: 'Cortar en',
    addCut: 'Agregar corte aquí',
    cuts: 'Cortes',
    /** `{max}` is the most cuts allowed. */
    cutsHint: 'Presiona el track en el mapa para mover el control deslizante ahí. Hasta {max} cortes.',
    copyWaypoints: 'Copiar los puntos de ruta a cada parte',
    copyWaypointsHint: 'Desactivado: cada punto de ruta va a la parte que tiene más cerca.',
    routesKept: 'Las rutas planificadas del archivo se conservan en la parte 1.',
    partsLabel: 'Las partes',
  },
  merge: {
    files: 'Archivos',
    sort: 'Ordenar por hora',
    add: 'Agregar archivos',
    join: 'Cómo unirlos',
    name: 'Nombre',
  },
  export: {
    format: 'Formato',
    tcxNeedsTimes: 'TCX necesita una hora en cada punto.',
    carriesOver: 'Qué se conserva',
  },
};

export default copy;
