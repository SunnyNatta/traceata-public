import type { MergeGpxFilesCopy } from './en';

const copy: MergeGpxFilesCopy = {
  title: 'Juntar arquivos GPX on-line, grátis e privado | Traceata',
  description:
    'Junte vários arquivos GPX em uma trilha, em ordem de horário, mantendo os pontos de passagem. Grátis e no navegador: nada é enviado.',

  faqs: [
    {
      q: 'Meus arquivos GPX são enviados?',
      a: 'Não. A ferramenta lê seus arquivos no seu navegador, no seu próprio aparelho. Eles nunca são enviados, armazenados ou mandados para lugar nenhum, e nada fica guardado depois que você fecha a página. A única coisa que a página baixa é o fundo do mapa, do OpenFreeMap.',
    },
    {
      id: 'why-do-two-of-my-files-overlap',
      q: 'Por que dois dos meus arquivos se sobrepõem?',
      a: 'Normalmente dois aparelhos gravaram o mesmo passeio, como um relógio e um celular, ou uma gravação foi iniciada antes de a anterior ser parada. A junção funciona mesmo assim, mas o trecho sobreposto é desenhado duas vezes. Se quiser o passeio uma vez só, remova um dos dois arquivos da lista.',
    },
    {
      q: 'Juntar mantém a frequência cardíaca e outros dados?',
      a: 'Sim. Cada ponto mantém a frequência cardíaca, a cadência, a temperatura e outras extensões exatamente como foram gravadas. Se dois arquivos usam o mesmo prefixo para extensões diferentes, o prefixo do arquivo posterior é renomeado para que os dois continuem válidos.',
    },
    {
      q: 'O que acontece com os pontos de passagem?',
      a: 'Os pontos de passagem de todos os arquivos são mantidos, na ordem da lista. Um ponto de passagem com o mesmo nome de um anterior, e a menos de 10 metros dele, conta como duplicado e fica de fora. Todas as rotas planejadas são mantidas.',
    },
    {
      q: 'Quantos arquivos posso juntar?',
      a: 'Até 50 arquivos de uma vez e 200 MB no total, com no máximo 100 MB por arquivo. Isso dá alguns meses de passeios diários.',
    },
    {
      q: 'Posso juntar arquivos GPX no iPhone?',
      a: 'Sim. Toque em Escolher arquivos GPX e selecione vários arquivos de uma vez no app Arquivos, ou escolha um e adicione os outros com Adicionar arquivos.',
    },
  ],

  og: {
    title: 'Juntar arquivos GPX: una uma viagem em uma trilha, sem upload',
    description: 'Solte vários arquivos GPX, confira a ordem e baixe um só arquivo. Tudo acontece no seu navegador.',
  },
  tool: {
    name: 'Junção de GPX do Traceata',
    requirements: 'Requer um navegador com WebGL para o mapa',
  },
  steps: [
    {
      title: 'Adicione os arquivos.',
      body: 'Solte todos acima ou escolha-os; adicione mais quando quiser.',
    },
    {
      title: 'Confira a ordem.',
      body: 'Os arquivos são ordenados por horário. Mova um arquivo para cima ou para baixo se precisar.',
    },
    {
      title: 'Escolha como unir.',
      body: 'Uma trilha mantém os intervalos entre os arquivos; uma linha os une; trilhas separadas mantêm cada arquivo à parte.',
    },
    {
      title: 'Aplique e baixe.',
      body: 'Confira a viagem inteira e use Baixar GPX. Seus originais não são alterados.',
    },
  ],
  privacy: [
    'A ferramenta lê seus arquivos no seu navegador. Eles nunca são enviados, armazenados ou mandados para lugar nenhum.',
    'Seus arquivos originais não são alterados. Baixar GPX salva um novo arquivo.',
    'Para desenhar o mapa, seu navegador carrega blocos de mapa do <a href="https://openfreemap.org/">OpenFreeMap</a>. O servidor de mapas vê qual área você está olhando, nunca os seus arquivos.',
  ],
  app: {
    heading: 'Guarde a viagem inteira em um só lugar',
    body: 'O Traceata, nosso app para iPhone, importa arquivos GPX, KML e FIT para viagens que você guarda no celular, com suas fotos na rota. Sem conta.',
  },
  kicker: 'Junção de GPX grátis',
  heading: 'Junte arquivos GPX em uma só viagem.',
  dek: 'Una uma semana de trilhas diárias, ou um passeio gravado em partes, em um só arquivo GPX. Os arquivos são lidos aqui, no seu navegador, e nunca saem do seu aparelho.',
  toolLabel: 'Junção de GPX',
  howToHeading: 'Como juntar arquivos GPX',
  dropTitle: 'Solte arquivos GPX para juntar',
  dropButton: 'Escolher arquivos GPX',
};

export default copy;
