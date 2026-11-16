// Textes français. Chaque affirmation a été vérifiée dans le code de l'app ;
// les libellés (statuts, boutons, réglages) reprennent ceux de l'app.
export default {
  langName: 'Français',
  locale: 'fr-FR',
  ogLocale: 'fr_FR',
  suggest: 'Cette page existe en français',
  close: 'Fermer',
  chooseLanguage: 'Choisir la langue',
  title: 'StockMe — Gestion de stock pour revendeurs, sur iPhone et iPad',
  description: 'Retrouve chaque article que tu revends : photos, emplacements, statuts et ventes. Importe tes annonces Vinted, Leboncoin ou eBay. Sans compte, tes données restent sur ton appareil.',
  ogTitle: 'StockMe — Chaque article à sa place',
  ogDescription: 'Ton stock de revente organisé : emplacements, annonces importées, ventes et bénéfice. Sans compte.',
  nav: { features: 'Fonctions', sales: 'Ventes', faq: 'Questions' },
  download: 'Télécharger',
  downloadStore: 'Télécharger sur l’App&nbsp;Store',
  iconAlt: 'Icône de StockMe',
  hero: {
    eyebrow: 'Gestion de stock pour la revente',
    h1a: 'Chaque article', h1b: 'à sa place.',
    lead: 'Un article vendu&nbsp;? Retrouve-le sans fouiller chaque boîte. StockMe range ton stock de revente avec photos et emplacements, importe tes annonces Vinted, Leboncoin ou eBay, et suit tes ventes jusqu’au bénéfice.',
    meta: 'Gratuit jusqu’à 15 articles · Sans compte · iPhone et iPad · iOS&nbsp;15.1 ou version ultérieure',
  },
  demo: {
    aria: 'Démonstration : une liste de stock StockMe',
    filterAria: 'Filtrer par statut',
    undo: 'Annuler',
    hint: 'Essaie&nbsp;: touche un statut ou un bouton.',
    all: 'Tous',
    labels: { stock: 'En stock', pub: 'Publié', ship: 'Envoyé', sold: 'Vendu' },
    publish: 'Publier', sold: 'Vendu', alreadySold: 'Déjà vendu',
    article: 'article', articles: 'articles', unit: '1 unité',
    quote: ['« ', ' »'],
    items: [
      ['Clavier mécanique', 'Informatique · Leboncoin', 65, 'pub', 'Boîte A1', 'keyboard'],
      ['Veste en jean vintage', 'Vêtements · Vinted', 35, 'stock', 'Dressing', 'jacket'],
      ['Lampe de bureau', 'Maison · Leboncoin', 30, 'pub', 'Étagère atelier', 'lamp'],
      ['Écouteurs sans fil', 'Audio · eBay', 80, 'sold', 'Boîte A1', 'airpods'],
      ['Console portable', 'Jeux vidéo · Leboncoin', 120, 'ship', 'Boîte A2', ''],
    ],
  },
  features: {
    h2: 'Ton stock de revente, enfin rangé.',
    p: 'Du carton au colis envoyé, StockMe garde la trace de chaque article et de l’endroit où il se trouve.',
    items: [
      { icon: 'locations', title: 'Des emplacements', text: 'Boîte A1, dressing, étagère de l’atelier&nbsp;: chaque article sait où il dort. Renomme, fusionne ou déplace plusieurs articles d’un coup.' },
      { icon: 'import', title: 'Annonces importées', text: 'Colle le lien d’une annonce Vinted, Leboncoin ou eBay, ou partage-la vers StockMe&nbsp;: les informations disponibles sont reprises, tu vérifies avant d’ajouter.' },
      { icon: 'camera', title: 'Photos sur le vif', text: 'Prends l’article en photo depuis l’app ou choisis une image de ta photothèque.' },
      { icon: 'status', title: 'Un statut pour chaque étape', text: 'En stock, publié, envoyé, vendu, archivé&nbsp;: des onglets avec compteurs pour voir où en est chaque article.' },
      { icon: 'gestures', title: 'Des gestes rapides', text: 'Glisse une carte pour l’archiver, appuie longuement pour en sélectionner plusieurs. Chaque changement de statut s’annule en un geste.' },
      { icon: 'ipad', title: 'iPhone et iPad', text: 'Sur iPad, la liste et la fiche de l’article s’affichent côte à côte. Mode sombre, texte agrandi et VoiceOver pris en charge.' },
    ],
  },
  alt: {
    finance: 'L’écran Finance de StockMe : montant encaissé, bénéfice et encaissements par mois',
    stock: 'La liste du stock dans StockMe, avec onglets de statut et cartes d’articles',
    add: 'L’écran Ajouter de StockMe en mode « À la main », avec prise de photo',
    item: 'La fiche d’un article dans StockMe : photo, prix et marge estimée',
  },
  sales: {
    h2: 'De l’annonce à la vente, jusqu’au bénéfice.',
    p: 'Enregistre chaque vente au prix réellement encaissé, et vois ce qu’il te reste vraiment.',
    items: [
      ['Le montant encaissé et le bénéfice.', 'Encaissé moins prix d’achat et frais. Une vente sans prix d’achat est signalée au lieu de gonfler le résultat en silence.'],
      ['Un graphique par mois.', 'Touche un mois pour n’afficher que ses ventes.'],
      ['Des filtres utiles.', 'Période, plateforme, emplacement, catégorie, avec un calendrier pour les dates.'],
      ['Un export CSV.', 'Compatible avec Excel, pour ta comptabilité.'],
      ['Les annonces qui dorment.', 'StockMe repère les articles publiés depuis plus de 30&nbsp;jours sans vente.'],
    ],
  },
  add: {
    h2: 'Ajouter un article prend quelques secondes.',
    p: 'Depuis une annonce ou à la main, au choix&nbsp;: StockMe retient ta façon de faire.',
    items: [
      ['Depuis une annonce.', 'Un lien, ou le bouton Partager de Safari ou de l’app du site&nbsp;: nom, prix et photo disponibles sont repris.'],
      ['À la main.', 'Nom, prix, photo, emplacement, quantité. Le dernier emplacement utilisé est proposé.'],
      ['Une marge estimée.', 'Indique ton prix d’achat et tes frais pour voir la marge avant même de vendre.'],
      ['Un brouillon gardé.', 'Si tu quittes l’écran, ta saisie t’attend au retour.'],
    ],
  },
  ipad: {
    "h2": "Sur iPad, tout tient sur un écran.",
    p: "StockMe tire parti du grand écran au lieu d’agrandir la version iPhone.",
    altStock: "StockMe sur iPad : le tableau du stock à gauche, la fiche du clavier mécanique à droite",
    altFinance: "StockMe sur iPad : les chiffres de Finance à gauche, les ventes enregistrées à droite",
    items: [
      [
        "La liste et la fiche côte à côte.",
        "Touche un article&nbsp;: sa fiche s’ouvre à droite, sans quitter la liste."
      ],
      [
        "Un tableau lisible.",
        "Emplacement, statut et prix en colonnes dès que la place le permet."
      ],
      [
        "Finance en deux volets.",
        "Les chiffres et le graphique d’un côté, les ventes enregistrées de l’autre."
      ],
      [
        "Ajouter avec vérification.",
        "La saisie à gauche, le résumé de l’article à droite avant d’ajouter."
      ]
    ]
  },
  privacy: {
    h2: 'Ton stock reste à toi.',
    p: 'Pas de compte à créer, pas de publicité, pas de serveur d’inventaire.',
    items: [
      { icon: 'device', title: 'Sur ton appareil', text: 'Articles, photos, emplacements et historique restent dans l’espace privé de l’app, sur ton iPhone ou ton iPad.' },
      { icon: 'backup', title: 'Sauvegarde complète', text: 'Exporte une sauvegarde qui contient aussi tes photos, et restaure-la sur un autre appareil. Une copie de secours est créée avant chaque restauration.' },
      { icon: 'shield', title: 'Statistiques facultatives', text: 'Le partage de statistiques d’usage et de rapports d’erreur est désactivé par défaut. StockMe te pose la question une fois, et tu peux changer d’avis dans Réglages.' },
    ],
  },
  plans: {
    h2: 'Gratuit pour commencer. Un seul achat pour aller plus loin.',
    p: 'StockMe Pro s’achète une fois, sans abonnement ni renouvellement automatique.',
    free: 'Gratuit',
    freeItems: ['Jusqu’à 15 articles', 'Jusqu’à 5 emplacements', 'Jusqu’à 10 annonces importées', 'Ventes, Finance et export CSV', 'Sauvegarde et restauration'],
    pro: 'Achat unique',
    proItems: ['Articles illimités', 'Emplacements illimités', 'Annonces importées illimitées', 'Tout ce qu’offre la version gratuite', 'Prix affiché dans l’app, selon ton pays'],
  },
  faq: {
    h2: 'Questions fréquentes',
    items: [
      ['StockMe est-elle gratuite&nbsp;?', 'Oui, jusqu’à 15 articles, 5 emplacements et 10 annonces importées. StockMe Pro lève ces limites en un <strong>achat unique</strong>, sans abonnement. La sauvegarde, la restauration et les exports restent gratuits.'],
      ['Faut-il créer un compte&nbsp;?', 'Non. StockMe fonctionne sans compte&nbsp;: tu ouvres l’app et tu ajoutes ton premier article.'],
      ['Comment importer une annonce&nbsp;?', 'Dans Ajouter, colle le lien de l’annonce et touche <em>Importer</em>, ou utilise le bouton Partager depuis le site ou l’app Vinted, Leboncoin ou eBay et choisis StockMe. Les informations disponibles sont reprises et tu les vérifies avant d’ajouter. Certains sites limitent parfois l’accès&nbsp;: la saisie à la main reste toujours possible.'],
      ['StockMe est-elle liée à Vinted, Leboncoin ou eBay&nbsp;?', 'Non. StockMe est une app indépendante de ces sites&nbsp;; elle lit seulement les informations publiques des annonces que tu choisis d’importer.'],
      ['Comment est calculé le bénéfice&nbsp;?', 'Montant encaissé moins prix d’achat et frais. Si une vente n’a pas de prix d’achat, elle est comptée à 0&nbsp;€ et StockMe l’indique sous le bénéfice, pour que tu saches que le chiffre est optimiste.'],
      ['J’ai changé d’iPhone, comment récupérer mon stock&nbsp;?', 'Sur l’ancien appareil, ouvre Réglages&nbsp;› Données&nbsp;› <em>Exporter une sauvegarde</em>, puis sur le nouveau, <em>Restaurer une sauvegarde</em>. Pour StockMe Pro, touche <em>Restaurer mes achats</em> avec le même compte App&nbsp;Store.'],
      ['Est-ce que mes données partent quelque part&nbsp;?', 'Ton inventaire reste sur ton appareil&nbsp;: StockMe ne l’envoie à aucun serveur. Si tu l’acceptes (c’est désactivé par défaut), des statistiques d’usage et des rapports d’erreur réduits sont envoyés à des services hébergés dans l’Union européenne, jamais tes articles, tes photos ou tes notes. Le détail et les prestataires sont dans la <a href="{privacy}">politique de confidentialité</a>.'],
      ['Dans quelles langues StockMe est-elle disponible&nbsp;?', 'En français, anglais, espagnol, italien, allemand et portugais.'],
    ],
  },
  help: {
    h2: 'Besoin d’aide&nbsp;?',
    ps: [
      'Écris-moi à <a href="mailto:abdelhafid.younes@gmail.com?subject=Support%20StockMe">abdelhafid.younes@gmail.com</a>. Je réponds sous 48&nbsp;heures ouvrées.',
      'Pour aller plus vite, précise ta version d’iOS, ton modèle d’iPhone ou d’iPad et ce que tu faisais au moment du problème. Pour un import, indique le site de l’annonce.',
      'StockMe est développée par Abdelhafid Younes, développeur indépendant, en France.',
    ],
  },
  closing: { h2a: 'Ton stock', h2b: 'commence ici.', p: 'Ajoute ton premier article en moins d’une minute, sans créer de compte.' },
  footer: { privacy: 'Politique de confidentialité', contact: 'Contact' },
};
