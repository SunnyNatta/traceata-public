import type { PluralForms } from '../../../lib/calc/words';
import type { FuelUi } from './en';

const stops: PluralForms = {
  one: '{n} parada para cargar combustible',
  many: '{n} de paradas para cargar combustible',
  other: '{n} paradas para cargar combustible',
};

const ui: FuelUi = {
  tankUnits: { l: 'L', usgal: 'gal EE. UU.', ukgal: 'gal imp.' },
  consumptionUnits: { l100: 'L/100 km', kml: 'km/L', mpgus: 'mpg (EE. UU.)', mpguk: 'mpg (imp.)' },
  results: {
    range: 'unos {n} {unit}',
    noStops: 'No hace falta cargar combustible',
    stops,
    by: 'antes del {unit} {n}',
    stop: 'Parada {index} · {by}',
    marker: 'Cargar combustible {by}',
  },
  fields: {
    tank: 'Ingresa un tamaño de tanque entre {min} y {max} {unit}.',
    consumption: 'Ingresa un consumo entre {min} y {max} {unit}.',
    overTank: 'La reserva debe ser menor que el tanque.',
    reserveAmount: 'Ingresa una reserva en {unit}, menor que el tanque.',
    reservePercent: 'Ingresa una reserva entre {min} y {max} %.',
    route: 'Ingresa una distancia entre {min} y {max} {unit}, o déjala vacía.',
  },
  files: {
    'too-big': 'Este archivo pesa más de 100 MB, más de lo que la calculadora puede leer.',
    'not-gpx': 'Eso no parece un archivo GPX. Elige un archivo .gpx.',
    unreadable: 'No se pudo leer este archivo. Puede estar dañado.',
    empty: 'Este archivo no tiene puntos.',
    'no-route': 'Este archivo no tiene ninguna ruta, solo lugares sueltos.',
  },
  live: {
    invalid: 'Revisa los campos resaltados para ver tu autonomía.',
    full: 'Autonomía con el tanque lleno: {range}.',
    usable: 'Autonomía antes de la reserva: {range}.',
    stops: '{stops}.',
  },
};

export default ui;
