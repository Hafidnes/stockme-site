// Textos en español. Mismas afirmaciones que la página francesa; etiquetas iguales a las de la app.
export default {
  langName: 'Español',
  locale: 'es-ES',
  ogLocale: 'es_ES',
  suggest: 'Esta página está disponible en español',
  close: 'Cerrar',
  chooseLanguage: 'Elegir idioma',
  title: 'StockMe — Inventario para revendedores, en iPhone y iPad',
  description: 'Añade tus anuncios de Vinted o eBay en un solo gesto y encuentra cada artículo que revendes: fotos, ubicaciones, estados, ventas y beneficio. Sin cuenta, tus datos se quedan en tu dispositivo.',
  ogTitle: 'StockMe — Cada artículo en su sitio',
  ogDescription: 'Tu inventario de reventa organizado: anuncios añadidos en un solo gesto, ubicaciones, ventas y beneficio neto. Sin cuenta.',
  nav: { features: 'Funciones', add: 'Añadir', sales: 'Ventas', faq: 'Preguntas' },
  download: 'Descargar',
  downloadStore: 'Descargar en el App&nbsp;Store',
  iconAlt: 'Icono de StockMe',
  hero: {
    eyebrow: 'Inventario para la reventa',
    h1a: 'Cada artículo', h1b: 'en su sitio.',
    lead: '¿Has vendido algo? Encuéntralo sin revolver cada caja. Añade tus anuncios de Vinted o eBay en un solo gesto, ordena tu inventario con fotos y ubicaciones y sigue tus ventas hasta el beneficio neto.',
    meta: 'Gratis hasta 10 artículos · Sin cuenta · iPhone y iPad · iOS&nbsp;15.1 o posterior',
  },
  demo: {
    aria: 'Demostración: una lista de inventario de StockMe',
    filterAria: 'Filtrar por estado',
    undo: 'Deshacer',
    hint: 'Pruébalo: desliza una tarjeta hacia la izquierda.',
    active: 'Activos', all: 'Todos',
    labels: { stock: 'En stock', pub: 'Publicado', ship: 'Enviado', sold: 'Vendido', arch: 'Archivado' },
    steps: { pub: 'Publicar', ship: 'Enviar', sold: 'Vender', arch: 'Archivar' },
    listed: 'En línea desde hace {n} días',
    article: 'artículo', articles: 'artículos', unit: '1 unidad',
    quote: ['«', '»'],
    // Nombre, categoría · plataforma, precio, estado, ubicación, foto, margen, días en línea.
    items: [
      ['Chaqueta vaquera vintage', 'Ropa · Vinted', 35, 'stock', 'Armario', 'jacket', 23, 0],
      ['Teclado mecánico', 'Informática · eBay', 65, 'pub', 'Caja A1', 'keyboard', 35, 5],
      ['Lámpara de escritorio', 'Hogar · Vinted', 30, 'pub', 'Estante del taller', 'lamp', 22, 7],
      ['Consola portátil', 'Videojuegos · eBay', 120, 'ship', 'Caja A2', '', 50, 0],
      ['Auriculares inalámbricos', 'Audio · eBay', 80, 'sold', 'Caja A1', 'airpods', 37, 0],
    ],
  },
  features: {
    h2: 'Tu inventario de reventa, por fin ordenado.',
    p: 'Del anuncio al paquete enviado, StockMe sigue cada artículo y el lugar donde está.',
    items: [
      { icon: 'import', title: 'Tus anuncios en un solo gesto', text: 'En Vinted o eBay, toca Compartir y luego StockMe. O copia el enlace y toca «Pegar el enlace e importar»: el anuncio llega ya rellenado.' },
      { icon: 'locations', title: 'Ubicaciones', text: 'Caja A1, armario, estante del taller: cada artículo sabe dónde está. Renombra, fusiona o mueve varios artículos a la vez. La ubicación es opcional.' },
      { icon: 'status', title: 'Un estado para cada paso', text: 'En stock, publicado, enviado, vendido, archivado. La pestaña «Activos» reúne lo que queda por vender o entregar, con un contador por estado.' },
      { icon: 'gestures', title: 'Un paso, un gesto', text: 'Desliza un artículo hacia la izquierda para publicarlo, enviarlo, venderlo o archivarlo; mantenlo pulsado para seleccionarlo. Cada cambio se puede deshacer durante unos segundos.' },
      { icon: 'camera', title: 'Fotos al momento', text: 'Haz una foto del artículo desde la app o elige una imagen de tu fototeca.' },
      { icon: 'ipad', title: 'iPhone y iPad', text: 'En el iPad, la lista y los detalles del artículo se muestran uno al lado del otro. Modo oscuro, texto grande y VoiceOver compatibles.' },
    ],
  },
  alt: {
    listing: 'La pestaña «Desde un anuncio» de StockMe: el botón «Pegar el enlace e importar», bajo la ayuda «toca Compartir y luego StockMe»',
    add: 'Un anuncio de Vinted importado en StockMe: tarjeta grande con foto, nombre y precio anunciado, y ubicación opcional',
    stock: 'La lista de inventario de StockMe: pestaña Activos, con margen y «En línea desde hace» en las tarjetas',
    item: 'Los detalles de un artículo en StockMe: etiqueta de estado, botón Registrar venta, precio anunciado y precio de compra',
    finance: 'La pantalla Finanzas de StockMe: beneficio neto, margen, comparación con el mes anterior y gráfico Cobrado o Beneficio',
  },
  add: {
    h2: 'Añade tus anuncios en un solo gesto.',
    p: 'Tu anuncio ya está publicado: StockMe lo recupera en lugar de hacerte escribirlo todo otra vez.',
    items: [
      ['Compartir y luego StockMe.', 'Desde la app o la web de venta, el botón Compartir envía el anuncio a StockMe y la importación empieza enseguida.'],
      ['O un solo botón.', 'Copia el enlace del anuncio y toca «Pegar el enlace e importar». «Escribir el enlace» sigue ahí si prefieres teclearlo.'],
      ['El anuncio, ya rellenado.', 'Nombre, precio, foto, categoría y plataforma se recuperan cuando el anuncio los ofrece, en una tarjeta grande que revisas antes de añadir.'],
      ['Solo queda guardarlo.', 'Elige una ubicación, o ninguna: es opcional. Se propone la última que usaste.'],
      ['También a mano.', 'Nombre, precio, foto y cantidad, con el margen estimado en cuanto indicas el precio de compra y los gastos. Si sales de la pantalla, lo que escribiste te espera como borrador.'],
    ],
  },
  stock: {
    h2: 'Cada paso con un gesto, hasta la venta.',
    p: 'La lista muestra primero lo que queda por hacer, y cada artículo avanza con un deslizamiento.',
    items: [
      ['La pestaña Activos.', 'En stock, publicado o enviado: lo que queda por vender o entregar aparece primero. «Todos» muestra también las ventas y los archivados.'],
      ['El margen en cada tarjeta.', 'En cuanto se conoce el precio de compra, la tarjeta muestra el margen estimado, y un anuncio publicado indica desde cuándo: «En línea desde hace 5&nbsp;días».'],
      ['Desliza para el siguiente paso.', 'Publicar, Enviar, Vender o Archivar, según el punto en que esté el artículo. Cada cambio se puede deshacer durante unos segundos.'],
      ['Detalles que se corrigen.', 'Toca la etiqueta de estado para cambiarlo; el precio anunciado, el precio de compra y los gastos se editan desde los detalles del artículo.'],
      ['Los anuncios que no se mueven.', 'StockMe detecta los artículos publicados desde hace más de 30&nbsp;días sin venderse.'],
    ],
  },
  sales: {
    h2: 'De la venta al beneficio neto.',
    p: 'Registra cada venta al precio que realmente cobraste, con sus gastos, y mira lo que de verdad te queda.',
    items: [
      ['Beneficio neto y margen.', 'Lo cobrado menos el precio de compra y los gastos. Una venta sin precio de compra se señala en lugar de inflar el resultado sin avisar.'],
      ['Gastos de venta.', 'Envío, comisión: indícalos al registrar la venta y se descuentan del beneficio.'],
      ['El mes en curso frente al anterior.', 'Y un gráfico por mes, de lo cobrado o del beneficio: toca un mes para ver solo sus ventas.'],
      ['Un análisis de tus ventas.', 'Tiempo medio de venta, beneficio por plataforma y por categoría.'],
      ['Filtros y exportación CSV.', 'Periodo, plataforma, ubicación y categoría; exportación compatible con Excel para tu contabilidad.'],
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
        "Ubicación, estado, precio, coste, margen, plataforma y tiempo en línea en columnas cuando hay espacio; toca un encabezado para ordenar."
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
    freeItems: ['Hasta 10 artículos, añadidos o importados', 'Hasta 3 ubicaciones', 'Ventas, Finanzas y exportación CSV', 'Copia de seguridad y restauración'],
    pro: 'Compra única',
    proItems: ['Artículos ilimitados, añadidos o importados', 'Ubicaciones ilimitadas', 'Todo lo de la versión gratuita', 'Precio indicado en la app, según tu país'],
  },
  faq: {
    h2: 'Preguntas frecuentes',
    items: [
      ['¿StockMe es gratis?', 'Sí, hasta 10 artículos (añadidos a mano o importados) y 3 ubicaciones. StockMe Pro elimina esos límites con una <strong>compra única</strong>, sin suscripción. Si ya tienes más, todo se conserva y se puede editar; solo se limita añadir nuevos artículos o ubicaciones. La copia de seguridad, la restauración y las exportaciones siguen siendo gratuitas.'],
      ['¿Hace falta crear una cuenta?', 'No. StockMe funciona sin cuenta: abres la app y añades tu primer artículo.'],
      ['¿Cómo importo un anuncio?', 'En la app o la web de Vinted o eBay, toca Compartir y luego StockMe: la importación empieza sola. También puedes copiar el enlace del anuncio y, en Añadir&nbsp;› Desde un anuncio, tocar <em>Pegar el enlace e importar</em>. Se recuperan los datos disponibles (nombre, precio, foto, categoría, plataforma) y los revisas antes de añadir. Algunos sitios limitan a veces el acceso: siempre puedes introducirlo a mano.'],
      ['¿StockMe está vinculada a Vinted o eBay?', 'No. StockMe es una app independiente de esos sitios; solo lee la información pública de los anuncios que decides importar.'],
      ['¿Cómo se calcula el beneficio?', 'Importe recibido menos precio de compra y gastos, gastos de venta incluidos. Si una venta no tiene precio de compra, cuenta como 0&nbsp;€ y StockMe lo indica bajo el beneficio, para que sepas que la cifra es optimista.'],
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
