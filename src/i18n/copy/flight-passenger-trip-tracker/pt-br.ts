import type { Faq } from '../../../site';
import type { FlightPassengerTripTrackerCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Posso gravar a rota do meu voo como passageiro no iPhone?',
    a: 'Sim. Escolha Viagem aérea no Traceata, feita para voos como passageiro, de portão a portão, e toque em Gravar. Sua rota é salva num mapa, com as fotos que você tira da janela onde as tirou e as notas que adicionar.',
  },
  {
    q: 'Posso gravar uma viagem de trem ou de ônibus?',
    a: 'Sim. Escolha Viagem de trem ou Turismo de ônibus. Você se acomoda, tira fotos pela janela e adiciona notas; o Traceata desenha o trajeto e coloca tudo no mapa.',
  },
  {
    q: 'Quais atividades de voo existem?',
    a: 'Viagem aérea para voos como passageiro, Balonismo, Parapente, Asa-delta, Paramotor (PPG), Paraquedismo e Aviação geral / voo. As atividades de voo mostram a velocidade em nós e a altitude em pés.',
  },
  {
    q: 'Posso gravar um passeio de balão?',
    a: 'Sim. Escolha Balonismo e toque em Gravar antes de decolar. A deriva do voo é desenhada no mapa, com a altitude em pés, e suas fotos tiradas do cesto aparecem onde você as tirou.',
  },
  {
    q: 'E se o meu tipo de viagem não estiver na lista?',
    a: 'Crie sua própria atividade, quantas quiser: um teleférico, um passeio de helicóptero, um passeio de bonde. Dê um nome, uma descrição, um ícone e uma cor, e escolha o tipo para que ela grave do jeito certo.',
  },
  {
    q: 'Posso transformar o trajeto em vídeo?',
    a: 'Sim. A rota se desenha sozinha no mapa e suas fotos aparecem onde você as tirou, tudo feito no seu iPhone.',
  },
  {
    q: 'É grátis?',
    a: 'Você pode manter até 5 viagens grátis, para sempre. Um único pagamento desbloqueia viagens e vídeos completos ilimitados. Sem assinatura.',
  },
];

const copy: FlightPassengerTripTrackerCopy = {
  heroAlt:
    'Uma página de viagem do Traceata de um voo de 1.207 km para Bratislava gravado da janela, com zoom no último trecho, de Lublin até a chegada em Cracóvia, e uma foto da asa ao pôr do sol fixada na linha',
  title: 'Grave um voo, trem ou passeio de balão no iPhone | Traceata',
  description:
    'Grave um voo, uma viagem de trem ou um passeio de balão como passageiro no iPhone, com suas fotos e notas no mapa. Sem conta, sem upload.',
  og: {
    title: 'Grave um voo, uma viagem de trem ou um passeio de balão, como passageiro',
    description:
      'Relaxe, tire fotos pela janela e receba o trajeto de volta num mapa, com suas fotos onde você as tirou.',
  },
  kicker: 'No ar, e só de carona',
  h1: 'Grave o trajeto, mesmo quando não é você quem dirige.',
  dek: 'Um voo, um trem cruzando as montanhas, um balão ao nascer do sol. Você não precisa estar no comando para guardar a viagem: toque em Gravar, tire fotos pela janela, adicione uma nota, e o Traceata coloca tudo no mapa. Sem conta e sem upload.',
  activitiesIntro: 'O Traceata tem atividades para voar e para viajar como passageiro. Escolha uma em Gravar.',
  activities: [
    {
      name: 'Como passageiro',
      detail: 'Viagem aérea para voos de portão a portão, Viagem de trem e Turismo de ônibus.',
    },
    {
      name: 'Lá no alto',
      detail: 'Balonismo, Parapente, Asa-delta, Paramotor (PPG), Paraquedismo e Aviação geral / voo, em nós e pés.',
    },
    {
      name: 'As suas',
      detail: 'um teleférico, um passeio de helicóptero, uma balsa: crie uma atividade, quantas quiser.',
    },
  ],
  stepsHeading: 'Como é um trajeto',
  steps: [
    '<b>Escolha sua atividade e toque em Gravar</b> antes de partir. Defina a localização como Sempre.',
    '<b>Relaxe.</b> O Traceata grava em segundo plano, então o celular pode descansar no bolso ou na bolsa entre uma foto e outra.',
    '<b>Tire fotos pela janela.</b> Use qualquer app de câmera. Adicione uma nota para a montanha que você sobrevoou ou a cidade por onde o trem passou.',
    '<b>Toque em Finalizar quando chegar.</b> O trajeto está no mapa, com suas fotos e notas onde tudo aconteceu.',
    '<b>Transforme em vídeo.</b> A rota se desenha sozinha e suas fotos aparecem ao longo dela.',
  ],
  faqs,
  related: [
    {
      href: '/blog/multi-day-adventure/',
      title: 'Viagens de vários dias',
      text: 'Voos, trens e cidades, como uma só viagem.',
    },
    { href: '/trip-video/', title: 'Vídeos da viagem', text: 'Sua rota e suas fotos em um filme curto.' },
    {
      href: '/blog/how-to-record-a-trip/',
      title: 'Gravar uma viagem',
      text: 'Os cinco passos, para qualquer tipo de viagem.',
    },
  ],
  activityTypes: {
    alt: 'O seletor de atividades do Traceata mostrando as atividades de Aéreo e aviação, de Viagem aérea a Balonismo',
    heading: 'Da poltrona da janela ao cesto do balão',
    body: 'Viagem aérea é feita para voar como passageiro. As atividades de voo, de um balão a um avião pequeno, contam a velocidade em nós e a altitude em pés. Numa viagem longa, com voos, trens e cidades no meio, uma <a href="/blog/multi-day-adventure/">Aventura de vários dias</a> guarda o trajeto inteiro como uma única viagem, com cada voo como uma linha reta entre aeroportos.',
  },
  custom: {
    alt: 'Criando uma atividade no Traceata: o nome Island ferries, uma descrição e o menu Tipo aberto em seus sete tipos',
    heading: 'Crie suas próprias atividades',
    body: 'Um teleférico montanha acima, um passeio de helicóptero, a balsa noturna: crie uma atividade para isso, com nome, descrição, ícone e cor. O tipo, como Aéreo e aviação, define como ela grava. Crie quantas quiser.',
  },
};

export default copy;
