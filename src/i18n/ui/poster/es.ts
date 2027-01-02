import type { Plural, PosterUi } from './en';

/** Types a set of forms as `Plural`, as en.ts does. */
const forms = (set: Plural): Plural => set;

const ui: PosterUi = {
  files: {
    failed: {
      'too-big': 'Supera los 100 MB, más de lo que el póster puede leer.',
      'not-gpx': 'No parece un archivo GPX.',
      unreadable: 'Dañado o incompleto.',
      empty: 'No tiene track, ruta ni puntos de ruta.',
      'no-track': 'Solo tiene puntos de ruta, ningún track ni ruta que dibujar.',
    },
    failedLine: '{name}: {reason}',
    tooMany: forms({
      one: 'Solo caben {max} archivos en un póster. {n} archivo no se ha añadido.',
      many: 'Solo caben {max} archivos en un póster. {n} de archivos no se han añadido.',
      other: 'Solo caben {max} archivos en un póster. {n} archivos no se han añadido.',
    }),
    tooLarge: forms({
      one: 'Estos archivos suman más de 500 MB, más de lo que el póster puede leer. {n} archivo no se ha añadido.',
      many: 'Estos archivos suman más de 500 MB, más de lo que el póster puede leer. {n} de archivos no se han añadido.',
      other: 'Estos archivos suman más de 500 MB, más de lo que el póster puede leer. {n} archivos no se han añadido.',
    }),
    reading: forms({
      one: 'Leyendo {done} de {total} archivo…',
      many: 'Leyendo {done} de {total} de archivos…',
      other: 'Leyendo {done} de {total} archivos…',
    }),
    failedSummary: forms({
      one: '{n} archivo no se ha podido leer y se ha dejado fuera.',
      many: '{n} de archivos no se han podido leer y se han dejado fuera.',
      other: '{n} archivos no se han podido leer y se han dejado fuera.',
    }),
    nothingReadable: 'No se ha podido leer ninguno de estos archivos, así que no hay nada que poner en un póster.',
    untimed: forms({
      one: '{n} archivo sin horas solo aparece en Todos los años.',
      many: '{n} de archivos sin horas solo aparecen en Todos los años.',
      other: '{n} archivos sin horas solo aparecen en Todos los años.',
    }),
    added: forms({ one: '{n} archivo añadido', many: '{n} de archivos añadidos', other: '{n} archivos añadidos' }),
    duplicates: forms({
      one: '{n} archivo ya estaba añadido.',
      many: '{n} de archivos ya estaban añadidos.',
      other: '{n} archivos ya estaban añadidos.',
    }),
  },
  allYears: 'Todos los años',
  sizes: {
    square: '2160 × 2160 px.',
    story: '1080 × 1920 px.',
    print: '2339 × 3307 px: A3 vertical a 200 ppp.',
  },
  making: 'Creando el póster…',
  saved: 'Se ha guardado {name}.',
  shareFailed: 'No se ha podido compartir el póster. Descárgalo.',
  drawFailed: 'No se ha podido dibujar el póster en este navegador.',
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
  more: forms({ other: '+ {n} más' }),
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
