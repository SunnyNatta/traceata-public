import type { LocationHistoryViewerCopy } from './en';

/** Google's own help page on exporting the Timeline (linked from an answer and a step). */
const GOOGLE_HELP = 'https://support.google.com/maps/answer/6258979';

const copy: LocationHistoryViewerCopy = {
  title: 'Visualizador do histórico de localização do Google | Traceata',
  description:
    'Abra a exportação da Linha do tempo do Google Maps no navegador: mapa de calor, viagens, lugares e países por ano. Nada é enviado.',
  faqs: [
    {
      q: 'Meu histórico de localização é enviado?',
      a: 'Não. O visualizador lê seu arquivo no seu navegador, no seu próprio aparelho. Ele nunca é enviado, armazenado ou mandado para lugar nenhum, e fechar a página o apaga. A única coisa que sai do seu aparelho é um pedido de blocos de mapa, e só depois que você toca em Mostrar no mapa.',
    },
    {
      q: 'Como exporto minha Linha do tempo do Google Maps?',
      a: 'O Google explica isso na própria página de ajuda. Os passos mudam conforme o celular e a versão do app, então siga a página do Google em vez de uma cópia dela aqui.',
      link: { href: GOOGLE_HELP, label: 'Gerenciar a Linha do tempo do Google Maps (Ajuda do Google Maps)' },
    },
    {
      q: 'Quais arquivos ele abre?',
      a: 'Exportações da Linha do tempo do app Google Maps, nos dois formatos que o app grava (um objeto com semanticSegments ou uma lista de segmentos), e o antigo Records.json do Google Takeout. Outros arquivos JSON são recusados com uma mensagem.',
    },
    {
      q: 'Por que faltam algumas viagens?',
      a: 'Uma viagem precisa de pelo menos uma noite a mais de 100 km de onde você mora, e o visualizador descobre isso por onde você estava às 3 da manhã. Se a exportação tiver falhas, ou se você passou a noite a menos de 100 km, nenhuma viagem aparece.',
    },
    {
      q: 'Meu arquivo é enorme. Ele vai abrir?',
      a: 'Arquivos de até 512 MB podem abrir. Um computador se sai melhor que um celular: o arquivo inteiro precisa caber na memória do navegador. Se a memória do navegador acabar, a página avisa.',
    },
    {
      q: 'Posso colocar uma viagem no app Traceata?',
      a: 'Sim. Toque em Salvar como GPX em uma viagem ou um dia e importe o arquivo no app Traceata, que lê GPX.',
    },
  ],
  og: {
    title: 'Veja seu histórico de localização sem entregá-lo a ninguém',
    description:
      'Abra o arquivo da Linha do tempo exportado do Google Maps e veja onde você esteve, por ano. Ele é lido no seu navegador e nunca sai do seu aparelho.',
  },
  tool: { name: 'Visualizador de histórico de localização do Traceata' },
  steps: [
    {
      title: 'Exporte sua Linha do tempo.',
      body: `No app Google Maps, procure a opção de exportar os dados da Linha do tempo, ou use uma exportação antiga do Google Takeout. Veja a <a href="${GOOGLE_HELP}" rel="noopener">página de ajuda do Google</a>.`,
    },
    {
      title: 'Abra o arquivo aqui.',
      body: 'Solte-o na página ou escolha-o. Ele é lido no seu aparelho.',
    },
    { title: 'Escolha um ano.', body: 'Veja o mapa de calor, suas viagens, lugares e países.' },
    {
      title: 'Salve uma viagem como GPX.',
      body: 'Abra no visualizador GPX ou importe no app Traceata.',
    },
  ],
  privacy: [
    'Seu histórico de localização é lido no seu navegador. Ele nunca é enviado, armazenado ou mandado para lugar nenhum, e fechar a página o apaga.',
    'Onde você mora é calculado no seu aparelho para encontrar suas viagens. Isso nunca é mostrado e fica fora dos arquivos GPX que você salva.',
    'O mapa fica desligado até você abri-lo. Aí seu navegador carrega blocos de mapa do OpenFreeMap para as áreas que você olha; o servidor de mapas vê essas áreas, nunca o seu arquivo.',
  ],
  app: {
    heading: 'Guarde suas viagens, não cada passo seu',
    body: 'O Traceata, nosso app para iPhone, grava as viagens que você escolhe, com suas fotos e notas, e as guarda no seu celular. Ele importa arquivos GPX, então uma viagem salva aqui pode entrar direto. <a href="/google-maps-timeline-alternative/">Compare com a Linha do tempo do Google Maps</a>.',
  },
  kicker: 'Visualizador de histórico de localização grátis',
  heading: 'Veja seu histórico de localização sem entregá-lo a ninguém.',
  dek: 'Abra o arquivo da Linha do tempo exportado do Google Maps e veja onde você esteve, ano a ano, com suas viagens, lugares e países. O arquivo é lido aqui, no seu navegador, e nunca sai do seu aparelho.',
  toolLabel: 'Visualizador de histórico de localização',
  howToHeading: 'Como ver sua Linha do tempo do Google Maps',
  workspace: {
    dropTitle: 'Solte aqui seu arquivo de histórico de localização',
    dropButton: 'Escolher o arquivo',
    dropFine:
      'Seu histórico de localização é lido neste navegador. Ele nunca é enviado e nada fica guardado, nem depois de recarregar a página.',
    again: 'Abrir outro arquivo',
    units: 'Unidades',
    kilometres: 'Quilômetros',
    miles: 'Milhas',
    nautical: 'Náuticas',
    year: 'Ano',
    month: 'Mês',
    stats: {
      distance: 'Distância percorrida',
      places: 'Lugares visitados',
      countries: 'Países',
      days: 'Dias registrados',
    },
    ways: 'Meios de locomoção',
    waysEmpty: 'Nenhum deslocamento com distância neste período.',
    waysCaption: 'Distância por meio de locomoção',
    wayColumn: 'Meio de locomoção',
    distanceColumn: 'Distância',
    shareColumn: 'Parcela',
    countries: 'Países',
    countriesEmpty: 'Nenhum país encontrado neste período.',
    map: 'Mapa',
    mapShow: 'Mostrar no mapa',
    mapHint:
      'Carrega blocos de mapa do OpenFreeMap para as áreas que você olha. O servidor de mapas vê essas áreas, nunca o seu arquivo.',
    mapLabel: 'Mapa do seu histórico de localização',
    mapUnavailable: 'Este navegador não consegue desenhar o mapa. Os números acima continuam funcionando.',
    fit: 'Mostrar tudo',
    trips: 'Viagens',
    tripsHint:
      'Uma viagem é uma sequência de noites passadas a mais de 100 km de onde você mora. Onde você mora é calculado neste aparelho e nunca é mostrado.',
    tripsEmpty: 'Nenhuma viagem encontrada neste período.',
    day: 'Um dia',
    pickDay: 'Escolher um dia',
    dayEmpty: 'Nada foi registrado neste dia.',
    hide: 'Esconder em volta de casa',
    hideHint:
      'Deixa de fora dos arquivos GPX que você salva tudo o que estiver a menos de 500 m de onde você mora. Isso nunca é mostrado nem gravado.',
  },
};

export default copy;
