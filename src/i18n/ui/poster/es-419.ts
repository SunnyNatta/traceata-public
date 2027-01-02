import type { Plural, PosterUi } from './en';

/** Types a set of forms as `Plural`, so this language may add the forms it needs. */
const forms = (set: Plural): Plural => set;

const ui: PosterUi = {
  files: {
    failed: {
      'too-big': 'Pesa más de 100 MB, más de lo que el póster puede leer.',
      'not-gpx': 'No parece un archivo GPX.',
      unreadable: 'Está dañado o incompleto.',
      empty: 'No tiene track, ruta ni puntos de ruta.',
      'no-track': 'Solo tiene puntos de ruta, ningún track ni ruta para dibujar.',
    },
    failedLine: '{name}: {reason}',
    tooMany: forms({
      one: 'Solo caben {max} archivos en un póster. No se agregó {n} archivo.',
      many: 'Solo caben {max} archivos en un póster. No se agregaron {n} de archivos.',
      other: 'Solo caben {max} archivos en un póster. No se agregaron {n} archivos.',
    }),
    tooLarge: forms({
      one: 'Estos archivos suman más de 500 MB, más de lo que el póster puede leer. No se agregó {n} archivo.',
      many: 'Estos archivos suman más de 500 MB, más de lo que el póster puede leer. No se agregaron {n} de archivos.',
      other: 'Estos archivos suman más de 500 MB, más de lo que el póster puede leer. No se agregaron {n} archivos.',
    }),
    reading: forms({
      one: 'Leyendo {done} de {total} archivo…',
      many: 'Leyendo {done} de {total} de archivos…',
      other: 'Leyendo {done} de {total} archivos…',
    }),
    failedSummary: forms({
      one: 'No se pudo leer {n} archivo y se dejó fuera.',
      many: 'No se pudieron leer {n} de archivos y se dejaron fuera.',
      other: 'No se pudieron leer {n} archivos y se dejaron fuera.',
    }),
    nothingReadable: 'No se pudo leer ninguno de estos archivos, así que no hay nada que poner en un póster.',
    untimed: forms({
      one: '{n} archivo sin horas solo aparece en Todos los años.',
      many: '{n} de archivos sin horas solo aparecen en Todos los años.',
      other: '{n} archivos sin horas solo aparecen en Todos los años.',
    }),
    added: forms({ one: '{n} archivo agregado', many: '{n} de archivos agregados', other: '{n} archivos agregados' }),
    duplicates: forms({
      one: 'Ya se había agregado {n} archivo.',
      many: 'Ya se habían agregado {n} de archivos.',
      other: 'Ya se habían agregado {n} archivos.',
    }),
  },
  allYears: 'Todos los años',
  sizes: {
    square: '2160 × 2160 px.',
    story: '1080 × 1920 px.',
    print: '2339 × 3307 px: A3 vertical a 200 dpi.',
  },
  making: 'Creando el póster…',
  saved: 'Guardado: {name}.',
  shareFailed: 'No se pudo compartir el póster. Descárgalo en su lugar.',
  drawFailed: 'No se pudo dibujar el póster en este navegador.',
  fileName: 'poster',
  title: { year: 'Mi {year} en movimiento', all: 'Mis viajes' },
  totals: {
    distance: 'Distancia',
    climb: 'Desnivel',
    moving: 'Tiempo en movimiento',
    days: 'Días en movimiento',
    trips: 'Viajes',
    countries: 'Países',
    regions: 'Regiones',
  },
  hours: 'h',
  minutes: 'min',
  more: forms({ one: '+ {n} más', other: '+ {n} más' }),
  description: {
    head: 'Póster: {title}.',
    withTotals: '{head} {totals}.',
    untitled: 'sin título',
    separator: ', ',
    names: '{total}: {names}',
    distance: '{value} {unit}',
    climb: '{value} {unit} de desnivel',
    moving: '{value} {unit} en movimiento',
    days: forms({
      one: '{value} día en movimiento',
      many: '{value} de días en movimiento',
      other: '{value} días en movimiento',
    }),
    trips: forms({ one: '{value} viaje', many: '{value} de viajes', other: '{value} viajes' }),
    countries: forms({ one: '{value} país', many: '{value} de países', other: '{value} países' }),
    regions: forms({ one: '{value} región', many: '{value} de regiones', other: '{value} regiones' }),
  },
};

export default ui;
