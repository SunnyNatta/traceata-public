import type { PaceUi } from './en';

const ui: PaceUi = {
  convert: {
    invalidPace: 'Wpisz tempo, np. 5:30.',
    invalidSpeed: 'Wpisz prędkość, np. 12,5.',
    slow: 'Za wolno, by przeliczyć.',
    fast: 'Ponad 1000 km/h: to szybciej niż samolot pasażerski.',
  },
  picks: {
    walking: { name: 'Spacer', label: 'Spacer 5 km/h' },
    brisk: { name: 'Szybki marsz', label: 'Szybki marsz 6 km/h' },
    run: { name: 'Lekki bieg', label: 'Lekki bieg 6:00/km' },
    cycling: { name: 'Rower', label: 'Rower 20 km/h' },
    paddling: { name: 'Wiosłowanie', label: 'Wiosłowanie 6 km/h' },
    motorway: { name: 'Autostrada', label: 'Autostrada 120 km/h' },
  },
  pickedLive: 'Ustawiono: {name}.',
  presets: {
    '5k': '5 km',
    '10k': '10 km',
    half: 'Półmaraton',
    marathon: 'Maraton',
    '100k': '100 km',
    custom: 'Własny',
  },
  solve: {
    distance: 'Wpisz dystans od 0.01 do 10 000.',
    time: 'Wpisz czas, np. 1:45:29 lub 25:00.',
    pace: 'Wpisz tempo, np. 5:30.',
    timeRange: 'Wpisz czas większy niż 0:00.',
    paceRange: 'Wpisz tempo od 0:01 do 99:59.',
    summary: '{result} · {speed}',
  },
};

export default ui;
