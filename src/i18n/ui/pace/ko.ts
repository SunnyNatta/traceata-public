import type { PaceUi } from './en';

const ui: PaceUi = {
  convert: {
    invalidPace: '5:30처럼 페이스를 입력하세요.',
    invalidSpeed: '12.5처럼 속도를 입력하세요.',
    slow: '너무 느려서 변환할 수 없어요.',
    fast: '1,000 km/h 초과: 여객기보다 빨라요.',
  },
  picks: {
    walking: { name: '걷기', label: '걷기 5 km/h' },
    brisk: { name: '빠르게 걷기', label: '빠르게 걷기 6 km/h' },
    run: { name: '가벼운 달리기', label: '가벼운 달리기 6:00/km' },
    cycling: { name: '자전거', label: '자전거 20 km/h' },
    paddling: { name: '패들링', label: '패들링 6 km/h' },
    motorway: { name: '고속도로', label: '고속도로 120 km/h' },
  },
  pickedLive: '{name}(으)로 설정했어요.',
  presets: {
    '5k': '5 km',
    '10k': '10 km',
    half: '하프 마라톤',
    marathon: '마라톤',
    '100k': '100 km',
    custom: '직접 입력',
  },
  solve: {
    distance: '0.01에서 10,000 사이의 거리를 입력하세요.',
    time: '1:45:29나 25:00처럼 시간을 입력하세요.',
    pace: '5:30처럼 페이스를 입력하세요.',
    timeRange: '0:00보다 긴 시간을 입력하세요.',
    paceRange: '0:01에서 99:59 사이의 페이스를 입력하세요.',
    summary: '{result} · {speed}',
  },
};

export default ui;
