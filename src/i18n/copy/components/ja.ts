import type { ComponentsCopy } from './en';

const copy: ComponentsCopy = {
  faq: { heading: 'よくある質問' },
  appStoreBadge: { alt: 'App Storeからダウンロード' },
  privacyBadges: {
    label: '最初からプライベート',
    items: [
      { bold: 'アカウント', rest: '一切なし' },
      { bold: 'クラウド・フィード', rest: 'なし' },
      { bold: '100%', rest: 'iPhoneの中だけ' },
      { bold: 'サブスク', rest: 'なし' },
    ],
  },
  relatedTools: { heading: 'ほかの無料ツール', seeAll: 'すべての無料ツールを見る' },
  toolPage: {
    privateHeading: '設計からプライベート',
    privacyPolicy: '<a href="/privacy/">プライバシーポリシー</a>をご覧ください。',
    getApp: 'App StoreでTraceataを入手',
  },
  tripVideoHook: {
    videoLabel: 'Traceataの旅の動画：地図の上にルートが描かれていき、撮影した場所で写真が現れます',
    stillLabel: 'Traceataの旅のページ：塩湖を横切るルートと、撮影した場所に置かれた写真',
    videoCaption: 'ルートが描かれていき、撮影した場所で写真が現れます。',
    stillCaption: 'あなたのルートと、撮影した場所に置かれた写真。動画では、ルートが描かれるにつれて写真が現れます。',
  },
  routeMap: {
    label: 'ルートと写真',
    hint: 'ピンをタップすると、その場所で撮った写真が表示されます。白い点が出発地点、オレンジの点が終着地点です。',
  },
  landing: {
    freeTrips: '旅5件まで無料で残せます。',
    ctaNote: 'App Storeで無料。旅5件までずっと無料で残せます。',
    more: 'Traceataのその他のページ',
    videoName: 'Traceataの旅の動画',
    videoDescription: '旅を動画で再生：ルートが描かれていき、撮影した場所で写真が現れます。',
  },
  activityPage: {
    activitiesHeading: 'アクティビティを選ぶ',
    activitiesMore:
      'Traceataには、徒歩、車輪、水上、雪上、空の68種類のアクティビティがあります。自分のものが見つからなければ、名前、アイコン、色を決めて自分で作成し、正しく記録されるように種類を選んでください。いくつでも作れます。',
  },
  alternativePage: {
    moveHeading: '{other}の記録を持ってくる',
    compareHeading: '{other}とTraceataの比較',
    compareNote:
      '{checked}に{other}の公式ページで確認しました。アプリは変わるので、大切な点はご自身でもご確認ください。',
    strongerHeading: '{other}のほうが得意なこと',
    strongerIntro:
      'Traceataは非公開の旅日記で、コミュニティでも本格的なナビゲーションアプリでもありません。次の機能が欠かせないなら、{other}を使い続けてください：',
    related: [
      { href: '/trip-video/', title: '旅の動画', text: 'ルートと写真を短い映像に。' },
      {
        href: '/private-trip-journal/',
        title: '自分だけの旅日記',
        text: 'すべての旅を1ページずつ、iPhoneの中だけに。',
      },
      {
        href: '/blog/import-gpx-fit-apple-health/',
        title: '過去の旅を読み込む',
        text: 'GPX、KML、FIT、Apple Health。',
      },
    ],
    sourcesHeading: '出典',
    sourcesNote:
      'このページの{other}に関する内容は、{checked}に読んだ以下のページに基づいています。{other}は各所有者の商標です。Traceataは{other}と提携していません。',
  },
};

export default copy;
