// Testi in italiano. Stesse affermazioni della pagina francese; etichette uguali a quelle dell'app.
export default {
  langName: 'Italiano',
  locale: 'it-IT',
  ogLocale: 'it_IT',
  suggest: 'Questa pagina è disponibile in italiano',
  close: 'Chiudi',
  chooseLanguage: 'Scegli la lingua',
  title: 'StockMe — Inventario per chi rivende, su iPhone e iPad',
  description: 'Ritrova ogni articolo che rivendi: foto, posizioni, stati e vendite. Importa i tuoi annunci di Vinted, Leboncoin o eBay. Senza account, i tuoi dati restano sul tuo dispositivo.',
  ogTitle: 'StockMe — Ogni articolo al suo posto',
  ogDescription: 'Il tuo inventario di rivendita in ordine: posizioni, annunci importati, vendite e profitto. Senza account.',
  nav: { features: 'Funzioni', sales: 'Vendite', faq: 'Domande' },
  download: 'Scarica',
  downloadStore: 'Scarica su App&nbsp;Store',
  iconAlt: 'Icona di StockMe',
  hero: {
    eyebrow: 'Inventario per la rivendita',
    h1a: 'Ogni articolo', h1b: 'al suo posto.',
    lead: 'Hai venduto qualcosa? Ritrovalo senza frugare in ogni scatola. StockMe ordina il tuo inventario di rivendita con foto e posizioni, importa i tuoi annunci di Vinted, Leboncoin o eBay e segue le vendite fino al profitto.',
    meta: 'Gratis fino a 15 articoli · Senza account · iPhone e iPad · iOS&nbsp;15.1 o successivo',
  },
  demo: {
    aria: 'Dimostrazione: un elenco di inventario di StockMe',
    filterAria: 'Filtra per stato',
    undo: 'Annulla',
    hint: 'Provalo: tocca uno stato o un pulsante.',
    all: 'Tutti',
    labels: { stock: 'Disponibile', pub: 'Pubblicato', ship: 'Spedito', sold: 'Venduto' },
    publish: 'Pubblica', sold: 'Venduto', alreadySold: 'Già venduto',
    article: 'articolo', articles: 'articoli', unit: '1 unità',
    quote: ['«', '»'],
    items: [
      ['Tastiera meccanica', 'Informatica · Leboncoin', 65, 'pub', 'Scatola A1', 'keyboard'],
      ['Giacca di jeans vintage', 'Abbigliamento · Vinted', 35, 'stock', 'Armadio', 'jacket'],
      ['Lampada da scrivania', 'Casa · Leboncoin', 30, 'pub', 'Scaffale laboratorio', 'lamp'],
      ['Auricolari wireless', 'Audio · eBay', 80, 'sold', 'Scatola A1', 'airpods'],
      ['Console portatile', 'Videogiochi · Leboncoin', 120, 'ship', 'Scatola A2', ''],
    ],
  },
  features: {
    h2: 'Il tuo inventario di rivendita, finalmente in ordine.',
    p: 'Dallo scatolone al pacco spedito, StockMe tiene traccia di ogni articolo e di dove si trova.',
    items: [
      { icon: 'locations', title: 'Posizioni', text: 'Scatola A1, armadio, scaffale del laboratorio: ogni articolo sa dove si trova. Rinomina, unisci o sposta più articoli in una volta.' },
      { icon: 'import', title: 'Annunci importati', text: 'Incolla il link di un annuncio di Vinted, Leboncoin o eBay, o condividilo con StockMe: i dati disponibili vengono ripresi e li controlli prima di aggiungere.' },
      { icon: 'camera', title: 'Foto al volo', text: 'Fotografa l’articolo dall’app o scegli un’immagine dalla tua libreria foto.' },
      { icon: 'status', title: 'Uno stato per ogni fase', text: 'Disponibile, pubblicato, spedito, venduto, archiviato: schede con contatori per vedere a che punto è ogni articolo.' },
      { icon: 'gestures', title: 'Gesti rapidi', text: 'Scorri una scheda per archiviarla, tieni premuto per selezionarne più di una. Ogni cambio di stato si annulla con un tocco.' },
      { icon: 'ipad', title: 'iPhone e iPad', text: 'Su iPad, l’elenco e i dettagli dell’articolo sono affiancati. Modalità scura, testo grande e VoiceOver supportati.' },
    ],
  },
  alt: {
    finance: 'La schermata Finanze di StockMe: importo ricevuto, profitto e incassi per mese',
    stock: 'L’elenco dell’inventario in StockMe, con schede di stato e articoli',
    add: 'La schermata Aggiungi di StockMe in modalità «A mano», con fotocamera',
    item: 'I dettagli di un articolo in StockMe: foto, prezzi e margine stimato',
  },
  sales: {
    h2: 'Dall’annuncio alla vendita, fino al profitto.',
    p: 'Registra ogni vendita al prezzo realmente incassato e guarda quanto ti resta davvero.',
    items: [
      ['Importo ricevuto e profitto.', 'Ricevuto meno prezzo d’acquisto e spese. Una vendita senza prezzo d’acquisto viene segnalata invece di gonfiare il risultato in silenzio.'],
      ['Un grafico per mese.', 'Tocca un mese per vedere solo le sue vendite.'],
      ['Filtri utili.', 'Periodo, piattaforma, posizione e categoria, con un calendario per le date.'],
      ['Esportazione CSV.', 'Compatibile con Excel, per la tua contabilità.'],
      ['Gli annunci fermi.', 'StockMe individua gli articoli pubblicati da più di 30&nbsp;giorni senza vendita.'],
    ],
  },
  add: {
    h2: 'Aggiungere un articolo richiede pochi secondi.',
    p: 'Da un annuncio o a mano, come preferisci: StockMe ricorda il tuo modo di lavorare.',
    items: [
      ['Da un annuncio.', 'Un link, o il pulsante Condividi di Safari o dell’app del sito: nome, prezzo e foto disponibili vengono ripresi.'],
      ['A mano.', 'Nome, prezzo, foto, posizione e quantità. Viene proposta l’ultima posizione usata.'],
      ['Un margine stimato.', 'Indica prezzo d’acquisto e spese per vedere il margine prima ancora di vendere.'],
      ['Bozza conservata.', 'Se lasci la schermata, quello che hai inserito ti aspetta al ritorno.'],
    ],
  },
  ipad: {
    "h2": "Su iPad, tutto sta in un solo schermo.",
    p: "StockMe sfrutta lo schermo grande invece di ingrandire la versione per iPhone.",
    altStock: "StockMe su iPad: la tabella dell’inventario a sinistra, i dettagli della tastiera meccanica a destra",
    altFinance: "StockMe su iPad: i dati di Finanze a sinistra, le vendite registrate a destra",
    items: [
      [
        "Elenco e dettagli affiancati.",
        "Tocca un articolo: i dettagli si aprono a destra, senza lasciare l’elenco."
      ],
      [
        "Una tabella chiara.",
        "Posizione, stato e prezzo in colonne quando c’è spazio."
      ],
      [
        "Finanze su due pannelli.",
        "Dati e grafico da un lato, vendite registrate dall’altro."
      ],
      [
        "Aggiungi con verifica.",
        "L’inserimento a sinistra, il riepilogo dell’articolo a destra prima di aggiungere."
      ]
    ]
  },
  privacy: {
    h2: 'Il tuo inventario resta tuo.',
    p: 'Nessun account da creare, nessuna pubblicità, nessun server di inventario.',
    items: [
      { icon: 'device', title: 'Sul tuo dispositivo', text: 'Articoli, foto, posizioni e cronologia restano nello spazio privato dell’app, sul tuo iPhone o iPad.' },
      { icon: 'backup', title: 'Backup completo', text: 'Esporta un backup che include anche le foto e ripristinalo su un altro dispositivo. Prima di ogni ripristino viene creata una copia di emergenza.' },
      { icon: 'shield', title: 'Statistiche facoltative', text: 'La condivisione di statistiche d’uso e segnalazioni di errore è disattivata per impostazione predefinita. StockMe te lo chiede una volta e puoi cambiare idea in Impostazioni.' },
    ],
  },
  plans: {
    h2: 'Gratis per iniziare. Un solo acquisto per andare oltre.',
    p: 'StockMe Pro si acquista una volta, senza abbonamento né rinnovo automatico.',
    free: 'Gratis',
    freeItems: ['Fino a 15 articoli', 'Fino a 5 posizioni', 'Fino a 10 annunci importati', 'Vendite, Finanze ed esportazione CSV', 'Backup e ripristino'],
    pro: 'Acquisto unico',
    proItems: ['Articoli illimitati', 'Posizioni illimitate', 'Annunci importati illimitati', 'Tutto ciò che offre la versione gratuita', 'Prezzo indicato nell’app, in base al tuo paese'],
  },
  faq: {
    h2: 'Domande frequenti',
    items: [
      ['StockMe è gratuita?', 'Sì, fino a 15 articoli, 5 posizioni e 10 annunci importati. StockMe Pro elimina questi limiti con un <strong>acquisto unico</strong>, senza abbonamento. Backup, ripristino ed esportazioni restano gratuiti.'],
      ['Serve un account?', 'No. StockMe funziona senza account: apri l’app e aggiungi il tuo primo articolo.'],
      ['Come importo un annuncio?', 'In Aggiungi, incolla il link dell’annuncio e tocca <em>Importa</em>, oppure usa il pulsante Condividi dal sito o dall’app di Vinted, Leboncoin o eBay e scegli StockMe. I dati disponibili vengono ripresi e li controlli prima di aggiungere. Alcuni siti a volte limitano l’accesso: l’inserimento a mano resta sempre possibile.'],
      ['StockMe è collegata a Vinted, Leboncoin o eBay?', 'No. StockMe è un’app indipendente da questi siti; legge solo le informazioni pubbliche degli annunci che scegli di importare.'],
      ['Come viene calcolato il profitto?', 'Importo ricevuto meno prezzo d’acquisto e spese. Se una vendita non ha prezzo d’acquisto, viene contata a 0&nbsp;€ e StockMe lo indica sotto il profitto, così sai che la cifra è ottimistica.'],
      ['Ho cambiato iPhone, come recupero il mio inventario?', 'Sul vecchio dispositivo, apri Impostazioni&nbsp;› Dati&nbsp;› <em>Esporta un backup</em>, poi sul nuovo <em>Ripristina un backup</em>. Per StockMe Pro, tocca <em>Ripristina acquisti</em> con lo stesso account App&nbsp;Store.'],
      ['I miei dati vanno da qualche parte?', 'Il tuo inventario resta sul tuo dispositivo: StockMe non lo invia ad alcun server. Se accetti (è disattivato per impostazione predefinita), statistiche d’uso e segnalazioni di errore ridotte vengono inviate a servizi ospitati nell’Unione europea, mai i tuoi articoli, le foto o le note. Dettagli e fornitori sono nell’<a href="{privacy}">informativa sulla privacy</a>.'],
      ['In quali lingue è disponibile StockMe?', 'In italiano, francese, inglese, spagnolo, tedesco e portoghese.'],
    ],
  },
  help: {
    h2: 'Serve aiuto?',
    ps: [
      'Scrivimi a <a href="mailto:abdelhafid.younes@gmail.com?subject=Assistenza%20StockMe">abdelhafid.younes@gmail.com</a>. Rispondo entro 48&nbsp;ore lavorative.',
      'Per fare prima, indica la versione di iOS, il modello di iPhone o iPad e cosa stavi facendo quando si è verificato il problema. Per un’importazione, indica il sito dell’annuncio.',
      'StockMe è sviluppata da Abdelhafid Younes, sviluppatore indipendente in Francia.',
    ],
  },
  closing: { h2a: 'Il tuo inventario', h2b: 'inizia qui.', p: 'Aggiungi il primo articolo in meno di un minuto, senza creare un account.' },
  footer: { privacy: 'Informativa sulla privacy', contact: 'Contatti' },
};
