// Words of the "Strava alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { StravaAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'アカウントなしで使えるStravaの代わりはありますか？',
    a: 'Traceataは、ハイキング、ライド、ランニング、旅をアカウントなしで記録します。サーバもフィードもないので、旅はiPhoneに残り、自分で送らない限り誰にも見られません。',
  },
  {
    q: 'ソーシャル機能のないStravaの代わりはありますか？',
    a: 'はい。Traceataにはフォロワーも、Kudosも、クラブも、リーダーボードもありません。プライベートな日記です。旅ごとにページがあり、ルート、撮影した場所に並ぶ写真、メモが残ります。',
  },
  {
    q: 'TraceataはStravaのトレーニング機能の代わりになりますか？',
    a: 'いいえ。Traceataは距離、時間、速度、標高を表示しますが、セグメント、フィットネススコア、トレーニング分析はありません。Stravaでトレーニングしているなら、それはStravaに任せて、覚えておきたい旅にTraceataを使いましょう。',
  },
  {
    q: 'StravaのアクティビティをTraceataに移せますか？',
    a: 'はい。Stravaのウェブサイトでは、ひとつのアクティビティをGPXで書き出すことも、設定からアカウント全体をダウンロードすることもできます。そのファイルを「旅」タブからTraceataに読み込みましょう。Apple Watchで記録したアクティビティなら、Apple Healthから直接取り込むこともできます。',
  },
  {
    q: 'アクティビティを写真入りの動画にできますか？',
    a: 'はい。Traceataのどの旅も、ルートがひとりでに描かれ、撮影した場所に写真が現れる短い動画にできます。動画はiPhone上で作成され、アップロードはありません。',
  },
  {
    q: 'Traceataは有料ですか？',
    a: 'Traceataは無料でダウンロードでき、旅は5件までずっと無料で保存できます。一度の購入で、旅と動画の制限がすべてなくなります。サブスクリプションはありません。',
  },
  {
    q: 'TraceataはAndroidで使えますか？',
    a: 'いいえ。TraceataはiPhone専用です。',
  },
];

