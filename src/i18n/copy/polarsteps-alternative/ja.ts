// Words of the "Polarsteps alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { PolarstepsAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'アカウントなしで使えるPolarstepsの代わりはありますか？',
    a: 'Traceataはアカウントなしで旅行日記をつけられます。サーバも、フォロワーも、公開プロフィールもありません。旅、写真、メモは、誰かに送らない限りiPhoneに残ります。',
  },
  {
    q: 'Polarstepsの旅をGPXで書き出せますか？',
    a: 'PolarstepsのヘルプセンターにはGPXの記載がありません。データのダウンロードには、写真と、位置情報やステップの本文を含むJSONファイルが入っています。',
  },
  {
    q: 'Polarstepsの旅をTraceataに移せますか？',
    a: '直接は移せません。TraceataはGPX、KML、FITファイルを開けますが、PolarstepsからはJSONが届きます。ウォッチやほかのアプリでも同じ旅を記録していたなら、そのトラックを読み込みましょう。ライブラリの写真が撮影時刻をもとに加わります。',
  },
  {
    q: 'Traceataで家族が旅をリアルタイムで追えますか？',
    a: 'いいえ。Traceataにライブ共有はありません。旅の途中で、動画、ポストカード、写真セットを好きなアプリで送ることはできます。家にいる人に地図をリアルタイムで追ってほしいなら、Polarstepsがそれを得意としています。',
  },
  {
    q: 'Traceataで数週間の旅を記録できますか？',
    a: 'はい。「数日間の旅」を選び、初日に「記録」をタップします。旅全体を1件として記録し、ほとんど同じ場所にいるときのバッテリー消費は1日あたり約5%になるよう作られています。数えるのは1件の旅です。',
  },
  {
    q: '旅を本にできますか？',
    a: 'PDFならできます。ひとつの休暇の旅をまとめて旅路にし、アプリで本として読み、5つのデザインから選んでPDFで無料で共有できます。Traceataは本の印刷や配送はしません。Polarstepsは印刷したTravel Bookを販売しています。',
  },
  {
    q: 'Traceataは有料ですか？',
    a: 'Traceataは無料でダウンロードでき、旅は5件までずっと無料で保存できます。一度の購入で、旅と動画の制限がすべてなくなります。サブスクリプションはなく、iPhone専用です。',
  },
];

