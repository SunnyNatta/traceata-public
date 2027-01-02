import type { PaceSpeedConverterCopy } from './en';

const copy: PaceSpeedConverterCopy = {
  title: 'ペースをkm/hに換算：min/km、km/h、mph | Traceata',
  description:
    'ペースをkm/hやmphに、km/hをmin/kmに換算します。12 km/hは1 kmあたり5:00。ペースか速度を入力するか、表で確認できます。無料でブラウザ内で動きます。',
  faqs: [
    {
      q: 'min/kmをkm/hに換算するには？',
      a: '60をペース（分）で割ります。5:30のペースは5.5分なので、60 ÷ 5.5で10.9 km/hです。逆にするには60を速度で割ります。12 km/hなら60 ÷ 12 = 1 kmあたり5分、つまり5:00です。上のどちらかに入力すると、もう一方が自動で入ります。',
    },
    {
      q: '良い歩行ペースとは？',
      a: 'ほとんどの大人は平地を4〜6 km/hで歩きます。1 kmあたり15:00〜10:00、または2.5〜3.7 mphです。上り坂、荷物を背負っているとき、荒れた道ではもっと遅くなります。正解の数値はなく、無理なく保てるペースがあなたのペースです。',
    },
    {
      q: 'ノットとは？',
      a: '1時間に1海里進む速さです。1海里は1,852メートルなので、1ノットは1.852 km/h、約1.15 mphです。船や航空機はノットを使い、Traceataのビューアでも海里の単位を選ぶと速度がノットで表示されます。',
    },
    {
      q: '10 km/hはmin/miでどれくらい？',
      a: '10 km/hは1 kmあたり6:00で、1マイルは1.609 kmなので、1マイルあたり9:39、つまり6.2 mphです。クイック選択ボタンと換算ツールは、どの速度でも同じ答えを出します。',
    },
    {
      q: '500 mスプリットとは？',
      a: 'ローイングやパドリングで500メートル進むのにかかる時間で、ローイングマシンやボートでペースを表す標準的な方法です。2:00のスプリットは15.0 km/hです。min/kmと同じく、スプリットが小さいほど速くなります。',
    },
  ],
  og: {
    title: 'ペースをkm/h、mph、min/kmに換算',
    description:
      'min/kmかmin/miでペースを入力するとkm/h、mph、ノットでわかり、km/hからmin/kmへの換算もできます。時間、距離、ペースも計算できます。',
  },
  toolName: 'Traceata ペース・速度換算ツール',
  steps: [
    { title: 'ペースは距離あたりの時間。', body: '1 kmあたり5:00は、1キロメートルごとに5分かかるという意味です。' },
    { title: '速度は時間あたりの距離。', body: '12 km/hは、1時間に12キロメートル進むという意味です。' },
    { title: '一方はもう一方の逆数。', body: '60をペース（分）で割ると速度になります。' },
    { title: 'ノットは1時間あたりの海里。', body: '1ノットは1.852 km/hです。' },
  ],
  privacy: ['この換算ツールはブラウザ内で動きます。入力した内容はどこにも送信されません。'],
  app: {
    heading: 'すべての旅で、本当のペースを',
    body: 'iPhoneアプリのTraceataは、ウォーキング、ライド、パドリングを速度、距離、時間と一緒に記録し、写真と一緒にスマートフォンに保存します。アカウントは不要です。',
  },
  kicker: '無料のペース換算ツール',
  heading: 'ペースをkm/h、mph、min/kmに換算。',
  dek: 'min/kmかmin/miでペースを入力するとkm/h、mph、ノットでわかり、km/hからmin/kmへの換算もできます。時間、距離、ペースも計算できます。',
  toolLabel: 'ペース・速度換算ツール',
  howToHeading: 'ペースと速度の関係',
  tables: {
    pace: {
      heading: 'ペースからkm/hとmphへ',
      caption: '1 kmあたり3:00から12:00まで、30秒刻み',
    },
    kmh: {
      heading: 'km/hからmin/kmへ',
      caption: '8〜21 km/h、1 kmあたりと1マイルあたりのペース',
    },
    mph: {
      heading: 'mphからmin/kmとmin/miへ',
      caption: '3〜13 mph、1 kmあたりと1マイルあたりのペース',
      note: '1マイル = 1.609 km、1ノット = 1.852 km/h。',
    },
  },
  tool: {
    noScript:
      'この換算ツールにはJavaScriptが必要です。下の表で、よくあるペースをmin/km、min/mi、km/h、mphの間で換算できます。',
    convertLabel: 'ペースと速度を換算',
    pace: 'ペース',
    speed: '速度',
    placeholders: {
      paceKm: '例：5:30',
      paceMi: '例：8:50',
      pace500m: '例：2:45',
      kmh: '例：11',
      mph: '例：6.8',
      knots: '例：5.9',
      mps: '例：3.03',
      time: '例：1:45:00',
    },
    knots: 'ノット',
    moreUnits: 'ほかの単位',
    picksLabel: 'よく使う速度',
    solveHeading: '時間、距離、ペース',
    workOut: '計算する項目',
    time: '時間',
    distance: '距離',
    presetLabel: '距離のプリセット',
    showSplits: 'スプリットを表示',
    splitsLimit: 'スプリットは200までの距離で表示されます。',
    splitsLabel: '一定ペースでのスプリット',
  },
};

export default copy;
