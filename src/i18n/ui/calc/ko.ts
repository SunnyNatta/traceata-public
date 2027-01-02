import type { PluralForms } from '../../../lib/calc/words';
import type { CalcUi } from './en';

const laterDay: PluralForms = { other: '{time} +{n}일' };

const ui: CalcUi = {
  duration: {
    minutes: '{m}분',
    hours: '{h}시간 {mm}분',
    days: '{d}일 {h}시간',
    wholeHours: '{h}시간',
  },
  laterDay,
  unitLabel: '{label} 단위',
  file: {
    reading: '{name} 읽는 중…',
    from: '{title}에서 가져옴',
    clear: '파일 지우기',
    choose: 'GPX 파일 선택',
    fine: '기기에서 읽으며, 업로드하지 않아요.',
  },
};

export default ui;
