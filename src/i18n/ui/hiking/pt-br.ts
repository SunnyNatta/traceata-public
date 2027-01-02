import type { HikingUi } from './en';

// The hiking time calculator's words, in Brazilian Portuguese. See en.ts for where each is used.
const ui: HikingUi = {
  fields: {
    start: 'Digite um horário de saída, como 08:00.',
    distance: 'Digite uma distância entre {min} e {max} {unit}.',
    climb: 'Digite uma subida total entre {min} e {max} {unit}.',
    descent: 'Digite uma descida total entre {min} e {max} {unit}.',
  },
  files: {
    'too-big': 'Este arquivo tem mais de 100 MB, mais do que a calculadora consegue ler.',
    'not-gpx': 'Isso não parece ser um arquivo GPX. Escolha um arquivo .gpx.',
    unreadable: 'Não foi possível ler este arquivo. Ele pode estar danificado.',
    empty: 'Este arquivo não tem nenhum ponto.',
    'no-route': 'Este arquivo não tem rota para caminhar, só lugares avulsos.',
  },
  noElevation: 'Este arquivo não tem elevação, então digite a subida à mão.',
  live: {
    invalid: 'Confira os campos destacados para ver seu tempo.',
    result: 'Naismith: {moving} em movimento, {total} com pausas, de volta às {back}.',
  },
};

export default ui;
