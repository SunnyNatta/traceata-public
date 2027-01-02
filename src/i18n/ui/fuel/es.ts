import type { PluralForms } from '../../../lib/calc/words';
import type { FuelUi } from './en';

const stops: PluralForms = {
  one: '{n} parada para repostar',
  many: '{n} de paradas para repostar',
  other: '{n} paradas para repostar',
};

const ui: FuelUi = {
  tankUnits: { l: 'L', usgal: 'gal (EE. UU.)', ukgal: 'gal (R. U.)' },
  consumptionUnits: { l100: 'L/100 km', kml: 'km/L', mpgus: 'mpg (EE. UU.)', mpguk: 'mpg (R. U.)' },
  results: {
    range: 'unos {n} {unit}',
    noStops: 'No hace falta repostar',
    stops,
    by: 'antes del {unit} {n}',
    stop: 'Parada {index} · {by}',
    marker: 'Repostar {by}',
  },
  fields: {
    tank: 'Introduce un depósito de entre {min} y {max} {unit}.',
    consumption: 'Introduce un consumo entre {min} y {max} {unit}.',
    overTank: 'La reserva debe ser menor que el depósito.',
    reserveAmount: 'Introduce una reserva en {unit}, menor que el depósito.',
    reservePercent: 'Introduce una reserva entre {min} y {max} %.',
    route: 'Introduce una distancia entre {min} y {max} {unit}, o déjala vacía.',
  },
  files: {
    'too-big': 'Este archivo supera los 100 MB, más de lo que la calculadora puede leer.',
    'not-gpx': 'Esto no parece un archivo GPX. Elige un archivo .gpx.',
    unreadable: 'No se ha podido leer este archivo. Puede que esté dañado.',
    empty: 'Este archivo no tiene ningún punto.',
    'no-route': 'Este archivo no tiene ninguna ruta, solo lugares sueltos.',
  },
  live: {
    invalid: 'Revisa los campos marcados para ver tu autonomía.',
    full: 'Autonomía con el depósito lleno: {range}.',
    usable: 'Autonomía antes de la reserva: {range}.',
    stops: '{stops}.',
  },
};

export default ui;
