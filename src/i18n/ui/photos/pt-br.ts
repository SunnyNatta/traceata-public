// The photo tools' words, in Brazilian Portuguese. `{n}`, `{done}`, `{total}` are numbers; `{name}` is a photo's
// file name.
import type { PluralForms } from '../../../lib/calc/words';
import type { PhotosUi } from './en';

/** Widens a plural set to every form a language may need. */
const forms = (set: PluralForms): PluralForms => set;

const ui: PhotosUi = {
  messages: {
    unsupported: {
      heic: 'Ainda não é possível ler fotos HEIC. Compartilhe ou exporte como JPEG (no iPhone: Ajustes › Câmera › Formatos › Mais Compatível, ou compartilhe pelo app Fotos).',
      unsupported: 'Por enquanto, só fotos JPEG são aceitas.',
      damaged: 'Não foi possível ler esta foto. Ela pode estar danificada.',
    },
    tooBig: '{name} tem mais de 50 MB e não foi adicionada.',
    tooMany: forms({
      one: 'Só é possível verificar 500 fotos de uma vez. {n} foto não foi adicionada.',
      many: 'Só é possível verificar 500 fotos de uma vez. {n} de fotos não foram adicionadas.',
      other: 'Só é possível verificar 500 fotos de uma vez. {n} fotos não foram adicionadas.',
    }),
    summary: {
      noneOne: 'Esta foto não mostra onde foi tirada.',
      noneMany: forms({
        one: 'Nenhuma destas {n} fotos mostra onde foi tirada.',
        many: 'Nenhuma destas {n} de fotos mostra onde foi tirada.',
        other: 'Nenhuma destas {n} fotos mostra onde foi tirada.',
      }),
      lead: forms({
        one: '{located} de {total} foto',
        many: '{located} de {total} de fotos',
        other: '{located} de {total} fotos',
      }),
      rest: forms({
        one: ' mostra onde foi tirada.',
        many: ' mostram onde foram tiradas.',
        other: ' mostram onde foram tiradas.',
      }),
    },
    cleaned: forms({
      one: '{n} cópia limpa criada. Suas fotos originais não são alteradas.',
      many: '{n} de cópias limpas criadas. Suas fotos originais não são alteradas.',
      other: '{n} cópias limpas criadas. Suas fotos originais não são alteradas.',
    }),
    download: {
      empty: 'Baixar fotos limpas',
      count: forms({
        one: 'Baixar {n} foto limpa',
        many: 'Baixar {n} de fotos limpas',
        other: 'Baixar {n} fotos limpas',
      }),
    },
    tooBigBatch: 'Estas fotos somam mais de 1 GB. Desmarque algumas para baixar em lotes menores.',
    shareLimit: 'Compartilhe até 50 fotos de uma vez.',
    shareFailed: 'A folha de compartilhamento não abriu. Pressione Salvar ou compartilhar de novo, ou use Baixar.',
    cleanFailed: 'Não foi possível limpar algumas fotos. Elas estão marcadas na lista.',
    cleaning: forms({
      one: 'Limpando {done} de {total} foto…',
      many: 'Limpando {done} de {total} de fotos…',
      other: 'Limpando {done} de {total} fotos…',
    }),
    reading: forms({
      one: 'Lendo {done} de {total} foto…',
      many: 'Lendo {done} de {total} de fotos…',
      other: 'Lendo {done} de {total} fotos…',
    }),
    coordinate: '{lat}° {ns}, {lon}° {ew}',
    hemisphere: { north: 'N', south: 'S', east: 'L', west: 'O' },
    archive: { location: 'fotos-sem-localizacao.zip', all: 'fotos-sem-metadados.zip' },
  },

  place: {
    before: 'Tirada {duration} antes do início da trilha',
    after: 'Tirada {duration} depois do fim da trilha',
    gap: 'Tirada durante uma lacuna de {duration} na trilha',
    gapUnknown: 'Tirada durante uma lacuna na trilha',
    summary: {
      onTrack: forms({
        one: '{n} foto na trilha',
        many: '{n} de fotos na trilha',
        other: '{n} fotos na trilha',
      }),
      own: forms({
        one: '{n} com localização própria',
        many: '{n} com localização própria',
        other: '{n} com localização própria',
      }),
      withoutTime: forms({
        one: '{n} sem horário',
        many: '{n} sem horário',
        other: '{n} sem horário',
      }),
      separator: ' · ',
    },
    waypoints: forms({
      one: '{n} ponto de passagem de foto adicionado',
      many: '{n} de pontos de passagem de fotos adicionados',
      other: '{n} pontos de passagem de fotos adicionados',
    }),
  },

  geotag: {
    archiveSuffix: 'fotos-georreferenciadas',
    failed: 'Não foi possível gravar algumas fotos. Elas estão marcadas na lista.',
    download: {
      empty: 'Baixar fotos georreferenciadas',
      count: forms({
        one: 'Baixar {n} foto georreferenciada',
        many: 'Baixar {n} de fotos georreferenciadas',
        other: 'Baixar {n} fotos georreferenciadas',
      }),
    },
    tooMuchData: '{name} tem dados demais para receber uma localização.',
    done: forms({
      one: '{n} cópia georreferenciada criada. Suas fotos originais não são alteradas.',
      many: '{n} de cópias georreferenciadas criadas. Suas fotos originais não são alteradas.',
      other: '{n} cópias georreferenciadas criadas. Suas fotos originais não são alteradas.',
    }),
    progress: forms({
      one: 'Adicionando localização a {done} de {total} foto…',
      many: 'Adicionando localização a {done} de {total} de fotos…',
      other: 'Adicionando localização a {done} de {total} fotos…',
    }),
    failedNote: 'Não foi possível ler {name} para adicionar uma localização. Ela pode estar danificada.',
  },

  remover: {
    dropTitle: 'Solte as fotos aqui',
    dropButton: 'Escolher fotos',
    dropFine: 'Suas fotos são lidas neste navegador. Elas nunca são enviadas, e as imagens em si nunca são alteradas.',
    addMore: 'Adicionar mais fotos',
    clear: 'Limpar lista',
    unitsLegend: 'Unidades de altitude',
    metres: 'Metros',
    feet: 'Pés',
    showMap: 'Mostrar fotos num mapa',
    hideMap: 'Ocultar mapa',
    mapHint: 'Carrega blocos de mapa do OpenFreeMap para os lugares onde suas fotos foram tiradas.',
    mapLabel: 'Mapa de onde as fotos foram tiradas',
    mapUnavailable: 'Este navegador não consegue desenhar o mapa. A lista mostra todos os lugares.',
    cleanTitle: 'Criar cópias sem ela',
    removeLegend: 'O que remover',
    locationOnly: 'Só a localização',
    allData: 'Todos os dados ocultos',
    hintLocation: 'A opção mais segura para compartilhar, mantendo os detalhes das suas fotos.',
    hintAll: 'Também remove a data, a câmera e todo o resto.',
    share: 'Salvar ou compartilhar…',
    include: 'Incluir {name}',
    badge: 'Localização',
    noLocation: 'Sem localização',
    cleanedRow: 'Limpa',
    showOnMap: 'Mostrar no mapa',
    showOnMapLabel: 'Mostrar no mapa: {name}',
    pinLabel: '{name}, tirada em {taken}',
  },

  mode: {
    heading: 'Fotos',
    add: 'Adicionar fotos',
    hint: 'Fotos JPEG, até 500. Cada uma é colocada onde você estava quando a tirou, pelo horário.',
    clockLegend: 'O relógio da câmera',
    zoneLabel: 'O relógio da câmera estava em',
    correctionTitle: 'O relógio da câmera estava',
    minutes: 'minutos',
    seconds: 'segundos',
    directionLabel: 'Adiantado ou atrasado',
    ahead: 'adiantado',
    behind: 'atrasado',
    correctionHint: 'Se o relógio da câmera estava 2 minutos adiantado, escolha 2 minutos adiantado.',
    pickTitle: 'Onde esta foto foi tirada?',
    placeLabel: 'Lugar na trilha',
    set: 'Definir',
    cancel: 'Cancelar',
    listLabel: 'Fotos',
    geotagHeading: 'Cópias georreferenciadas',
    geotagHint:
      'Baixe cópias das suas fotos com o lugar gravado nelas, para que outros apps possam mostrá-las num mapa. Só entram as fotos que não têm localização própria.',
    replace: 'Substituir localizações existentes',
    share: 'Salvar ou compartilhar…',
    copiesNote: 'Seus arquivos de foto não são alterados; um download é sempre uma cópia.',
    appLine:
      'O Traceata, nosso app para iPhone, faz isso em todas as viagens, automaticamente. <a href="{href}">Baixe na App Store</a>.',
    unsorted: 'Os horários da trilha não estão em ordem; as fotos foram colocadas pelos horários ordenados.',
    noTime: 'Esta foto não tem horário',
    ownLocation: 'Tem localização própria',
    fromPhoto: '{taken} (da foto)',
    tooFar: 'Isso fica a mais de uma semana da trilha. Confira primeiro o fuso horário da câmera.',
    nothingToAdd: 'Adicione fotos que tenham horário para incluí-las como pontos de passagem.',
    showOnMap: 'Mostrar no mapa',
    showOnMapLabel: 'Mostrar no mapa: {name}',
    takenHere: 'Esta foto foi tirada aqui',
    takenHereLabel: 'Esta foto foi tirada aqui: {name}',
    include: 'Incluir',
    includeLabel: 'Incluir {name} nas cópias georreferenciadas',
    placedAt: 'Colocada em {place}',
    pinLabel: '{name}, tirada em {taken}',
    noPhotos: 'Nenhuma foto adicionada ainda.',
    addAsWaypoints: 'Adicionar como pontos de passagem',
    pickTitleNamed: 'Onde {name} foi tirada?',
    pickGuide: 'Escolha o lugar da trilha onde {name} foi tirada.',
    clockSet: {
      ahead: 'Relógio da câmera definido como {minutes} minutos e {seconds} segundos adiantado.',
      behind: 'Relógio da câmera definido como {minutes} minutos e {seconds} segundos atrasado.',
    },
    photoAlt: 'Foto {name}',
  },
};

export default ui;
