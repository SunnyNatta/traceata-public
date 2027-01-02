import type { SiteCopy } from './en';

const copy: SiteCopy = {
  pages: {
    about: { nav: '소개', footer: 'Traceata 소개', menu: 'Traceata 소개' },
    privacy: { nav: '개인정보', footer: '개인정보 처리방침', menu: '개인정보 처리방침' },
    blog: { nav: '블로그', footer: '블로그', menu: '블로그: 여행, 사용법, 소식' },
    'trip-video': { nav: '여행 동영상', footer: '여행 동영상', menu: '사진이 담긴 여행 동영상' },
    'private-trip-journal': {
      nav: '비공개 저널',
      footer: '비공개 여행 저널',
      menu: '나만 보는 여행 저널',
    },
    tools: { nav: '무료 도구', footer: '무료 도구', menu: '모든 무료 도구' },
    'gpx-viewer': { nav: 'GPX 뷰어', footer: 'GPX 뷰어', menu: 'GPX 뷰어 및 편집기' },
    'gpx-trimmer': { nav: 'GPX 자르기', footer: 'GPX 자르기' },
    'merge-gpx-files': { nav: 'GPX 합치기', footer: 'GPX 합치기' },
    'split-gpx-file': { nav: 'GPX 나누기', footer: 'GPX 나누기' },
    'gpx-cleaner': { nav: 'GPX 정리', footer: 'GPX 정리' },
    'gpx-converter': { nav: 'GPX 변환기', footer: 'GPX 변환기' },
    'photo-location-remover': {
      nav: '사진 위치',
      footer: '사진 위치',
      menu: '사진에서 위치 지우기',
    },
    'geotag-photos': { nav: '사진 지오태그', footer: '사진 지오태그' },
    'gpx-to-video': { nav: 'GPX를 동영상으로', footer: 'GPX를 동영상으로' },
    'travel-year-poster': { nav: '여행 포스터', footer: '여행 포스터', menu: '한 해를 포스터로' },
    'location-history-viewer': {
      nav: '위치 기록',
      footer: '위치 기록',
      menu: '위치 기록 뷰어',
    },
    'hiking-time-calculator': { nav: '하이킹 시간', footer: '하이킹 시간' },
    'motorcycle-fuel-range-calculator': { nav: '주행 가능 거리', footer: '주행 가능 거리' },
    'pace-speed-converter': { nav: '페이스 변환기', footer: '페이스 변환기' },
    'daylight-calculator': { nav: '일출·일몰', footer: '일출·일몰' },
    'rever-alternative': { nav: 'REVER 대안', footer: 'REVER 대안', menu: 'REVER에서 옮겨 오기' },
    'relive-alternative': { nav: 'Relive 대안', footer: 'Relive 대안', menu: 'Relive에서 옮겨 오기' },
    'strava-alternative': { nav: 'Strava 대안', footer: 'Strava 대안', menu: 'Strava에서 옮겨 오기' },
    'scenic-alternative': { nav: 'Scenic 대안', footer: 'Scenic 대안', menu: 'Scenic에서 옮겨 오기' },
    'alltrails-alternative': {
      nav: 'AllTrails 대안',
      footer: 'AllTrails 대안',
      menu: 'AllTrails에서 옮겨 오기',
    },
    'polarsteps-alternative': {
      nav: 'Polarsteps 대안',
      footer: 'Polarsteps 대안',
      menu: 'Polarsteps에서 옮겨 오기',
    },
    'google-maps-timeline-alternative': {
      nav: '타임라인 대안',
      footer: '타임라인 대안',
      menu: 'Google Maps Timeline에서 옮겨 오기',
    },
    'motorcycle-ride-tracker': { nav: '모터사이클 주행', footer: '모터사이클 주행', menu: '모터사이클 주행' },
    'hiking-journal': { nav: '하이킹', footer: '하이킹', menu: '하이킹' },
    'road-trip-tracker': { nav: '로드 트립', footer: '로드 트립', menu: '로드 트립' },
    'paddling-boating-tracker': { nav: '물 위에서', footer: '물 위에서', menu: '물 위에서' },
    'flight-passenger-trip-tracker': {
      nav: '비행과 동승',
      footer: '비행과 동승',
      menu: '비행과 동승',
    },
  },
  menuHeadings: ['주요 기능', '무료 도구', '여행 종류별', '앱 옮겨 오기', '내 데이터'],
  toolGroups: {
    gpx: {
      heading: 'GPX 파일',
      intro: 'GPS 트랙을 보고, 자르고, 합치고, 나누고, 정리하고, 변환해요.',
    },
    photos: {
      heading: '사진',
      intro: '사진을 찍은 곳을 확인하고, 위치를 숨기거나 트랙에서 위치를 더해요.',
    },
    history: {
      heading: '나의 여행 기록',
      intro: '몇 년 치 트랙과 위치 기록을 지도와 숫자로 바꿔요.',
    },
    plan: {
      heading: '여행 계획',
      intro: '하이커와 라이더, 그리고 해 지기 전에 돌아오려는 모든 분을 위한 간단한 계산.',
    },
  },
  tools: {
    'gpx-viewer': {
      name: 'GPX 뷰어 및 편집기',
      summary: 'GPX 파일을 지도에서 보고, 잘라서 깔끔한 사본을 내려받아요.',
    },
    'gpx-trimmer': {
      name: 'GPX 자르기',
      summary: '트랙의 시작과 끝을 잘라 사는 곳을 숨겨요.',
    },
    'merge-gpx-files': {
      name: 'GPX 파일 합치기',
      summary: '날마다의 트랙이나 나눠 기록한 주행을 GPX 하나로 합쳐요.',
    },
    'split-gpx-file': {
      name: 'GPX 파일 나누기',
      summary: '긴 트랙 하나를 날짜별, 구간별 또는 같은 길이로 나눠요.',
    },
    'gpx-cleaner': {
      name: 'GPX 정리',
      summary: 'GPS 튐 현상과 멈춘 곳에 뭉친 점을 없애고 점 개수를 줄여요.',
    },
    'gpx-converter': {
      name: 'GPS 파일 변환기',
      summary: 'GPX, KML, KMZ, GeoJSON, TCX, CSV 사이에서 변환해요.',
    },
    'gpx-to-video': {
      name: 'GPX를 동영상으로',
      summary: '트랙을 동영상으로 만들어요. 경로가 지도 위에 저절로 그려져요.',
    },
    'photo-location-remover': {
      name: '사진 위치 지우기',
      summary: '사진을 찍은 곳을 확인하고 위치 정보를 지워요.',
    },
    'geotag-photos': {
      name: '사진 지오태그',
      summary: 'GPX 트랙으로 카메라 사진에 장소를 더해요.',
    },
    'travel-year-poster': {
      name: '한 해 여행 포스터',
      summary: '한 해의 모든 경로와 합계를 포스터 한 장에 담아요.',
    },
    'location-history-viewer': {
      name: '위치 기록 뷰어',
      summary: 'Google Maps Timeline 내보내기 파일을 열어 여행, 장소, 나라를 봐요.',
    },
    'hiking-time-calculator': {
      name: '하이킹 시간 계산기',
      summary: '거리와 오르막 또는 GPX로 하이킹에 걸리는 시간을 계산해요.',
    },
    'motorcycle-fuel-range-calculator': {
      name: '주행 가능 거리 계산기',
      summary: '바이크의 주행 가능 거리와 경로에서 주유할 곳을 알려 줘요.',
    },
    'pace-speed-converter': {
      name: '페이스·속도 변환기',
      summary: 'min/km, min/mi, km/h, mph, 노트를 변환하고 시간을 계산해요.',
    },
    'daylight-calculator': {
      name: '일출·일몰 계산기',
      summary: '일출, 일몰, 박명 시각과 어두워지기 전에 돌아올 시간을 알려 줘요.',
    },
  },
  nav: {
    mainNav: '주 메뉴',
    getApp: '앱 받기',
    menu: '메뉴',
    closeMenu: '메뉴 닫기',
    help: '도움말',
    emailSupport: '이메일로 문의',
    downloadCta: 'App Store에서 다운로드',
    language: '언어',
    changeLanguage: '언어: {language}. 언어 변경',
  },
  footer: {
    siteNav: '사이트',
    home: '홈',
    support: '지원',
    tagline: 'iPhone 앱. 계정도 클라우드도 없어요.',
  },
};

export default copy;
