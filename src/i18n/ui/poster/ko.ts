import type { Plural, PosterUi } from './en';

const forms = (set: Plural): Plural => set;

const ui: PosterUi = {
  files: {
    failed: {
      'too-big': '100 MB가 넘어서 포스터에서 읽을 수 없어요.',
      'not-gpx': 'GPX 파일이 아닌 것 같아요.',
      unreadable: '손상되었거나 중간에 잘렸어요.',
      empty: '트랙, 경로, 경유 지점이 없어요.',
      'no-track': '경유 지점만 있고 그릴 트랙이나 경로가 없어요.',
    },
    failedLine: '{name}: {reason}',
    tooMany: forms({
      other: '포스터 하나에는 파일 {max}개까지만 넣을 수 있어요. 파일 {n}개를 추가하지 않았어요.',
    }),
    tooLarge: forms({
      other: '파일 합계가 500 MB를 넘어 포스터에서 읽을 수 없어요. 파일 {n}개를 추가하지 않았어요.',
    }),
    reading: forms({ other: '파일 {total}개 중 {done}개 읽는 중…' }),
    failedSummary: forms({
      other: '파일 {n}개를 읽을 수 없어서 제외했어요.',
    }),
    nothingReadable: '읽을 수 있는 파일이 없어서 포스터에 넣을 내용이 없어요.',
    untimed: forms({
      other: '시간이 없는 파일 {n}개는 모든 연도에만 나와요.',
    }),
    added: forms({ other: '파일 {n}개 추가됨' }),
    duplicates: forms({
      other: '파일 {n}개는 이미 추가되어 있어요.',
    }),
  },
  allYears: '모든 연도',
  sizes: {
    square: '2160 × 2160 px.',
    story: '1080 × 1920 px.',
    print: '2339 × 3307 px: 200 dpi의 A3 세로.',
  },
  making: '포스터 만드는 중…',
  saved: '{name}을(를) 저장했어요.',
  shareFailed: '포스터를 공유할 수 없었어요. 대신 다운로드하세요.',
  drawFailed: '이 브라우저에서는 포스터를 그릴 수 없었어요.',
  fileName: '포스터',
  title: { year: '{year}년, 나의 길', all: '나의 여행' },
  totals: {
    distance: '거리',
    climb: '상승',
    moving: '이동 시간',
    days: '이동한 날',
    trips: '여행',
    countries: '국가',
    regions: '지역',
  },
  hours: '시간',
  minutes: '분',
  more: forms({ other: '+ {n}곳 더' }),
  description: {
    head: '포스터: {title}.',
    withTotals: '{head} {totals}.',
    untitled: '제목 없음',
    separator: ', ',
    names: '{total}: {names}',
    distance: '{value} {unit}',
    climb: '상승 {value} {unit}',
    moving: '이동 {value} {unit}',
    days: forms({ other: '이동한 날 {value}일' }),
    trips: forms({ other: '여행 {value}개' }),
    countries: forms({ other: '국가 {value}곳' }),
    regions: forms({ other: '지역 {value}곳' }),
  },
};

export default ui;
