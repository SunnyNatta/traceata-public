// Words of the "Google Maps Timeline alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { GoogleMapsTimelineAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Google Maps Timelineのプライベートな代わりは？',
    a: 'Traceataは自分で選んだ旅を記録してiPhoneに残し、写真とメモをルート上に並べます。アカウントは不要です。Timelineと違って日々を勝手に記録することはなく、記録するのは「記録」をタップしたときだけです。',
  },
  {
    q: 'TraceataはTimelineのように1日中追跡しますか？',
    a: 'いいえ。「記録」をタップしてから「終了」をタップするまでを記録します。休暇なら、「数日間の旅」が数日から数週間の旅全体を1件として記録し、ほとんど同じ場所にいるときのバッテリー消費は1日あたり約5%になるよう作られています。',
  },
  {
    q: 'iPhoneでTimelineを書き出すには？',
    a: 'Google Mapsアプリでプロフィール写真をタップし、「Settings」、「Location & Privacy」の順に進んで、「Export Timeline data」をタップします。Googleはlocation-history.jsonとして保存します。メニューは変わることがあるので、表示が違う場合はGoogleのヘルプページを確認してください。',
    link: {
      href: 'https://support.google.com/maps/answer/6258979',
      label: 'Google Maps Timelineを管理する（Google Mapsヘルプ）',
    },
  },
  {
    q: 'TimelineをTraceataに読み込めますか？',
    a: '1件ずつ、GPXとしてなら。書き出したファイルをこのサイトの無料のロケーション履歴ビューアで開き、旅や1日を見つけて「GPXで保存」を押し、そのファイルをTraceataに読み込みます。アプリ自体はTimelineのファイルを開けません。',
  },
  {
    q: 'Google Mapsを削除するとTimelineは消えますか？',
    a: 'Googleのヘルプページによると、Google Mapsを削除したり、iPhoneを工場出荷時の設定にリセットしたりすると、そのデバイス上のTimelineのデータは削除されます。先に暗号化バックアップをオンにするか、コピーを書き出しておきましょう。',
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

const copy: GoogleMapsTimelineAlternativeCopy = {
  title: 'iPhone用のGoogle Maps Timelineの代わり | Traceata',
  description:
    'プライベートなGoogle Maps Timelineの代わり。Traceataは自分で選んだ旅を写真とメモと一緒にiPhoneに記録します。アカウント不要。過去の旅はGPXで持ってこられます。',
  og: {
    title: '大切な旅のための、Google Maps Timelineの代わり',
    description: '自分で選んだ旅を、ルート上の写真と一緒に記録。アカウントは不要で、iPhoneに残ります。',
  },
  kicker: 'Google Maps Timelineの代わりに',
  h1: '大切な旅のための、Google Maps Timelineの代わり。',
  dek: 'Timelineは行った場所を記録します。Traceataは覚えておきたい旅を残します。「記録」をタップすれば、ルート、写真、メモが読み返せるページになります。アカウントはなく、すべてiPhoneに残ります。',
  checked: '2026年12月',
  strengths: [
    '何も始めなくても、毎日ひとりでに記録します。',
    '訪れた場所に名前を付け、場所、都市、国ごとに整理します。',
    'Googleのサーバ上の暗号化バックアップで、新しいiPhoneに引き継げます。',
    'Androidアプリ。',
  ],
  rows: [
    {
      label: '記録するもの',
      other: 'Timelineをオンにすれば、訪れた場所とルートを自動で',
      traceata: '自分で選んだ旅を、「記録」から「終了」まで',
    },
    {
      label: 'アカウント',
      other: 'Googleアカウント',
      traceata: '一切なし',
    },
    {
      label: '保管場所',
      other: 'サインインした各デバイス上。Googleのサーバ上の暗号化バックアップ（任意）あり',
      traceata: 'iPhone上。自分で保管するファイルへのフルバックアップも',
    },
    {
      label: 'アプリを削除すると',
      other: 'そのデバイスのTimelineは削除される。バックアップは再び読み込める',
      traceata: 'アプリ内の旅は削除される。保存したバックアップファイルは再び開ける',
    },
    {
      label: 'ユーザに関連付けられたデータ（App Storeのプライバシー情報）',
      other: 'Google Maps全体で：位置情報、連絡先情報、連絡先、検索履歴と閲覧履歴、写真、購入、IDなど',
      traceata: 'なし：Traceataにはサーバがなく、何も収集しません',
    },
    {
      label: '書き出し',
      other: 'Timelineを含むJSONファイル1つ',
      traceata: '旅ごとにGPX、KML、FIT',
    },
    {
      label: '価格',
      other: '無料',
      traceata: '旅5件まで無料、または一度の購入',
    },
  ],
  moveHeading: 'Timelineのお気に入りの旅を持ってくる',
  moveSteps: [
    '<b>Timelineを書き出す。</b>iPhoneのGoogle Mapsでプロフィール写真をタップし、「Settings」、「Location &amp; Privacy」の順に進んで、「Export Timeline data」をタップします。「ファイル」に保存しましょう。',
    '<b>無料の<a href="/location-history-viewer/">ロケーション履歴ビューア</a>で開く。</b>ファイルはブラウザの中で読み込まれ、アップロードされることはありません。年を選んで、旅を見つけましょう。',
    '<b>旅をGPXで保存して読み込む。</b>「GPXで保存」を押してから、Traceataの「旅」タブで「読み込む」をタップします。旅の間に撮った写真が地図上で加わります。ルートの細かさは、Timelineが記録した内容次第です。',
  ],
  faqs,
  sources: [
    {
      label: 'Google Mapsヘルプ：Google Maps Timelineを管理する（iPhoneとiPad）',
      url: 'https://support.google.com/maps/answer/6258979?hl=en&co=GENIE.Platform%3DiOS',
    },
    {
      label: 'App StoreのGoogle Maps（Appのプライバシーを含む）',
      url: 'https://apps.apple.com/us/app/google-maps/id585027354',
    },
  ],
  features: {
    chosen: {
      alt: 'Traceataの旅のページ：手書き風のメモ「That was an epic 3-day adventure!」の下に、11:57 AMに撮った線路の写真',
      heading: '一挙一動ではなく、あなたの旅を',
      paragraphs: [
        'たいていの日は、記録するまでもありません。記録したい日には、地図上の1本の線以上のものがふさわしいはずです。出発するときに「記録」をタップすれば、Traceataがルートを残し、写真を撮影した場所に並べ、その横にメモを保存します。',
      ],
      more: '<a href="/private-trip-journal/">Traceataの「プライベート」とは →</a>',
    },
    holiday: {
      alt: 'モンテネグロの旅のページを写真までスクロールした画面：山道から見た海岸と、岩壁の下のカーブに停めた車',
      heading: '休暇全体も、「記録」は一度だけ',
      paragraphs: [
        '「数日間の旅」を選べば、数日から数週間の旅が1件として記録されます。同じ場所にいる間は、バッテリーを節約するため位置情報を使いません。最終日の夜に「終了」をタップすれば、休暇が1ページになります。<a href="/blog/multi-day-adventure/">数日間の旅のしくみ →</a>',
      ],
    },
  },
};

export default copy;
