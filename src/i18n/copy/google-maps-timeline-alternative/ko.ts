// Words of the "Google Maps Timeline alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { GoogleMapsTimelineAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Google Maps Timeline의 비공개 대안은 무엇인가요?',
    a: "Traceata는 고른 여행을 기록해 iPhone에 보관하고, 사진과 메모를 경로 위에 놓아요. 계정은 필요 없어요. 타임라인과 달리 하루하루를 저절로 기록하지 않아요. 직접 '기록'을 눌러야 해요.",
  },
  {
    q: 'Traceata도 타임라인처럼 하루 종일 나를 추적하나요?',
    a: "아니요. '기록'을 누른 순간부터 '종료'를 누를 때까지만 기록해요. 휴가라면 '며칠짜리 모험'이 며칠이나 몇 주 동안 여행 전체를 하나로 기록하고, 대부분 한곳에 머무를 때는 하루 배터리 약 5%를 쓰도록 만들었어요.",
  },
  {
    q: 'iPhone에서 타임라인을 어떻게 내보내나요?',
    a: 'Google 지도 앱에서 프로필 사진을 탭하고 설정, 위치 및 개인정보 보호(Location & Privacy)로 간 다음, 타임라인 데이터 내보내기(Export Timeline data)를 탭하세요. Google은 location-history.json으로 저장해요. 메뉴는 바뀔 수 있으니, 화면이 다르면 Google 고객센터 페이지를 확인하세요.',
    link: {
      href: 'https://support.google.com/maps/answer/6258979',
      label: 'Google 지도 타임라인 관리하기(Google 지도 고객센터)',
    },
  },
  {
    q: '타임라인을 Traceata로 가져올 수 있나요?',
    a: "한 번에 여행 하나씩, GPX로요. 이 사이트의 무료 위치 기록 뷰어에서 내보낸 파일을 열고, 여행이나 하루를 찾아 'GPX로 저장'을 누른 뒤 그 파일을 Traceata로 가져오세요. 앱은 타임라인 파일을 직접 열지 않아요.",
  },
  {
    q: 'Google 지도를 삭제하면 타임라인도 사라지나요?',
    a: 'Google 고객센터 페이지에 따르면, Google 지도를 삭제하거나 휴대전화를 초기화하면 그 기기의 타임라인 데이터가 삭제돼요. 먼저 암호화된 백업을 켜거나 사본을 내보내세요.',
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

const copy: GoogleMapsTimelineAlternativeCopy = {
  title: 'iPhone용 Google Maps Timeline 대안 | Traceata',
  description:
    '비공개 Google Maps Timeline 대안: Traceata는 고른 여행을 사진, 메모와 함께 iPhone에 기록해요. 계정은 필요 없어요. 지난 여행은 GPX로 가져오세요.',
  og: {
    title: '중요한 여행을 위한 Google Maps Timeline 대안',
    description: '고른 여행을 경로 위의 사진과 함께 기록하세요. 계정은 필요 없고, 모든 것이 iPhone에 남아요.',
  },
  kicker: 'Google Maps Timeline 대안',
  h1: '중요한 여행을 위한 Google Maps Timeline 대안.',
  dek: "타임라인은 다녀간 곳을 기록해요. Traceata는 기억하고 싶은 여행을 간직해요. '기록'을 누르면 경로, 사진, 메모가 다시 읽을 수 있는 한 페이지가 돼요. 계정은 필요 없고, 모든 것이 iPhone에 남아요.",
  checked: '2026년 12월',
  strengths: [
    '아무것도 시작하지 않아도 매일 저절로 기록.',
    '다녀온 장소에 이름을 붙이고 장소, 도시, 나라별로 정리.',
    'Google 서버에 보관되는 암호화된 백업, 새 휴대전화로 옮길 수 있음.',
    'Android 앱.',
  ],
  rows: [
    {
      label: '기록하는 것',
      other: '타임라인을 켜면 방문한 곳과 경로를 자동으로',
      traceata: "고른 여행을 '기록'부터 '종료'까지",
    },
    {
      label: '계정',
      other: 'Google 계정',
      traceata: '없음, 앞으로도',
    },
    {
      label: '보관 위치',
      other: '로그인한 각 기기, 선택에 따라 Google 서버에 암호화된 백업',
      traceata: 'iPhone, 그리고 직접 보관하는 파일로 전체 백업',
    },
    {
      label: '앱을 삭제하면',
      other: '그 기기의 타임라인이 삭제됨, 백업은 다시 가져올 수 있음',
      traceata: '앱 안의 여행이 삭제됨, 저장해 둔 백업 파일은 다시 열 수 있음',
    },
    {
      label: '사용자와 연결된 데이터(App Store 개인정보 보호 항목)',
      other:
        'Google 지도 전체 기준: 위치, 연락처 정보, 연락처, 검색 및 방문 기록, 사진, 구입 항목, 식별자, 사용 데이터 등',
      traceata: '없음: Traceata에는 서버가 없고 아무것도 수집하지 않음',
    },
    {
      label: '내보내기',
      other: '타임라인이 담긴 JSON 파일 하나',
      traceata: '여행마다 GPX, KML, FIT',
    },
    {
      label: '가격',
      other: '무료',
      traceata: '여행 5개까지 무료, 또는 한 번 결제',
    },
  ],
  moveHeading: '타임라인의 소중한 여행을 가져오세요',
  moveSteps: [
    '<b>타임라인을 내보내세요.</b> iPhone의 Google 지도에서 프로필 사진을 탭하고 설정, 위치 및 개인정보 보호(Location &amp; Privacy)로 간 다음, 타임라인 데이터 내보내기(Export Timeline data)를 탭하세요. 파일 앱에 저장하세요.',
    '<b>무료 <a href="/location-history-viewer/">위치 기록 뷰어</a>에서 여세요.</b> 파일을 브라우저에서 읽고 절대 업로드하지 않아요. 연도를 고르고 여행을 찾아보세요.',
    "<b>여행을 GPX로 저장하고 가져오세요.</b> 'GPX로 저장'을 누른 뒤 Traceata의 '여행' 탭에서 '가져오기'를 탭하세요. 여행 중에 찍은 사진이 지도 위 여행에 더해져요. 경로는 타임라인이 기록한 만큼만 자세해요.",
  ],
  faqs,
  sources: [
    {
      label: 'Google 지도 고객센터: Google 지도 타임라인 관리하기(iPhone 및 iPad)',
      url: 'https://support.google.com/maps/answer/6258979?hl=en&co=GENIE.Platform%3DiOS',
    },
    {
      label: 'App Store의 Google 지도(앱 개인정보 보호 포함)',
      url: 'https://apps.apple.com/us/app/google-maps/id585027354',
    },
  ],
  features: {
    chosen: {
      alt: "Traceata의 여행 페이지: 손글씨 느낌의 메모 'That was an epic 3-day adventure!' 아래에 11:57 AM에 찍은 철로 사진들",
      heading: '모든 움직임이 아닌, 나의 여행',
      paragraphs: [
        "대부분의 날은 기록이 필요 없어요. 기록할 만한 날은 지도 위의 선 하나보다 더 많은 것을 남길 가치가 있어요. 출발할 때 '기록'을 누르면 Traceata가 경로를 간직하고, 사진을 찍은 자리에 놓고, 그 옆에 메모를 저장해요.",
      ],
      more: '<a href="/private-trip-journal/">Traceata에서 비공개가 뜻하는 것 →</a>',
    },
    holiday: {
      alt: '사진까지 스크롤한 몬테네그로 여행 페이지: 산길에서 내려다본 해안, 암벽 아래 굽은 길에 세워 둔 자동차',
      heading: "휴가 내내, '기록'은 한 번만",
      paragraphs: [
        "'며칠짜리 모험'을 고르면 며칠이든 몇 주든 여행이 하나로 기록돼요. 한곳에 머무는 동안에는 배터리를 아끼려고 위치를 쓰지 않아요. 마지막 날 저녁에 '종료'를 탭하면 휴가가 한 페이지가 돼요. <a href=\"/blog/multi-day-adventure/\">며칠짜리 여행은 이렇게 작동해요 →</a>",
      ],
    },
  },
};

export default copy;
