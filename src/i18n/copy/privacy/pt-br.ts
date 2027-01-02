import type { PolicyBlock, PrivacyCopy } from './en';

const blocks: PolicyBlock[] = [
  { kind: 'h2', text: 'Não coletamos nada' },
  {
    kind: 'p',
    html: 'O app Traceata não tem contas, nem servidores, nem análises, nem publicidade. Não recebemos, não armazenamos e não processamos nenhum dos dados do seu app. Não há nada para ser vazado, vendido ou requisitado por ordem judicial. Simplesmente não temos esses dados.',
  },
  { kind: 'h2', text: 'O que fica no seu iPhone' },
  {
    kind: 'p',
    html: 'Suas trilhas gravadas, as notas e os títulos das viagens, os lugares salvos, as viagens importadas do Apple Health e os ajustes do app ficam armazenados só no seu aparelho, no armazenamento privado do app.',
  },
  {
    kind: 'p',
    html: 'O Traceata não copia, não importa e não armazena suas fotos e vídeos. Com a sua permissão, ele usa o framework Photos da Apple para mostrar as fotos e os vídeos feitos no período de uma viagem e para procurar viagens passadas na sua biblioteca. As legendas que você digita no Traceata são gravadas nessas fotos. Elas ficam na sua biblioteca do app Fotos: o Traceata as lê no seu aparelho e nunca as envia. Ele pode baixar um item das suas próprias Fotos do iCloud para mostrá-lo.',
  },
  {
    kind: 'p',
    html: 'Se você faz backup do seu iPhone, no iCloud ou no seu computador, os dados do app entram nesse backup como os de qualquer outro app. Esse backup é seu, criptografado, entre você e a Apple. Nós nunca o vemos.',
  },
  { kind: 'h2', text: 'Localização, movimento e notificações' },
  {
    kind: 'p',
    html: '<b>Localização.</b> O Traceata usa sua localização para gravar suas viagens e mostrar onde você está no mapa. Enquanto uma viagem está sendo gravada, ele continua gravando em segundo plano. Se você definir a Localização como Sempre, a gravação continua de forma mais confiável com o app fechado, e uma Aventura de vários dias precisa disso, porque grava durante dias. Suas viagens ficam armazenadas só no seu iPhone e nunca são enviadas para nós. Alguns recursos enviam localizações à Apple ou ao OpenStreetMap: veja <a href="#what-leaves">O que sai do seu iPhone</a>.',
  },
  {
    kind: 'p',
    html: '<b>Movimento e Preparo Físico.</b> O Traceata usa dados de movimento para perceber quando você está parado, para que uma Aventura de vários dias possa parar de usar a localização e poupar bateria, e lê o barômetro para registrar a altitude. Os dados de movimento ficam no seu iPhone e nunca são enviados a lugar nenhum.',
  },
  {
    kind: 'p',
    html: '<b>Notificações.</b> Os lembretes, como o check-in da noite durante uma Aventura de vários dias, são agendados pelo app no seu iPhone. Não há servidor de notificações push, e nada sobre a sua viagem sai do seu aparelho para enviá-los.',
  },
  { kind: 'h2', text: 'O que sai do seu iPhone', id: 'what-leaves' },
  {
    kind: 'p',
    html: 'O Traceata não tem servidores, então nada disso chega até nós. Essas solicitações vão direto do seu iPhone para o serviço indicado, que também vê seu endereço IP, como qualquer servidor.',
  },
  {
    kind: 'ul',
    items: [
      '<b>Nomes de lugares.</b> Para dar nome às suas viagens e aos lugares delas, inclusive às viagens que você importa de arquivos ou do Apple Health, o Traceata envia uma coordenada à <a href="https://www.apple.com/legal/privacy/">Apple</a>. Isso acontece para os títulos das viagens, a história da viagem e o Diário, os PDFs, as Viagens, os cartões-postais e os planos.',
      '<b>Viagens das suas fotos.</b> A partir da versão 1.5.0, o Traceata pode encontrar viagens passadas a partir de quando e onde suas fotos foram tiradas. A busca acontece no seu iPhone. Para dar nome a uma viagem encontrada e aos lugares dela, ele envia as coordenadas deles à <a href="https://www.apple.com/legal/privacy/">Apple</a>. Suas fotos não são enviadas.',
      '<b>Planejamento, busca e novo cálculo de rota.</b> Montar uma rota envia os pontos dela ao <a href="https://www.apple.com/legal/privacy/">Apple Maps</a>. Procurar um lugar envia as palavras da busca e a área do mapa. Se você sair de uma rota que está seguindo e for criado um novo caminho de volta, sua posição e um ponto da rota também são enviados.',
      '<b>Placas de pare.</b> Quando você segue uma rota de estrada ou de bicicleta, o Traceata pede ao <a href="https://osmfoundation.org/wiki/Privacy_Policy">OpenStreetMap</a>, por meio de overpass-api.de, as placas de pare nos quadrados do mapa (cerca de 2 km) por onde a rota passa. Ele não envia sua posição, sua rota nem suas viagens, mas os quadrados mostram mais ou menos por onde a rota passa. O serviço também vê a versão do app. Os quadrados ficam guardados no seu iPhone por 30 dias. Dados das placas de pare © colaboradores do OpenStreetMap.',
      '<b>Mapas.</b> Mostrar um mapa, ou desenhá-lo em um vídeo, uma imagem ou um PDF, carrega imagens de mapa do <a href="https://www.apple.com/legal/privacy/">Apple Maps</a>, então a Apple vê a área.',
    ],
  },
  { kind: 'h2', text: 'Fotos' },
  {
    kind: 'p',
    html: 'Com a sua permissão, o Traceata lê as fotos da sua Fototeca no seu iPhone: para associá-las ao período de uma viagem e para procurar na fototeca viagens passadas a partir de quando e onde as fotos foram tiradas. Quando você digita uma legenda, o Traceata a grava nessa foto. Para mostrar um item guardado nas Fotos do iCloud, ele pode baixá-lo do seu próprio iCloud. As fotos não são copiadas para o app e nunca são enviadas pelo Traceata.',
  },
  { kind: 'h2', text: 'Apple Health' },
  {
    kind: 'p',
    html: 'Se você escolher importar do Apple Health, o Traceata pede acesso somente leitura aos seus treinos e às rotas GPS deles. Ele lê o tipo, a data, a duração, a distância e a rota de cada treino para que você possa listar seus treinos e salvar como viagens os que têm rota. Treinos sem rota GPS não são salvos. O Traceata nunca grava nada no Apple Health.',
  },
  {
    kind: 'p',
    html: 'Uma viagem salva a partir de um treino fica armazenada só no seu iPhone, como qualquer outra viagem. Seus dados de saúde nunca são enviados para nós, vendidos nem usados para publicidade. Como qualquer viagem, uma viagem salva a partir de um treino pode ter uma coordenada enviada à Apple para receber um nome. O Traceata não tem servidores.',
  },
  {
    kind: 'p',
    html: 'A importação automática é opcional e fica desativada até você ativá-la, um tipo de treino por vez. Os treinos passados só são importados se você escolher isso ao ativar um tipo. Depois de ativada, o iOS pode despertar o Traceata em segundo plano quando um novo treino é registrado, para que o app possa verificá-lo e salvá-lo como viagem. Ele só verifica enquanto a importação automática está ativada e só para os tipos de treino que você selecionou. Desativar um tipo interrompe isso para esse tipo e mantém as viagens que você já tem.',
  },
  {
    kind: 'p',
    html: 'Você pode alterar ou retirar o acesso a qualquer momento no app Saúde (seu perfil e depois Apps) ou nos Ajustes do iOS, em Saúde e depois Acesso a Dados e Dispositivos. Apagar uma viagem no Traceata nunca altera nem apaga nada no Apple Health.',
  },
  { kind: 'h2', text: 'Mapas' },
  {
    kind: 'p',
    html: 'As imagens de mapa são carregadas do Apple Maps e estão sujeitas à <a href="https://www.apple.com/legal/privacy/">Política de Privacidade da Apple</a>. O Traceata não envia suas trilhas gravadas.',
  },
  { kind: 'h2', text: 'Ditado, diagnósticos e compras' },
  {
    kind: 'p',
    html: 'Ditar uma nota usa o reconhecimento de fala no seu iPhone. Um arquivo de diagnóstico, sem localizações nem conteúdo de viagens, só sai do seu iPhone se você o enviar. As compras são processadas pela Apple; não recebemos nenhum dado de pagamento.',
  },
  { kind: 'h2', text: 'Compartilhamento' },
  {
    kind: 'p',
    html: 'As exportações e a planilha de compartilhamento do iOS só acontecem quando você toca nelas. Depois que você compartilha algo, essa cópia fica sujeita às regras do lugar para onde você a enviou.',
  },
  { kind: 'h2', text: 'Este site' },
  {
    kind: 'p',
    html: 'Este site (não o app) usa o Cloudflare Web Analytics para contar visitas de forma agregada: quais páginas são vistas, o site de origem e o país, o navegador e o tipo de aparelho. Essa ferramenta não usa cookies, não armazena nada no seu aparelho e não rastreia visitantes individuais nem segue você entre sites. O app Traceata não contém nenhum tipo de análise.',
  },
  {
    kind: 'p',
    html: 'Se você escolher um idioma neste site, salvamos essa escolha no armazenamento local do seu navegador, para que as páginas abram nesse idioma da próxima vez. Ela fica no seu aparelho e nunca é enviada para nós. Você pode removê-la limpando os dados deste site no navegador.',
  },
  {
    kind: 'p',
    html: 'Os links deste site para a App Store dizem em que tipo de página estão, como uma ferramenta ou o blog, ou, nas páginas traduzidas, o idioma da página. Eles não dizem nada sobre você. A Apple nos mostra só totais: quantos downloads começaram em cada tipo de página ou idioma.',
  },
  {
    kind: 'p',
    html: 'As <a href="/tools/">ferramentas grátis</a> deste site leem seus arquivos no seu navegador. Os arquivos nunca são enviados, armazenados ou mandados para nós nem para ninguém, e nada fica guardado depois que você fecha a página. Para desenhar um mapa, seu navegador carrega blocos de mapa do OpenFreeMap, que é entregue pela Cloudflare. Essas solicitações mostram seu endereço IP e a área do mapa que você está vendo, mas não os seus arquivos. A ferramenta de localização de fotos só carrega blocos de mapa quando você abre o mapa dela. A ferramenta de GPX para vídeo desenha o mapa no vídeo a partir dos mesmos blocos; o vídeo é feito no seu aparelho e nunca é enviado. O pôster de viagens desenha o próprio mapa a partir de fronteiras incluídas na página, então não carrega blocos de mapa. O visualizador do histórico de localização descobre onde você mora no seu aparelho para encontrar viagens; ele nunca mostra esse local nem o coloca em arquivos. O mapa dele só carrega blocos quando você toca em Mostrar no mapa. A calculadora de luz do dia pode usar a localização do seu aparelho se você pedir; a localização fica no seu aparelho. O mapa dela só carrega blocos quando você toca em Escolher no mapa.',
    id: 'map-tiles',
  },
  { kind: 'h2', text: 'Crianças' },
  {
    kind: 'p',
    html: 'O app Traceata não coleta intencionalmente dados de ninguém, incluindo crianças menores de 13 anos, porque não coleta dados de absolutamente ninguém.',
  },
  { kind: 'h2', text: 'Alterações' },
  {
    kind: 'p',
    html: 'Se esta política mudar algum dia, a versão atualizada será publicada aqui com uma nova data de vigência. Pela forma como o app foi feito, qualquer mudança seria para descrever algo que passamos a fazer, o que também seria descrito no próprio app.',
  },
  { kind: 'h2', text: 'Contato' },
  {
    kind: 'p',
    html: 'Dúvidas sobre esta política: <a href="mailto:support@traceata.com">support@traceata.com</a>',
  },
];

const copy: PrivacyCopy = {
  title: 'Política de Privacidade — Traceata',
  description: 'O Traceata não coleta nada. A política de privacidade completa do app Traceata para iOS.',
  heading: 'Política de Privacidade do Traceata',
  effective: '<b>Data de vigência:</b> {date}',
  summary:
    'O Traceata é um diário de viagem privado que guarda suas viagens no seu aparelho. Não temos servidores e não recebemos nada. Alguns recursos precisam do Apple Maps ou do OpenStreetMap, e esta página diz exatamente o que é enviado a eles.',
  blocks,
};

export default copy;
