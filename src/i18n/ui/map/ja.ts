import type { PluralForms } from '../../../scripts/gpx/format';
import type { MapUi } from './en';

const ui: MapUi = {
  start: 'スタート',
  finish: 'ゴール',
  photoCluster: { other: 'ここに写真が{n}枚あります。ズームインしてください。' } as PluralForms,
  mapLibre: {
    'AttributionControl.ToggleAttribution': '出典の表示を切り替え',
    'AttributionControl.MapFeedback': '地図のフィードバック',
    'Map.Title': '地図',
    'Popup.Close': 'ポップアップを閉じる',
    'CooperativeGesturesHandler.WindowsHelpText': 'Ctrl＋スクロールで地図をズームします',
    'CooperativeGesturesHandler.MacHelpText': '⌘＋スクロールで地図をズームします',
    'CooperativeGesturesHandler.MobileHelpText': '2本指で地図を動かします',
  },
};

export default ui;
