// The fuel range calculator page (src/pages/[...lang]/motorcycle-fuel-range-calculator.astro) and its tool's markup
// (src/components/tools/FuelRange.astro). Words the script also shows are in src/i18n/ui/fuel.
import type { MotorcycleFuelRangeCalculatorCopy } from './en';

const copy: MotorcycleFuelRangeCalculatorCopy = {
  title: 'Calculadora de autonomia de combustível para moto | Traceata',
  description:
    'Até onde seu tanque leva você? Calcule a autonomia da sua moto e onde abastecer numa rota GPX. Litros, galões, mpg e L/100 km.',
  faqs: [
    {
      q: 'Quanto de reserva devo manter?',
      a: 'Depende da região por onde você roda. Numa região movimentada, uma reserva pequena basta, porque sempre há um posto por perto. Em regiões vazias, nos passos altos dos Alpes ou num longo litoral sem balsas, guarde mais: 15 % é o ponto de partida aqui, e muitos motociclistas guardam a reserva para emergências e planejam abastecer antes de tocar nela.',
    },
    {
      q: 'Como descubro meu consumo real?',
      a: 'Encha o tanque, rode e encha de novo. Divida os litros que você colocou pela distância que rodou e multiplique por 100 para ter L/100 km. Faça isso ao longo de alguns tanques e no tipo de estrada que você pretende pegar, porque cidade, rodovia e serra são diferentes.',
    },
    {
      q: 'Por que minha autonomia é menor que a do manual?',
      a: 'Os fabricantes medem o consumo em velocidades constantes e moderadas, com um piloto leve e sem bagagem. Velocidade, vento contra, garupa, bagagem, frio e subidas aumentam o consumo. Adicione uma margem para pilotagem forte na calculadora para ver o efeito.',
    },
    {
      q: 'Ela sabe onde ficam os postos de combustível?',
      a: 'Não. Ela calcula o ponto da sua rota em que o tanque chega à reserva e diz para abastecer no último posto antes dele. Procure os postos no seu mapa e planeje uma parada antes onde o próximo estiver longe.',
    },
    {
      q: 'Meu GPX é enviado?',
      a: 'Não. O arquivo é lido no seu navegador, no seu próprio aparelho. Ele nunca é enviado, armazenado ou mandado para lugar nenhum, e fechar a página o apaga.',
    },
    {
      q: 'Funciona para carros e vans?',
      a: 'Sim. A conta é a mesma: combustível utilizável dividido pelo consumo. A página foi escrita para motociclistas, mas os números valem para qualquer veículo com tanque entre 1 e 60 litros.',
    },
  ],
  og: {
    title: 'Até onde este tanque leva você?',
    description:
      'Digite o tanque, o consumo e a reserva para ver sua autonomia, e solte um GPX da sua rota para ver onde você precisa abastecer.',
  },
  toolName: 'Calculadora de autonomia de combustível do Traceata',
  steps: [
    { title: 'Combustível utilizável.', body: 'O tanque menos a reserva que você mantém.' },
    { title: 'Consumo real.', body: 'Sua média, mais uma margem para pilotagem forte.' },
    { title: 'Autonomia.', body: 'Combustível utilizável dividido pelo consumo.' },
    { title: 'Paradas para abastecer.', body: 'Onde o tanque chega à reserva ao longo da sua rota.' },
  ],
  privacy: [
    'A calculadora roda no seu navegador. Um GPX que você solta é lido no seu aparelho e nunca é enviado. O mapa carrega blocos do OpenFreeMap; o servidor de mapas vê a área, nunca o arquivo da sua rota.',
  ],
  app: {
    heading: 'Rode e depois guarde',
    body: 'O Traceata, nosso app para iPhone, grava seus passeios no celular com velocidade, distância e suas fotos na rota, e os transforma em vídeos curtos. Sem conta.',
  },
  kicker: 'Calculadora de autonomia grátis',
  heading: 'Até onde este tanque leva você?',
  dek: 'Digite o tanque, o consumo e a reserva para ver sua autonomia, e solte um GPX da sua rota para ver onde você precisa abastecer.',
  toolLabel: 'Calculadora de autonomia de combustível',
  howToHeading: 'Como a autonomia é calculada',
  table: {
    heading: 'Autonomia de tanques comuns',
    caption: 'Autonomia com o tanque cheio, {pct} % de reserva mantida, arredondada a 5 km',
    tank: 'Tanque',
    note: '1 gal americano = 3,79 L, 1 gal imperial = 4,55 L, 100 km = 62 mi.',
  },
  tool: {
    noScript: 'A calculadora precisa de JavaScript. A tabela abaixo mostra a autonomia de tanques e consumos comuns.',
    formLabel: 'Sua moto e sua rota',
    bikeHeading: 'Sua moto',
    tank: 'Tamanho do tanque',
    consumption: 'Consumo',
    reserveMode: { legend: 'Reserva', percent: 'Porcentagem', amount: 'Quantidade' },
    reserve: 'Reserva a manter',
    reserveHint:
      'O que você mantém no tanque como margem de segurança. Muitos motociclistas guardam a reserva para emergências.',
    margin: {
      label: 'Margem extra para pilotagem forte',
      none: 'Nenhuma',
      more: '+{n} % de consumo',
      hint: 'Pilotagem rápida, vento contra, garupa, bagagem ou serra gastam mais combustível.',
    },
    distanceUnit: { label: 'Distâncias em', km: 'Quilômetros', mi: 'Milhas' },
    routeHeading: 'Sua rota (opcional)',
    route: 'Distância da rota',
    routeHint: 'Deixe em branco para ver só a sua autonomia.',
    dropTitle: 'Solte um GPX da sua rota',
    start: {
      label: 'Saindo com',
      full: 'Tanque cheio',
      threeQuarters: '3/4 do tanque',
      half: '1/2 tanque',
      quarter: '1/4 do tanque',
    },
    resultsHeading: 'Sua autonomia',
    rows: { full: 'Autonomia com tanque cheio', usable: 'Autonomia antes da reserva' },
    noRoute: 'Adicione a distância de uma rota ou um GPX para planejar suas paradas para abastecer.',
    routeResultsHeading: 'Sua rota',
    stops: 'Paradas para abastecer',
    tripFuel: 'Combustível para a viagem',
    fillHeading: 'Abasteça até',
    fillNote: 'Abasteça no último posto antes de cada ponto. Esta calculadora não sabe onde ficam os postos.',
    caveat:
      'Estimativas a partir dos números que você digita. O consumo real muda com a velocidade, o vento, a carga e a estrada, então mantenha uma margem e confira onde fica o próximo posto.',
    map: {
      label: 'Sua rota com os pontos até onde abastecer',
      unavailable: 'O mapa não pode ser mostrado neste navegador. A lista acima tem todos os pontos.',
    },
  },
};

export default copy;
