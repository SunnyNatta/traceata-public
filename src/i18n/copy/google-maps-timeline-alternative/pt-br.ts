// Words of the "Google Maps Timeline alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { GoogleMapsTimelineAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Qual é uma alternativa privada ao Google Maps Timeline?',
    a: 'O Traceata grava as viagens que você escolhe e as guarda no seu iPhone, com suas fotos e notas na rota. Ele não precisa de conta. Ao contrário do Timeline, ele não registra seus dias sozinho: é você quem toca em Gravar.',
  },
  {
    q: 'O Traceata me rastreia o dia todo como o Timeline?',
    a: 'Não. Ele grava do momento em que você toca em Gravar até tocar em Finalizar. Para as férias, a Aventura de vários dias grava a viagem inteira como uma só, por dias ou semanas, e foi feita para gastar cerca de 5% de bateria por dia quando você fica a maior parte do tempo parado.',
  },
  {
    q: 'Como exporto meu Timeline no iPhone?',
    a: 'No app Google Maps, toque na sua foto do perfil, depois em Configurações, depois em Local e privacidade, e toque na opção de exportar os dados do Timeline. O Google salva tudo como location-history.json. Os menus podem mudar, então consulte a página de ajuda do Google se os seus estiverem diferentes.',
    link: {
      href: 'https://support.google.com/maps/answer/6258979',
      label: 'Gerenciar seu Google Maps Timeline (Ajuda do Google Maps)',
    },
  },
  {
    q: 'Posso importar meu Timeline no Traceata?',
    a: 'Uma viagem por vez, como GPX. Abra sua exportação no visualizador de histórico de localização grátis deste site, encontre uma viagem ou um dia, toque em Salvar como GPX e importe esse arquivo no Traceata. O app não abre o arquivo do Timeline diretamente.',
  },
  {
    q: 'Vou perder meu Timeline se apagar o Google Maps?',
    a: 'A página de ajuda do Google diz que apagar o Google Maps, ou restaurar o celular para as configurações de fábrica, exclui os dados do Timeline desse aparelho. Ative o backup criptografado dele ou exporte uma cópia antes.',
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

const copy: GoogleMapsTimelineAlternativeCopy = {
  title: 'Alternativa ao Google Maps Timeline para iPhone | Traceata',
  description:
    'Alternativa privada ao Google Maps Timeline: o Traceata grava as viagens que você quer, com fotos e notas, no iPhone. Sem conta. Traga viagens antigas em GPX.',
  og: {
    title: 'Uma alternativa ao Google Maps Timeline para as viagens que importam',
    description: 'Grave as viagens que você escolher, com suas fotos na rota. Sem conta, e tudo fica no seu iPhone.',
  },
  kicker: 'Alternativa ao Google Maps Timeline',
  h1: 'Uma alternativa ao Google Maps Timeline para as viagens que importam.',
  dek: 'O Timeline registra por onde você passou. O Traceata guarda as viagens que você quer lembrar: você toca em Gravar, e a rota, suas fotos e suas notas viram uma página para reler. Não há conta, e tudo fica no seu iPhone.',
  checked: 'dezembro de 2026',
  strengths: [
    'Gravar sozinho, todos os dias, sem você precisar iniciar nada.',
    'Dar nome aos lugares que você visitou e organizá-los por lugares, cidades e países.',
    'Um backup criptografado nos servidores do Google que você pode levar para um celular novo.',
    'Um app para Android.',
  ],
  rows: [
    {
      label: 'O que ele grava',
      other: 'Suas visitas e trajetos, automaticamente, depois que o Timeline é ativado',
      traceata: 'As viagens que você escolhe, de Gravar a Finalizar',
    },
    {
      label: 'Conta',
      other: 'Uma Conta do Google',
      traceata: 'Nenhuma, nunca',
    },
    {
      label: 'Onde fica guardado',
      other: 'Em cada aparelho conectado, com um backup criptografado opcional nos servidores do Google',
      traceata: 'No seu iPhone, com um backup completo num arquivo que fica com você',
    },
    {
      label: 'Se você apagar o app',
      other: 'O Timeline desse aparelho é excluído; um backup pode ser importado de novo',
      traceata: 'As viagens do app são excluídas; um arquivo de backup que você salvou pode ser aberto de novo',
    },
    {
      label: 'Dados vinculados a você (detalhes de privacidade da App Store)',
      other:
        'Para todo o Google Maps: localização, informações de contato, contatos, histórico de buscas e de navegação, fotos, compras, identificadores, uso e mais',
      traceata: 'Nenhum: o Traceata não tem servidores e não coleta nada',
    },
    {
      label: 'Exportação',
      other: 'Um arquivo JSON com seu Timeline',
      traceata: 'GPX, KML ou FIT para cada viagem',
    },
    {
      label: 'Preço',
      other: 'Grátis',
      traceata: 'Mantenha 5 viagens grátis ou pague uma vez',
    },
  ],
  moveHeading: 'Traga suas melhores viagens do Timeline',
  moveSteps: [
    '<b>Exporte seu Timeline.</b> No Google Maps, no seu iPhone, toque na sua foto do perfil, depois em Configurações, depois em Local e privacidade, e toque na opção de exportar os dados do Timeline. Salve o arquivo no app Arquivos.',
    '<b>Abra-o no <a href="/location-history-viewer/">visualizador de histórico de localização</a> grátis.</b> Ele lê o arquivo no seu navegador e nunca o envia para a internet. Escolha um ano e encontre suas viagens.',
    '<b>Salve uma viagem como GPX e importe-a.</b> Toque em Salvar como GPX e depois em Importar na aba Viagens do Traceata. As fotos que você tirou durante a viagem entram nela, no mapa. A rota só é tão detalhada quanto o que o Timeline gravou.',
  ],
  faqs,
  sources: [
    {
      label: 'Ajuda do Google Maps: gerenciar seu Google Maps Timeline (iPhone e iPad)',
      url: 'https://support.google.com/maps/answer/6258979?hl=en&co=GENIE.Platform%3DiOS',
    },
    {
      label: 'Google Maps na App Store, incluindo a Privacidade do app',
      url: 'https://apps.apple.com/us/app/google-maps/id585027354',
    },
  ],
  features: {
    chosen: {
      alt: 'Uma página de viagem no Traceata: uma nota em estilo manuscrito, That was an epic 3-day adventure!, acima de fotos de trilhos de trem tiradas às 11:57 AM',
      heading: 'Suas viagens, não cada passo seu',
      paragraphs: [
        'A maioria dos dias não precisa de registro. Os que precisam merecem mais do que uma linha num mapa. Toque em Gravar quando sair, e o Traceata guarda a rota, coloca suas fotos onde você as tirou e salva suas notas ao lado delas.',
      ],
      more: '<a href="/private-trip-journal/">O que privado quer dizer no Traceata →</a>',
    },
    holiday: {
      alt: 'A página da viagem em Montenegro rolada até as fotos: a costa vista da estrada da serra e o carro estacionado numa curva abaixo de um paredão de rocha',
      heading: 'Toque em Gravar uma vez para as férias inteiras',
      paragraphs: [
        'Escolha Aventura de vários dias e a viagem é gravada como uma só, por dias ou semanas. Ela deixa de usar a localização enquanto você fica parado, para poupar bateria. Toque em Finalizar na última noite, e as férias viram uma só página. <a href="/blog/multi-day-adventure/">Como funcionam as viagens de vários dias →</a>',
      ],
    },
  },
};

export default copy;
