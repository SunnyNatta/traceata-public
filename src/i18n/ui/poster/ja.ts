import type { Plural, PosterUi } from './en';

const forms = (set: Plural): Plural => set;

const ui: PosterUi = {
  files: {
    failed: {
      'too-big': '100 MBを超えているため、ポスターでは読み込めません。',
      'not-gpx': 'GPXファイルではないようです。',
      unreadable: '破損しているか、途中で切れています。',
      empty: 'トラック、ルート、経由地点がありません。',
      'no-track': '経由地点だけで、描けるトラックやルートがありません。',
    },
    failedLine: '{name}：{reason}',
    tooMany: forms({
      other: '1枚のポスターに入れられるファイルは{max}件までです。{n}件のファイルは追加されませんでした。',
    }),
    tooLarge: forms({
      other:
        'ファイルの合計が500 MBを超えているため、ポスターでは読み込めません。{n}件のファイルは追加されませんでした。',
    }),
    reading: forms({ other: 'ファイルを読み込み中…（{done}/{total}件）' }),
    failedSummary: forms({
      other: '{n}件のファイルを読み込めなかったため、除外しました。',
    }),
    nothingReadable: 'どのファイルも読み込めなかったため、ポスターに載せるものがありません。',
    untimed: forms({
      other: '時刻のないファイル{n}件は「すべての年」にだけ表示されます。',
    }),
    added: forms({ other: 'ファイル{n}件を追加' }),
    duplicates: forms({
      other: '{n}件のファイルはすでに追加されています。',
    }),
  },
  allYears: 'すべての年',
  sizes: {
    square: '2160 × 2160 px。',
    story: '1080 × 1920 px。',
    print: '2339 × 3307 px：A3縦、200 dpi。',
  },
  making: 'ポスターを作成中…',
  saved: '{name}を保存しました。',
  shareFailed: 'ポスターを共有できませんでした。代わりにダウンロードしてください。',
  drawFailed: 'このブラウザではポスターを描けませんでした。',
  fileName: 'ポスター',
  title: { year: '{year}年の旅の記録', all: 'わたしの旅' },
  totals: {
    distance: '距離',
    climb: '上り',
    moving: '移動時間',
    days: '移動した日数',
    trips: '旅',
    countries: '国',
    regions: '地域',
  },
  hours: 'h',
  minutes: 'min',
  more: forms({ other: 'ほか{n}件' }),
  description: {
    head: 'ポスター：{title}。',
    withTotals: '{head}{totals}。',
    untitled: '無題',
    separator: '、',
    names: '{total}：{names}',
    distance: '{value} {unit}',
    climb: '上り{value} {unit}',
    moving: '移動時間{value} {unit}',
    days: forms({ other: '移動した日数{value}日' }),
    trips: forms({ other: '旅{value}件' }),
    countries: forms({ other: '{value}か国' }),
    regions: forms({ other: '{value}地域' }),
  },
};

export default ui;
