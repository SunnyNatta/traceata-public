import type { Faq } from '../../../site';
import type { MotorcycleRideTrackerCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Qual é um bom app privado para registrar passeios de moto no iPhone?',
    a: 'O Traceata grava seus passeios sem conta e os guarda no seu iPhone. Cada passeio é salvo com a rota, a distância, o tempo, a velocidade e a altitude, e as fotos que você tirou pelo caminho aparecem no mapa onde você as tirou.',
  },
  {
    q: 'Ele continua gravando enquanto uso um app de navegação?',
    a: 'Sim. Toque em Gravar e guarde o celular. Com a localização definida como Sempre, o Traceata grava em segundo plano, por trás de qualquer app de navegação, e mostra o passeio na Tela Bloqueada e na Dynamic Island.',
  },
  {
    q: 'Posso planejar um passeio e segui-lo?',
    a: 'Sim. Defina suas paradas e o Traceata monta a rota pelas estradas com o Apple Maps; siga-a curva a curva enquanto grava. Depois que a rota é criada, segui-la funciona offline. Você também pode importar uma rota de um arquivo GPX, KML ou FIT. Dá para manter 5 rotas planejadas grátis.',
  },
  {
    q: 'Até onde meu tanque me leva?',
    a: 'Planejando um passeio longo por regiões com poucos postos? Experimente a calculadora de autonomia, que calcula seu alcance a partir do tanque, do consumo e da reserva, e onde abastecer ao longo de um GPX da sua rota.',
    link: { href: '/motorcycle-fuel-range-calculator/', label: 'Abrir a calculadora de autonomia' },
  },
  {
    q: 'Posso fazer um vídeo do meu passeio?',
    a: 'Sim. Qualquer passeio pode virar um vídeo curto em que a rota se desenha sozinha e suas fotos aparecem onde você as tirou, feito no seu iPhone. Um vídeo grátis é vertical, tem 15 segundos e 1080p; o desbloqueio adiciona os formatos quadrado e widescreen, até 60 segundos, 4K e mapas de satélite.',
  },
  {
    q: 'Como gravo uma viagem de moto que dura uma semana?',
    a: 'Use uma Aventura de vários dias. Ela grava a viagem inteira como uma única viagem, com uma linha mais aproximada, gastando cerca de 5% de bateria por dia enquanto você fica parado. Para um dia que você quer com todos os detalhes, grave-o como um passeio à parte com Viagem de moto ou Motociclismo de aventura.',
  },
  {
    q: 'Posso exportar meus passeios?',
    a: 'Sim. Exporte qualquer passeio como GPX, KML ou FIT, grátis, ou faça backup de tudo em um arquivo que fica com você.',
  },
  {
    q: 'É grátis?',
    a: 'Você pode manter até 5 passeios grátis, para sempre. Um único pagamento desbloqueia passeios, rotas e vídeos completos ilimitados. Sem assinatura.',
  },
];

const copy: MotorcycleRideTrackerCopy = {
  title: 'Registro privado de passeios de moto para iPhone | Traceata',
  description:
    'Grave seus passeios de moto no iPhone sem conta: rota, velocidade e fotos no mapa, vídeos do passeio e exportação GPX. Seus passeios ficam no celular.',
  og: {
    title: 'Um registro privado de passeios de moto para iPhone',
    description:
      'Grave passeios por trás do seu app de navegação, veja suas fotos na rota e transforme um passeio em vídeo. Sem conta.',
  },
  heroAlt:
    'Uma página de viagem do Traceata de um passeio de moto de 209 km pelas Ontario Highlands, com três fotos da moto fixadas ao longo da rota, passando pelo Algonquin Park',
  kicker: 'Passeios de moto',
  h1: 'Um registro privado de passeios para a sua moto.',
  dek: 'Grave um passeio, guarde o celular e, ao chegar em casa, encontre a rota num mapa com as fotos que você tirou, onde as tirou. O Traceata guarda cada passeio no seu iPhone, sem conta e sem feed.',
  activityShotAlt:
    'O seletor de atividades do Traceata em Motorizados e powersports: Motociclismo de aventura, Enduro / moto de trilha, Viagem de moto e Viagem de carro / overland',
  activitiesIntro:
    'O Traceata tem atividades para quem pilota. Escolha uma em Gravar; ela define com que precisão o passeio é acompanhado.',
  activities: [
    { name: 'Viagem de moto', detail: 'longas distâncias em rodovias, estradas cênicas e asfalto.' },
    { name: 'Motociclismo de aventura (ADV)', detail: 'pilotagem dual-sport entre asfalto, cascalho e trilha.' },
    { name: 'Aventura de vários dias', detail: 'uma viagem de dias ou semanas como uma só, com muito pouca bateria.' },
  ],
  stepsHeading: 'Como é um passeio',
  steps: [
    '<b>Planeje, se quiser.</b> Defina suas paradas na aba Planos; o Traceata monta a rota pelas estradas com o Apple Maps. Ou importe uma rota de um arquivo GPX.',
    '<b>Toque em Gravar e pilote.</b> Defina a localização como Sempre, coloque o celular no suporte ou no bolso e abra seu app de navegação, se usar um. O Traceata continua gravando por trás dele.',
    '<b>Dê uma olhada quando quiser.</b> Um velocímetro grande, uma bússola, o tempo em rota ou o mapa ao vivo, e o passeio na Tela Bloqueada e na Dynamic Island. Seguindo um plano? O banner de navegação mostra a próxima conversão.',
    '<b>Pare para tirar fotos.</b> Use qualquer app de câmera. Toque em Adicionar nota para fixar uma ideia no lugar.',
    '<b>Toque em Finalizar.</b> O passeio é salvo: a rota colorida pela velocidade, a distância, o tempo, a altitude e suas fotos onde você as tirou.',
  ],
  faqs,
  related: [
    {
      href: '/rever-alternative/',
      title: 'Vindo do REVER',
      text: 'Uma comparação honesta, lado a lado, e como trazer seus passeios.',
    },
    { href: '/scenic-alternative/', title: 'Vindo do Scenic', text: 'Importação e exportação GPX grátis, sem conta.' },
    {
      href: '/blog/multi-day-adventure/',
      title: 'Viagens de vários dias',
      text: 'Uma semana de moto como uma só viagem.',
    },
  ],
  ride: {
    alt: 'Gravando à noite: um mapa 3D com um banner de navegação que diz Turn right onto Fv63 in 100 m, a hora de chegada e os botões Pausar e Adicionar nota',
    heading: 'Feito para ir com você na estrada',
    body: 'O Traceata grava em segundo plano de Gravar a Finalizar, com o GPS totalmente ligado, para que a linha acompanhe cada curva. Se o iOS fechar o app, a gravação continua a partir do último ponto salvo. Ao seguir uma rota planejada, o banner de navegação e a hora de chegada ficam na tela, e a rota continua funcionando offline depois de criada.',
  },
  home: {
    alt: 'A página do passeio rolada até as fotos: a moto junto a um guard-rail acima de um lago, depois estacionada em frente a uma igreja branca no interior, e a distância do passeio, 209,3 km',
    heading: 'Em casa, o passeio inteiro',
    body: 'Abra o passeio e suas fotos já estão nele, na ordem em que você parou: o lago, a igreja, o último posto de gasolina. Percorra os perfis de velocidade e de altitude para ver qualquer ponto do passeio. Transforme o passeio em um <a href="/trip-video/">vídeo</a> ou em uma série de fotos para enviar, ou exporte-o como GPX.',
  },
};

export default copy;
