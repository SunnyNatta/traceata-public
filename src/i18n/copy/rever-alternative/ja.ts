// Words of the "REVER alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { ReverAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'アカウントもサブスクリプションも不要なREVERの代わりはありますか？',
    a: 'Traceataはアカウントなしでバイクのライドを記録し、サブスクリプションもありません。旅は5件まで無料で保存でき、一度の購入で旅の制限がなくなります。ライドはiPhoneに残ります。',
  },
  {
    q: 'REVERのライドをTraceataに移せますか？',
    a: 'はい、GPXファイルとして移せます。REVERのFAQによると、Proメンバーは一括書き出しも含め、REVERのウェブサイトからライドをGPXで書き出せます。そのファイルを「旅」タブからTraceataに読み込むか、「ファイル」やAirDropから開きましょう。',
  },
  {
    q: 'TraceataはREVERのようにワインディングロードのルートを計画できますか？',
    a: 'いいえ。Traceataでは地図上に立ち寄り地点のあるルートを作り、ターンごとの案内でたどったり、Apple Mapsで開いたりできますが、曲がりくねった道を選ぶルーティングエンジンや、厳選された道のおすすめはありません。REVERはどちらにも対応しています。',
  },
  {
    q: 'ライドを動画にできますか？',
    a: 'はい。どのライドも、ルートがひとりでに描かれ、撮影した場所に写真が現れる短い動画にできます。動画はiPhone上で作成されます。無料の動画は縦長、15秒、1080pです。ロック解除すると、ほかの形式、最長60秒、4Kが使えます。',
  },
  {
    q: '数日にわたるロングツーリングも記録できますか？',
    a: 'はい。「数日間の旅」は、数日から数週間のツーリングを1件の旅として記録し、動いていない間のバッテリー消費は1日あたり約5%です。1日のライドを細部まで残すなら、「ツーリングバイク」か「アドベンチャーバイク」を使いましょう。',
  },
  {
    q: 'ナビアプリの裏でも記録を続けますか？',
    a: 'はい。「記録」をタップしたらiPhoneはしまっておけます。ほかのナビアプリを画面に出していても、Traceataはバックグラウンドで記録を続け、ライドをロック画面とDynamic Islandに表示します。',
  },
  {
    q: 'TraceataはAndroidで使えますか？',
    a: 'いいえ。TraceataはiPhone専用です。',
  },
];

const copy: ReverAlternativeCopy = {
  title: 'アカウントもサブスクも不要なREVERの代わり | Traceata',
  description:
    'REVERの代わりを探しているなら。Traceataはライドを記録してiPhoneに保存し、ライド動画やGPX書き出しも使えます。アカウントもサブスクリプションも不要です。',
  og: {
    title: 'プライベートなREVERの代わり：ライドはiPhoneに残ります',
    description:
      'アカウントもサブスクリプションもなしでライドを記録。写真入りの動画にして、GPXはいつでも書き出せます。',
  },
  kicker: 'REVERの代わりに',
  h1: 'ライドを残すための、プライベートなREVERの代わり。',
  dek: 'Traceataはバイクのライドを記録し、1回ごとに日記のページとして残します。ルート、撮影した場所に並ぶ写真、そして数字。サインインするアカウントも、サブスクリプションもありません。ライドはiPhoneに残ります。',
  checked: '2026年12月',
  strengths: [
    'ライダー同士のコミュニティ。冒険を共有したり、チャレンジで競ったりできます。',
    'ライダー向けのルート計画：ワインディングロードのルーティングとオフロードのプランナー。',
    '厳選された道のおすすめ（Butler Maps、REVER Pro）。',
    'オフライン地図、気象レーダーと警報、ライドの開始と終了を連絡先にテキストで知らせるLiveRIDE（REVER Pro）。',
    'Androidアプリ。',
  ],
  rows: [
    {
      label: 'アカウント',
      other: 'REVERのアカウントが必要。ライドはサインインしたデバイス間で同期',
      traceata: '一切なし',
    },
    {
      label: 'ユーザに関連付けられたデータ（App Storeのプライバシー情報）',
      other: 'メールアドレス、正確な位置情報、連絡先、写真とビデオ、ID、使用状況データ',
      traceata: 'なし：Traceataにはサーバがなく、何も収集しません',
    },
    {
      label: '写真入りのライド動画',
      other: 'なし。ライドのリンクか画像を共有',
      traceata: 'iPhone上で作成',
    },
    {
      label: 'GPX書き出し',
      other: 'REVER Pro、REVERのウェブサイトから',
      traceata: 'GPX、KML、FITをアプリから無料で',
    },
    {
      label: '価格',
      other: '無料、REVER Proのサブスクリプションあり',
      traceata: '旅5件まで無料、または一度の購入',
    },
  ],
  moveSteps: [
    '<b>REVERから書き出す。</b>REVERのウェブサイトで、ライドをGPXで書き出します。REVERのFAQによると、これにはREVER Proが必要で、多くのライドをまとめて書き出す一括書き出しもあります。',
    '<b>Traceataに読み込む。</b>「旅」タブで「読み込む」をタップしてファイルを選ぶか、「ファイル」、「メール」、AirDropから開きます。各ライドがルート、距離、時間つきの旅になります。<a href="/blog/import-gpx-fit-apple-health/">読み込みについて詳しく</a>。',
    '<b>写真が収まるべき場所へ。</b>GPXに時刻があれば、ライド中に撮ったライブラリの写真が地図上でライドに加わります。',
  ],
  faqs,
  sources: [
    {
      label: 'REVERのFAQ（rever.co/faqs）',
      url: 'https://www.rever.co/faqs',
    },
    {
      label: 'App StoreのREVER（Appのプライバシーを含む）',
      url: 'https://apps.apple.com/us/app/rever-discover-map-navigate/id975571447',
    },
  ],
  features: {
    riders: {
      alt: '夜間の記録中の画面：3D地図にターンバナー、到着時刻、「一時停止」と「メモを追加」のボタン',
      heading: '走りながら使うために',
      paragraphs: [
        '「ツーリングバイク」か「アドベンチャーバイク（ADV）」を選び、「記録」をタップしたらiPhoneはしまっておきましょう。Traceataはナビアプリの裏で記録を続け、ライドをロック画面とDynamic Islandに表示します。目を落とせば、大きなスピードメーター、コンパス、ライブ地図。1日のお出かけを計画するなら、立ち寄り地点のあるルートを作ってターンごとの案内でたどるか、Apple Mapsで開きましょう。',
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
