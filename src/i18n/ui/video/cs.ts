import type { PluralForms } from '../../../lib/calc/words';
import type { VideoUi } from './en';

const forms = (set: PluralForms): PluralForms => set;

const ui: VideoUi = {
  panel: {
    title: 'Název',
    shape: 'Tvar',
    length: 'Délka',
    quality: 'Kvalita',
    map: 'Mapa',
    show: 'Zobrazit',
    makeVideo: 'Vytvořit video',
    makingVideo: 'Vytváří se video…',
    downloadMp4: 'Stáhnout MP4',
    share: 'Sdílet',
    changeSettings: 'Změnit nastavení a vytvořit další',
    tooShort: 'Tato stopa je na vykreslení příliš krátká.',
  },
  shapes: { tall: 'Na výšku 9:16', square: 'Čtverec', wide: 'Na šířku 16:9' },
  lengthLabel: '{n} s',
  maps: { night: 'Night', paper: 'Paper' },
  switches: {
    title: { label: 'Název', hint: 'Název a datum nahoře' },
    stats: { hint: 'Přibývají, jak se trasa kreslí' },
    elevation: { label: 'Výškový profil', hint: 'Vyplňuje se podél spodního okraje' },
    photos: { label: 'Fotky' },
  },
  notes: {
    noTimes: 'Tato stopa nemá časy, takže čas se vynechá',
    noElevation: 'Tato stopa nemá výšku',
    addPhotos: 'Přidej fotky na kartě Fotky',
    photosNeedTimes: 'K umístění fotek jsou potřeba časy ve stopě',
  },
  stats: {
    all: 'Vzdálenost, čas a stoupání',
    time: 'Vzdálenost a čas',
    climb: 'Vzdálenost a stoupání',
    distance: 'Vzdálenost',
  },
  photosHint: forms({
    one: '{n} fotka umístěná na kartě Fotky',
    few: '{n} fotky umístěné na kartě Fotky',
    many: '{n} fotky umístěné na kartě Fotky',
    other: '{n} fotek umístěných na kartě Fotky',
  }),
  make: {
    underAMinute: 'Vytvoření zabere méně než minutu',
    minutes: forms({
      one: 'Vytvoření zabere asi {n} minutu',
      few: 'Vytvoření zabere asi {n} minuty',
      many: 'Vytvoření zabere asi {n} minuty',
      other: 'Vytvoření zabere asi {n} minut',
    }),
  },
  summary: '{width} × {height}, {seconds} s. {make}, asi {size}.',
  preview: {
    heading: 'Náhled',
    play: 'Přehrát náhled',
    pause: 'Pozastavit náhled',
    position: 'Pozice náhledu',
    updating: 'Aktualizuje se mapa…',
    credit: '© OpenMapTiles © OpenStreetMap contributors',
    note: 'Náhled kreslí skutečný renderer v malé velikosti. Mapa © OpenMapTiles © OpenStreetMap contributors, uvedeno i ve videu.',
    size: '{width} × {height} · {fps} fps',
    canvasLabel: 'Náhled videa',
  },
  making: {
    heading: 'Vytváří se tvé video',
    mapLoaded: 'Mapa načtena',
    drawing: 'Kreslení snímků',
    saving: 'Ukládání MP4',
    keepOpen:
      'Nech tuto kartu otevřenou. Nejrychleji to jde, když je karta v popředí; na pozadí to prohlížeč zpomaluje.',
    cancel: 'Zrušit',
    noUpload: 'Nic se nenahrává. Video vzniká v tomto zařízení.',
    workingOut: 'Počítá se zbývající čas…',
    line: '{width} × {height}, {seconds} s, mapa {map}',
    secondsLeft: 'Zbývá asi {n} s',
    minutesLeft: 'Zbývá asi {n} min',
  },
  ready: {
    heading: 'Tvé video je hotové',
    appTitle: 'Tvé fotky, vybrané za tebe.',
    appBody:
      ' Aplikace Traceata vytvoří toto video v iPhonu se satelitními mapami, poznámkami a až 20 fotkami, které sama najde podle času a místa pořízení.',
    appLink: { label: 'Prohlédnout videa z cest', href: '/trip-video/' },
    madeIn: 'Vytvořeno za {duration} v tomto zařízení.',
    file: 'MP4 · {width} × {height} · {seconds} s · {size}',
    videoLabel: 'Tvé hotové video',
    fileSuffix: 'video',
    stepLabel: 'Vytvořeno video',
  },
  frame: {
    distance: 'Vzdálenost',
    time: 'Čas',
    climb: 'Stoupání',
    madeWith: 'Vytvořeno v Traceata · traceata.com',
    total: '{value} {unit}',
    climbTotal: '{value} {unit} stoupání',
    separator: ' · ',
    hours: 'h',
    minutes: 'min',
  },
  noEncoder: {
    title: 'Tento prohlížeč neumí vytvářet videa',
    body: 'Náhled zobrazí, ale MP4 uložit nedokáže. Zvládne to aktuální Chrome, Edge, Safari nebo Firefox.',
  },
  no1080: { title: 'Tento prohlížeč neumí vytvořit video v 1080p.', body: 'Vyber 720p.' },
  backToSettings: 'Zpět na nastavení',
  tryAgain: 'Zkusit znovu',
  tryAt720: 'Zkusit znovu v 720p',
  failures: {
    mapTitle: 'Mapa se nenačetla',
    mapBody: 'Video potřebuje mapový podklad. Zkontroluj připojení a zkus to znovu.',
    finishTitle: 'Video se nepodařilo dokončit',
    memory1080: 'Prohlížeči v 1080p došla paměť. Zkus 720p nebo kratší video.',
    memory: 'Prohlížeči došla paměť. Zkus kratší video.',
    other: 'Při vytváření videa se něco pokazilo. Zkus to znovu.',
  },
};

export default ui;
