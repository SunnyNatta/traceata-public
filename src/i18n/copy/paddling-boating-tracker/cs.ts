import type { Faq } from '../../../site';
import type { PaddlingBoatingTrackerCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Můžu v iPhonu zaznamenat výlet na paddleboardu, kajaku nebo kánoi?',
    a: 'Ano. V Traceata vyber „Paddleboard (SUP)“, „Kajak“ nebo „Kanoistika“ a klepni na „Záznam“. Tvá trasa na vodě se uloží se vzdáleností, časem a rychlostí a fotky z cesty se objeví na mapě tam, kde vznikly. Účet není potřeba.',
  },
  {
    q: 'Funguje to s telefonem ve vodotěsném vaku?',
    a: 'Ano. Traceata zaznamenává na pozadí se zhasnutým displejem, takže telefon může celou dobu zůstat ve vodotěsném vaku nebo pouzdru. Vytáhni ho, když chceš fotit.',
  },
  {
    q: 'Ukazuje uzly a námořní míle?',
    a: 'Jachtink a Jachting ukazují rychlost v uzlech a vzdálenost v námořních mílích. Pádlování a ostatní vodní aktivity používají kilometry nebo míle, podle toho, co preferuješ.',
    link: { href: '/pace-speed-converter/', label: 'Převést uzly na km/h' },
  },
  {
    q: 'Můžu zaznamenat plavbu lodí jako pasažér?',
    a: 'Ano. Zaznamenej jakoukoli plavbu, přejezd trajektem, výlet za velrybami nebo plavbu po řece, a cestou foť a piš poznámky. Pokud žádná aktivita nesedí, vytvoř si vlastní, třeba „Trajekt“, s vodním typem.',
  },
  {
    q: 'Jaké vodní aktivity jsou k dispozici?',
    a: 'Paddleboard (SUP), Kajak, Kanoistika, Pádlové sporty, Veslování, Rafting, Jachtink, Jachting, Motorový člun, Vodní skútr, Rybaření, Windsurfing, Kiteboarding / kitesurfing, Surfování, Plavání, Potápění a Vodní sporty. Vlastních si můžeš vytvořit, kolik chceš.',
  },
  {
    q: 'Můžu z výletu udělat video?',
    a: 'Ano. Trasa se sama kreslí přes vodu a fotky vyskakují tam, kde vznikly, a to přímo v iPhonu.',
  },
  {
    q: 'Je to zdarma?',
    a: 'Až 5 cest si můžeš nechat zdarma, navždy. Jednorázová platba odemkne neomezené cesty a plná videa. Žádné předplatné.',
  },
];

