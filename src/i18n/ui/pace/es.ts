import type { PaceUi } from './en';

const ui: PaceUi = {
  convert: {
    invalidPace: 'Introduce un ritmo como 5:30.',
    invalidSpeed: 'Introduce una velocidad como 12,5.',
    slow: 'Demasiado lento para convertirlo.',
    fast: 'Más de 1000 km/h: eso es más rápido que un avión de pasajeros.',
  },
  picks: {
    walking: { name: 'Caminar', label: 'Caminar 5 km/h' },
    brisk: { name: 'Paso ligero', label: 'Paso ligero 6 km/h' },
    run: { name: 'Carrera suave', label: 'Carrera suave 6:00/km' },
    cycling: { name: 'Ciclismo', label: 'Ciclismo 20 km/h' },
    paddling: { name: 'Piragüismo', label: 'Piragüismo 6 km/h' },
    motorway: { name: 'Autopista', label: 'Autopista 120 km/h' },
  },
  pickedLive: 'Seleccionado: {name}.',
  presets: {
    '5k': '5 km',
    '10k': '10 km',
    half: 'Media maratón',
    marathon: 'Maratón',
    '100k': '100 km',
    custom: 'Personalizada',
  },
  solve: {
    distance: 'Introduce una distancia de 0.01 a 10000.',
    time: 'Introduce un tiempo como 1:45:29 o 25:00.',
    pace: 'Introduce un ritmo como 5:30.',
    timeRange: 'Introduce un tiempo superior a 0:00.',
    paceRange: 'Introduce un ritmo de 0:01 a 99:59.',
    summary: '{result} · {speed}',
  },
};

export default ui;
