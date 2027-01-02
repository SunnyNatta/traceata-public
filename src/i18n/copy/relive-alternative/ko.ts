// Words of the "Relive alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { ReliveAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: '계정 없이 쓸 수 있는 Relive 대안이 있을까요?',
    a: 'Traceata는 사진이 담긴 여행 동영상을 만들고, 계정이 전혀 필요 없어요. 서버도 없어요. 여행과 사진은 iPhone에 남고, 동영상도 iPhone에서 만들어져요.',
  },
  {
    q: '구독 없는 Relive 대안이 있을까요?',
    a: 'Traceata에는 구독이 없어요. 여행은 5개까지 무료로 보관할 수 있고, 한 번 결제하면 여행과 전체 동영상이 무제한으로 잠금 해제돼요. 모든 형식, 최대 60초, 4K 또는 60 fps, 위성 지도, 사진 최대 20장.',
  },
  {
    q: 'Traceata 동영상은 Relive 동영상과 무엇이 다른가요?',
    a: '둘 다 경로와 그 위의 사진을 보여 줘요. Relive 동영상은 3D이고, Relive Plus에서는 음악과 동영상 클립을 넣을 수 있어요. Traceata 동영상에는 음악이 없어요. 대신 사진과 메모를 찍은 자리에 놓고, iPhone에서 만들어져 업로드할 것이 없어요.',
  },
  {
    q: '무료 동영상에는 사진이 몇 장 들어가나요?',
    a: 'Traceata의 무료 동영상에는 사진 3장과 메모 3개까지 들어가고, 잠금 해제하면 사진 20장까지 늘어나요. Relive 고객센터에 따르면 무료 버전은 사진과 클립 10개까지, Relive Plus는 100개까지예요.',
  },
  {
    q: 'Relive의 활동을 Traceata로 옮길 수 있나요?',
    a: "네, GPX 파일로요. Relive 고객센터에서는 relive.com/settings/my-data로 가서 'Download GPX'를 클릭하라고 안내해요. 그런 다음 파일을 Traceata로 가져오세요. 활동이 Apple Health나 Garmin에서 온 것이라면 그곳에서 바로 가져올 수도 있어요.",
  },
  {
    q: 'Traceata도 Relive처럼 Garmin, Suunto, Polar에서 자동으로 가져오나요?',
    a: '아니요. Traceata는 Apple Health 운동을 가져오고(켜 두면 자동으로), Garmin 시계와 자전거 컴퓨터가 만드는 FIT 파일 같은 GPX, KML, FIT 파일을 열어요. Garmin Connect, Suunto, Polar 계정과는 연결되지 않아요.',
  },
  {
    q: 'Android에서도 쓸 수 있나요?',
    a: '아니요. Traceata는 iPhone 전용이에요.',
  },
];

