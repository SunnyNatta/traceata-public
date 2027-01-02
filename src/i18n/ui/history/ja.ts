import type { HistoryUi, Plural } from './en';

const forms = (set: Plural): Plural => set;

const ui: HistoryUi = {
  failed: {
    'not-json': 'このファイルはロケーション履歴の書き出しではありません（JSONではありません）。',
    'unknown-shape':
      'このJSONファイルは、このビューアが対応するロケーション履歴の書き出しではありません。読み込めるのは、Google MapsアプリのTimelineの書き出しと、Google TakeoutのRecords.jsonです。',
    'too-big': 'このファイルは512 MBを超えているため、ブラウザのビューアでは開けません。',
    'out-of-memory':
      'このファイルの読み込み中にブラウザのメモリが不足しました。メモリの多いコンピュータか、小さめの書き出しで試してください。',
  },
  reading: '{name}を読み込み中… {percent}',
  parsing: forms({ other: '{n}件の記録を解析中…' }),
  skipped: forms({ other: '使えない記録{n}件をスキップしました。' }),
  announce: forms({
    other: '{label}を表示中：{distance}、{n}か国。',
  }),
  everything: 'すべて',
  range: '{from} – {to}',
  summary: '{name}：{range}',
  allYears: 'すべて',
  distance: '{value}\u00a0{unit}',
  dayDistance: '{value} {unit}',
  wayValue: '{distance} · {percent}',
  nights: forms({ other: '{n}泊' }),
  factSeparator: ' · ',
  listSeparator: '、',
  show: '表示',
  showLabel: '{dates}を地図に表示',
  save: 'GPXで保存',
  saveLabel: '{dates}をGPXで保存',
  making: 'GPXファイルを作成中…',
  saved: '{name}を保存しました。',
  gpxFailed: 'GPXファイルを作成できませんでした。',
  moves: {
    driving: 'ドライブ',
    walking: '徒歩',
    cycling: 'サイクリング',
    bus: 'バス',
    rail: '電車・地下鉄・路面電車',
    flying: '飛行機',
    boat: '船',
    running: 'ランニング',
    motorcycle: 'バイク',
    other: 'その他',
  },
  visits: {
    home: '自宅',
    work: '職場',
    searched: '検索した住所',
    saved: '保存した場所',
    place: '場所',
  },
  day: {
    times: '{from}–{to}',
    visit: '{times} · 滞在 · {label}',
    move: '{times} · {label}',
    moveWithDistance: '{times} · {label} · {distance}',
  },
  creator: 'Traceata ロケーション履歴ビューア',
  fileName: 'ロケーション履歴',
  map: {
    windowsHelp: 'Ctrl＋スクロールで地図をズームします',
    macHelp: '\u2318＋スクロールで地図をズームします',
    mobileHelp: '2本指で地図を動かします',
  },
};

export default ui;
