// Words of the "Scenic alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { ScenicAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: '계정 없는 Scenic 대안이 있을까요?',
    a: 'Traceata는 계정 없이 오토바이 주행을 기록해요. 서버가 없어서 주행, 사진, 경로가 모두 iPhone에 남아요.',
  },
  {
    q: '구독 없이 GPX를 가져오고 내보낼 수 있나요?',
    a: '네. Traceata에서는 GPX, KML, FIT 파일 가져오기와 주행을 GPX, KML, FIT으로 내보내기가 무료예요. Scenic은 GPX 가져오기와 내보내기를 Scenic Premium 기능으로 안내해요.',
  },
  {
    q: 'Scenic의 주행과 경로를 Traceata로 옮길 수 있나요?',
    a: "네, GPX 파일로요. Scenic에서 내보낸 뒤(Scenic Premium 필요), 주행을 Traceata의 '여행' 탭에서 가져오세요. 계획해 둔 경로는 바로 따라갈 수 있는 계획으로 가져올 수 있어요.",
  },
  {
    q: 'Traceata도 Scenic처럼 굽잇길을 찾아 주나요?',
    a: '아니요. Traceata는 정해 둔 정차 지점 사이의 경로를 Apple Maps로 만들고, 기록하면서 회전 안내로 따라갈 수 있어요. 굽잇길이나 경치 좋은 길을 찾는 경로 기능도, 공개 경로 데이터베이스도 없어요. Scenic에는 둘 다 있어요.',
  },
  {
    q: '주행을 동영상으로 만들 수 있나요?',
    a: '네. 어떤 주행이든 경로가 저절로 그려지고 사진이 찍은 자리에 떠오르는 짧은 동영상으로 만들 수 있어요. iPhone에서 바로 만들어져요. 무료 동영상은 세로형, 15초, 1080p이고, 잠금 해제하면 다른 형식, 최대 60초, 4K가 더해져요.',
  },
  {
    q: '내비게이션 앱 뒤에서도 계속 기록되나요?',
    a: "네. '기록'을 누르고 iPhone을 넣어 두세요. 다른 앱이 화면에 있어도 Traceata는 백그라운드로 계속 기록하고, 잠금 화면과 Dynamic Island에 주행을 보여 줘요.",
  },
  {
    q: 'Traceata는 유료인가요?',
    a: '주행 5개와 계획한 경로 5개까지 평생 무료로 보관할 수 있어요. 한 번 결제하면 주행, 경로, 전체 동영상이 무제한으로 잠금 해제돼요. 구독은 없어요.',
  },
];

