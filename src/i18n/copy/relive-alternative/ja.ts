// Words of the "Relive alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { ReliveAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'アカウントなしで使えるReliveの代わりはありますか？',
    a: 'Traceataは写真入りの旅の動画を作れて、アカウントは一切不要です。サーバがないので、旅と写真はiPhoneに残り、動画もiPhone上でレンダリングされます。',
  },
  {
    q: 'サブスクリプションなしのReliveの代わりはありますか？',
    a: 'Traceataにはサブスクリプションがありません。旅は5件まで無料で保存でき、一度の購入で旅の制限がなくなり、動画もすべて使えます。全形式、最長60秒、4Kまたは60 fps、衛星地図、写真20枚まで。',
  },
  {
    q: 'Traceataの動画とReliveの動画はどう違いますか？',
    a: 'どちらもルートとその上の写真を見せます。Reliveの動画は3Dで、Relive Plusなら音楽や動画クリップも入れられます。Traceataの動画に音楽はありませんが、写真とメモを撮影・記入した場所にピン留めし、動画はiPhone上で作成されるので、アップロードするものは何もありません。',
  },
  {
    q: '無料の動画には何枚の写真を入れられますか？',
    a: 'Traceataの無料の動画には写真3枚とメモ3件まで入り、ロック解除すると写真20枚まで増えます。Reliveのヘルプセンターによると、無料版は写真とクリップが合わせて10件まで、Relive Plusは100件までです。',
  },
  {
    q: 'ReliveのアクティビティをTraceataに移せますか？',
    a: 'はい、GPXファイルとして移せます。Reliveのヘルプセンターによると、relive.com/settings/my-data を開き、「Download GPX」をクリックします。そのファイルをTraceataに読み込みましょう。アクティビティがApple HealthやGarminから来たものなら、そこから直接取り込むこともできます。',
  },
  {
    q: 'TraceataはReliveのようにGarmin、Suunto、Polarから自動で読み込めますか？',
    a: 'いいえ。TraceataはApple Healthのワークアウトを（オンにすれば自動で）読み込み、GarminのウォッチやサイクルコンピュータのFITファイルなど、GPX、KML、FITファイルを開けます。Garmin Connect、Suunto、Polarのアカウントとは連携しません。',
  },
  {
    q: 'TraceataはAndroidで使えますか？',
    a: 'いいえ。TraceataはiPhone専用です。',
  },
];

