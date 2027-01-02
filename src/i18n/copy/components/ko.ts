import type { ComponentsCopy } from './en';

const copy: ComponentsCopy = {
  faq: { heading: '자주 묻는 질문' },
  appStoreBadge: { alt: 'App Store에서 다운로드' },
  privacyBadges: {
    label: '기본부터 비공개',
    items: [
      { bold: '계정', rest: '절대 없음' },
      { bold: '클라우드', rest: '없음, 피드 없음' },
      { bold: '100%', rest: 'iPhone 안에서' },
      { bold: '구독', rest: '없음' },
    ],
  },
  relatedTools: { heading: '더 많은 무료 도구', seeAll: '모든 무료 도구 보기' },
  toolPage: {
    privateHeading: '설계부터 비공개',
    privacyPolicy: '<a href="/privacy/">개인정보 처리방침</a>을 확인하세요.',
    getApp: 'App Store에서 Traceata 받기',
  },
  tripVideoHook: {
    videoLabel: 'Traceata 여행 동영상: 지도 위에 경로가 저절로 그려지고, 사진을 찍은 곳에서 사진이 나타나요',
    stillLabel: 'Traceata 여행 페이지: 소금사막을 가로지르는 경로와 찍은 곳에 고정된 사진',
    videoCaption: '경로가 저절로 그려지고, 사진을 찍은 곳에서 사진이 나타나요.',
    stillCaption: '경로와 함께 사진마다 찍은 곳에 고정돼요. 동영상에서는 경로가 그려지면서 사진이 나타나요.',
  },
  routeMap: {
    label: '경로와 사진',
    hint: '핀을 탭하면 그곳에서 찍은 사진을 볼 수 있어요. 흰 점이 출발, 주황 점이 도착이에요.',
  },
  landing: {
    freeTrips: '여행 5개까지 무료로 보관하세요.',
    ctaNote: 'App Store에서 무료. 여행 5개까지 평생 무료로 보관하세요.',
    more: 'Traceata 더 보기',
    videoName: 'Traceata 여행 동영상',
    videoDescription: '동영상으로 다시 보는 여행: 경로가 저절로 그려지고, 사진을 찍은 곳에서 사진이 나타나요.',
  },
  activityPage: {
    activitiesHeading: '활동을 고르세요',
    activitiesMore:
      'Traceata에는 걷기, 바퀴, 물 위, 눈 위, 하늘까지 68가지 활동이 있어요. 찾는 활동이 없나요? 이름, 아이콘, 색상을 정해 직접 만들고, 알맞게 기록되도록 유형을 고르세요. 원하는 만큼 만들 수 있어요.',
  },
  alternativePage: {
    moveHeading: '{other}의 기록을 그대로 가져오세요',
    compareHeading: '{other}와(과) Traceata 나란히 비교',
    compareNote:
      '{checked}에 {other}의 공식 페이지를 기준으로 확인했어요. 앱은 바뀌므로 중요한 부분은 직접 확인하세요.',
    strongerHeading: '{other}이(가) 더 잘하는 부분',
    strongerIntro:
      'Traceata는 비공개 저널이지 커뮤니티나 종합 내비게이션 앱이 아니에요. 다음 기능이 꼭 필요하다면 {other}을(를) 계속 쓰세요.',
    related: [
      { href: '/trip-video/', title: '여행 동영상', text: '경로와 사진을 짧은 영상으로.' },
      {
        href: '/private-trip-journal/',
        title: '나만 보는 여행 저널',
        text: '모든 여행을 한 페이지로, 내 iPhone에만 보관.',
      },
      { href: '/blog/import-gpx-fit-apple-health/', title: '지난 여행 가져오기', text: 'GPX, KML, FIT, Apple Health.' },
    ],
    sourcesHeading: '출처',
    sourcesNote:
      '이 페이지에서 {other}에 관한 내용은 {checked}에 읽은 아래 페이지에서 가져왔어요. {other}은(는) 해당 소유자의 상표이며, Traceata는 이와 관련이 없어요.',
  },
};

export default copy;
