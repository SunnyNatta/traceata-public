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
    makeVideo: 'Crear vídeo',
    makingVideo: 'Creando vídeo…',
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
    elevation: { label: 'Perfil de elevación', hint: 'Se va rellenando en la parte de abajo' },
    photos: { label: 'Fotos' },
  },
  notes: {
    noTimes: 'Este track no tiene horas, así que el tiempo no aparece',
    noElevation: 'Este track no tiene altitud',
    addPhotos: 'Añade fotos en la pestaña Fotos',
    photosNeedTimes: 'Hacen falta horas en el track para colocar fotos',
  },
  stats: {
    all: 'Distancia, tiempo y desnivel',
    time: 'Distancia y tiempo',
    climb: 'Distancia y desnivel',
    distance: 'Distancia',
  },
  photosHint: forms({
    one: '{n} foto colocada en la pestaña Fotos',
    many: '{n} de fotos colocadas en la pestaña Fotos',
    other: '{n} fotos colocadas en la pestaña Fotos',
  }),
  make: {
    underAMinute: 'Menos de un minuto para crearlo',
    minutes: forms({
      one: 'Aprox. {n} minuto para crearlo',
      many: 'Aprox. {n} de minutos para crearlo',
      other: 'Aprox. {n} minutos para crearlo',
    }),
  },
  summary: '{width} × {height}, {seconds} s. {make}, unos {size}.',
  preview: {
    heading: 'Vista previa',
    play: 'Reproducir vista previa',
    pause: 'Pausar vista previa',
    position: 'Posición de la vista previa',
    updating: 'Actualizando el mapa…',
    credit: '© OpenMapTiles © colaboradores de OpenStreetMap',
    note: 'La vista previa es el renderizador real a tamaño reducido. Mapa © OpenMapTiles © colaboradores de OpenStreetMap, también escrito en el vídeo.',
    size: '{width} × {height} · {fps} fps',
    canvasLabel: 'Una vista previa del vídeo',
  },
  making: {
    heading: 'Creando tu vídeo',
    mapLoaded: 'Mapa cargado',
    drawing: 'Dibujando fotogramas',
    saving: 'Guardando el MP4',
    keepOpen:
      'Mantén esta pestaña abierta. Va más rápido con la pestaña en primer plano; en segundo plano, el navegador lo ralentiza.',
    cancel: 'Cancelar',
    noUpload: 'No se sube nada. El vídeo se crea en este dispositivo.',
    workingOut: 'Calculando el tiempo restante…',
    line: '{width} × {height}, {seconds} s, mapa {map}',
    secondsLeft: 'Quedan unos {n} s',
    minutesLeft: 'Quedan unos {n} min',
  },
  ready: {
    heading: 'Tu vídeo está listo',
    appTitle: 'Tus fotos, elegidas para ti.',
    appBody:
      ' La app Traceata crea este vídeo en el iPhone con mapas de satélite, notas y hasta 20 fotos, encontradas según cuándo y dónde las hiciste.',
    appLink: { label: 'Ver los vídeos del viaje', href: '/trip-video/' },
    madeIn: 'Creado en {duration} en este dispositivo.',
    file: 'MP4 · {width} × {height} · {seconds} s · {size}',
    videoLabel: 'Tu vídeo terminado',
    fileSuffix: 'video',
    stepLabel: 'Vídeo creado',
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
    title: 'Este navegador no puede crear vídeos',
    body: 'Puede mostrar la vista previa, pero no guardar un MP4. Un Chrome, Edge, Safari o Firefox reciente sí puede.',
  },
  no1080: { title: 'Este navegador no puede crear un vídeo a 1080p.', body: 'Elige 720p.' },
  backToSettings: 'Volver a los ajustes',
  tryAgain: 'Inténtalo de nuevo',
  tryAt720: 'Inténtalo de nuevo a 720p',
  failures: {
    mapTitle: 'El mapa no se ha cargado',
    mapBody: 'El vídeo necesita el fondo del mapa. Comprueba tu conexión e inténtalo de nuevo.',
    finishTitle: 'No se ha podido terminar el vídeo',
    memory1080: 'El navegador se ha quedado sin memoria a 1080p. Prueba a 720p o con un vídeo más corto.',
    memory: 'El navegador se ha quedado sin memoria. Prueba con un vídeo más corto.',
    other: 'Algo ha fallado al crear el vídeo. Inténtalo de nuevo.',
  },
};

export default ui;
