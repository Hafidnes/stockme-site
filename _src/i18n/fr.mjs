// Textes français. Chaque affirmation a été vérifiée dans le code de l'app ;
// les libellés (statuts, boutons, réglages) reprennent ceux de l'app.
export default {
  langName: 'Français',
  locale: 'fr-FR',
  ogLocale: 'fr_FR',
  suggest: 'Cette page existe en français',
  close: 'Fermer',
  chooseLanguage: 'Choisir la langue',
  title: 'StockMe — Achat revente, stock multi-plateformes et bénéfice net (iPhone & iPad)',
  description: 'Gère ton stock multi-plateformes (Vinted, Leboncoin, eBay), tes emplacements QR, 5 devises et ton vrai bénéfice net sur iPhone et iPad. Sans compte, données locales.',
  ogTitle: 'StockMe — Achat revente, stock et bénéfice net',
  ogDescription: 'Suivi multi-plateformes, emplacements QR, widgets et bénéfice net réel sur iPhone et iPad. Gratuit pour commencer, sans compte.',
  nav: { features: 'Fonctions', add: 'Ajouter', sales: 'Ventes', faq: 'Questions' },
  download: 'Télécharger',
  downloadStore: 'Télécharger sur l’App&nbsp;Store',
  iconAlt: 'Icône de StockMe',
  hero: {
    eyebrow: 'Gestion de stock pour la revente',
    h1a: 'Chaque article', h1b: 'à sa place.',
    lead: 'Un article vendu&nbsp;? Retrouve-le sans fouiller chaque boîte. Ajoute tes annonces Vinted, Leboncoin ou eBay en un geste, range ton stock avec photos et emplacements, et suis tes ventes jusqu’au bénéfice net.',
    meta: 'Gratuit jusqu’à 10 articles · Sans compte · iPhone et iPad · iOS&nbsp;15.1 ou version ultérieure',
  },
  demo: {
    aria: 'Démonstration : une liste de stock StockMe',
    filterAria: 'Filtrer par statut',
    undo: 'Annuler',
    hint: 'Essaie&nbsp;: glisse une carte vers la gauche.',
    active: 'Actifs', all: 'Tous',
    labels: { stock: 'En stock', pub: 'Publié', ship: 'Envoyé', sold: 'Vendu', arch: 'Archivé' },
    steps: { pub: 'Publier', ship: 'Expédier', sold: 'Vendre', arch: 'Archiver' },
    listed: 'En ligne depuis {n} j',
    article: 'article', articles: 'articles', unit: '1 unité',
    quote: ['« ', ' »'],
    // Nom, catégorie · plateforme, prix affiché, statut, emplacement, photo, marge, jours en ligne.
    items: [
      ['Veste en jean vintage', 'Vêtements · Vinted', 35, 'stock', 'Dressing', 'jacket', 23, 0],
      ['Clavier mécanique', 'Informatique · Leboncoin', 65, 'pub', 'Boîte A1', 'keyboard', 35, 5],
      ['Lampe de bureau', 'Maison · Leboncoin', 30, 'pub', 'Étagère atelier', 'lamp', 22, 7],
      ['Console portable', 'Jeux vidéo · Leboncoin', 120, 'ship', 'Boîte A2', '', 50, 0],
      ['Écouteurs sans fil', 'Audio · eBay', 80, 'sold', 'Boîte A1', 'airpods', 37, 0],
    ],
  },
  features: {
    h2: 'Ton stock de revente, enfin rangé.',
    p: 'De l’annonce au colis envoyé, StockMe garde la trace de chaque article et de l’endroit où il se trouve.',
    items: [
      { icon: 'import', title: 'Tes annonces en un geste', text: 'Dans Vinted, Leboncoin ou eBay, touche Partager puis StockMe. Ou copie le lien et touche «&nbsp;Coller le lien et importer&nbsp;»&nbsp;: l’annonce arrive déjà remplie.' },
      { icon: 'locations', title: 'Des emplacements', text: 'Boîte A1, dressing, étagère de l’atelier&nbsp;: chaque article sait où il dort. Renomme, fusionne ou déplace plusieurs articles d’un coup. L’emplacement reste facultatif.' },
      { icon: 'status', title: 'Un statut pour chaque étape', text: 'En stock, publié, envoyé, vendu, archivé. L’onglet «&nbsp;Actifs&nbsp;» réunit ce qui reste à vendre ou à livrer, avec un compteur par statut.' },
      { icon: 'gestures', title: 'Une étape, un geste', text: 'Glisse un article vers la gauche pour le publier, l’expédier, le vendre ou l’archiver&nbsp;; un appui long le sélectionne. Chaque changement s’annule pendant quelques secondes.' },
      { icon: 'camera', title: 'Photos sur le vif', text: 'Prends l’article en photo depuis l’app ou choisis une image de ta photothèque.' },
      { icon: 'ipad', title: 'iPhone et iPad', text: 'Sur iPad, la liste et la fiche de l’article s’affichent côte à côte. Mode sombre, texte agrandi et VoiceOver pris en charge.' },
    ],
  },
  alt: {
    listing: 'L’onglet « Depuis une annonce » de StockMe : le bouton « Coller le lien et importer », sous l’aide « touche Partager puis StockMe »',
    add: 'Une annonce Vinted importée dans StockMe : grande carte avec photo, nom et prix affiché, emplacement facultatif',
    stock: 'La liste du stock dans StockMe : onglet Actifs, marge et « En ligne depuis » sur les cartes',
    item: 'La fiche d’un article dans StockMe : pastille de statut, bouton Enregistrer la vente, prix affiché et prix d’achat',
    finance: 'L’écran Finance de StockMe : bénéfice net, marge, comparaison avec le mois précédent et graphique Encaissé ou Bénéfice',
  },
  add: {
    h2: 'Ajoute tes annonces en un geste.',
    p: 'Ton annonce est déjà en ligne&nbsp;: StockMe la reprend au lieu de te faire tout ressaisir.',
    items: [
      ['Partager, puis StockMe.', 'Depuis l’app ou le site de vente, le bouton Partager envoie l’annonce à StockMe et l’import démarre aussitôt.'],
      ['Ou un seul bouton.', 'Copie le lien de l’annonce et touche «&nbsp;Coller le lien et importer&nbsp;». «&nbsp;Saisir le lien&nbsp;» reste là si tu préfères le taper.'],
      ['L’annonce, déjà remplie.', 'Nom, prix, photo, catégorie et plateforme sont repris quand l’annonce les fournit, dans une grande carte à vérifier avant d’ajouter.'],
      ['Il ne reste qu’à ranger.', 'Choisis un emplacement, ou aucun&nbsp;: il est facultatif. Le dernier utilisé est proposé.'],
      ['À la main aussi.', 'Nom, prix, photo, quantité, et la marge estimée dès que tu indiques prix d’achat et frais. Si tu quittes l’écran, ta saisie t’attend en brouillon.'],
    ],
  },
  stock: {
    h2: 'Chaque étape d’un geste, jusqu’à la vente.',
    p: 'La liste montre d’abord ce qui reste à faire, et chaque article avance d’un glissement.',
    items: [
      ['L’onglet Actifs.', 'En stock, publié ou envoyé&nbsp;: ce qui reste à vendre ou à livrer passe en premier. «&nbsp;Tous&nbsp;» montre aussi les ventes et les archives.'],
      ['La marge sur chaque carte.', 'Dès que le prix d’achat est connu, la carte affiche la marge estimée, et une annonce en ligne indique depuis quand&nbsp;: «&nbsp;En ligne depuis 5&nbsp;j&nbsp;».'],
      ['Glisse pour l’étape suivante.', 'Publier, Expédier, Vendre ou Archiver, selon où en est l’article. Chaque changement s’annule pendant quelques secondes.'],
      ['Une fiche qui se corrige.', 'Touche la pastille de statut pour le changer&nbsp;; prix affiché, prix d’achat et frais se modifient depuis la fiche.'],
      ['Les annonces qui dorment.', 'StockMe repère les articles publiés depuis plus de 30&nbsp;jours sans vente.'],
    ],
  },
  sales: {
    h2: 'De la vente au bénéfice net.',
    p: 'Enregistre chaque vente au prix réellement encaissé, avec ses frais, et vois ce qu’il te reste vraiment.',
    items: [
      ['Le bénéfice net et la marge.', 'Encaissé moins prix d’achat et frais. Une vente sans prix d’achat est signalée au lieu de gonfler le résultat en silence.'],
      ['Les frais de vente.', 'Port, commission&nbsp;: indique-les en enregistrant la vente, ils sont déduits du bénéfice.'],
      ['Le mois en cours face au précédent.', 'Et un graphique par mois, en encaissé ou en bénéfice&nbsp;: touche un mois pour n’afficher que ses ventes.'],
      ['Une analyse de tes ventes.', 'Délai moyen de vente, bénéfice par plateforme et par catégorie.'],
      ['Des filtres et un export CSV.', 'Période, plateforme, emplacement, catégorie&nbsp;; export compatible avec Excel pour ta comptabilité.'],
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
        "Emplacement, statut, prix, coût, marge, plateforme et ancienneté en ligne en colonnes dès que la place le permet&nbsp;; touche un en-tête pour trier."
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
      { icon: 'shield', title: 'Statistiques facultatives', text: 'Les statistiques d’usage sont désactivées par défaut (activables dans Réglages). Seuls des diagnostics techniques minimaux sans données personnelles tournent par défaut pour corriger les pannes.' },
    ],
  },
  plans: {
    h2: 'Gratuit pour commencer. Un seul achat pour aller plus loin.',
    p: 'StockMe Pro s’achète une fois, sans abonnement ni renouvellement automatique.',
    free: 'Gratuit',
    freeItems: ['Jusqu’à 10 articles, ajoutés ou importés', 'Jusqu’à 3 emplacements', 'Ventes, Finance et export CSV', 'Sauvegarde et restauration'],
    pro: 'Achat unique',
    proItems: ['Articles illimités, ajoutés ou importés', 'Emplacements illimités', 'Tout ce qu’offre la version gratuite', 'Prix affiché dans l’app, selon ton pays'],
  },
  faq: {
    h2: 'Questions fréquentes',
    items: [
      ['StockMe est-elle gratuite&nbsp;?', 'Oui, jusqu’à 10 articles (ajoutés à la main ou importés) et 3 emplacements. StockMe Pro lève ces limites en un <strong>achat unique</strong>, sans abonnement. Si tu en as déjà davantage, tout est conservé et reste modifiable&nbsp;: seul l’ajout de nouveaux articles ou emplacements est limité. La sauvegarde, la restauration et les exports restent gratuits.'],
      ['Faut-il créer un compte&nbsp;?', 'Non. StockMe fonctionne sans compte&nbsp;: tu ouvres l’app et tu ajoutes ton premier article.'],
      ['Comment importer une annonce&nbsp;?', 'Dans l’app ou le site Vinted, Leboncoin ou eBay, touche Partager puis StockMe&nbsp;: l’import démarre tout seul. Tu peux aussi copier le lien de l’annonce puis, dans Ajouter&nbsp;› Depuis une annonce, toucher <em>Coller le lien et importer</em>. Les informations disponibles (nom, prix, photo, catégorie, plateforme) sont reprises et tu les vérifies avant d’ajouter. Certains sites limitent parfois l’accès&nbsp;: la saisie à la main reste toujours possible.'],
      ['StockMe est-elle liée à Vinted, Leboncoin ou eBay&nbsp;?', 'Non. StockMe est une app indépendante de ces sites&nbsp;; elle lit seulement les informations publiques des annonces que tu choisis d’importer.'],
      ['Comment est calculé le bénéfice&nbsp;?', 'Montant encaissé moins prix d’achat et frais, frais de vente compris. Si une vente n’a pas de prix d’achat, elle est comptée à 0&nbsp;€ et StockMe l’indique sous le bénéfice, pour que tu saches que le chiffre est optimiste.'],
      ['J’ai changé d’iPhone, comment récupérer mon stock&nbsp;?', 'Sur l’ancien appareil, ouvre Réglages&nbsp;› Données&nbsp;› <em>Exporter une sauvegarde</em>, puis sur le nouveau, <em>Restaurer une sauvegarde</em>. Pour StockMe Pro, touche <em>Restaurer mes achats</em> avec le même compte App&nbsp;Store.'],
      ['Est-ce que mes données partent quelque part&nbsp;?', 'Ton inventaire reste sur ton appareil&nbsp;: StockMe ne l’envoie à aucun serveur. Les statistiques d’usage (PostHog, UE) sont désactivées par défaut et activables dans Réglages. Des diagnostics techniques minimaux d’erreur (Sentry, UE, sans identifiant ni IP conservée) sont actifs par défaut pour détecter les pannes, sans jamais envoyer tes articles, tes photos ou tes notes. Le détail est dans la <a href="{privacy}">politique de confidentialité</a>.'],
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
