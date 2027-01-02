import type { PluralForms } from '../../../scripts/gpx/format';
import type { FormatUi } from './en';

const ui: FormatUi = {
  duration: {
    days: '{d}일 {h}시간',
    hours: '{h}시간 {m}분',
    minutes: '{m}분 {s}초',
    seconds: '{s}초',
  },
  kicker: {
    undated: '{format} 파일',
    dated: '{format} · {date}',
    edited: '{base} · 편집됨({steps})',
    steps: { other: '{n}단계' } as PluralForms,
  },
  fileNames: {
    fallback: '트랙',
    edited: '편집됨',
    split: '분할',
    day: '날짜-{date}',
    part: '부분-{n}',
  },
};

export default ui;
