// The fuel range calculator's words, in Brazilian Portuguese. See en.ts for where each is used.
import type { PluralForms } from '../../../lib/calc/words';
import type { FuelUi } from './en';

/** The route's fuel stops; {n} is how many (never 0: that is `noStops`). */
const stops: PluralForms = {
  one: '{n} parada para abastecer',
  many: '{n} de paradas para abastecer',
  other: '{n} paradas para abastecer',
};

const ui: FuelUi = {
  tankUnits: { l: 'L', usgal: 'gal (EUA)', ukgal: 'gal (RU)' },
  consumptionUnits: { l100: 'L/100 km', kml: 'km/L', mpgus: 'mpg (EUA)', mpguk: 'mpg (RU)' },
  results: {
    range: 'cerca de {n} {unit}',
    noStops: 'Nenhuma parada para abastecer',
    stops,
    by: 'até o {unit} {n}',
    stop: 'Parada {index} · {by}',
    marker: 'Abastecer {by}',
  },
  fields: {
    tank: 'Digite um tanque entre {min} e {max} {unit}.',
    consumption: 'Digite um consumo entre {min} e {max} {unit}.',
    overTank: 'A reserva precisa ser menor que o tanque.',
    reserveAmount: 'Digite uma reserva em {unit}, menor que o tanque.',
    reservePercent: 'Digite uma reserva entre {min} e {max} %.',
    route: 'Digite uma distância entre {min} e {max} {unit} ou deixe em branco.',
  },
  files: {
    'too-big': 'Este arquivo tem mais de 100 MB, mais do que a calculadora consegue ler.',
    'not-gpx': 'Isso não parece ser um arquivo GPX. Escolha um arquivo .gpx.',
    unreadable: 'Não foi possível ler este arquivo. Ele pode estar danificado.',
    empty: 'Este arquivo não tem nenhum ponto.',
    'no-route': 'Este arquivo não tem rota, só lugares avulsos.',
  },
  live: {
    invalid: 'Confira os campos destacados para ver sua autonomia.',
    full: 'Autonomia com tanque cheio {range}.',
    usable: 'Autonomia antes da reserva {range}.',
    stops: '{stops}.',
  },
};

export default ui;
