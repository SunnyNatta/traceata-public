import type { Faq } from '../../../site';
import type { RoadTripTrackerCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Qual é um bom app para registrar viagens de carro no iPhone?',
    a: 'O Traceata grava sua viagem de carro e a guarda como uma página de diário: a rota no mapa, as fotos que você tirou onde as tirou, suas notas e quanto você rodou. Ele não precisa de conta e guarda tudo no seu iPhone.',
  },
  {
    q: 'Como gravo uma viagem de carro de vários dias?',
    a: 'Escolha Aventura de vários dias e toque em Gravar na primeira manhã. Ela grava a viagem inteira como uma só, de cidade em cidade, gastando cerca de 5% de bateria por dia enquanto você fica parado, e cerca de 15% num dia inteiro ao volante. Toque em Finalizar na última noite.',
  },
  {
    q: 'E um dia de estrada com todos os detalhes?',
    a: 'Escolha Viagem de carro / overland. O GPS fica totalmente ligado de Gravar a Finalizar, para que a linha acompanhe cada curva da estrada.',
  },
  {
    q: 'Minhas fotos vão aparecer no mapa?',
    a: 'Sim. As fotos que você tira com qualquer app de câmera aparecem na rota, onde você as tirou. Elas ficam na sua biblioteca do app Fotos e nunca são enviadas para a internet.',
  },
  {
    q: 'Posso transformar a viagem de carro em vídeo?',
    a: 'Sim. A rota se desenha sozinha no mapa e suas fotos aparecem onde você as tirou, tudo feito no seu iPhone. Um vídeo grátis é vertical, tem 15 segundos e 1080p; o desbloqueio adiciona os formatos quadrado e widescreen, até 60 segundos, 4K e mapas de satélite.',
  },
  {
    q: 'Posso compartilhar a viagem sem conta?',
    a: 'Sim. Envie o vídeo ou uma série de fotos, uma capa e slides feitos com suas fotos, por qualquer app. Você também pode exportar a rota como GPX, KML ou FIT. Nada é compartilhado a menos que você envie.',
  },
  {
    q: 'É grátis?',
    a: 'Você pode manter até 5 viagens grátis, para sempre, e uma Aventura de vários dias conta como uma, por mais semanas que dure. Um único pagamento desbloqueia viagens e vídeos completos ilimitados. Sem assinatura.',
  },
];

