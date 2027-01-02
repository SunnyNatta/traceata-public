import type { HistoryUi, Plural } from './en';

/** Types a set of forms as `Plural`, so this language may add the forms it needs. */
const forms = (set: Plural): Plural => set;

const ui: HistoryUi = {
  failed: {
    'not-json': 'Este archivo no es una exportación del historial de ubicaciones (no es JSON).',
    'unknown-shape':
      'Este archivo JSON no es una exportación del historial de ubicaciones que este visor conozca. Lee exportaciones de Timeline de la app Google Maps y Records.json de Google Takeout.',
    'too-big': 'Este archivo pesa más de 512 MB, más de lo que el visor puede abrir en un navegador.',
    'out-of-memory':
      'Tu navegador se quedó sin memoria al leer este archivo. Prueba en una computadora con más memoria o con una exportación más pequeña.',
  },
  reading: 'Leyendo {name}… {percent}',
  parsing: forms({
    one: 'Procesando {n} registro…',
    many: 'Procesando {n} de registros…',
    other: 'Procesando {n} registros…',
  }),
  skipped: forms({
    one: 'Se omitió {n} registro inutilizable.',
    many: 'Se omitieron {n} de registros inutilizables.',
    other: 'Se omitieron {n} registros inutilizables.',
  }),
  announce: forms({
    one: 'Mostrando {label}: {distance}, {n} país.',
    many: 'Mostrando {label}: {distance}, {n} de países.',
    other: 'Mostrando {label}: {distance}, {n} países.',
  }),
  everything: 'todo',
  range: '{from} – {to}',
  summary: '{name}: {range}',
  allYears: 'Todos',
  distance: '{value}\u00a0{unit}',
  dayDistance: '{value} {unit}',
  wayValue: '{distance} · {percent}',
  nights: forms({ one: '{n} noche', many: '{n} de noches', other: '{n} noches' }),
  factSeparator: ' · ',
  listSeparator: ', ',
  show: 'Mostrar',
  showLabel: 'Mostrar {dates} en el mapa',
  save: 'Guardar como GPX',
  saveLabel: 'Guardar {dates} como GPX',
  making: 'Creando el archivo GPX…',
  saved: 'Guardado: {name}.',
  gpxFailed: 'No se pudo crear el archivo GPX.',
  moves: {
    driving: 'En auto',
    walking: 'A pie',
    cycling: 'En bicicleta',
    bus: 'En autobús',
    rail: 'Tren, metro o tranvía',
    flying: 'En avión',
    boat: 'En barco',
    running: 'Corriendo',
    motorcycle: 'En moto',
    other: 'Otro',
  },
  visits: {
    home: 'Casa',
    work: 'Trabajo',
    searched: 'Dirección buscada',
    saved: 'Lugar guardado',
    place: 'Lugar',
  },
  day: {
    times: '{from}–{to}',
    visit: '{times} · Visita · {label}',
    move: '{times} · {label}',
    moveWithDistance: '{times} · {label} · {distance}',
  },
  creator: 'Visor de historial de ubicaciones de Traceata',
  fileName: 'historial-de-ubicaciones',
  map: {
    windowsHelp: 'Usa Ctrl + desplazamiento para hacer zoom en el mapa',
    macHelp: 'Usa \u2318 + desplazamiento para hacer zoom en el mapa',
    mobileHelp: 'Usa dos dedos para mover el mapa',
  },
};

export default ui;
