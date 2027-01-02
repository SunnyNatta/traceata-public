import type { PaceUi } from './en';

const ui: PaceUi = {
  convert: {
    invalidPace: 'Gib eine Pace wie 5:30 ein.',
    invalidSpeed: 'Gib eine Geschwindigkeit wie 12,5 ein.',
    slow: 'Zu langsam zum Umrechnen.',
    fast: 'Über 1.000 km/h: schneller als ein Passagierflugzeug.',
  },
  picks: {
    walking: { name: 'Gehen', label: 'Gehen 5 km/h' },
    brisk: { name: 'Zügiges Gehen', label: 'Zügig 6 km/h' },
    run: { name: 'Lockerer Lauf', label: 'Locker laufen 6:00/km' },
    cycling: { name: 'Radfahren', label: 'Radfahren 20 km/h' },
    paddling: { name: 'Paddeln', label: 'Paddeln 6 km/h' },
    motorway: { name: 'Autobahn', label: 'Autobahn 120 km/h' },
  },
  pickedLive: 'Auf {name} gestellt.',
  presets: {
    '5k': '5 km',
    '10k': '10 km',
    half: 'Halbmarathon',
    marathon: 'Marathon',
    '100k': '100 km',
    custom: 'Eigene',
  },
  solve: {
    distance: 'Gib eine Strecke von 0,01 bis 10.000 ein.',
    time: 'Gib eine Zeit wie 1:45:29 oder 25:00 ein.',
    pace: 'Gib eine Pace wie 5:30 ein.',
    timeRange: 'Gib eine Zeit über 0:00 ein.',
    paceRange: 'Gib eine Pace von 0:01 bis 99:59 ein.',
    summary: '{result} · {speed}',
  },
};

export default ui;
