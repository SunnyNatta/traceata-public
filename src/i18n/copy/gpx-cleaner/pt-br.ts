import type { GpxCleanerCopy } from './en';

const copy: GpxCleanerCopy = {
  title: 'Limpador GPX: corrija picos de GPS e reduza pontos | Traceata',
  description:
    'Remova picos de GPS e aglomerados de paradas de uma trilha GPX e reduza para 500, 2.000 ou 10.000 pontos. Grátis, no navegador, sem envio.',

  faqs: [
    {
      q: 'Meu arquivo é enviado?',
      a: 'Não. O limpador lê seu arquivo no seu navegador, no seu próprio aparelho. Ele nunca é enviado, armazenado ou mandado para lugar nenhum, e nada fica guardado depois que você fecha a página. A única coisa que a página baixa é o fundo do mapa, do OpenFreeMap.',
    },
    {
      q: 'Por que minha trilha tem picos?',
      a: 'O sinal de GPS pode ricochetear em prédios, túneis e paredões de cânion, e aí um único ponto cai a centenas de metros de onde você estava. A trilha salta para fora e volta direto. Os picos somam uma distância que você nunca percorreu e uma velocidade máxima que você nunca atingiu.',
    },
    {
      q: 'A limpeza vai mudar minha distância?',
      a: 'Normalmente ela fica um pouco menor, e bem menor quando havia picos. A tabela Antes e Depois mostra pontos, distância, velocidade máxima e subida das duas versões e marca cada valor que muda mais de 1 por cento.',
    },
    {
      q: 'Quantos pontos meu aparelho GPS aceita?',
      a: 'Depende do aparelho. Procure no manual ou na página de suporte o máximo de pontos em uma trilha e escolha um limite igual ou menor. O limpador mantém as curvas que importam e sempre mantém o início e o fim de cada segmento, então o formato da rota se mantém.',
    },
    {
      q: 'Ele mantém os dados de frequência cardíaca?',
      a: 'Sim, em cada ponto que ele mantém. Um ponto removido leva junto a própria frequência cardíaca, cadência e outros dados de sensores, e os pontos que ficam não são alterados. Pontos de passagem e rotas planejadas nunca são mexidos.',
    },
    {
      q: 'Ele preenche a elevação que falta?',
      a: 'Não. Isso precisaria de um serviço de elevação, o que significa enviar sua trilha para o servidor de outra pessoa. O limpador só remove pontos; ele nunca adiciona nem altera dados.',
    },
  ],

  og: {
    title: 'Limpador GPX: remova picos de GPS e reduza pontos, sem upload',
    description:
      'Solte um arquivo GPX, veja os picos e aglomerados de paradas que seriam removidos e baixe uma trilha mais limpa. Tudo acontece no seu navegador.',
  },
  tool: {
    name: 'Limpador GPX do Traceata',
    requirements: 'Requer um navegador com WebGL para o mapa',
  },
  steps: [
    { title: 'Escolha o arquivo.', body: 'Solte um arquivo .gpx acima ou escolha um.' },
    { title: 'Confira o que sai.', body: 'Os picos aparecem como pontos vermelhos no mapa.' },
    {
      title: 'Reduza se precisar.',
      body: 'Escolha um limite de pontos para aparelhos GPS mais antigos ou sites.',
    },
    { title: 'Aplique e baixe.', body: 'Desfazer está lá se você mudar de ideia.' },
  ],
  privacy: [
    'O limpador lê seu arquivo no seu navegador. Ele nunca é enviado, armazenado ou mandado para lugar nenhum.',
    'Seu arquivo original não é alterado. Baixar salva um novo arquivo.',
    'Para desenhar o mapa, seu navegador carrega blocos de mapa do <a href="https://openfreemap.org/">OpenFreeMap</a>. O servidor de mapas vê qual área você está olhando, nunca o seu arquivo.',
  ],
  app: {
    heading: 'Trilhas que ficam certas desde o início',
    body: 'O Traceata, nosso app para iPhone, grava suas viagens no celular e as guarda lá, com suas fotos e notas. Ele também importa arquivos GPX, KML e FIT.',
  },
  kicker: 'Limpador GPX grátis',
  heading: 'Limpe uma trilha GPX.',
  dek: 'Remova saltos de GPS e o emaranhado de pontos das paradas longas e reduza a trilha aos pontos que seu aparelho aceita. Seu arquivo é lido aqui, no seu navegador, e nunca sai do seu aparelho.',
  toolLabel: 'Limpador GPX',
  howToHeading: 'Como limpar um arquivo GPX',
  dropTitle: 'Solte um arquivo GPX para limpar',
  dropButton: 'Escolher um arquivo GPX',
  reference: {
    heading: 'O que cada regra faz',
    intro:
      'As regras rodam nesta ordem. Cada uma mostra quantos pontos remove, e a tabela mostra os números antes e depois.',
    rows: [
      {
        label: 'Remover picos de GPS',
        body: 'Um ponto é um pico quando a trilha salta até ele e volta muito mais rápido do que sua atividade permite (30 km/h a pé, 120 km/h de bicicleta, 300 km/h de carro, 1.000 km/h de barco, na neve ou no ar), ou, sem horários, quando ele está a mais de 50 m dos dois vizinhos e muito mais longe do que eles estão um do outro. O primeiro ou o último ponto só sai quando está a mais de 500 m do resto da trilha.',
      },
      {
        label: 'Juntar aglomerados de paradas',
        body: 'Uma sequência de pontos que fica a menos de 5, 10 ou 25 m de onde começou por pelo menos um minuto (ou cinco pontos, sem horários) mantém só o primeiro e o último ponto, então a duração da parada continua no arquivo.',
      },
      {
        label: 'Remover pontos duplicados',
        body: 'Um ponto no mesmo lugar, e no mesmo horário, que o anterior.',
      },
      {
        label: 'Reduzir para no máximo',
        body: 'Descarta os pontos que menos importam para o formato, até a trilha caber no limite que você escolher. O início e o fim de cada segmento ficam. A dica diz o quão larga uma curva precisa ser para sobreviver.',
      },
    ],
  },
};

export default copy;
