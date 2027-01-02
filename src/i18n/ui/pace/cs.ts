import type { PaceUi } from './en';

const ui: PaceUi = {
  convert: {
    invalidPace: 'Zadej tempo, třeba 5:30.',
    invalidSpeed: 'Zadej rychlost, třeba 12,5.',
    slow: 'Příliš pomalé na převod.',
    fast: 'Přes 1 000 km/h: to je rychlejší než dopravní letadlo.',
  },
  picks: {
    walking: { name: 'Chůze', label: 'Chůze 5 km/h' },
    brisk: { name: 'Svižná chůze', label: 'Svižná chůze 6 km/h' },
    run: { name: 'Lehký běh', label: 'Lehký běh 6:00/km' },
    cycling: { name: 'Cyklistika', label: 'Cyklistika 20 km/h' },
    paddling: { name: 'Pádlování', label: 'Pádlování 6 km/h' },
    motorway: { name: 'Dálnice', label: 'Dálnice 120 km/h' },
  },
  pickedLive: 'Nastaveno: {name}.',
  presets: {
    '5k': '5 km',
    '10k': '10 km',
    half: 'Půlmaraton',
    marathon: 'Maraton',
    '100k': '100 km',
    custom: 'Vlastní',
  },
  solve: {
    distance: 'Zadej vzdálenost od 0.01 do 10\u00a0000.',
    time: 'Zadej čas, třeba 1:45:29 nebo 25:00.',
    pace: 'Zadej tempo, třeba 5:30.',
    timeRange: 'Zadej čas větší než 0:00.',
    paceRange: 'Zadej tempo od 0:01 do 99:59.',
    summary: '{result} · {speed}',
  },
};

export default ui;
