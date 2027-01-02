import type { PaceUi } from './en';

const ui: PaceUi = {
  convert: {
    invalidPace: 'Inserisci un passo come 5:30.',
    invalidSpeed: 'Inserisci una velocità come 12,5.',
    slow: 'Troppo lento da convertire.',
    fast: 'Oltre 1.000 km/h: è più veloce di un aereo di linea.',
  },
  picks: {
    walking: { name: 'Camminata', label: 'Camminata 5 km/h' },
    brisk: { name: 'Camminata veloce', label: 'Camminata veloce 6 km/h' },
    run: { name: 'Corsa leggera', label: 'Corsa leggera 6:00/km' },
    cycling: { name: 'Ciclismo', label: 'Ciclismo 20 km/h' },
    paddling: { name: 'Pagaiata', label: 'Pagaiata 6 km/h' },
    motorway: { name: 'Autostrada', label: 'Autostrada 120 km/h' },
  },
  pickedLive: 'Impostato su {name}.',
  presets: {
    '5k': '5 km',
    '10k': '10 km',
    half: 'Mezza maratona',
    marathon: 'Maratona',
    '100k': '100 km',
    custom: 'Personalizzata',
  },
  solve: {
    distance: 'Inserisci una distanza da 0,01 a 10.000.',
    time: 'Inserisci un tempo come 1:45:29 o 25:00.',
    pace: 'Inserisci un passo come 5:30.',
    timeRange: 'Inserisci un tempo superiore a 0:00.',
    paceRange: 'Inserisci un passo da 0:01 a 99:59.',
    summary: '{result} · {speed}',
  },
};

export default ui;
