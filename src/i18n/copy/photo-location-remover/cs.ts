import type { PhotoLocationRemoverCopy } from './en';

const copy: PhotoLocationRemoverCopy = {
  title: 'Odstranění polohy z fotek, zdarma a soukromě | Traceata',
  description:
    'Podívej se, které fotky prozrazují, kde vznikly, a před sdílením z nich odstraň polohu GPS. V prohlížeči: fotky se nikdy nenahrávají.',
  faqs: [
    {
      q: 'Nahrávají se moje fotky?',
      a: 'Ne. Nástroj čte tvé fotky v prohlížeči, přímo ve tvém zařízení. Nikdy se nenahrávají, neukládají ani nikam neposílají a po zavření stránky z nich nic nezůstane. Jediné, co stránka může stáhnout, je mapový podklad, a to jen když otevřeš mapu.',
    },
    {
      q: 'Sníží odstranění polohy kvalitu?',
      a: 'Ne. Obrázek se zkopíruje přesně tak, jak je, bajt po bajtu. Nic se znovu nedekóduje ani nekomprimuje, takže vyčištěná kopie vypadá stejně jako originál. Odstraní se jen skrytá data kolem obrázku.',
    },
    {
      q: 'Neodstraní polohu stejně Instagram, WhatsApp a další?',
      a: 'Některé ano a některé ne, a může se to změnit. Fotky poslané jako soubory či dokumenty, e-mailem nebo jako odkaz na složku v cloudu polohu obvykle zachovají. V případě pochybností si nejdřív udělej kopii tady.',
    },
    {
      q: 'Mají fotky, které vyberu v iPhonu, pořád polohu?',
      a: 'Záleží na tvém iPhonu a verzi iOS a na tom, jestli vybíráš z knihovny Fotky, nebo z aplikace Soubory. Přidej jednu fotku a podívej se do seznamu: pokud u ní je štítek Poloha, fotka své místo stále nese. Pokud nástroj hlásí, že fotky HEIC neumí přečíst, exportuj fotku nejdřív jako JPEG (Nastavení › Fotoaparát › Formáty › Nejkompatibilnější).',
    },
    {
      q: 'Umí přečíst fotky HEIC?',
      a: 'Zatím ne. Zatím jsou podporované jen fotky JPEG. V iPhonu nastavíš ukládání nových fotek jako JPEG v Nastavení › Fotoaparát › Formáty › Nejkompatibilnější a sdílení z aplikace Fotky umí JPEG exportovat.',
    },
    {
      q: 'Co dalšího je ve skrytých datech fotky?',
      a: 'Datum a čas, fotoaparát a objektiv, nastavení expozice a často malý náhled. Některé aplikace přidají popis, název města nebo místa a poznámku o softwaru. Zvol „Všechna skrytá data“ a odstraní se všechno; obrázek, jeho barevný profil a orientace zůstanou.',
    },
  ],
  og: {
    title: 'Zjisti, kde tvé fotky vznikly, a odstraň to',
    description:
      'Zkontroluj, jestli tvé fotky neskrývají polohu, a vytvoř kopie bez ní. Všechno se děje v prohlížeči: fotky nikdy neopustí tvé zařízení.',
  },
  tool: {
    name: 'Odstranění polohy z fotek od Traceata',
  },
  steps: [
    { title: 'Přidej fotky.', body: 'Přetáhni fotky JPEG do pole výše, nebo je vyber.' },
    {
      title: 'Podívej se, které tě prozrazují.',
      body: 'Fotky s polohou jsou v seznamu první. Otevři mapu a uvidíš místa.',
    },
    {
      title: 'Zvol, co odstranit.',
      body: '„Jen polohu“ zachová datum a fotoaparát; „Všechna skrytá data“ odstraní všechno.',
    },
    {
      title: 'Stáhni kopie.',
      body: 'Tvé originály se nezmění. V iPhonu vrátí „Uložit nebo sdílet“ kopie zpátky do Fotek.',
    },
  ],
  privacy: [
    'Tvé fotky se čtou v prohlížeči. Nikdy se nenahrávají, neukládají ani nikam neposílají.',
    'Obrázky se kopírují přesně: nic se znovu nekomprimuje, takže kvalita neklesne.',
    'Mapa je vypnutá, dokud ji neotevřeš. Pak tvůj prohlížeč načte mapové dlaždice z <a href="https://openfreemap.org/">OpenFreeMap</a> pro místa, kde fotky vznikly. Server dlaždic vidí tyto oblasti, nikdy ale tvé fotky.',
  ],
  app: {
    heading: 'Fotky na trase, v soukromí',
    body: 'Traceata, naše aplikace pro iPhone, umístí fotky z cesty na trasu každé cesty a uchová je v telefonu. Nic se nenahrává a o tom, co sdílíš, rozhoduješ ty.',
  },
  kicker: 'Bezplatné odstranění polohy z fotek',
  heading: 'Zjisti, kde fotka vznikla, a odstraň to.',
  dek: 'Telefony zapisují místo do každé fotky. Než fotky zveřejníš nebo pošleš, zkontroluj je a vytvoř kopie bez polohy. Fotky se čtou tady v prohlížeči a nikdy neopustí tvé zařízení.',
  toolLabel: 'Odstranění polohy z fotek',
  howToHeading: 'Jak odstranit polohu z fotek',
  reference: 'Chceš polohu naopak přidat? <a href="/geotag-photos/">Přidej k fotkám polohu ze stopy GPX</a>.',
};

export default copy;
