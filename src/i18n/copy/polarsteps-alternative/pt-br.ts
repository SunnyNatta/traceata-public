// Words of the "Polarsteps alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { PolarstepsAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Existe uma alternativa ao Polarsteps sem conta?',
    a: 'O Traceata mantém um diário de viagem sem conta nenhuma. Ele não tem servidores, seguidores nem perfil público: suas viagens, fotos e notas ficam no seu iPhone, a menos que você as envie para alguém.',
  },
  {
    q: 'Posso exportar uma viagem do Polarsteps como GPX?',
    a: 'A central de ajuda do Polarsteps não menciona GPX. O download de dados contém suas fotos e arquivos JSON, incluindo suas localizações e o texto dos seus passos.',
  },
  {
    q: 'Posso levar minhas viagens do Polarsteps para o Traceata?',
    a: 'Não diretamente. O Traceata abre arquivos GPX, KML e FIT, e o Polarsteps entrega JSON. Se você também gravou a viagem com um relógio ou outro app, importe essa trilha, e as fotos da sua biblioteca entram nela pelo horário em que foram tiradas.',
  },
  {
    q: 'A família pode acompanhar minha viagem ao vivo no Traceata?',
    a: 'Não. O Traceata não tem compartilhamento ao vivo. Você pode enviar um vídeo, cartões-postais ou uma série de fotos durante a viagem, por qualquer app. Se o pessoal de casa quer acompanhar seu mapa enquanto você viaja, o Polarsteps faz isso bem.',
  },
  {
    q: 'O Traceata grava uma viagem de várias semanas?',
    a: 'Sim. Escolha Aventura de vários dias e toque em Gravar no primeiro dia. Ela grava a viagem inteira como uma só e foi feita para gastar cerca de 5% de bateria por dia quando você fica a maior parte do tempo parado. Ela conta como uma viagem.',
  },
  {
    q: 'Posso fazer um livro da minha viagem?',
    a: 'Em PDF, sim. Agrupe as viagens das mesmas férias em uma viagem do app, leia-a como um livro no app e compartilhe-a como PDF em um de cinco estilos, grátis. O Traceata não imprime nem envia livros. O Polarsteps vende Travel Books impressos.',
  },
  {
    q: 'O Traceata é pago?',
    a: 'O Traceata é grátis para baixar, e você pode manter até 5 viagens grátis, para sempre. Um único pagamento desbloqueia viagens e vídeos completos ilimitados. Não há assinatura, e ele é só para iPhone.',
  },
];

