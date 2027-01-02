// Words of the "REVER alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { ReverAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: '계정도 구독도 없는 REVER 대안이 있을까요?',
    a: 'Traceata는 계정 없이 오토바이 주행을 기록하고, 구독도 없어요. 여행은 5개까지 무료로 보관할 수 있고, 한 번 결제하면 여행이 무제한으로 잠금 해제돼요. 주행은 iPhone에 남아요.',
  },
  {
    q: 'REVER의 주행을 Traceata로 옮길 수 있나요?',
    a: "네, GPX 파일로요. REVER의 FAQ에 따르면 Pro 회원은 REVER 웹사이트에서 주행을 GPX로 내보낼 수 있고, 한꺼번에 내보내기도 돼요. 그 파일을 Traceata의 '여행' 탭에서 가져오거나, 파일 앱이나 AirDrop에서 여세요.",
  },
  {
    q: 'Traceata도 REVER처럼 굽잇길 경로를 계획해 주나요?',
    a: '아니요. Traceata에서는 지도에 정차 지점이 있는 경로를 그리고 회전 안내로 따라가거나 Apple Maps에서 열 수 있지만, 굽은 길을 찾아 주는 경로 엔진이나 엄선한 도로 추천은 없어요. REVER에는 둘 다 있어요.',
  },
  {
    q: '주행을 동영상으로 만들 수 있나요?',
    a: '네. 어떤 주행이든 경로가 저절로 그려지고 사진이 찍은 자리에 떠오르는 짧은 동영상으로 만들 수 있어요. 동영상은 iPhone에서 만들어져요. 무료 동영상은 세로형, 15초, 1080p이고, 잠금 해제하면 다른 형식, 최대 60초, 4K가 더해져요.',
  },
  {
    q: '며칠에 걸친 긴 투어도 기록되나요?',
    a: "네. '며칠짜리 모험'은 며칠이나 몇 주짜리 투어를 여행 하나로 기록하고, 움직이지 않는 동안에는 하루 배터리 약 5%를 써요. 하루 주행을 아주 자세하게 남기려면 '모터사이클 투어링'이나 '어드벤처 모터사이클(ADV)'을 쓰세요.",
  },
  {
    q: '내비게이션 앱 뒤에서도 계속 기록되나요?',
    a: "네. '기록'을 누르고 iPhone을 넣어 두세요. 다른 내비게이션 앱이 화면에 있어도 Traceata는 백그라운드로 계속 기록하고, 잠금 화면과 Dynamic Island에 주행을 보여 줘요.",
  },
  {
    q: 'Android에서도 쓸 수 있나요?',
    a: '아니요. Traceata는 iPhone 전용이에요.',
  },
];

