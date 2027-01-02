// The daylight calculator page (src/pages/[...lang]/daylight-calculator.astro) and its tool's markup
// (src/components/tools/Daylight.astro). Words the script also shows are in src/i18n/ui/daylight.
import type { DaylightCalculatorCopy } from './en';

const copy: DaylightCalculatorCopy = {
  title: 'Calculadora de nascer do sol, pôr do sol e luz do dia | Traceata',
  description:
    'Nascer e pôr do sol, crepúsculo e hora dourada para qualquer lugar e data, e se você volta antes de escurecer. Calculado no seu aparelho.',
  faqs: [
    {
      q: 'O que é o crepúsculo civil?',
      a: 'O período logo antes do nascer do sol e logo depois do pôr do sol em que o sol está menos de 6° abaixo do horizonte. Há luz suficiente para caminhar ou pedalar sem lanterna. Chamamos o início dele de “primeira luz” e o fim de “última luz”, e é a última luz que a verificação “de volta antes de escurecer” usa.',
    },
    {
      q: 'Qual a diferença entre hora dourada e hora azul?',
      a: 'A hora dourada é quando o sol está baixo, entre 4° abaixo e 6° acima do horizonte, e a luz é quente e suave. A hora azul vem logo antes dela de manhã e logo depois dela à tarde, com o sol entre 6° e 4° abaixo do horizonte, quando o céu fica num azul profundo.',
    },
    {
      q: 'Por que preciso escolher um fuso horário?',
      a: 'Um navegador não consegue saber o fuso horário de um lugar pelas coordenadas sem um grande mapa das fronteiras dos fusos, que esta página não carrega. Por isso ela mostra os horários no fuso que você escolher: o do seu aparelho por padrão, qualquer fuso da lista ou o deslocamento indicado por um arquivo GPX. Escolha o fuso do lugar para onde você vai. Se o fuso parecer longe do lugar, a página pergunta.',
    },
    {
      q: 'Qual a precisão dos horários?',
      a: 'Até um minuto de diferença da NOAA Solar Calculator até 65° norte ou sul, e cerca de cinco minutos até 72°, onde a luz que se curva perto do horizonte torna o momento exato incerto. Eles valem para um horizonte plano e limpo: montanhas e vales bloqueiam o sol baixo, então num vale o sol se põe mais cedo e a última luz chega antes do que aparece aqui.',
    },
    {
      q: 'Minha localização é enviada para algum lugar?',
      a: 'Não. Os horários são calculados no seu navegador e nenhum serviço é consultado. Se você tocar em “Usar minha localização”, seu navegador a lê e a mantém no seu aparelho; se você tocar em “Escolher no mapa”, seu navegador carrega blocos de mapa do OpenFreeMap, que vê a área que você olha, mas não suas coordenadas. Nada é armazenado.',
    },
    {
      q: 'O que acontece perto dos polos?',
      a: 'No verão o sol pode ficar acima do horizonte o dia todo (o sol da meia-noite) e no inverno pode ficar abaixo o dia todo (a noite polar). A página então avisa, mostra 24 h ou 0 h de duração do dia e ainda mostra qualquer crepúsculo que aconteça. Cada horário que não acontece aparece como “Não acontece neste dia”.',
    },
  ],
  og: {
    title: 'Você vai voltar antes de escurecer?',
    description:
      'Escolha um lugar e uma data para ver o nascer e o pôr do sol, o crepúsculo e a hora dourada, e confira seu plano com a última luz.',
  },
  toolName: 'Calculadora de luz do dia do Traceata',
  steps: [
    {
      title: 'Escolha o lugar.',
      body: 'Digite as coordenadas, escolha no mapa, use sua localização ou solte um GPX.',
    },
    {
      title: 'Escolha a data e o fuso horário.',
      body: 'Os horários aparecem no fuso que você escolher: o fuso do lugar para onde você vai.',
    },
    {
      title: 'Leia a luz.',
      body: 'A última luz é o fim do crepúsculo civil: depois dela, você precisa de lanterna.',
    },
    { title: 'Confira seu plano.', body: 'Digite o horário de saída e quanto tempo você vai ficar fora.' },
  ],
  privacy: [
    'Os horários do sol são calculados no seu navegador; nenhum serviço é consultado. Sua localização, se você a compartilhar, fica no seu aparelho. O mapa fica desligado até você abri-lo; aí seu navegador carrega blocos do OpenFreeMap.',
  ],
  app: {
    heading: 'Guarde o dia que você planejou',
    body: 'O Traceata, nosso app para iPhone, grava sua viagem no celular com a rota, os horários e as fotos, e a guarda lá. Sem conta.',
  },
  kicker: 'Calculadora de luz do dia grátis',
  heading: 'Você vai voltar antes de escurecer?',
  dek: 'Escolha um lugar e uma data para ver o nascer e o pôr do sol, o crepúsculo e a hora dourada, e confira seu plano com a última luz. Tudo é calculado no seu aparelho.',
  toolLabel: 'Calculadora de luz do dia',
  howToHeading: 'Como planejar com a luz do dia',
  table: {
    heading: 'A duração do dia ao longo do ano',
    label: 'Duração do dia por mês e latitude',
    caption:
      'Duração do dia no dia 21 de cada mês, Hemisfério Norte. No Hemisfério Sul, troque os meses: junho ↔ dezembro.',
    month: 'Mês',
    latitude: '{n}° N',
    note: 'Calculado para o dia 21, no meridiano de Greenwich.',
    hiking: 'Calcule quanto tempo leva uma trilha',
  },
  tool: {
    noScript:
      'A calculadora precisa de JavaScript. A tabela abaixo mostra a duração do dia ao longo do ano em várias latitudes.',
    formLabel: 'Lugar, dia e fuso horário',
    placeHeading: 'Lugar',
    lat: { label: 'Latitude', placeholder: 'ex.: 48,8584 N', hint: 'Graus norte ou sul, de -90 a 90.' },
    lon: { label: 'Longitude', placeholder: 'ex.: 2,2945 E', hint: 'Graus leste ou oeste, de -180 a 180.' },
    useLocation: 'Usar minha localização',
    pickOnMap: 'Escolher no mapa',
    mapTiles: 'Carrega blocos de mapa do OpenFreeMap.',
    dropTitle: 'Solte um GPX para usar o início dele',
    dayHeading: 'Dia e fuso horário',
    date: 'Data',
    zone: 'Fuso horário',
    zoneHint: 'Os horários aparecem neste fuso. Escolha o fuso do lugar para onde você vai.',
    resultsHeading: 'Luz do dia',
    rows: {
      civil: 'Crepúsculo civil',
      sunrise: 'Nascer do sol',
      sunset: 'Pôr do sol',
      length: 'Duração do dia',
      noon: 'Meio-dia solar',
      golden: 'Hora dourada',
      blue: 'Hora azul',
      nautical: 'Crepúsculo náutico (12° abaixo)',
      astronomical: 'Crepúsculo astronômico (18° abaixo)',
    },
    civilNote:
      'O crepúsculo civil é quando o sol está até 6° abaixo do horizonte: há luz suficiente para caminhar sem lanterna.',
    moreTwilight: 'Mais horários de crepúsculo',
    backHeading: 'Vou voltar antes de escurecer?',
    start: 'Horário de saída',
    duration: { label: 'Duração', placeholder: 'ex.: 5:30', hint: 'Horas e minutos, como 5:30.' },
    hiking: 'Calcule o tempo da sua trilha',
    year: {
      heading: 'Nascer e pôr do sol ao longo do ano',
      date: 'Data',
      sunrise: 'Nascer do sol',
      sunset: 'Pôr do sol',
      length: 'Duração do dia',
    },
    map: {
      label: 'Escolha o lugar no mapa',
      note: 'Toque no mapa para escolher o lugar. Os campos acima funcionam com o teclado.',
      done: 'Concluído',
      mapLabel: 'Mapa para escolher o lugar',
      unavailable: 'O mapa não pode ser mostrado neste navegador. Digite as coordenadas.',
    },
  },
};

export default copy;
