import type { GpxTrimmerCopy } from './en';

const copy: GpxTrimmerCopy = {
  title: 'Ořezávač GPX: zkrať stopu a skryj svůj domov | Traceata',
  description:
    'Ořízni začátek a konec stopy GPX, skryj vše poblíž svého domova a odstraň časy. Zdarma v prohlížeči: soubor se nikdy nenahrává.',
  faqs: [
    {
      q: 'Nahrává se můj soubor GPX?',
      a: 'Ne. Ořezávač čte tvůj soubor v prohlížeči, přímo ve tvém zařízení. Nikdy se nenahrává, neukládá ani nikam neposílá a po zavření stránky z něj nic nezůstane. Jediné, co stránka stahuje, je mapový podklad z OpenFreeMap.',
    },
    {
      q: 'Zachová tepovou frekvenci a kadenci?',
      a: 'Ano, pokud nezapneš „Data senzorů a zařízení“. Tepová frekvence, kadence a další rozšíření zůstanou v každém ponechaném bodě přesně tak, jak byly zapsány.',
    },
    {
      q: 'Proč zóna soukromí není přesně kolem mého domova?',
      a: 'Střed zóny se náhodně trochu posune, o čtvrtinu až polovinu jejího poloměru, aby mezera ve stopě nemířila přímo na tvé dveře. Mapa ukazuje oblast, která bude skrytá.',
    },
    {
      q: 'Můžu oříznout plánovanou trasu?',
      a: 'Zatím ne. Ořezávač zkracuje zaznamenané stopy a plánované trasy v souboru ponechá tak, jak jsou.',
    },
    {
      q: 'Přijmou oříznutý soubor jiné aplikace?',
      a: 'Oříznutý soubor je standardní soubor GPX 1.1 a zachovává jmenné prostory a rozšíření originálu. Neslibujeme, jak ho přečte jiná služba.',
    },
    {
      q: 'Jak velký soubor otevře?',
      a: 'Až 100 MB, stejný limit jako v aplikaci Traceata. Jednodenní túra se otevře hned; soubory s body za několik týdnů můžou v telefonu trvat pár sekund.',
    },
  ],
  og: {
    title: 'Ořezávač GPX: zkrať stopu a skryj, kde bydlíš',
    description:
      'Přetáhni soubor GPX, ořízni jeho začátek a konec, skryj svůj domov a stáhni čistou kopii. Všechno se děje ve tvém prohlížeči.',
  },
  tool: { name: 'Ořezávač GPX od Traceata', requirements: 'Pro mapu je potřeba prohlížeč s WebGL' },
  steps: [
    { title: 'Vyber soubor.', body: 'Přetáhni soubor .gpx do pole výše, nebo ho vyber.' },
    {
      title: 'Zvol, co ponechat.',
      body: 'Posuň „Ponechat od“ a „do“. Mapa zlatě ukazuje, co zůstane.',
    },
    {
      title: 'Skryj svá místa.',
      body: 'Zapni zónu soukromí na začátku nebo na konci. Vše poblíž se odstraní, i když tam stopa později projde znovu.',
    },
    {
      title: 'Použij a stáhni.',
      body: 'Použij oříznutí, zkontroluj čísla a pak klepni na „Stáhnout GPX“. Tvůj původní soubor se nezmění.',
    },
  ],
  privacy: [
    'Ořezávač čte tvůj soubor v prohlížeči. Nikdy se nenahrává, neukládá ani nikam neposílá.',
    'Zóny soukromí se náhodně trochu posunou, aby mezera ve stopě neukazovala na jejich střed.',
    'Pro vykreslení mapy načítá tvůj prohlížeč mapové dlaždice z <a href="https://openfreemap.org/">OpenFreeMap</a>. Server dlaždic vidí, na jakou oblast se díváš, nikdy ale tvůj soubor.',
  ],
  app: {
    heading: 'Zaznamenávej cesty, které zůstanou soukromé',
    body: 'Traceata, naše aplikace pro iPhone, uchovává každou cestu ve tvém zařízení: žádný účet, žádná kopie v cloudu. Importuje soubory GPX, KML a FIT a o tom, co sdílíš, rozhoduješ ty.',
  },
  kicker: 'Bezplatný ořezávač GPX',
  heading: 'Ořízni stopu GPX a skryj, kde bydlíš.',
  dek: 'Zkrať začátek a konec stopy, skryj vše poblíž svého domova a stáhni si čisté GPX ke sdílení. Soubor se čte tady v prohlížeči a nikdy neopustí tvé zařízení.',
  toolLabel: 'Ořezávač GPX',
  howToHeading: 'Jak oříznout soubor GPX',
  dropTitle: 'Přetáhni sem soubor GPX k oříznutí',
  dropButton: 'Vybrat soubor GPX',
};

export default copy;
