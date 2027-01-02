// Words of the "Polarsteps alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { PolarstepsAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: '계정 없는 Polarsteps 대안이 있을까요?',
    a: 'Traceata는 계정 없이 여행 일지를 남겨요. 서버도 팔로워도 공개 프로필도 없어요. 누군가에게 직접 보내지 않는 한 여행, 사진, 메모는 iPhone에 남아요.',
  },
  {
    q: 'Polarsteps 여행을 GPX로 내보낼 수 있나요?',
    a: 'Polarsteps 고객센터에는 GPX가 나와 있지 않아요. 데이터 다운로드에는 사진과 JSON 파일이 들어 있고, 여기에 위치와 각 스텝의 글이 담겨 있어요.',
  },
  {
    q: 'Polarsteps 여행을 Traceata로 옮길 수 있나요?',
    a: '바로는 안 돼요. Traceata는 GPX, KML, FIT 파일을 여는데, Polarsteps는 JSON을 줘요. 같은 여행을 시계나 다른 앱으로도 기록했다면 그 트랙을 대신 가져오세요. 보관함의 사진이 찍은 시간에 맞춰 트랙에 더해져요.',
  },
  {
    q: '가족이 Traceata에서 내 여행을 실시간으로 따라볼 수 있나요?',
    a: '아니요. Traceata에는 실시간 공유가 없어요. 여행 중에 동영상, 엽서, 사진 모음을 어떤 앱으로든 보낼 수 있어요. 집에 있는 사람들이 가는 동안 지도를 따라보길 원한다면, 그건 Polarsteps가 잘해요.',
  },
  {
    q: 'Traceata로 몇 주짜리 여행을 기록할 수 있나요?',
    a: "네. '며칠짜리 모험'을 고르고 첫날 '기록'을 탭하세요. 여행 전체를 하나로 기록하고, 대부분 한곳에 머무를 때는 하루 배터리 약 5%를 쓰도록 만들었어요. 여행 하나로 쳐요.",
  },
  {
    q: '여행을 책으로 만들 수 있나요?',
    a: 'PDF로는 가능해요. 한 휴가의 여행들을 여정으로 묶어 앱에서 책처럼 읽고, 다섯 가지 스타일 중 하나로 PDF로 공유하세요. 무료예요. Traceata는 책을 인쇄하거나 배송하지 않아요. Polarsteps는 인쇄한 Travel Book을 판매해요.',
  },
  {
    q: 'Traceata는 유료인가요?',
    a: 'Traceata는 무료로 내려받을 수 있고, 여행은 5개까지 평생 무료로 보관할 수 있어요. 한 번 결제하면 여행과 전체 동영상이 무제한으로 잠금 해제돼요. 구독은 없고, iPhone 전용이에요.',
  },
];

