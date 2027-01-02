import type { PluralForms } from '../../../scripts/gpx/format';
import type { MapUi } from './en';

const ui: MapUi = {
  start: '출발',
  finish: '도착',
  photoCluster: { other: '여기에 사진 {n}장. 확대하세요.' } as PluralForms,
  mapLibre: {
    'AttributionControl.ToggleAttribution': '출처 표시 켜기/끄기',
    'AttributionControl.MapFeedback': '지도 피드백',
    'Map.Title': '지도',
    'Popup.Close': '팝업 닫기',
    'CooperativeGesturesHandler.WindowsHelpText': 'Ctrl + 스크롤로 지도를 확대·축소하세요',
    'CooperativeGesturesHandler.MacHelpText': '⌘ + 스크롤로 지도를 확대·축소하세요',
    'CooperativeGesturesHandler.MobileHelpText': '두 손가락으로 지도를 움직이세요',
  },
};

export default ui;
