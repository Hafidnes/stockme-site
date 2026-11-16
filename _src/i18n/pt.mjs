// Textos em português (Portugal). Mesmas afirmações da página francesa; termos iguais aos da app.
export default {
  langName: 'Português',
  locale: 'pt-PT',
  ogLocale: 'pt_PT',
  suggest: 'Esta página está disponível em português',
  close: 'Fechar',
  chooseLanguage: 'Escolher idioma',
  title: 'StockMe — Inventário para revendedores, no iPhone e iPad',
  description: 'Encontra cada artigo que revendes: fotografias, localizações, estados e vendas. Importa os teus anúncios do Vinted, Leboncoin ou eBay. Sem conta, os teus dados ficam no teu dispositivo.',
  ogTitle: 'StockMe — Cada artigo no seu lugar',
  ogDescription: 'O teu inventário de revenda organizado: localizações, anúncios importados, vendas e lucro. Sem conta.',
  nav: { features: 'Funções', sales: 'Vendas', faq: 'Perguntas' },
  download: 'Descarregar',
  downloadStore: 'Descarregar na App&nbsp;Store',
  iconAlt: 'Ícone do StockMe',
  hero: {
    eyebrow: 'Inventário para revenda',
    h1a: 'Cada artigo', h1b: 'no seu lugar.',
    lead: 'Vendeste alguma coisa? Encontra-a sem vasculhar todas as caixas. O StockMe organiza o teu inventário de revenda com fotografias e localizações, importa os teus anúncios do Vinted, Leboncoin ou eBay e acompanha as tuas vendas até ao lucro.',
    meta: 'Grátis até 15 artigos · Sem conta · iPhone e iPad · iOS&nbsp;15.1 ou posterior',
  },
  demo: {
    aria: 'Demonstração: uma lista de inventário do StockMe',
    filterAria: 'Filtrar por estado',
    undo: 'Anular',
    hint: 'Experimenta: toca num estado ou num botão.',
    all: 'Todos',
    labels: { stock: 'Em stock', pub: 'Publicado', ship: 'Enviado', sold: 'Vendido' },
    publish: 'Publicar', sold: 'Vendido', alreadySold: 'Já vendido',
    article: 'artigo', articles: 'artigos', unit: '1 unidade',
    quote: ['«', '»'],
    items: [
      ['Teclado mecânico', 'Informática · Leboncoin', 65, 'pub', 'Caixa A1', 'keyboard'],
      ['Casaco de ganga vintage', 'Roupa · Vinted', 35, 'stock', 'Roupeiro', 'jacket'],
      ['Candeeiro de secretária', 'Casa · Leboncoin', 30, 'pub', 'Prateleira da oficina', 'lamp'],
      ['Auriculares sem fios', 'Áudio · eBay', 80, 'sold', 'Caixa A1', 'airpods'],
      ['Consola portátil', 'Videojogos · Leboncoin', 120, 'ship', 'Caixa A2', ''],
    ],
  },
  features: {
    h2: 'O teu inventário de revenda, finalmente arrumado.',
    p: 'Da caixa à encomenda enviada, o StockMe acompanha cada artigo e o sítio onde está.',
    items: [
      { icon: 'locations', title: 'Localizações', text: 'Caixa A1, roupeiro, prateleira da oficina: cada artigo sabe onde está. Muda o nome, junta ou move vários artigos de uma vez.' },
      { icon: 'import', title: 'Anúncios importados', text: 'Cola a ligação de um anúncio do Vinted, Leboncoin ou eBay, ou partilha-o com o StockMe: as informações disponíveis são preenchidas e verificas antes de adicionar.' },
      { icon: 'camera', title: 'Fotografias na hora', text: 'Fotografa o artigo a partir da app ou escolhe uma imagem da tua fototeca.' },
      { icon: 'status', title: 'Um estado para cada etapa', text: 'Em stock, publicado, enviado, vendido, arquivado: separadores com contadores mostram em que ponto está cada artigo.' },
      { icon: 'gestures', title: 'Gestos rápidos', text: 'Desliza um cartão para o arquivar, mantém premido para selecionar vários. Cada mudança de estado anula-se com um toque.' },
      { icon: 'ipad', title: 'iPhone e iPad', text: 'No iPad, a lista e os detalhes do artigo aparecem lado a lado. Modo escuro, texto maior e VoiceOver suportados.' },
    ],
  },
  alt: {
    finance: 'O ecrã Finanças do StockMe: montante recebido, lucro e recebimentos por mês',
    stock: 'A lista de inventário do StockMe, com separadores de estado e cartões de artigos',
    add: 'O ecrã Adicionar do StockMe no modo «Manualmente», com câmara',
    item: 'Os detalhes de um artigo no StockMe: fotografia, preços e margem estimada',
  },
  sales: {
    h2: 'Do anúncio à venda, até ao lucro.',
    p: 'Regista cada venda pelo preço realmente recebido e vê o que te sobra de verdade.',
    items: [
      ['Montante recebido e lucro.', 'Recebido menos preço de compra e despesas. Uma venda sem preço de compra é assinalada em vez de inflacionar o resultado em silêncio.'],
      ['Um gráfico por mês.', 'Toca num mês para ver só as vendas desse mês.'],
      ['Filtros úteis.', 'Período, plataforma, localização e categoria, com um calendário para as datas.'],
      ['Exportação CSV.', 'Compatível com o Excel, para a tua contabilidade.'],
      ['Os anúncios parados.', 'O StockMe identifica os artigos publicados há mais de 30&nbsp;dias sem venda.'],
    ],
  },
  add: {
    h2: 'Adicionar um artigo demora segundos.',
    p: 'A partir de um anúncio ou manualmente, como preferires: o StockMe lembra-se da tua forma de trabalhar.',
    items: [
      ['De um anúncio.', 'Uma ligação, ou o botão Partilhar do Safari ou da app do site: o nome, o preço e a fotografia disponíveis são preenchidos.'],
      ['Manualmente.', 'Nome, preço, fotografia, localização e quantidade. É sugerida a última localização usada.'],
      ['Uma margem estimada.', 'Indica o preço de compra e as despesas para ver a margem antes mesmo de vender.'],
      ['Rascunho guardado.', 'Se saíres do ecrã, o que escreveste espera por ti quando voltares.'],
    ],
  },
  ipad: {
    "h2": "No iPad, tudo cabe num só ecrã.",
    p: "O StockMe aproveita o ecrã grande em vez de ampliar a versão para iPhone.",
    altStock: "StockMe no iPad: a tabela do inventário à esquerda e os detalhes do teclado mecânico à direita",
    altFinance: "StockMe no iPad: os números de Finanças à esquerda e as vendas registadas à direita",
    items: [
      [
        "Lista e detalhes lado a lado.",
        "Toca num artigo e os detalhes abrem-se à direita, sem sair da lista."
      ],
      [
        "Uma tabela clara.",
        "Localização, estado e preço em colunas sempre que há espaço."
      ],
      [
        "Finanças em dois painéis.",
        "Os números e o gráfico de um lado, as vendas registadas do outro."
      ],
      [
        "Adicionar com verificação.",
        "A introdução à esquerda e o resumo do artigo à direita antes de adicionar."
      ]
    ]
  },
  privacy: {
    h2: 'O teu inventário é teu.',
    p: 'Sem conta para criar, sem publicidade, sem servidor de inventário.',
    items: [
      { icon: 'device', title: 'No teu dispositivo', text: 'Artigos, fotografias, localizações e histórico ficam no espaço privado da app, no teu iPhone ou iPad.' },
      { icon: 'backup', title: 'Cópia de segurança completa', text: 'Exporta uma cópia de segurança que inclui as fotografias e restaura-a noutro dispositivo. Antes de cada restauro é criada uma cópia de emergência.' },
      { icon: 'shield', title: 'Estatísticas opcionais', text: 'A partilha de estatísticas de utilização e relatórios de erros está desativada por predefinição. O StockMe pergunta-te uma vez e podes mudar de ideias nas Definições.' },
    ],
  },
  plans: {
    h2: 'Grátis para começar. Uma única compra para ir mais longe.',
    p: 'O StockMe Pro compra-se uma vez, sem subscrição nem renovação automática.',
    free: 'Grátis',
    freeItems: ['Até 15 artigos', 'Até 5 localizações', 'Até 10 anúncios importados', 'Vendas, Finanças e exportação CSV', 'Cópia de segurança e restauro'],
    pro: 'Compra única',
    proItems: ['Artigos ilimitados', 'Localizações ilimitadas', 'Anúncios importados ilimitados', 'Tudo o que a versão gratuita oferece', 'Preço indicado na app, conforme o teu país'],
  },
  faq: {
    h2: 'Perguntas frequentes',
    items: [
      ['O StockMe é grátis?', 'Sim, até 15 artigos, 5 localizações e 10 anúncios importados. O StockMe Pro remove esses limites com uma <strong>compra única</strong>, sem subscrição. A cópia de segurança, o restauro e as exportações continuam gratuitos.'],
      ['É preciso criar uma conta?', 'Não. O StockMe funciona sem conta: abres a app e adicionas o teu primeiro artigo.'],
      ['Como importo um anúncio?', 'Em Adicionar, cola a ligação do anúncio e toca em <em>Importar</em>, ou usa o botão Partilhar no site ou na app do Vinted, Leboncoin ou eBay e escolhe o StockMe. As informações disponíveis são preenchidas e verificas antes de adicionar. Alguns sites limitam por vezes o acesso: a introdução manual continua sempre possível.'],
      ['O StockMe está ligado ao Vinted, Leboncoin ou eBay?', 'Não. O StockMe é uma app independente desses sites; lê apenas as informações públicas dos anúncios que escolhes importar.'],
      ['Como é calculado o lucro?', 'Montante recebido menos preço de compra e despesas. Se uma venda não tiver preço de compra, conta como 0&nbsp;€ e o StockMe indica-o por baixo do lucro, para saberes que o valor é otimista.'],
      ['Mudei de iPhone. Como recupero o meu inventário?', 'No dispositivo antigo, abre Definições&nbsp;› Dados&nbsp;› <em>Exportar cópia de segurança</em>; no novo, <em>Restaurar cópia de segurança</em>. Para o StockMe Pro, toca em <em>Restaurar compras</em> com a mesma conta da App&nbsp;Store.'],
      ['Os meus dados vão para algum lado?', 'O teu inventário fica no teu dispositivo: o StockMe não o envia para nenhum servidor. Se aceitares (está desativado por predefinição), estatísticas de utilização e relatórios de erros reduzidos são enviados para serviços alojados na União Europeia, nunca os teus artigos, fotografias ou notas. Os detalhes e os prestadores estão na <a href="{privacy}">política de privacidade</a>.'],
      ['Em que idiomas está disponível o StockMe?', 'Em português, francês, inglês, espanhol, italiano e alemão.'],
    ],
  },
  help: {
    h2: 'Precisas de ajuda?',
    ps: [
      'Escreve-me para <a href="mailto:abdelhafid.younes@gmail.com?subject=Suporte%20StockMe">abdelhafid.younes@gmail.com</a>. Respondo no prazo de 48&nbsp;horas úteis.',
      'Para ser mais rápido, indica a tua versão do iOS, o modelo do iPhone ou iPad e o que estavas a fazer quando o problema aconteceu. Para uma importação, indica o site do anúncio.',
      'O StockMe é desenvolvido por Abdelhafid Younes, programador independente em França.',
    ],
  },
  closing: { h2a: 'O teu inventário', h2b: 'começa aqui.', p: 'Adiciona o teu primeiro artigo em menos de um minuto, sem criar conta.' },
  footer: { privacy: 'Política de privacidade', contact: 'Contacto' },
};
