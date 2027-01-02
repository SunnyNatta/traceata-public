import type { PaceUi } from './en';

// The pace and speed converter's words, in Brazilian Portuguese. See en.ts for where each is used.
const ui: PaceUi = {
  convert: {
    invalidPace: 'Digite um ritmo como 5:30.',
    invalidSpeed: 'Digite uma velocidade como 12,5.',
    slow: 'Lento demais para converter.',
    fast: 'Mais de 1.000 km/h: isso é mais rápido que um avião de passageiros.',
  },
  picks: {
    walking: { name: 'Caminhada', label: 'Caminhada 5 km/h' },
    brisk: { name: 'Caminhada rápida', label: 'Caminhada rápida 6 km/h' },
    run: { name: 'Corrida leve', label: 'Corrida leve 6:00/km' },
    cycling: { name: 'Ciclismo', label: 'Ciclismo 20 km/h' },
    paddling: { name: 'Remo', label: 'Remo 6 km/h' },
    motorway: { name: 'Rodovia', label: 'Rodovia 120 km/h' },
  },
  pickedLive: 'Definido como {name}.',
  presets: {
    '5k': '5 km',
    '10k': '10 km',
    half: 'Meia maratona',
    marathon: 'Maratona',
    '100k': '100 km',
    custom: 'Personalizada',
  },
  solve: {
    distance: 'Digite uma distância de 0.01 a 10000.',
    time: 'Digite um tempo como 1:45:29 ou 25:00.',
    pace: 'Digite um ritmo como 5:30.',
    timeRange: 'Digite um tempo acima de 0:00.',
    paceRange: 'Digite um ritmo de 0:01 a 99:59.',
    summary: '{result} · {speed}',
  },
};

export default ui;
