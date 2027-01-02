import type { HikingUi } from './en';

const ui: HikingUi = {
  fields: {
    start: '出発時刻を入力してください（例：08:00）。',
    distance: '{min}〜{max} {unit}の距離を入力してください。',
    climb: '{min}〜{max} {unit}の累積の上りを入力してください。',
    descent: '{min}〜{max} {unit}の累積の下りを入力してください。',
  },
  files: {
    'too-big': 'このファイルは100 MBを超えているため、計算ツールでは読み込めません。',
    'not-gpx': 'GPXファイルではないようです。.gpxファイルを選んでください。',
    unreadable: 'このファイルを読み込めませんでした。破損している可能性があります。',
    empty: 'このファイルには地点がありません。',
    'no-route': 'このファイルには歩くルートがなく、単独の場所しかありません。',
  },
  noElevation: 'このファイルには標高がないため、上りを手動で入力してください。',
  live: {
    invalid: '強調表示された項目を確認すると、時間が表示されます。',
    result: 'ナイスミス：移動{moving}、休憩込みで{total}、{back}に戻ります。',
  },
};

export default ui;
