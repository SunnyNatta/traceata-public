import type { PrivateTripJournalCopy } from './en';
import type { Faq } from '../../../site';

const faqs: Faq[] = [
  {
    q: 'Existe um app de diário de viagem que funcione sem conta?',
    a: 'Sim. O Traceata não tem contas. Você abre o app e cai direto em Gravar. Não há cadastro, nem e-mail, nem senha.',
  },
  {
    q: 'Onde minhas viagens ficam guardadas?',
    a: 'Só no seu iPhone, no armazenamento privado do app: trilhas, notas, títulos, lugares salvos e viagens importadas do Apple Health. O Traceata não tem servidores, então nunca recebe suas viagens. Se você faz backup do iPhone no iCloud ou em um computador, os dados do app entram nesse backup como os de qualquer outro app.',
  },
  {
    q: 'O Traceata envia ou copia minhas fotos?',
    a: 'Não. Suas fotos ficam na sua biblioteca do app Fotos. O Traceata as lê ali mesmo, no seu iPhone, para mostrar as que foram tiradas durante uma viagem, no lugar onde foram tiradas.',
  },
  {
    q: 'Funciona offline?',
    a: 'A gravação usa o GPS do seu iPhone, e suas viagens, notas e estatísticas ficam no celular, então não há conta nem servidor para acessar. As imagens do mapa são carregadas do Apple Maps.',
  },
  {
    q: 'Dá para gravar uma viagem sem acabar com a bateria?',
    a: 'Em uma caminhada, um passeio de bike ou moto ou uma remada, o Traceata mantém o GPS totalmente ligado para uma rota detalhada. Em uma viagem de dias ou semanas, uma Aventura de vários dias grava uma rota mais aproximada e para de usar a localização enquanto você não se desloca. Ela foi feita para gastar cerca de 5% de bateria por dia quando você passa a maior parte do tempo no mesmo lugar.',
  },
  {
    q: 'Consigo tirar minhas viagens do app depois?',
    a: 'Sim. O Traceata usa formatos abertos: você pode exportar viagens como GPX, KML ou FIT, e importar trilhas de outros apps, aparelhos e do Apple Health. As exportações só acontecem quando você toca nelas.',
  },
  {
    q: 'Ainda posso compartilhar uma viagem?',
    a: 'Se quiser. Transforme uma viagem em um vídeo ou uma série de fotos e envie para onde quiser. Sua viagem não é enviada a lugar nenhum a menos que você a compartilhe, e não há feed nem perfil público.',
  },
  {
    q: 'Quanto custa?',
    a: 'Grátis para baixar, e você pode guardar até 5 viagens de graça, para sempre. Viagens ilimitadas e vídeos da viagem e séries de fotos completos vêm com um único pagamento; a App Store mostra o preço na sua moeda. Sem assinatura.',
  },
];