const copy: RoadTripTrackerCopy = {
  title: 'Registro e diário de viagens de carro para iPhone | Traceata',
  description:
    'Grave uma viagem de carro no iPhone, de um dia ou de semanas: sua rota de cidade em cidade, suas fotos onde as tirou e um vídeo para compartilhar. Sem conta.',
  heroAlt:
    'Uma página de viagem do Traceata de um trajeto de 122 km pela costa de Montenegro até o lago Skadar, com sete fotos fixadas ao longo da rota',
  og: {
    title: 'Um registro e diário de viagens de carro para iPhone',
    description:
      'Sua viagem de carro em um só mapa, com suas fotos onde você as tirou e um vídeo para compartilhar. Sem conta.',
  },
  kicker: 'Viagens de carro',
  h1: 'Sua viagem de carro em um só mapa, com cada foto onde você a tirou.',
  dek: 'Grave um dia de estrada ou um mês viajando. O Traceata desenha sua rota, coloca suas fotos ao longo dela e, quando você volta para casa, a transforma em um vídeo para compartilhar. Sem conta, e tudo fica no seu iPhone.',
  activityShotAlt:
    'O seletor de atividades do Traceata em Motorizados e powersports, com Viagem de carro / overland, Turismo de ônibus e Aventura de vários dias',
  activitiesIntro: 'Escolha em Gravar com que precisão a viagem é acompanhada.',
  activities: [
    {
      name: 'Viagem de carro / overland',
      detail: 'um dia ao volante com todos os detalhes, de viagens pela rodovia ao overland.',
    },
    {
      name: 'Aventura de vários dias',
      detail: 'uma viagem de dias ou semanas como uma só, de cidade em cidade, com muito pouca bateria.',
    },
    { name: 'Viagem de moto', detail: 'a mesma viagem pela estrada, sobre duas rodas.' },
  ],
  stepsHeading: 'Como é uma viagem de carro',
  steps: [
    '<b>Planeje o dia, se quiser.</b> Defina suas paradas na aba Planos e o Traceata monta a rota pelas estradas com o Apple Maps, para seguir curva a curva.',
    '<b>Toque em Gravar e dirija.</b> Defina a localização como Sempre e deixe seu app de mapas na tela, se usar um. O Traceata grava por trás dele.',
    '<b>Pare para tirar fotos.</b> Use qualquer app de câmera e adicione uma nota para lembrar a lanchonete, o mirante ou o pneu furado.',
    '<b>Toque em Finalizar quando chegar.</b> Numa Aventura de vários dias, isso é na última noite da viagem.',
    '<b>Compartilhe.</b> Faça um <a href="/trip-video/">vídeo</a> ou uma série de fotos e envie para quem estava no carro.',
  ],
  faqs,
  related: [
    {
      href: '/blog/multi-day-adventure/',
      title: 'Viagens de vários dias',
      text: 'Uma semana na estrada como uma só viagem.',
    },
    {
      href: '/blog/salar-de-uyuni-ten-years-later/',
      title: 'Uma viagem, dez anos depois',
      text: 'O Salar de Uyuni, relido no Traceata.',
    },
    { href: '/trip-video/', title: 'Vídeos da viagem', text: 'Sua rota e suas fotos em um filme curto.' },
    { href: '/polarsteps-alternative/', title: 'Vindo do Polarsteps', text: 'Um diário de viagem sem conta.' },
  ],
  video: {
    name: 'Um dia na costa de Montenegro: um vídeo de viagem de carro feito com o Traceata',
    description:
      'Um trajeto de 122 km da costa do Adriático até o lago Skadar, em Montenegro: a rota se desenha sozinha no mapa e as fotos do dia aparecem onde foram tiradas. Feito no iPhone com o Traceata.',
  },
  example: {
    heading: 'Um dia de estrada em Montenegro',
    alt: 'O vídeo da viagem de carro em Montenegro: a rota se desenha ao longo da costa e para o interior enquanto as fotos aparecem onde foram tiradas',
    caption:
      'Vertical, 15 segundos de rota mais o título e o mapa final, 1080p no mapa padrão: as configurações de um vídeo grátis.',
    body: '122 km de carro, da costa do Adriático subindo a estrada da serra e descendo até o lago Skadar, transformados em vídeo no Traceata.',
  },
  page: {
    alt: 'A página da viagem em Montenegro rolada até as fotos: a costa vista da estrada da serra e o carro estacionado numa curva abaixo de um paredão de rocha',
    heading: 'A viagem, guardada como uma página',
    body: 'Em casa, a viagem de carro inteira está em um só mapa, com suas fotos fixadas onde você parou. Leia capítulo por capítulo, parada por parada. Anos depois, ela continua no seu celular, e continua sendo sua.',
    more: { href: '/blog/salar-de-uyuni-ten-years-later/', label: 'Uma página de viagem, dez anos depois →' },
  },
  weeks: {
    alt: 'Compartilhar como série de fotos da viagem em Montenegro: uma capa em colagem com o mapa da rota, slides com as fotos da costa e cinco das sete fotos escolhidas',
    heading: 'Semanas na estrada, uma só viagem',
    body: 'Uma Aventura de vários dias grava uma viagem longa, da primeira manhã à última noite, como uma única viagem, e deixa de usar a localização enquanto você está parado. Quando você voltar para casa, envie uma série de fotos, com uma capa com a rota e slides com suas fotos, para todo mundo que foi junto.',
    more: { href: '/blog/multi-day-adventure/', label: 'Como gravar uma viagem de vários dias →' },
  },
};

export default copy;
