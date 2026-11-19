// Deutsche Texte. Gleiche Aussagen wie die französische Seite; Bezeichnungen wie in der App.
export default {
  langName: 'Deutsch',
  locale: 'de-DE',
  ogLocale: 'de_DE',
  suggest: 'Diese Seite gibt es auch auf Deutsch',
  close: 'Schließen',
  chooseLanguage: 'Sprache wählen',
  title: 'StockMe — Bestandsverwaltung für Wiederverkäufer, auf iPhone und iPad',
  description: 'Füge deine Inserate von Vinted oder eBay mit einer Geste hinzu und finde jeden Artikel, den du weiterverkaufst: Fotos, Lagerorte, Status, Verkäufe und Gewinn. Ohne Konto, deine Daten bleiben auf deinem Gerät.',
  ogTitle: 'StockMe — Jeder Artikel an seinem Platz',
  ogDescription: 'Dein Wiederverkaufsbestand im Griff: Inserate mit einer Geste hinzugefügt, Lagerorte, Verkäufe und Nettogewinn. Ohne Konto.',
  nav: { features: 'Funktionen', add: 'Hinzufügen', sales: 'Verkäufe', faq: 'Fragen' },
  download: 'Laden',
  downloadStore: 'Laden im App&nbsp;Store',
  iconAlt: 'StockMe-Symbol',
  hero: {
    eyebrow: 'Bestandsverwaltung für den Wiederverkauf',
    h1a: 'Jeder Artikel', h1b: 'an seinem Platz.',
    lead: 'Etwas verkauft? Finde es, ohne jede Kiste zu durchwühlen. Füge deine Inserate von Vinted oder eBay mit einer Geste hinzu, ordne deinen Bestand mit Fotos und Lagerorten und verfolge deine Verkäufe bis zum Nettogewinn.',
    meta: 'Kostenlos bis 10 Artikel · Ohne Konto · iPhone und iPad · iOS&nbsp;15.1 oder neuer',
  },
  demo: {
    aria: 'Demo: eine StockMe-Bestandsliste',
    filterAria: 'Nach Status filtern',
    undo: 'Rückgängig',
    hint: 'Probier’s aus: Wische eine Karte nach links.',
    active: 'Aktiv', all: 'Alle',
    labels: { stock: 'Auf Lager', pub: 'Inseriert', ship: 'Versendet', sold: 'Verkauft', arch: 'Archiviert' },
    steps: { pub: 'Inserieren', ship: 'Versenden', sold: 'Verkaufen', arch: 'Archivieren' },
    listed: 'Seit {n} Tagen online',
    article: 'Artikel', articles: 'Artikel', unit: '1 Einheit',
    quote: ['„', '“'],
    // Name, Kategorie · Plattform, Preis, Status, Lagerort, Foto, Marge, Tage online.
    items: [
      ['Vintage-Jeansjacke', 'Kleidung · Vinted', 35, 'stock', 'Kleiderschrank', 'jacket', 23, 0],
      ['Mechanische Tastatur', 'Computer · eBay', 65, 'pub', 'Kiste A1', 'keyboard', 35, 5],
      ['Schreibtischlampe', 'Haushalt · Vinted', 30, 'pub', 'Werkstattregal', 'lamp', 22, 7],
      ['Handheld-Konsole', 'Videospiele · eBay', 120, 'ship', 'Kiste A2', '', 50, 0],
      ['Kabellose Kopfhörer', 'Audio · eBay', 80, 'sold', 'Kiste A1', 'airpods', 37, 0],
    ],
  },
  features: {
    h2: 'Dein Wiederverkaufsbestand, endlich aufgeräumt.',
    p: 'Vom Inserat bis zum versendeten Paket behält StockMe jeden Artikel und seinen Lagerort im Blick.',
    items: [
      { icon: 'import', title: 'Inserate mit einer Geste', text: 'Tippe in Vinted oder eBay auf Teilen und dann auf StockMe. Oder kopiere den Link und tippe auf „Link einfügen und importieren“: Das Inserat kommt schon ausgefüllt an.' },
      { icon: 'locations', title: 'Lagerorte', text: 'Kiste A1, Kleiderschrank, Werkstattregal: Jeder Artikel weiß, wo er liegt. Benenne um, führe zusammen oder verschiebe mehrere Artikel auf einmal. Der Lagerort ist optional.' },
      { icon: 'status', title: 'Ein Status für jeden Schritt', text: 'Auf Lager, inseriert, versendet, verkauft, archiviert. Der Tab „Aktiv“ zeigt, was noch zu verkaufen oder zu liefern ist, mit einem Zähler pro Status.' },
      { icon: 'gestures', title: 'Ein Schritt, eine Geste', text: 'Wische einen Artikel nach links, um ihn zu inserieren, zu versenden, zu verkaufen oder zu archivieren; halte ihn gedrückt, um ihn auszuwählen. Jede Änderung lässt sich einige Sekunden lang rückgängig machen.' },
      { icon: 'camera', title: 'Fotos direkt aufnehmen', text: 'Fotografiere den Artikel direkt in der App oder wähle ein Bild aus deiner Fotomediathek.' },
      { icon: 'ipad', title: 'iPhone und iPad', text: 'Auf dem iPad stehen Liste und Artikeldetails nebeneinander. Dunkelmodus, größerer Text und VoiceOver werden unterstützt.' },
    ],
  },
  alt: {
    listing: 'Der Tab „Aus Inserat“ in StockMe: die Taste „Link einfügen und importieren“ unter dem Hinweis „auf Teilen und dann auf StockMe tippen“',
    add: 'Ein in StockMe importiertes Vinted-Inserat: große Karte mit Foto, Name und Angebotspreis, Lagerort optional',
    stock: 'Die Bestandsliste in StockMe: Tab „Aktiv“, Marge und „Seit … online“ auf den Karten',
    item: 'Die Details eines Artikels in StockMe: Statusmarke, Taste „Verkauf erfassen“, Angebotspreis und Einkaufspreis',
    finance: 'Der Bildschirm „Finanzen“ in StockMe: Nettogewinn, Marge, Vergleich mit dem Vormonat und Diagramm „Eingenommen“ oder „Gewinn“',
  },
  add: {
    h2: 'Füge deine Inserate mit einer Geste hinzu.',
    p: 'Dein Inserat ist schon online: StockMe übernimmt es, statt dich alles noch einmal tippen zu lassen.',
    items: [
      ['Teilen, dann StockMe.', 'In der App oder auf der Website der Plattform schickt die Teilen-Taste das Inserat an StockMe, und der Import startet sofort.'],
      ['Oder eine einzige Taste.', 'Kopiere den Link des Inserats und tippe auf „Link einfügen und importieren“. „Link eingeben“ bleibt da, falls du ihn lieber tippst.'],
      ['Das Inserat, schon ausgefüllt.', 'Name, Preis, Foto, Kategorie und Plattform werden übernommen, wenn das Inserat sie liefert, in einer großen Karte, die du vor dem Hinzufügen prüfst.'],
      ['Dann nur noch einräumen.', 'Wähle einen Lagerort oder keinen: Er ist optional. Der zuletzt verwendete wird vorgeschlagen.'],
      ['Auch manuell.', 'Name, Preis, Foto und Menge, dazu die geschätzte Marge, sobald du Einkaufspreis und Gebühren eingibst. Verlässt du den Bildschirm, wartet deine Eingabe als Entwurf.'],
    ],
  },
  stock: {
    h2: 'Jeder Schritt mit einer Geste, bis zum Verkauf.',
    p: 'Die Liste zeigt zuerst, was noch zu tun ist, und jeder Artikel kommt mit einem Wischen weiter.',
    items: [
      ['Der Tab „Aktiv“.', 'Auf Lager, inseriert oder versendet: Was noch zu verkaufen oder zu liefern ist, steht vorn. „Alle“ zeigt auch Verkäufe und Archiviertes.'],
      ['Die Marge auf jeder Karte.', 'Sobald der Einkaufspreis bekannt ist, zeigt die Karte die geschätzte Marge, und ein Inserat zeigt, wie lange es schon online ist: „Seit 5&nbsp;Tagen online“.'],
      ['Wischen für den nächsten Schritt.', 'Inserieren, Versenden, Verkaufen oder Archivieren, je nachdem, wo der Artikel steht. Jede Änderung lässt sich einige Sekunden lang rückgängig machen.'],
      ['Details, die sich korrigieren lassen.', 'Tippe auf die Statusmarke, um den Status zu ändern; Angebotspreis, Einkaufspreis und Gebühren bearbeitest du in den Artikeldetails.'],
      ['Inserate, die liegen bleiben.', 'StockMe erkennt Artikel, die seit über 30&nbsp;Tagen inseriert sind, ohne verkauft zu werden.'],
    ],
  },
  sales: {
    h2: 'Vom Verkauf zum Nettogewinn.',
    p: 'Erfasse jeden Verkauf zum tatsächlich erhaltenen Preis, mit seinen Gebühren, und sieh, was dir wirklich bleibt.',
    items: [
      ['Nettogewinn und Marge.', 'Eingenommen minus Einkaufspreis und Gebühren. Ein Verkauf ohne Einkaufspreis wird markiert, statt das Ergebnis stillschweigend zu schönen.'],
      ['Verkaufsgebühren.', 'Versand, Provision: Gib sie beim Erfassen des Verkaufs ein, sie werden vom Gewinn abgezogen.'],
      ['Der laufende Monat im Vergleich zum Vormonat.', 'Dazu ein Diagramm pro Monat, eingenommen oder Gewinn: Tippe auf einen Monat, um nur seine Verkäufe zu sehen.'],
      ['Eine Analyse deiner Verkäufe.', 'Durchschnittliche Verkaufsdauer, Gewinn nach Plattform und nach Kategorie.'],
      ['Filter und CSV-Export.', 'Zeitraum, Plattform, Lagerort und Kategorie; ein Export für Excel, für deine Buchhaltung.'],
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
        "Lagerort, Status, Preis, Kosten, Marge, Plattform und Online-Dauer in Spalten, sobald genug Platz ist; tippe auf eine Überschrift zum Sortieren."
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
    freeItems: ['Bis zu 10 Artikel, manuell erfasst oder importiert', 'Bis zu 3 Lagerorte', 'Verkäufe, Finanzen und CSV-Export', 'Backup und Wiederherstellung'],
    pro: 'Einmalkauf',
    proItems: ['Unbegrenzte Artikel, erfasst oder importiert', 'Unbegrenzte Lagerorte', 'Alles aus der kostenlosen Version', 'Preis in der App, je nach Land'],
  },
  faq: {
    h2: 'Häufige Fragen',
    items: [
      ['Ist StockMe kostenlos?', 'Ja, bis zu 10 Artikel (manuell erfasst oder importiert) und 3 Lagerorte. StockMe Pro hebt diese Grenzen mit einem <strong>Einmalkauf</strong> auf, ohne Abo. Hast du schon mehr, bleibt alles erhalten und bearbeitbar; nur das Hinzufügen neuer Artikel oder Lagerorte ist begrenzt. Backup, Wiederherstellung und Exporte bleiben kostenlos.'],
      ['Brauche ich ein Konto?', 'Nein. StockMe funktioniert ohne Konto: App öffnen und den ersten Artikel hinzufügen.'],
      ['Wie importiere ich ein Inserat?', 'Tippe in der App oder auf der Website von Vinted oder eBay auf Teilen und dann auf StockMe: Der Import startet von selbst. Du kannst auch den Link des Inserats kopieren und unter Hinzufügen&nbsp;› Aus Inserat auf <em>Link einfügen und importieren</em> tippen. Die verfügbaren Angaben (Name, Preis, Foto, Kategorie, Plattform) werden übernommen und du prüfst sie vor dem Hinzufügen. Manche Seiten schränken den Zugriff gelegentlich ein: Die manuelle Eingabe ist immer möglich.'],
      ['Gehört StockMe zu Vinted oder eBay?', 'Nein. StockMe ist von diesen Seiten unabhängig und liest nur die öffentlichen Angaben der Inserate, die du importierst.'],
      ['Wie wird der Gewinn berechnet?', 'Erhaltener Betrag minus Einkaufspreis und Gebühren, Verkaufsgebühren inklusive. Hat ein Verkauf keinen Einkaufspreis, zählt er mit 0&nbsp;€ und StockMe weist unter dem Gewinn darauf hin, damit du weißt, dass die Zahl optimistisch ist.'],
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