const copy: PolarstepsAlternativeCopy = {
  title: 'Polarstepsの代わり：プライベートな旅行日記 | Traceata',
  description:
    'プライベートなPolarstepsの代わりを探しているなら。Traceataは旅行日記をiPhoneに残します。ルート、写真、メモ、PDFの本。アカウントもフォロワーもなし。',
  og: {
    title: 'プライベートなPolarstepsの代わり：旅はiPhoneに残ります',
    description: 'アカウントもフォロワーもない旅行日記。ルート、写真、メモを、あなたのiPhoneに。',
  },
  kicker: 'Polarstepsの代わりに',
  h1: '自分だけの旅のための、プライベートなPolarstepsの代わり。',
  dek: 'Traceataは旅を記録し、日記にします。ルート、撮影した場所に並ぶ写真、そしてメモ。アカウントも、フォロワーも、プロフィールもなく、すべてiPhoneに残ります。',
  checked: '2026年12月',
  strengths: [
    'アカウントがなくても、友人や家族が旅をリアルタイムで追えます。',
    '印刷されたハードカバーのTravel Bookを配送。',
    '一緒に旅する：複数の人がひとつの旅に書き込めます。',
    '計画：旅程プランナーと、ほかの旅行者のアイデア。',
    'Androidアプリとウェブサイト。どちらでも旅を見られます。',
  ],
  rows: [
    {
      label: 'アカウント',
      other: 'Polarstepsのアカウントが必要。旅はPolarstepsが保管',
      traceata: '一切なし',
    },
    {
      label: '旅を見られる人',
      other:
        '旅ごとに「自分のみ」「フォロワー」「全員」。新しい旅は「フォロワー」から始まり、フォローする人は自分で承認',
      traceata: '自分だけ。自分で送らない限り、何も共有されません',
    },
    {
      label: '公開プロフィール',
      other: '名前、写真、住んでいる都市と国をほかの人が見つけられる。ニックネームも可',
      traceata: 'なし',
    },
    {
      label: 'ユーザに関連付けられたデータ（App Storeのプライバシー情報）',
      other: '購入、財務情報、位置情報、連絡先情報、連絡先、写真とビデオ、検索履歴、ID、使用状況と診断',
      traceata: 'なし：Traceataにはサーバがなく、何も収集しません',
    },
    {
      label: 'ユーザの追跡に使用されるデータ（App Storeのプライバシー情報）',
      other: '購入、ID、使用状況データ',
      traceata: 'なし',
    },
    {
      label: 'ルートの記録方法',
      other: 'iPhoneでは主にWi-Fiとモバイル通信の電波から。バッテリー消費は1日あたり約4%',
      traceata:
        'ハイキング、ライド、ドライブはGPSをフルに使用。「数日間の旅」では軽くやや粗いルートで、ほとんど同じ場所にいるときは1日あたり約5%',
    },
    {
      label: '書き出し',
      other: '写真とJSONファイルを、メールのリンクで',
      traceata: 'GPX、KML、FITをアプリから。自分で保管するファイルへのフルバックアップも',
    },
    {
      label: '本',
      other: '印刷したTravel Book、1冊ごとに販売',
      traceata: '5つのデザインのPDFの本、無料',
    },
    {
      label: '価格',
      other: '無料。3D地図や追加の統計などのためのPlusサブスクリプション（任意）あり',
      traceata: '旅5件まで無料、または一度の購入',
    },
  ],
  moveHeading: 'Polarstepsから持ってこられるもの',
  moveSteps: [
    '<b>まずデータのコピーを保存する。</b>Polarstepsで「Settings」から「Account」を開き、「Download my data」をタップします。写真、位置情報、ステップの本文へのリンクがメールで届きます。どうするにしても、手元に置いておく価値があります。',
    '<b>制限を知っておく。</b>位置情報はJSONファイルに入っていますが、TraceataはJSONを開けません。読み込めるのはGPX、KML、FITなので、Polarstepsの旅をそのまま移すことはできません。',
    '<b>ほかのトラックがあれば使う。</b>ウォッチ、サイクルコンピュータ、ほかのアプリが同じ日々を記録しているかもしれません。そのファイルか、Apple Healthのワークアウトを読み込めば、その間に撮った写真が地図上で加わります。<a href="/blog/import-gpx-fit-apple-health/">読み込みについて詳しく</a>。',
    '<b>または次の旅から始める。</b>過去の旅はそのままにして、次の旅をTraceataで記録しましょう。<a href="/blog/multi-day-adventure/">数日間の旅を記録する方法</a>。',
  ],
  faqs,
  sources: [
    {
      label: 'Polarstepsヘルプ：データのコピーを書き出す方法',
      url: 'https://support.polarsteps.com/hc/en-us/articles/24266264821138-How-can-I-export-a-copy-of-my-data',
    },
    {
      label: 'Polarstepsヘルプ：位置情報を見られる人',
      url: 'https://support.polarsteps.com/hc/en-us/articles/38644843536018-Who-can-see-my-location-on-Polarsteps',
    },
    {
      label: 'Polarstepsヘルプ：プロフィールの公開される部分',
      url: 'https://support.polarsteps.com/hc/en-us/articles/38224904688786-Which-parts-of-my-profile-can-other-people-see-publicly',
    },
    {
      label: 'Polarstepsヘルプ：Travel Trackerのしくみ',
      url: 'https://support.polarsteps.com/hc/en-us/articles/24266585115026-How-does-the-Travel-Tracker-work-Does-it-use-GPS',
    },
    {
      label: 'Polarstepsヘルプ：アプリのバッテリー消費',
      url: 'https://support.polarsteps.com/hc/en-us/articles/24268094419474-How-much-battery-does-the-app-use',
    },
    {
      label: 'Polarstepsヘルプ：Polarstepsは無料か',
      url: 'https://support.polarsteps.com/hc/en-us/articles/29003435822866-Is-Polarsteps-free',
    },
    {
      label: 'App StoreのPolarsteps（Appのプライバシーを含む）',
      url: 'https://apps.apple.com/us/app/polarsteps/id947925763',
    },
  ],
  features: {
    journal: {
      alt: '日記のように読む旅のページ：塩原で両手を挙げる2人が写った章と、ほかに14枚の写真',
      heading: 'フォロワーのためではなく、あなたのために',
      paragraphs: [
        '旅はどれも、何年たっても読み返せるページです。地図上のルート、撮影した場所に並ぶ写真、そしてメモ。写真は写真ライブラリに残り、Traceataはそこから読み込むだけで、アップロードは一切しません。',
      ],
      more: '<a href="/private-trip-journal/">Traceataの「プライベート」とは →</a>',
    },
    book: {
      alt: '「写真集」デザインの旅路PDFの1ページ：ページの端まで広がる大きな写真の下に、章と小さな地図',
      heading: '旅路全体を1冊の本に',
      paragraphs: [
        'ひとつながりの旅をまとめて旅路にすれば、表紙、地図、旅ごとのパートがそろった1冊の本として読めます。写真集、物語、雑誌、アトラス、スクラップの5つのデザインで、PDFとして共有できます。5つとも無料です。<a href="/blog/traceata-1-4-journeys-pdf-looks-postcards/">5つのデザインを見る →</a>',
      ],
    },
  },
};

export default copy;
