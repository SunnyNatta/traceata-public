import type { PluralForms } from '../../../lib/calc/words';
import type { VideoUi } from './en';

/** Widens a plural set to every form a language may need. */
const forms = (set: PluralForms): PluralForms => set;

const ui: VideoUi = {
  panel: {
    title: 'Título',
    shape: 'Formato',
    length: 'Duración',
    quality: 'Calidad',
    map: 'Mapa',
    show: 'Mostrar',
    makeVideo: 'Crear video',
    makingVideo: 'Creando video…',
    downloadMp4: 'Descargar MP4',
    share: 'Compartir',
    changeSettings: 'Cambiar ajustes y crear otro',
    tooShort: 'Este track es demasiado corto para dibujarlo.',
  },
  shapes: { tall: 'Vertical 9:16', square: 'Cuadrado', wide: 'Horizontal 16:9' },
  lengthLabel: '{n} s',
  maps: { night: 'Night', paper: 'Paper' },
  switches: {
    title: { label: 'Título', hint: 'El título y la fecha arriba' },
    stats: { hint: 'Suben mientras se dibuja la ruta' },
    elevation: { label: 'Perfil de elevación', hint: 'Se completa en la parte de abajo' },
    photos: { label: 'Fotos' },
  },
  notes: {
    noTimes: 'Este track no tiene horas, así que se omite el tiempo',
    noElevation: 'Este track no tiene elevación',
    addPhotos: 'Agrega fotos en la pestaña Fotos',
    photosNeedTimes: 'Necesita horas en el track para ubicar fotos',
  },
  stats: {
    all: 'Distancia, tiempo y desnivel',
    time: 'Distancia y tiempo',
    climb: 'Distancia y desnivel',
    distance: 'Distancia',
  },
  photosHint: forms({
    one: '{n} foto ubicada en la pestaña Fotos',
    many: '{n} de fotos ubicadas en la pestaña Fotos',
    other: '{n} fotos ubicadas en la pestaña Fotos',
  }),
  make: {
    underAMinute: 'Se crea en menos de un minuto',
    minutes: forms({
      one: 'Se crea en aprox. {n} minuto',
      many: 'Se crea en unos {n} de minutos',
      other: 'Se crea en unos {n} minutos',
    }),
  },
  summary: '{width} × {height}, {seconds} s. {make} y pesa unos {size}.',
  preview: {
    heading: 'Vista previa',
    play: 'Reproducir vista previa',
    pause: 'Pausar vista previa',
    position: 'Posición de la vista previa',
    updating: 'Actualizando el mapa…',
    credit: '© OpenMapTiles © OpenStreetMap contributors',
    note: 'La vista previa es el renderizador real en tamaño pequeño. Mapa © OpenMapTiles © OpenStreetMap contributors, que también se escribe en el video.',
    size: '{width} × {height} · {fps} fps',
    canvasLabel: 'Una vista previa del video',
  },
  making: {
    heading: 'Creando tu video',
    mapLoaded: 'Mapa cargado',
    drawing: 'Dibujando fotogramas',
    saving: 'Guardando el MP4',
    keepOpen:
      'Mantén esta pestaña abierta. Va más rápido con la pestaña al frente; en segundo plano, el navegador lo hace más lento.',
    cancel: 'Cancelar',
    noUpload: 'No se sube nada. El video se crea en este dispositivo.',
    workingOut: 'Calculando el tiempo restante…',
    line: '{width} × {height}, {seconds} s, mapa {map}',
    secondsLeft: 'Faltan unos {n} s',
    minutesLeft: 'Faltan unos {n} min',
  },
  ready: {
    heading: 'Tu video está listo',
    appTitle: 'Tus fotos, elegidas para ti.',
    appBody:
      ' La app Traceata crea este video en el iPhone con mapas de satélite, notas y hasta 20 fotos, encontradas según cuándo y dónde las tomaste.',
    appLink: { label: 'Ver Video del viaje', href: '/trip-video/' },
    madeIn: 'Creado en {duration} en este dispositivo.',
    file: 'MP4 · {width} × {height} · {seconds} s · {size}',
    videoLabel: 'Tu video terminado',
    fileSuffix: 'video',
    stepLabel: 'Video creado',
  },
  frame: {
    distance: 'Distancia',
    time: 'Tiempo',
    climb: 'Desnivel',
    madeWith: 'Hecho con Traceata · traceata.com',
    total: '{value} {unit}',
    climbTotal: '{value} {unit} de desnivel',
    separator: ' · ',
    hours: 'h',
    minutes: 'min',
  },
  noEncoder: {
    title: 'Este navegador no puede crear videos',
    body: 'Puede mostrar la vista previa, pero no guardar un MP4. Un Chrome, Edge, Safari o Firefox reciente sí puede.',
  },
  no1080: { title: 'Este navegador no puede crear un video en 1080p.', body: 'Elige 720p.' },
  backToSettings: 'Volver a los ajustes',
  tryAgain: 'Reintentar',
  tryAt720: 'Reintentar en 720p',
  failures: {
    mapTitle: 'El mapa no se cargó',
    mapBody: 'El video necesita el fondo del mapa. Revisa tu conexión e inténtalo de nuevo.',
    finishTitle: 'No se pudo terminar el video',
    memory1080: 'El navegador se quedó sin memoria en 1080p. Prueba con 720p o un video más corto.',
    memory: 'El navegador se quedó sin memoria. Prueba con un video más corto.',
    other: 'Algo salió mal al crear el video. Inténtalo de nuevo.',
  },
};

export default ui;