const copy: PrivateTripJournalCopy = {
  title: 'Diário de viagem privado e registrador GPS para iPhone | Traceata',
  description:
    'Um diário de viagem que só você lê: rota, fotos e notas guardadas no seu iPhone. Sem conta, sem nuvem, sem feed. Grave qualquer viagem e faça um vídeo.',
  faqs,
  video: {
    name: 'Um vídeo da viagem do Traceata',
    description:
      'Uma viagem de um diário de viagem privado, reproduzida como vídeo: a rota se desenha sozinha e as fotos aparecem onde foram tiradas.',
  },
  og: {
    title: 'Diário de viagem privado: suas viagens, só no seu iPhone',
    description:
      'Rota, fotos e notas em uma página, sem conta, sem nuvem e sem feed. Transforme qualquer viagem em um vídeo ou uma série de fotos.',
  },
  kicker: 'Diário de viagem privado',
  heading: 'Um diário de viagem que só você lê.',
  dek: 'O Traceata registra por onde você andou e guarda cada viagem como uma página de diário: a rota, suas fotos e notas onde aconteceram, e os números. Tudo fica no seu iPhone. Não há conta, nem nuvem, nem feed, porque o Traceata não tem nenhum servidor.',
  fine: 'Guarde até 5 viagens de graça.',
  private: {
    heading: 'O que "privado" significa aqui',
    intro: 'Muitos apps dizem privado e querem dizer "perfil privado". No Traceata, não há ninguém do outro lado.',
    points: [
      {
        title: 'Sem conta.',
        body: 'Sem e-mail, sem senha, sem tela de cadastro. Abra o app e você já está em Gravar.',
      },
      {
        title: 'Sem servidores.',
        body: 'Suas rotas, notas, lugares e treinos importados ficam guardados só no seu iPhone. Não podemos vê-los, vendê-los nem perdê-los, porque nunca ficamos com eles.',
      },
      {
        title: 'Nenhuma cópia das suas fotos.',
        body: 'Elas ficam na sua biblioteca do app Fotos e são lidas ali mesmo para aparecerem na viagem.',
      },
      {
        title: 'Sem feed.',
        body: 'Sem seguidores, curtidas ou perfil público. Compartilhe uma viagem só quando quiser.',
      },
      {
        title: 'Sem análises nem anúncios no app.',
        body: '<a href="/privacy/">A política de privacidade</a> é curta de propósito.',
      },
    ],
  },
  journal: {
    heading: 'Cada viagem vira uma página para reler',
    body: 'Quando você termina, a viagem vira uma página de diário: a rota no mapa, colorida pela velocidade, com distância, tempo e altitude. Suas fotos e notas ficam onde aconteceram, e o dia se desenrola parada a parada, como um diário. Sem marcar nada: o Traceata encontra as fotos por quando e onde você as tirou.',
    more: 'Veja uma página de viagem real →',
    alt: 'Uma página de viagem lida como um diário: um capítulo marcado 1:30 PM com duas pessoas de braços erguidos em um deserto de sal e mais 14 fotos, seguido do próximo capítulo',
  },
  log: {
    heading: 'Também um registrador GPS de viagens privado',
    body: 'Caminhe, pedale, reme, dirija, veleje ou olhe pela janela do trem: toque em Gravar e guarde o celular. O Traceata continua registrando em segundo plano, mesmo por trás do seu app de navegação. Vai ficar fora mais tempo? Uma <a href="/blog/multi-day-adventure/">Aventura de vários dias</a> guarda dias ou semanas como uma só viagem, gastando cerca de 5% de bateria por dia enquanto você fica no mesmo lugar. Trilhas antigas entram por <a href="/blog/import-gpx-fit-apple-health/">GPX, KML, FIT e Apple Health</a>, e saem de novo nos mesmos formatos abertos.',
    alt: 'Gravando à noite: um mapa 3D com um banner de curva, a hora de chegada e os botões Pausar e Adicionar nota',
  },
  share: {
    heading: 'Privado não quer dizer que você não pode compartilhar',
    body: 'Transforme qualquer viagem em um <a href="/trip-video/">vídeo da viagem</a>, em que a rota se desenha sozinha e suas fotos aparecem onde você as tirou, ou em uma série de fotos para um grupo de conversa. Os dois são feitos no seu iPhone. Você decide o que sai dele, e para onde vai.',
    alts: [
      'Criando um vídeo da viagem: mapa ou satélite, e quatro fotos da viagem escolhidas para você',
      'Uma série de fotos: uma capa em colagem com mapa da rota e fotos, e os botões Compartilhar e Salvar em Fotos',
    ],
  },
  faqHeading: 'Perguntas',
  more: {
    heading: 'Mais do Traceata',
    links: [
      { href: '/trip-video/', title: 'Vídeos da viagem', text: 'Sua rota e suas fotos em um curta.' },
      {
        href: '/blog/multi-day-adventure/',
        title: 'Aventuras de vários dias',
        text: 'Uma viagem para uma semana fora, com pouca bateria.',
      },
      {
        href: '/blog/import-gpx-fit-apple-health/',
        title: 'Traga viagens antigas',
        text: 'GPX, KML, FIT e Apple Health.',
      },
    ],
  },
  cta: 'Grátis na App Store. Guarde até 5 viagens de graça, para sempre.',
};

export default copy;
