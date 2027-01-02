// Words of the "AllTrails alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { AllTrailsAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: '계정 없는 AllTrails 대안이 있을까요?',
    a: 'Traceata는 계정 없이 등산을 기록해요. 서버도 커뮤니티 피드도 없어요. 등산, 사진, 메모는 iPhone에 남아요. 트레일 데이터베이스는 없으니, 트레일은 직접 가져오거나 경로를 직접 계획하세요.',
  },
  {
    q: 'AllTrails에서 내 등산 기록을 무료로 내보낼 수 있나요?',
    a: '네, AllTrails 웹사이트에서요. AllTrails 고객센터에 따르면 회원은 웹사이트에서 자신의 활동을 여러 파일 형식으로 내보낼 수 있어요. 모바일 앱에서 내보내거나, 검증된 트레일이나 사용자 지정 경로를 내보내려면 AllTrails Plus나 Peak가 필요해요.',
  },
  {
    q: 'AllTrails의 등산 기록을 Traceata로 어떻게 옮기나요?',
    a: "AllTrails 웹사이트에서 프로필을 열고 활동(Activities)으로 가서, 등산을 열고 메뉴에서 'Download route'를 고르세요. 'GPX Track'을 선택한 다음, 파일을 Traceata의 '여행' 탭에서 가져오세요.",
  },
  {
    q: 'Traceata로 근처 트레일을 찾을 수 있나요?',
    a: '아니요. Traceata에는 트레일 데이터베이스, 리뷰, 트레일 상태 정보가 없어요. 트레일은 AllTrails, 공원 웹사이트, 가이드북으로 고르고, 그날을 기록하고 기억하는 데는 Traceata를 쓰세요.',
  },
  {
    q: 'Traceata에서 트레일을 따라갈 수 있나요?',
    a: '네. GPX, KML, FIT 파일로 가지고 있다면요. 또는 지나고 싶은 지점을 정하면 Traceata가 Apple Maps로 도보 경로를 만들어요. 기록하면서 따라가세요. 한 번 만든 경로는 오프라인에서도 따라갈 수 있어요.',
  },
  {
    q: 'Traceata는 유료인가요?',
    a: 'Traceata는 무료로 내려받을 수 있고, 여행은 5개까지 평생 무료로 보관할 수 있어요. 한 번 결제하면 여행과 전체 동영상이 무제한으로 잠금 해제돼요. 구독은 없어요.',
  },
  {
    q: 'Android에서도 쓸 수 있나요?',
    a: '아니요. Traceata는 iPhone 전용이에요.',
  },
];

