import type { TripVideoCopy } from './en';
import type { Faq } from '../../../site';

const faqs: Faq[] = [
  {
    q: 'Como transformo minha viagem em um vídeo com minhas fotos?',
    a: 'Grave a viagem no Traceata, ou importe-a, depois abra-a e crie um vídeo da viagem. O Traceata escolhe fotos dessa viagem para você. Escolha o visual, o formato e a duração, e o vídeo é feito no seu iPhone.',
  },
  {
    q: 'Preciso de uma conta ou tenho que enviar minha viagem?',
    a: 'Não. O Traceata não tem conta nem servidores. Sua rota e suas fotos são lidas no seu iPhone e o vídeo é gerado ali, sem upload e sem fila. Sua viagem não é enviada a lugar nenhum a menos que você a compartilhe. As imagens do mapa vêm do Apple Maps.',
  },
  {
    q: 'Como ele sabe onde colocar minhas fotos?',
    a: 'O Traceata vê quando e onde cada foto da sua biblioteca foi tirada e a coloca na rota. Sem marcar e sem arrastar. Ele escolhe as fotos para o vídeo, e você pode escolher quais mostrar. Suas fotos ficam na sua biblioteca do app Fotos; o Traceata nunca as copia nem as envia.',
  },
  {
    q: 'Posso fazer um vídeo de uma viagem de anos atrás?',
    a: 'Sim. Importe a trilha antiga como arquivo GPX, KML ou FIT. Se o arquivo tiver horários, as fotos da sua biblioteca entram na viagem pela hora, e a viagem pode virar um vídeo como qualquer outra.',
  },
  {
    q: 'Posso transformar um treino do Apple Health ou do Apple Watch em um vídeo da viagem?',
    a: 'Sim. O Traceata salva como viagens os treinos do Apple Health que têm uma rota GPS, como uma caminhada, um passeio de bike ou uma remada, e qualquer viagem pode virar um vídeo. A importação do Apple Health é grátis.',
  },
  {
    q: 'Quais formatos e durações o vídeo pode ter?',
    a: 'Grátis: vertical para stories, 15 segundos, 1080p, com até 3 fotos e 3 notas. Com o desbloqueio único: vertical, quadrado ou widescreen, 15, 30 ou 60 segundos, até 4K ou 60 fps, mapas de satélite e até 20 fotos.',
  },
  {
    q: 'Posso fazer um vídeo de uma viagem de vários dias?',
    a: 'Sim. Uma Aventura de vários dias grava uma viagem de dias ou semanas como uma só viagem, com as fotos que você tirou pelo caminho no mapa, então a jornada inteira pode virar um único vídeo.',
  },
  {
    q: 'Quanto custa?',
    a: 'O Traceata é grátis para baixar e você pode guardar até 5 viagens de graça, para sempre. Viagens ilimitadas e vídeos da viagem e séries de fotos completos vêm com um único pagamento; a App Store mostra o preço na sua moeda. Sem assinatura.',
  },
];

