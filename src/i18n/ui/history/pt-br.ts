import type { HistoryUi, Plural } from './en';

// The location history viewer's words, in Brazilian Portuguese. See en.ts for where each is used.
const forms = (set: Plural): Plural => set;

const ui: HistoryUi = {
  failed: {
    'not-json': 'Este arquivo não é uma exportação de histórico de localização (não é JSON).',
    'unknown-shape':
      'Este arquivo JSON não é uma exportação de histórico de localização que este visualizador conheça. Ele lê exportações da Linha do tempo (Timeline) do app Google Maps e o Records.json do Google Takeout.',
    'too-big': 'Este arquivo tem mais de 512 MB, mais do que o visualizador consegue abrir num navegador.',
    'out-of-memory':
      'Seu navegador ficou sem memória ao ler este arquivo. Tente num computador com mais memória ou com uma exportação menor.',
  },
  reading: 'Lendo {name}… {percent}',
  parsing: forms({
    one: 'Organizando {n} registro…',
    many: 'Organizando {n} de registros…',
    other: 'Organizando {n} registros…',
  }),
  skipped: forms({
    one: '{n} registro inutilizável foi ignorado.',
    many: '{n} de registros inutilizáveis foram ignorados.',
    other: '{n} registros inutilizáveis foram ignorados.',
  }),
  announce: forms({
    one: 'Mostrando {label}: {distance}, {n} país.',
    many: 'Mostrando {label}: {distance}, {n} de países.',
    other: 'Mostrando {label}: {distance}, {n} países.',
  }),
  everything: 'tudo',
  range: '{from} – {to}',
  summary: '{name}: {range}',
  allYears: 'Todos',
  distance: '{value}\u00a0{unit}',
  dayDistance: '{value} {unit}',
  wayValue: '{distance} · {percent}',
  nights: forms({ one: '{n} noite', many: '{n} de noites', other: '{n} noites' }),
  factSeparator: ' · ',
  listSeparator: ', ',
  show: 'Mostrar',
  showLabel: 'Mostrar {dates} no mapa',
  save: 'Salvar como GPX',
  saveLabel: 'Salvar {dates} como GPX',
  making: 'Criando o arquivo GPX…',
  saved: '{name} salvo.',
  gpxFailed: 'Não foi possível criar o arquivo GPX.',
  moves: {
    driving: 'De carro',
    walking: 'A pé',
    cycling: 'De bicicleta',
    bus: 'Ônibus',
    rail: 'Trem, metrô ou bonde',
    flying: 'Avião',
    boat: 'Barco',
    running: 'Corrida',
    motorcycle: 'Moto',
    other: 'Outro',
  },
  visits: {
    home: 'Casa',
    work: 'Trabalho',
    searched: 'Endereço pesquisado',
    saved: 'Lugar salvo',
    place: 'Lugar',
  },
  day: {
    times: '{from}–{to}',
    visit: '{times} · Visita · {label}',
    move: '{times} · {label}',
    moveWithDistance: '{times} · {label} · {distance}',
  },
  creator: 'Visualizador de histórico de localização do Traceata',
  fileName: 'historico-de-localizacao',
  map: {
    windowsHelp: 'Use Ctrl + rolagem para ampliar o mapa',
    macHelp: 'Use \u2318 + rolagem para ampliar o mapa',
    mobileHelp: 'Use dois dedos para mover o mapa',
  },
};

export default ui;
