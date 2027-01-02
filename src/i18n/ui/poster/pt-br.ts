import type { Plural, PosterUi } from './en';

// The travel year poster's words, in Brazilian Portuguese. See en.ts for where each is used.
const forms = (set: Plural): Plural => set;

const ui: PosterUi = {
  files: {
    failed: {
      'too-big': 'Tem mais de 100 MB, mais do que o pôster consegue ler.',
      'not-gpx': 'Não parece ser um arquivo GPX.',
      unreadable: 'Danificado ou incompleto.',
      empty: 'Não tem trilha, rota nem pontos de passagem.',
      'no-track': 'Só tem pontos de passagem, nenhuma trilha ou rota para desenhar.',
    },
    failedLine: '{name}: {reason}',
    tooMany: forms({
      one: 'Só cabem {max} arquivos num pôster. {n} arquivo não foi adicionado.',
      many: 'Só cabem {max} arquivos num pôster. {n} de arquivos não foram adicionados.',
      other: 'Só cabem {max} arquivos num pôster. {n} arquivos não foram adicionados.',
    }),
    tooLarge: forms({
      one: 'Estes arquivos somam mais de 500 MB, mais do que o pôster consegue ler. {n} arquivo não foi adicionado.',
      many: 'Estes arquivos somam mais de 500 MB, mais do que o pôster consegue ler. {n} de arquivos não foram adicionados.',
      other:
        'Estes arquivos somam mais de 500 MB, mais do que o pôster consegue ler. {n} arquivos não foram adicionados.',
    }),
    reading: forms({
      one: 'Lendo {done} de {total} arquivo…',
      many: 'Lendo {done} de {total} de arquivos…',
      other: 'Lendo {done} de {total} arquivos…',
    }),
    failedSummary: forms({
      one: 'Não foi possível ler {n} arquivo, e ele ficou de fora.',
      many: 'Não foi possível ler {n} de arquivos, e eles ficaram de fora.',
      other: 'Não foi possível ler {n} arquivos, e eles ficaram de fora.',
    }),
    nothingReadable: 'Nenhum destes arquivos pôde ser lido, então não há nada para pôr num pôster.',
    untimed: forms({
      one: '{n} arquivo sem horários só aparece em Todos os anos.',
      many: '{n} de arquivos sem horários só aparecem em Todos os anos.',
      other: '{n} arquivos sem horários só aparecem em Todos os anos.',
    }),
    added: forms({
      one: '{n} arquivo adicionado',
      many: '{n} de arquivos adicionados',
      other: '{n} arquivos adicionados',
    }),
    duplicates: forms({
      one: '{n} arquivo já tinha sido adicionado.',
      many: '{n} de arquivos já tinham sido adicionados.',
      other: '{n} arquivos já tinham sido adicionados.',
    }),
  },
  allYears: 'Todos os anos',
  sizes: {
    square: '2160 × 2160 px.',
    story: '1080 × 1920 px.',
    print: '2339 × 3307 px: A3 retrato a 200 dpi.',
  },
  making: 'Criando o pôster…',
  saved: '{name} salvo.',
  shareFailed: 'Não foi possível compartilhar o pôster. Baixe-o.',
  drawFailed: 'Não foi possível desenhar o pôster neste navegador.',
  fileName: 'poster',
  title: { year: 'Meu {year} em movimento', all: 'Minhas viagens' },
  totals: {
    distance: 'Distância',
    climb: 'Subida',
    moving: 'Tempo em movimento',
    days: 'Dias na estrada',
    trips: 'Viagens',
    countries: 'Países',
    regions: 'Regiões',
  },
  hours: 'h',
  minutes: 'min',
  more: forms({ one: '+ {n} outro', many: '+ {n} outros', other: '+ {n} outros' }),
  description: {
    head: 'Pôster: {title}.',
    withTotals: '{head} {totals}.',
    untitled: 'sem título',
    separator: ', ',
    names: '{total}: {names}',
    distance: '{value} {unit}',
    climb: '{value} {unit} de subida',
    moving: '{value} {unit} em movimento',
    days: forms({
      one: '{value} dia na estrada',
      many: '{value} de dias na estrada',
      other: '{value} dias na estrada',
    }),
    trips: forms({ one: '{value} viagem', many: '{value} de viagens', other: '{value} viagens' }),
    countries: forms({ one: '{value} país', many: '{value} de países', other: '{value} países' }),
    regions: forms({ one: '{value} região', many: '{value} de regiões', other: '{value} regiões' }),
  },
};

export default ui;