const copy: ReliveAlternativeCopy = {
  title: 'Relive 대안: 계정 없는 비공개 여행 동영상 | Traceata',
  description:
    'Relive 대안을 찾고 있나요? Traceata는 등산, 주행, 여행을 사진이 담긴 동영상으로 iPhone에서 만들어 줘요. 계정도 구독도 없어요.',
  og: {
    title: '비공개 Relive 대안: iPhone에서 만드는 여행 동영상',
    description: '경로가 저절로 그려지고 사진이 찍은 자리에 떠올라요. 계정도 구독도 업로드도 없어요.',
  },
  kicker: 'Relive 대안',
  h1: '비공개 Relive 대안: 여행을 동영상으로, iPhone에서.',
  dek: 'Traceata는 등산, 주행, 로드 트립을 짧은 동영상으로 만들어 줘요. 경로가 지도 위에 저절로 그려지고 사진이 찍은 자리에 떠올라요. 계정도 구독도 없고, 동영상은 iPhone에서 만들어져 업로드할 것이 없어요.',
  checked: '2026년 12월',
  strengths: [
    '음악과 동영상 클립이 들어간 3D 동영상(Relive Plus).',
    '무료 동영상에 더 많은 사진: 사진과 클립 10개까지, Traceata는 3장.',
    'Garmin Connect, Suunto, Polar 등 여러 서비스에서 자동 가져오기.',
    'Android 앱.',
  ],
  rows: [
    {
      label: '계정',
      other: 'Relive 계정 필요, GPX 내보내기는 relive.com에서',
      traceata: '없음, 앞으로도',
    },
    {
      label: '사용자와 연결된 데이터(App Store 개인정보 보호 항목)',
      other:
        '건강 및 피트니스, 정확한 위치, 이름과 이메일, 연락처, 사진 및 동영상, 검색 기록, 식별자, 사용 및 진단 데이터',
      traceata: '없음: Traceata에는 서버가 없고 아무것도 수집하지 않음',
    },
    {
      label: '무료 동영상',
      other: '사진과 클립 10개까지',
      traceata: '세로형, 15초, 1080p, 사진 3장과 메모 3개까지',
    },
    {
      label: '유료 동영상',
      other: 'Relive Plus: 사진과 클립 100개까지, 음악, HD, 원하는 만큼 편집',
      traceata: '모든 형식, 최대 60초, 4K 또는 60 fps, 위성 지도, 사진 20장까지',
    },
    {
      label: '활동을 가져오는 곳',
      other: '앱에서 기록, 또는 Apple Health, Garmin Connect, Suunto, Polar 등에서 가져오기',
      traceata: '앱에서 기록, 또는 Apple Health와 GPX, KML, FIT 파일에서 가져오기',
    },
    {
      label: '가격',
      other: 'Relive Plus, 월간 또는 연간 구독',
      traceata: '여행 5개까지 무료, 또는 한 번 결제',
    },
  ],
  moveSteps: [
    "<b>Relive에서 GPX를 내려받으세요.</b> Relive 고객센터에서는 relive.com/settings/my-data로 가서 'Download GPX'를 클릭하라고 안내해요.",
    '<b>또는 원래 기록한 곳에서 가져오세요.</b> Apple Health에서 온 활동이라면 Health에서 바로 Traceata로 가져오세요. Garmin 시계와 자전거 컴퓨터는 FIT 파일을 만드는데, Traceata는 이 파일도 열어요.',
    "<b>Traceata로 가져오세요.</b> '여행' 탭에서 '가져오기'를 탭하고 파일을 고르거나, 파일 앱, 메일, AirDrop에서 여세요. 파일에 시간 정보가 있으면, 보관함에서 활동 중에 찍은 사진이 지도 위 활동에 더해져요. <a href=\"/blog/import-gpx-fit-apple-health/\">가져오기 더 알아보기</a>.",
  ],
  faqs,
  sources: [
    {
      label: 'App Store의 Relive(앱 개인정보 보호 포함)',
      url: 'https://apps.apple.com/app/id1201703657',
    },
    {
      label: 'Relive 고객센터: Relive 동영상에 넣을 수 있는 사진과 동영상 수',
      url: 'https://support.relive.com/kb/guide/en/number-of-photos-and-or-videos-in-your-relive-video-HA9dqhYzNZ/Steps/3669589',
    },
    {
      label: 'Relive 고객센터: 활동을 내보내는 방법',
      url: 'https://support.relive.com/kb/guide/en/how-can-i-export-an-activity-from-relive-YvLbReNWjt/Steps/3692538',
    },
  ],
  features: {
    video: {
      alt: '여행 동영상에 쓸 사진, 골라 둔 것: 철로, 녹슨 기차, 손에 담은 소금, 선인장, 깃발',
      heading: '업로드 없이 만드는 동영상',
      paragraphs: [
        '여행을 열고 동영상을 만드세요. Traceata가 여행 중에 찍은 사진 가운데서 찍은 시간과 장소로 사진을 골라 주고, 원하면 바꿀 수 있어요. 미리 본 다음 iPhone에서 만드세요. 직접 공유하지 않으면 여행은 업로드되지 않아요. <a href="/trip-video/">여행 동영상은 이렇게 만들어져요 →</a>',
      ],
    },
    journal: {
      alt: '일기처럼 읽히는 여행 페이지: 소금사막에서 두 팔을 든 두 사람이 있는 장과 사진 14장 더',
      heading: '그리고 간직하는 일지',
      paragraphs: [
        '동영상은 일부일 뿐이에요. 모든 여행은 다시 읽을 수 있는 한 페이지이기도 해요. 지도 위 경로, 그 일이 있었던 자리에 놓인 사진과 메모, 정차 지점마다 이어지는 하루, 그리고 속도와 고도 그래프까지. 모두 iPhone에 남아요.',
      ],
      more: '<a href="/private-trip-journal/">Traceata에서 비공개가 뜻하는 것 →</a>',
    },
  },
};

export default copy;
