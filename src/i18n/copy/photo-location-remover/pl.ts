import type { PhotoLocationRemoverCopy } from './en';

const copy: PhotoLocationRemoverCopy = {
  title: 'Usuń lokalizację ze zdjęć za darmo i prywatnie | Traceata',
  description:
    'Sprawdź, które zdjęcia zdradzają miejsce zrobienia, i usuń lokalizację GPS przed udostępnieniem. W przeglądarce: zdjęcia nie są przesyłane.',
  faqs: [
    {
      q: 'Czy moje zdjęcia są przesyłane?',
      a: 'Nie. Narzędzie odczytuje zdjęcia w Twojej przeglądarce, na Twoim własnym urządzeniu. Nigdy nie są przesyłane, przechowywane ani nigdzie wysyłane, a po zamknięciu strony nic nie zostaje. Jedyne, co strona może pobrać, to tło mapy, i to tylko wtedy, gdy otworzysz mapę.',
    },
    {
      q: 'Czy usunięcie lokalizacji obniża jakość?',
      a: 'Nie. Obraz jest kopiowany dokładnie taki, jaki jest, bajt po bajcie. Nic nie jest ponownie dekodowane ani kompresowane, więc oczyszczona kopia wygląda tak samo jak oryginał. Usuwane są tylko ukryte dane wokół obrazu.',
    },
    {
      q: 'Czy Instagram, WhatsApp i inne i tak usuwają lokalizację?',
      a: 'Niektóre tak, inne nie, i to może się zmieniać. Zdjęcia wysyłane jako pliki lub dokumenty, e-mailem albo jako link do folderu w chmurze zwykle zachowują lokalizację. Jeśli nie masz pewności, najpierw zrób tu kopię.',
    },
    {
      q: 'Czy zdjęcia wybrane na iPhonie nadal mają lokalizację?',
      a: 'To zależy od iPhone’a i wersji iOS oraz od tego, czy wybierasz z biblioteki Zdjęć, czy z aplikacji Pliki. Dodaj jedno zdjęcie i spójrz na listę: jeśli widać plakietkę „Lokalizacja”, zdjęcie nadal zawiera miejsce. Jeśli narzędzie informuje, że nie może odczytać zdjęć HEIC, najpierw wyeksportuj zdjęcie jako JPEG (Ustawienia › Aparat › Formaty › Najbardziej zgodny).',
    },
    {
      q: 'Czy odczytuje zdjęcia HEIC?',
      a: 'Jeszcze nie. Na razie obsługiwane są tylko zdjęcia JPEG. Na iPhonie opcja Ustawienia › Aparat › Formaty › Najbardziej zgodny sprawia, że nowe zdjęcia są w JPEG, a udostępnianie z aplikacji Zdjęcia może wyeksportować JPEG.',
    },
    {
      q: 'Co jeszcze jest w ukrytych danych zdjęcia?',
      a: 'Data i godzina, aparat i obiektyw, ustawienia ekspozycji, a często także mały podgląd. Niektóre aplikacje dodają opis, nazwę miasta lub miejsca i informację o oprogramowaniu. Wybierz „Wszystkie ukryte dane”, aby usunąć to wszystko; obraz, jego profil kolorów i orientacja zostają zachowane.',
    },
  ],
  og: {
    title: 'Zobacz, gdzie zrobiono Twoje zdjęcia, i usuń to miejsce',
    description:
      'Sprawdź, czy Twoje zdjęcia mają ukrytą lokalizację, i zrób kopie bez niej. Wszystko dzieje się w przeglądarce: zdjęcia nie opuszczają urządzenia.',
  },
  tool: {
    name: 'Usuwanie lokalizacji ze zdjęć Traceata',
  },
  steps: [
    { title: 'Dodaj zdjęcia.', body: 'Upuść zdjęcia JPEG powyżej albo je wybierz.' },
    {
      title: 'Zobacz, które Cię zdradzają.',
      body: 'Zdjęcia z lokalizacją są na górze listy. Otwórz mapę, aby zobaczyć miejsca.',
    },
    {
      title: 'Wybierz, co usunąć.',
      body: '„Tylko położenie” zachowuje datę i aparat; „Wszystkie ukryte dane” usuwa wszystko.',
    },
    {
      title: 'Pobierz kopie.',
      body: 'Twoje oryginały się nie zmieniają. Na iPhonie „Zapisz lub udostępnij” przenosi kopie z powrotem do Zdjęć.',
    },
  ],
  privacy: [
    'Twoje zdjęcia są odczytywane w przeglądarce. Nigdy nie są przesyłane, przechowywane ani nigdzie wysyłane.',
    'Obrazy są kopiowane dokładnie: nic nie jest ponownie kompresowane, więc jakość się nie pogarsza.',
    'Mapa jest wyłączona, dopóki jej nie otworzysz. Wtedy Twoja przeglądarka wczytuje kafelki mapy z <a href="https://openfreemap.org/">OpenFreeMap</a> dla miejsc, w których zrobiono zdjęcia. Serwer kafelków widzi te obszary, ale nigdy Twoich zdjęć.',
  ],
  app: {
    heading: 'Zdjęcia na trasie, zachowane prywatnie',
    body: 'Traceata, nasza aplikacja na iPhone’a, umieszcza zrobione przez Ciebie zdjęcia na trasie każdej podróży i trzyma je na Twoim telefonie. Nic nie jest przesyłane, a Ty decydujesz, co udostępnić.',
  },
  kicker: 'Darmowe usuwanie lokalizacji ze zdjęć',
  heading: 'Zobacz, gdzie zrobiono zdjęcie, i usuń to miejsce.',
  dek: 'Telefony zapisują miejsce w każdym zdjęciu. Sprawdź zdjęcia, zanim je opublikujesz lub wyślesz, i zrób kopie bez lokalizacji. Zdjęcia są odczytywane tutaj, w Twojej przeglądarce, i nigdy nie opuszczają Twojego urządzenia.',
  toolLabel: 'Usuwanie lokalizacji ze zdjęć',
  howToHeading: 'Jak usunąć lokalizację ze zdjęć',
  /** The line under the tool; the link goes to the photo geotagger. */
  reference: 'Chcesz zamiast tego dodać lokalizację? <a href="/geotag-photos/">Geotaguj zdjęcia ze śladu GPX</a>.',
};

export default copy;
