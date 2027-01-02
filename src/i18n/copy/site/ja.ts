import type { SiteCopy } from './en';

const copy: SiteCopy = {
  pages: {
    about: { nav: 'Traceataについて', footer: 'Traceataについて', menu: 'Traceataについて' },
    privacy: { nav: 'プライバシー', footer: 'プライバシーポリシー', menu: 'プライバシーポリシー' },
    blog: { nav: 'ブログ', footer: 'ブログ', menu: 'ブログ：旅、使い方、お知らせ' },
    'trip-video': { nav: '旅の動画', footer: '旅の動画', menu: '写真入りの旅の動画' },
    'private-trip-journal': {
      nav: '非公開の旅日記',
      footer: '非公開の旅日記',
      menu: '自分だけの旅日記',
    },
    tools: { nav: '無料ツール', footer: '無料ツール', menu: '無料ツール一覧' },
    'gpx-viewer': { nav: 'GPXビューア', footer: 'GPXビューア', menu: 'GPXビューア・エディタ' },
    'gpx-trimmer': { nav: 'GPXトリミング', footer: 'GPXトリミング' },
    'merge-gpx-files': { nav: 'GPXを結合', footer: 'GPXを結合' },
    'split-gpx-file': { nav: 'GPXを分割', footer: 'GPXを分割' },
    'gpx-cleaner': { nav: 'GPXクリーナー', footer: 'GPXクリーナー' },
    'gpx-converter': { nav: 'GPXコンバーター', footer: 'GPXコンバーター' },
    'photo-location-remover': {
      nav: '写真の位置情報',
      footer: '写真の位置情報',
      menu: '写真から位置情報を削除',
    },
    'geotag-photos': { nav: '写真にジオタグ', footer: '写真にジオタグ' },
    'gpx-to-video': { nav: 'GPXを動画に', footer: 'GPXを動画に' },
    'travel-year-poster': { nav: '旅のポスター', footer: '旅のポスター', menu: '1年の旅をポスターに' },
    'location-history-viewer': {
      nav: 'ロケーション履歴',
      footer: 'ロケーション履歴',
      menu: 'ロケーション履歴ビューア',
    },
    'hiking-time-calculator': { nav: '登山の所要時間', footer: '登山の所要時間' },
    'motorcycle-fuel-range-calculator': { nav: '航続距離', footer: '航続距離' },
    'pace-speed-converter': { nav: 'ペース換算', footer: 'ペース換算' },
    'daylight-calculator': { nav: '日照時間', footer: '日照時間' },
    'rever-alternative': { nav: 'REVERの代わりに', footer: 'REVERの代わりに', menu: 'REVERから乗り換え' },
    'relive-alternative': { nav: 'Reliveの代わりに', footer: 'Reliveの代わりに', menu: 'Reliveから乗り換え' },
    'strava-alternative': { nav: 'Stravaの代わりに', footer: 'Stravaの代わりに', menu: 'Stravaから乗り換え' },
    'scenic-alternative': { nav: 'Scenicの代わりに', footer: 'Scenicの代わりに', menu: 'Scenicから乗り換え' },
    'alltrails-alternative': {
      nav: 'AllTrailsの代わりに',
      footer: 'AllTrailsの代わりに',
      menu: 'AllTrailsから乗り換え',
    },
    'polarsteps-alternative': {
      nav: 'Polarstepsの代わりに',
      footer: 'Polarstepsの代わりに',
      menu: 'Polarstepsから乗り換え',
    },
    'google-maps-timeline-alternative': {
      nav: 'タイムラインの代わりに',
      footer: 'タイムラインの代わりに',
      menu: 'Google Maps Timelineから乗り換え',
    },
    'motorcycle-ride-tracker': { nav: 'バイクツーリング', footer: 'バイクツーリング', menu: 'バイクツーリング' },
    'hiking-journal': { nav: 'ハイキング・登山', footer: 'ハイキング・登山', menu: 'ハイキング・登山' },
    'road-trip-tracker': { nav: 'ドライブ旅行', footer: 'ドライブ旅行', menu: 'ドライブ旅行' },
    'paddling-boating-tracker': { nav: '水の上で', footer: '水の上で', menu: '水の上で' },
    'flight-passenger-trip-tracker': {
      nav: '飛行機や乗り物の旅',
      footer: '飛行機や乗り物の旅',
      menu: '飛行機や乗り物の旅',
    },
  },
  menuHeadings: ['できること', '無料ツール', 'あなたの旅に', 'アプリの乗り換え', 'あなたのデータ'],
  toolGroups: {
    gpx: {
      heading: 'GPXファイル',
      intro: 'GPSトラックの表示、トリミング、結合、分割、クリーンアップ、変換。',
    },
    photos: {
      heading: '写真',
      intro: '写真の撮影場所を確かめて隠したり、トラックから場所を追加したりできます。',
    },
    history: {
      heading: 'あなたの旅の歴史',
      intro: '何年分ものトラックやロケーション履歴を、地図と数字に変えます。',
    },
    plan: {
      heading: '旅を計画する',
      intro: 'ハイカーやライダー、日没と競争するすべての人のための、すばやい計算。',
    },
  },
  tools: {
    'gpx-viewer': {
      name: 'GPXビューア・エディタ',
      summary: 'GPXファイルを地図で表示し、トリミングしてきれいなコピーをダウンロード。',
    },
    'gpx-trimmer': {
      name: 'GPXトリミング',
      summary: 'トラックの始まりと終わりを切り取り、自宅の場所を隠します。',
    },
    'merge-gpx-files': {
      name: 'GPXファイルを結合',
      summary: '日ごとのトラックや、分けて記録したライドを1つのGPXにまとめます。',
    },
    'split-gpx-file': {
      name: 'GPXファイルを分割',
      summary: '長いトラックを日ごと、区間ごと、または均等に分けます。',
    },
    'gpx-cleaner': {
      name: 'GPXクリーナー',
      summary: 'GPSの飛びや停止中にたまった点を取り除き、点の数を減らします。',
    },
    'gpx-converter': {
      name: 'GPSファイルコンバーター',
      summary: 'GPX、KML、KMZ、GeoJSON、TCX、CSVを相互に変換。',
    },
    'gpx-to-video': {
      name: 'GPXを動画に',
      summary: 'トラックを動画に。地図の上にルートが描かれていきます。',
    },
    'photo-location-remover': {
      name: '写真の位置情報リムーバー',
      summary: '写真の撮影場所を確かめて、位置情報を削除します。',
    },
    'geotag-photos': {
      name: '写真にジオタグ',
      summary: 'GPXトラックから、カメラの写真に撮影場所を追加します。',
    },
    'travel-year-poster': {
      name: '1年の旅ポスター',
      summary: '1年分のルートと合計を、1枚のポスターに。',
    },
    'location-history-viewer': {
      name: 'ロケーション履歴ビューア',
      summary: 'Google Maps Timelineの書き出しを開いて、旅、場所、国を表示。',
    },
    'hiking-time-calculator': {
      name: '登山の所要時間計算',
      summary: '距離と登りの高さ、またはGPXから、ハイキングにかかる時間を計算。',
    },
    'motorcycle-fuel-range-calculator': {
      name: '航続距離計算',
      summary: 'バイクの航続距離と、ルート上で給油すべき場所。',
    },
    'pace-speed-converter': {
      name: 'ペース・速度換算',
      summary: 'min/km、min/mi、km/h、mph、ノットを換算し、所要時間も計算。',
    },
    'daylight-calculator': {
      name: '日照時間計算',
      summary: '日の出、日の入り、薄明の時刻と、暗くなる前に戻る時間。',
    },
  },
  nav: {
    mainNav: 'メイン',
    getApp: 'アプリを入手',
    menu: 'メニュー',
    closeMenu: 'メニューを閉じる',
    help: 'ヘルプ',
    emailSupport: 'メールでサポート',
    downloadCta: 'App Storeからダウンロード',
    language: '言語',
    changeLanguage: '言語：{language}。言語を変更',
  },
  footer: {
    siteNav: 'サイト',
    home: 'ホーム',
    support: 'サポート',
    tagline: 'iPhoneアプリ。アカウントもクラウドもありません。',
  },
};

export default copy;