const copy: TripVideoCopy = {
  title: 'Vídeo da viagem com fotos no mapa, feito no iPhone | Traceata',
  description:
    'Transforme uma caminhada, um passeio ou uma viagem de carro em vídeo: a rota se desenha e suas fotos aparecem onde você as tirou. Feito no iPhone. Sem conta.',
  faqs,
  video: {
    name: 'O Salar de Uyuni de Land Cruiser: um vídeo da viagem do Traceata',
    description:
      'Um dia de 160 km pelo Salar de Uyuni, na Bolívia, reproduzido como vídeo: a rota se desenha em um mapa de satélite e as fotos da viagem aparecem onde foram tiradas. Feito no iPhone com o Traceata.',
  },
  og: {
    title: 'Sua viagem em vídeo, com suas fotos onde você as tirou',
    description:
      'A rota se desenha pelo mapa e suas fotos aparecem ao longo dela. Feito no seu iPhone, sem conta e sem upload.',
  },
  kicker: 'Vídeos da viagem',
  heading: 'Sua viagem em vídeo, com suas fotos onde você as tirou.',
  dek: 'Escolha uma viagem e o Traceata a transforma em um curta. A rota se desenha pelo mapa, e suas fotos e notas aparecem nos pontos onde aconteceram. Tudo é feito no seu iPhone, sem nada para enviar.',
  fine: 'Guarde até 5 viagens de graça.',
  example: {
    heading: 'Um exemplo: um dia no Salar de Uyuni',
    body: '160 km pelo deserto de sal em um Land Cruiser, do cemitério de trens ao pôr do sol, transformados em vídeo no Traceata. Veja as fotos aparecerem onde foram tiradas enquanto a rota se desenha.',
  },
  how: {
    heading: 'Como transformar uma viagem em vídeo',
    steps: [
      {
        title: 'Grave a viagem, ou importe-a.',
        body: 'Toque em Gravar e guarde o celular, ou importe uma trilha antiga de um arquivo GPX, KML ou FIT ou de um treino do Apple Health.',
      },
      {
        title: 'Tire fotos como sempre.',
        body: 'Qualquer app de câmera serve. O Traceata as encontra depois, por quando e onde você as tirou.',
      },
      {
        title: 'Abra a viagem e crie um vídeo.',
        body: 'O Traceata escolhe as fotos para você. Um vídeo grátis é vertical e tem 15 segundos; o desbloqueio acrescenta quadrado e widescreen, 30 e 60 segundos, e mapas de satélite.',
      },
      {
        title: 'Veja a prévia e gere o vídeo no celular.',
        body: 'Sem upload e sem fila, em 1080p, ou até 4K com o desbloqueio. Depois compartilhe, ou guarde só para você.',
      },
    ],
    note: 'Tem um arquivo GPX e nenhum iPhone por perto? <a href="/gpx-to-video/">Faça um vídeo simples da viagem no navegador</a>.',
  },
  shape: {
    heading: 'As fotos são escolhidas para você',
    body: 'Nenhuma linha do tempo para editar e nenhum clipe para cortar. O Traceata escolhe fotos da viagem e fixa cada uma no lugar onde você a tirou, então o vídeo acompanha o dia como ele aconteceu: a partida, a vista lá de cima, o café na volta para casa. Cada foto e cada nota pausam o trajeto por um instante, para serem vistas. Troque as fotos se quiser, escolha o visual e a duração, e ele faz o resto.',
    more: 'Veja uma viagem real, dez anos depois →',
    alt: 'Fotos selecionadas, escolhidas para você: trilhos de trem pelo deserto, um trem enferrujado, sal em uma mão, um cacto e uma fileira de bandeiras, com a dica Tap to remove, touch and hold to view',
  },
  any: {
    heading: 'Para uma caminhada, um passeio, uma viagem de carro ou uma jornada inteira',
    body: 'Tudo o que você grava ou importa pode virar vídeo: uma caminhada de manhã, um passeio de moto, uma remada, um dia velejando ou uma travessia de carro por um país. Uma <a href="/blog/multi-day-adventure/">Aventura de vários dias</a> guarda uma viagem de dias ou semanas como uma só, então a jornada inteira vira um único filme. Trilhas antigas também funcionam: traga-as de <a href="/blog/import-gpx-fit-apple-health/">GPX, FIT ou Apple Health</a> e as fotos daquele dia encontram seu lugar.',
    alt: 'Configurações do vídeo: formato 9:16, 1:1 ou 16:9, duração de 15, 30 ou 60 segundos, qualidade 1080p30, 1080p60 ou 4K30, e uma linha que diz 5 pausas, 6,0 s do seu vídeo de 30 s, acima dos botões Pré-visualização e Gerar',
  },
  private: {
    heading: 'Feito no seu iPhone, não no servidor de alguém',
    intro:
      'Muitas ferramentas de vídeo de rota funcionam online: você se cadastra, envia sua trilha e suas fotos e espera o vídeo voltar. O Traceata faz o contrário.',
    table: {
      online: 'Criadores de vídeo online',
      traceata: 'Traceata',
      rows: [
        { label: 'Conta', online: 'Geralmente necessária', traceata: 'Nenhuma, nunca' },
        { label: 'Sua trilha e suas fotos', online: 'Enviadas para gerar o vídeo', traceata: 'Ficam no seu iPhone' },
        { label: 'Geração', online: 'Nos servidores deles, às vezes em fila', traceata: 'No seu celular, na hora' },
        {
          label: 'Preço',
          online: 'Muitas vezes uma assinatura',
          traceata: '5 viagens grátis, ou pague uma vez para ter ilimitadas',
        },
      ],
    },
    servers:
      'O Traceata não tem nenhum servidor, então suas viagens não têm para onde ir. <a href="/private-trip-journal/">Por que a privacidade importa em um diário de viagem →</a>',
    compare:
      'Vindo de outro app? Veja como o Traceata se compara ao <a href="/relive-alternative/">Relive</a>, ao <a href="/strava-alternative/">Strava</a>, ao <a href="/rever-alternative/">REVER</a> e ao <a href="/scenic-alternative/">Scenic</a>.',
  },
  faqHeading: 'Perguntas',
  more: {
    heading: 'Mais do Traceata',
    links: [
      {
        href: '/private-trip-journal/',
        title: 'Um diário de viagem privado',
        text: 'Cada viagem guardada como uma página, só no seu celular.',
      },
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