const copy: ScenicAlternativeCopy = {
  title: 'Scenic 대안: 계정 없는 비공개 주행 기록 | Traceata',
  description:
    'Scenic 대안을 찾고 있나요? Traceata는 iPhone에서 오토바이 주행을 기록하고, 무료 GPX 가져오기·내보내기와 주행 동영상을 지원해요. 계정은 필요 없어요.',
  og: {
    title: '비공개 Scenic 대안: 주행을 iPhone에 보관하세요',
    description:
      '계정 없이 주행을 기록하세요. 무료 GPX 가져오기와 내보내기, 그리고 iPhone에서 만드는 사진이 담긴 주행 동영상.',
  },
  kicker: 'Scenic 대안',
  h1: '주행을 기록하는 비공개 Scenic 대안.',
  dek: 'Traceata는 오토바이 주행을 기록하고 한 번 한 번을 다시 읽을 수 있는 한 페이지로 남겨요. 경로, 찍은 자리에 놓인 사진, 그리고 숫자까지. 계정이 없고, GPX 가져오기와 내보내기는 무료이며, 모든 것이 iPhone에 남아요.',
  checked: '2026년 12월',
  strengths: [
    '굽잇길과 경치 좋은 길 경로 생성, 무작위 왕복 코스(Scenic Premium).',
    '다른 라이더들이 공유한 공개 경로 데이터베이스.',
    '오프라인 지도, 단속 카메라 알림, 도로 통제와 사고 정보(Scenic Premium).',
    'Apple CarPlay와 Android 앱.',
  ],
  rows: [
    {
      label: '계정',
      other: '앱에서 만드는 Scenic 계정 필요, 데이터는 Scenic 데이터베이스에 보관',
      traceata: '없음, 앞으로도',
    },
    {
      label: '사용자와 연결된 데이터(App Store 개인정보 보호 항목)',
      other: '정확한 위치, 이메일, 사용자 콘텐츠, 사용자 ID, 사용 데이터',
      traceata: '없음: Traceata에는 서버가 없고 아무것도 수집하지 않음',
    },
    {
      label: '사용자를 추적하는 데 사용되는 데이터(App Store 개인정보 보호 항목)',
      other: '식별자',
      traceata: '없음',
    },
    {
      label: 'GPX 가져오기와 내보내기',
      other: 'Scenic Premium',
      traceata: '무료: GPX, KML, FIT',
    },
    {
      label: '계획한 경로 따라가기',
      other: '선 따라가기는 무료, 회전 안내는 Scenic Premium',
      traceata: '회전 안내, 계획한 경로 5개까지 무료',
    },
    {
      label: '사진',
      other: '주행 중에 사진 추가',
      traceata: '보관함의 사진이 저절로 경로 위에 놓이고, 주행 동영상으로 만들 수 있음',
    },
    {
      label: '가격',
      other: '무료, Scenic Premium 구독 있음',
      traceata: '주행 5개까지 무료, 또는 한 번 결제',
    },
  ],
  moveSteps: [
    '<b>Scenic에서 내보내세요.</b> 기록한 주행과 계획한 경로를 GPX로 내보내세요. Scenic의 프리미엄 페이지는 내보내기를 Scenic Premium 기능으로 안내해요.',
    "<b>주행을 가져오세요.</b> Traceata의 '여행' 탭에서 '가져오기'를 탭하고 파일을 고르거나, 파일 앱, 메일, AirDrop에서 여세요. 주행마다 여행이 되고, 주행 중에 찍은 사진이 지도 위 여행에 더해져요. <a href=\"/blog/import-gpx-fit-apple-health/\">가져오기 더 알아보기</a>.",
    "<b>경로도 가져오세요.</b> '계획' 탭에서 '경로 가져오기'를 고르세요. 다음 주행에서 바로 회전 안내로 따라갈 수 있어요.",
  ],
  faqs,
  sources: [
    {
      label: 'Scenic Premium: 무료 기능과 프리미엄 기능',
      url: 'https://scenic.app/premium/',
    },
    {
      label: 'App Store의 Scenic Motorcycle Navigation(앱 개인정보 보호 포함)',
      url: 'https://apps.apple.com/app/id1089668246',
    },
    {
      label: 'Scenic 개인정보 처리방침',
      url: 'https://scenic.app/privacy-policy',
    },
    {
      label: 'Scenic 웹 앱 로그인("Create one in the Scenic mobile app")',
      url: 'https://scenicapp.space',
    },
  ],
  features: {
    riders: {
      alt: '밤에 기록 중인 화면: 회전 배너가 있는 3D 지도, 도착 예정 시각, 일시정지와 메모 추가 버튼',
      heading: '함께 달리도록 만들었어요',
      paragraphs: [
        "'모터사이클 투어링'이나 '어드벤처 모터사이클(ADV)'을 고르고 '기록'을 누른 뒤 iPhone을 넣어 두세요. Traceata는 내비게이션 앱 뒤에서 계속 기록하고, 잠금 화면과 Dynamic Island에 주행을 보여 줘요. 정차 지점을 정해 하루 나들이를 계획하세요. Traceata가 Apple Maps로 도로 경로를 만들고, 한 번 만든 경로는 오프라인에서도 따라갈 수 있어요.",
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