const copy: PaddlingBoatingTrackerCopy = {
  heroAlt:
    'Stránka cesty v Traceata: 5,4 km dlouhý okruh na paddleboardu po Bonnie Lake se třemi fotkami připnutými na trase na vodě',
  title: 'Záznam SUP, kajaku a plaveb lodí pro iPhone | Traceata',
  description:
    'Zaznamenávej v iPhonu SUP, kajak, kánoi, jachting i plavby lodí: trasa na vodě, fotky tam, kde vznikly, a video ke sdílení. Bez účtu.',
  og: {
    title: 'Záznam SUP, kajaku a plaveb lodí pro iPhone',
    description:
      'Tvá trasa na vodě s fotkami tam, kde vznikly. Pádlování, jachting, motorový člun, nebo jen jako pasažér. Bez účtu.',
  },
  kicker: 'Na vodě',
  h1: 'Tvé pádlování, plachtění nebo plavba lodí na mapě s fotkami.',
  dek: 'SUP, kajak, kánoe, plachetnice, motorový člun nebo trajekt, na kterém se jen vezeš. Traceata zaznamená tvou trasu na vodě, rozmístí fotky tam, kde vznikly, a všechno nechá v tvém iPhonu. Bez účtu.',
  activitiesIntro:
    'Traceata má aktivity pro vodu. Vyber jednu na kartě Záznam; určuje, jak podrobně se tě sleduje a jaké jednotky vidíš.',
  activities: [
    {
      name: 'Pádlování',
      detail:
        'Paddleboard (SUP), Kajak, Kanoistika, Veslování, Rafting a Pádlové sporty pro jakékoli jiné pádlové plavidlo.',
    },
    {
      name: 'Pod plachtami a na motor',
      detail: 'Jachtink a Jachting v uzlech a námořních mílích, Motorový člun, Vodní skútr a Rybaření.',
    },
    {
      name: 'Na vlnách i pod nimi',
      detail:
        'Windsurfing, Kiteboarding / kitesurfing, Surfování, Plavání, Potápění a Vodní sporty pro všechno ostatní.',
    },
    {
      name: 'Vlastní',
      detail: 'trajekt, loď na kanálu, plavba po řece: vytvoř si aktivitu s vodním typem, kolik chceš.',
    },
  ],
  stepsHeading: 'Jak probíhá výlet na vodě',
  steps: [
    '<b>Vyber aktivitu a klepni na „Záznam“</b> na břehu nebo v přístavu. Nastav polohu na „Vždy“.',
    '<b>Dej telefon pryč.</b> Vodotěsný vak nebo pouzdro stačí: Traceata zaznamenává se zhasnutým displejem.',
    '<b>Foť, když zastavíš.</b> Jakoukoli aplikací fotoaparátu. Přidej poznámku a připni pláž, tuleně nebo místo na oběd.',
    '<b>Zpátky na souši klepni na „Ukončit“.</b> Tvá trasa na vodě se uloží se vzdáleností, časem a rychlostí a s fotkami tam, kde vznikly.',
  ],
  faqs,
  related: [
    { href: '/trip-video/', title: 'Videa z cest', text: 'Tvá trasa a fotky jako krátký film.' },
    {
      href: '/blog/multi-day-adventure/',
      title: 'Vícedenní cesty',
      text: 'Týden přeskakování mezi ostrovy jako jedna cesta.',
    },
    { href: '/private-trip-journal/', title: 'Soukromý cestovní deník', text: 'Každá cesta jen v tvém telefonu.' },
  ],
  activityTypes: {
    alt: 'Výběr aktivit v Traceata s aktivitami kategorie Voda a plavidla',
    heading: 'Aktivita pro každou cestu na vodu',
    body: 'Každá aktivita určuje, jak podrobně se tě sleduje a kdy se zastavení počítá jako pauza. Jachtink a Jachting počítají v uzlech a námořních mílích. Chybí ti ta tvoje? Vytvoř si ji s vlastním názvem, ikonou a barvou.',
  },
  shore: {
    alt: 'Výlet na paddleboardu po Bonnie Lake v Traceata posunutý k fotkám: tyrkysový paddleboard na vodě a borový břeh jezera nad údaji 5,4 km a čas v pohybu 1:31:23',
    heading: 'Zpátky na břehu: výlet a jeho fotky',
    body: 'Tento okruh po Bonnie Lake přišel z Apple Health jako trénink Pádlové sporty. Fotky z jezera jsou na trase a cesta si drží vzdálenost i čas v pohybu. Záznam přímo v Traceata funguje stejně, s jakoukoli vodní aktivitou.',
  },
  custom: {
    alt: 'Vytváření aktivity v Traceata: název Island ferries, popis a otevřená nabídka Typ se sedmi typy',
    heading: 'Vlastní aktivity, kolik chceš',
    body: 'Vytvoř si „Trajekt“, „Loď na kanálu“ nebo „Dračí loď“: dej jí název, popis, ikonu a barvu a vyber typ Voda a plavidla, aby zaznamenávala jako ostatní vodní aktivity. Pak z cesty udělej <a href="/trip-video/">video s tvými fotkami</a>.',
  },
};

export default copy;
