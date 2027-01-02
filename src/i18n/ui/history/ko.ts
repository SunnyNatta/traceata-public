import type { HistoryUi, Plural } from './en';

const forms = (set: Plural): Plural => set;

const ui: HistoryUi = {
  failed: {
    'not-json': '이 파일은 위치 기록 내보내기 파일이 아니에요(JSON이 아니에요).',
    'unknown-shape':
      '이 뷰어가 아는 위치 기록 내보내기 형식의 JSON 파일이 아니에요. Google Maps 앱의 타임라인 내보내기와 Google Takeout의 Records.json을 읽을 수 있어요.',
    'too-big': '이 파일은 512 MB가 넘어서 브라우저의 뷰어로 열 수 없어요.',
    'out-of-memory':
      '이 파일을 읽는 중 브라우저의 메모리가 부족해졌어요. 메모리가 더 많은 컴퓨터나 더 작은 내보내기 파일을 사용해 보세요.',
  },
  reading: '{name} 읽는 중… {percent}',
  parsing: forms({ other: '기록 {n}개 정리 중…' }),
  skipped: forms({ other: '사용할 수 없는 기록 {n}개를 건너뛰었어요.' }),
  announce: forms({
    other: '{label} 표시 중: {distance}, 국가 {n}곳.',
  }),
  everything: '전체',
  range: '{from} – {to}',
  summary: '{name}: {range}',
  allYears: '전체',
  distance: '{value}\u00a0{unit}',
  dayDistance: '{value} {unit}',
  wayValue: '{distance} · {percent}',
  nights: forms({ other: '{n}박' }),
  factSeparator: ' · ',
  listSeparator: ', ',
  show: '보기',
  showLabel: '{dates}을(를) 지도에서 보기',
  save: 'GPX로 저장',
  saveLabel: '{dates}을(를) GPX로 저장',
  making: 'GPX 파일 만드는 중…',
  saved: '{name}을(를) 저장했어요.',
  gpxFailed: 'GPX 파일을 만들 수 없었어요.',
  moves: {
    driving: '자동차',
    walking: '걷기',
    cycling: '자전거',
    bus: '버스',
    rail: '기차, 지하철, 트램',
    flying: '비행기',
    boat: '배',
    running: '달리기',
    motorcycle: '모터사이클',
    other: '기타',
  },
  visits: {
    home: '집',
    work: '직장',
    searched: '검색한 주소',
    saved: '저장한 장소',
    place: '장소',
  },
  day: {
    times: '{from}–{to}',
    visit: '{times} · 방문 · {label}',
    move: '{times} · {label}',
    moveWithDistance: '{times} · {label} · {distance}',
  },
  creator: 'Traceata 위치 기록 뷰어',
  fileName: '위치-기록',
  map: {
    windowsHelp: 'Ctrl + 스크롤로 지도를 확대·축소하세요',
    macHelp: '\u2318 + 스크롤로 지도를 확대·축소하세요',
    mobileHelp: '두 손가락으로 지도를 움직이세요',
  },
};

export default ui;
