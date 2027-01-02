import type { PolicyBlock, PrivacyCopy } from './en';

const blocks: PolicyBlock[] = [
  { kind: 'h2', text: 'Nie zbieramy niczego' },
  {
    kind: 'p',
    html: 'Aplikacja Traceata nie ma kont, serwerów, analityki ani reklam. Nie otrzymujemy, nie przechowujemy i nie przetwarzamy żadnych Twoich danych z aplikacji. Nie ma czego wykraść, sprzedać ani wydać na żądanie sądu. Po prostu ich nie mamy.',
  },
  { kind: 'h2', text: 'Co zostaje na Twoim iPhonie' },
  {
    kind: 'p',
    html: 'Nagrane ślady, notatki i tytuły podróży, zapisane miejsca, podróże zaimportowane z Apple Health oraz ustawienia aplikacji są przechowywane tylko na Twoim urządzeniu, w prywatnej pamięci aplikacji.',
  },
  {
    kind: 'p',
    html: 'Traceata nie kopiuje, nie importuje i nie przechowuje Twoich zdjęć ani filmów. Za Twoją zgodą korzysta z frameworku Zdjęć od Apple, aby pokazywać zdjęcia i filmy zrobione w czasie trwania podróży oraz przeszukiwać bibliotekę w poszukiwaniu dawnych podróży. Podpisy wpisane w Traceata są zapisywane w tych zdjęciach. Zdjęcia zostają w Twojej bibliotece Zdjęć: Traceata czyta je na Twoim urządzeniu i nigdy ich nie wysyła. Aby pokazać dany element, może go pobrać z Twojej własnej biblioteki Zdjęć iCloud.',
  },
  {
    kind: 'p',
    html: 'Jeśli robisz kopię zapasową iPhone’a, w iCloud lub na komputerze, dane aplikacji trafiają do tej kopii tak samo jak dane każdej innej aplikacji. Ta kopia należy do Ciebie, jest zaszyfrowana i pozostaje między Tobą a Apple. My nigdy jej nie widzimy.',
  },
  { kind: 'h2', text: 'Położenie, ruch i powiadomienia' },
  {
    kind: 'p',
    html: '<b>Położenie.</b> Traceata używa Twojego położenia, aby nagrywać podróże i pokazywać, gdzie jesteś na mapie. Gdy podróż jest nagrywana, nagrywanie trwa w tle. Jeśli ustawisz położenie na „Zawsze”, nagrywanie przy zamkniętej aplikacji działa bardziej niezawodnie, a Wielodniowa przygoda tego wymaga, bo nagrywa przez wiele dni. Twoje podróże są przechowywane tylko na Twoim iPhonie i nigdy nie są wysyłane do nas. Niektóre funkcje wysyłają położenie do Apple lub do OpenStreetMap: zobacz <a href="#what-leaves">Co opuszcza Twojego iPhone’a</a>.',
  },
  {
    kind: 'p',
    html: '<b>Ruch i sprawność.</b> Traceata używa danych o ruchu, aby rozpoznać, że stoisz w miejscu, dzięki czemu Wielodniowa przygoda może przestać używać położenia i oszczędzać baterię, oraz odczytuje barometr, aby zapisywać wysokość. Dane o ruchu zostają na Twoim iPhonie i nigdy nie są nigdzie wysyłane.',
  },
  {
    kind: 'p',
    html: '<b>Powiadomienia.</b> Przypomnienia, takie jak wieczorne podsumowanie dnia podczas Wielodniowej przygody, są planowane przez aplikację na Twoim iPhonie. Nie ma serwera powiadomień push i żadne informacje o Twojej podróży nie opuszczają urządzenia, aby je wysłać.',
  },
  { kind: 'h2', text: 'Co opuszcza Twojego iPhone’a', id: 'what-leaves' },
  {
    kind: 'p',
    html: 'Traceata nie ma serwerów, więc nic z tego nie trafia do nas. Te zapytania idą prosto z Twojego iPhone’a do wymienionej usługi, która, jak każdy serwer, widzi też Twój adres IP.',
  },
  {
    kind: 'ul',
    items: [
      '<b>Nazwy miejsc.</b> Aby nazwać Twoje podróże i miejsca na nich, w tym podróże zaimportowane z plików lub z Apple Health, Traceata wysyła współrzędne do <a href="https://www.apple.com/legal/privacy/">Apple</a>. Dzieje się tak w przypadku tytułów podróży, historii podróży i Dziennika, plików PDF, wypraw, pocztówek i planów.',
      '<b>Podróże z Twoich zdjęć.</b> Od wersji 1.5.0 Traceata potrafi znajdować dawne podróże na podstawie tego, kiedy i gdzie zrobiono Twoje zdjęcia. Wyszukiwanie odbywa się na Twoim iPhonie. Aby nazwać znalezioną podróż i jej miejsca, Traceata wysyła ich współrzędne do <a href="https://www.apple.com/legal/privacy/">Apple</a>. Twoje zdjęcia nie są wysyłane.',
      '<b>Planowanie, wyszukiwanie i wyznaczanie nowej trasy.</b> Tworzenie trasy wysyła jej punkty do <a href="https://www.apple.com/legal/privacy/">Apple Maps</a>. Wyszukiwanie miejsca wysyła wpisane słowa i obszar mapy. Jeśli zejdziesz z trasy, którą idziesz, i zostanie wyznaczona nowa droga powrotna, wysyłane są też Twoje położenie i punkt na trasie.',
      '<b>Znaki stop.</b> Gdy idziesz trasą drogową lub rowerową, Traceata pyta <a href="https://osmfoundation.org/wiki/Privacy_Policy">OpenStreetMap</a>, przez overpass-api.de, o znaki stop w kwadratach mapy (około 2 km), przez które przebiega trasa. Nie wysyła Twojego położenia, trasy ani podróży, ale kwadraty pokazują w przybliżeniu, którędy biegnie trasa. Usługa widzi też wersję aplikacji. Kwadraty są przechowywane na Twoim iPhonie przez 30 dni. Dane o znakach stop © współtwórcy OpenStreetMap.',
      '<b>Mapy.</b> Wyświetlenie mapy lub narysowanie jej w filmie, obrazie albo pliku PDF wczytuje obrazy map z <a href="https://www.apple.com/legal/privacy/">Apple Maps</a>, więc Apple widzi dany obszar.',
    ],
  },
  { kind: 'h2', text: 'Zdjęcia' },
  {
    kind: 'p',
    html: 'Za Twoją zgodą Traceata czyta zdjęcia z Twojej biblioteki Zdjęć na iPhonie: aby dopasować je do przedziału czasu podróży oraz aby przeszukać bibliotekę w poszukiwaniu dawnych podróży na podstawie tego, kiedy i gdzie je zrobiono. Gdy wpiszesz podpis, Traceata zapisuje go w tym zdjęciu. Aby pokazać element przechowywany w Zdjęciach iCloud, może go pobrać z Twojego własnego iCloud. Zdjęcia nie są kopiowane do aplikacji i Traceata nigdy ich nie wysyła.',
  },
  { kind: 'h2', text: 'Apple Health' },
  {
    kind: 'p',
    html: 'Jeśli zdecydujesz się na import z Apple Health, Traceata prosi o dostęp tylko do odczytu do Twoich treningów i ich tras GPS. Odczytuje typ, datę, czas trwania, dystans i trasę każdego treningu, aby można było wyświetlić listę treningów i zapisać jako podróże te, które mają trasę. Treningi bez trasy GPS nie są zapisywane. Traceata nigdy niczego nie zapisuje w Apple Health.',
  },
  {
    kind: 'p',
    html: 'Podróż zapisana z treningu jest przechowywana tylko na Twoim iPhonie, jak każda inna podróż. Twoje dane o zdrowiu nigdy nie są wysyłane do nas, sprzedawane ani używane do reklam. Jak w przypadku każdej podróży, współrzędne podróży zapisanej z treningu mogą zostać wysłane do Apple, aby ją nazwać. Traceata nie ma serwerów.',
  },
  {
    kind: 'p',
    html: 'Automatyczny import jest opcjonalny i pozostaje wyłączony, dopóki go nie włączysz, osobno dla każdego typu treningu. Wcześniejsze treningi są importowane tylko wtedy, gdy wybierzesz to przy włączaniu danego typu. Po włączeniu iOS może wybudzić Traceata w tle, gdy zostanie nagrany nowy trening, aby aplikacja mogła go sprawdzić i zapisać jako podróż. Aplikacja sprawdza to tylko wtedy, gdy automatyczny import jest włączony, i tylko dla wybranych typów treningów. Wyłączenie typu zatrzymuje to dla tego typu, a podróże, które już masz, zostają.',
  },
  {
    kind: 'p',
    html: 'Dostęp możesz w każdej chwili zmienić lub cofnąć w aplikacji Zdrowie (Twój profil, potem Aplikacje) albo w Ustawieniach iOS, w sekcji Zdrowie, potem Dostęp do danych i urządzenia. Usunięcie podróży w Traceata nigdy niczego nie zmienia ani nie usuwa w Apple Health.',
  },
  { kind: 'h2', text: 'Mapy' },
  {
    kind: 'p',
    html: 'Obrazy map są wczytywane z Apple Maps i podlegają <a href="https://www.apple.com/legal/privacy/">polityce prywatności Apple</a>. Traceata nie wysyła Twoich nagranych śladów.',
  },
  { kind: 'h2', text: 'Dyktowanie, diagnostyka i zakupy' },
  {
    kind: 'p',
    html: 'Dyktowanie notatki korzysta z rozpoznawania mowy na Twoim iPhonie. Plik diagnostyczny, bez położenia i bez treści podróży, opuszcza Twojego iPhone’a tylko wtedy, gdy go wyślesz. Zakupy obsługuje Apple; nie otrzymujemy żadnych danych płatniczych.',
  },
  { kind: 'h2', text: 'Udostępnianie' },
  {
    kind: 'p',
    html: 'Eksport i arkusz udostępniania iOS działają tylko wtedy, gdy je stukniesz. Gdy coś udostępnisz, ta kopia podlega zasadom miejsca, do którego ją wysłano.',
  },
  { kind: 'h2', text: 'Ta strona internetowa' },
  {
    kind: 'p',
    html: 'Ta strona internetowa (nie aplikacja) używa Cloudflare Web Analytics do zliczania odwiedzin w ujęciu zbiorczym: które strony są oglądane, z jakiej strony przychodzą odwiedzający oraz kraj, przeglądarka i typ urządzenia. To narzędzie nie używa plików cookie, niczego nie zapisuje na Twoim urządzeniu, nie śledzi pojedynczych odwiedzających i nie podąża za Tobą po innych stronach. Aplikacja Traceata nie zawiera żadnej analityki.',
  },
  {
    kind: 'p',
    html: 'Jeśli wybierzesz język na tej stronie internetowej, zapiszemy ten wybór w pamięci lokalnej Twojej przeglądarki, aby następnym razem strony otwierały się w tym języku. Pozostaje on na Twoim urządzeniu i nigdy nie jest do nas wysyłany. Możesz go usunąć, czyszcząc w przeglądarce dane tej strony internetowej.',
  },
  {
    kind: 'p',
    html: 'Linki z tej strony do App Store mówią, na jakim rodzaju strony się znajdują, na przykład w narzędziu lub na blogu, a na stronach przetłumaczonych – w jakim języku jest strona. Nie mówią nic o Tobie. Apple pokazuje nam tylko sumy: ile pobrań rozpoczęło się z każdego rodzaju strony lub języka.',
  },
  {
    kind: 'p',
    html: '<a href="/tools/">Darmowe narzędzia</a> na tej stronie czytają Twoje pliki w przeglądarce. Pliki nigdy nie są wysyłane, przechowywane ani przekazywane nam czy komukolwiek innemu, a po zamknięciu strony nic nie zostaje. Aby narysować mapę, Twoja przeglądarka wczytuje kafelki mapy z OpenFreeMap, dostarczane przez Cloudflare. Te zapytania ujawniają Twój adres IP i oglądany obszar mapy, ale nie Twoje pliki. Narzędzie do lokalizacji zdjęć wczytuje kafelki mapy tylko wtedy, gdy otworzysz jego mapę. Narzędzie GPX na film rysuje mapę w filmie z tych samych kafelków; film powstaje na Twoim urządzeniu i nigdy nie jest wysyłany. Plakat podróży sam rysuje swoją mapę z granic wbudowanych w stronę, więc nie wczytuje kafelków mapy. Przeglądarka historii lokalizacji ustala na Twoim urządzeniu, gdzie mieszkasz, aby znaleźć podróże; nigdy tego nie pokazuje ani nie zapisuje w plikach. Jej mapa wczytuje kafelki tylko wtedy, gdy naciśniesz „Pokaż na mapie”. Kalkulator światła dziennego może użyć położenia Twojego urządzenia, jeśli o to poprosisz; położenie zostaje na Twoim urządzeniu. Jego mapa wczytuje kafelki tylko wtedy, gdy naciśniesz „Wybierz na mapie”.',
    id: 'map-tiles',
  },
  { kind: 'h2', text: 'Dzieci' },
  {
    kind: 'p',
    html: 'Aplikacja Traceata nie zbiera świadomie danych od nikogo, w tym od dzieci poniżej 13 roku życia, ponieważ w ogóle nie zbiera danych od nikogo.',
  },
  { kind: 'h2', text: 'Zmiany' },
  {
    kind: 'p',
    html: 'Jeśli ta polityka kiedykolwiek się zmieni, zaktualizowana wersja zostanie opublikowana tutaj z nową datą wejścia w życie. Biorąc pod uwagę konstrukcję aplikacji, każda zmiana polegałaby na opisaniu czegoś, co zaczęliśmy robić, i zostałaby opisana także w samej aplikacji.',
  },
  { kind: 'h2', text: 'Kontakt' },
  { kind: 'p', html: 'Pytania dotyczące tej polityki: <a href="mailto:support@traceata.com">support@traceata.com</a>' },
];

const copy: PrivacyCopy = {
  title: 'Polityka prywatności — Traceata',
  description: 'Traceata nie zbiera niczego. Pełna polityka prywatności aplikacji Traceata na iOS.',
  heading: 'Polityka prywatności Traceata',
  effective: '<b>Data wejścia w życie:</b> {date}',
  summary:
    'Traceata to prywatny dziennik podróży, który przechowuje Twoje podróże na urządzeniu. Nie mamy serwerów i niczego nie otrzymujemy. Niektóre funkcje wymagają Apple Maps lub OpenStreetMap, a ta strona mówi dokładnie, co jest do nich wysyłane.',
  blocks,
};

export default copy;
