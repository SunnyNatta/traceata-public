import type { Faq } from '../../../site';
import type { HikingJournalCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Qual é um bom app de diário de caminhadas para iPhone?',
    a: 'O Traceata grava suas caminhadas e guarda cada uma como uma página de diário: a rota no mapa, as fotos que você tirou onde as tirou, suas notas e o perfil de altitude. Ele não precisa de conta e guarda tudo no seu iPhone.',
  },
  {
    q: 'Posso ver minha caminhada com minhas fotos no mapa?',
    a: 'Sim. Tire fotos com qualquer app de câmera durante a caminhada. Quando você a abre no Traceata, as fotos da sua biblioteca tiradas durante a caminhada estão na rota, onde você as tirou. Elas ficam na sua biblioteca do app Fotos e nunca são enviadas para a internet.',
  },
  {
    q: 'Ele mostra a altitude?',
    a: 'Sim. Cada caminhada tem um perfil de altitude que você pode percorrer com o dedo, com os pontos mais alto e mais baixo e quanto você subiu.',
  },
  {
    q: 'Gravo minhas caminhadas com o Apple Watch. Posso usá-las?',
    a: 'Sim. Importe os treinos do Apple Watch pelo Apple Health, manualmente ou automaticamente para os tipos que você escolher. Cada um vira uma caminhada no Traceata, com suas fotos na rota. Importar do Apple Health é grátis.',
  },
  {
    q: 'Posso planejar uma caminhada e segui-la?',
    a: 'Sim. Defina os pontos por onde você quer passar e o Traceata monta uma rota a pé com o Apple Maps, ou importe uma trilha de um arquivo GPX, KML ou FIT. Siga-a enquanto grava; depois que a rota é criada, segui-la funciona offline.',
  },
  {
    q: 'Quanto tempo vai levar minha caminhada?',
    a: 'Planejando uma caminhada de um dia? Experimente a calculadora de tempo de caminhada, que calcula seu tempo a pé a partir da distância e da subida, ou de um GPX da rota.',
    link: { href: '/hiking-time-calculator/', label: 'Abrir a calculadora de tempo de caminhada' },
  },
  {
    q: 'E uma travessia de vários dias?',
    a: 'Escolha Mochilão para gravá-la com todos os detalhes. Para um trekking longo, de uma semana ou mais, em que a bateria importa mais do que cada zigue-zague da trilha, uma Aventura de vários dias grava o percurso inteiro como uma única viagem, gastando cerca de 5% de bateria por dia enquanto você fica parado.',
  },
  {
    q: 'É grátis?',
    a: 'Você pode manter até 5 caminhadas grátis, para sempre. Um único pagamento desbloqueia caminhadas e vídeos completos ilimitados. Sem assinatura.',
  },
];

const copy: HikingJournalCopy = {
  title: 'Diário de caminhadas para iPhone, com suas fotos | Traceata',
  description:
    'Grave suas caminhadas no iPhone e guarde cada uma como uma página de diário: a rota, a altitude e suas fotos onde você as tirou. Sem conta, sem upload.',
  og: {
    title: 'Um diário de caminhadas privado para iPhone',
    description:
      'Suas caminhadas com a rota, a altitude e as fotos que você tirou pelo caminho, guardadas no seu iPhone.',
  },
  heroAlt:
    'Uma página de viagem do Traceata de uma caminhada de 6 km em Machu Picchu, com três fotos fixadas na trilha abaixo do Huayna Picchu',
  kicker: 'Caminhadas',
  h1: 'Um diário de caminhadas que guarda suas fotos na trilha.',
  dek: 'Grave uma caminhada ou traga uma do seu Apple Watch. O Traceata a guarda como uma página para reler: a trilha no mapa, as fotos que você tirou onde as tirou, a altitude e suas notas. Sem conta e sem upload.',
  activityShotAlt:
    'O seletor de atividades do Traceata em A pé e em terra: Mochilão, Escalada, Caminhada, Caminhada nórdica, Corrida de rua e Escalaminhada',
  activitiesIntro:
    'O Traceata tem atividades para quem está a pé. Escolha uma em Gravar; ela define com que precisão sua rota é acompanhada.',
  activities: [
    { name: 'Caminhada', detail: 'trilhas em florestas, montanhas e áreas remotas.' },
    { name: 'Mochilão', detail: 'trekking de vários dias na natureza, carregando seu equipamento.' },
    { name: 'Corrida de trilha', detail: 'corrida fora do asfalto, em terreno natural.' },
    { name: 'Caminhada e exploração urbana', detail: 'passeios pela cidade e por parques, e turismo.' },
  ],
  stepsHeading: 'Como é uma caminhada',
  steps: [
    '<b>Planeje, se quiser.</b> Defina na aba Planos os pontos por onde quer passar e o Traceata monta uma rota a pé, ou importe uma trilha de um arquivo GPX.',
    '<b>Toque em Gravar no início da trilha.</b> Defina a localização como Sempre e guarde o celular. O Traceata continua gravando com a tela apagada.',
    '<b>Tire fotos pelo caminho.</b> Use qualquer app de câmera. Toque em Adicionar nota para fixar uma ideia num mirante ou numa bifurcação.',
    '<b>Dê uma olhada quando quiser.</b> A bússola, o tempo em rota ou o mapa ao vivo.',
    '<b>Toque em Finalizar no fim.</b> A caminhada é salva com a rota, a distância, o tempo e a altitude, e suas fotos onde você as tirou.',
  ],
  faqs,
  related: [
    {
      href: '/blog/import-gpx-fit-apple-health/',
      title: 'Caminhadas do Apple Watch',
      text: 'Suas rotas do Apple Health com suas fotos.',
    },
    { href: '/strava-alternative/', title: 'Vindo do Strava', text: 'Um diário em vez de um feed.' },
    { href: '/alltrails-alternative/', title: 'Vindo do AllTrails', text: 'Traga suas caminhadas gravadas.' },
    { href: '/trip-video/', title: 'Vídeos da viagem', text: 'Sua caminhada e suas fotos em um filme curto.' },
  ],
  page: {
    alt: 'A caminhada de Machu Picchu lida como um diário: um capítulo às 12:54 PM com os terraços incas descendo para o vale e uma foto tirada nas ruínas',
    heading: 'Uma página para cada caminhada',
    body: 'O Traceata agrupa suas fotos em capítulos ao longo do caminho, e a caminhada se lê como um diário: a partida, a subida, a vista lá de cima. Suas notas ficam onde você as escreveu. Anos depois, tudo continua lá, no seu celular.',
    more: { href: '/private-trip-journal/', label: 'O que privado quer dizer no Traceata →' },
  },
  elevation: {
    alt: 'O perfil de altitude da caminhada, de 2.384 m até cerca de 2.000 m ao longo de 6 km, acima da primeira de suas três fotos, uma lhama em frente às ruínas',
    heading: 'Cada subida, no perfil',
    body: [
      'Percorra o perfil de altitude para ver a que altura você estava em qualquer ponto e com que velocidade andava. A caminhada mostra seus pontos mais alto e mais baixo e quanto você subiu no total. Costuma pensar em ritmo? <a href="/pace-speed-converter/">Converta seu ritmo em km/h</a>.',
      'Transforme uma caminhada em um <a href="/trip-video/">vídeo em que suas fotos aparecem ao longo da trilha</a>, ou exporte-a como GPX, KML ou FIT.',
    ],
  },
};

export default copy;
