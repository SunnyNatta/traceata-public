import type { PhotoLocationRemoverCopy } from './en';

const copy: PhotoLocationRemoverCopy = {
  title: 'Remover a localização das fotos, grátis e privado | Traceata',
  description:
    'Veja quais fotos mostram onde foram tiradas e remova a localização GPS antes de compartilhar. No seu navegador: as fotos nunca são enviadas.',
  faqs: [
    {
      q: 'Minhas fotos são enviadas?',
      a: 'Não. A ferramenta lê suas fotos no seu navegador, no seu próprio aparelho. Elas nunca são enviadas, armazenadas ou mandadas para lugar nenhum, e nada fica guardado depois que você fecha a página. A única coisa que a página pode baixar é o fundo do mapa, e só se você abrir o mapa.',
    },
    {
      q: 'Remover a localização diminui a qualidade?',
      a: 'Não. A imagem é copiada exatamente como está, byte por byte. Nada é decodificado ou compactado de novo, então a cópia limpa fica igual à original. Só os dados ocultos em volta da imagem são removidos.',
    },
    {
      q: 'O Instagram, o WhatsApp e outros já não removem a localização?',
      a: 'Alguns removem e outros não, e isso pode mudar. Fotos enviadas como arquivo ou documento, por e-mail ou como link para uma pasta na nuvem costumam manter a localização. Se não tiver certeza, faça uma cópia aqui antes.',
    },
    {
      q: 'As fotos que escolho no iPhone ainda têm a localização?',
      a: 'Depende do seu iPhone e da versão do iOS, e de você escolher pela fototeca do app Fotos ou pelo app Arquivos. Adicione uma foto e olhe a lista: se ela mostrar o selo Localização, a foto ainda carrega o lugar. Se a ferramenta disser que fotos HEIC não podem ser lidas, exporte a foto como JPEG antes (Ajustes › Câmera › Formatos › Mais Compatível).',
    },
    {
      q: 'Ela lê fotos HEIC?',
      a: 'Ainda não. Por enquanto, só fotos JPEG são compatíveis. No iPhone, Ajustes › Câmera › Formatos › Mais Compatível faz as novas fotos saírem em JPEG, e compartilhar pelo app Fotos pode exportar um JPEG.',
    },
    {
      q: 'O que mais existe nos dados ocultos de uma foto?',
      a: 'A data e a hora, a câmera e a lente, as configurações de exposição e muitas vezes uma pequena miniatura. Alguns apps adicionam uma descrição, o nome de uma cidade ou de um lugar e uma nota sobre o software. Escolha Todos os dados ocultos para remover tudo isso; a imagem, o perfil de cor e a orientação são mantidos.',
    },
  ],
  og: {
    title: 'Veja onde suas fotos foram tiradas e remova essa informação',
    description:
      'Verifique se suas fotos têm uma localização oculta e faça cópias sem ela. Tudo acontece no seu navegador: as fotos nunca saem do seu aparelho.',
  },
  tool: {
    name: 'Removedor de localização de fotos do Traceata',
  },
  steps: [
    { title: 'Adicione as fotos.', body: 'Solte fotos JPEG acima ou escolha-as.' },
    {
      title: 'Veja quais entregam onde você esteve.',
      body: 'As fotos com localização aparecem primeiro na lista. Abra o mapa para ver os lugares.',
    },
    {
      title: 'Escolha o que remover.',
      body: 'Só a localização mantém a data e a câmera; Todos os dados ocultos remove tudo.',
    },
    {
      title: 'Baixe as cópias.',
      body: 'Seus originais não são alterados. No iPhone, Salvar ou compartilhar coloca as cópias de volta no app Fotos.',
    },
  ],
  privacy: [
    'Suas fotos são lidas no seu navegador. Elas nunca são enviadas, armazenadas ou mandadas para lugar nenhum.',
    'As imagens são copiadas exatamente: nada é compactado de novo, então não há perda de qualidade.',
    'O mapa fica desligado até você abri-lo. Quando você abre, seu navegador carrega blocos de mapa do <a href="https://openfreemap.org/">OpenFreeMap</a> para os lugares onde suas fotos foram tiradas. O servidor de mapas vê essas áreas, nunca as suas fotos.',
  ],
  app: {
    heading: 'Fotos na rota, mantidas privadas',
    body: 'O Traceata, nosso app para iPhone, coloca as fotos que você tirou na rota de cada viagem e as guarda no seu celular. Nada é enviado, e você decide o que compartilhar.',
  },
  kicker: 'Removedor de localização de fotos grátis',
  heading: 'Veja onde uma foto foi tirada e remova essa informação.',
  dek: 'Os celulares gravam o lugar em cada foto. Confira suas fotos antes de postar ou enviar e faça cópias sem a localização. Suas fotos são lidas aqui, no seu navegador, e nunca saem do seu aparelho.',
  toolLabel: 'Removedor de localização de fotos',
  howToHeading: 'Como remover a localização das fotos',
  reference:
    'Quer adicionar uma localização? <a href="/geotag-photos/">Geolocalize fotos a partir de uma trilha GPX</a>.',
};

export default copy;
