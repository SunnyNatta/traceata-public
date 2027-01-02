import type { GpxConverterCopy } from './en';

const copy: GpxConverterCopy = {
  title: 'GPX 변환기: KML, KMZ, GeoJSON, TCX, CSV | Traceata',
  description:
    'GPX를 KML, KMZ, GeoJSON, TCX, CSV로 바꾸거나 그 반대로 바꾸세요. 무료이고 파일은 브라우저에서 변환되며 업로드되지 않아요.',

  faqs: [
    {
      q: '파일이 업로드되나요?',
      a: '아니요. 변환기는 내 기기의 브라우저에서 파일을 읽고 새 파일도 거기서 만들어요. 업로드되거나 저장되거나 어디로 보내지지 않으며, 페이지를 닫으면 아무것도 남지 않아요. 이 페이지가 내려받는 것은 OpenFreeMap의 지도 배경뿐이에요.',
    },
    {
      q: 'FIT 파일도 변환할 수 있나요?',
      a: '아직은 안 돼요. FIT는 Garmin 등이 쓰는 바이너리 형식이라 다른 형식보다 읽는 데 훨씬 많은 코드가 필요해요. iPhone의 Traceata 앱은 GPX, KML과 함께 FIT 파일도 가져올 수 있어요.',
    },
    {
      q: 'KML의 색이 사라진 이유는 뭔가요?',
      a: 'KML 파일에는 색, 아이콘, 폴더가 담길 수 있지만 GPX, GeoJSON, TCX, CSV의 트랙에는 그런 것을 담을 자리가 없어서 변환기는 읽지 않아요. 여기서 만든 KML은 모든 트랙에 같은 금색 선 스타일 하나를 써요.',
    },
    {
      q: 'Excel에서 CSV를 열 때 글자가 깨지지 않게 하려면요?',
      a: 'CSV는 BOM(바이트 순서 표시)이 붙은 UTF-8로 저장돼서, Excel과 Numbers가 이를 보고 글자를 올바르게 보여 줘요. 파일 > 열기로 열거나 앱으로 끌어다 놓으세요. 그래도 Excel에서 글자가 이상하게 보이면 데이터 > 텍스트/CSV에서를 고르고 UTF-8을 선택하세요.',
    },
    {
      q: 'KMZ 파일은 뭔가요?',
      a: 'KMZ는 KML 파일을 압축한 것으로, 아이콘이나 사진이 함께 들어 있는 경우가 많아요. Google Earth가 이 형식으로 저장해요. 변환기는 안에 든 KML을 열고, KMZ로 저장할 때는 doc.kml 하나만 담은 zip으로 만들어요.',
    },
    {
      q: 'TCX가 흐리게 비활성화된 이유는 뭔가요?',
      a: 'TCX는 활동 형식이라 모든 지점에 시간이 있어야 해요. 계획 도구로 만든 경로나 시간이 빠진 파일에는 시간이 없어서 TCX를 쓸 수 없어요. GPX, KML, GeoJSON, CSV는 그대로 쓸 수 있어요.',
    },
  ],

  og: {
    title: 'GPX 변환기: KML, KMZ, GeoJSON, TCX, CSV, 업로드 없음',
    description:
      'GPS 파일을 끌어다 놓고 지도에서 확인한 뒤 GPX, KML, KMZ, GeoJSON, TCX, CSV로 저장하세요. 모든 과정이 브라우저에서 이뤄져요.',
  },
  tool: {
    name: 'Traceata GPS 파일 변환기',
    requirements: '지도를 보려면 WebGL을 지원하는 브라우저가 필요해요',
  },
  steps: [
    { title: '파일을 고르세요.', body: 'GPX, KML, KMZ, GeoJSON, TCX, CSV 중 무엇이든 돼요. 형식은 자동으로 알아내요.' },
    { title: '지도를 확인하세요.', body: '읽어 들인 내용이 지도에 보여요.' },
    { title: '새 형식을 고르세요.', body: '옮겨지지 않는 것은 안내 문구로 알려 줘요.' },
    { title: '내려받으세요.', body: '새 파일이 기기에 저장돼요.' },
  ],
  privacy: [
    '변환기는 브라우저에서 파일을 읽어요. 파일은 업로드되거나 저장되거나 어디로 보내지지 않아요.',
    '원본 파일은 바뀌지 않아요. 다운로드를 누르면 새 파일이 저장돼요.',
    '지도를 그리기 위해 브라우저가 <a href="https://openfreemap.org/">OpenFreeMap</a>에서 지도 타일을 불러와요. 타일 서버는 보고 있는 영역만 알 수 있고 파일은 절대 볼 수 없어요.',
  ],
  app: {
    heading: '트랙을 여행 일기로 옮기세요',
    body: 'iPhone 앱 Traceata는 GPX, KML, FIT 파일을 가져오고 여행마다 사진, 메모와 함께 휴대폰에 보관해요. 계정이 필요 없어요.',
  },
  kicker: '무료 GPS 파일 변환기',
  heading: 'GPX, KML, GeoJSON, TCX, CSV를 변환하세요.',
  dek: '앱, 지도, 스프레드시트 사이에서 트랙을 옮기세요. 파일은 여기 브라우저에서 변환되고 기기를 벗어나지 않아요.',
  toolLabel: 'GPS 파일 변환기',
  howToHeading: 'GPS 파일 변환하는 방법',
  dropTitle: '변환할 GPS 파일을 여기에 끌어다 놓으세요',
  dropButton: '파일 선택',
  dropFine: 'GPX, KML, KMZ, GeoJSON, TCX, CSV. 파일은 이 브라우저에서 읽히고 업로드되지 않아요.',
  reference: {
    heading: '형식별로 남는 정보',
    intro:
      '모든 형식은 트랙의 선을 그대로 남겨요. 그 밖에 담을 수 있는 정보가 달라서, 내보내기 탭에서 내려받기 전에 옮겨지지 않는 것을 알려 줘요.',
    regionLabel: '형식별로 남는 정보',
    formatColumn: '형식',
    columns: ['트랙', '시간', '고도', '경유 지점', '센서 데이터'],
    yes: '예',
    no: '아니요',
  },
};

export default copy;
