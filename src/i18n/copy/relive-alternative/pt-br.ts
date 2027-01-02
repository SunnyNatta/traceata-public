// Words of the "Relive alternative" page. Names of apps and services stay as they are in every language.
// Strings in moveSteps and in features' paragraphs and more are trusted build-time HTML (links, <b>).
import type { Faq } from '../../../site';
import type { ReliveAlternativeCopy } from './en';

const faqs: Faq[] = [
  {
    q: 'Existe uma alternativa ao Relive que funcione sem conta?',
    a: 'O Traceata faz vídeos da viagem com suas fotos e não precisa de conta nenhuma. Ele não tem servidores: suas viagens e fotos ficam no seu iPhone, e o vídeo é gerado ali.',
  },
  {
    q: 'Existe uma alternativa ao Relive sem assinatura?',
    a: 'O Traceata não tem assinatura. Você pode manter até 5 viagens grátis; um único pagamento desbloqueia viagens ilimitadas e vídeos completos: todos os formatos, até 60 segundos, 4K ou 60 fps, mapas de satélite e até 20 fotos.',
  },
  {
    q: 'Qual é a diferença entre um vídeo do Traceata e um vídeo do Relive?',
    a: 'Os dois mostram sua rota com fotos ao longo dela. Os vídeos do Relive são em 3D e, com o Relive Plus, podem ter música e clipes de vídeo. Os vídeos do Traceata não têm música; eles fixam suas fotos e notas nos lugares onde você as tirou e são feitos no seu iPhone, sem nada para enviar.',
  },
  {
    q: 'Quantas fotos um vídeo grátis pode ter?',
    a: 'No Traceata, um vídeo grátis mostra até 3 fotos e 3 notas, e o desbloqueio aumenta isso para 20 fotos. A central de ajuda do Relive diz que a versão grátis permite até 10 fotos e clipes, e o Relive Plus até 100.',
  },
  {
    q: 'Posso levar minhas atividades do Relive para o Traceata?',
    a: 'Sim, como arquivos GPX. A central de ajuda do Relive diz para ir a relive.com/settings/my-data e clicar em Download GPX. Depois importe os arquivos no Traceata. Se suas atividades vieram do Apple Health ou de um Garmin, você também pode trazê-las diretamente de lá.',
  },
  {
    q: 'O Traceata importa do Garmin, do Suunto ou do Polar automaticamente, como o Relive?',
    a: 'Não. O Traceata importa treinos do Apple Health, automaticamente se você ativar essa opção, e abre arquivos GPX, KML e FIT, como os arquivos FIT gerados por relógios e ciclocomputadores Garmin. Ele não se conecta a contas Garmin Connect, Suunto ou Polar.',
  },
  {
    q: 'O Traceata existe para Android?',
    a: 'Não. O Traceata é só para iPhone.',
  },
];

