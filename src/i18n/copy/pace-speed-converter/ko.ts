import type { PaceSpeedConverterCopy } from './en';

const copy: PaceSpeedConverterCopy = {
  title: '페이스 km/h 변환기: min/km, km/h, mph | Traceata',
  description:
    '페이스를 km/h나 mph로, km/h를 min/km로 바꾸세요. 12 km/h는 1 km당 5:00이에요. 페이스나 속도를 입력하거나 표에서 읽으세요. 무료, 브라우저에서 작동해요.',
  faqs: [
    {
      q: 'min/km를 km/h로 어떻게 바꾸나요?',
      a: '60을 분 단위 페이스로 나누세요. 5:30 페이스는 5.5분이므로 60 ÷ 5.5 = 10.9 km/h예요. 반대로 바꾸려면 60을 속도로 나누세요. 12 km/h는 60 ÷ 12 = 1킬로미터당 5분, 즉 5:00이에요. 위에 어느 쪽이든 입력하면 나머지가 채워져요.',
    },
    {
      q: '적당한 걷기 페이스는 얼마인가요?',
      a: '대부분의 성인은 평지에서 4~6 km/h로 걸어요. 1킬로미터당 15:00~10:00, 또는 2.5~3.7 mph예요. 오르막, 배낭, 험한 길에서는 더 느려요. 정답은 없어요. 편하게 유지할 수 있는 페이스가 내 페이스예요.',
    },
    {
      q: '노트는 뭔가요?',
      a: '시간당 1해리예요. 1해리는 1,852미터이므로 1노트는 1.852 km/h, 약 1.15 mph예요. 보트, 배, 항공기가 노트를 쓰며, Traceata 뷰어에서 해리 단위를 고르면 속도도 노트로 나와요.',
    },
    {
      q: '10 km/h는 min/mi로 얼마인가요?',
      a: '10 km/h는 1킬로미터당 6:00이고 1마일은 1.609 km이므로 1마일당 9:39, 즉 6.2 mph예요. 빠른 선택 버튼과 변환기는 어떤 속도든 같은 답을 줘요.',
    },
    {
      q: '500 m 스플릿은 뭔가요?',
      a: '조정이나 패들 선수가 500미터를 가는 데 걸리는 시간으로, 로잉 머신과 배에서 페이스를 읽는 표준 방식이에요. 2:00 스플릿은 15.0 km/h예요. min/km처럼 스플릿이 낮을수록 빨라요.',
    },
  ],
  og: {
    title: '페이스를 km/h, mph, min/km로 바꾸기',
    description:
      'min/km나 min/mi로 페이스를 입력하면 km/h, mph, 노트로 보여 주고, km/h를 min/km로도 바꿔요. 시간, 거리, 페이스도 계산하세요.',
  },
  toolName: 'Traceata 페이스·속도 변환기',
  steps: [
    { title: '페이스는 거리당 시간이에요.', body: '1 km당 5:00은 1킬로미터마다 5분이라는 뜻이에요.' },
    { title: '속도는 시간당 거리예요.', body: '12 km/h는 1시간에 12킬로미터라는 뜻이에요.' },
    { title: '하나를 뒤집으면 다른 하나가 돼요.', body: '60을 분 단위 페이스로 나누면 속도가 나와요.' },
    { title: '노트는 시간당 해리예요.', body: '1노트는 1.852 km/h예요.' },
  ],
  privacy: ['변환기는 브라우저에서 작동해요. 입력한 내용은 어디로도 보내지지 않아요.'],
  app: {
    heading: '모든 여행에서 실제 페이스를 확인하세요',
    body: 'iPhone 앱 Traceata는 걷기, 자전거, 패들링을 속도, 거리, 시간과 함께 기록하고 사진과 함께 휴대폰에 보관해요. 계정이 필요 없어요.',
  },
  kicker: '무료 페이스 변환기',
  heading: '페이스를 km/h, mph, min/km로 바꾸세요.',
  dek: 'min/km나 min/mi로 페이스를 입력하면 km/h, mph, 노트로 보여 주고, km/h를 min/km로도 바꿔요. 시간, 거리, 페이스도 계산해 보세요.',
  toolLabel: '페이스·속도 변환기',
  howToHeading: '페이스와 속도의 관계',
  tables: {
    pace: {
      heading: '페이스를 km/h와 mph로',
      caption: '1킬로미터당 3:00부터 12:00까지, 30초 간격',
    },
    kmh: {
      heading: 'km/h를 min/km로',
      caption: '8~21 km/h, 1킬로미터당·1마일당 페이스 포함',
    },
    mph: {
      heading: 'mph를 min/km와 min/mi로',
      caption: '3~13 mph, 1킬로미터당·1마일당 페이스 포함',
      note: '1마일 = 1.609 km, 1노트 = 1.852 km/h.',
    },
  },
  tool: {
    noScript:
      '변환기를 쓰려면 JavaScript가 필요해요. 아래 표에서 흔한 페이스를 min/km, min/mi, km/h, mph로 바꿔 볼 수 있어요.',
    convertLabel: '페이스와 속도 변환',
    pace: '페이스',
    speed: '속도',
    placeholders: {
      paceKm: '예: 5:30',
      paceMi: '예: 8:50',
      pace500m: '예: 2:45',
      kmh: '예: 11',
      mph: '예: 6.8',
      knots: '예: 5.9',
      mps: '예: 3.03',
      time: '예: 1:45:00',
    },
    knots: '노트',
    moreUnits: '다른 단위',
    picksLabel: '자주 쓰는 속도',
    solveHeading: '시간, 거리, 페이스',
    workOut: '계산할 값',
    time: '시간',
    distance: '거리',
    presetLabel: '거리 프리셋',
    showSplits: '구간 기록 보기',
    splitsLimit: '구간 기록은 200 이하의 거리에서 보여요.',
    splitsLabel: '일정한 페이스의 구간 기록',
  },
};

export default copy;
