// The Video mode's words, in Brazilian Portuguese, including the words drawn into the video frame itself.
// `{width} × {height}` is the frame size in pixels, `{seconds}` the length.
import type { PluralForms } from '../../../lib/calc/words';
import type { VideoUi } from './en';

/** Widens a plural set to every form a language may need. */
const forms = (set: PluralForms): PluralForms => set;

const ui: VideoUi = {
  panel: {
    title: 'Título',
    shape: 'Formato',
    length: 'Duração',
    quality: 'Qualidade',
    map: 'Mapa',
    show: 'Mostrar',
    makeVideo: 'Criar vídeo',
    makingVideo: 'Criando vídeo…',
    downloadMp4: 'Baixar MP4',
    share: 'Compartilhar',
    changeSettings: 'Mudar os ajustes e criar outro',
    tooShort: 'Esta trilha é curta demais para desenhar.',
  },
  shapes: { tall: 'Vertical 9:16', square: 'Quadrado', wide: 'Largo 16:9' },
  lengthLabel: '{n} s',
  maps: { night: 'Night', paper: 'Paper' },
  switches: {
    title: { label: 'Título', hint: 'O título e a data no topo' },
    stats: { hint: 'Contam enquanto a rota é desenhada' },
    elevation: { label: 'Perfil de elevação', hint: 'Vai se preenchendo na parte de baixo' },
    photos: { label: 'Fotos' },
  },
  notes: {
    noTimes: 'Esta trilha não tem horários, então o tempo fica de fora',
    noElevation: 'Esta trilha não tem elevação',
    addPhotos: 'Adicione fotos na aba Fotos',
    photosNeedTimes: 'A trilha precisa de horários para posicionar as fotos',
  },
  stats: {
    all: 'Distância, tempo e subida',
    time: 'Distância e tempo',
    climb: 'Distância e subida',
    distance: 'Distância',
  },
  photosHint: forms({
    one: '{n} foto posicionada na aba Fotos',
    many: '{n} de fotos posicionadas na aba Fotos',
    other: '{n} fotos posicionadas na aba Fotos',
  }),
  make: {
    underAMinute: 'Menos de um minuto para criar',
    minutes: forms({
      one: 'Cerca de {n} minuto para criar',
      many: 'Cerca de {n} de minutos para criar',
      other: 'Cerca de {n} minutos para criar',
    }),
  },
  summary: '{width} × {height}, {seconds} s. {make}, cerca de {size}.',
  preview: {
    heading: 'Prévia',
    play: 'Reproduzir prévia',
    pause: 'Pausar prévia',
    position: 'Posição da prévia',
    updating: 'Atualizando o mapa…',
    credit: '© OpenMapTiles © colaboradores do OpenStreetMap',
    note: 'A prévia é o renderizador real em tamanho pequeno. Mapa © OpenMapTiles © colaboradores do OpenStreetMap, também escrito no vídeo.',
    size: '{width} × {height} · {fps} fps',
    canvasLabel: 'Uma prévia do vídeo',
  },
  making: {
    heading: 'Criando seu vídeo',
    mapLoaded: 'Mapa carregado',
    drawing: 'Desenhando os quadros',
    saving: 'Salvando o MP4',
    keepOpen:
      'Mantenha esta aba aberta. É mais rápido com a aba em primeiro plano; em segundo plano, o navegador deixa o processo mais lento.',
    cancel: 'Cancelar',
    noUpload: 'Nada é enviado. O vídeo é criado neste aparelho.',
    workingOut: 'Calculando o tempo restante…',
    line: '{width} × {height}, {seconds} s, mapa {map}',
    secondsLeft: 'Faltam cerca de {n} s',
    minutesLeft: 'Faltam cerca de {n} min',
  },
  ready: {
    heading: 'Seu vídeo está pronto',
    appTitle: 'Suas fotos, escolhidas para você.',
    appBody:
      ' O app Traceata cria este vídeo no iPhone com mapas de satélite, notas e até 20 fotos, encontradas por quando e onde você as tirou.',
    appLink: { label: 'Ver vídeos de viagem', href: '/trip-video/' },
    madeIn: 'Criado em {duration} neste aparelho.',
    file: 'MP4 · {width} × {height} · {seconds} s · {size}',
    videoLabel: 'Seu vídeo pronto',
    fileSuffix: 'video',
    stepLabel: 'Criação de vídeo',
  },
  frame: {
    distance: 'Distância',
    time: 'Tempo',
    climb: 'Subida',
    madeWith: 'Feito com Traceata · traceata.com',
    total: '{value} {unit}',
    climbTotal: '{value} {unit} de subida',
    separator: ' · ',
    hours: 'h',
    minutes: 'min',
  },
  noEncoder: {
    title: 'Este navegador não consegue criar vídeos',
    body: 'Ele mostra a prévia, mas não consegue salvar um MP4. Um Chrome, Edge, Safari ou Firefox recente consegue.',
  },
  no1080: { title: 'Este navegador não consegue criar um vídeo em 1080p.', body: 'Escolha 720p.' },
  backToSettings: 'Voltar aos ajustes',
  tryAgain: 'Tentar novamente',
  tryAt720: 'Tentar novamente em 720p',
  failures: {
    mapTitle: 'O mapa não carregou',
    mapBody: 'O vídeo precisa do fundo do mapa. Verifique sua conexão e tente novamente.',
    finishTitle: 'Não foi possível terminar o vídeo',
    memory1080: 'O navegador ficou sem memória em 1080p. Tente 720p ou um vídeo mais curto.',
    memory: 'O navegador ficou sem memória. Tente um vídeo mais curto.',
    other: 'Algo deu errado ao criar o vídeo. Tente novamente.',
  },
};

export default ui;