const copy: ReverAlternativeCopy = {
  title: '계정도 구독도 없는 REVER 대안 | Traceata',
  description:
    'REVER 대안을 찾고 있나요? Traceata는 주행을 기록해 iPhone에 보관하고, 주행 동영상과 GPX 내보내기도 지원해요. 계정도 구독도 없어요.',
  og: {
    title: '비공개 REVER 대안: 주행을 iPhone에 보관하세요',
    description: '계정도 구독도 없이 주행을 기록하세요. 사진이 담긴 동영상으로 만들고, 언제든 GPX로 내보내세요.',
  },
  kicker: 'REVER 대안',
  h1: '주행을 간직하는 비공개 REVER 대안.',
  dek: 'Traceata는 오토바이 주행을 기록하고 한 번 한 번을 일지 한 페이지로 남겨요. 경로, 찍은 자리에 놓인 사진, 그리고 숫자까지. 로그인할 계정도 구독도 없어요. 주행은 iPhone에 남아요.',
  checked: '2026년 12월',
  strengths: [
    '라이더들이 모험을 공유하고 챌린지에서 겨루는 라이딩 커뮤니티.',
    '라이더를 위한 경로 계획: 굽잇길 경로 찾기와 오프로드 플래너.',
    '엄선한 도로 추천(Butler Maps, REVER Pro).',
    '오프라인 지도, 기상 레이더와 알림, 출발과 도착 때 연락처에 문자를 보내는 LiveRIDE(REVER Pro).',
    'Android 앱.',
  ],
  rows: [
    {
      label: '계정',
      other: 'REVER 계정 필요, 로그인한 기기 간에 주행 동기화',
      traceata: '없음, 앞으로도',
    },
    {
      label: '사용자와 연결된 데이터(App Store 개인정보 보호 항목)',
      other: '이메일, 정확한 위치, 연락처, 사진 및 동영상, 식별자, 사용 데이터',
      traceata: '없음: Traceata에는 서버가 없고 아무것도 수집하지 않음',
    },
    {
      label: '사진이 담긴 주행 동영상',
      other: '제공하지 않음, 주행 링크나 이미지로 공유',
      traceata: 'iPhone에서 만들어짐',
    },
    {
      label: 'GPX 내보내기',
      other: 'REVER Pro, REVER 웹사이트에서',
      traceata: 'GPX, KML, FIT, 앱에서 무료로',
    },
    {
      label: '가격',
      other: '무료, REVER Pro 구독 있음',
      traceata: '여행 5개까지 무료, 또는 한 번 결제',
    },
  ],
  moveSteps: [
    '<b>REVER에서 내보내세요.</b> REVER 웹사이트에서 주행을 GPX로 내보내세요. REVER의 FAQ에 따르면 REVER Pro가 필요하고, 여러 주행을 한꺼번에 내보낼 수도 있어요.',
    "<b>Traceata로 가져오세요.</b> '여행' 탭에서 '가져오기'를 탭하고 파일을 고르거나, 파일 앱, 메일, AirDrop에서 여세요. 주행마다 경로, 거리, 시간이 담긴 여행이 돼요. <a href=\"/blog/import-gpx-fit-apple-health/\">가져오기 더 알아보기</a>.",
    '<b>사진이 제자리를 찾아가요.</b> GPX에 시간 정보가 있으면, 보관함에서 주행 중에 찍은 사진이 지도 위 주행에 더해져요.',
  ],
  faqs,
  sources: [
    {
      label: 'REVER FAQ (rever.co/faqs)',
      url: 'https://www.rever.co/faqs',
    },
    {
      label: 'App Store의 REVER(앱 개인정보 보호 포함)',
      url: 'https://apps.apple.com/us/app/rever-discover-map-navigate/id975571447',
    },
  ],
  features: {
    riders: {
      alt: '밤에 기록 중인 화면: 회전 배너가 있는 3D 지도, 도착 예정 시각, 일시정지와 메모 추가 버튼',
      heading: '함께 달리도록 만들었어요',
      paragraphs: [
        "'모터사이클 투어링'이나 '어드벤처 모터사이클(ADV)'을 고르고 '기록'을 누른 뒤 iPhone을 넣어 두세요. Traceata는 내비게이션 앱 뒤에서 계속 기록하고, 잠금 화면과 Dynamic Island에 주행을 보여 줘요. 아래를 힐끗 보면 큰 속도계, 나침반, 실시간 지도가 있어요. 하루 나들이를 계획하나요? 정차 지점이 있는 경로를 그려 회전 안내로 따라가거나 Apple Maps에서 여세요.",
      ],
      more: '일주일짜리 투어인가요? <a href="/blog/multi-day-adventure/">여행 전체를 모험 하나로 기록하세요 →</a>',
    },
    rideVideo: {
      alt: "여행 동영상에 쓸 사진, 골라 둔 것: '탭하면 제거되고 길게 누르면 볼 수 있어요'라는 안내",
      heading: '사진이 담긴 주행 동영상',
      paragraphs: [
        '집에 돌아오면 주행을 짧은 영상으로 만드세요. 경로가 지도 위에 저절로 그려지고, 가는 길에 찍은 사진이 멈췄던 자리에 떠올라요. Traceata가 사진을 고르고 iPhone에서 동영상을 만들어요. 업로드는 없어요. <a href="/trip-video/">여행 동영상은 이렇게 만들어져요 →</a>',
      ],
    },
  },
};

export default copy;
