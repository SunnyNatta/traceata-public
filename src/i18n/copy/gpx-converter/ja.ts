import type { GpxConverterCopy } from './en';

const copy: GpxConverterCopy = {
  title: 'GPXコンバーター：KML、KMZ、GeoJSON、TCX、CSV | Traceata',
  description:
    'GPXをKML、KMZ、GeoJSON、TCX、CSVに変換し、その逆もできます。無料で、変換はブラウザ内で行われ、ファイルはアップロードされません。',

  faqs: [
    {
      q: 'ファイルはアップロードされますか？',
      a: 'いいえ。このツールはお使いの端末上のブラウザでファイルを読み込み、新しいファイルもそこで書き出します。アップロード、保存、送信されることはなく、ページを閉じれば何も残りません。このページがダウンロードするのは、OpenFreeMapの地図の背景だけです。',
    },
    {
      q: 'FITファイルも変換できますか？',
      a: 'まだできません。FITはGarminなどが使うバイナリ形式で、読み込むにはほかの形式よりずっと多くのコードが必要です。iPhoneのTraceataアプリなら、GPXやKMLと同じようにFITファイルも読み込めます。',
    },
    {
      q: 'KMLの色が消えたのはなぜですか？',
      a: 'KMLファイルには色、アイコン、フォルダを入れられますが、GPX、GeoJSON、TCX、CSVのトラックにはそれらを入れる場所がないため、このツールは読み込みません。ここで書き出すKMLは線のスタイルが1種類で、どのトラックも金色になります。',
    },
    {
      q: 'CSVをExcelで文字化けせずに開くには？',
      a: 'CSVはバイトオーダーマーク付きのUTF-8で保存されるため、ExcelやNumbersでアクセント記号などが正しく表示されます。「ファイル」→「開く」で開くか、アプリにドラッグしてください。それでもExcelで文字化けする場合は、「データ」→「テキストまたはCSVから」を使い、UTF-8を選んでください。',
    },
    {
      q: 'KMZファイルとは何ですか？',
      a: 'KMZはKMLファイルをZIPで圧縮したもので、アイコンや写真が一緒に入っていることもあります。Google Earthが保存する形式です。このツールは中のKMLを開き、KMZとして保存するときはdoc.kmlだけを入れたZIPにします。',
    },
    {
      q: 'TCXがグレーアウトしているのはなぜですか？',
      a: 'TCXはアクティビティ用の形式で、すべての地点に時刻が必要です。計画ツールで作ったルートや、時刻が失われたファイルには時刻がないため、TCXは使えません。GPX、KML、GeoJSON、CSVは使えます。',
    },
  ],

  og: {
    title: 'GPXコンバーター：KML、KMZ、GeoJSON、TCX、CSV、アップロードなし',
    description:
      'GPSファイルをドロップして地図で確認し、GPX、KML、KMZ、GeoJSON、TCX、CSVで保存できます。すべてブラウザ内で完結します。',
  },
  tool: {
    name: 'Traceata GPSファイルコンバーター',
    requirements: '地図の表示にはWebGLに対応したブラウザが必要です',
  },
  steps: [
    { title: 'ファイルを選ぶ。', body: 'GPX、KML、KMZ、GeoJSON、TCX、CSVに対応。形式は自動で判別されます。' },
    { title: '地図で確認する。', body: '読み込んだ内容が表示されます。' },
    { title: '新しい形式を選ぶ。', body: '引き継がれない情報はメッセージでわかります。' },
    { title: 'ダウンロードする。', body: '新しいファイルが端末に保存されます。' },
  ],
  privacy: [
    'このツールはブラウザ内でファイルを読み込みます。アップロード、保存、送信されることはありません。',
    '元のファイルは変更されません。ダウンロードすると新しいファイルとして保存されます。',
    '地図を描くため、ブラウザは<a href="https://openfreemap.org/">OpenFreeMap</a>から地図タイルを読み込みます。タイルサーバーに伝わるのは表示中の範囲だけで、ファイルが伝わることはありません。',
  ],
  app: {
    heading: 'トラックを旅の記録にまとめる',
    body: 'iPhoneアプリのTraceataは、GPX、KML、FITファイルを読み込み、それぞれの旅を写真やメモと一緒にスマートフォンに保存します。アカウントは不要です。',
  },
  kicker: '無料のGPSファイルコンバーター',
  heading: 'GPX、KML、GeoJSON、TCX、CSVを変換。',
  dek: 'トラックをアプリ、地図、表計算ソフトの間で移せます。変換はこのブラウザ内で行われ、ファイルが端末の外に出ることはありません。',
  toolLabel: 'GPSファイルコンバーター',
  howToHeading: 'GPSファイルの変換方法',
  dropTitle: '変換するGPSファイルをドロップ',
  dropButton: 'ファイルを選択',
  dropFine: 'GPX、KML、KMZ、GeoJSON、TCX、CSVに対応。ファイルはこのブラウザで読み込まれ、アップロードされません。',
  reference: {
    heading: '各形式で残る情報',
    intro:
      'どの形式でもトラックの線は残ります。ほかに入れられる情報は形式によって異なるため、「書き出し」タブではダウンロード前に引き継がれない情報を一覧で示します。',
    regionLabel: '各形式で残る情報',
    formatColumn: '形式',
    columns: ['トラック', '時刻', '標高', '経由地点', 'センサーデータ'],
    yes: 'あり',
    no: 'なし',
  },
};

export default copy;
