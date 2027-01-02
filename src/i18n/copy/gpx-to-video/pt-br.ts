import type { GpxToVideoCopy } from './en';

const copy: GpxToVideoCopy = {
  title: 'GPX para vídeo: anime sua rota, grátis, sem upload | Traceata',
  description:
    'Transforme um arquivo GPX em um vídeo da viagem: a rota se desenha no mapa enquanto distância, tempo e subida sobem. Grátis, no navegador.',
  faqs: [
    {
      q: 'Meu arquivo GPX é enviado para fazer o vídeo?',
      a: 'Não. Seu navegador lê o arquivo e desenha cada quadro no seu aparelho. Só o fundo do mapa é baixado, do OpenFreeMap.',
    },
    {
      q: 'O que eu recebo?',
      a: 'Um arquivo MP4 em 720p ou 1080p, vertical, quadrado ou horizontal, com 15, 30 ou 60 segundos, pronto para Instagram, TikTok, YouTube ou uma mensagem.',
    },
    {
      q: 'Funciona no iPhone e no Android?',
      a: 'Sim, em uma versão recente do Safari, Chrome, Edge ou Firefox. Um celular demora um pouco mais que um computador para fazer o vídeo.',
    },
    {
      q: 'Meu arquivo não tem horários. Ainda dá para fazer um vídeo?',
      a: 'Sim. A rota então se desenha em ritmo constante ao longo do percurso, e o tempo fica de fora das estatísticas.',
    },
    {
      q: 'Por que há um crédito do mapa no canto?',
      a: 'O mapa é feito com dados do OpenStreetMap, cuja licença pede crédito sempre que o mapa é mostrado, inclusive em um vídeo.',
    },
  ],
  og: {
    title: 'GPX para vídeo: anime sua rota no navegador',
    description:
      'Solte um arquivo GPX e receba um MP4 em que a rota se desenha no mapa enquanto distância, tempo e subida sobem. Nada é enviado.',
  },
  tool: {
    name: 'GPX para vídeo do Traceata',
    requirements: 'Requer um navegador com WebGL e codificação de vídeo WebCodecs',
  },
  steps: [
    {
      title: 'Abra a trilha.',
      body: 'Solte um arquivo GPX, ou um KML, TCX ou GeoJSON. Adicione fotos na aba Fotos se quiser que elas apareçam no vídeo.',
    },
    {
      title: 'Escolha o formato e a duração.',
      body: 'Vertical para stories, quadrado para o feed, horizontal para uma tela. 15, 30 ou 60 segundos, em 720p ou 1080p.',
    },
    {
      title: 'Crie e salve o MP4.',
      body: 'Seu navegador desenha cada quadro e salva um MP4 que você pode postar em qualquer lugar. Nada é enviado.',
    },
  ],
  privacy: [
    'Sua trilha e suas fotos são lidas no seu navegador. O vídeo é feito no seu aparelho, e nada disso é enviado, armazenado ou mandado para lugar nenhum.',
    'Para desenhar o mapa, seu navegador carrega blocos de mapa do <a href="https://openfreemap.org/">OpenFreeMap</a>. O servidor de mapas vê qual área você está olhando, nunca os seus arquivos.',
  ],
  app: {
    heading: 'Quer mapas de satélite e suas fotos escolhidas para você?',
    body: 'O app Traceata no iPhone grava a viagem, encontra suas fotos pela data e pelo lugar e faz o vídeo com mapas de satélite, notas e até 4K. Guarde até 5 viagens de graça. <a href="/trip-video/">Veja os vídeos da viagem no app</a>.',
  },
  kicker: 'Ferramenta grátis',
  heading: 'Transforme um arquivo GPX em um vídeo da viagem',
  dek: 'A rota se desenha pelo mapa enquanto a distância, o tempo e a subida vão subindo. Suas fotos podem aparecer onde você as tirou. Tudo é feito no seu navegador, e nada é enviado.',
  toolLabel: 'GPX para vídeo',
  howToHeading: 'Como transformar um arquivo GPX em vídeo',
  dropTitle: 'Solte um arquivo GPX para fazer um vídeo',
  dropButton: 'Escolher um arquivo GPX',
};

export default copy;
