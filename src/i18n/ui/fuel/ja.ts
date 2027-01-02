import type { PluralForms } from '../../../lib/calc/words';
import type { FuelUi } from './en';

const stops: PluralForms = { other: '給油{n}回' };

const ui: FuelUi = {
  tankUnits: { l: 'L', usgal: 'US gal', ukgal: 'UK gal' },
  consumptionUnits: { l100: 'L/100 km', kml: 'km/L', mpgus: 'mpg (US)', mpguk: 'mpg (UK)' },
  results: {
    range: '約{n} {unit}',
    noStops: '給油は不要です',
    stops,
    by: '{n} {unit}地点まで',
    stop: '給油{index} · {by}',
    marker: '{by}に給油',
  },
  fields: {
    tank: '{min}〜{max} {unit}のタンク容量を入力してください。',
    consumption: '{min}〜{max} {unit}の燃費を入力してください。',
    overTank: '予備はタンク容量より小さくしてください。',
    reserveAmount: 'タンク容量より小さい予備の量を{unit}で入力してください。',
    reservePercent: '{min}〜{max} %の予備を入力してください。',
    route: '{min}〜{max} {unit}の距離を入力するか、空欄のままにしてください。',
  },
  files: {
    'too-big': 'このファイルは100 MBを超えているため、計算ツールでは読み込めません。',
    'not-gpx': 'GPXファイルではないようです。.gpxファイルを選んでください。',
    unreadable: 'このファイルを読み込めませんでした。破損している可能性があります。',
    empty: 'このファイルには地点がありません。',
    'no-route': 'このファイルにはルートがなく、単独の場所しかありません。',
  },
  live: {
    invalid: '強調表示された項目を確認すると、航続距離が表示されます。',
    full: '満タンでの航続距離は{range}です。',
    usable: '予備に入るまでの航続距離は{range}です。',
    stops: '{stops}。',
  },
};

export default ui;
