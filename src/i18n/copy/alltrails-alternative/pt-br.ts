// Words of the "AllTrails alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { AllTrailsAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Existe uma alternativa ao AllTrails sem conta?',
    a: 'O Traceata grava suas caminhadas sem conta nenhuma. Ele não tem servidores nem feed da comunidade: suas caminhadas, fotos e notas ficam no seu iPhone. Ele não tem um banco de trilhas, então você traz a trilha ou planeja a rota por conta própria.',
  },
  {
    q: 'Posso exportar minhas próprias caminhadas do AllTrails de graça?',
    a: 'Sim, pelo site do AllTrails. A central de ajuda do AllTrails diz que os membros podem exportar lá suas próprias atividades em vários formatos de arquivo. Exportar pelo app para celular, e exportar trilhas verificadas ou rotas personalizadas, exige o AllTrails Plus ou Peak.',
  },
  {
    q: 'Como levo minhas caminhadas do AllTrails para o Traceata?',
    a: 'No site do AllTrails, abra seu perfil, vá em Atividades, abra uma caminhada e escolha a opção de baixar a rota no menu dela. Escolha GPX Track e depois importe o arquivo no Traceata pela aba Viagens.',
  },
  {
    q: 'O Traceata encontra trilhas perto de mim?',
    a: 'Não. O Traceata não tem banco de trilhas, avaliações nem condições das trilhas. Use o AllTrails, o site de um parque ou um guia para escolher a trilha, e o Traceata para gravar o dia e lembrar dele.',
  },
  {
    q: 'Posso seguir uma trilha no Traceata?',
    a: 'Sim, se você a tiver como arquivo GPX, KML ou FIT; ou você pode definir os pontos por onde quer passar e o Traceata monta uma rota a pé com o Apple Maps. Siga-a enquanto grava; depois que a rota é criada, segui-la funciona offline.',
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

const copy: AllTrailsAlternativeCopy = {
  title: 'Alternativa ao AllTrails: caminhadas privadas | Traceata',
  description:
    'Quer uma alternativa ao AllTrails para suas próprias caminhadas? O Traceata as grava no iPhone, com fotos na rota e exportação GPX grátis. Sem conta.',
  og: {
    title: 'Uma alternativa privada ao AllTrails para as caminhadas que você guarda',
    description:
      'Grave suas caminhadas sem conta. Fotos na rota, importação e exportação GPX grátis, tudo no seu iPhone.',
  },
  kicker: 'Alternativa ao AllTrails',
  h1: 'Uma alternativa privada ao AllTrails para as caminhadas que você quer lembrar.',
  dek: 'O AllTrails ajuda você a encontrar uma trilha. O Traceata guarda o dia que você passou nela: a rota, suas fotos onde você as tirou, suas notas e a subida. Não há conta nem assinatura, e tudo fica no seu iPhone.',
  checked: 'dezembro de 2026',
  strengths: [
    'Encontrar uma trilha: mais de 500.000 delas, com avaliações, fotos e condições relatadas por outros caminhantes.',
    'Mapas offline de trilhas e regiões, alertas de desvio de rota e compartilhamento ao vivo com amigos e família (Plus ou Peak).',
    'Um criador de rotas avançado (Peak) e mapas de calor da comunidade (Plus ou Peak).',
    'Envio de rotas para relógios Garmin e COROS (Plus ou Peak).',
    'Um app para Android e suporte ao Wear OS.',
  ],
  rows: [
    {
      label: 'Feito para',
      other: 'Encontrar trilhas e navegar por elas',
      traceata: 'Gravar suas próprias caminhadas e relê-las',
    },
    {
      label: 'Conta',
      other: 'Uma conta AllTrails para guardar e exportar suas atividades',
      traceata: 'Nenhuma, nunca',
    },
    {
      label: 'Quem vê suas caminhadas',
      other: 'Você escolhe uma configuração de privacidade para cada atividade, como seguidores ou Somente eu',
      traceata: 'Só você. Nada é compartilhado a menos que você envie',
    },
    {
      label: 'Dados vinculados a você (detalhes de privacidade da App Store)',
      other: 'Localização, informações de contato, contatos, identificadores, dados de uso e diagnóstico',
      traceata: 'Nenhum: o Traceata não tem servidores e não coleta nada',
    },
    {
      label: 'Exportar suas próprias caminhadas',
      other: 'Grátis no site; no app para celular com Plus ou Peak',
      traceata: 'Grátis no app: GPX, KML ou FIT',
    },
    {
      label: 'Exportar uma trilha ou rota planejada',
      other: 'Plus ou Peak, até 10 arquivos em 24 horas e 50 em 7 dias',
      traceata: 'Sem banco de trilhas. Importe um arquivo de trilha que você já tem e siga-o',
    },
    {
      label: 'Preço',
      other: 'Grátis com anúncios ocasionais, ou uma assinatura anual Plus ou Peak',
      traceata: 'Mantenha 5 viagens grátis ou pague uma vez',
    },
  ],
  moveSteps: [
    '<b>Baixe suas caminhadas pelo site do AllTrails.</b> Num computador, entre na sua conta, abra seu perfil e vá em Atividades. Abra uma caminhada, escolha a opção de baixar a rota no menu de três pontos e escolha GPX Track. Isso é grátis para suas próprias atividades. Para ver um arquivo antes, abra-o no <a href="/gpx-viewer/">visualizador GPX</a> grátis.',
    '<b>Importe no Traceata.</b> Toque em Importar na aba Viagens e escolha os arquivos, ou abra-os pelo app Arquivos, pelo Mail ou pelo AirDrop. Se um arquivo tiver horários, as fotos que você tirou durante a caminhada entram nela, no mapa. Sem o desbloqueio, o Traceata guarda 5 viagens, então comece pelas suas favoritas. <a href="/blog/import-gpx-fit-apple-health/">Mais sobre importações</a>.',
    '<b>Gravou com um Apple Watch?</b> Se a caminhada é um treino no Apple Health, traga-a de lá, sem nenhum arquivo.',
  ],
  faqs,
  sources: [
    {
      label: 'Ajuda do AllTrails: baixar e exportar arquivos',
      url: 'https://support.alltrails.com/hc/en-us/articles/37230403315476-Downloading-and-exporting-files-from-AllTrails',
    },
    {
      label: 'Ajuda do AllTrails: os benefícios da assinatura premium',
      url: 'https://support.alltrails.com/hc/en-us/articles/43589223010708-The-benefits-of-AllTrails-premium-membership',
    },
    {
      label: 'Ajuda do AllTrails: quem pode ver minhas fotos enviadas',
      url: 'https://support.alltrails.com/hc/en-us/articles/4409891648148-Who-can-see-my-uploaded-photos',
    },
    {
      label: 'AllTrails na App Store, incluindo a Privacidade do app',
      url: 'https://apps.apple.com/us/app/alltrails-hike-bike-run/id405075943',
    },
  ],
  features: {
    after: {
      alt: 'A caminhada de Machu Picchu lida como um diário: um capítulo às 12:54 PM com os terraços incas descendo para o vale e uma foto tirada nas ruínas',
      heading: 'Para depois da trilha',
      paragraphs: [
        'Uma caminhada concluída vira uma página que você pode reler: a rota no mapa, as fotos que você tirou pelo caminho colocadas onde você as tirou, suas notas e o dia parada por parada. Não há nada para avaliar nem ninguém para seguir.',
        'Planejando uma? <a href="/hiking-time-calculator/">Estime seu tempo de caminhada</a> no navegador, grátis e sem conta.',
      ],
      more: '<a href="/hiking-journal/">Como o Traceata funciona para caminhadas →</a>',
    },
    both: {
      alt: 'O perfil de altitude da caminhada, de 2.384 m até cerca de 2.000 m ao longo de 6 km, acima de uma foto de uma lhama em frente às ruínas',
      heading: 'Você pode usar os dois',
      paragraphs: [
        'Escolha a trilha no AllTrails, depois toque em Gravar no Traceata e guarde o celular. Ele continua gravando em segundo plano, mesmo com outro app na tela. Depois, a subida, a distância e suas fotos ficam no seu celular, e você pode exportar a trilha quando quiser.',
      ],
    },
  },
};

export default copy;
