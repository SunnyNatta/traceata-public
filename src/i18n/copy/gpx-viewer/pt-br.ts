import type { GpxViewerCopy } from './en';

const copy: GpxViewerCopy = {
  title: 'Visualizador e editor GPX grátis, sem upload | Traceata',
  description:
    'Veja um arquivo GPX no mapa com as estatísticas, depois corte, esconda sua casa ou junte com outros arquivos. Grátis e nada é enviado.',

  faqs: [
    {
      q: 'Meu arquivo GPX é enviado para algum lugar?',
      a: 'Não. O arquivo é lido pelo seu navegador, no seu próprio aparelho. Ele nunca é enviado, armazenado ou mandado para lugar nenhum, e nada fica guardado depois que você fecha a página. A única coisa que a página baixa é o fundo do mapa, do OpenFreeMap.',
    },
    {
      q: 'Custa alguma coisa ou precisa de conta?',
      a: 'Não. O visualizador GPX é grátis, não tem conta e não tem limite de quantos arquivos você abre. Abrir outro arquivo simplesmente substitui o que está na tela.',
    },
    {
      q: 'Funciona no iPhone?',
      a: 'Sim. Toque em Escolher um arquivo GPX e selecione-o no app Arquivos, no iCloud Drive ou numa pasta onde você o salvou a partir do Mail ou do AirDrop. Use dois dedos para mover o mapa, assim um dedo continua rolando a página.',
    },
    {
      q: 'Por que a subida é menor do que em outro app?',
      a: 'Cada app suaviza a elevação de um jeito. Este visualizador conta a subida e a descida do mesmo jeito que o app Traceata: soma as mudanças entre os pontos e ignora qualquer mudança menor que 3 metros, o que filtra o ruído do GPS.',
    },
    {
      q: 'Por que não vejo o tempo nem a velocidade?',
      a: 'Tempo e velocidade precisam de um horário em cada ponto. Arquivos feitos por ferramentas de planejamento ou criadores de rotas muitas vezes só têm posições, então o visualizador mostra a distância e a elevação e deixa o tempo e a velocidade de fora.',
    },
    {
      q: 'Posso editar um arquivo GPX aqui?',
      a: 'Sim. A aba Cortar corta o início e o fim da trilha, esconde tudo perto da sua casa ou do lugar onde você terminou e remove horários ou dados de frequência cardíaca. A aba Limpar remove picos de GPS e aglomerados de paradas longas e pode reduzir a trilha a um limite de pontos. A aba Dividir corta uma trilha longa em dias, etapas ou partes iguais. A aba Fotos coloca suas fotos na trilha pelo horário e pode adicioná-las como pontos de passagem. Toda mudança pode ser desfeita, e Baixar GPX salva o resultado como um novo arquivo.',
    },
    {
      q: 'Posso fazer um vídeo da minha trilha?',
      a: 'Sim. A aba Vídeo transforma a trilha em um MP4 em que a rota se desenha sozinha no mapa, com a distância, o tempo e a subida subindo junto. Ele é feito no seu navegador e nada é enviado.',
    },
    {
      q: 'Posso ver minhas fotos na trilha?',
      a: 'Sim. Adicione fotos JPEG na aba Fotos. Cada uma é colocada onde você estava quando a tirou, pelo horário, do mesmo jeito que o app Traceata faz. Suas fotos não são enviadas nem alteradas.',
    },
    {
      q: 'Posso juntar arquivos GPX aqui?',
      a: 'Sim. Solte vários arquivos juntos, ou abra um e use a aba Juntar para adicionar os outros. Eles são colocados em ordem de horário, você escolhe como uni-los e Baixar GPX salva a viagem inteira como um arquivo só.',
    },
    {
      q: 'O arquivo original é alterado?',
      a: 'Não. Nada é gravado de volta no seu arquivo. Baixar GPX salva uma nova cópia, e o arquivo que você abriu fica exatamente como estava.',
    },
    {
      q: 'Ele abre arquivos KML, FIT ou TCX?',
      a: 'Sim para KML, KMZ, GeoJSON, TCX e CSV: eles abrem como um GPX, e Exportar salva em outro formato. FIT ainda não é compatível; o app Traceata no iPhone importa arquivos FIT.',
    },
    {
      q: 'Qual o tamanho máximo de arquivo que ele abre?',
      a: 'Até 100 MB, o mesmo limite do app Traceata. Uma caminhada de um dia abre na hora; arquivos com semanas de pontos podem levar alguns segundos no celular.',
    },
  ],

  og: {
    title: 'Visualizador GPX grátis: sua trilha no mapa, sem upload',
    description:
      'Solte um arquivo GPX para ver a rota, a distância, o tempo, a velocidade, a subida e a elevação. Tudo acontece no seu navegador.',
  },
  tool: {
    name: 'Visualizador e editor GPX do Traceata',
    requirements: 'Requer um navegador com WebGL para o mapa',
  },
  steps: [
    {
      title: 'Escolha o arquivo.',
      body: 'Solte um arquivo .gpx na caixa acima ou escolha um (KML, KMZ, GeoJSON, TCX e CSV também abrem). No iPhone ele abre pelo app Arquivos, então arquivos GPX salvos do Mail, do AirDrop ou do iCloud Drive funcionam.',
    },
    {
      title: 'Veja no mapa.',
      body: 'Cada trilha e cada rota ganha sua própria cor, com as rotas tracejadas. O marcador redondo é o início e a bandeira é o fim. Toque no alfinete de um ponto de passagem para ler o nome e a nota.',
    },
    {
      title: 'Leia o painel.',
      body: 'Distância, tempo, velocidade, subida e o ponto mais alto e o mais baixo ficam no painel de informações. No celular, arraste-o para cima para ver mais, ou para baixo para ver mais do mapa. Passe pelos gráficos de velocidade e elevação para ver onde aconteceu cada parte da viagem.',
    },
    {
      title: 'Edite se precisar.',
      body: 'Use as abas no topo do painel para cortar o arquivo, limpar picos de GPS, dividir em dias ou etapas, juntar com outros ou exportar como KML, GeoJSON, TCX ou CSV. Toda mudança pode ser desfeita, e Baixar GPX salva o resultado.',
    },
    {
      title: 'Abra o próximo.',
      body: 'Um novo arquivo substitui o que está na tela. Para unir vários arquivos, solte-os juntos ou use a aba Juntar, ou adicione suas fotos para vê-las na rota. Nada é salvo.',
    },
  ],
  privacy: [
    'A maioria dos visualizadores GPX on-line envia seu arquivo para o servidor deles para desenhá-lo. Este não: o arquivo é lido pelo seu navegador, no seu aparelho, e some quando você fecha a página. Sem conta, sem cookies, sem cópia guardada.',
    'Para desenhar ruas e relevo, seu navegador baixa blocos de mapa do <a href="https://openfreemap.org/">OpenFreeMap</a>. Como em qualquer site, o servidor de mapas vê seu endereço IP e qual parte do mapa você está olhando, mas nunca a sua trilha.',
  ],
  app: {
    heading: 'Guarde suas viagens junto com suas fotos',
    body: 'O Traceata, nosso app para iPhone, importa arquivos GPX, KML e FIT e treinos do Apple Health (<a href="/blog/import-gpx-fit-apple-health/">como trazer viagens antigas</a>) e coloca na rota as fotos que você tirou. Como este visualizador, ele guarda tudo no seu aparelho.',
  },
  kicker: 'Visualizador e editor GPX grátis',
  heading: 'Veja e edite um arquivo GPX sem fazer upload.',
  dek: 'Solte um arquivo GPX para ver a rota, os números e os gráficos, depois corte, esconda onde você mora e baixe uma cópia limpa. Seu arquivo é lido aqui mesmo, no seu navegador, e nunca sai do seu aparelho.',
  toolLabel: 'Área de trabalho GPX',
  howToHeading: 'Como ver um arquivo GPX',
  reference: {
    heading: 'O que os números significam',
    intro:
      'O visualizador calcula cada número do mesmo jeito que o app Traceata quando importa um GPX, então um arquivo mostra os mesmos valores aqui e no app. Todas as trilhas, segmentos e rotas do arquivo contam como uma só viagem.',
    rows: [
      {
        label: 'Distância',
        body: 'A distância entre cada par de pontos, medida sobre a superfície da Terra, somada.',
      },
      { label: 'Tempo', body: 'Do horário do primeiro ponto ao do último. Precisa de um horário em cada ponto.' },
      { label: 'Velocidade média', body: 'Distância dividida pelo tempo.' },
      {
        label: 'Vel. máxima',
        body: 'O trecho mais rápido de 5 a 10 segundos, depois de descartar saltos de GPS, para que um ponto ruim não mostre 300 km/h.',
      },
      {
        label: 'Subida e descida',
        body: 'As subidas e descidas entre os pontos, ignorando mudanças menores que 3 metros, que na maioria são ruído do GPS.',
      },
      { label: 'Mais alto e mais baixo', body: 'A elevação máxima e a mínima do arquivo.' },
      {
        label: 'Camada do mapa',
        body: 'Colore a rota pela velocidade (de rápido a parado, numa escala para caminhada, ciclismo ou carro) ou pela elevação. Precisa de horários ou elevação no arquivo.',
      },
    ],
  },
};

export default copy;
