import type { HikingUi } from './en';

const ui: HikingUi = {
  fields: {
    start: 'Introduce una hora de salida, como 08:00.',
    distance: 'Introduce una distancia entre {min} y {max} {unit}.',
    climb: 'Introduce un ascenso total entre {min} y {max} {unit}.',
    descent: 'Introduce un descenso total entre {min} y {max} {unit}.',
  },
  files: {
    'too-big': 'Este archivo supera los 100 MB, más de lo que la calculadora puede leer.',
    'not-gpx': 'Esto no parece un archivo GPX. Elige un archivo .gpx.',
    unreadable: 'No se ha podido leer este archivo. Puede que esté dañado.',
    empty: 'Este archivo no tiene ningún punto.',
    'no-route': 'Este archivo no tiene ninguna ruta que recorrer, solo lugares sueltos.',
  },
  noElevation: 'Este archivo no tiene altitud, así que introduce el ascenso a mano.',
  live: {
    invalid: 'Revisa los campos marcados para ver tu tiempo.',
    result: 'Naismith: {moving} en movimiento, {total} con descansos, hora de vuelta: {back}.',
  },
};

export default ui;
