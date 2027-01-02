// Words of the "Strava alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { StravaAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Existe uma alternativa ao Strava sem conta?',
    a: 'O Traceata grava caminhadas, passeios, corridas e viagens sem conta nenhuma. Ele não tem servidores nem feed: suas viagens ficam no seu iPhone, e ninguém as vê a menos que você as envie.',
  },
  {
    q: 'Existe uma alternativa ao Strava sem recursos sociais?',
    a: 'Sim. O Traceata não tem seguidores, kudos, clubes nem rankings. Ele é um diário privado: cada viagem é uma página com sua rota, suas fotos onde você as tirou e suas notas.',
  },
  {
    q: 'O Traceata substitui o Strava nos treinos?',
    a: 'Não. O Traceata mostra distância, tempo, velocidade e altitude, mas não tem segmentos, pontuação de condicionamento nem análise de treino. Se você treina com o Strava, continue usando-o para isso e use o Traceata para as viagens que quer lembrar.',
  },
  {
    q: 'Posso levar minhas atividades do Strava para o Traceata?',
    a: 'Sim. No site do Strava, você pode exportar uma atividade como GPX ou baixar a conta inteira nas Configurações. Importe os arquivos no Traceata pela aba Viagens. Atividades gravadas num Apple Watch podem vir direto do Apple Health.',
  },
  {
    q: 'Posso fazer um vídeo de uma atividade com minhas fotos?',
    a: 'Sim. Qualquer viagem no Traceata pode virar um vídeo curto em que a rota se desenha sozinha e suas fotos aparecem onde você as tirou. Ele é feito no seu iPhone, sem upload.',
  },
  {
    q: 'O Traceata é pago?',
    a: 'O Traceata é grátis para baixar, e você pode manter até 5 viagens grátis, para sempre. Um único pagamento desbloqueia viagens e vídeos completos ilimitados. Não há assinatura.',
  },
  {
    q: 'O Traceata existe para Android?',
    a: 'Não. O Traceata é só para iPhone.',
  },
];

