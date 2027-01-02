import type { ComponentsCopy } from './en';

const copy: ComponentsCopy = {
  faq: { heading: 'Pytania' },
  appStoreBadge: { alt: 'Pobierz w App Store' },
  privacyBadges: {
    label: 'Domyślnie prywatna',
    items: [
      { bold: 'Bez', rest: 'konta, nigdy' },
      { bold: 'Bez', rest: 'chmury, bez feedu' },
      { bold: '100%', rest: 'na Twoim iPhonie' },
      { bold: 'Bez', rest: 'subskrypcji' },
    ],
  },
  relatedTools: { heading: 'Więcej darmowych narzędzi', seeAll: 'Zobacz wszystkie darmowe narzędzia' },
  toolPage: {
    privateHeading: 'Prywatne z założenia',
    privacyPolicy: 'Zobacz <a href="/privacy/">politykę prywatności</a>.',
    getApp: 'Pobierz Traceata z App Store',
  },
  tripVideoHook: {
    videoLabel:
      'Film z podróży w Traceata: trasa sama rysuje się na mapie, a zdjęcia pojawiają się tam, gdzie je zrobiono',
    stillLabel: 'Strona podróży w Traceata: trasa przez solnisko ze zdjęciami przypiętymi tam, gdzie je zrobiono',
    videoCaption: 'Trasa rysuje się sama, a Twoje zdjęcia pojawiają się tam, gdzie je zrobiono.',
    stillCaption:
      'Twoja trasa, a na niej każde zdjęcie przypięte tam, gdzie je zrobiono. W filmie zdjęcia pojawiają się, gdy trasa sama się rysuje.',
  },
  routeMap: {
    label: 'Trasa i zdjęcia',
    hint: 'Stuknij pinezkę, aby zobaczyć zrobione tam zdjęcie. Start to biała kropka, koniec to pomarańczowa.',
  },
  landing: {
    freeTrips: 'Do 5 podróży za darmo.',
    ctaNote: 'Za darmo w App Store. Do 5 podróży za darmo, na zawsze.',
    more: 'Więcej od Traceata',
    videoName: 'Film z podróży w Traceata',
    videoDescription:
      'Podróż odtworzona jako film: trasa sama się rysuje, a zdjęcia pojawiają się tam, gdzie je zrobiono.',
  },
  activityPage: {
    activitiesHeading: 'Wybierz aktywność',
    activitiesMore:
      'Traceata ma 68 aktywności: pieszo, na kołach, na wodzie, na śniegu i w powietrzu. Nie ma tu Twojej? Utwórz własną, z nazwą, ikoną i kolorem, i wybierz jej typ, aby nagrywała się we właściwy sposób. Twórz ich tyle, ile chcesz.',
  },
  alternativePage: {
    moveHeading: 'Zabierz ze sobą historię z aplikacji {other}',
    compareHeading: '{other} i Traceata obok siebie',
    compareNote:
      'Sprawdzone na własnych stronach aplikacji {other} (stan: {checked}). Aplikacje się zmieniają, więc sprawdź szczegóły, które są dla Ciebie ważne.',
    strongerHeading: 'W czym {other} oferuje więcej',
    strongerIntro:
      'Traceata to prywatny dziennik, a nie społeczność ani pełny pakiet do nawigacji. Zostań przy aplikacji {other}, jeśli ważne są dla Ciebie:',
    related: [
      { href: '/trip-video/', title: 'Filmy z podróży', text: 'Twoja trasa i zdjęcia jako krótki film.' },
      {
        href: '/private-trip-journal/',
        title: 'Prywatny dziennik podróży',
        text: 'Każda podróż zapisana jako strona, tylko na Twoim telefonie.',
      },
      {
        href: '/blog/import-gpx-fit-apple-health/',
        title: 'Przenieś dawne podróże',
        text: 'GPX, KML, FIT i Apple Health.',
      },
    ],
    sourcesHeading: 'Źródła',
    sourcesNote:
      'Informacje o aplikacji {other} na tej stronie pochodzą z poniższych stron (stan: {checked}). {other} jest znakiem towarowym swojego właściciela; Traceata nie jest z nim powiązana.',
  },
};

export default copy;
