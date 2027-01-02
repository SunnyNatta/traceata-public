import type { PolicyBlock, PrivacyCopy } from './en';

const blocks: PolicyBlock[] = [
  { kind: 'h2', text: 'Nic neshromažďujeme' },
  {
    kind: 'p',
    html: 'Aplikace Traceata nemá žádné účty, žádné servery, žádnou analytiku a žádnou reklamu. Žádná tvá data z aplikace nepřijímáme, neukládáme ani nezpracováváme. Není co prolomit, prodat ani vydat na soudní příkaz. Prostě je nemáme.',
  },
  { kind: 'h2', text: 'Co zůstává v tvém iPhonu' },
  {
    kind: 'p',
    html: 'Tvé zaznamenané stopy, poznámky a názvy cest, uložená místa, cesty importované z Apple Health a nastavení aplikace jsou uložené jen v tvém zařízení, v soukromém úložišti aplikace.',
  },
  {
    kind: 'p',
    html: 'Traceata tvé fotky a videa nekopíruje, neimportuje ani neukládá. S tvým svolením používá framework Fotky od Applu, aby ukázala fotky a videa pořízené v časovém rozmezí cesty a aby v knihovně hledala dřívější cesty. Popisky, které v Traceata napíšeš, se zapisují k těmto fotkám. Zůstávají v knihovně Fotky: Traceata je čte v tvém zařízení a nikdy je nenahrává. Aby položku mohla zobrazit, může ji stáhnout z tvých vlastních Fotek na iCloudu.',
  },
  {
    kind: 'p',
    html: 'Pokud zálohuješ iPhone na iCloud nebo do počítače, data aplikace jsou v té záloze stejně jako data kterékoli jiné aplikace. Ta záloha je tvoje, šifrovaná, mezi tebou a Applem. My ji nikdy nevidíme.',
  },
  { kind: 'h2', text: 'Poloha, pohyb a oznámení' },
  {
    kind: 'p',
    html: '<b>Poloha.</b> Traceata používá tvou polohu k záznamu cest a k zobrazení, kde na mapě jsi. Během záznamu cesty zaznamenává dál i na pozadí. Když nastavíš polohu na Vždy, záznam spolehlivěji pokračuje i se zavřenou aplikací, a Vícedenní dobrodružství to potřebuje, protože zaznamenává celé dny. Tvé cesty jsou uložené jen v tvém iPhonu a nikdy se nám neposílají. Některé funkce posílají polohy Applu nebo OpenStreetMap: viz <a href="#what-leaves">Co opouští tvůj iPhone</a>.',
  },
  {
    kind: 'p',
    html: '<b>Pohyb a kondice.</b> Traceata používá údaje o pohybu, aby poznala, kdy stojíš na místě, takže Vícedenní dobrodružství může přestat používat polohu a šetřit baterii, a čte barometr k záznamu nadmořské výšky. Údaje o pohybu zůstávají v tvém iPhonu a nikam se neposílají.',
  },
  {
    kind: 'p',
    html: '<b>Oznámení.</b> Připomínky, například večerní ohlášení během Vícedenního dobrodružství, plánuje aplikace v tvém iPhonu. Neexistuje žádný server pro push oznámení a k jejich odeslání nic o tvé cestě neopouští tvé zařízení.',
  },
  { kind: 'h2', text: 'Co opouští tvůj iPhone', id: 'what-leaves' },
  {
    kind: 'p',
    html: 'Traceata nemá žádné servery, takže nic z toho nepřichází k nám. Tyto požadavky jdou z tvého iPhonu přímo k uvedené službě, která také vidí tvou IP adresu, jako každý server.',
  },
  {
    kind: 'ul',
    items: [
      '<b>Názvy míst.</b> Aby mohla pojmenovat tvé cesty a místa na nich, včetně cest importovaných ze souborů nebo z Apple Health, posílá Traceata souřadnici <a href="https://www.apple.com/legal/privacy/">Applu</a>. Děje se to u názvů cest, příběhu cesty a Deníku, PDF, výprav, pohlednic a plánů.',
      '<b>Cesty z tvých fotek.</b> Od verze 1.5.0 umí Traceata najít dřívější cesty podle toho, kdy a kde byly tvé fotky pořízeny. Hledání probíhá v tvém iPhonu. K pojmenování nalezené cesty a jejích míst posílá jejich souřadnice <a href="https://www.apple.com/legal/privacy/">Applu</a>. Tvé fotky se neposílají.',
      '<b>Plánování, hledání a přepočet trasy.</b> Při tvorbě trasy se její body posílají do <a href="https://www.apple.com/legal/privacy/">Apple Maps</a>. Při hledání místa se posílají hledaná slova a oblast mapy. Když sejdeš ze sledované trasy a vytvoří se nová cesta zpět, posílá se i tvá poloha a bod na trase.',
      '<b>Značky STOP.</b> Když sleduješ silniční nebo cyklistickou trasu, Traceata se přes overpass-api.de ptá <a href="https://osmfoundation.org/wiki/Privacy_Policy">OpenStreetMap</a> na značky STOP ve čtvercích mapy (asi 2 km), kterými trasa prochází. Neposílá tvou polohu, trasu ani cesty, ale čtverce zhruba ukazují, kudy trasa vede. Služba vidí také verzi aplikace. Čtverce se uchovávají v tvém iPhonu 30 dní. Data o značkách STOP © přispěvatelé OpenStreetMap.',
      '<b>Mapy.</b> Zobrazení mapy nebo její vykreslení do videa, obrázku či PDF načítá mapové podklady z <a href="https://www.apple.com/legal/privacy/">Apple Maps</a>, takže Apple vidí danou oblast.',
    ],
  },
  { kind: 'h2', text: 'Fotky' },
  {
    kind: 'p',
    html: 'S tvým svolením čte Traceata fotky v knihovně Fotky v tvém iPhonu: aby je přiřadila k časovému rozmezí cesty a aby v knihovně hledala dřívější cesty podle toho, kdy a kde byly pořízeny. Když napíšeš popisek, Traceata ho zapíše k té fotce. Aby mohla zobrazit položku uloženou ve Fotkách na iCloudu, může ji stáhnout z tvého vlastního iCloudu. Fotky se do aplikace nekopírují a Traceata je nikdy nenahrává.',
  },
  { kind: 'h2', text: 'Apple Health' },
  {
    kind: 'p',
    html: 'Pokud se rozhodneš importovat z Apple Health, Traceata požádá o přístup pouze pro čtení k tvým tréninkům a jejich trasám GPS. U každého tréninku čte typ, datum, dobu trvání, vzdálenost a trasu, aby šlo tréninky zobrazit v seznamu a ty, které mají trasu, uložit jako cesty. Tréninky bez trasy GPS se neukládají. Traceata do Apple Health nikdy nic nezapisuje.',
  },
  {
    kind: 'p',
    html: 'Cesta uložená z tréninku je uložená jen v tvém iPhonu, jako každá jiná cesta. Tvá data ze Zdraví se nám nikdy neposílají, neprodávají ani nepoužívají k reklamě. Jako u každé cesty se u cesty uložené z tréninku může poslat souřadnice Applu, aby ji pojmenoval. Traceata nemá žádné servery.',
  },
  {
    kind: 'p',
    html: 'Automatický import je volitelný a je vypnutý, dokud ho nezapneš, vždy pro jeden typ tréninku. Dřívější tréninky se importují, jen pokud to zvolíš při zapnutí daného typu. Po zapnutí může iOS Traceata probudit na pozadí, když se zaznamená nový trénink, aby ho aplikace mohla najít a uložit jako cestu. Kontroluje jen tehdy, když je automatický import zapnutý, a jen pro vybrané typy tréninků. Vypnutím typu se to pro daný typ zastaví a cesty, které už máš, zůstanou.',
  },
  {
    kind: 'p',
    html: 'Přístup můžeš kdykoli změnit nebo odvolat v aplikaci Zdraví (tvůj profil, pak Aplikace) nebo v Nastavení iOS, pak Zdraví, pak Přístup k datům a zařízení. Smazání cesty v Traceata nikdy nic nezmění ani nesmaže v Apple Health.',
  },
  { kind: 'h2', text: 'Mapy' },
  {
    kind: 'p',
    html: 'Mapové podklady se načítají z Apple Maps a řídí se <a href="https://www.apple.com/legal/privacy/">zásadami ochrany soukromí společnosti Apple</a>. Traceata tvé zaznamenané stopy nenahrává.',
  },
  { kind: 'h2', text: 'Diktování, diagnostika a nákupy' },
  {
    kind: 'p',
    html: 'Diktování poznámky využívá rozpoznávání řeči v tvém iPhonu. Diagnostický soubor, bez poloh a obsahu cest, opustí tvůj iPhone, jen když ho odešleš. Nákupy vyřizuje Apple; žádné platební údaje nedostáváme.',
  },
  { kind: 'h2', text: 'Sdílení' },
  {
    kind: 'p',
    html: 'Exporty a nabídka sdílení v iOS proběhnou, jen když na ně klepneš. Jakmile něco nasdílíš, na tu kopii se vztahují pravidla místa, kam ji nasdílíš.',
  },
  { kind: 'h2', text: 'Tento web' },
  {
    kind: 'p',
    html: 'Tento web (ne aplikace) používá Cloudflare Web Analytics k souhrnnému počítání návštěv: které stránky se zobrazují, odkazující web a země, prohlížeč a typ zařízení. Tento nástroj nepoužívá žádné cookies, nic neukládá do tvého zařízení a nesleduje jednotlivé návštěvníky ani tě mezi weby. Aplikace Traceata neobsahuje žádnou analytiku.',
  },
  {
    kind: 'p',
    html: 'Když si na tomto webu vybereš jazyk, uložíme tuto volbu do místního úložiště tvého prohlížeče, aby se stránky příště otevřely v tomto jazyce. Zůstává ve tvém zařízení a nikdy se nám neodesílá. Odstraníš ji vymazáním dat tohoto webu v prohlížeči.',
  },
  {
    kind: 'p',
    html: 'Odkazy z tohoto webu do App Storu uvádějí, na jakém druhu stránky jsou, například u nástroje nebo na blogu, a na přeložených stránkách jazyk stránky. Neříkají nic o tobě. Apple nám ukazuje jen souhrny: kolik stažení začalo z každého druhu stránky nebo jazyka.',
  },
  {
    kind: 'p',
    html: '<a href="/tools/">Nástroje zdarma</a> na tomto webu čtou tvé soubory v prohlížeči. Soubory se nikdy nenahrávají, neukládají ani neposílají nám ani nikomu jinému a po zavření stránky se nic neuchovává. K vykreslení mapy načítá tvůj prohlížeč mapové dlaždice z OpenFreeMap, které se doručují přes Cloudflare. Tyto požadavky ukazují tvou IP adresu a oblast mapy, kterou si prohlížíš, ale ne tvé soubory. Nástroj pro polohu fotek načítá mapové dlaždice, jen když otevřeš jeho mapu. Nástroj GPX na video kreslí mapu do videa ze stejných dlaždic; video vzniká v tvém zařízení a nikdy se nenahrává. Cestovní plakát kreslí svou mapu sám z hranic zabudovaných do stránky, takže nenačítá žádné mapové dlaždice. Prohlížeč historie polohy zjistí v tvém zařízení, kde bydlíš, aby našel cesty; nikdy to neukazuje ani nevkládá do souborů. Jeho mapa načítá dlaždice, jen když stiskneš Zobrazit na mapě. Kalkulačka denního světla může použít polohu tvého zařízení, pokud o to požádáš; poloha zůstává v tvém zařízení. Její mapa načítá dlaždice, jen když stiskneš Vybrat na mapě.',
    id: 'map-tiles',
  },
  { kind: 'h2', text: 'Děti' },
  {
    kind: 'p',
    html: 'Aplikace Traceata vědomě neshromažďuje data od nikoho, včetně dětí mladších 13 let, protože neshromažďuje data vůbec od nikoho.',
  },
  { kind: 'h2', text: 'Změny' },
  {
    kind: 'p',
    html: 'Pokud se tyto zásady někdy změní, aktualizovaná verze bude zveřejněna zde s novým datem účinnosti. Vzhledem k tomu, jak je aplikace navržená, by jakákoli změna popisovala něco, s čím jsme začali, a to by bylo popsáno i přímo v aplikaci.',
  },
  { kind: 'h2', text: 'Kontakt' },
  { kind: 'p', html: 'Otázky k těmto zásadám: <a href="mailto:support@traceata.com">support@traceata.com</a>' },
];

const copy: PrivacyCopy = {
  title: 'Zásady ochrany soukromí — Traceata',
  description: 'Traceata nic neshromažďuje. Úplné zásady ochrany soukromí aplikace Traceata pro iOS.',
  heading: 'Zásady ochrany soukromí Traceata',
  effective: '<b>Datum účinnosti:</b> {date}',
  summary:
    'Traceata je soukromý cestovní deník, který uchovává tvé cesty v tvém zařízení. Nemáme žádné servery a nic nedostáváme. Některé funkce potřebují Apple Maps nebo OpenStreetMap a tato stránka přesně uvádí, co se jim posílá.',
  blocks,
};

export default copy;
