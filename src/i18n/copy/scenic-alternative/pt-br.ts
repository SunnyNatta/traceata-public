// Words of the "Scenic alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { ScenicAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Existe uma alternativa ao Scenic sem conta?',
    a: 'O Traceata grava seus passeios de moto sem conta nenhuma. Ele não tem servidores, então seus passeios, fotos e rotas ficam no seu iPhone.',
  },
  {
    q: 'Posso importar e exportar GPX sem assinatura?',
    a: 'Sim. No Traceata, importar arquivos GPX, KML e FIT e exportar seus passeios como GPX, KML ou FIT é grátis. O Scenic lista a importação e a exportação GPX como recursos do Scenic Premium.',
  },
  {
    q: 'Posso levar meus passeios e rotas do Scenic para o Traceata?',
    a: 'Sim, como arquivos GPX. Exporte-os do Scenic, o que exige o Scenic Premium, e depois importe os passeios no Traceata pela aba Viagens. Uma rota que você planejou pode entrar como um plano, pronta para seguir.',
  },
  {
    q: 'O Traceata encontra estradas sinuosas como o Scenic?',
    a: 'Não. O Traceata monta a rota entre as paradas que você define com o Apple Maps e pode segui-la curva a curva enquanto você grava. Ele não tem rotas por curvas ou por paisagem nem um banco de rotas públicas. O Scenic tem as duas coisas.',
  },
  {
    q: 'Posso fazer um vídeo do meu passeio?',
    a: 'Sim. Qualquer passeio pode virar um vídeo curto em que a rota se desenha sozinha e suas fotos aparecem onde você as tirou, feito no seu iPhone. Um vídeo grátis é vertical, tem 15 segundos e 1080p; o desbloqueio adiciona outros formatos, até 60 segundos e 4K.',
  },
  {
    q: 'Ele continua gravando por trás do meu app de navegação?',
    a: 'Sim. Toque em Gravar e guarde o celular. O Traceata continua gravando em segundo plano, mesmo com outro app na tela, e mostra seu passeio na Tela Bloqueada e na Dynamic Island.',
  },
  {
    q: 'O Traceata é pago?',
    a: 'Você pode manter até 5 passeios e 5 rotas planejadas grátis, para sempre. Um único pagamento desbloqueia passeios, rotas e vídeos completos ilimitados. Sem assinatura.',
  },
];

