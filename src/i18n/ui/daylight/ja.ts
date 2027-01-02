import type { DaylightUi } from './en';

const ui: DaylightUi = {
  none: 'この日はありません',
  waiting: '場所を選ぶと、日照時間が表示されます。',
  fixFields: '強調表示された項目を直すと、日照時間が表示されます。',
  fields: {
    lat: {
      empty: '緯度を入力するか、地図を使ってください。',
      invalid: '-90〜90の緯度を入力してください（例：48.8584、48.8584 N）。',
    },
    lon: {
      empty: '経度を入力するか、地図を使ってください。',
      invalid: '-180〜180の経度を入力してください（例：2.2945、2.2945 E）。',
    },
    date: { empty: '日付を選んでください。', invalid: '1900年〜2100年の日付を選んでください。' },
  },
  geo: {
    denied: '位置情報へのアクセスが許可されませんでした。座標を入力するか、地図で場所を選んでください。',
    unavailable: '現在地が見つかりませんでした。座標を入力するか、地図で場所を選んでください。',
  },
  files: {
    'too-big': 'このファイルは100 MBを超えています。もっと小さいGPXを選んでください。',
    'not-gpx': 'GPXファイルではないようです。.gpxファイルを選んでください。',
    unreadable: 'このファイルを読み込めませんでした。別のGPXを試してください。',
    empty: 'このGPXには地点がありません。',
    'no-points': 'このGPXには起点にできる地点がありません。',
  },
  zoneHint: 'このタイムゾーンは場所から遠いようです。正しいタイムゾーンですか？',
  polar: {
    day: 'この日は太陽が沈みません（白夜）。',
    night: 'この日は太陽が昇りません（極夜）。',
  },
  times: {
    nextDay: '{time}（翌日）',
    previousDay: '{time}（前日）',
    span: '{start}–{end}',
    twilight: '明るくなる {first} · 暗くなる {last}',
    pair: '朝 {morning} · 夕方 {evening}',
  },
  back: {
    waiting: '出発時刻と外出する時間を入力してください。',
    badStart: '出発時刻を入力してください（例：08:30）。',
    badDuration: '外出する時間を時間と分で入力してください（例：5:30、48時間まで）。',
    noDark: 'この日は、暗くなる時刻があるほど暗くなりません。',
    noLight: 'この日は日中の明るさがないため、暗くなる時刻もありません。',
    noPlace: '先に場所を選んでください。',
    atLastLight: '{back}に戻ります。ちょうど暗くなる時刻（{last}）です。',
    before: '{back}に戻ります。暗くなる時刻（{last}）の{margin}前です。',
    after: '{back}に戻ります。暗くなる時刻の{margin}後です。明るいうちに戻るには{latest}までに出発してください。',
  },
  year: {
    noSunrise: '日の出なし',
    noSunset: '日の入りなし',
    caption: '{year}年の各月1日と15日の日の出、日の入り、昼の長さ（{zone}）',
  },
  zones: {
    other: 'その他',
    device: 'このデバイス（{zone}）',
    file: 'ファイルから（{offset}）',
  },
  live: {
    sunrise: '日の出 {time}。',
    sunset: '日の入り {time}。',
    civil: '市民薄明 {times}。',
  },
  chosenPlace: '選んだ場所',
  fromFile: {
    line: '{from}：{details}。',
    separator: '、',
    start: '最初の地点から開始',
    date: '日付 {date}',
    offset: '{offset}（ファイルから）',
  },
};

export default ui;
