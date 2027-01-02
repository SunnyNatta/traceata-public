import type { GpxConverterCopy } from './en';

const copy: GpxConverterCopy = {
  title: 'Conversor GPX: KML, KMZ, GeoJSON, TCX, CSV | Traceata',
  description:
    'Converta GPX em KML, KMZ, GeoJSON, TCX ou CSV, e de volta. Grátis, e o arquivo é convertido no seu navegador: ele nunca é enviado.',

  faqs: [
    {
      q: 'Meu arquivo é enviado?',
      a: 'Não. O conversor lê seu arquivo no seu navegador, no seu próprio aparelho, e também grava o novo arquivo ali. Ele nunca é enviado, armazenado ou mandado para lugar nenhum, e nada fica guardado depois que você fecha a página. A única coisa que a página baixa é o fundo do mapa, do OpenFreeMap.',
    },
    {
      q: 'Ele converte arquivos FIT?',
      a: 'Ainda não. FIT é um formato binário da Garmin e de outras marcas, e lê-lo exige muito mais código do que os outros formatos. O app Traceata no iPhone importa arquivos FIT, além de GPX e KML.',
    },
    {
      q: 'Por que as cores do meu KML sumiram?',
      a: 'Um arquivo KML pode ter cores, ícones e pastas, mas uma trilha em GPX, GeoJSON, TCX ou CSV não tem lugar para isso, então o conversor não os lê. O KML gravado aqui tem um só estilo de linha, dourado, igual para todas as trilhas.',
    },
    {
      q: 'Como abro um CSV no Excel com os acentos certos?',
      a: 'O CSV é salvo em UTF-8 com marca de ordem de bytes (BOM), que o Excel e o Numbers usam para mostrar os acentos corretamente. Abra pelo menu Arquivo, Abrir, ou arraste o arquivo para o app. Se o Excel ainda mostrar caracteres estranhos, use Dados, De Texto/CSV e escolha UTF-8.',
    },
    {
      q: 'O que é um arquivo KMZ?',
      a: 'Um KMZ é um arquivo KML compactado, muitas vezes com ícones ou fotos junto. O Google Earth salva nesse formato. O conversor abre o KML que está dentro e salva o KMZ como um zip com apenas um doc.kml.',
    },
    {
      q: 'Por que o TCX está desativado?',
      a: 'TCX é um formato de atividade e precisa de um horário em cada ponto. Uma rota de uma ferramenta de planejamento, ou um arquivo que perdeu os horários, não tem nenhum, então o TCX fica desligado para ele. GPX, KML, GeoJSON e CSV continuam funcionando.',
    },
  ],

  og: {
    title: 'Conversor GPX: KML, KMZ, GeoJSON, TCX, CSV, sem upload',
    description:
      'Solte um arquivo GPS, confira no mapa e salve como GPX, KML, KMZ, GeoJSON, TCX ou CSV. Tudo acontece no seu navegador.',
  },
  tool: {
    name: 'Conversor de arquivos GPS do Traceata',
    requirements: 'Requer um navegador com WebGL para o mapa',
  },
  steps: [
    {
      title: 'Escolha o arquivo.',
      body: 'GPX, KML, KMZ, GeoJSON, TCX ou CSV; o formato é detectado para você.',
    },
    { title: 'Confira o mapa.', body: 'Ele mostra o que foi lido.' },
    { title: 'Escolha o novo formato.', body: 'Avisos dizem o que não é levado junto.' },
    { title: 'Baixe.', body: 'O novo arquivo é salvo no seu aparelho.' },
  ],
  privacy: [
    'O conversor lê seu arquivo no seu navegador. Ele nunca é enviado, armazenado ou mandado para lugar nenhum.',
    'Seu arquivo original não é alterado. Baixar salva um novo arquivo.',
    'Para desenhar o mapa, seu navegador carrega blocos de mapa do <a href="https://openfreemap.org/">OpenFreeMap</a>. O servidor de mapas vê qual área você está olhando, nunca o seu arquivo.',
  ],
  app: {
    heading: 'Leve suas trilhas para um diário de viagem',
    body: 'O Traceata, nosso app para iPhone, importa arquivos GPX, KML e FIT e guarda cada viagem no seu celular, com as fotos e notas. Sem conta.',
  },
  kicker: 'Conversor de arquivos GPS grátis',
  heading: 'Converta GPX, KML, GeoJSON, TCX e CSV.',
  dek: 'Leve uma trilha entre apps, mapas e planilhas. O arquivo é convertido aqui, no seu navegador, e nunca sai do seu aparelho.',
  toolLabel: 'Conversor de arquivos GPS',
  howToHeading: 'Como converter um arquivo GPS',
  dropTitle: 'Solte um arquivo GPS para converter',
  dropButton: 'Escolher um arquivo',
  dropFine: 'GPX, KML, KMZ, GeoJSON, TCX ou CSV. Seu arquivo é lido neste navegador e nunca é enviado.',
  reference: {
    heading: 'O que cada formato guarda',
    intro:
      'Todo formato guarda a linha de uma trilha. Eles diferem no que mais conseguem guardar, por isso a aba Exportar lista o que não será levado junto antes de você baixar.',
    regionLabel: 'O que cada formato guarda',
    formatColumn: 'Formato',
    columns: ['Trilhas', 'Horários', 'Elevação', 'Pontos de passagem', 'Dados de sensores'],
    yes: 'Sim',
    no: 'Não',
  },
};

export default copy;
