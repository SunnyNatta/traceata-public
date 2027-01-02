import type { HistoryUi, Plural } from './en';

/** Types a set of forms as `Plural`, as en.ts does. */
const forms = (set: Plural): Plural => set;

const ui: HistoryUi = {
  failed: {
    'not-json': 'Este archivo no es una exportación del historial de ubicaciones (no es JSON).',
    'unknown-shape':
      'Este archivo JSON no es una exportación del historial de ubicaciones que este visor conozca. Lee las exportaciones de Timeline (Cronología) de la app Google Maps y el archivo Records.json de Google Takeout.',
    'too-big': 'Este archivo supera los 512 MB, más de lo que el visor puede abrir en un navegador.',
    'out-of-memory':
      'Tu navegador se ha quedado sin memoria al leer este archivo. Prueba en un ordenador con más memoria o con una exportación más pequeña.',
  },
  reading: 'Leyendo {name}… {percent}',
  parsing: forms({
    one: 'Interpretando {n} registro…',
    many: 'Interpretando {n} de registros…',
    other: 'Interpretando {n} registros…',
  }),
  skipped: forms({
    one: 'Se ha omitido {n} registro inservible.',
    many: 'Se han omitido {n} de registros inservibles.',
    other: 'Se han omitido {n} registros inservibles.',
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
  saved: 'Se ha guardado {name}.',
  gpxFailed: 'No se ha podido crear el archivo GPX.',
  moves: {
    driving: 'En coche',
    walking: 'A pie',
    cycling: 'En bicicleta',
    bus: 'En autobús',
    rail: 'En tren, metro o tranvía',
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
  creator: 'Visor del historial de ubicaciones de Traceata',
  fileName: 'historial-de-ubicaciones',
  map: {
    windowsHelp: 'Usa Ctrl + rueda para hacer zoom en el mapa',
    macHelp: 'Usa \u2318 + rueda para hacer zoom en el mapa',
    mobileHelp: 'Usa dos dedos para mover el mapa',
  },
};

export default ui;
