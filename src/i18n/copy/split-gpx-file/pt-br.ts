import type { SplitGpxFileCopy } from './en';

const copy: SplitGpxFileCopy = {
  title: 'Dividir arquivo GPX por dia ou distância, grátis | Traceata',
  description:
    'Divida uma trilha GPX em dias, etapas ou partes iguais, ou corte onde quiser. Grátis e no seu navegador: o arquivo nunca é enviado.',

  faqs: [
    {
      q: 'Meu arquivo GPX é enviado?',
      a: 'Não. O divisor lê seu arquivo no seu navegador, no seu próprio aparelho. Ele nunca é enviado, armazenado ou mandado para lugar nenhum, e nada fica guardado depois que você fecha a página. A única coisa que a página baixa é o fundo do mapa, do OpenFreeMap.',
    },
    {
      q: 'Qual fuso horário o Dividir por dia usa?',
      a: 'Por padrão, o fuso horário gravado nos próprios horários do arquivo, então um dia termina à meia-noite de onde você estava pedalando. Você pode trocar para o fuso horário deste aparelho. Dias sem pontos não geram nenhuma parte.',
    },
    {
      q: 'Por que o ponto de corte está nas duas partes?',
      a: 'Quando você divide em partes iguais ou nos pontos que escolher, o ponto de corte termina uma parte e começa a seguinte, para que as partes se encontrem no mapa sem buraco. Dividir por dia ou nas paradas coloca cada ponto em exatamente uma parte.',
    },
    {
      q: 'O que acontece com os pontos de passagem e as rotas?',
      a: 'Cada ponto de passagem vai para a parte com o ponto mais próximo dele, ou para todas as partes se você marcar Copiar pontos de passagem para todas as partes. As rotas planejadas do arquivo ficam na parte 1. Frequência cardíaca, cadência e outras extensões ficam em cada ponto.',
    },
    {
      q: 'Como abro o ZIP no iPhone?',
      a: 'Toque no ZIP no app Arquivos e o iPhone o descompacta em uma pasta. Para usar uma parte, abra-a dali, ou use Baixar em uma única parte.',
    },
    {
      q: 'Existe limite de tamanho?',
      a: 'Até 100 MB para o arquivo que você abre, o mesmo limite do app Traceata. É possível dividir em até 100 partes.',
    },
  ],

  og: {
    title: 'Dividir um arquivo GPX: um arquivo por dia ou etapa, sem upload',
    description:
      'Solte um arquivo GPX, escolha como cortá-lo e baixe as partes uma por uma ou em um ZIP. Tudo acontece no seu navegador.',
  },
  tool: {
    name: 'Divisor de GPX do Traceata',
    requirements: 'Requer um navegador com WebGL para o mapa',
  },
  steps: [
    { title: 'Escolha o arquivo.', body: 'Solte um arquivo .gpx acima ou escolha um.' },
    {
      title: 'Escolha como dividir.',
      body: 'Por dia, nas paradas, em partes iguais ou nos pontos que você escolher no mapa.',
    },
    {
      title: 'Confira as partes.',
      body: 'Cada parte aparece na lista com a distância e o tempo, e é desenhada com sua própria cor.',
    },
    { title: 'Baixe.', body: 'Uma parte de cada vez, ou todas em um ZIP.' },
  ],
  privacy: [
    'O divisor lê seu arquivo no seu navegador. Ele nunca é enviado, armazenado ou mandado para lugar nenhum.',
    'Seu arquivo original não é alterado. Cada download é um novo arquivo.',
    'Para desenhar o mapa, seu navegador carrega blocos de mapa do <a href="https://openfreemap.org/">OpenFreeMap</a>. O servidor de mapas vê qual área você está olhando, nunca o seu arquivo.',
  ],
  app: {
    heading: 'Uma viagem, com todos os seus dias',
    body: 'O Traceata, nosso app para iPhone, importa arquivos GPX, KML e FIT e guarda cada viagem com as fotos e notas, no seu celular. Sem conta.',
  },
  kicker: 'Divisor de GPX grátis',
  heading: 'Divida um arquivo GPX em dias ou etapas.',
  dek: 'Corte uma gravação longa em um arquivo por dia, nas paradas longas, em partes iguais ou onde você quiser. O arquivo é lido aqui, no seu navegador, e nunca sai do seu aparelho.',
  toolLabel: 'Divisor de GPX',
  howToHeading: 'Como dividir um arquivo GPX',
  dropTitle: 'Solte um arquivo GPX para dividir',
  dropButton: 'Escolher um arquivo GPX',
};

export default copy;