const copy: ReliveAlternativeCopy = {
  title: 'Alternativa ao Relive: vídeos privados, sem conta | Traceata',
  description:
    'Quer uma alternativa ao Relive? O Traceata transforma caminhadas, passeios e viagens em vídeos com suas fotos, feitos no iPhone. Sem conta, sem assinatura.',
  og: {
    title: 'Uma alternativa privada ao Relive: vídeos da viagem feitos no seu iPhone',
    description:
      'Sua rota se desenha sozinha e suas fotos aparecem onde você as tirou. Sem conta, sem assinatura, sem upload.',
  },
  kicker: 'Alternativa ao Relive',
  h1: 'Uma alternativa privada ao Relive: suas viagens em vídeo, feitas no seu iPhone.',
  dek: 'O Traceata transforma uma caminhada, um passeio ou uma viagem de carro em um vídeo curto: a rota se desenha sozinha no mapa e suas fotos aparecem onde você as tirou. Não há conta nem assinatura, e o vídeo é feito no seu celular, sem nada para enviar.',
  checked: 'dezembro de 2026',
  strengths: [
    'Vídeos em 3D, com música e clipes de vídeo (Relive Plus).',
    'Mais fotos num vídeo grátis: até 10 fotos e clipes, contra 3 no Traceata.',
    'Importação automática do Garmin Connect, Suunto, Polar e outros serviços.',
    'Um app para Android.',
  ],
  rows: [
    {
      label: 'Conta',
      other: 'Uma conta Relive; a exportação GPX fica em relive.com',
      traceata: 'Nenhuma, nunca',
    },
    {
      label: 'Dados vinculados a você (detalhes de privacidade da App Store)',
      other:
        'Saúde e condicionamento físico, localização precisa, nome e e-mail, contatos, fotos e vídeos, histórico de buscas, identificadores, uso e diagnóstico',
      traceata: 'Nenhum: o Traceata não tem servidores e não coleta nada',
    },
    {
      label: 'Vídeo grátis',
      other: 'Até 10 fotos e clipes',
      traceata: 'Vertical, 15 segundos, 1080p, até 3 fotos e 3 notas',
    },
    {
      label: 'Vídeo pago',
      other: 'Relive Plus: até 100 fotos e clipes, música, HD, edições quantas vezes quiser',
      traceata: 'Todos os formatos, até 60 segundos, 4K ou 60 fps, mapas de satélite, até 20 fotos',
    },
    {
      label: 'De onde vêm as atividades',
      other: 'Gravadas no app ou importadas do Apple Health, Garmin Connect, Suunto, Polar e outros',
      traceata: 'Gravadas no app ou importadas do Apple Health e de arquivos GPX, KML ou FIT',
    },
    {
      label: 'Preço',
      other: 'Relive Plus, uma assinatura mensal ou anual',
      traceata: 'Mantenha 5 viagens grátis ou pague uma vez',
    },
  ],
  moveSteps: [
    '<b>Baixe seu GPX do Relive.</b> A central de ajuda do Relive diz para ir a relive.com/settings/my-data e clicar em Download GPX.',
    '<b>Ou vá direto à fonte.</b> Se uma atividade veio do Apple Health, importe-a no Traceata pelo próprio Apple Health. Relógios e ciclocomputadores Garmin geram arquivos FIT, que o Traceata também abre.',
    '<b>Importe no Traceata.</b> Toque em Importar na aba Viagens e escolha os arquivos, ou abra-os pelo app Arquivos, pelo Mail ou pelo AirDrop. Se um arquivo tiver horários, as fotos da sua biblioteca tiradas durante a atividade entram nele, no mapa. <a href="/blog/import-gpx-fit-apple-health/">Mais sobre importações</a>.',
  ],
  faqs,
  sources: [
    {
      label: 'Relive na App Store, incluindo a Privacidade do app',
      url: 'https://apps.apple.com/app/id1201703657',
    },
    {
      label: 'Ajuda do Relive: número de fotos e vídeos no seu vídeo do Relive',
      url: 'https://support.relive.com/kb/guide/en/number-of-photos-and-or-videos-in-your-relive-video-HA9dqhYzNZ/Steps/3669589',
    },
    {
      label: 'Ajuda do Relive: como exportar uma atividade',
      url: 'https://support.relive.com/kb/guide/en/how-can-i-export-an-activity-from-relive-YvLbReNWjt/Steps/3692538',
    },
  ],
  features: {
    video: {
      alt: 'Fotos selecionadas para um vídeo da viagem, escolhidas para você: trilhos de trem, um trem enferrujado, sal na mão, um cacto e bandeiras',
      heading: 'O vídeo, sem o upload',
      paragraphs: [
        'Abra uma viagem e crie um vídeo. O Traceata escolhe as fotos para você entre as que você tirou durante a viagem, pelo momento e pelo lugar em que as tirou, e você pode trocá-las. Veja a prévia e depois gere o vídeo no seu iPhone. Sua viagem não é enviada a lugar nenhum, a menos que você a compartilhe. <a href="/trip-video/">Como funcionam os vídeos da viagem →</a>',
      ],
    },
    journal: {
      alt: 'Uma página de viagem lida como um diário: um capítulo com duas pessoas de braços erguidos num salar e mais 14 fotos',
      heading: 'E um diário que fica com você',
      paragraphs: [
        'O vídeo é só uma parte. Cada viagem também é uma página que você pode reler: a rota no mapa, suas fotos e notas onde tudo aconteceu, o dia parada por parada e os gráficos de velocidade e altitude. Tudo fica no seu celular.',
      ],
      more: '<a href="/private-trip-journal/">O que privado quer dizer no Traceata →</a>',
    },
  },
};

export default copy;
