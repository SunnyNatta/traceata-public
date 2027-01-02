import type { PluralForms } from '../../../lib/calc/words';
import type { VideoUi } from './en';

const forms = (set: PluralForms): PluralForms => set;

const ui: VideoUi = {
  panel: {
    title: 'タイトル',
    shape: '形',
    length: '長さ',
    quality: '画質',
    map: '地図',
    show: '表示',
    makeVideo: '動画を作成',
    makingVideo: '動画を作成中…',
    downloadMp4: 'MP4をダウンロード',
    share: '共有',
    changeSettings: '設定を変えてもう1本作成',
    tooShort: 'このトラックは短すぎて描けません。',
  },
  shapes: { tall: '縦 9:16', square: '正方形', wide: '横 16:9' },
  lengthLabel: '{n} s',
  maps: { night: 'Night', paper: 'Paper' },
  switches: {
    title: { label: 'タイトル', hint: '上部にタイトルと日付' },
    stats: { hint: 'ルートの描画に合わせてカウントアップ' },
    elevation: { label: '標高プロファイル', hint: '下部に沿って描かれます' },
    photos: { label: '写真' },
  },
  notes: {
    noTimes: 'このトラックには時刻がないため、時間は表示されません',
    noElevation: 'このトラックには標高がありません',
    addPhotos: '「写真」タブで写真を追加',
    photosNeedTimes: '写真を置くにはトラックに時刻が必要です',
  },
  stats: {
    all: '距離、時間、上り',
    time: '距離と時間',
    climb: '距離と上り',
    distance: '距離',
  },
  photosHint: forms({ other: '「写真」タブで置いた写真{n}枚' }),
  make: {
    underAMinute: '作成は1分以内',
    minutes: forms({ other: '作成に約{n}分' }),
  },
  summary: '{width} × {height}、{seconds} s。{make}、約{size}。',
  preview: {
    heading: 'プレビュー',
    play: 'プレビューを再生',
    pause: 'プレビューを一時停止',
    position: 'プレビューの再生位置',
    updating: '地図を更新中…',
    credit: '© OpenMapTiles © OpenStreetMap contributors',
    note: 'プレビューは実際の描画を小さいサイズで表示したものです。地図 © OpenMapTiles © OpenStreetMap contributors（動画にも記載されます）。',
    size: '{width} × {height} · {fps} fps',
    canvasLabel: '動画のプレビュー',
  },
  making: {
    heading: '動画を作成しています',
    mapLoaded: '地図を読み込みました',
    drawing: 'フレームを描画中',
    saving: 'MP4を保存中',
    keepOpen:
      'このタブは開いたままにしてください。タブが前面にあるときが最も速く、背面にあるとブラウザが処理を遅くします。',
    cancel: 'キャンセル',
    noUpload: '何もアップロードされません。動画はこの端末で作成されます。',
    workingOut: '残り時間を計算中…',
    line: '{width} × {height}、{seconds} s、{map}の地図',
    secondsLeft: '残り約{n} s',
    minutesLeft: '残り約{n} min',
  },
  ready: {
    heading: '動画ができました',
    appTitle: '写真は自動で選ばれます。',
    appBody:
      'Traceataアプリなら、衛星写真の地図、メモ、撮影日時と場所から見つけた最大20枚の写真を使って、iPhoneでこの動画を作れます。',
    appLink: { label: '旅の動画を見る', href: '/trip-video/' },
    madeIn: 'この端末で{duration}で作成しました。',
    file: 'MP4 · {width} × {height} · {seconds} s · {size}',
    videoLabel: '完成した動画',
    fileSuffix: '動画',
    stepLabel: '動画を作成',
  },
  frame: {
    distance: '距離',
    time: '時間',
    climb: '上り',
    madeWith: 'Traceataで作成 · traceata.com',
    total: '{value} {unit}',
    climbTotal: '上り {value} {unit}',
    separator: ' · ',
    hours: 'h',
    minutes: 'min',
  },
  noEncoder: {
    title: 'このブラウザでは動画を作成できません',
    body: 'プレビューは表示できますが、MP4は保存できません。最新のChrome、Edge、Safari、Firefoxなら作成できます。',
  },
  no1080: { title: 'このブラウザでは1080pの動画を作成できません。', body: '720pを選んでください。' },
  backToSettings: '設定に戻る',
  tryAgain: 'もう一度試す',
  tryAt720: '720pでもう一度試す',
  failures: {
    mapTitle: '地図を読み込めませんでした',
    mapBody: '動画には地図の背景が必要です。接続を確認して、もう一度お試しください。',
    finishTitle: '動画を完成できませんでした',
    memory1080: '1080pでブラウザのメモリが不足しました。720pか、短めの動画で試してください。',
    memory: 'ブラウザのメモリが不足しました。短めの動画で試してください。',
    other: '動画の作成中に問題が発生しました。もう一度お試しください。',
  },
};

export default ui;