const copy: StravaAlternativeCopy = {
  title: 'プライベートなStravaの代わり：アカウントもフィードもなし | Traceata',
  description:
    'ソーシャルフィードのないStravaの代わりを探しているなら。Traceataはハイキング、ライド、旅を記録してiPhoneに保存します。アカウントもサブスクリプションも不要です。',
  og: {
    title: 'プライベートなStravaの代わり：アカウントもフィードもなし',
    description: 'ハイキング、ライド、旅を自分のために記録。ルート上の写真、iPhoneで作る動画、アップロードは一切なし。',
  },
  kicker: 'Stravaの代わりに',
  h1: '自分だけの旅のための、プライベートなStravaの代わり。',
  dek: 'Traceataは、ハイキング、ライド、ランニング、旅を記録し、1回ごとに読み返せるページとして残します。ルート、撮影した場所に並ぶ写真、そしてメモ。アカウントも、フォロワーも、フィードもありません。すべてiPhoneに残ります。',
  checked: '2026年12月',
  strengths: [
    'アスリートのためのソーシャルネットワーク：フォロワー、Kudos、クラブ、グループアクティビティ。',
    'セグメントとリーダーボード。',
    'トレーニング：フィットネスの推移、目標、ワークアウト分析。',
    'あなた向けに作られるルートとオフライン地図（Stravaのサブスクリプション）。',
    '多くのウォッチやサイクルコンピュータからのアクティビティ、Androidアプリ。',
  ],
  rows: [
    {
      label: 'アカウント',
      other: 'Stravaのアカウントが必要。アクティビティと写真はStravaが保管',
      traceata: '一切なし',
    },
    {
      label: 'アクティビティを見られる人',
      other: 'アクティビティごとに「全員」「フォロワー」「自分のみ」。マップの公開範囲で開始・終了地点を隠せる',
      traceata: '自分だけ。自分で送らない限り、何も共有されません',
    },
    {
      label: 'ユーザに関連付けられたデータ（App Storeのプライバシー情報）',
      other:
        '健康とフィットネス、位置情報、名前とメールアドレス、連絡先、写真とビデオ、購入、検索履歴、ID、使用状況と診断',
      traceata: 'なし：Traceataにはサーバがなく、何も収集しません',
    },
    {
      label: 'ユーザの追跡に使用されるデータ（App Storeのプライバシー情報）',
      other: '購入とID',
      traceata: 'なし',
    },
    {
      label: '書き出し',
      other: 'アクティビティごとのGPX、またはアカウント全体を、Stravaのウェブサイトから',
      traceata: 'GPX、KML、FITをアプリから。自分で保管するファイルへのフルバックアップも',
    },
    {
      label: '価格',
      other: '無料。ルート、オフライン地図、セグメントのリーダーボード、トレーニング分析はStravaのサブスクリプション',
      traceata: '旅5件まで無料、または一度の購入',
    },
  ],
  moveSteps: [
    '<b>お気に入りだけでも、すべてでも。</b>Stravaのウェブサイトでアクティビティを開き、メニューから「Export GPX」を選びます。履歴をすべて移すなら、「Settings」から「My Account」へ進み、アカウントのダウンロードをリクエストすると、Stravaからリンクがメールで届きます。ファイルを先に見たいときは、無料の<a href="/gpx-viewer/">GPXビューア</a>で開きましょう。',
    '<b>Traceataに読み込む。</b>「旅」タブで「読み込む」をタップしてファイルを選ぶか、「ファイル」、「メール」、AirDropから開きます。ファイル名が.gzで終わる場合は、先に解凍してください。ロック解除しないとTraceataに保存できる旅は5件なので、大切なものから始めましょう。<a href="/blog/import-gpx-fit-apple-health/">読み込みについて詳しく</a>。',
    '<b>またはApple Healthから直接。</b>Apple Watchのワークアウトは、ファイルを使わずにApple Healthから取り込めます。<a href="/blog/import-gpx-fit-apple-health/">Apple Healthのルートを写真と一緒に</a>。',
  ],
  faqs,
  sources: [
    {
      label: 'App StoreのStrava（Appのプライバシーを含む）',
      url: 'https://apps.apple.com/us/app/strava-run-bike-walk/id426826309',
    },
    {
      label: 'Stravaヘルプ：データの書き出しと一括書き出し',
      url: 'https://support.strava.com/hc/en-us/articles/216918437-Exporting-your-Data-and-Bulk-Export',
    },
    {
      label: 'Stravaヘルプ：アクティビティのプライバシー設定',
      url: 'https://support.strava.com/en-us/articles/15401987-how-do-my-activity-privacy-controls-work-on-strava',
    },
    {
      label: 'Stravaヘルプ：マップの公開範囲',
      url: 'https://support.strava.com/en-us/articles/15402012-how-do-i-edit-my-map-visibility-on-strava',
    },
    {
      label: 'Stravaのサブスクリプション',
      url: 'https://www.strava.com/subscribe',
    },
  ],
  features: {
    journal: {
      alt: '日記のように読む旅のページ：塩原で両手を挙げる2人が写った章と、ほかに14枚の写真',
      heading: 'フィードではなく、日記を',
      paragraphs: [
        'Stravaは共有するために作られています。Traceataは覚えておくために作られています。旅はどれも、何年たっても読み返せるページです。地図上のルート、撮影した場所に並ぶ道中の写真、メモ、立ち寄り地点ごとの1日。ほかの誰にも見られず、観客のために記録する必要もありません。',
        '次の旅を計画中なら、ブラウザで<a href="/hiking-time-calculator/">ハイキングの所要時間を見積もり</a>ましょう。無料で、アカウントも不要です。',
      ],
      more: '<a href="/private-trip-journal/">Traceataの「プライベート」とは →</a>',
    },
    video: {
      alt: '旅の動画用に選ばれた写真。「おすすめの写真です。タップで削除、長押しで表示します。」というヒント付き',
      heading: '旅を動画に。作るのはiPhoneの上で',
      paragraphs: [
        'ハイキングやライドを短いムービーにしましょう。ルートが地図の上にひとりでに描かれ、撮影した場所に写真が現れます。Traceataが写真を選び、動画をiPhone上でレンダリングします。共有するかどうかはあなた次第で、共有しない限り何もアップロードされません。<a href="/trip-video/">旅の動画のしくみ →</a>',
      ],
    },
  },
};

export default copy;
