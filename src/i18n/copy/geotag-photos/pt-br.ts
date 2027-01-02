import type { GeotagPhotosCopy } from './en';

const copy: GeotagPhotosCopy = {
  title: 'Geolocalizar fotos com uma trilha GPX, grátis | Traceata',
  description:
    'Adicione a localização GPS a fotos da câmera comparando o horário delas com sua trilha GPX. Grátis e privado: tudo fica no seu navegador.',
  faqs: [
    {
      q: 'Minhas fotos são enviadas?',
      a: 'Não. As fotos e a trilha são lidas no seu navegador, no seu próprio aparelho. Elas nunca são enviadas, armazenadas ou mandadas para lugar nenhum, e nada fica guardado depois que você fecha a página. A única coisa que a página baixa é o fundo do mapa, do OpenFreeMap.',
    },
    {
      q: 'O relógio da minha câmera estava errado. O que eu faço?',
      a: 'Escolha o fuso horário em que o relógio da câmera estava configurado. Se ele estava adiantado ou atrasado, informe quantos minutos e segundos, ou toque em Esta foto foi tirada aqui em uma foto e escolha o lugar dela na trilha: a correção sai daí, e todas as fotos se movem junto.',
    },
    {
      q: 'Por que algumas fotos ficam longe da trilha?',
      a: 'Cada foto vai para o ponto da trilha mais próximo do horário dela. Uma foto tirada antes de a trilha começar, depois de ela terminar ou durante uma falha na gravação fica no ponto mais próximo, e a linha dela diz o quanto está fora. Confira primeiro o fuso horário e o relógio da câmera.',
    },
    {
      q: 'Funciona com fotos RAW ou HEIC?',
      a: 'Ainda não. Por enquanto, só fotos JPEG são compatíveis. No iPhone, Ajustes › Câmera › Formatos › Mais Compatível faz as novas fotos saírem em JPEG, e compartilhar pelo app Fotos pode exportar um JPEG.',
    },
    {
      q: 'O Lightroom e o Google Fotos vão ver a localização?',
      a: 'A localização é gravada como dados GPS EXIF padrão, no mesmo lugar em que outras câmeras e celulares a colocam, então os apps que leem a localização de uma foto vão lê-la. Só a localização é adicionada: a imagem é copiada exatamente, e seus próprios campos de data e hora ficam como estavam.',
    },
    {
      q: 'Preciso disto se uso o Traceata?',
      a: 'Não. O Traceata, nosso app para iPhone, coloca as fotos que você tirou na rota de cada viagem pelo horário, até fotos sem localização, e as guarda no seu celular.',
    },
  ],
  og: {
    title: 'Geolocalize fotos com uma trilha GPX, no seu navegador',
    description:
      'Combine fotos da câmera com sua trilha GPX pelo horário e baixe cópias com o lugar gravado. Nada é enviado.',
  },
  tool: {
    name: 'Geolocalizador de fotos do Traceata',
    requirements: 'Requer um navegador com WebGL para o mapa',
  },
  steps: [
    { title: 'Abra a trilha.', body: 'Solte um arquivo .gpx acima ou escolha um.' },
    { title: 'Adicione as fotos.', body: 'Escolha fotos JPEG da sua câmera.' },
    {
      title: 'Acerte os relógios.',
      body: 'Escolha o fuso horário da câmera ou toque no lugar de uma foto na trilha para definir a correção.',
    },
    {
      title: 'Baixe.',
      body: 'Cópias com a localização gravada; seus originais não são alterados.',
    },
  ],
  privacy: [
    'Suas fotos e sua trilha são lidas no seu navegador e nunca são enviadas.',
    'As imagens são copiadas exatamente: nada é compactado de novo.',
    'Para desenhar o mapa, seu navegador carrega blocos de mapa do <a href="https://openfreemap.org/">OpenFreeMap</a>. O servidor de mapas vê qual área você está olhando, nunca os seus arquivos.',
  ],
  app: {
    heading: 'Fotos na rota, automaticamente',
    body: 'O Traceata, nosso app para iPhone, coloca suas fotos na rota de cada viagem pelo horário, até fotos sem localização, e as guarda no seu celular. Sem conta.',
  },
  kicker: 'Geolocalizador de fotos grátis',
  heading: 'Coloque as fotos da sua câmera no mapa.',
  dek: 'Sua câmera sabe quando cada foto foi tirada; sua trilha GPX sabe onde você estava. Combine as duas e grave o lugar em cópias das suas fotos. Tudo acontece aqui, no seu navegador.',
  toolLabel: 'Geolocalizador de fotos',
  howToHeading: 'Como geolocalizar fotos com um arquivo GPX',
  dropTitle: 'Solte sua trilha GPX primeiro',
  dropButton: 'Escolher um arquivo GPX',
};

export default copy;
