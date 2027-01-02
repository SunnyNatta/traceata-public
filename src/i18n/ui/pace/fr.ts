import type { PaceUi } from './en';

// The pace and speed converter's words, in French.
const ui: PaceUi = {
  convert: {
    invalidPace: 'Saisissez une allure, par exemple 5:30.',
    invalidSpeed: 'Saisissez une vitesse, par exemple 12,5.',
    slow: 'Trop lent pour être converti.',
    fast: 'Plus de 1\u202f000 km/h\u00a0: c’est plus rapide qu’un avion de ligne.',
  },
  picks: {
    walking: { name: 'Marche', label: 'Marche 5 km/h' },
    brisk: { name: 'Marche rapide', label: 'Marche rapide 6 km/h' },
    run: { name: 'Footing', label: 'Footing 6:00/km' },
    cycling: { name: 'Vélo', label: 'Vélo 20 km/h' },
    paddling: { name: 'Pagaie', label: 'Pagaie 6 km/h' },
    motorway: { name: 'Autoroute', label: 'Autoroute 120 km/h' },
  },
  pickedLive: 'Réglé sur {name}.',
  presets: {
    '5k': '5 km',
    '10k': '10 km',
    half: 'Semi-marathon',
    marathon: 'Marathon',
    '100k': '100 km',
    custom: 'Personnalisé',
  },
  solve: {
    distance: 'Saisissez une distance de 0.01 à 10\u202f000.',
    time: 'Saisissez un temps, par exemple 1:45:29 ou 25:00.',
    pace: 'Saisissez une allure, par exemple 5:30.',
    timeRange: 'Saisissez un temps supérieur à 0:00.',
    paceRange: 'Saisissez une allure de 0:01 à 99:59.',
    summary: '{result} · {speed}',
  },
};

export default ui;
