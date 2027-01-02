import type { DaylightUi } from './en';

const ui: DaylightUi = {
  none: '이날에는 없어요',
  waiting: '장소를 선택하면 일광 시간이 보여요.',
  fixFields: '표시된 입력란을 고치면 일광 시간이 보여요.',
  fields: {
    lat: {
      empty: '위도를 입력하거나 지도를 사용하세요.',
      invalid: '-90에서 90 사이의 위도를 입력하세요(예: 48.8584 또는 48.8584 N).',
    },
    lon: {
      empty: '경도를 입력하거나 지도를 사용하세요.',
      invalid: '-180에서 180 사이의 경도를 입력하세요(예: 2.2945 또는 2.2945 E).',
    },
    date: { empty: '날짜를 선택하세요.', invalid: '1900년에서 2100년 사이의 날짜를 선택하세요.' },
  },
  geo: {
    denied: '위치 접근이 허용되지 않았어요. 좌표를 입력하거나 지도에서 장소를 고르세요.',
    unavailable: '현재 위치를 찾을 수 없었어요. 좌표를 입력하거나 지도에서 장소를 고르세요.',
  },
  files: {
    'too-big': '이 파일은 100 MB가 넘어요. 더 작은 GPX를 고르세요.',
    'not-gpx': 'GPX 파일이 아닌 것 같아요. .gpx 파일을 고르세요.',
    unreadable: '이 파일을 읽을 수 없었어요. 다른 GPX를 사용해 보세요.',
    empty: '이 GPX에는 지점이 없어요.',
    'no-points': '이 GPX에는 시작할 지점이 없어요.',
  },
  zoneHint: '이 시간대는 장소와 멀리 떨어져 있는 것 같아요. 맞는 시간대인가요?',
  polar: {
    day: '이날에는 해가 지지 않아요(백야).',
    night: '이날에는 해가 뜨지 않아요(극야).',
  },
  times: {
    nextDay: '{time}(다음 날)',
    previousDay: '{time}(전날)',
    span: '{start}–{end}',
    twilight: '첫 햇빛 {first} · 마지막 햇빛 {last}',
    pair: '아침 {morning} · 저녁 {evening}',
  },
  back: {
    waiting: '출발 시각과 밖에 있을 시간을 입력하세요.',
    badStart: '출발 시각을 입력하세요(예: 08:30).',
    badDuration: '밖에 있을 시간을 시간과 분으로 입력하세요(예: 5:30, 최대 48시간).',
    noDark: '이날에는 마지막 햇빛이 있을 만큼 어두워지지 않아요.',
    noLight: '이날에는 햇빛이 없어서 마지막 햇빛도 없어요.',
    noPlace: '먼저 장소를 선택하세요.',
    atLastLight: '{back}에 돌아와요. 딱 마지막 햇빛({last})이에요.',
    before: '{back}에 돌아와요. 마지막 햇빛({last})보다 {margin} 빨라요.',
    after: '{back}에 돌아와요. 마지막 햇빛보다 {margin} 늦어요. 밝을 때 돌아오려면 {latest}까지 출발하세요.',
  },
  year: {
    noSunrise: '일출 없음',
    noSunset: '일몰 없음',
    caption: '{year}년 매월 1일과 15일의 일출, 일몰, 낮 길이({zone} 기준)',
  },
  zones: {
    other: '기타',
    device: '이 기기({zone})',
    file: '파일 기준({offset})',
  },
  live: {
    sunrise: '일출 {time}.',
    sunset: '일몰 {time}.',
    civil: '시민 박명 {times}.',
  },
  chosenPlace: '선택한 장소',
  fromFile: {
    line: '{from}: {details}.',
    separator: ', ',
    start: '첫 지점에서 시작',
    date: '{date}',
    offset: '{offset}(파일 기준)',
  },
};

export default ui;
