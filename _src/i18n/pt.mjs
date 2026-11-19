// Textos em português (Portugal). Mesmas afirmações da página francesa; termos iguais aos da app.
export default {
  langName: 'Português',
  locale: 'pt-PT',
  ogLocale: 'pt_PT',
  suggest: 'Esta página está disponível em português',
  close: 'Fechar',
  chooseLanguage: 'Escolher idioma',
  title: 'StockMe — Inventário para revendedores, no iPhone e iPad',
  description: 'Adiciona os teus anúncios do Vinted ou eBay num só gesto e encontra cada artigo que revendes: fotografias, localizações, estados, vendas e lucro. Sem conta, os teus dados ficam no teu dispositivo.',
  ogTitle: 'StockMe — Cada artigo no seu lugar',
  ogDescription: 'O teu inventário de revenda organizado: anúncios adicionados num só gesto, localizações, vendas e lucro líquido. Sem conta.',
  nav: { features: 'Funções', add: 'Adicionar', sales: 'Vendas', faq: 'Perguntas' },
  download: 'Descarregar',
  downloadStore: 'Descarregar na App&nbsp;Store',
  iconAlt: 'Ícone do StockMe',
  hero: {
    eyebrow: 'Inventário para revenda',
    h1a: 'Cada artigo', h1b: 'no seu lugar.',
    lead: 'Vendeste alguma coisa? Encontra-a sem vasculhar todas as caixas. Adiciona os teus anúncios do Vinted ou eBay num só gesto, organiza o teu inventário com fotografias e localizações e acompanha as tuas vendas até ao lucro líquido.',
    meta: 'Grátis até 10 artigos · Sem conta · iPhone e iPad · iOS&nbsp;15.1 ou posterior',
  },
  demo: {
    aria: 'Demonstração: uma lista de inventário do StockMe',
    filterAria: 'Filtrar por estado',
    undo: 'Anular',
    hint: 'Experimenta: desliza um cartão para a esquerda.',
    active: 'Ativos', all: 'Todos',
    labels: { stock: 'Em stock', pub: 'Publicado', ship: 'Enviado', sold: 'Vendido', arch: 'Arquivado' },
    steps: { pub: 'Publicar', ship: 'Enviar', sold: 'Vender', arch: 'Arquivar' },
    listed: 'Online há {n} dias',
    article: 'artigo', articles: 'artigos', unit: '1 unidade',
    quote: ['«', '»'],
    // Nome, categoria · plataforma, preço, estado, localização, fotografia, margem, dias online.
    items: [
      ['Casaco de ganga vintage', 'Roupa · Vinted', 35, 'stock', 'Roupeiro', 'jacket', 23, 0],
      ['Teclado mecânico', 'Informática · eBay', 65, 'pub', 'Caixa A1', 'keyboard', 35, 5],
      ['Candeeiro de secretária', 'Casa · Vinted', 30, 'pub', 'Prateleira da oficina', 'lamp', 22, 7],
      ['Consola portátil', 'Videojogos · eBay', 120, 'ship', 'Caixa A2', '', 50, 0],
      ['Auriculares sem fios', 'Áudio · eBay', 80, 'sold', 'Caixa A1', 'airpods', 37, 0],
    ],
  },
  features: {
    h2: 'O teu inventário de revenda, finalmente arrumado.',
    p: 'Do anúncio à encomenda enviada, o StockMe acompanha cada artigo e o sítio onde está.',
    items: [
      { icon: 'import', title: 'Os teus anúncios num só gesto', text: 'No Vinted ou eBay, toca em Partilhar e depois em StockMe. Ou copia a ligação e toca em «Colar a ligação e importar»: o anúncio chega já preenchido.' },
      { icon: 'locations', title: 'Localizações', text: 'Caixa A1, roupeiro, prateleira da oficina: cada artigo sabe onde está. Muda o nome, junta ou move vários artigos de uma vez. A localização é opcional.' },
      { icon: 'status', title: 'Um estado para cada etapa', text: 'Em stock, publicado, enviado, vendido, arquivado. O separador «Ativos» reúne o que falta vender ou entregar, com um contador por estado.' },
      { icon: 'gestures', title: 'Uma etapa, um gesto', text: 'Desliza um artigo para a esquerda para o publicar, enviar, vender ou arquivar; mantém-no premido para o selecionar. Cada alteração pode ser anulada durante alguns segundos.' },
      { icon: 'camera', title: 'Fotografias na hora', text: 'Fotografa o artigo a partir da app ou escolhe uma imagem da tua fototeca.' },
      { icon: 'ipad', title: 'iPhone e iPad', text: 'No iPad, a lista e os detalhes do artigo aparecem lado a lado. Modo escuro, texto maior e VoiceOver suportados.' },
    ],
  },
  alt: {
    listing: 'O separador «De um anúncio» do StockMe: o botão «Colar a ligação e importar», sob a ajuda «toca em Partilhar e depois em StockMe»',
    add: 'Um anúncio do Vinted importado no StockMe: cartão grande com fotografia, nome e preço anunciado, e localização opcional',
    stock: 'A lista de inventário do StockMe: separador Ativos, com margem e «Online há» nos cartões',
    item: 'Os detalhes de um artigo no StockMe: etiqueta de estado, botão Registar venda, preço anunciado e preço de compra',
    finance: 'O ecrã Finanças do StockMe: lucro líquido, margem, comparação com o mês anterior e gráfico Recebido ou Lucro',
  },
  add: {
    h2: 'Adiciona os teus anúncios num só gesto.',
    p: 'O teu anúncio já está publicado: o StockMe aproveita-o em vez de te fazer escrever tudo outra vez.',
    items: [
      ['Partilhar e depois StockMe.', 'Na app ou no site de venda, o botão Partilhar envia o anúncio para o StockMe e a importação começa logo.'],
      ['Ou um único botão.', 'Copia a ligação do anúncio e toca em «Colar a ligação e importar». «Escrever a ligação» continua lá se preferires escrevê-la.'],
      ['O anúncio, já preenchido.', 'Nome, preço, fotografia, categoria e plataforma são aproveitados quando o anúncio os indica, num cartão grande que verificas antes de adicionar.'],
      ['Só falta arrumar.', 'Escolhe uma localização, ou nenhuma: é opcional. É sugerida a última que usaste.'],
      ['Também manualmente.', 'Nome, preço, fotografia e quantidade, com a margem estimada assim que indicas o preço de compra e as despesas. Se saíres do ecrã, o que escreveste fica à tua espera como rascunho.'],
    ],
  },
  stock: {
    h2: 'Cada etapa num gesto, até à venda.',
    p: 'A lista mostra primeiro o que falta fazer, e cada artigo avança com um deslizar.',
    items: [
      ['O separador Ativos.', 'Em stock, publicado ou enviado: o que falta vender ou entregar aparece primeiro. «Todos» mostra também as vendas e os arquivados.'],
      ['A margem em cada cartão.', 'Assim que o preço de compra é conhecido, o cartão mostra a margem estimada, e um anúncio publicado indica há quanto tempo está online: «Online há 5&nbsp;dias».'],
      ['Desliza para a etapa seguinte.', 'Publicar, Enviar, Vender ou Arquivar, conforme o ponto em que está o artigo. Cada alteração pode ser anulada durante alguns segundos.'],
      ['Detalhes que se corrigem.', 'Toca na etiqueta de estado para o alterar; o preço anunciado, o preço de compra e as despesas editam-se nos detalhes do artigo.'],
      ['Os anúncios parados.', 'O StockMe identifica os artigos publicados há mais de 30&nbsp;dias sem venda.'],
    ],
  },
  sales: {
    h2: 'Da venda ao lucro líquido.',
    p: 'Regista cada venda pelo preço realmente recebido, com as suas despesas, e vê o que te sobra de verdade.',
    items: [
      ['Lucro líquido e margem.', 'Recebido menos preço de compra e despesas. Uma venda sem preço de compra é assinalada em vez de inflacionar o resultado em silêncio.'],
      ['Despesas de venda.', 'Envio, comissão: indica-as ao registar a venda e são deduzidas do lucro.'],
      ['O mês em curso comparado com o anterior.', 'E um gráfico por mês, do recebido ou do lucro: toca num mês para ver só as vendas desse mês.'],
      ['Uma análise das tuas vendas.', 'Tempo médio de venda, lucro por plataforma e por categoria.'],
      ['Filtros e exportação CSV.', 'Período, plataforma, localização e categoria; exportação compatível com o Excel para a tua contabilidade.'],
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
        "Localização, estado, preço, custo, margem, plataforma e tempo online em colunas sempre que há espaço; toca num cabeçalho para ordenar."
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
    freeItems: ['Até 10 artigos, adicionados ou importados', 'Até 3 localizações', 'Vendas, Finanças e exportação CSV', 'Cópia de segurança e restauro'],
    pro: 'Compra única',
    proItems: ['Artigos ilimitados, adicionados ou importados', 'Localizações ilimitadas', 'Tudo o que a versão gratuita oferece', 'Preço indicado na app, conforme o teu país'],
  },
  faq: {
    h2: 'Perguntas frequentes',
    items: [
      ['O StockMe é grátis?', 'Sim, até 10 artigos (adicionados à mão ou importados) e 3 localizações. O StockMe Pro remove esses limites com uma <strong>compra única</strong>, sem subscrição. Se já tiveres mais, tudo é mantido e continua editável; só fica limitado adicionar novos artigos ou localizações. A cópia de segurança, o restauro e as exportações continuam gratuitos.'],
      ['É preciso criar uma conta?', 'Não. O StockMe funciona sem conta: abres a app e adicionas o teu primeiro artigo.'],
      ['Como importo um anúncio?', 'Na app ou no site do Vinted ou eBay, toca em Partilhar e depois em StockMe: a importação começa sozinha. Também podes copiar a ligação do anúncio e, em Adicionar&nbsp;› De um anúncio, tocar em <em>Colar a ligação e importar</em>. As informações disponíveis (nome, preço, fotografia, categoria, plataforma) são preenchidas e verificas antes de adicionar. Alguns sites limitam por vezes o acesso: a introdução manual continua sempre possível.'],
      ['O StockMe está ligado ao Vinted ou eBay?', 'Não. O StockMe é uma app independente desses sites; lê apenas as informações públicas dos anúncios que escolhes importar.'],
      ['Como é calculado o lucro?', 'Montante recebido menos preço de compra e despesas, despesas de venda incluídas. Se uma venda não tiver preço de compra, conta como 0&nbsp;€ e o StockMe indica-o por baixo do lucro, para saberes que o valor é otimista.'],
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
