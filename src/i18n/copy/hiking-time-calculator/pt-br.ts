// The hiking time calculator page (src/pages/[...lang]/hiking-time-calculator.astro) and its tool's markup
// (src/components/tools/HikingTime.astro). Words the script shows are in src/i18n/ui/hiking.
import type { HikingTimeCalculatorCopy } from './en';

const copy: HikingTimeCalculatorCopy = {
  title: 'Calculadora de tempo de trilha em km ou milhas | Traceata',
  description:
    'Quanto tempo leva para caminhar 5 milhas? Cerca de 1 h 37 min no plano, 2 h 7 min com 1.000 ft de subida. Calcule por distância, subida e ritmo.',
  faqs: [
    {
      q: 'Quanto tempo leva para caminhar 5 milhas?',
      a: 'Cerca de 1 h 37 min em terreno plano num ritmo médio, e cerca de 2 h 7 min com 1.000 ft de subida, pela regra de Naismith e sem pausas. Terreno irregular, uma mochila pesada ou um grupo levam mais tempo.',
    },
    {
      q: 'Qual é o ritmo médio de caminhada numa trilha?',
      a: 'A regra de Naismith usa 5 km/h, ou 3,1 mph, no plano. Isso dá 12:00 por quilômetro ou 19:19 por milha, antes de somar o tempo da subida e das pausas.',
      link: { href: '/pace-speed-converter/', label: 'Converta seu ritmo de caminhada em km/h ou mph' },
    },
    {
      q: 'O que é a regra de Naismith?',
      a: 'Uma regra prática de 1892: conte uma hora para cada 5 km no plano e some uma hora para cada 600 m de subida. Depois, Langmuir acrescentou correções para a descida: uma descida suave economiza um pouco de tempo e uma íngreme custa um pouco mais.',
    },
    {
      q: 'Qual é mais precisa, Naismith ou Tobler?',
      a: 'Elas calculam de jeitos diferentes, então os dois tempos são diferentes. Naismith precisa só da distância e da subida total. Tobler calcula uma velocidade para cada inclinação, então com um GPX segue as subidas e descidas reais da rota e costuma ser a mais próxima das duas numa trilha longa e variada. Trate as duas como estimativas.',
    },
    {
      q: 'Como conto a subida num mapa?',
      a: 'Some cada trecho de subida ao longo da rota, não só a diferença entre o início e o ponto mais alto. Num mapa, conte cada curva de nível que você cruza subindo. Uma rota que sobe e desce o dia todo tem muito mais subida do que o ponto mais alto e o mais baixo sugerem.',
    },
    {
      q: 'Por que um GPX dá uma subida diferente do meu mapa?',
      a: 'A elevação do GPS tem ruído, e uma gravação soma cada pequena oscilação como subida. Como o visualizador GPX, a calculadora ignora degraus menores que 3 m, mas um arquivo ainda pode dar mais ou menos que um mapa. Compare com o mapa e digite seu próprio número se confiar mais nele.',
    },
    {
      q: 'Funciona para corrida de trilha?',
      a: 'Não. As duas regras são para caminhada. Um corredor percorre o mesmo terreno bem mais rápido, e a subida atrasa um corredor de outro jeito, então esses tempos seriam longos demais.',
    },
    {
      q: 'Meu GPX é enviado?',
      a: 'Não. O arquivo é lido no seu navegador, no seu próprio aparelho. Ele nunca é enviado, armazenado ou mandado para lugar nenhum, e fechar a página o apaga.',
    },
  ],
  og: {
    title: 'Quanto tempo vai levar esta trilha?',
    description:
      'Digite a distância e a subida, ou solte um GPX da rota, e veja seu tempo de caminhada, com pausas, e a que horas você volta.',
  },
  toolName: 'Calculadora de tempo de trilha do Traceata',
  steps: [
    {
      title: 'Regra de Naismith.',
      body: '5 km por hora no plano, mais uma hora para cada 600 m de subida.',
    },
    {
      title: 'Correções de Langmuir.',
      body: 'Descidas suaves são um pouco mais rápidas, as íngremes são mais lentas.',
    },
    {
      title: 'Função de Tobler.',
      body: 'Uma velocidade de caminhada para cada inclinação, mais rápida numa leve descida.',
    },
    { title: 'Seu ritmo e suas pausas.', body: 'Ajuste para o seu jeito de caminhar e a frequência das paradas.' },
  ],
  privacy: [
    'A calculadora roda no seu navegador. Um arquivo GPX que você solta é lido no seu aparelho e nunca é enviado.',
  ],
  app: {
    heading: 'Guarde a trilha, não só o plano',
    body: 'O Traceata, nosso app para iPhone, grava sua trilha no celular com distância, tempo e subida, e coloca suas fotos na rota. Sem conta.',
  },
  kicker: 'Calculadora de tempo de trilha grátis',
  heading: 'Calculadora de tempo de trilha: quanto tempo vai levar?',
  dek: 'Digite a distância em quilômetros ou milhas e a subida, ou solte um GPX da rota, e veja seu tempo de caminhada, com pausas, e a que horas você volta.',
  toolLabel: 'Calculadora de tempo de trilha',
  howToHeading: 'Como o tempo de caminhada é calculado',
  tables: {
    miles: {
      heading: 'Quanto tempo leva para caminhar de 2 a 12 milhas?',
      caption: 'Tempo de caminhada de Naismith em milhas e pés, ritmo médio, sem pausas',
      climb: '{n} ft de subida',
    },
    km: {
      heading: 'Tempos de Naismith em quilômetros',
      caption: 'Tempo de caminhada de Naismith, ritmo médio, sem pausas',
      climb: '{n} m de subida',
      note: '1 km = 0,62 mi, 100 m = 328 ft.',
    },
    distance: 'Distância',
  },
  tool: {
    noScript:
      'A calculadora precisa de JavaScript. As tabelas abaixo mostram os tempos de Naismith para trilhas comuns.',
    formLabel: 'Sua trilha',
    hikeHeading: 'Sua trilha',
    distance: 'Distância',
    climb: 'Subida total',
    descent: 'Descida total',
    descentHint: 'Igual à subida, a menos que você mude (a maioria das trilhas termina onde começa).',
    steepness: {
      label: 'Inclinação da descida',
      gentle: 'Suave (5–12°)',
      steep: 'Íngreme (acima de 12°)',
      mixed: 'Variada',
    },
    gpxHeading: 'Ou use um arquivo GPX',
    dropTitle: 'Solte um GPX da rota',
    paceHeading: 'Ritmo e descansos',
    pace: {
      label: 'Ritmo',
      relaxed: 'Tranquilo',
      average: 'Médio',
      fit: 'Em forma',
      hint: 'Médio é o ritmo de Naismith de 5 km/h no plano.',
    },
    breaks: {
      label: 'Pausas',
      none: 'Nenhuma',
      every: '{n} min a cada hora',
    },
    lunch: {
      label: 'Pausa para almoço',
      none: 'Nenhuma',
      minutes: '{n} min',
    },
    start: 'Horário de saída',
    resultsHeading: 'Seu tempo',
    methods: {
      naismith: { name: 'Regra de Naismith', note: 'com as correções de Langmuir' },
      tobler: { name: 'Função de Tobler', note: 'inclinação por inclinação' },
    },
    rows: { moving: 'Tempo em movimento', total: 'Com pausas', back: 'De volta às' },
    caveat:
      'Estimativas para um adulto em boa forma num bom caminho. Terreno irregular, neve, calor, mochilas pesadas e grupos levam mais tempo. Confira o tempo e a luz do dia antes de sair.',
    daylight: 'Confira a luz do dia',
  },
};

export default copy;
