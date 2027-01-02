import type { Faq } from '../../../site';
import type { PaddlingBoatingTrackerCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Posso registrar um passeio de SUP, caiaque ou canoa no iPhone?',
    a: 'Sim. Escolha Stand-up paddle, Caiaque ou Canoagem no Traceata e toque em Gravar. Sua rota na água é salva com a distância, o tempo e a velocidade, e as fotos que você tira pelo caminho aparecem no mapa onde você as tirou. Não precisa de conta.',
  },
  {
    q: 'Funciona com o celular dentro de um saco estanque?',
    a: 'Sim. O Traceata grava em segundo plano com a tela apagada, então o celular pode ficar num saco estanque ou numa capa à prova d’água durante todo o passeio. Tire-o para fotografar quando quiser.',
  },
  {
    q: 'Ele mostra nós e milhas náuticas?',
    a: 'Vela e Iatismo mostram a velocidade em nós e a distância em milhas náuticas. A remada e as outras atividades na água usam quilômetros ou milhas, como você preferir.',
    link: { href: '/pace-speed-converter/', label: 'Converter nós em km/h' },
  },
  {
    q: 'Posso gravar um passeio de barco como passageiro?',
    a: 'Sim. Grave qualquer passeio de barco, uma travessia de balsa, um passeio para ver baleias ou um cruzeiro fluvial, e tire fotos e faça notas pelo caminho. Se nenhuma atividade servir, crie a sua, como “Balsa”, com o tipo aquático.',
  },
  {
    q: 'Quais atividades na água existem?',
    a: 'Stand-up paddle (SUP), Caiaque, Canoagem, Esportes de pá, Remo, Rafting, Vela, Iatismo, Lancha, Jet ski / moto aquática, Pesca, Windsurfe, Kitesurf, Surfe, Natação, Mergulho e Esportes aquáticos. Você também pode criar quantas atividades suas quiser.',
  },
  {
    q: 'Posso fazer um vídeo do passeio?',
    a: 'Sim. A rota se desenha sozinha sobre a água e suas fotos aparecem onde você as tirou, tudo feito no seu iPhone.',
  },
  {
    q: 'É grátis?',
    a: 'Você pode manter até 5 viagens grátis, para sempre. Um único pagamento desbloqueia viagens e vídeos completos ilimitados. Sem assinatura.',
  },
];

const copy: PaddlingBoatingTrackerCopy = {
  heroAlt:
    'Uma página de viagem do Traceata de uma volta de 5,4 km de stand-up paddle no Bonnie Lake, com três fotos fixadas na rota sobre a água',
  title: 'Registro de SUP, caiaque e barco para iPhone | Traceata',
  description:
    'Grave passeios de SUP, caiaque, canoa, vela e barco no iPhone: sua rota na água, suas fotos onde você as tirou e um vídeo para compartilhar. Sem conta.',
  og: {
    title: 'Um registro de passeios de SUP, caiaque e barco para iPhone',
    description:
      'Sua rota na água, com suas fotos onde você as tirou. Remando, velejando, de lancha ou só de carona. Sem conta.',
  },
  kicker: 'Na água',
  h1: 'Seu passeio de remo, vela ou barco, no mapa com suas fotos.',
  dek: 'SUP, caiaque, canoa, vela, uma lancha ou uma balsa em que você só está de passageiro. O Traceata grava sua rota na água, coloca suas fotos onde você as tirou e guarda tudo no seu iPhone. Sem conta.',
  activitiesIntro:
    'O Traceata tem atividades para a água. Escolha uma em Gravar; ela define com que precisão sua rota é acompanhada e quais unidades você vê.',
  activities: [
    {
      name: 'Remada',
      detail:
        'Stand-up paddle (SUP), Caiaque, Canoagem, Remo, Rafting e Esportes de pá para qualquer outra embarcação a remo.',
    },
    {
      name: 'A vela e a motor',
      detail: 'Vela e Iatismo em nós e milhas náuticas, Lancha, Jet ski / moto aquática e Pesca.',
    },
    {
      name: 'Nas ondas e debaixo d’água',
      detail: 'Windsurfe, Kitesurf, Surfe, Natação, Mergulho e Esportes aquáticos para todo o resto.',
    },
    {
      name: 'As suas',
      detail:
        'uma balsa, um barco de canal, um cruzeiro fluvial: crie uma atividade com o tipo aquático, quantas quiser.',
    },
  ],
  stepsHeading: 'Como é um passeio na água',
  steps: [
    '<b>Escolha sua atividade e toque em Gravar</b> na margem ou no píer. Defina a localização como Sempre.',
    '<b>Guarde o celular.</b> Um saco estanque ou uma capa à prova d’água servem: o Traceata grava com a tela apagada.',
    '<b>Tire fotos nas paradas.</b> Use qualquer app de câmera. Adicione uma nota para marcar a praia, a foca ou o lugar do almoço.',
    '<b>Toque em Finalizar de volta à terra.</b> Sua rota na água é salva com a distância, o tempo e a velocidade, e suas fotos onde você as tirou.',
  ],
  faqs,
  related: [
    { href: '/trip-video/', title: 'Vídeos da viagem', text: 'Sua rota e suas fotos em um filme curto.' },
    {
      href: '/blog/multi-day-adventure/',
      title: 'Viagens de vários dias',
      text: 'Uma semana pulando de ilha em ilha como uma só viagem.',
    },
    {
      href: '/private-trip-journal/',
      title: 'Um diário de viagem privado',
      text: 'Cada viagem guardada só no seu celular.',
    },
  ],
  activityTypes: {
    alt: 'O seletor de atividades do Traceata mostrando as atividades de Embarcações e náutica',
    heading: 'Uma atividade para cada jeito de ir para a água',
    body: 'Cada atividade define com que precisão sua rota é acompanhada e quando uma parada conta como pausa. Vela e Iatismo contam em nós e milhas náuticas. Não encontrou a sua? Crie-a, com nome, ícone e cor próprios.',
  },
  shore: {
    alt: 'A remada no Bonnie Lake no Traceata, rolada até as fotos: a prancha turquesa sobre a água e a margem de pinheiros do lago, acima dos 5,4 km e do tempo em movimento de 1:31:23 da viagem',
    heading: 'De volta à margem, a remada e suas fotos',
    body: 'Esta volta no Bonnie Lake veio do Apple Health como um treino de Esportes de remo. As fotos do lago ficam na rota, e a viagem guarda sua distância e seu tempo em movimento. Gravar no próprio Traceata funciona do mesmo jeito, com qualquer atividade na água.',
  },
  custom: {
    alt: 'Criando uma atividade no Traceata: o nome Island ferries, uma descrição e o menu Tipo aberto em seus sete tipos',
    heading: 'Suas próprias atividades, quantas quiser',
    body: 'Crie “Balsa”, “Barco de canal” ou “Barco-dragão”: dê um nome, uma descrição, um ícone e uma cor, e escolha o tipo, Embarcações e náutica, para que grave como as outras atividades na água. Depois transforme a viagem em um <a href="/trip-video/">vídeo com suas fotos</a>.',
  },
};

export default copy;
