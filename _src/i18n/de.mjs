// Deutsche Texte. Gleiche Aussagen wie die französische Seite; Bezeichnungen wie in der App.
export default {
  langName: 'Deutsch',
  locale: 'de-DE',
  ogLocale: 'de_DE',
  suggest: 'Diese Seite gibt es auch auf Deutsch',
  close: 'Schließen',
  chooseLanguage: 'Sprache wählen',
  title: 'StockMe — Bestandsverwaltung für Wiederverkäufer, auf iPhone und iPad',
  description: 'Finde jeden Artikel, den du weiterverkaufst: Fotos, Lagerorte, Status und Verkäufe. Importiere deine Inserate von Vinted, Leboncoin oder eBay. Ohne Konto, deine Daten bleiben auf deinem Gerät.',
  ogTitle: 'StockMe — Jeder Artikel an seinem Platz',
  ogDescription: 'Dein Wiederverkaufsbestand im Griff: Lagerorte, importierte Inserate, Verkäufe und Gewinn. Ohne Konto.',
  nav: { features: 'Funktionen', sales: 'Verkäufe', faq: 'Fragen' },
  download: 'Laden',
  downloadStore: 'Laden im App&nbsp;Store',
  iconAlt: 'StockMe-Symbol',
  hero: {
    eyebrow: 'Bestandsverwaltung für den Wiederverkauf',
    h1a: 'Jeder Artikel', h1b: 'an seinem Platz.',
    lead: 'Etwas verkauft? Finde es, ohne jede Kiste zu durchwühlen. StockMe ordnet deinen Wiederverkaufsbestand mit Fotos und Lagerorten, importiert deine Inserate von Vinted, Leboncoin oder eBay und verfolgt deine Verkäufe bis zum Gewinn.',
    meta: 'Kostenlos bis 15 Artikel · Ohne Konto · iPhone und iPad · iOS&nbsp;15.1 oder neuer',
  },
  demo: {
    aria: 'Demo: eine StockMe-Bestandsliste',
    filterAria: 'Nach Status filtern',
    undo: 'Rückgängig',
    hint: 'Probier’s aus: Tippe auf einen Status oder eine Taste.',
    all: 'Alle',
    labels: { stock: 'Auf Lager', pub: 'Veröffentlicht', ship: 'Versendet', sold: 'Verkauft' },
    publish: 'Inserieren', sold: 'Verkauft', alreadySold: 'Bereits verkauft',
    article: 'Artikel', articles: 'Artikel', unit: '1 Einheit',
    quote: ['„', '“'],
    items: [
      ['Mechanische Tastatur', 'Computer · Leboncoin', 65, 'pub', 'Kiste A1', 'keyboard'],
      ['Vintage-Jeansjacke', 'Kleidung · Vinted', 35, 'stock', 'Kleiderschrank', 'jacket'],
      ['Schreibtischlampe', 'Haushalt · Leboncoin', 30, 'pub', 'Werkstattregal', 'lamp'],
      ['Kabellose Kopfhörer', 'Audio · eBay', 80, 'sold', 'Kiste A1', 'airpods'],
      ['Handheld-Konsole', 'Videospiele · Leboncoin', 120, 'ship', 'Kiste A2', ''],
    ],
  },
  features: {
    h2: 'Dein Wiederverkaufsbestand, endlich aufgeräumt.',
    p: 'Vom Karton bis zum versendeten Paket behält StockMe jeden Artikel und seinen Lagerort im Blick.',
    items: [
      { icon: 'locations', title: 'Lagerorte', text: 'Kiste A1, Kleiderschrank, Werkstattregal: Jeder Artikel weiß, wo er liegt. Benenne um, führe zusammen oder verschiebe mehrere Artikel auf einmal.' },
      { icon: 'import', title: 'Importierte Inserate', text: 'Füge den Link eines Inserats von Vinted, Leboncoin oder eBay ein oder teile es mit StockMe: Die verfügbaren Angaben werden übernommen, du prüfst sie vor dem Hinzufügen.' },
      { icon: 'camera', title: 'Fotos direkt aufnehmen', text: 'Fotografiere den Artikel direkt in der App oder wähle ein Bild aus deiner Fotomediathek.' },
      { icon: 'status', title: 'Ein Status für jeden Schritt', text: 'Auf Lager, veröffentlicht, versendet, verkauft, archiviert: Tabs mit Zählern zeigen, wo jeder Artikel steht.' },
      { icon: 'gestures', title: 'Schnelle Gesten', text: 'Wische eine Karte zum Archivieren, halte gedrückt, um mehrere auszuwählen. Jede Statusänderung lässt sich mit einem Tippen rückgängig machen.' },
      { icon: 'ipad', title: 'iPhone und iPad', text: 'Auf dem iPad stehen Liste und Artikeldetails nebeneinander. Dunkelmodus, größerer Text und VoiceOver werden unterstützt.' },
    ],
  },
  alt: {
    finance: 'Der Bildschirm „Finanzen“ in StockMe: erhaltener Betrag, Gewinn und Einnahmen pro Monat',
    stock: 'Die Bestandsliste in StockMe mit Status-Tabs und Artikelkarten',
    add: 'Der Bildschirm „Hinzufügen“ in StockMe im Modus „Manuell“, mit Kamera',
    item: 'Die Details eines Artikels in StockMe: Foto, Preise und geschätzte Marge',
  },
  sales: {
    h2: 'Vom Inserat zum Verkauf, bis zum Gewinn.',
    p: 'Erfasse jeden Verkauf zum tatsächlich eingenommenen Preis und sieh, was dir wirklich bleibt.',
    items: [
      ['Erhaltener Betrag und Gewinn.', 'Erhaltener Betrag minus Einkaufspreis und Gebühren. Ein Verkauf ohne Einkaufspreis wird markiert, statt das Ergebnis stillschweigend zu schönen.'],
      ['Ein Diagramm pro Monat.', 'Tippe auf einen Monat, um nur seine Verkäufe zu sehen.'],
      ['Nützliche Filter.', 'Zeitraum, Plattform, Lagerort und Kategorie, mit einem Kalender für die Daten.'],
      ['CSV-Export.', 'Kompatibel mit Excel, für deine Buchhaltung.'],
      ['Inserate, die liegen bleiben.', 'StockMe erkennt Artikel, die seit über 30&nbsp;Tagen veröffentlicht sind, ohne verkauft zu werden.'],
    ],
  },
  add: {
    h2: 'Einen Artikel hinzuzufügen dauert Sekunden.',
    p: 'Aus einem Inserat oder manuell, wie du willst: StockMe merkt sich deine Arbeitsweise.',
    items: [
      ['Aus einem Inserat.', 'Ein Link oder die Teilen-Taste in Safari oder der App der Plattform: Verfügbarer Name, Preis und Foto werden übernommen.'],
      ['Manuell.', 'Name, Preis, Foto, Lagerort, Menge. Der zuletzt verwendete Lagerort wird vorgeschlagen.'],
      ['Eine geschätzte Marge.', 'Gib Einkaufspreis und Gebühren ein, um die Marge schon vor dem Verkauf zu sehen.'],
      ['Entwurf bleibt erhalten.', 'Verlässt du den Bildschirm, wartet deine Eingabe auf dich.'],
    ],
  },
  ipad: {
    "h2": "Auf dem iPad passt alles auf einen Bildschirm.",
    p: "StockMe nutzt den großen Bildschirm, statt die iPhone-Version einfach zu vergrößern.",
    altStock: "StockMe auf dem iPad: links die Bestandstabelle, rechts die Details der mechanischen Tastatur",
    altFinance: "StockMe auf dem iPad: links die Zahlen unter „Finanzen“, rechts die erfassten Verkäufe",
    items: [
      [
        "Liste und Details nebeneinander.",
        "Tippe auf einen Artikel: Seine Details öffnen sich rechts, ohne die Liste zu verlassen."
      ],
      [
        "Eine übersichtliche Tabelle.",
        "Lagerort, Status und Preis in Spalten, sobald genug Platz ist."
      ],
      [
        "Finanzen in zwei Bereichen.",
        "Zahlen und Diagramm auf der einen, erfasste Verkäufe auf der anderen Seite."
      ],
      [
        "Hinzufügen mit Prüfung.",
        "Links die Eingabe, rechts die Zusammenfassung des Artikels vor dem Hinzufügen."
      ]
    ]
  },
  privacy: {
    h2: 'Dein Bestand bleibt deiner.',
    p: 'Kein Konto, keine Werbung, kein Bestandsserver.',
    items: [
      { icon: 'device', title: 'Auf deinem Gerät', text: 'Artikel, Fotos, Lagerorte und Verlauf bleiben im privaten Speicher der App, auf deinem iPhone oder iPad.' },
      { icon: 'backup', title: 'Vollständiges Backup', text: 'Exportiere ein Backup inklusive Fotos und stelle es auf einem anderen Gerät wieder her. Vor jeder Wiederherstellung wird eine Notfallkopie erstellt.' },
      { icon: 'shield', title: 'Optionale Statistiken', text: 'Das Teilen von Nutzungsstatistiken und Fehlerberichten ist standardmäßig deaktiviert. StockMe fragt dich einmal, und du kannst es in den Einstellungen jederzeit ändern.' },
    ],
  },
  plans: {
    h2: 'Kostenlos starten. Ein einziger Kauf für mehr.',
    p: 'StockMe Pro kaufst du einmal, ohne Abo und ohne automatische Verlängerung.',
    free: 'Kostenlos',
    freeItems: ['Bis zu 15 Artikel', 'Bis zu 5 Lagerorte', 'Bis zu 10 importierte Inserate', 'Verkäufe, Finanzen und CSV-Export', 'Backup und Wiederherstellung'],
    pro: 'Einmalkauf',
    proItems: ['Unbegrenzte Artikel', 'Unbegrenzte Lagerorte', 'Unbegrenzte importierte Inserate', 'Alles aus der kostenlosen Version', 'Preis in der App, je nach Land'],
  },
  faq: {
    h2: 'Häufige Fragen',
    items: [
      ['Ist StockMe kostenlos?', 'Ja, bis zu 15 Artikel, 5 Lagerorte und 10 importierte Inserate. StockMe Pro hebt diese Grenzen mit einem <strong>Einmalkauf</strong> auf, ohne Abo. Backup, Wiederherstellung und Exporte bleiben kostenlos.'],
      ['Brauche ich ein Konto?', 'Nein. StockMe funktioniert ohne Konto: App öffnen und den ersten Artikel hinzufügen.'],
      ['Wie importiere ich ein Inserat?', 'Füge unter „Hinzufügen“ den Link des Inserats ein und tippe auf <em>Importieren</em>, oder nutze die Teilen-Taste auf der Website oder in der App von Vinted, Leboncoin oder eBay und wähle StockMe. Die verfügbaren Angaben werden übernommen und du prüfst sie vor dem Hinzufügen. Manche Seiten schränken den Zugriff gelegentlich ein: Die manuelle Eingabe ist immer möglich.'],
      ['Gehört StockMe zu Vinted, Leboncoin oder eBay?', 'Nein. StockMe ist von diesen Seiten unabhängig und liest nur die öffentlichen Angaben der Inserate, die du importierst.'],
      ['Wie wird der Gewinn berechnet?', 'Erhaltener Betrag minus Einkaufspreis und Gebühren. Hat ein Verkauf keinen Einkaufspreis, zählt er mit 0&nbsp;€ und StockMe weist unter dem Gewinn darauf hin, damit du weißt, dass die Zahl optimistisch ist.'],
      ['Ich habe ein neues iPhone. Wie bekomme ich meinen Bestand zurück?', 'Öffne auf dem alten Gerät Einstellungen&nbsp;› Daten&nbsp;› <em>Backup exportieren</em>, dann auf dem neuen <em>Backup wiederherstellen</em>. Für StockMe Pro tippe mit demselben App-Store-Account auf <em>Käufe wiederherstellen</em>.'],
      ['Werden meine Daten irgendwohin gesendet?', 'Dein Bestand bleibt auf deinem Gerät: StockMe sendet ihn an keinen Server. Wenn du zustimmst (standardmäßig aus), werden reduzierte Nutzungsstatistiken und Fehlerberichte an Dienste mit Hosting in der Europäischen Union gesendet, niemals deine Artikel, Fotos oder Notizen. Details und Anbieter stehen in der <a href="{privacy}">Datenschutzerklärung</a>.'],
      ['In welchen Sprachen gibt es StockMe?', 'Auf Deutsch, Französisch, Englisch, Spanisch, Italienisch und Portugiesisch.'],
    ],
  },
  help: {
    h2: 'Brauchst du Hilfe?',
    ps: [
      'Schreib mir an <a href="mailto:abdelhafid.younes@gmail.com?subject=StockMe%20Support">abdelhafid.younes@gmail.com</a>. Ich antworte innerhalb von 48&nbsp;Werktagsstunden.',
      'Damit es schneller geht, nenne deine iOS-Version, dein iPhone- oder iPad-Modell und was du gerade gemacht hast. Bei einem Import gib die Website des Inserats an.',
      'StockMe wird von Abdelhafid Younes entwickelt, einem unabhängigen Entwickler in Frankreich.',
    ],
  },
  closing: { h2a: 'Dein Bestand', h2b: 'beginnt hier.', p: 'Füge deinen ersten Artikel in unter einer Minute hinzu, ohne Konto.' },
  footer: { privacy: 'Datenschutzerklärung', contact: 'Kontakt' },
};
