import type { PaceUi } from './en';

const ui: PaceUi = {
  convert: {
    invalidPace: 'Ingresa un ritmo como 5:30.',
    invalidSpeed: 'Ingresa una velocidad como 12.5.',
    slow: 'Demasiado lento para convertir.',
    fast: 'Más de 1000 km/h: eso es más rápido que un avión de pasajeros.',
  },
  picks: {
    walking: { name: 'Caminar', label: 'Caminar 5 km/h' },
    brisk: { name: 'Caminata rápida', label: 'Caminata rápida 6 km/h' },
    run: { name: 'Trote suave', label: 'Trote suave 6:00/km' },
    cycling: { name: 'Ciclismo', label: 'Ciclismo 20 km/h' },
    paddling: { name: 'Remo', label: 'Remo 6 km/h' },
    motorway: { name: 'Autopista', label: 'Autopista 120 km/h' },
  },
  pickedLive: 'Valor fijado: {name}.',
  presets: {
    '5k': '5 km',
    '10k': '10 km',
    half: 'Medio maratón',
    marathon: 'Maratón',
    '100k': '100 km',
    custom: 'Personalizada',
  },
  solve: {
    distance: 'Ingresa una distancia de 0.01 a 10000.',
    time: 'Ingresa un tiempo como 1:45:29 o 25:00.',
    pace: 'Ingresa un ritmo como 5:30.',
    timeRange: 'Ingresa un tiempo mayor que 0:00.',
    paceRange: 'Ingresa un ritmo de 0:01 a 99:59.',
    summary: '{result} · {speed}',
  },
};

export default ui;
