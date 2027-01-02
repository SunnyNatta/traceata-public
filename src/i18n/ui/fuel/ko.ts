import type { PluralForms } from '../../../lib/calc/words';
import type { FuelUi } from './en';

const stops: PluralForms = { other: '주유 {n}회' };

const ui: FuelUi = {
  tankUnits: { l: 'L', usgal: 'US gal', ukgal: 'UK gal' },
  consumptionUnits: { l100: 'L/100 km', kml: 'km/L', mpgus: 'mpg (US)', mpguk: 'mpg (UK)' },
  results: {
    range: '약 {n} {unit}',
    noStops: '주유 필요 없음',
    stops,
    by: '{n} {unit} 지점까지',
    stop: '주유 {index} · {by}',
    marker: '{by} 주유',
  },
  fields: {
    tank: '{min}에서 {max} {unit} 사이의 연료 탱크 용량을 입력하세요.',
    consumption: '{min}에서 {max} {unit} 사이의 연비를 입력하세요.',
    overTank: '예비량은 탱크 용량보다 작아야 해요.',
    reserveAmount: '탱크 용량보다 작은 예비량을 {unit} 단위로 입력하세요.',
    reservePercent: '{min}에서 {max} % 사이의 예비량을 입력하세요.',
    route: '{min}에서 {max} {unit} 사이의 거리를 입력하거나 비워 두세요.',
  },
  files: {
    'too-big': '이 파일은 100 MB가 넘어서 계산기가 읽을 수 없어요.',
    'not-gpx': 'GPX 파일이 아닌 것 같아요. .gpx 파일을 선택하세요.',
    unreadable: '이 파일을 읽을 수 없었어요. 손상되었을 수 있어요.',
    empty: '이 파일에는 지점이 없어요.',
    'no-route': '이 파일에는 경로가 없고 개별 장소만 있어요.',
  },
  live: {
    invalid: '표시된 입력란을 확인하면 주행 가능 거리가 보여요.',
    full: '가득 채웠을 때 주행 가능 거리 {range}.',
    usable: '예비량 전까지 주행 가능 거리 {range}.',
    stops: '{stops}.',
  },
};

export default ui;
