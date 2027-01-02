// Words of the "Strava alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { StravaAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: '계정 없는 Strava 대안이 있을까요?',
    a: 'Traceata는 계정 없이 등산, 주행, 러닝, 여행을 기록해요. 서버도 피드도 없어요. 여행은 iPhone에 남고, 직접 보내지 않으면 아무도 볼 수 없어요.',
  },
  {
    q: '소셜 기능이 없는 Strava 대안이 있을까요?',
    a: '네. Traceata에는 팔로워, 좋아요(kudos), 클럽, 순위표가 없어요. 비공개 일지예요. 여행마다 경로, 찍은 자리에 놓인 사진, 메모가 담긴 한 페이지가 돼요.',
  },
  {
    q: 'Traceata로 Strava의 훈련 기능을 대신할 수 있나요?',
    a: '아니요. Traceata는 거리, 시간, 속도, 고도를 보여 주지만, 구간(세그먼트), 피트니스 점수, 훈련 분석은 없어요. Strava로 훈련한다면 훈련은 Strava로 계속하고, 기억하고 싶은 여행은 Traceata에 남기세요.',
  },
  {
    q: 'Strava의 활동을 Traceata로 옮길 수 있나요?',
    a: "네. Strava 웹사이트에서 활동 하나를 GPX로 내보내거나, 설정에서 계정 전체를 내려받을 수 있어요. 그 파일을 Traceata의 '여행' 탭에서 가져오세요. Apple Watch로 기록한 활동이라면 대신 Apple Health에서 바로 가져올 수도 있어요.",
  },
  {
    q: '활동을 사진이 담긴 동영상으로 만들 수 있나요?',
    a: '네. Traceata의 어떤 여행이든 경로가 저절로 그려지고 사진이 찍은 자리에 떠오르는 짧은 동영상으로 만들 수 있어요. iPhone에서 만들어지고 업로드는 없어요.',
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

const copy: StravaAlternativeCopy = {
  title: '비공개 Strava 대안: 계정도 피드도 없이 | Traceata',
  description:
    '소셜 피드 없는 Strava 대안을 찾나요? Traceata는 등산, 주행, 여행을 기록해 iPhone에 보관해요. 계정도 구독도 없어요.',
  og: {
    title: '비공개 Strava 대안: 계정도 피드도 없이',
    description: '등산, 주행, 여행을 나를 위해 기록하세요. 경로 위의 사진, iPhone에서 만드는 동영상, 업로드는 없어요.',
  },
  kicker: 'Strava 대안',
  h1: '나만 간직하는 여행을 위한 비공개 Strava 대안.',
  dek: 'Traceata는 등산, 주행, 러닝, 여행을 기록하고 한 번 한 번을 다시 읽을 수 있는 한 페이지로 남겨요. 경로, 찍은 자리에 놓인 사진, 메모까지. 계정도 팔로워도 피드도 없어요. 모든 것이 iPhone에 남아요.',
  checked: '2026년 12월',
  strengths: [
    '운동하는 사람들을 위한 소셜 네트워크: 팔로워, 좋아요(kudos), 클럽, 그룹 활동.',
    '구간(세그먼트)과 순위표.',
    '훈련: 시간에 따른 체력 변화, 목표, 운동 분석.',
    '추천 경로와 오프라인 지도(Strava 구독).',
    '여러 시계와 자전거 컴퓨터의 활동, 그리고 Android 앱.',
  ],
  rows: [
    {
      label: '계정',
      other: 'Strava 계정 필요, 활동과 사진은 Strava가 보관',
      traceata: '없음, 앞으로도',
    },
    {
      label: '활동을 볼 수 있는 사람',
      other: '활동마다 모두, 팔로워, 나만 중에서 선택, 지도 공개 설정으로 출발지와 도착지를 숨길 수 있음',
      traceata: '나만. 직접 보내지 않으면 아무것도 공유되지 않음',
    },
    {
      label: '사용자와 연결된 데이터(App Store 개인정보 보호 항목)',
      other:
        '건강 및 피트니스, 위치, 이름과 이메일, 연락처, 사진 및 동영상, 구입 항목, 검색 기록, 식별자, 사용 및 진단 데이터',
      traceata: '없음: Traceata에는 서버가 없고 아무것도 수집하지 않음',
    },
    {
      label: '사용자를 추적하는 데 사용되는 데이터(App Store 개인정보 보호 항목)',
      other: '구입 항목과 식별자',
      traceata: '없음',
    },
    {
      label: '내보내기',
      other: '활동별 GPX, 또는 Strava 웹사이트에서 계정 전체',
      traceata: '앱에서 GPX, KML, FIT, 그리고 직접 보관하는 파일로 전체 백업',
    },
    {
      label: '가격',
      other: '무료, 경로, 오프라인 지도, 구간 순위표, 훈련 분석은 Strava 구독',
      traceata: '여행 5개까지 무료, 또는 한 번 결제',
    },
  ],
  moveSteps: [
    '<b>좋아하는 활동만 고르거나, 전부 가져오세요.</b> Strava 웹사이트에서 활동을 열고 메뉴에서 \'Export GPX\'를 고르세요. 전체 기록은 설정 > 내 계정에서 계정 다운로드를 요청하면 Strava가 링크를 이메일로 보내 줘요. 파일을 먼저 살펴보려면 무료 <a href="/gpx-viewer/">GPX 뷰어</a>에서 여세요.',
    "<b>Traceata로 가져오세요.</b> '여행' 탭에서 '가져오기'를 탭하고 파일을 고르거나, 파일 앱, 메일, AirDrop에서 여세요. 파일 이름이 .gz로 끝나면 먼저 압축을 푸세요. 잠금 해제 전에는 Traceata에 여행을 5개까지 보관할 수 있으니 중요한 것부터 가져오세요. <a href=\"/blog/import-gpx-fit-apple-health/\">가져오기 더 알아보기</a>.",
    '<b>아니면 바로 Apple Health에서.</b> Apple Watch로 한 운동은 파일 없이 Health에서 가져올 수 있어요. <a href="/blog/import-gpx-fit-apple-health/">Apple Health 경로를 사진과 함께</a>.',
  ],
  faqs,
  sources: [
    {
      label: 'App Store의 Strava(앱 개인정보 보호 포함)',
      url: 'https://apps.apple.com/us/app/strava-run-bike-walk/id426826309',
    },
    {
      label: 'Strava 고객센터: 데이터 내보내기와 일괄 내보내기',
      url: 'https://support.strava.com/hc/en-us/articles/216918437-Exporting-your-Data-and-Bulk-Export',
    },
    {
      label: 'Strava 고객센터: 활동 공개 범위 설정',
      url: 'https://support.strava.com/en-us/articles/15401987-how-do-my-activity-privacy-controls-work-on-strava',
    },
    {
      label: 'Strava 고객센터: 지도 공개 설정',
      url: 'https://support.strava.com/en-us/articles/15402012-how-do-i-edit-my-map-visibility-on-strava',
    },
    {
      label: 'Strava 구독',
      url: 'https://www.strava.com/subscribe',
    },
  ],
  features: {
    journal: {
      alt: '일기처럼 읽히는 여행 페이지: 소금사막에서 두 팔을 든 두 사람이 있는 장과 사진 14장 더',
      heading: '피드가 아닌 일지',
      paragraphs: [
        'Strava는 공유를 중심으로 만들어졌어요. Traceata는 기억을 중심으로 만들어졌어요. 여행마다 몇 년 뒤에도 다시 읽을 수 있는 한 페이지가 돼요. 지도 위 경로, 가는 길에 찍어 찍은 자리에 놓인 사진, 메모, 정차 지점마다 이어지는 하루까지. 다른 누구도 볼 수 없고, 누군가에게 보여 주려고 기록할 필요도 없어요.',
        '다음 여행을 계획하고 있나요? 브라우저에서 <a href="/hiking-time-calculator/">등산 시간을 예상해 보세요</a>. 무료이고 계정도 필요 없어요.',
      ],
      more: '<a href="/private-trip-journal/">Traceata에서 비공개가 뜻하는 것 →</a>',
    },
    video: {
      alt: "여행 동영상에 쓸 사진, 골라 둔 것: '탭하면 제거되고 길게 누르면 볼 수 있어요'라는 안내",
      heading: 'iPhone에서 만드는 여행 동영상',
      paragraphs: [
        '등산이나 주행을 짧은 영상으로 만드세요. 경로가 지도 위에 저절로 그려지고 사진이 찍은 자리에 떠올라요. Traceata가 사진을 고르고 iPhone에서 동영상을 만들어요. 원하면 공유하세요. 직접 공유하지 않으면 아무것도 업로드되지 않아요. <a href="/trip-video/">여행 동영상은 이렇게 만들어져요 →</a>',
      ],
    },
  },
};

export default copy;