const copy: StravaAlternativeCopy = {
  title: 'Alternativa privada ao Strava: sem conta, sem feed | Traceata',
  description:
    'Quer uma alternativa ao Strava sem o feed social? O Traceata grava suas caminhadas, passeios e viagens e os guarda no seu iPhone. Sem conta, sem assinatura.',
  og: {
    title: 'Uma alternativa privada ao Strava: sem conta, sem feed',
    description:
      'Grave suas caminhadas, passeios e viagens para você. Fotos na rota, vídeos feitos no seu iPhone, nada enviado para a internet.',
  },
  kicker: 'Alternativa ao Strava',
  h1: 'Uma alternativa privada ao Strava, para as viagens que são só suas.',
  dek: 'O Traceata grava suas caminhadas, passeios, corridas e viagens e guarda cada uma como uma página para reler: a rota, suas fotos onde você as tirou e suas notas. Sem conta, sem seguidores, sem feed. Tudo fica no seu iPhone.',
  checked: 'dezembro de 2026',
  strengths: [
    'Uma rede social para atletas: seguidores, kudos, clubes e atividades em grupo.',
    'Segmentos e rankings.',
    'Treino: seu condicionamento ao longo do tempo, metas e análise de treinos.',
    'Rotas feitas para você e mapas offline (assinatura do Strava).',
    'Atividades de muitos relógios e ciclocomputadores, e um app para Android.',
  ],
  rows: [
    {
      label: 'Conta',
      other: 'Uma conta Strava; suas atividades e fotos ficam guardadas pelo Strava',
      traceata: 'Nenhuma, nunca',
    },
    {
      label: 'Quem vê suas atividades',
      other:
        'Todos, Seguidores ou Somente você, por atividade; a visibilidade do mapa pode esconder onde você começa e termina',
      traceata: 'Só você. Nada é compartilhado a menos que você envie',
    },
    {
      label: 'Dados vinculados a você (detalhes de privacidade da App Store)',
      other:
        'Saúde e condicionamento físico, localização, nome e e-mail, contatos, fotos e vídeos, compras, histórico de buscas, identificadores, uso e diagnóstico',
      traceata: 'Nenhum: o Traceata não tem servidores e não coleta nada',
    },
    {
      label: 'Dados usados para rastrear você (detalhes de privacidade da App Store)',
      other: 'Compras e identificadores',
      traceata: 'Nenhum',
    },
    {
      label: 'Exportação',
      other: 'GPX por atividade, ou a conta inteira, pelo site do Strava',
      traceata: 'GPX, KML ou FIT pelo app, e um backup completo num arquivo que fica com você',
    },
    {
      label: 'Preço',
      other:
        'Grátis, com uma assinatura do Strava para rotas, mapas offline, rankings de segmentos e análise de treino',
      traceata: 'Mantenha 5 viagens grátis ou pague uma vez',
    },
  ],
  moveSteps: [
    '<b>Escolha suas favoritas ou leve tudo.</b> No site do Strava, abra uma atividade e escolha Exportar GPX no menu dela. Para todo o histórico, vá em Configurações, depois Minha conta, e peça o download da sua conta; o Strava envia um link por e-mail. Para ver um arquivo antes, abra-o no <a href="/gpx-viewer/">visualizador GPX</a> grátis.',
    '<b>Importe no Traceata.</b> Toque em Importar na aba Viagens e escolha os arquivos, ou abra-os pelo app Arquivos, pelo Mail ou pelo AirDrop. Se um arquivo terminar em .gz, descompacte-o antes. Sem o desbloqueio, o Traceata guarda 5 viagens, então comece pelas que importam. <a href="/blog/import-gpx-fit-apple-health/">Mais sobre importações</a>.',
    '<b>Ou vá direto ao Apple Health.</b> Treinos de um Apple Watch podem vir do Apple Health, sem nenhum arquivo. <a href="/blog/import-gpx-fit-apple-health/">Rotas do Apple Health com suas fotos</a>.',
  ],
  faqs,
  sources: [
    {
      label: 'Strava na App Store, incluindo a Privacidade do app',
      url: 'https://apps.apple.com/us/app/strava-run-bike-walk/id426826309',
    },
    {
      label: 'Ajuda do Strava: exportar seus dados e exportação em lote',
      url: 'https://support.strava.com/hc/en-us/articles/216918437-Exporting-your-Data-and-Bulk-Export',
    },
    {
      label: 'Ajuda do Strava: controles de privacidade das atividades',
      url: 'https://support.strava.com/en-us/articles/15401987-how-do-my-activity-privacy-controls-work-on-strava',
    },
    {
      label: 'Ajuda do Strava: visibilidade do mapa',
      url: 'https://support.strava.com/en-us/articles/15402012-how-do-i-edit-my-map-visibility-on-strava',
    },
    {
      label: 'Assinatura do Strava',
      url: 'https://www.strava.com/subscribe',
    },
  ],
  features: {
    journal: {
      alt: 'Uma página de viagem lida como um diário: um capítulo com duas pessoas de braços erguidos num salar e mais 14 fotos',
      heading: 'Um diário, não um feed',
      paragraphs: [
        'O Strava é feito para compartilhar. O Traceata é feito para lembrar. Cada viagem é uma página que você pode reler anos depois: a rota no mapa, as fotos que você tirou pelo caminho colocadas onde você as tirou, suas notas e o dia parada por parada. Ninguém mais vê, e não há plateia para quem gravar.',
        'Planejando a próxima? <a href="/hiking-time-calculator/">Estime seu tempo de caminhada</a> no navegador, grátis e sem conta.',
      ],
      more: '<a href="/private-trip-journal/">O que privado quer dizer no Traceata →</a>',
    },
    video: {
      alt: 'Fotos selecionadas para um vídeo da viagem, escolhidas para você, com a dica Toque para remover, mantenha pressionado para ver',
      heading: 'Sua viagem em vídeo, feito no seu celular',
      paragraphs: [
        'Transforme uma caminhada ou um passeio em um filme curto: a rota se desenha sozinha no mapa e suas fotos aparecem onde você as tirou. O Traceata escolhe as fotos e gera o vídeo no seu iPhone. Compartilhe se quiser; nada é enviado a menos que você compartilhe. <a href="/trip-video/">Como funcionam os vídeos da viagem →</a>',
      ],
    },
  },
};

export default copy;
