// Words of the "Scenic alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { ScenicAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'アカウントなしで使えるScenicの代わりはありますか？',
    a: 'Traceataはアカウントなしでバイクのライドを記録します。サーバがないので、ライド、写真、ルートはiPhoneに残ります。',
  },
  {
    q: 'サブスクリプションなしでGPXを読み込み・書き出しできますか？',
    a: 'はい。Traceataでは、GPX、KML、FITファイルの読み込みも、ライドのGPX、KML、FITでの書き出しも無料です。Scenicでは、GPXの読み込みと書き出しはScenic Premiumの機能とされています。',
  },
  {
    q: 'ScenicのライドとルートをTraceataに移せますか？',
    a: 'はい、GPXファイルとして移せます。Scenicから書き出し（Scenic Premiumが必要）、ライドを「旅」タブからTraceataに読み込みます。計画したルートは、すぐにたどれるプランとして取り込めます。',
  },
  {
    q: 'TraceataはScenicのように曲がりくねった道を見つけられますか？',
    a: 'いいえ。Traceataは、設定した立ち寄り地点の間のルートをApple Mapsで作成し、記録しながらターンごとの案内でたどれます。曲がりくねった道や景色のいい道を選ぶルーティングも、公開ルートのデータベースもありません。Scenicはどちらにも対応しています。',
  },
  {
    q: 'ライドを動画にできますか？',
    a: 'はい。どのライドも、ルートがひとりでに描かれ、撮影した場所に写真が現れる短い動画にできます。動画はiPhone上で作成されます。無料の動画は縦長、15秒、1080pです。ロック解除すると、ほかの形式、最長60秒、4Kが使えます。',
  },
  {
    q: 'ナビアプリの裏でも記録を続けますか？',
    a: 'はい。「記録」をタップしたらiPhoneはしまっておけます。ほかのアプリを画面に出していても、Traceataはバックグラウンドで記録を続け、ライドをロック画面とDynamic Islandに表示します。',
  },
  {
    q: 'Traceataは有料ですか？',
    a: 'ライド5件と計画したルート5件まで、ずっと無料で保存できます。一度の購入で、ライド、ルート、動画の制限がすべてなくなります。サブスクリプションはありません。',
  },
];

const copy: ScenicAlternativeCopy = {
  title: 'Scenicの代わり：アカウント不要のライド記録 | Traceata',
  description:
    'Scenicの代わりを探しているなら。Traceataはバイクのライドを記録してiPhoneに保存。GPXの読み込みと書き出しは無料、ライド動画も。アカウントは不要です。',
  og: {
    title: 'プライベートなScenicの代わり：ライドはiPhoneに残ります',
    description: 'アカウントなしでライドを記録。GPXの読み込みと書き出しは無料、写真入りのライド動画もiPhone上で作成。',
  },
  kicker: 'Scenicの代わりに',
  h1: 'ライドを記録するための、プライベートなScenicの代わり。',
  dek: 'Traceataはバイクのライドを記録し、1回ごとに読み返せるページとして残します。ルート、撮影した場所に並ぶ写真、そして数字。アカウントはなく、GPXの読み込みと書き出しは無料で、すべてiPhoneに残ります。',
  checked: '2026年12月',
  strengths: [
    '曲がりくねった道や景色のいい道のルート生成、ランダムな周回ルート（Scenic Premium）。',
    'ほかのライダーが共有した公開ルートのデータベース。',
    'オフライン地図、速度取り締まりカメラの警告、通行止めと事故の情報（Scenic Premium）。',
    'Apple CarPlayとAndroidアプリ。',
  ],
  rows: [
    {
      label: 'アカウント',
      other: 'アプリで作成するScenicのアカウント。データはScenicのデータベースに保管',
      traceata: '一切なし',
    },
    {
      label: 'ユーザに関連付けられたデータ（App Storeのプライバシー情報）',
      other: '正確な位置情報、メールアドレス、ユーザのコンテンツ、ユーザID、使用状況データ',
      traceata: 'なし：Traceataにはサーバがなく、何も収集しません',
    },
    {
      label: 'ユーザの追跡に使用されるデータ（App Storeのプライバシー情報）',
      other: 'ID',
      traceata: 'なし',
    },
    {
      label: 'GPXの読み込みと書き出し',
      other: 'Scenic Premium',
      traceata: '無料：GPX、KML、FIT',
    },
    {
      label: '計画したルートをたどる',
      other: '線をたどるだけなら無料。ターンごとの案内はScenic Premium',
      traceata: 'ターンごとの案内。計画したルート5件まで無料',
    },
    {
      label: '写真',
      other: 'ライド中に写真を追加',
      traceata: 'ライブラリの写真がひとりでにルート上に並び、ライド動画にもできます',
    },
    {
      label: '価格',
      other: '無料、Scenic Premiumのサブスクリプションあり',
      traceata: 'ライド5件まで無料、または一度の購入',
    },
  ],
  moveSteps: [
    '<b>Scenicから書き出す。</b>記録したライドと計画したルートをGPXで書き出します。ScenicのPremiumページでは、書き出しはScenic Premiumの機能とされています。',
    '<b>ライドを読み込む。</b>Traceataの「旅」タブで「読み込む」をタップしてファイルを選ぶか、「ファイル」、「メール」、AirDropから開きます。各ライドが旅になり、ライド中に撮った写真が地図上で加わります。<a href="/blog/import-gpx-fit-apple-health/">読み込みについて詳しく</a>。',
    '<b>ルートも持ってくる。</b>「プラン」タブで「ルートを読み込む」を選びます。次のライドで、ターンごとの案内ですぐにたどれます。',
  ],
  faqs,
  sources: [
    {
      label: 'Scenic Premium：無料機能とプレミアム機能',
      url: 'https://scenic.app/premium/',
    },
    {
      label: 'App StoreのScenic Motorcycle Navigation（Appのプライバシーを含む）',
      url: 'https://apps.apple.com/app/id1089668246',
    },
    {
      label: 'Scenicのプライバシーポリシー',
      url: 'https://scenic.app/privacy-policy',
    },
    {
      label: 'Scenicウェブアプリのサインイン（「Create one in the Scenic mobile app」）',
      url: 'https://scenicapp.space',
    },
  ],
  features: {
    riders: {
      alt: '夜間の記録中の画面：3D地図にターンバナー、到着時刻、「一時停止」と「メモを追加」のボタン',
      heading: '走りながら使うために',
      paragraphs: [
        '「ツーリングバイク」か「アドベンチャーバイク（ADV）」を選び、「記録」をタップしたらiPhoneはしまっておきましょう。Traceataはナビアプリの裏で記録を続け、ライドをロック画面とDynamic Islandに表示します。1日のお出かけは立ち寄り地点を設定して計画しましょう。TraceataがApple Mapsで道路のルートを作成し、一度作成したルートはオフラインでもたどれます。',
      ],
      more: '1週間のツーリングなら、<a href="/blog/multi-day-adventure/">旅全体を「数日間の旅」として記録 →</a>',
    },
    rideVideo: {
      alt: '旅の動画用に選ばれた写真。「おすすめの写真です。タップで削除、長押しで表示します。」というヒント付き',
      heading: 'ライドを、写真入りの動画に',
      paragraphs: [
        '家に帰ったら、ライドを短いムービーにしましょう。ルートが地図の上にひとりでに描かれ、道中で撮った写真が止まった場所に現れます。Traceataが写真を選び、動画をiPhone上でレンダリングするので、アップロードはありません。<a href="/trip-video/">旅の動画のしくみ →</a>',
      ],
    },
  },
};

export default copy;