const copy: AllTrailsAlternativeCopy = {
  title: 'AllTrails 대안: 계정 없는 비공개 등산 기록 | Traceata',
  description:
    '내 등산을 위한 AllTrails 대안을 찾나요? Traceata는 iPhone으로 등산을 기록하고, 경로 위 사진과 무료 GPX 내보내기를 지원해요. 계정은 필요 없어요.',
  og: {
    title: '간직하고 싶은 등산을 위한 비공개 AllTrails 대안',
    description: '계정 없이 등산을 기록하세요. 경로 위의 사진, 무료 GPX 가져오기와 내보내기, 모두 iPhone에서.',
  },
  kicker: 'AllTrails 대안',
  h1: '기억하고 싶은 등산을 위한 비공개 AllTrails 대안.',
  dek: 'AllTrails는 트레일을 찾도록 도와줘요. Traceata는 그 트레일에서 보낸 하루를 간직해요. 경로, 찍은 자리에 놓인 사진, 메모, 그리고 오르막까지. 계정도 구독도 없고, 모든 것이 iPhone에 남아요.',
  checked: '2026년 12월',
  strengths: [
    '트레일 찾기: 50만 개가 넘는 트레일과 다른 등산객의 리뷰, 사진, 상태 정보.',
    '오프라인 트레일·지역 지도, 길을 잘못 들었을 때 알림, 친구와 가족에게 실시간 공유(Plus 또는 Peak).',
    '고급 경로 빌더(Peak)와 커뮤니티 히트맵(Plus 또는 Peak).',
    'Garmin과 COROS 시계로 경로 보내기(Plus 또는 Peak).',
    'Android 앱과 Wear OS 지원.',
  ],
  rows: [
    {
      label: '용도',
      other: '트레일 찾기와 길 안내',
      traceata: '내 등산을 기록하고 다시 읽기',
    },
    {
      label: '계정',
      other: '활동을 보관하고 내보내려면 AllTrails 계정 필요',
      traceata: '없음, 앞으로도',
    },
    {
      label: '등산 기록을 볼 수 있는 사람',
      other: '활동마다 팔로워, 나만 보기 등 공개 범위를 선택',
      traceata: '나만. 직접 보내지 않으면 아무것도 공유되지 않음',
    },
    {
      label: '사용자와 연결된 데이터(App Store 개인정보 보호 항목)',
      other: '위치, 연락처 정보, 연락처, 식별자, 사용 데이터, 진단',
      traceata: '없음: Traceata에는 서버가 없고 아무것도 수집하지 않음',
    },
    {
      label: '내 등산 기록 내보내기',
      other: '웹사이트에서 무료, 모바일 앱에서는 Plus 또는 Peak',
      traceata: '앱에서 무료: GPX, KML, FIT',
    },
    {
      label: '트레일이나 계획한 경로 내보내기',
      other: 'Plus 또는 Peak, 24시간에 10개, 7일에 50개까지',
      traceata: '트레일 데이터베이스 없음. 가지고 있는 트레일 파일을 가져와 따라가기',
    },
    {
      label: '가격',
      other: '가끔 광고가 나오는 무료, 또는 연간 Plus나 Peak 구독',
      traceata: '여행 5개까지 무료, 또는 한 번 결제',
    },
  ],
  moveSteps: [
    "<b>AllTrails 웹사이트에서 등산 기록을 내려받으세요.</b> 컴퓨터에서 로그인해 프로필을 열고 활동(Activities)으로 가세요. 등산을 열고 점 세 개 메뉴에서 'Download route'를 고른 뒤 'GPX Track'을 선택하세요. 내 활동이라면 무료예요. 파일을 먼저 살펴보려면 무료 <a href=\"/gpx-viewer/\">GPX 뷰어</a>에서 여세요.",
    "<b>Traceata로 가져오세요.</b> '여행' 탭에서 '가져오기'를 탭하고 파일을 고르거나, 파일 앱, 메일, AirDrop에서 여세요. 파일에 시간 정보가 있으면, 등산 중에 찍은 사진이 지도 위 등산에 더해져요. 잠금 해제 전에는 Traceata에 여행을 5개까지 보관할 수 있으니 좋아하는 것부터 가져오세요. <a href=\"/blog/import-gpx-fit-apple-health/\">가져오기 더 알아보기</a>.",
    '<b>Apple Watch로 기록했나요?</b> 등산이 Apple Health의 운동으로 있다면, 파일 없이 그곳에서 바로 가져오세요.',
  ],
  faqs,
  sources: [
    {
      label: 'AllTrails 고객센터: 파일 내려받기와 내보내기',
      url: 'https://support.alltrails.com/hc/en-us/articles/37230403315476-Downloading-and-exporting-files-from-AllTrails',
    },
    {
      label: 'AllTrails 고객센터: 프리미엄 멤버십 혜택',
      url: 'https://support.alltrails.com/hc/en-us/articles/43589223010708-The-benefits-of-AllTrails-premium-membership',
    },
    {
      label: 'AllTrails 고객센터: 업로드한 사진을 볼 수 있는 사람',
      url: 'https://support.alltrails.com/hc/en-us/articles/4409891648148-Who-can-see-my-uploaded-photos',
    },
    {
      label: 'App Store의 AllTrails(앱 개인정보 보호 포함)',
      url: 'https://apps.apple.com/us/app/alltrails-hike-bike-run/id405075943',
    },
  ],
  features: {
    after: {
      alt: '일기처럼 읽히는 마추픽추 등산: 12:54 PM 장에 계곡으로 떨어지는 잉카 계단식 밭과 유적에서 찍은 사진',
      heading: '트레일을 마친 뒤를 위해',
      paragraphs: [
        '마친 등산은 다시 읽을 수 있는 한 페이지가 돼요. 지도 위 경로, 가는 길에 찍어 찍은 자리에 놓인 사진, 메모, 정차 지점마다 이어지는 하루까지. 리뷰를 쓸 것도, 팔로우할 사람도 없어요.',
        '등산을 계획하고 있나요? 브라우저에서 <a href="/hiking-time-calculator/">등산 시간을 예상해 보세요</a>. 무료이고 계정도 필요 없어요.',
      ],
      more: '<a href="/hiking-journal/">등산에서 Traceata를 쓰는 방법 →</a>',
    },
    both: {
      alt: '6 km 동안 2,384 m에서 약 2,000 m까지 내려가는 등산의 고도 그래프. 그 아래에 유적 앞 라마 사진',
      heading: '둘 다 쓸 수 있어요',
      paragraphs: [
        "AllTrails에서 트레일을 고른 다음, Traceata에서 '기록'을 누르고 iPhone을 넣어 두세요. 다른 앱이 화면에 있어도 백그라운드로 계속 기록해요. 끝나면 오르막, 거리, 사진이 iPhone에 남고, 트랙은 언제든 원할 때 내보낼 수 있어요.",
      ],
    },
  },
};

export default copy;