const copy: ReliveAlternativeCopy = {
  title: 'Reliveの代わり：アカウント不要の旅の動画 | Traceata',
  description:
    'Reliveの代わりを探しているなら。Traceataはハイキング、ライド、旅を写真入りの動画にし、iPhone上で作成します。アカウントもサブスクリプションも不要です。',
  og: {
    title: 'プライベートなReliveの代わり：iPhoneで作る旅の動画',
    description:
      'ルートがひとりでに描かれ、撮影した場所に写真が現れます。アカウントも、サブスクリプションも、アップロードもありません。',
  },
  kicker: 'Reliveの代わりに',
  h1: 'プライベートなReliveの代わり。旅をiPhoneで動画に。',
  dek: 'Traceataは、ハイキングやライド、ドライブ旅行を短い動画にします。ルートが地図の上にひとりでに描かれ、撮影した場所に写真が現れます。アカウントもサブスクリプションもなく、動画はiPhone上で作成されるので、アップロードするものは何もありません。',
  checked: '2026年12月',
  strengths: [
    '音楽や動画クリップ入りの3D動画（Relive Plus）。',
    '無料の動画に入る写真が多い：Traceataの3枚に対し、写真とクリップが合わせて10件まで。',
    'Garmin Connect、Suunto、Polarなどのサービスからの自動読み込み。',
    'Androidアプリ。',
  ],
  rows: [
    {
      label: 'アカウント',
      other: 'Reliveのアカウントが必要。GPX書き出しはrelive.comで',
      traceata: '一切なし',
    },
    {
      label: 'ユーザに関連付けられたデータ（App Storeのプライバシー情報）',
      other:
        '健康とフィットネス、正確な位置情報、名前とメールアドレス、連絡先、写真とビデオ、検索履歴、ID、使用状況と診断',
      traceata: 'なし：Traceataにはサーバがなく、何も収集しません',
    },
    {
      label: '無料の動画',
      other: '写真とクリップが合わせて10件まで',
      traceata: '縦長、15秒、1080p、写真3枚とメモ3件まで',
    },
    {
      label: '有料の動画',
      other: 'Relive Plus：写真とクリップが100件まで、音楽、HD、何度でも編集',
      traceata: '全形式、最長60秒、4Kまたは60 fps、衛星地図、写真20枚まで',
    },
    {
      label: 'アクティビティの出どころ',
      other: 'アプリで記録、またはApple Health、Garmin Connect、Suunto、Polarなどから読み込み',
      traceata: 'アプリで記録、またはApple HealthやGPX、KML、FITファイルから読み込み',
    },
    {
      label: '価格',
      other: 'Relive Plus、月額または年額のサブスクリプション',
      traceata: '旅5件まで無料、または一度の購入',
    },
  ],
  moveSteps: [
    '<b>ReliveからGPXをダウンロードする。</b>Reliveのヘルプセンターによると、relive.com/settings/my-data を開き、「Download GPX」をクリックします。',
    '<b>または元のデータから。</b>アクティビティがApple Healthから来たものなら、代わりにApple HealthからTraceataに取り込みましょう。GarminのウォッチやサイクルコンピュータはFITファイルを作り、Traceataはそれも開けます。',
    '<b>Traceataに読み込む。</b>「旅」タブで「読み込む」をタップしてファイルを選ぶか、「ファイル」、「メール」、AirDropから開きます。ファイルに時刻があれば、アクティビティ中に撮ったライブラリの写真が地図上でアクティビティに加わります。<a href="/blog/import-gpx-fit-apple-health/">読み込みについて詳しく</a>。',
  ],
  faqs,
  sources: [
    {
      label: 'App StoreのRelive（Appのプライバシーを含む）',
      url: 'https://apps.apple.com/app/id1201703657',
    },
    {
      label: 'Reliveヘルプ：Relive動画に入る写真と動画の数',
      url: 'https://support.relive.com/kb/guide/en/number-of-photos-and-or-videos-in-your-relive-video-HA9dqhYzNZ/Steps/3669589',
    },
    {
      label: 'Reliveヘルプ：アクティビティの書き出し方法',
      url: 'https://support.relive.com/kb/guide/en/how-can-i-export-an-activity-from-relive-YvLbReNWjt/Steps/3692538',
    },
  ],
  features: {
    video: {
      alt: '旅の動画用に選ばれた写真：線路、錆びた列車、手のひらの塩、サボテン、旗',
      heading: 'アップロードなしの動画',
      paragraphs: [
        '旅を開いて動画を作成します。Traceataが旅の間に撮った写真から、撮影した日時と場所をもとに写真を選び、入れ替えることもできます。プレビューしてから、iPhone上でレンダリング。共有しない限り、旅がアップロードされることはありません。<a href="/trip-video/">旅の動画のしくみ →</a>',
      ],
    },
    journal: {
      alt: '日記のように読む旅のページ：塩原で両手を挙げる2人が写った章と、ほかに14枚の写真',
      heading: 'そして、手元に残る日記',
      paragraphs: [
        '動画はその一部です。すべての旅は読み返せるページでもあります。地図上のルート、その場所に並ぶ写真とメモ、立ち寄り地点ごとの1日、速度と標高のグラフ。すべてiPhoneに残ります。',
      ],
      more: '<a href="/private-trip-journal/">Traceataの「プライベート」とは →</a>',
    },
  },
};

export default copy;
