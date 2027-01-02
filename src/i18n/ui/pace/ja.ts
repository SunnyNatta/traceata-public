import type { PaceUi } from './en';

const ui: PaceUi = {
  convert: {
    invalidPace: 'ペースを入力してください（例：5:30）。',
    invalidSpeed: '速度を入力してください（例：12.5）。',
    slow: '遅すぎて換算できません。',
    fast: '1,000 km/hを超えています。旅客機より速い速度です。',
  },
  picks: {
    walking: { name: 'ウォーキング', label: 'ウォーキング 5 km/h' },
    brisk: { name: '早歩き', label: '早歩き 6 km/h' },
    run: { name: 'ゆっくりラン', label: 'ゆっくりラン 6:00/km' },
    cycling: { name: 'サイクリング', label: 'サイクリング 20 km/h' },
    paddling: { name: 'パドリング', label: 'パドリング 6 km/h' },
    motorway: { name: '高速道路', label: '高速道路 120 km/h' },
  },
  pickedLive: '{name}に設定しました。',
  presets: {
    '5k': '5 km',
    '10k': '10 km',
    half: 'ハーフマラソン',
    marathon: 'マラソン',
    '100k': '100 km',
    custom: 'カスタム',
  },
  solve: {
    distance: '0.01〜10,000の距離を入力してください。',
    time: '時間を入力してください（例：1:45:29、25:00）。',
    pace: 'ペースを入力してください（例：5:30）。',
    timeRange: '0:00より長い時間を入力してください。',
    paceRange: '0:01〜99:59のペースを入力してください。',
    summary: '{result} · {speed}',
  },
};

export default ui;