const copy: PolarstepsAlternativeCopy = {
  title: 'Alternativa ao Polarsteps: diário de viagem privado | Traceata',
  description:
    'Quer uma alternativa privada ao Polarsteps? O Traceata guarda seu diário de viagem no iPhone: rota, fotos, notas e livros em PDF. Sem conta, sem seguidores.',
  og: {
    title: 'Uma alternativa privada ao Polarsteps: suas viagens, guardadas no seu iPhone',
    description: 'Um diário de viagem sem conta e sem seguidores. Sua rota, suas fotos e suas notas, no seu celular.',
  },
  kicker: 'Alternativa ao Polarsteps',
  h1: 'Uma alternativa privada ao Polarsteps para viagens que são só suas.',
  dek: 'O Traceata grava sua viagem e a transforma em um diário: a rota, suas fotos onde você as tirou e suas notas. Não há conta, seguidores nem perfil, e tudo fica no seu iPhone.',
  checked: 'dezembro de 2026',
  strengths: [
    'Amigos e família acompanhando sua viagem enquanto ela acontece, mesmo sem conta.',
    'Travel Books impressos, de capa dura, entregues na sua casa.',
    'Viajar junto: várias pessoas contribuindo para a mesma viagem.',
    'Planejamento: um planejador de roteiros e ideias de outros viajantes.',
    'Um app para Android e um site, com suas viagens nos dois.',
  ],
  rows: [
    {
      label: 'Conta',
      other: 'Uma conta Polarsteps; suas viagens ficam guardadas pelo Polarsteps',
      traceata: 'Nenhuma, nunca',
    },
    {
      label: 'Quem vê suas viagens',
      other:
        'Somente eu, Seguidores ou Todos, por viagem. Novas viagens começam como Seguidores, e você aprova quem segue você',
      traceata: 'Só você. Nada é compartilhado a menos que você envie',
    },
    {
      label: 'Perfil público',
      other:
        'Seu nome, sua foto, sua cidade e seu país podem ser encontrados por outras pessoas; um pseudônimo é permitido',
      traceata: 'Nenhum',
    },
    {
      label: 'Dados vinculados a você (detalhes de privacidade da App Store)',
      other:
        'Compras, informações financeiras, localização, informações de contato, contatos, fotos e vídeos, histórico de buscas, identificadores, uso e diagnóstico',
      traceata: 'Nenhum: o Traceata não tem servidores e não coleta nada',
    },
    {
      label: 'Dados usados para rastrear você (detalhes de privacidade da App Store)',
      other: 'Compras, identificadores e dados de uso',
      traceata: 'Nenhum',
    },
    {
      label: 'Como a rota é gravada',
      other: 'No iPhone, principalmente por sinais de Wi-Fi e de rede celular, gastando cerca de 4% de bateria por dia',
      traceata:
        'GPS completo para uma caminhada, um passeio ou uma viagem de carro; uma rota mais leve e aproximada numa Aventura de vários dias, cerca de 5% por dia quando você fica a maior parte do tempo parado',
    },
    {
      label: 'Exportação',
      other: 'Suas fotos e arquivos JSON, por um link enviado por e-mail',
      traceata: 'GPX, KML ou FIT pelo app, e um backup completo num arquivo que fica com você',
    },
    {
      label: 'Livros',
      other: 'Travel Books impressos, vendidos por livro',
      traceata: 'Livros em PDF em cinco estilos, grátis',
    },
    {
      label: 'Preço',
      other: 'Grátis, com uma assinatura Plus opcional para mapas 3D, estatísticas extras e mais',
      traceata: 'Mantenha 5 viagens grátis ou pague uma vez',
    },
  ],
  moveHeading: 'O que você pode trazer do Polarsteps',
  moveSteps: [
    '<b>Primeiro, salve uma cópia dos seus dados.</b> No Polarsteps, abra as Configurações, depois Conta, e toque na opção de baixar seus dados. Você recebe um e-mail com um link para suas fotos, suas localizações e o texto dos seus passos. Vale a pena ter essa cópia, decida o que decidir.',
    '<b>Conheça o limite.</b> As localizações estão num arquivo JSON, e o Traceata não abre JSON. Ele importa GPX, KML e FIT, então uma viagem do Polarsteps não pode vir direto.',
    '<b>Use outra trilha, se tiver.</b> Um relógio, um ciclocomputador ou outro app pode ter gravado os mesmos dias. Importe esse arquivo, ou o treino do Apple Health, e as fotos que você tirou na época entram nele, no mapa. <a href="/blog/import-gpx-fit-apple-health/">Mais sobre importações</a>.',
    '<b>Ou comece pela próxima viagem.</b> Deixe as antigas onde estão e grave a próxima no Traceata. <a href="/blog/multi-day-adventure/">Como gravar uma viagem de vários dias</a>.',
  ],
  faqs,
  sources: [
    {
      label: 'Ajuda do Polarsteps: exportar uma cópia dos meus dados',
      url: 'https://support.polarsteps.com/hc/en-us/articles/24266264821138-How-can-I-export-a-copy-of-my-data',
    },
    {
      label: 'Ajuda do Polarsteps: quem pode ver minha localização',
      url: 'https://support.polarsteps.com/hc/en-us/articles/38644843536018-Who-can-see-my-location-on-Polarsteps',
    },
    {
      label: 'Ajuda do Polarsteps: quais partes do meu perfil são públicas',
      url: 'https://support.polarsteps.com/hc/en-us/articles/38224904688786-Which-parts-of-my-profile-can-other-people-see-publicly',
    },
    {
      label: 'Ajuda do Polarsteps: como funciona o Travel Tracker',
      url: 'https://support.polarsteps.com/hc/en-us/articles/24266585115026-How-does-the-Travel-Tracker-work-Does-it-use-GPS',
    },
    {
      label: 'Ajuda do Polarsteps: quanta bateria o app usa',
      url: 'https://support.polarsteps.com/hc/en-us/articles/24268094419474-How-much-battery-does-the-app-use',
    },
    {
      label: 'Ajuda do Polarsteps: o Polarsteps é grátis?',
      url: 'https://support.polarsteps.com/hc/en-us/articles/29003435822866-Is-Polarsteps-free',
    },
    {
      label: 'Polarsteps na App Store, incluindo a Privacidade do app',
      url: 'https://apps.apple.com/us/app/polarsteps/id947925763',
    },
  ],
  features: {
    journal: {
      alt: 'Uma página de viagem lida como um diário: um capítulo com duas pessoas de braços erguidos num salar e mais 14 fotos',
      heading: 'Escrito para você, não para seguidores',
      paragraphs: [
        'Cada viagem é uma página que você pode reler anos depois: a rota no mapa, as fotos colocadas onde você as tirou e suas notas. Suas fotos ficam na sua biblioteca do app Fotos; o Traceata as lê ali e nunca as envia para a internet.',
      ],
      more: '<a href="/private-trip-journal/">O que privado quer dizer no Traceata →</a>',
    },
    book: {
      alt: 'Uma página do PDF de uma viagem no estilo Livro de fotos: uma foto grande que vai até as bordas da página, acima de um capítulo e de um mapa pequeno',
      heading: 'Um livro da viagem inteira',
      paragraphs: [
        'Agrupe as viagens que combinam em uma viagem do app e leia tudo como um só livro, com capa, mapa e uma parte para cada viagem. Compartilhe como PDF em cinco estilos: livro de fotos, livro de histórias, revista, atlas ou álbum de recortes. Os cinco são grátis. <a href="/blog/traceata-1-4-journeys-pdf-looks-postcards/">Veja os cinco estilos →</a>',
      ],
    },
  },
};

export default copy;
