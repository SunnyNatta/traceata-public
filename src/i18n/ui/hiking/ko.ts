import type { HikingUi } from './en';

const ui: HikingUi = {
  fields: {
    start: '출발 시각을 입력하세요(예: 08:00).',
    distance: '{min}에서 {max} {unit} 사이의 거리를 입력하세요.',
    climb: '{min}에서 {max} {unit} 사이의 총 상승을 입력하세요.',
    descent: '{min}에서 {max} {unit} 사이의 총 하강을 입력하세요.',
  },
  files: {
    'too-big': '이 파일은 100 MB가 넘어서 계산기가 읽을 수 없어요.',
    'not-gpx': 'GPX 파일이 아닌 것 같아요. .gpx 파일을 선택하세요.',
    unreadable: '이 파일을 읽을 수 없었어요. 손상되었을 수 있어요.',
    empty: '이 파일에는 지점이 없어요.',
    'no-route': '이 파일에는 걸을 경로가 없고 개별 장소만 있어요.',
  },
  noElevation: '이 파일에는 고도가 없어서 상승을 직접 입력해야 해요.',
  live: {
    invalid: '표시된 입력란을 확인하면 소요 시간이 보여요.',
    result: 'Naismith: 이동 {moving}, 휴식 포함 {total}, {back}까지 복귀.',
  },
};

export default ui;
