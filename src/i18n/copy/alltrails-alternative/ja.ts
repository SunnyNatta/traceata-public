// Words of the "AllTrails alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { AllTrailsAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'アカウントなしで使えるAllTrailsの代わりはありますか？',
    a: 'Traceataはアカウントなしでハイキングを記録します。サーバもコミュニティのフィードもないので、ハイキング、写真、メモはiPhoneに残ります。コースのデータベースはないので、コースは自分で用意するか、ルートを自分で計画します。',
  },
  {
    q: 'AllTrailsから自分のハイキングを無料で書き出せますか？',
    a: 'はい、AllTrailsのウェブサイトからなら。AllTrailsのヘルプセンターによると、メンバーは自分のアクティビティをウェブサイトでいくつかのファイル形式で書き出せます。モバイルアプリでの書き出しや、認証済みのコースやカスタムルートの書き出しには、AllTrails PlusかPeakが必要です。',
  },
  {
    q: 'AllTrailsのハイキングをTraceataに移すには？',
    a: 'AllTrailsのウェブサイトでプロフィールを開き、「Activities」へ進んでハイキングを開き、メニューから「Download route」を選びます。「GPX Track」を選んだら、そのファイルを「旅」タブからTraceataに読み込みましょう。',
  },
  {
    q: 'Traceataで近くのコースを探せますか？',
    a: 'いいえ。Traceataにはコースのデータベースも、レビューも、コースの状況もありません。コース選びにはAllTrails、公園のウェブサイト、ガイドブックを使い、その日の記録と思い出にTraceataを使いましょう。',
  },
  {
    q: 'Traceataでコースをたどれますか？',
    a: 'はい。GPX、KML、FITファイルがあればそれを使えますし、通りたい地点を設定すれば、TraceataがApple Mapsで徒歩のルートを作成します。記録しながらたどれて、一度作成したルートはオフラインでもたどれます。',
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

const copy: AllTrailsAlternativeCopy = {
  title: 'AllTrailsの代わり：アカウント不要のハイキング記録 | Traceata',
  description:
    '自分のハイキングのためのAllTrailsの代わりを探しているなら。TraceataはハイキングをiPhoneに記録し、写真はルート上に、GPX書き出しは無料。アカウントは不要です。',
  og: {
    title: '残したいハイキングのための、プライベートなAllTrailsの代わり',
    description: 'アカウントなしでハイキングを記録。ルート上の写真、無料のGPX読み込みと書き出し、すべてiPhoneの中に。',
  },
  kicker: 'AllTrailsの代わりに',
  h1: '覚えておきたいハイキングのための、プライベートなAllTrailsの代わり。',
  dek: 'AllTrailsはコースを見つける手助けをします。Traceataは、そのコースで過ごした1日を残します。ルート、撮影した場所に並ぶ写真、メモ、そして登り。アカウントもサブスクリプションもなく、すべてiPhoneに残ります。',
  checked: '2026年12月',
  strengths: [
    'コース探し：50万以上のコースと、ほかのハイカーによるレビュー、写真、状況。',
    'コースとエリアのオフライン地図、道間違いの警告、友人や家族とのライブ共有（PlusまたはPeak）。',
    '高度なルートビルダー（Peak）とコミュニティのヒートマップ（PlusまたはPeak）。',
    'GarminとCOROSのウォッチへのルート送信（PlusまたはPeak）。',
    'AndroidアプリとWear OS対応。',
  ],
  rows: [
    {
      label: '用途',
      other: 'コースを見つけて、その道案内をする',
      traceata: '自分のハイキングを記録して、読み返す',
    },
    {
      label: 'アカウント',
      other: 'アクティビティの保存と書き出しにAllTrailsのアカウントが必要',
      traceata: '一切なし',
    },
    {
      label: 'ハイキングを見られる人',
      other: 'アクティビティごとに、フォロワーや「自分のみ」などのプライバシー設定を選ぶ',
      traceata: '自分だけ。自分で送らない限り、何も共有されません',
    },
    {
      label: 'ユーザに関連付けられたデータ（App Storeのプライバシー情報）',
      other: '位置情報、連絡先情報、連絡先、ID、使用状況データ、診断',
      traceata: 'なし：Traceataにはサーバがなく、何も収集しません',
    },
    {
      label: '自分のハイキングの書き出し',
      other: 'ウェブサイトでは無料。モバイルアプリではPlusまたはPeak',
      traceata: 'アプリで無料：GPX、KML、FIT',
    },
    {
      label: 'コースや計画したルートの書き出し',
      other: 'PlusまたはPeak、24時間で10ファイル、7日間で50ファイルまで',
      traceata: 'コースのデータベースはなし。手持ちのコースのファイルを読み込んでたどれます',
    },
    {
      label: '価格',
      other: '無料（ときどき広告あり）、または年額のPlusかPeakのサブスクリプション',
      traceata: '旅5件まで無料、または一度の購入',
    },
  ],
  moveSteps: [
    '<b>AllTrailsのウェブサイトからハイキングをダウンロードする。</b>パソコンでサインインし、プロフィールを開いて「Activities」へ進みます。ハイキングを開き、3点メニューから「Download route」を選んで「GPX Track」を選びます。自分のアクティビティなら無料です。ファイルを先に見たいときは、無料の<a href="/gpx-viewer/">GPXビューア</a>で開きましょう。',
    '<b>Traceataに読み込む。</b>「旅」タブで「読み込む」をタップしてファイルを選ぶか、「ファイル」、「メール」、AirDropから開きます。ファイルに時刻があれば、ハイキング中に撮った写真が地図上で加わります。ロック解除しないとTraceataに保存できる旅は5件なので、お気に入りから始めましょう。<a href="/blog/import-gpx-fit-apple-health/">読み込みについて詳しく</a>。',
    '<b>Apple Watchで記録したなら。</b>ハイキングがApple Healthのワークアウトになっていれば、ファイルを使わずにそこから取り込めます。',
  ],
  faqs,
  sources: [
    {
      label: 'AllTrailsヘルプ：ファイルのダウンロードと書き出し',
      url: 'https://support.alltrails.com/hc/en-us/articles/37230403315476-Downloading-and-exporting-files-from-AllTrails',
    },
    {
      label: 'AllTrailsヘルプ：プレミアムメンバーシップの特典',
      url: 'https://support.alltrails.com/hc/en-us/articles/43589223010708-The-benefits-of-AllTrails-premium-membership',
    },
    {
      label: 'AllTrailsヘルプ：アップロードした写真を見られる人',
      url: 'https://support.alltrails.com/hc/en-us/articles/4409891648148-Who-can-see-my-uploaded-photos',
    },
    {
      label: 'App StoreのAllTrails（Appのプライバシーを含む）',
      url: 'https://apps.apple.com/us/app/alltrails-hike-bike-run/id405075943',
    },
  ],
  features: {
    after: {
      alt: '日記のように読むマチュピチュのハイキング：12:54 PMの章に、谷へ落ちていくインカの段々畑と遺跡で撮った写真',
      heading: 'コースを歩き終えたあとのために',
      paragraphs: [
        '歩き終えたハイキングは、読み返せるページになります。地図上のルート、撮影した場所に並ぶ道中の写真、メモ、立ち寄り地点ごとの1日。レビューするものも、フォローする人もいません。',
        '計画中なら、ブラウザで<a href="/hiking-time-calculator/">ハイキングの所要時間を見積もり</a>ましょう。無料で、アカウントも不要です。',
      ],
      more: '<a href="/hiking-journal/">ハイキングでのTraceataの使い方 →</a>',
    },
    both: {
      alt: 'ハイキングの標高グラフ。6 kmで2,384 mから約2,000 mまで下り、その下に遺跡の前のリャマの写真',
      heading: '両方使えます',
      paragraphs: [
        'AllTrailsでコースを選んだら、Traceataで「記録」をタップしてiPhoneはしまっておきましょう。ほかのアプリを画面に出していても、バックグラウンドで記録を続けます。歩き終えれば、登り、距離、写真がiPhoneに残り、トラックはいつでも書き出せます。',
      ],
    },
  },
};

export default copy;
