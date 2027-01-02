import type { TravelYearPosterCopy } from './en';

const copy: TravelYearPosterCopy = {
  title: 'Seu ano de viagens em um pôster, a partir de GPX | Traceata',
  description:
    'Transforme um ano de arquivos GPX em um pôster com cada rota, sua distância, subida, dias em movimento e países. Grátis, privado, no navegador.',
  faqs: [
    {
      q: 'Meus arquivos são enviados?',
      a: 'Não. A ferramenta lê seus arquivos GPX no seu navegador, no seu próprio aparelho, e também desenha o pôster ali. Nada é enviado, armazenado ou mandado para lugar nenhum, e nada fica guardado depois que você fecha a página. Nenhum serviço de mapas é usado.',
    },
    {
      q: 'De onde vêm as fronteiras?',
      a: 'Do Natural Earth, um conjunto de dados de mapas em domínio público: países, e os estados, províncias ou condados dentro deles. As fronteiras vêm com este site e são simplificadas, então são desenhadas no seu aparelho e a página não pede nada a nenhum serviço de mapas. As regiões de um país só são carregadas quando uma das suas trilhas passa por ele.',
    },
    {
      q: 'O que conta como região?',
      a: 'O primeiro nível dentro de um país, como o Natural Earth desenha: estados nos Estados Unidos, províncias no Canadá, Länder na Alemanha. Alguns países são divididos em partes menores, então o Reino Unido mostra condados e a França mostra departamentos. Uma região conta quando pelo menos 3 pontos das suas trilhas simplificadas caem dentro dela. Quando todas as suas viagens ficam em um só país, o pôster mostra suas regiões no lugar do país.',
    },
    {
      q: 'Por que um país por onde passei não aparece?',
      a: 'Um país aparece quando pelo menos 3 pontos das suas trilhas simplificadas caem dentro dele, então uma estrada que só encosta numa fronteira não adiciona o vizinho. As fronteiras também são simplificadas, então um país muito pequeno, ou um trecho curto perto de uma costa, pode ficar de fora.',
    },
    {
      q: 'Posso fazer um pôster de todos os meus anos?',
      a: 'Sim. Escolha Todos os anos na lista Ano. Arquivos sem horários só aparecem ali, porque a ferramenta não consegue saber a que ano eles pertencem.',
    },
    {
      q: 'Quais apps exportam arquivos GPX?',
      a: 'A maioria dos apps de rastreamento, de ciclismo ou de trilha consegue exportar um passeio ou uma caminhada como GPX, normalmente pela página da atividade ou pelo menu de compartilhar. A página de alternativa ao Strava deste site mostra um exemplo de como exportar e trazer seus passeios.',
    },
    {
      q: 'Posso imprimir?',
      a: 'Sim. O tamanho Impressão é A3 em retrato a 200 dpi (2339 × 3307 pixels), então ele sai nítido em A3 e em tamanhos menores. Quadrado e Story são feitos para compartilhar numa tela.',
    },
  ],
  og: {
    title: 'Seu ano de viagens em um só pôster',
    description:
      'Solte seus arquivos GPX e tenha cada rota em uma só imagem, com seus totais e países. Tudo acontece no seu navegador: seus arquivos nunca saem do seu aparelho.',
  },
  tool: { name: 'Pôster do ano de viagens do Traceata' },
  steps: [
    { title: 'Adicione seus arquivos.', body: 'Solte um ano de arquivos GPX, ou vários anos.' },
    {
      title: 'Escolha o ano e o visual.',
      body: 'Night ou Paper; quadrado, story ou tamanho de impressão.',
    },
    {
      title: 'Confira os números.',
      body: 'Totais, países e regiões vêm dos próprios arquivos.',
    },
    { title: 'Baixe.', body: 'Um PNG pronto para compartilhar ou imprimir.' },
  ],
  privacy: [
    'Seus arquivos são lidos no seu navegador e nunca são enviados.',
    'O pôster é desenhado no seu aparelho. Nenhum serviço de mapas é usado, então ninguém fica sabendo onde você esteve.',
    'O início e o fim de cada trilha ficam de fora por padrão, para que sua casa não apareça.',
  ],
  app: {
    heading: 'No ano que vem, guarde cada viagem com suas fotos',
    body: 'O Traceata, nosso app para iPhone, grava suas viagens e as guarda no seu celular com suas fotos e notas, e as transforma em vídeos curtos. Sem conta.',
  },
  kicker: 'Pôster de viagens grátis',
  heading: 'Seu ano de viagens em um só pôster.',
  dek: 'Solte seus arquivos GPX e tenha cada rota em uma só imagem, com sua distância, subida, dias em movimento e os países que você cruzou. Feito no seu navegador: seus arquivos nunca saem do seu aparelho.',
  toolLabel: 'Pôster do ano de viagens',
  howToHeading: 'Como fazer seu pôster de viagens',
  counted: {
    heading: 'Como os números são contados',
    rows: [
      {
        id: 'distance' as const,
        body: 'A distância entre cada par de pontos de todos os arquivos, somada.',
      },
      {
        id: 'climb' as const,
        body: 'As subidas entre os pontos, ignorando mudanças menores que 3 metros, que na maioria são ruído do GPS.',
      },
      {
        id: 'moving' as const,
        body: 'Do primeiro ao último ponto de cada arquivo, somado. Só conta arquivos que têm horários.',
      },
      {
        id: 'days' as const,
        body: 'Os diferentes dias do calendário que têm pelo menos um ponto, no fuso horário indicado pelo arquivo, ou no do seu aparelho se ele não indicar nenhum.',
      },
      { id: 'trips' as const, body: 'O número de arquivos no pôster.' },
      {
        id: 'countries' as const,
        body: 'Países com pelo menos 3 pontos das suas trilhas simplificadas dentro deles, na ordem em que você chegou a cada um pela primeira vez.',
      },
      {
        id: 'regions' as const,
        body: 'Estados, províncias ou condados com pelo menos 3 pontos das suas trilhas simplificadas dentro deles. Quando todas as viagens ficam em um só país, Regiões toma o lugar de Países e o pôster lista suas regiões.',
      },
    ],
    note: 'Um total que daria 0 porque seus arquivos não têm horários ou elevação fica fora do pôster.',
  },
  workspace: {
    dropTitle: 'Solte seus arquivos GPX aqui',
    dropButton: 'Escolher arquivos GPX',
    dropFine: 'Seus arquivos são lidos neste navegador. Eles nunca são enviados e nada fica guardado.',
    addMore: 'Adicionar mais arquivos',
    year: 'Ano',
    titleLabel: 'Título',
    subtitle: 'Subtítulo',
    look: 'Visual',
    night: 'Night',
    paper: 'Paper',
    size: 'Tamanho',
    square: 'Quadrado',
    story: 'Story',
    print: 'Impressão',
    units: 'Unidades',
    kilometres: 'Quilômetros',
    miles: 'Milhas',
    nautical: 'Náuticas',
    hide: 'Esconder o início e o fim de cada trilha',
    hideHint: 'Deixa de fora 200 m em cada ponta, para que o pôster não mostre onde você mora.',
    download: 'Baixar pôster (PNG)',
    share: 'Compartilhar…',
    preview: 'Prévia do pôster',
    credit: 'Fronteiras de países e regiões: <a href="https://www.naturalearthdata.com/">Natural Earth</a>.',
  },
};

export default copy;
