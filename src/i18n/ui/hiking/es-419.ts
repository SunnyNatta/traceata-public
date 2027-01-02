import type { HikingUi } from './en';

const ui: HikingUi = {
  fields: {
    start: 'Ingresa una hora de salida, como 08:00.',
    distance: 'Ingresa una distancia entre {min} y {max} {unit}.',
    climb: 'Ingresa un ascenso total entre {min} y {max} {unit}.',
    descent: 'Ingresa un descenso total entre {min} y {max} {unit}.',
  },
  files: {
    'too-big': 'Este archivo pesa más de 100 MB, más de lo que la calculadora puede leer.',
    'not-gpx': 'Eso no parece un archivo GPX. Elige un archivo .gpx.',
    unreadable: 'No se pudo leer este archivo. Puede estar dañado.',
    empty: 'Este archivo no tiene puntos.',
    'no-route': 'Este archivo no tiene ninguna ruta para caminar, solo lugares sueltos.',
  },
  noElevation: 'Este archivo no tiene elevación, así que ingresa el ascenso a mano.',
  live: {
    invalid: 'Revisa los campos resaltados para ver tu tiempo.',
    result: 'Naismith: {moving} en movimiento, {total} con descansos, regreso a las {back}.',
  },
};

export default ui;
