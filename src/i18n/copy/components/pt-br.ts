import type { ComponentsCopy } from './en';

const copy: ComponentsCopy = {
  faq: { heading: 'Perguntas' },
  appStoreBadge: { alt: 'Baixar na App Store' },
  privacyBadges: {
    label: 'Privado por padrão',
    items: [
      { bold: 'Sem', rest: 'conta, nunca' },
      { bold: 'Sem', rest: 'nuvem, sem feed' },
      { bold: '100%', rest: 'no seu iPhone' },
      { bold: 'Sem', rest: 'assinatura' },
    ],
  },
  relatedTools: { heading: 'Mais ferramentas grátis', seeAll: 'Ver todas as ferramentas grátis' },
  toolPage: {
    privateHeading: 'Privado por natureza',
    privacyPolicy: 'Veja a <a href="/privacy/">política de privacidade</a>.',
    getApp: 'Baixe o Traceata na App Store',
  },
  tripVideoHook: {
    videoLabel:
      'Um vídeo da viagem do Traceata: a rota se desenha pelo mapa enquanto as fotos aparecem onde foram tiradas',
    stillLabel: 'Uma página de viagem do Traceata: a rota por um deserto de sal, com fotos fixadas onde foram tiradas',
    videoCaption: 'A rota se desenha sozinha, e suas fotos aparecem onde você as tirou.',
    stillCaption:
      'Sua rota, com cada foto fixada onde você a tirou. No vídeo, elas aparecem enquanto a rota se desenha.',
  },
  routeMap: {
    label: 'Rota e fotos',
    hint: 'Toque em um marcador para ver a foto tirada ali. O início é o ponto branco, o fim é o laranja.',
  },
  landing: {
    freeTrips: 'Guarde até 5 viagens de graça.',
    ctaNote: 'Grátis na App Store. Guarde até 5 viagens de graça, para sempre.',
    more: 'Mais do Traceata',
    videoName: 'Um vídeo da viagem do Traceata',
    videoDescription:
      'Uma viagem reproduzida como vídeo: a rota se desenha sozinha e as fotos aparecem onde foram tiradas.',
  },
  activityPage: {
    activitiesHeading: 'Escolha sua atividade',
    activitiesMore:
      'O Traceata tem 68 atividades: a pé, sobre rodas, na água, na neve e no ar. Não encontrou a sua? Crie a sua própria, com nome, ícone e cor, e escolha o tipo para que ela grave do jeito certo. Crie quantas quiser.',
  },
  alternativePage: {
    moveHeading: 'Traga seu histórico do {other} com você',
    compareHeading: '{other} e Traceata, lado a lado',
    compareNote:
      'Conferido com as próprias páginas do {other} em {checked}. Apps mudam, então confira os detalhes que importam para você.',
    strongerHeading: 'Onde o {other} faz mais',
    strongerIntro:
      'O Traceata é um diário privado, não uma comunidade nem um pacote completo de navegação. Fique com o {other} se você depende de:',
    related: [
      { href: '/trip-video/', title: 'Vídeos da viagem', text: 'Sua rota e suas fotos em um curta.' },
      {
        href: '/private-trip-journal/',
        title: 'Um diário de viagem privado',
        text: 'Cada viagem guardada como uma página, só no seu celular.',
      },
      {
        href: '/blog/import-gpx-fit-apple-health/',
        title: 'Traga viagens antigas',
        text: 'GPX, KML, FIT e Apple Health.',
      },
    ],
    sourcesHeading: 'Fontes',
    sourcesNote:
      'O que esta página diz sobre o {other} vem destas páginas, lidas em {checked}. {other} é uma marca registrada do seu dono; o Traceata não tem vínculo com ele.',
  },
};

export default copy;
