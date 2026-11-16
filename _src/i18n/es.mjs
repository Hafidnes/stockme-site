// Textos en español. Mismas afirmaciones que la página francesa; etiquetas iguales a las de la app.
export default {
  langName: 'Español',
  locale: 'es-ES',
  ogLocale: 'es_ES',
  suggest: 'Esta página está disponible en español',
  close: 'Cerrar',
  chooseLanguage: 'Elegir idioma',
  title: 'StockMe — Inventario para revendedores, en iPhone y iPad',
  description: 'Encuentra cada artículo que revendes: fotos, ubicaciones, estados y ventas. Importa tus anuncios de Vinted, Leboncoin o eBay. Sin cuenta, tus datos se quedan en tu dispositivo.',
  ogTitle: 'StockMe — Cada artículo en su sitio',
  ogDescription: 'Tu inventario de reventa organizado: ubicaciones, anuncios importados, ventas y beneficio. Sin cuenta.',
  nav: { features: 'Funciones', sales: 'Ventas', faq: 'Preguntas' },
  download: 'Descargar',
  downloadStore: 'Descargar en el App&nbsp;Store',
  iconAlt: 'Icono de StockMe',
  hero: {
    eyebrow: 'Inventario para la reventa',
    h1a: 'Cada artículo', h1b: 'en su sitio.',
    lead: '¿Has vendido algo? Encuéntralo sin revolver cada caja. StockMe ordena tu inventario de reventa con fotos y ubicaciones, importa tus anuncios de Vinted, Leboncoin o eBay y sigue tus ventas hasta el beneficio.',
    meta: 'Gratis hasta 15 artículos · Sin cuenta · iPhone y iPad · iOS&nbsp;15.1 o posterior',
  },
  demo: {
    aria: 'Demostración: una lista de inventario de StockMe',
    filterAria: 'Filtrar por estado',
    undo: 'Deshacer',
    hint: 'Pruébalo: toca un estado o un botón.',
    all: 'Todos',
    labels: { stock: 'En stock', pub: 'Publicado', ship: 'Enviado', sold: 'Vendido' },
    publish: 'Publicar', sold: 'Vendido', alreadySold: 'Ya vendido',
    article: 'artículo', articles: 'artículos', unit: '1 unidad',
    quote: ['«', '»'],
    items: [
      ['Teclado mecánico', 'Informática · Leboncoin', 65, 'pub', 'Caja A1', 'keyboard'],
      ['Chaqueta vaquera vintage', 'Ropa · Vinted', 35, 'stock', 'Armario', 'jacket'],
      ['Lámpara de escritorio', 'Hogar · Leboncoin', 30, 'pub', 'Estante del taller', 'lamp'],
      ['Auriculares inalámbricos', 'Audio · eBay', 80, 'sold', 'Caja A1', 'airpods'],
      ['Consola portátil', 'Videojuegos · Leboncoin', 120, 'ship', 'Caja A2', ''],
    ],
  },
  features: {
    h2: 'Tu inventario de reventa, por fin ordenado.',
    p: 'De la caja al paquete enviado, StockMe sigue cada artículo y el lugar donde está.',
    items: [
      { icon: 'locations', title: 'Ubicaciones', text: 'Caja A1, armario, estante del taller: cada artículo sabe dónde está. Renombra, fusiona o mueve varios artículos a la vez.' },
      { icon: 'import', title: 'Anuncios importados', text: 'Pega el enlace de un anuncio de Vinted, Leboncoin o eBay, o compártelo con StockMe: se rellenan los datos disponibles y los revisas antes de añadir.' },
      { icon: 'camera', title: 'Fotos al momento', text: 'Haz una foto del artículo desde la app o elige una imagen de tu fototeca.' },
      { icon: 'status', title: 'Un estado para cada paso', text: 'En stock, publicado, enviado, vendido, archivado: pestañas con contadores para ver en qué punto está cada artículo.' },
      { icon: 'gestures', title: 'Gestos rápidos', text: 'Desliza una tarjeta para archivarla y mantén pulsado para seleccionar varias. Cada cambio de estado se deshace con un toque.' },
      { icon: 'ipad', title: 'iPhone y iPad', text: 'En el iPad, la lista y los detalles del artículo se muestran uno al lado del otro. Modo oscuro, texto grande y VoiceOver compatibles.' },
    ],
  },
  alt: {
    finance: 'La pantalla Finanzas de StockMe: importe recibido, beneficio e ingresos por mes',
    stock: 'La lista de inventario de StockMe, con pestañas de estado y tarjetas de artículos',
    add: 'La pantalla Añadir de StockMe en modo «A mano», con cámara',
    item: 'Los detalles de un artículo en StockMe: foto, precios y margen estimado',
  },
  sales: {
    h2: 'Del anuncio a la venta, hasta el beneficio.',
    p: 'Registra cada venta al precio que realmente cobraste y mira lo que de verdad te queda.',
    items: [
      ['Importe recibido y beneficio.', 'Lo recibido menos el precio de compra y los gastos. Una venta sin precio de compra se señala en lugar de inflar el resultado sin avisar.'],
      ['Un gráfico por mes.', 'Toca un mes para ver solo sus ventas.'],
      ['Filtros útiles.', 'Periodo, plataforma, ubicación y categoría, con un calendario para las fechas.'],
      ['Exportación CSV.', 'Compatible con Excel, para tu contabilidad.'],
      ['Los anuncios que no se mueven.', 'StockMe detecta los artículos publicados desde hace más de 30&nbsp;días sin venderse.'],
    ],
  },
  add: {
    h2: 'Añadir un artículo lleva unos segundos.',
    p: 'Desde un anuncio o a mano, como prefieras: StockMe recuerda tu forma de trabajar.',
    items: [
      ['Desde un anuncio.', 'Un enlace, o el botón Compartir de Safari o de la app del sitio: se rellenan el nombre, el precio y la foto disponibles.'],
      ['A mano.', 'Nombre, precio, foto, ubicación y cantidad. Se propone la última ubicación que usaste.'],
      ['Un margen estimado.', 'Indica tu precio de compra y tus gastos para ver el margen antes incluso de vender.'],
      ['Borrador guardado.', 'Si sales de la pantalla, lo que escribiste te espera al volver.'],
    ],
  },
  ipad: {
    "h2": "En el iPad, todo cabe en una pantalla.",
    p: "StockMe aprovecha la pantalla grande en lugar de ampliar la versión de iPhone.",
    altStock: "StockMe en iPad: la tabla del inventario a la izquierda y los detalles del teclado mecánico a la derecha",
    altFinance: "StockMe en iPad: las cifras de Finanzas a la izquierda y las ventas registradas a la derecha",
    items: [
      [
        "Lista y detalles uno al lado del otro.",
        "Toca un artículo y sus detalles se abren a la derecha, sin salir de la lista."
      ],
      [
        "Una tabla clara.",
        "Ubicación, estado y precio en columnas cuando hay espacio."
      ],
      [
        "Finanzas en dos paneles.",
        "Las cifras y el gráfico a un lado, las ventas registradas al otro."
      ],
      [
        "Añadir con revisión.",
        "La entrada a la izquierda y el resumen del artículo a la derecha antes de añadir."
      ]
    ]
  },
  privacy: {
    h2: 'Tu inventario es tuyo.',
    p: 'Sin cuenta que crear, sin publicidad, sin servidor de inventario.',
    items: [
      { icon: 'device', title: 'En tu dispositivo', text: 'Artículos, fotos, ubicaciones e historial se quedan en el espacio privado de la app, en tu iPhone o iPad.' },
      { icon: 'backup', title: 'Copia de seguridad completa', text: 'Exporta una copia de seguridad que incluye tus fotos y restáurala en otro dispositivo. Antes de cada restauración se crea una copia de emergencia.' },
      { icon: 'shield', title: 'Estadísticas opcionales', text: 'Compartir estadísticas de uso e informes de errores está desactivado por defecto. StockMe te lo pregunta una vez y puedes cambiar de opinión en Ajustes.' },
    ],
  },
  plans: {
    h2: 'Gratis para empezar. Una sola compra para ir más allá.',
    p: 'StockMe Pro se compra una vez, sin suscripción ni renovación automática.',
    free: 'Gratis',
    freeItems: ['Hasta 15 artículos', 'Hasta 5 ubicaciones', 'Hasta 10 anuncios importados', 'Ventas, Finanzas y exportación CSV', 'Copia de seguridad y restauración'],
    pro: 'Compra única',
    proItems: ['Artículos ilimitados', 'Ubicaciones ilimitadas', 'Anuncios importados ilimitados', 'Todo lo de la versión gratuita', 'Precio indicado en la app, según tu país'],
  },
  faq: {
    h2: 'Preguntas frecuentes',
    items: [
      ['¿StockMe es gratis?', 'Sí, hasta 15 artículos, 5 ubicaciones y 10 anuncios importados. StockMe Pro elimina esos límites con una <strong>compra única</strong>, sin suscripción. La copia de seguridad, la restauración y las exportaciones siguen siendo gratuitas.'],
      ['¿Hace falta crear una cuenta?', 'No. StockMe funciona sin cuenta: abres la app y añades tu primer artículo.'],
      ['¿Cómo importo un anuncio?', 'En Añadir, pega el enlace del anuncio y toca <em>Importar</em>, o usa el botón Compartir desde la web o la app de Vinted, Leboncoin o eBay y elige StockMe. Se rellenan los datos disponibles y los revisas antes de añadir. Algunos sitios limitan a veces el acceso: siempre puedes introducirlo a mano.'],
      ['¿StockMe está vinculada a Vinted, Leboncoin o eBay?', 'No. StockMe es una app independiente de esos sitios; solo lee la información pública de los anuncios que decides importar.'],
      ['¿Cómo se calcula el beneficio?', 'Importe recibido menos precio de compra y gastos. Si una venta no tiene precio de compra, cuenta como 0&nbsp;€ y StockMe lo indica bajo el beneficio, para que sepas que la cifra es optimista.'],
      ['He cambiado de iPhone, ¿cómo recupero mi inventario?', 'En el dispositivo antiguo, abre Ajustes&nbsp;› Datos&nbsp;› <em>Exportar copia de seguridad</em>; en el nuevo, <em>Restaurar copia de seguridad</em>. Para StockMe Pro, toca <em>Restaurar compras</em> con la misma cuenta del App&nbsp;Store.'],
      ['¿Mis datos salen de mi dispositivo?', 'Tu inventario se queda en tu dispositivo: StockMe no lo envía a ningún servidor. Si lo aceptas (está desactivado por defecto), se envían estadísticas de uso e informes de errores reducidos a servicios alojados en la Unión Europea, nunca tus artículos, fotos ni notas. Los detalles y los proveedores están en la <a href="{privacy}">política de privacidad</a>.'],
      ['¿En qué idiomas está StockMe?', 'En español, francés, inglés, italiano, alemán y portugués.'],
    ],
  },
  help: {
    h2: '¿Necesitas ayuda?',
    ps: [
      'Escríbeme a <a href="mailto:abdelhafid.younes@gmail.com?subject=Soporte%20StockMe">abdelhafid.younes@gmail.com</a>. Respondo en un plazo de 48&nbsp;horas laborables.',
      'Para ir más rápido, indica tu versión de iOS, tu modelo de iPhone o iPad y lo que estabas haciendo cuando ocurrió el problema. Para una importación, indica el sitio del anuncio.',
      'StockMe la desarrolla Abdelhafid Younes, desarrollador independiente en Francia.',
    ],
  },
  closing: { h2a: 'Tu inventario', h2b: 'empieza aquí.', p: 'Añade tu primer artículo en menos de un minuto, sin crear una cuenta.' },
  footer: { privacy: 'Política de privacidad', contact: 'Contacto' },
};
