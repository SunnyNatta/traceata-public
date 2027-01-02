import type { DaylightUi } from './en';

// The daylight calculator's words, in Brazilian Portuguese. Clock times are placed with {time}, {start}, {end} and the like.
const ui: DaylightUi = {
  none: 'Não acontece neste dia',
  waiting: 'Escolha um lugar para ver os horários de luz do dia.',
  fixFields: 'Corrija os campos destacados para ver os horários de luz do dia.',
  fields: {
    lat: {
      empty: 'Digite uma latitude ou use o mapa.',
      invalid: 'Digite uma latitude de -90 a 90, como 48.8584 ou 48.8584 N.',
    },
    lon: {
      empty: 'Digite uma longitude ou use o mapa.',
      invalid: 'Digite uma longitude de -180 a 180, como 2.2945 ou 2.2945 E.',
    },
    date: { empty: 'Escolha uma data.', invalid: 'Escolha uma data entre 1900 e 2100.' },
  },
  geo: {
    denied: 'O acesso à localização não foi permitido. Digite as coordenadas ou escolha o lugar no mapa.',
    unavailable: 'Não foi possível encontrar sua localização. Digite as coordenadas ou escolha o lugar no mapa.',
  },
  files: {
    'too-big': 'Este arquivo tem mais de 100 MB. Escolha um GPX menor.',
    'not-gpx': 'Este arquivo não parece ser um GPX. Escolha um arquivo .gpx.',
    unreadable: 'Não foi possível ler este arquivo. Tente outro GPX.',
    empty: 'Este GPX não tem nenhum ponto.',
    'no-points': 'Este GPX não tem pontos para começar.',
  },
  zoneHint: 'Este fuso horário parece longe do lugar. É o certo?',
  polar: {
    day: 'O sol não se põe neste dia (sol da meia-noite).',
    night: 'O sol não nasce neste dia (noite polar).',
  },
  times: {
    nextDay: '{time} (dia seguinte)',
    previousDay: '{time} (dia anterior)',
    span: '{start}–{end}',
    twilight: 'Primeira luz {first} · Última luz {last}',
    pair: 'Manhã {morning} · Tarde {evening}',
  },
  back: {
    waiting: 'Digite um horário de saída e quanto tempo você vai ficar fora.',
    badStart: 'Digite um horário de saída, como 08:30.',
    badDuration: 'Digite quanto tempo você vai ficar fora em horas e minutos, como 5:30, até 48 horas.',
    noDark: 'Neste dia não escurece o bastante para haver uma última luz.',
    noLight: 'Não há luz do dia neste dia, então não há última luz.',
    noPlace: 'Escolha um lugar primeiro.',
    atLastLight: 'De volta às {back}, bem na última luz ({last}).',
    before: 'De volta às {back}, {margin} antes da última luz ({last}).',
    after: 'De volta às {back}, {margin} depois da última luz. Saia até {latest} para voltar com luz.',
  },
  year: {
    noSunrise: 'Sem nascer do sol',
    noSunset: 'Sem pôr do sol',
    caption: 'Nascer e pôr do sol e duração do dia nos dias 1 e 15 de cada mês de {year}, no fuso {zone}',
  },
  zones: {
    other: 'Outros',
    device: 'Este aparelho ({zone})',
    file: 'Do arquivo ({offset})',
  },
  live: {
    sunrise: 'Nascer do sol {time}.',
    sunset: 'Pôr do sol {time}.',
    civil: 'Crepúsculo civil {times}.',
  },
  chosenPlace: 'O lugar escolhido',
  fromFile: {
    line: '{from}: {details}.',
    separator: ', ',
    start: 'começa no primeiro ponto',
    date: 'em {date}',
    offset: '{offset} (do arquivo)',
  },
};

export default ui;
