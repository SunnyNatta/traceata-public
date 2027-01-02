// The pace and speed converter page (src/pages/[...lang]/pace-speed-converter.astro) and its tool's markup
// (src/components/tools/PaceSpeed.astro). Words the script also shows are in src/i18n/ui/pace.
import type { PaceSpeedConverterCopy } from './en';

const copy: PaceSpeedConverterCopy = {
  title: 'Conversor de ritmo para km/h: min/km, km/h e mph | Traceata',
  description:
    'Converta ritmo em km/h ou mph, e km/h em min/km: 12 km/h é 5:00 por km. Digite qualquer ritmo ou velocidade, ou consulte a tabela. Grátis.',
  faqs: [
    {
      q: 'Como converto min/km em km/h?',
      a: 'Divida 60 pelo ritmo em minutos. Um ritmo de 5:30 é 5,5 minutos, então 60 ÷ 5,5 dá 10,9 km/h. Para o caminho inverso, divida 60 pela velocidade: 12 km/h é 60 ÷ 12 = 5 minutos por quilômetro, ou 5:00. Digite qualquer um dos dois acima e o outro é preenchido.',
    },
    {
      q: 'Qual é um bom ritmo de caminhada?',
      a: 'A maioria dos adultos caminha a 4 a 6 km/h em terreno plano, o que dá de 15:00 a 10:00 por quilômetro, ou 2,5 a 3,7 mph. Caminhar em subida, com mochila ou em terreno irregular é mais lento. Não existe número certo: é o ritmo que você consegue manter com conforto.',
    },
    {
      q: 'O que é um nó?',
      a: 'Uma milha náutica por hora. Uma milha náutica tem 1.852 metros, então um nó é 1,852 km/h ou cerca de 1,15 mph. Barcos, navios e aviões usam nós, e a velocidade no visualizador do Traceata também, quando você escolhe unidades náuticas.',
    },
    {
      q: 'Quanto é 10 km/h em min/mi?',
      a: '10 km/h é 6:00 por quilômetro, e uma milha tem 1,609 km, então dá 9:39 por milha, ou 6,2 mph. Os botões de escolha rápida e o conversor dão a mesma resposta para qualquer velocidade.',
    },
    {
      q: 'O que é um parcial de 500 m?',
      a: 'O tempo que um remador ou canoísta leva para percorrer 500 metros, o jeito padrão de ler o ritmo num remo ergômetro e num barco. Um parcial de 2:00 é 15,0 km/h. Um parcial menor é mais rápido, como no min/km.',
    },
  ],
  og: {
    title: 'Converta ritmo em km/h, mph e min/km',
    description:
      'Digite um ritmo em min/km ou min/mi para vê-lo em km/h, mph e nós, ou vá de km/h para min/km. Depois calcule seu tempo, distância ou ritmo.',
  },
  toolName: 'Conversor de ritmo e velocidade do Traceata',
  steps: [
    {
      title: 'Ritmo é tempo por distância.',
      body: '5:00 por km significa cinco minutos para cada quilômetro.',
    },
    { title: 'Velocidade é distância por tempo.', body: '12 km/h significa doze quilômetros em uma hora.' },
    {
      title: 'Um é o outro invertido.',
      body: '60 dividido pelo ritmo em minutos dá a velocidade.',
    },
    { title: 'Nós são milhas náuticas por hora.', body: 'Um nó é 1,852 km/h.' },
  ],
  privacy: ['O conversor roda no seu navegador. Nada do que você digita é enviado para lugar nenhum.'],
  app: {
    heading: 'Veja seu ritmo real em cada viagem',
    body: 'O Traceata, nosso app para iPhone, grava suas caminhadas, pedaladas e remadas com velocidade, distância e tempo, e as guarda no seu celular com suas fotos. Sem conta.',
  },
  kicker: 'Conversor de ritmo grátis',
  heading: 'Converta ritmo em km/h, mph e min/km.',
  dek: 'Digite um ritmo em min/km ou min/mi para vê-lo em km/h, mph e nós, ou vá de km/h para min/km. Depois calcule seu tempo, distância ou ritmo.',
  toolLabel: 'Conversor de ritmo e velocidade',
  howToHeading: 'Como ritmo e velocidade se relacionam',
  tables: {
    pace: {
      heading: 'Ritmo em km/h e mph',
      caption: 'De 3:00 a 12:00 por quilômetro, de 30 em 30 segundos',
    },
    kmh: {
      heading: 'km/h em min/km',
      caption: 'De 8 a 21 km/h, com o ritmo por quilômetro e por milha',
    },
    mph: {
      heading: 'mph em min/km e min/mi',
      caption: 'De 3 a 13 mph, com o ritmo por quilômetro e por milha',
      note: '1 milha = 1,609 km, 1 nó = 1,852 km/h.',
    },
  },
  tool: {
    noScript:
      'O conversor precisa de JavaScript. As tabelas abaixo convertem ritmos comuns entre min/km, min/mi, km/h e mph.',
    convertLabel: 'Converter ritmo e velocidade',
    pace: 'Ritmo',
    speed: 'Velocidade',
    placeholders: {
      paceKm: 'ex.: 5:30',
      paceMi: 'ex.: 8:50',
      pace500m: 'ex.: 2:45',
      kmh: 'ex.: 11',
      mph: 'ex.: 6,8',
      knots: 'ex.: 5,9',
      mps: 'ex.: 3,03',
      time: 'ex.: 1:45:00',
    },
    knots: 'nós',
    moreUnits: 'Mais unidades',
    picksLabel: 'Velocidades comuns',
    solveHeading: 'Tempo, distância, ritmo',
    workOut: 'Calcular',
    time: 'Tempo',
    distance: 'Distância',
    presetLabel: 'Distância predefinida',
    showSplits: 'Mostrar parciais',
    splitsLimit: 'Os parciais aparecem para distâncias de até 200.',
    splitsLabel: 'Parciais em ritmo constante',
  },
};

export default copy;
