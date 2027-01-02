// Words of the "REVER alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { ReverAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Existe uma alternativa ao REVER sem conta nem assinatura?',
    a: 'O Traceata grava passeios de moto sem conta nenhuma e não tem assinatura: você pode manter até 5 viagens grátis, e um único pagamento desbloqueia viagens ilimitadas. Seus passeios ficam no seu iPhone.',
  },
  {
    q: 'Posso levar meus passeios do REVER para o Traceata?',
    a: 'Sim, como arquivos GPX. As perguntas frequentes do REVER dizem que membros Pro podem exportar passeios como GPX pelo site do REVER, inclusive em lote. Importe esses arquivos no Traceata pela aba Viagens ou abra-os pelo app Arquivos ou pelo AirDrop.',
  },
  {
    q: 'O Traceata planeja rotas cheias de curvas como o REVER?',
    a: 'Não. O Traceata permite desenhar uma rota com paradas no mapa e segui-la curva a curva, ou abri-la no Apple Maps, mas não tem um motor de rotas para estradas sinuosas nem recomendações de estradas selecionadas. O REVER tem as duas coisas.',
  },
  {
    q: 'Posso fazer um vídeo do meu passeio?',
    a: 'Sim. Qualquer passeio pode virar um vídeo curto em que a rota se desenha sozinha e suas fotos aparecem onde você as tirou. Ele é feito no seu iPhone. Um vídeo grátis é vertical, tem 15 segundos e 1080p; o desbloqueio adiciona outros formatos, até 60 segundos e 4K.',
  },
  {
    q: 'Ele grava uma viagem longa de vários dias?',
    a: 'Sim. Uma Aventura de vários dias grava uma viagem de dias ou semanas como uma única viagem, gastando cerca de 5% de bateria por dia enquanto você não está se movendo. Para um único dia de passeio com todos os detalhes, use Viagem de moto ou Motociclismo de aventura.',
  },
  {
    q: 'Ele continua gravando por trás do meu app de navegação?',
    a: 'Sim. Toque em Gravar e guarde o celular; o Traceata continua gravando em segundo plano, mesmo com outro app de navegação na tela, e mostra seu passeio na Tela Bloqueada e na Dynamic Island.',
  },
  {
    q: 'O Traceata existe para Android?',
    a: 'Não. O Traceata é só para iPhone.',
  },
];

const copy: ReverAlternativeCopy = {
  title: 'Alternativa ao REVER sem conta nem assinatura | Traceata',
  description:
    'Procurando uma alternativa ao REVER? O Traceata grava seus passeios e os guarda no seu iPhone, com vídeos e exportação GPX. Sem conta, sem assinatura.',
  og: {
    title: 'Uma alternativa privada ao REVER: seus passeios, guardados no seu iPhone',
    description:
      'Grave passeios sem conta e sem assinatura. Transforme-os em vídeos com suas fotos e exporte GPX quando quiser.',
  },
  kicker: 'Alternativa ao REVER',
  h1: 'Uma alternativa privada ao REVER para guardar seus passeios.',
  dek: 'O Traceata grava seus passeios de moto e guarda cada um como uma página de diário: a rota, suas fotos onde você as tirou e os números. Não há conta para entrar nem assinatura. Seus passeios ficam no seu iPhone.',
  checked: 'dezembro de 2026',
  strengths: [
    'Uma comunidade de motociclistas, em que eles compartilham suas aventuras e participam de desafios.',
    'Planejamento de rotas feito para quem pilota: rotas por estradas sinuosas e um planejador off-road.',
    'Recomendações de estradas selecionadas (Butler Maps, com o REVER Pro).',
    'Mapas offline, radar e alertas do tempo, e o LiveRIDE, que envia mensagens a um contato quando você sai e quando chega (REVER Pro).',
    'Um app para Android.',
  ],
  rows: [
    {
      label: 'Conta',
      other: 'Uma conta REVER; os passeios são sincronizados nos aparelhos conectados a ela',
      traceata: 'Nenhuma, nunca',
    },
    {
      label: 'Dados vinculados a você (detalhes de privacidade da App Store)',
      other: 'E-mail, localização precisa, contatos, fotos e vídeos, identificadores, dados de uso',
      traceata: 'Nenhum: o Traceata não tem servidores e não coleta nada',
    },
    {
      label: 'Vídeos do passeio com suas fotos',
      other: 'Não oferece; você compartilha um link ou uma imagem do passeio',
      traceata: 'Feitos no seu iPhone',
    },
    {
      label: 'Exportação GPX',
      other: 'REVER Pro, pelo site do REVER',
      traceata: 'GPX, KML ou FIT, pelo app, grátis',
    },
    {
      label: 'Preço',
      other: 'Grátis, com uma assinatura REVER Pro',
      traceata: 'Mantenha 5 viagens grátis ou pague uma vez',
    },
  ],
  moveSteps: [
    '<b>Exporte do REVER.</b> No site do REVER, exporte seus passeios como GPX. As perguntas frequentes do REVER dizem que isso exige o REVER Pro e que há uma exportação em lote para muitos passeios de uma vez.',
    '<b>Importe no Traceata.</b> Toque em Importar na aba Viagens e escolha os arquivos, ou abra-os pelo app Arquivos, pelo Mail ou pelo AirDrop. Cada passeio vira uma viagem com sua rota, distância e tempo. <a href="/blog/import-gpx-fit-apple-health/">Mais sobre importações</a>.',
    '<b>Veja suas fotos encontrarem seu lugar.</b> Se o GPX tiver horários, as fotos da sua biblioteca tiradas durante o passeio entram nele, no mapa.',
  ],
  faqs,
  sources: [
    {
      label: 'Perguntas frequentes do REVER (rever.co/faqs)',
      url: 'https://www.rever.co/faqs',
    },
    {
      label: 'REVER na App Store, incluindo a Privacidade do app',
      url: 'https://apps.apple.com/us/app/rever-discover-map-navigate/id975571447',
    },
  ],
  features: {
    riders: {
      alt: 'Gravando à noite: um mapa 3D com um banner de navegação, a hora de chegada e os botões Pausar e Adicionar nota',
      heading: 'Feito para ir com você na estrada',
      paragraphs: [
        'Escolha Viagem de moto ou Motociclismo de aventura (ADV), toque em Gravar e guarde o celular. O Traceata continua por trás do seu app de navegação, com o passeio na Tela Bloqueada e na Dynamic Island. Olhe para baixo e veja um velocímetro grande, uma bússola ou o mapa ao vivo. Planejando um dia de estrada? Desenhe a rota com paradas e siga-a curva a curva, ou abra-a no Apple Maps.',
      ],
      more: 'Viajando por uma semana? <a href="/blog/multi-day-adventure/">Grave a viagem inteira como uma só aventura →</a>',
    },
    rideVideo: {
      alt: 'Fotos selecionadas para um vídeo da viagem, escolhidas para você, com a dica Toque para remover, mantenha pressionado para ver',
      heading: 'Seu passeio em vídeo, com suas fotos',
      paragraphs: [
        'Em casa, transforme o passeio em um filme curto: a rota se desenha sozinha no mapa e as fotos que você tirou pelo caminho aparecem onde você parou. O Traceata escolhe as fotos e gera o vídeo no seu iPhone, sem upload. <a href="/trip-video/">Como funcionam os vídeos da viagem →</a>',
      ],
    },
  },
};

export default copy;