const copy: PolarstepsAlternativeCopy = {
  title: 'Polarsteps 대안: 비공개 여행 일지 | Traceata',
  description:
    '비공개 Polarsteps 대안을 찾고 있나요? Traceata는 경로, 사진, 메모, PDF 책으로 된 여행 일지를 iPhone에 보관해요. 계정도 팔로워도 없어요.',
  og: {
    title: '비공개 Polarsteps 대안: 여행을 iPhone에 보관하세요',
    description: '계정도 팔로워도 없는 여행 일지. 경로, 사진, 메모가 모두 내 iPhone에.',
  },
  kicker: 'Polarsteps 대안',
  h1: '나만 간직하는 여행을 위한 비공개 Polarsteps 대안.',
  dek: 'Traceata는 여행을 기록하고 일지로 만들어 줘요. 경로, 찍은 자리에 놓인 사진, 메모까지. 계정도 팔로워도 프로필도 없고, 모든 것이 iPhone에 남아요.',
  checked: '2026년 12월',
  strengths: [
    '친구와 가족이 계정 없이도 여행을 실시간으로 따라보기.',
    '집으로 배송되는 인쇄된 하드커버 Travel Book.',
    '함께 여행하기: 여러 사람이 한 여행에 기록을 더하기.',
    '계획: 일정 플래너와 다른 여행자들의 아이디어.',
    'Android 앱과 웹사이트, 양쪽 모두에서 보는 여행.',
  ],
  rows: [
    {
      label: '계정',
      other: 'Polarsteps 계정 필요, 여행은 Polarsteps가 보관',
      traceata: '없음, 앞으로도',
    },
    {
      label: '여행을 볼 수 있는 사람',
      other: '여행마다 나만, 팔로워, 모두 중에서 선택. 새 여행은 팔로워로 시작하고, 팔로워는 직접 승인',
      traceata: '나만. 직접 보내지 않으면 아무것도 공유되지 않음',
    },
    {
      label: '공개 프로필',
      other: '이름, 사진, 사는 도시와 나라를 다른 사람이 찾을 수 있음, 가명 사용 가능',
      traceata: '없음',
    },
    {
      label: '사용자와 연결된 데이터(App Store 개인정보 보호 항목)',
      other: '구입 항목, 금융 정보, 위치, 연락처 정보, 연락처, 사진 및 동영상, 검색 기록, 식별자, 사용 및 진단 데이터',
      traceata: '없음: Traceata에는 서버가 없고 아무것도 수집하지 않음',
    },
    {
      label: '사용자를 추적하는 데 사용되는 데이터(App Store 개인정보 보호 항목)',
      other: '구입 항목, 식별자, 사용 데이터',
      traceata: '없음',
    },
    {
      label: '경로 기록 방식',
      other: 'iPhone에서는 주로 Wi-Fi와 모바일 신호로, 하루 배터리 약 4% 사용',
      traceata:
        "등산, 주행, 드라이브는 GPS를 완전히 켜고, '며칠짜리 모험'은 더 가볍고 대략적인 경로로, 대부분 한곳에 머물 때 하루 약 5%",
    },
    {
      label: '내보내기',
      other: '사진과 JSON 파일, 이메일 링크로',
      traceata: '앱에서 GPX, KML, FIT, 그리고 직접 보관하는 파일로 전체 백업',
    },
    {
      label: '책',
      other: '인쇄된 Travel Book, 권당 판매',
      traceata: '다섯 가지 스타일의 PDF 책, 무료',
    },
    {
      label: '가격',
      other: '무료, 3D 지도와 추가 통계 등을 위한 선택형 Plus 구독',
      traceata: '여행 5개까지 무료, 또는 한 번 결제',
    },
  ],
  moveHeading: 'Polarsteps에서 가져올 수 있는 것',
  moveSteps: [
    '<b>먼저 데이터 사본을 저장하세요.</b> Polarsteps에서 설정(Settings) > 계정(Account)을 열고 내 데이터 다운로드(Download my data)를 탭하세요. 사진, 위치, 스텝의 글로 연결되는 링크가 이메일로 와요. 어떻게 결정하든 갖고 있을 만해요.',
    '<b>한계를 알아 두세요.</b> 위치는 JSON 파일에 들어 있는데, Traceata는 JSON을 열지 않아요. GPX, KML, FIT을 가져오므로 Polarsteps 여행을 그대로 옮길 수는 없어요.',
    '<b>다른 트랙이 있다면 그걸 쓰세요.</b> 시계, 자전거 컴퓨터, 다른 앱이 같은 날들을 기록했을 수도 있어요. 그 파일이나 Apple Health의 운동을 가져오면, 그때 찍은 사진이 지도 위 여행에 더해져요. <a href="/blog/import-gpx-fit-apple-health/">가져오기 더 알아보기</a>.',
    '<b>아니면 다음 여행부터 시작하세요.</b> 지난 여행은 그대로 두고 다음 여행을 Traceata로 기록하세요. <a href="/blog/multi-day-adventure/">며칠짜리 여행을 기록하는 방법</a>.',
  ],
  faqs,
  sources: [
    {
      label: 'Polarsteps 고객센터: 내 데이터 사본 내보내기',
      url: 'https://support.polarsteps.com/hc/en-us/articles/24266264821138-How-can-I-export-a-copy-of-my-data',
    },
    {
      label: 'Polarsteps 고객센터: 내 위치를 볼 수 있는 사람',
      url: 'https://support.polarsteps.com/hc/en-us/articles/38644843536018-Who-can-see-my-location-on-Polarsteps',
    },
    {
      label: 'Polarsteps 고객센터: 프로필에서 공개되는 부분',
      url: 'https://support.polarsteps.com/hc/en-us/articles/38224904688786-Which-parts-of-my-profile-can-other-people-see-publicly',
    },
    {
      label: 'Polarsteps 고객센터: Travel Tracker의 작동 방식',
      url: 'https://support.polarsteps.com/hc/en-us/articles/24266585115026-How-does-the-Travel-Tracker-work-Does-it-use-GPS',
    },
    {
      label: 'Polarsteps 고객센터: 앱의 배터리 사용량',
      url: 'https://support.polarsteps.com/hc/en-us/articles/24268094419474-How-much-battery-does-the-app-use',
    },
    {
      label: 'Polarsteps 고객센터: Polarsteps는 무료인가요',
      url: 'https://support.polarsteps.com/hc/en-us/articles/29003435822866-Is-Polarsteps-free',
    },
    {
      label: 'App Store의 Polarsteps(앱 개인정보 보호 포함)',
      url: 'https://apps.apple.com/us/app/polarsteps/id947925763',
    },
  ],
  features: {
    journal: {
      alt: '일기처럼 읽히는 여행 페이지: 소금사막에서 두 팔을 든 두 사람이 있는 장과 사진 14장 더',
      heading: '팔로워가 아닌 나를 위해 쓰는 일지',
      paragraphs: [
        '여행마다 몇 년 뒤에도 다시 읽을 수 있는 한 페이지가 돼요. 지도 위 경로, 찍은 자리에 놓인 사진, 메모까지. 사진은 사진 보관함에 그대로 남고, Traceata는 그곳에서 사진을 읽을 뿐 절대 업로드하지 않아요.',
      ],
      more: '<a href="/private-trip-journal/">Traceata에서 비공개가 뜻하는 것 →</a>',
    },
    book: {
      alt: '포토북 스타일의 여정 PDF 한 페이지: 페이지 가장자리까지 꽉 찬 큰 사진 아래에 장과 작은 지도',
      heading: '여정 전체를 한 권의 책으로',
      paragraphs: [
        '함께 속한 여행들을 여정으로 묶어 표지, 지도, 여행별 구간이 있는 한 권의 책으로 읽으세요. 포토북, 이야기책, 매거진, 지도책, 스크랩북, 다섯 가지 스타일의 PDF로 공유하세요. 다섯 가지 모두 무료예요. <a href="/blog/traceata-1-4-journeys-pdf-looks-postcards/">다섯 가지 스타일 보기 →</a>',
      ],
    },
  },
};

export default copy;
