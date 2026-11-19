// Testi in italiano. Stesse affermazioni della pagina francese; etichette uguali a quelle dell'app.
export default {
  langName: 'Italiano',
  locale: 'it-IT',
  ogLocale: 'it_IT',
  suggest: 'Questa pagina è disponibile in italiano',
  close: 'Chiudi',
  chooseLanguage: 'Scegli la lingua',
  title: 'StockMe — Inventario per chi rivende, su iPhone e iPad',
  description: 'Aggiungi i tuoi annunci di Vinted o eBay con un solo gesto e ritrova ogni articolo che rivendi: foto, posizioni, stati, vendite e profitto. Senza account, i tuoi dati restano sul tuo dispositivo.',
  ogTitle: 'StockMe — Ogni articolo al suo posto',
  ogDescription: 'Il tuo inventario di rivendita in ordine: annunci aggiunti con un solo gesto, posizioni, vendite e profitto netto. Senza account.',
  nav: { features: 'Funzioni', add: 'Aggiungi', sales: 'Vendite', faq: 'Domande' },
  download: 'Scarica',
  downloadStore: 'Scarica su App&nbsp;Store',
  iconAlt: 'Icona di StockMe',
  hero: {
    eyebrow: 'Inventario per la rivendita',
    h1a: 'Ogni articolo', h1b: 'al suo posto.',
    lead: 'Hai venduto qualcosa? Ritrovalo senza frugare in ogni scatola. Aggiungi i tuoi annunci di Vinted o eBay con un solo gesto, ordina il tuo inventario con foto e posizioni e segui le vendite fino al profitto netto.',
    meta: 'Gratis fino a 10 articoli · Senza account · iPhone e iPad · iOS&nbsp;15.1 o successivo',
  },
  demo: {
    aria: 'Dimostrazione: un elenco di inventario di StockMe',
    filterAria: 'Filtra per stato',
    undo: 'Annulla',
    hint: 'Provalo: scorri una scheda verso sinistra.',
    active: 'Attivi', all: 'Tutti',
    labels: { stock: 'Disponibile', pub: 'Pubblicato', ship: 'Spedito', sold: 'Venduto', arch: 'Archiviato' },
    steps: { pub: 'Pubblica', ship: 'Spedisci', sold: 'Vendi', arch: 'Archivia' },
    listed: 'Online da {n} giorni',
    article: 'articolo', articles: 'articoli', unit: '1 unità',
    quote: ['«', '»'],
    // Nome, categoria · piattaforma, prezzo, stato, posizione, foto, margine, giorni online.
    items: [
      ['Giacca di jeans vintage', 'Abbigliamento · Vinted', 35, 'stock', 'Armadio', 'jacket', 23, 0],
      ['Tastiera meccanica', 'Informatica · eBay', 65, 'pub', 'Scatola A1', 'keyboard', 35, 5],
      ['Lampada da scrivania', 'Casa · Vinted', 30, 'pub', 'Scaffale laboratorio', 'lamp', 22, 7],
      ['Console portatile', 'Videogiochi · eBay', 120, 'ship', 'Scatola A2', '', 50, 0],
      ['Auricolari wireless', 'Audio · eBay', 80, 'sold', 'Scatola A1', 'airpods', 37, 0],
    ],
  },
  features: {
    h2: 'Il tuo inventario di rivendita, finalmente in ordine.',
    p: 'Dall’annuncio al pacco spedito, StockMe tiene traccia di ogni articolo e di dove si trova.',
    items: [
      { icon: 'import', title: 'I tuoi annunci con un gesto', text: 'In Vinted o eBay, tocca Condividi e poi StockMe. Oppure copia il link e tocca «Incolla il link e importa»: l’annuncio arriva già compilato.' },
      { icon: 'locations', title: 'Posizioni', text: 'Scatola A1, armadio, scaffale del laboratorio: ogni articolo sa dove si trova. Rinomina, unisci o sposta più articoli in una volta. La posizione è facoltativa.' },
      { icon: 'status', title: 'Uno stato per ogni fase', text: 'Disponibile, pubblicato, spedito, venduto, archiviato. La scheda «Attivi» riunisce ciò che resta da vendere o consegnare, con un contatore per stato.' },
      { icon: 'gestures', title: 'Un passo, un gesto', text: 'Scorri un articolo verso sinistra per pubblicarlo, spedirlo, venderlo o archiviarlo; tienilo premuto per selezionarlo. Ogni modifica si può annullare per qualche secondo.' },
      { icon: 'camera', title: 'Foto al volo', text: 'Fotografa l’articolo dall’app o scegli un’immagine dalla tua libreria foto.' },
      { icon: 'ipad', title: 'iPhone e iPad', text: 'Su iPad, l’elenco e i dettagli dell’articolo sono affiancati. Modalità scura, testo grande e VoiceOver supportati.' },
    ],
  },
  alt: {
    listing: 'La scheda «Da un annuncio» di StockMe: il pulsante «Incolla il link e importa», sotto l’aiuto «tocca Condividi e poi StockMe»',
    add: 'Un annuncio Vinted importato in StockMe: scheda grande con foto, nome e prezzo richiesto, e posizione facoltativa',
    stock: 'L’elenco dell’inventario in StockMe: scheda Attivi, con margine e «Online da» sulle schede degli articoli',
    item: 'I dettagli di un articolo in StockMe: etichetta di stato, pulsante Registra vendita, prezzo richiesto e prezzo d’acquisto',
    finance: 'La schermata Finanze di StockMe: profitto netto, margine, confronto con il mese precedente e grafico Incassato o Profitto',
  },
  add: {
    h2: 'Aggiungi i tuoi annunci con un solo gesto.',
    p: 'Il tuo annuncio è già online: StockMe lo riprende invece di fartelo riscrivere da capo.',
    items: [
      ['Condividi, poi StockMe.', 'Dall’app o dal sito di vendita, il pulsante Condividi invia l’annuncio a StockMe e l’importazione parte subito.'],
      ['Oppure un solo pulsante.', 'Copia il link dell’annuncio e tocca «Incolla il link e importa». «Scrivi il link» resta disponibile se preferisci digitarlo.'],
      ['L’annuncio, già compilato.', 'Nome, prezzo, foto, categoria e piattaforma vengono ripresi quando l’annuncio li fornisce, in una scheda grande da controllare prima di aggiungere.'],
      ['Resta solo da riporlo.', 'Scegli una posizione, o nessuna: è facoltativa. Viene proposta l’ultima usata.'],
      ['Anche a mano.', 'Nome, prezzo, foto e quantità, con il margine stimato appena indichi prezzo d’acquisto e spese. Se lasci la schermata, quello che hai inserito ti aspetta in bozza.'],
    ],
  },
  stock: {
    h2: 'Ogni passo con un gesto, fino alla vendita.',
    p: 'L’elenco mostra prima ciò che resta da fare, e ogni articolo avanza con uno scorrimento.',
    items: [
      ['La scheda Attivi.', 'Disponibile, pubblicato o spedito: ciò che resta da vendere o consegnare viene prima. «Tutti» mostra anche le vendite e gli archiviati.'],
      ['Il margine su ogni scheda.', 'Appena il prezzo d’acquisto è noto, la scheda mostra il margine stimato, e un annuncio online indica da quanto tempo: «Online da 5&nbsp;giorni».'],
      ['Scorri per il passo successivo.', 'Pubblica, Spedisci, Vendi o Archivia, a seconda di dove si trova l’articolo. Ogni modifica si può annullare per qualche secondo.'],
      ['Dettagli che si correggono.', 'Tocca l’etichetta di stato per cambiarlo; prezzo richiesto, prezzo d’acquisto e spese si modificano dai dettagli dell’articolo.'],
      ['Gli annunci fermi.', 'StockMe individua gli articoli pubblicati da più di 30&nbsp;giorni senza vendita.'],
    ],
  },
  sales: {
    h2: 'Dalla vendita al profitto netto.',
    p: 'Registra ogni vendita al prezzo realmente incassato, con le sue spese, e scopri quanto ti resta davvero.',
    items: [
      ['Profitto netto e margine.', 'Incassato meno prezzo d’acquisto e spese. Una vendita senza prezzo d’acquisto viene segnalata invece di gonfiare il risultato in silenzio.'],
      ['Spese di vendita.', 'Spedizione, commissione: indicale quando registri la vendita e vengono detratte dal profitto.'],
      ['Il mese in corso a confronto con il precedente.', 'E un grafico per mese, dell’incassato o del profitto: tocca un mese per vedere solo le sue vendite.'],
      ['Un’analisi delle tue vendite.', 'Tempo medio di vendita, profitto per piattaforma e per categoria.'],
      ['Filtri ed esportazione CSV.', 'Periodo, piattaforma, posizione e categoria; esportazione compatibile con Excel per la tua contabilità.'],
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
        "Posizione, stato, prezzo, costo, margine, piattaforma e tempo online in colonne quando c’è spazio; tocca un’intestazione per ordinare."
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
    freeItems: ['Fino a 10 articoli, aggiunti o importati', 'Fino a 3 posizioni', 'Vendite, Finanze ed esportazione CSV', 'Backup e ripristino'],
    pro: 'Acquisto unico',
    proItems: ['Articoli illimitati, aggiunti o importati', 'Posizioni illimitate', 'Tutto ciò che offre la versione gratuita', 'Prezzo indicato nell’app, in base al tuo paese'],
  },
  faq: {
    h2: 'Domande frequenti',
    items: [
      ['StockMe è gratuita?', 'Sì, fino a 10 articoli (aggiunti a mano o importati) e 3 posizioni. StockMe Pro elimina questi limiti con un <strong>acquisto unico</strong>, senza abbonamento. Se ne hai già di più, tutto viene conservato e resta modificabile; è limitata solo l’aggiunta di nuovi articoli o posizioni. Backup, ripristino ed esportazioni restano gratuiti.'],
      ['Serve un account?', 'No. StockMe funziona senza account: apri l’app e aggiungi il tuo primo articolo.'],
      ['Come importo un annuncio?', 'Nell’app o sul sito di Vinted o eBay, tocca Condividi e poi StockMe: l’importazione parte da sola. Puoi anche copiare il link dell’annuncio e, in Aggiungi&nbsp;› Da un annuncio, toccare <em>Incolla il link e importa</em>. I dati disponibili (nome, prezzo, foto, categoria, piattaforma) vengono ripresi e li controlli prima di aggiungere. Alcuni siti a volte limitano l’accesso: l’inserimento a mano resta sempre possibile.'],
      ['StockMe è collegata a Vinted o eBay?', 'No. StockMe è un’app indipendente da questi siti; legge solo le informazioni pubbliche degli annunci che scegli di importare.'],
      ['Come viene calcolato il profitto?', 'Importo ricevuto meno prezzo d’acquisto e spese, spese di vendita comprese. Se una vendita non ha prezzo d’acquisto, viene contata a 0&nbsp;€ e StockMe lo indica sotto il profitto, così sai che la cifra è ottimistica.'],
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
