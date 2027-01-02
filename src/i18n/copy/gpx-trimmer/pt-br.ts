import type { GpxTrimmerCopy } from './en';

const copy: GpxTrimmerCopy = {
  title: 'Cortador GPX: corte uma trilha e esconda sua casa | Traceata',
  description:
    'Corte o início e o fim de uma trilha GPX, esconda tudo perto da sua casa e remova os horários. Grátis, no navegador: o arquivo nunca é enviado.',
  faqs: [
    {
      q: 'Meu arquivo GPX é enviado?',
      a: 'Não. O cortador lê seu arquivo no seu navegador, no seu próprio aparelho. Ele nunca é enviado, armazenado ou mandado para lugar nenhum, e nada fica guardado depois que você fecha a página. A única coisa que a página baixa é o fundo do mapa, do OpenFreeMap.',
    },
    {
      q: 'Ele mantém a frequência cardíaca e a cadência?',
      a: 'Sim, a menos que você ative Dados de sensores e do aparelho. Frequência cardíaca, cadência e outras extensões ficam em cada ponto que você mantém, exatamente como foram gravadas.',
    },
    {
      q: 'Por que minha zona de privacidade não fica exatamente em volta da minha casa?',
      a: 'O centro da zona é deslocado um pouco ao acaso, de um quarto a metade do raio, para que o buraco na sua trilha não aponte direto para a sua porta. O mapa mostra a área que será escondida.',
    },
    {
      q: 'Posso cortar uma rota planejada?',
      a: 'Ainda não. O cortador corta trilhas gravadas, e as rotas planejadas do arquivo ficam como estão.',
    },
    {
      q: 'Outros apps vão aceitar o arquivo cortado?',
      a: 'O arquivo cortado é um arquivo GPX 1.1 padrão e mantém os namespaces e as extensões do original. Não prometemos nada sobre como outro serviço vai lê-lo.',
    },
    {
      q: 'Qual o tamanho máximo de arquivo que ele abre?',
      a: 'Até 100 MB, o mesmo limite do app Traceata. Uma caminhada de um dia abre na hora; arquivos com semanas de pontos podem levar alguns segundos no celular.',
    },
  ],
  og: {
    title: 'Cortador GPX: corte uma trilha e esconda onde você mora',
    description:
      'Solte um arquivo GPX, corte o início e o fim, esconda sua casa e baixe uma cópia limpa. Tudo acontece no seu navegador.',
  },
  tool: { name: 'Cortador GPX do Traceata', requirements: 'Requer um navegador com WebGL para o mapa' },
  steps: [
    { title: 'Escolha o arquivo.', body: 'Solte um arquivo .gpx acima ou escolha um.' },
    {
      title: 'Escolha o que manter.',
      body: 'Mova os controles Manter de e até. O mapa mostra em dourado o que fica.',
    },
    {
      title: 'Esconda seus lugares.',
      body: 'Ative uma zona de privacidade no início ou no fim. Tudo perto dali é removido, mesmo que a trilha passe de novo por lá depois.',
    },
    {
      title: 'Aplique e baixe.',
      body: 'Aplique o corte, confira os números e use Baixar GPX. Seu arquivo original não é alterado.',
    },
  ],
  privacy: [
    'O cortador lê seu arquivo no seu navegador. Ele nunca é enviado, armazenado ou mandado para lugar nenhum.',
    'As zonas de privacidade são deslocadas um pouco ao acaso, para que o buraco na sua trilha não aponte para o centro delas.',
    'Para desenhar o mapa, seu navegador carrega blocos de mapa do <a href="https://openfreemap.org/">OpenFreeMap</a>. O servidor de mapas vê qual área você está olhando, nunca o seu arquivo.',
  ],
  app: {
    heading: 'Grave viagens que continuam privadas',
    body: 'O Traceata, nosso app para iPhone, guarda cada viagem no seu aparelho: sem conta, sem cópia na nuvem. Ele importa arquivos GPX, KML e FIT, e você escolhe o que compartilha.',
  },
  kicker: 'Cortador GPX grátis',
  heading: 'Corte uma trilha GPX e esconda onde você mora.',
  dek: 'Corte o início e o fim de uma trilha, esconda tudo perto da sua casa e baixe um GPX limpo para compartilhar. Seu arquivo é lido aqui, no seu navegador, e nunca sai do seu aparelho.',
  toolLabel: 'Cortador GPX',
  howToHeading: 'Como cortar um arquivo GPX',
  dropTitle: 'Solte um arquivo GPX para cortar',
  dropButton: 'Escolher um arquivo GPX',
};

export default copy;