const copy: ScenicAlternativeCopy = {
  title: 'Alternativa ao Scenic: registro privado, sem conta | Traceata',
  description:
    'Procurando uma alternativa ao Scenic? O Traceata grava seus passeios de moto no iPhone, com importação e exportação GPX grátis e vídeos. Sem conta.',
  og: {
    title: 'Uma alternativa privada ao Scenic: seus passeios, guardados no seu iPhone',
    description:
      'Grave passeios sem conta. Importação e exportação GPX grátis, e vídeos do passeio com suas fotos, feitos no seu iPhone.',
  },
  kicker: 'Alternativa ao Scenic',
  h1: 'Uma alternativa privada ao Scenic para registrar seus passeios.',
  dek: 'O Traceata grava seus passeios de moto e guarda cada um como uma página para reler: a rota, suas fotos onde você as tirou e os números. Não há conta, a importação e a exportação GPX são grátis, e tudo fica no seu iPhone.',
  checked: 'dezembro de 2026',
  strengths: [
    'Geração de rotas por curvas e por paisagem, e voltas aleatórias (Scenic Premium).',
    'Um banco de rotas públicas compartilhadas por outros motociclistas.',
    'Mapas offline, alertas de radar e avisos de interdições e incidentes nas estradas (Scenic Premium).',
    'Apple CarPlay e um app para Android.',
  ],
  rows: [
    {
      label: 'Conta',
      other: 'Uma conta Scenic, criada no app; seus dados ficam no banco de dados do Scenic',
      traceata: 'Nenhuma, nunca',
    },
    {
      label: 'Dados vinculados a você (detalhes de privacidade da App Store)',
      other: 'Localização precisa, e-mail, seu conteúdo, ID de usuário e dados de uso',
      traceata: 'Nenhum: o Traceata não tem servidores e não coleta nada',
    },
    {
      label: 'Dados usados para rastrear você (detalhes de privacidade da App Store)',
      other: 'Identificadores',
      traceata: 'Nenhum',
    },
    {
      label: 'Importação e exportação GPX',
      other: 'Scenic Premium',
      traceata: 'Grátis: GPX, KML e FIT',
    },
    {
      label: 'Seguir uma rota planejada',
      other: 'Seguir a linha, grátis; curva a curva com o Scenic Premium',
      traceata: 'Curva a curva; 5 rotas planejadas grátis',
    },
    {
      label: 'Suas fotos',
      other: 'Adicione fotos durante seus passeios',
      traceata: 'As fotos da sua biblioteca aparecem sozinhas na rota e podem virar um vídeo do passeio',
    },
    {
      label: 'Preço',
      other: 'Grátis, com uma assinatura Scenic Premium',
      traceata: 'Mantenha 5 passeios grátis ou pague uma vez',
    },
  ],
  moveSteps: [
    '<b>Exporte do Scenic.</b> Exporte seus passeios gravados e suas rotas planejadas como GPX. A página premium do Scenic lista a exportação como um recurso do Scenic Premium.',
    '<b>Importe seus passeios.</b> No Traceata, toque em Importar na aba Viagens e escolha os arquivos, ou abra-os pelo app Arquivos, pelo Mail ou pelo AirDrop. Cada passeio vira uma viagem, e as fotos que você tirou durante ele entram nela, no mapa. <a href="/blog/import-gpx-fit-apple-health/">Mais sobre importações</a>.',
    '<b>Traga suas rotas também.</b> Na aba Planos, escolha Importar uma rota. Ela fica pronta para seguir curva a curva no seu próximo passeio.',
  ],
  faqs,
  sources: [
    {
      label: 'Scenic Premium: recursos grátis e premium',
      url: 'https://scenic.app/premium/',
    },
    {
      label: 'Scenic Motorcycle Navigation na App Store, incluindo a Privacidade do app',
      url: 'https://apps.apple.com/app/id1089668246',
    },
    {
      label: 'Política de privacidade do Scenic',
      url: 'https://scenic.app/privacy-policy',
    },
    {
      label: 'Login no app web do Scenic (“Create one in the Scenic mobile app”)',
      url: 'https://scenicapp.space',
    },
  ],
  features: {
    riders: {
      alt: 'Gravando à noite: um mapa 3D com um banner de navegação, a hora de chegada e os botões Pausar e Adicionar nota',
      heading: 'Feito para ir com você na estrada',
      paragraphs: [
        'Escolha Viagem de moto ou Motociclismo de aventura (ADV), toque em Gravar e guarde o celular. O Traceata continua por trás do seu app de navegação, com o passeio na Tela Bloqueada e na Dynamic Island. Planeje um dia de estrada definindo suas paradas: o Traceata monta a rota pelas estradas com o Apple Maps e, depois que ela é criada, segui-la funciona offline.',
      ],
      more: 'Viajando por uma semana? <a href="/blog/multi-day-adventure/">Grave a viagem inteira como uma só aventura →</a>',
    },
    rideVideo: {
      alt: 'Fotos selecionadas para um vídeo da viagem, escolhidas para você, com a dica Toque para remover, mantenha pressionado para ver',
      heading: 'Seu passeio em vídeo, com suas fotos',
      paragraphs: [
        'Em casa, transforme o passeio em um filme curto: a rota se desenha sozinha no mapa e as fotos que você tirou pelo caminho aparecem onde você parou. O Traceata escolhe as fotos e gera o vídeo no seu iPhone, sem upload. <a href="/trip-video/">Como funcionam os vídeos da viagem →</a>',
      ],
    },
  },
};

export default copy;
