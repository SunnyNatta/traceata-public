import type { LocationHistoryViewerCopy } from './en';

/** Google's own help page on exporting the Timeline (linked from an answer and a step). */
const GOOGLE_HELP = 'https://support.google.com/maps/answer/6258979';

const copy: LocationHistoryViewerCopy = {
  title: 'Google 위치 기록 뷰어, 비공개 | Traceata',
  description:
    'Google 지도 타임라인 내보내기 파일을 브라우저에서 열어 연도별 히트맵, 여행, 장소, 나라를 보세요. 위치 기록은 업로드되지 않아요.',
  faqs: [
    {
      q: '위치 기록이 업로드되나요?',
      a: '아니요. 뷰어는 내 기기의 브라우저에서 파일을 읽어요. 업로드되거나 저장되거나 어디로 보내지지 않으며, 페이지를 닫으면 지워져요. 기기를 벗어나는 것은 지도 타일 요청뿐이며, 그것도 지도에 표시를 누른 뒤에만이에요.',
    },
    {
      q: 'Google 지도 타임라인은 어떻게 내보내나요?',
      a: 'Google이 자체 고객센터 페이지에서 설명하고 있어요. 휴대폰과 앱 버전마다 단계가 다르므로 여기 옮긴 내용보다 Google의 페이지를 따르세요.',
      link: { href: GOOGLE_HELP, label: 'Google 지도 타임라인 관리하기(Google 지도 고객센터)' },
    },
    {
      q: '어떤 파일을 열 수 있나요?',
      a: 'Google 지도 앱의 타임라인 내보내기 파일을 앱이 쓰는 두 가지 형태(semanticSegments가 있는 객체, 또는 세그먼트 목록) 모두 열 수 있고, Google 테이크아웃의 예전 Records.json도 열 수 있어요. 다른 JSON 파일은 안내 메시지와 함께 거부돼요.',
    },
    {
      q: '빠진 여행이 있는 이유는 뭔가요?',
      a: '여행으로 잡히려면 사는 곳에서 100 km 넘게 떨어진 곳에서 하룻밤 이상 보내야 하고, 뷰어는 새벽 3시에 있던 곳으로 이를 판단해요. 내보내기 파일에 빈 곳이 있거나 100 km보다 가까운 곳에서 밤을 보냈다면 여행이 목록에 나오지 않아요.',
    },
    {
      q: '파일이 아주 커요. 열릴까요?',
      a: '512 MB까지의 파일을 열 수 있어요. 파일 전체가 브라우저 메모리에 들어가야 하므로 휴대폰보다 컴퓨터가 더 잘 처리해요. 브라우저 메모리가 부족하면 페이지에서 알려 줘요.',
    },
    {
      q: '여행을 Traceata 앱에 넣을 수 있나요?',
      a: '네. 여행이나 하루에서 GPX로 저장을 누른 다음, GPX를 읽는 Traceata 앱에서 그 파일을 가져오세요.',
    },
  ],
  og: {
    title: '위치 기록을 넘기지 않고 직접 보세요',
    description:
      'Google 지도에서 내보낸 타임라인 파일을 열고 연도별로 다녀온 곳을 보세요. 파일은 브라우저에서 읽히고 기기를 벗어나지 않아요.',
  },
  tool: { name: 'Traceata 위치 기록 뷰어' },
  steps: [
    {
      title: '타임라인을 내보내세요.',
      body: `Google 지도 앱에서 타임라인 데이터를 내보내는 옵션을 찾거나, 예전 Google 테이크아웃 내보내기 파일을 쓰세요. <a href="${GOOGLE_HELP}" rel="noopener">Google 고객센터 페이지</a>를 참고하세요.`,
    },
    { title: '여기서 파일을 여세요.', body: '페이지에 끌어다 놓거나 직접 고르세요. 파일은 내 기기에서 읽혀요.' },
    { title: '연도를 고르세요.', body: '히트맵, 여행, 장소, 나라를 볼 수 있어요.' },
    { title: '여행을 GPX로 저장하세요.', body: 'GPX 뷰어에서 열거나 Traceata 앱으로 가져오세요.' },
  ],
  privacy: [
    '위치 기록은 브라우저에서 읽혀요. 업로드되거나 저장되거나 어디로 보내지지 않으며, 페이지를 닫으면 지워져요.',
    '사는 곳은 여행을 찾으려고 내 기기에서 계산돼요. 절대 표시되지 않으며, 저장하는 GPX 파일에서도 빠져요.',
    '지도는 열기 전까지 꺼져 있어요. 지도를 열면 브라우저가 보고 있는 영역의 지도 타일을 OpenFreeMap에서 불러와요. 타일 서버는 그 영역만 알 수 있고 파일은 절대 볼 수 없어요.',
  ],
  app: {
    heading: '모든 움직임이 아닌, 여행을 간직하세요',
    body: 'iPhone 앱 Traceata는 직접 고른 여행을 사진, 메모와 함께 기록하고 휴대폰에 보관해요. GPX 파일을 가져올 수 있어서 여기서 저장한 여행을 바로 넣을 수 있어요. <a href="/google-maps-timeline-alternative/">Google 지도 타임라인과 비교하기</a>.',
  },
  kicker: '무료 위치 기록 뷰어',
  heading: '위치 기록을 넘기지 않고 직접 보세요.',
  dek: 'Google 지도에서 내보낸 타임라인 파일을 열고, 다녀온 곳을 여행, 장소, 나라와 함께 연도별로 보세요. 파일은 여기 브라우저에서 읽히고 기기를 벗어나지 않아요.',
  toolLabel: '위치 기록 뷰어',
  howToHeading: 'Google 지도 타임라인 보는 방법',
  workspace: {
    dropTitle: '위치 기록 파일을 여기에 끌어다 놓으세요',
    dropButton: '파일 선택',
    dropFine: '위치 기록은 이 브라우저에서 읽혀요. 업로드되지 않으며, 새로고침한 뒤에도 아무것도 남지 않아요.',
    again: '다른 파일 열기',
    units: '단위',
    kilometres: '킬로미터',
    miles: '마일',
    nautical: '해리',
    year: '연도',
    month: '월',
    stats: {
      distance: '이동 거리',
      places: '방문한 장소',
      countries: '나라',
      days: '기록된 날',
    },
    ways: '이동 수단',
    waysEmpty: '이 기간에는 거리가 있는 이동이 없어요.',
    waysCaption: '이동 수단별 거리',
    wayColumn: '이동 수단',
    distanceColumn: '거리',
    shareColumn: '비율',
    countries: '나라',
    countriesEmpty: '이 기간에는 나라를 찾지 못했어요.',
    map: '지도',
    mapShow: '지도에 표시',
    mapHint:
      '보고 있는 영역의 지도 타일을 OpenFreeMap에서 불러와요. 타일 서버는 그 영역만 알 수 있고 파일은 절대 볼 수 없어요.',
    mapLabel: '위치 기록 지도',
    mapUnavailable: '이 브라우저에서는 지도를 그릴 수 없어요. 위의 숫자는 그대로 볼 수 있어요.',
    fit: '전체 보기',
    trips: '여행',
    tripsHint:
      '여행은 사는 곳에서 100 km 넘게 떨어진 곳에서 밤을 보낸 기간이에요. 사는 곳은 이 기기에서 계산되며 절대 표시되지 않아요.',
    tripsEmpty: '이 기간에는 여행을 찾지 못했어요.',
    day: '하루',
    pickDay: '날짜 선택',
    dayEmpty: '이날은 기록된 것이 없어요.',
    hide: '집 주변 숨기기',
    hideHint: '저장하는 GPX 파일에서 사는 곳 500 m 이내를 모두 빼요. 사는 곳은 절대 표시되거나 기록되지 않아요.',
  },
};

export default copy;
