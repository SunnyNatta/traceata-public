import type { SiteCopy } from './en';

const copy: SiteCopy = {
  pages: {
    about: { nav: 'Sobre', footer: 'Sobre', menu: 'Sobre o Traceata' },
    privacy: { nav: 'Privacidade', footer: 'Política de Privacidade', menu: 'Política de privacidade' },
    blog: { nav: 'Blog', footer: 'Blog', menu: 'Blog: viagens, tutoriais e novidades' },
    'trip-video': { nav: 'Vídeo da viagem', footer: 'Vídeo da viagem', menu: 'Vídeos da viagem com suas fotos' },
    'private-trip-journal': {
      nav: 'Diário privado',
      footer: 'Diário de viagem privado',
      menu: 'Um diário de viagem privado',
    },
    tools: { nav: 'Ferramentas grátis', footer: 'Ferramentas grátis', menu: 'Todas as ferramentas grátis' },
    'gpx-viewer': { nav: 'Visualizador GPX', footer: 'Visualizador GPX', menu: 'Visualizador e editor de GPX' },
    'gpx-trimmer': { nav: 'Cortar GPX', footer: 'Cortar GPX' },
    'merge-gpx-files': { nav: 'Juntar GPX', footer: 'Juntar GPX' },
    'split-gpx-file': { nav: 'Dividir GPX', footer: 'Dividir GPX' },
    'gpx-cleaner': { nav: 'Limpar GPX', footer: 'Limpar GPX' },
    'gpx-converter': { nav: 'Conversor GPX', footer: 'Conversor GPX' },
    'photo-location-remover': {
      nav: 'Local das fotos',
      footer: 'Local das fotos',
      menu: 'Remover a localização das fotos',
    },
    'geotag-photos': { nav: 'Geomarcar fotos', footer: 'Geomarcar fotos' },
    'gpx-to-video': { nav: 'GPX para vídeo', footer: 'GPX para vídeo' },
    'travel-year-poster': { nav: 'Pôster de viagens', footer: 'Pôster de viagens', menu: 'Seu ano em um pôster' },
    'location-history-viewer': {
      nav: 'Histórico de localização',
      footer: 'Histórico de localização',
      menu: 'Visualizador do histórico de localização',
    },
    'hiking-time-calculator': { nav: 'Tempo de caminhada', footer: 'Tempo de caminhada' },
    'motorcycle-fuel-range-calculator': { nav: 'Autonomia', footer: 'Autonomia' },
    'pace-speed-converter': { nav: 'Conversor de ritmo', footer: 'Conversor de ritmo' },
    'daylight-calculator': { nav: 'Luz do dia', footer: 'Luz do dia' },
    'rever-alternative': { nav: 'Alternativa ao REVER', footer: 'Alternativa ao REVER', menu: 'Vindo do REVER' },
    'relive-alternative': { nav: 'Alternativa ao Relive', footer: 'Alternativa ao Relive', menu: 'Vindo do Relive' },
    'strava-alternative': { nav: 'Alternativa ao Strava', footer: 'Alternativa ao Strava', menu: 'Vindo do Strava' },
    'scenic-alternative': { nav: 'Alternativa ao Scenic', footer: 'Alternativa ao Scenic', menu: 'Vindo do Scenic' },
    'alltrails-alternative': {
      nav: 'Alternativa ao AllTrails',
      footer: 'Alternativa ao AllTrails',
      menu: 'Vindo do AllTrails',
    },
    'polarsteps-alternative': {
      nav: 'Alternativa ao Polarsteps',
      footer: 'Alternativa ao Polarsteps',
      menu: 'Vindo do Polarsteps',
    },
    'google-maps-timeline-alternative': {
      nav: 'Alternativa ao Timeline',
      footer: 'Alternativa ao Timeline',
      menu: 'Vindo do Google Maps Timeline',
    },
    'motorcycle-ride-tracker': { nav: 'Passeios de moto', footer: 'Passeios de moto', menu: 'Passeios de moto' },
    'hiking-journal': { nav: 'Caminhadas', footer: 'Caminhadas', menu: 'Caminhadas' },
    'road-trip-tracker': { nav: 'Viagens de carro', footer: 'Viagens de carro', menu: 'Viagens de carro' },
    'paddling-boating-tracker': { nav: 'Na água', footer: 'Na água', menu: 'Na água' },
    'flight-passenger-trip-tracker': {
      nav: 'Voos e passageiros',
      footer: 'Voos e passageiros',
      menu: 'Voos e passageiros',
    },
  },
  menuHeadings: ['O que ele faz', 'Ferramentas grátis', 'Para suas viagens', 'Trocar de app', 'Seus dados'],
  toolGroups: {
    gpx: {
      heading: 'Arquivos GPX',
      intro: 'Veja, corte, junte, divida, limpe e converta trilhas GPS.',
    },
    photos: {
      heading: 'Fotos',
      intro: 'Veja onde uma foto foi tirada, esconda o local ou adicione-o a partir da sua trilha.',
    },
    history: {
      heading: 'Seu histórico de viagens',
      intro: 'Transforme anos de trilhas e histórico de localização em mapas e números.',
    },
    plan: {
      heading: 'Planejar uma viagem',
      intro: 'Contas rápidas para quem caminha, quem pilota e quem corre contra o pôr do sol.',
    },
  },
  tools: {
    'gpx-viewer': {
      name: 'Visualizador e editor de GPX',
      summary: 'Veja um arquivo GPX no mapa, corte-o e baixe uma cópia limpa.',
    },
    'gpx-trimmer': {
      name: 'Cortar GPX',
      summary: 'Corte o início e o fim de uma trilha e esconda onde você mora.',
    },
    'merge-gpx-files': {
      name: 'Juntar arquivos GPX',
      summary: 'Junte trilhas diárias ou um passeio gravado em partes em um só GPX.',
    },
    'split-gpx-file': {
      name: 'Dividir um arquivo GPX',
      summary: 'Divida uma trilha longa em dias, etapas ou partes iguais.',
    },
    'gpx-cleaner': {
      name: 'Limpar GPX',
      summary: 'Remova picos de GPS e aglomerados de pontos nas paradas, e reduza os pontos.',
    },
    'gpx-converter': {
      name: 'Conversor de arquivos GPS',
      summary: 'Converta entre GPX, KML, KMZ, GeoJSON, TCX e CSV.',
    },
    'gpx-to-video': {
      name: 'GPX para vídeo',
      summary: 'Transforme uma trilha em vídeo: a rota se desenha sozinha no mapa.',
    },
    'photo-location-remover': {
      name: 'Removedor de localização de fotos',
      summary: 'Veja onde suas fotos foram tiradas e remova a localização.',
    },
    'geotag-photos': {
      name: 'Geomarcar fotos',
      summary: 'Adicione o local às fotos da câmera a partir da sua trilha GPX.',
    },
    'travel-year-poster': {
      name: 'Pôster do ano de viagens',
      summary: 'Todas as rotas do seu ano em um pôster, com seus totais.',
    },
    'location-history-viewer': {
      name: 'Visualizador do histórico de localização',
      summary: 'Abra sua exportação do Google Maps Timeline: viagens, lugares, países.',
    },
    'hiking-time-calculator': {
      name: 'Calculadora de tempo de caminhada',
      summary: 'Quanto tempo leva uma caminhada, pela distância e subida ou por um GPX.',
    },
    'motorcycle-fuel-range-calculator': {
      name: 'Calculadora de autonomia',
      summary: 'A autonomia da sua moto e onde abastecer em uma rota.',
    },
    'pace-speed-converter': {
      name: 'Conversor de ritmo e velocidade',
      summary: 'Converta min/km, min/mi, km/h, mph e nós, e calcule o tempo.',
    },
    'daylight-calculator': {
      name: 'Calculadora de luz do dia',
      summary: 'Nascer do sol, pôr do sol e crepúsculo, e volta antes de escurecer.',
    },
  },
  nav: {
    mainNav: 'Principal',
    getApp: 'Baixar o app',
    menu: 'Menu',
    closeMenu: 'Fechar menu',
    help: 'Ajuda',
    emailSupport: 'Suporte por e-mail',
    downloadCta: 'Baixar na App Store',
    language: 'Idioma',
    changeLanguage: 'Idioma: {language}. Mudar idioma',
  },
  footer: {
    siteNav: 'Site',
    home: 'Início',
    support: 'Suporte',
    tagline: 'Um app para iPhone. Sem conta, sem nuvem.',
  },
};

export default copy;
