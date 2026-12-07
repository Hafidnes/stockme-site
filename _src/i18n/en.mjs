// English copy. Same claims as the French page; labels match the app's English UI.
export default {
  langName: 'English',
  locale: 'en-GB',
  ogLocale: 'en_GB',
  suggest: 'This page is available in English',
  close: 'Close',
  chooseLanguage: 'Choose language',
  title: 'StockMe — Reseller Inventory, Cross-Listing & Net Profit Tracker (iPhone & iPad)',
  description: 'Track cross-listed resale stock across Vinted, eBay, Depop and Poshmark, QR storage boxes, 5 currencies and real net profit on iPhone and iPad. No account needed.',
  ogTitle: 'StockMe — Reseller Inventory & Net Profit Tracker',
  ogDescription: 'Cross-list without double sales, track real net profit, QR bins and widgets on iPhone and iPad. Free to try, no account required.',
  nav: { features: 'Features', add: 'Add', sales: 'Sales', faq: 'FAQ' },
  download: 'Download',
  downloadStore: 'Download on the App&nbsp;Store',
  iconAlt: 'StockMe icon',
  hero: {
    eyebrow: 'Inventory for resellers',
    h1a: 'A place for', h1b: 'every item.',
    lead: 'Just sold something? Find it without digging through every box. Add your Vinted, Leboncoin or eBay listings in one step, organise your stock with photos and locations, and track your sales all the way to net profit.',
    meta: 'Free for up to 10 items · No account · iPhone and iPad · iOS&nbsp;15.1 or later',
  },
  demo: {
    aria: 'Demo: a StockMe inventory list',
    filterAria: 'Filter by status',
    undo: 'Undo',
    hint: 'Try it: swipe a card to the left.',
    active: 'Active', all: 'All',
    labels: { stock: 'In stock', pub: 'Published', ship: 'Shipped', sold: 'Sold', arch: 'Archived' },
    steps: { pub: 'Publish', ship: 'Ship', sold: 'Sell', arch: 'Archive' },
    listed: 'Listed for {n} days',
    article: 'item', articles: 'items', unit: '1 unit',
    quote: ['“', '”'],
    // Name, category · platform, asking price, status, location, photo, margin, days listed.
    items: [
      ['Vintage denim jacket', 'Clothing · Vinted', 35, 'stock', 'Wardrobe', 'jacket', 23, 0],
      ['Mechanical keyboard', 'Computers · Leboncoin', 65, 'pub', 'Box A1', 'keyboard', 35, 5],
      ['Desk lamp', 'Home · Leboncoin', 30, 'pub', 'Workshop shelf', 'lamp', 22, 7],
      ['Handheld console', 'Video games · Leboncoin', 120, 'ship', 'Box A2', '', 50, 0],
      ['Wireless earbuds', 'Audio · eBay', 80, 'sold', 'Box A1', 'airpods', 37, 0],
    ],
  },
  features: {
    h2: 'Your resale stock, finally sorted.',
    p: 'From the listing to the shipped parcel, StockMe keeps track of every item and where it is.',
    items: [
      { icon: 'import', title: 'Listings in one step', text: 'In Vinted, Leboncoin or eBay, tap Share then StockMe. Or copy the link and tap “Paste link and import”: the listing arrives already filled in.' },
      { icon: 'locations', title: 'Locations', text: 'Box A1, the wardrobe, the workshop shelf: every item knows where it lives. Rename, merge or move several items at once. Locations are optional.' },
      { icon: 'status', title: 'A status for every step', text: 'In stock, published, shipped, sold, archived. The “Active” tab gathers what’s still to sell or deliver, with a counter for each status.' },
      { icon: 'gestures', title: 'One step, one swipe', text: 'Swipe an item left to list, ship, sell or archive it; touch and hold to select it. Each change can be undone for a few seconds.' },
      { icon: 'camera', title: 'Photos on the spot', text: 'Take a photo of the item from within the app, or pick one from your photo library.' },
      { icon: 'ipad', title: 'iPhone and iPad', text: 'On iPad, the list and the item details sit side by side. Dark Mode, larger text and VoiceOver are supported.' },
    ],
  },
  alt: {
    listing: 'StockMe’s “From a listing” tab: the “Paste link and import” button, under the “tap Share then StockMe” tip',
    add: 'A Vinted listing imported into StockMe: a large card with photo, name and asking price, and an optional location',
    stock: 'The StockMe inventory list: the Active tab, with margin and “Listed for” on the cards',
    item: 'An item’s details in StockMe: status pill, Record sale button, asking price and purchase price',
    finance: 'StockMe’s Finances screen: net profit, margin, comparison with the previous month and a Collected or Profit chart',
  },
  add: {
    h2: 'Add your listings in one step.',
    p: 'Your listing is already online: StockMe picks it up instead of making you type it all again.',
    items: [
      ['Share, then StockMe.', 'From the selling app or website, the Share button sends the listing to StockMe and the import starts straight away.'],
      ['Or a single button.', 'Copy the listing link and tap “Paste link and import”. “Type the link” is there if you’d rather type it.'],
      ['The listing, already filled in.', 'Name, price, photo, category and platform are picked up when the listing provides them, in a large card you check before adding.'],
      ['Then just put it away.', 'Choose a location, or none: it’s optional. The last one you used is suggested.'],
      ['Manual entry too.', 'Name, price, photo and quantity, plus the estimated margin as soon as you enter the purchase price and fees. If you leave the screen, your entry waits as a draft.'],
    ],
  },
  stock: {
    h2: 'Every step in one swipe, all the way to the sale.',
    p: 'The list shows what’s left to do first, and each item moves on with a swipe.',
    items: [
      ['The Active tab.', 'In stock, published or shipped: what’s still to sell or deliver comes first. “All” also shows sales and archived items.'],
      ['The margin on every card.', 'Once the purchase price is known, the card shows the estimated margin, and a live listing shows how long it’s been up: “Listed for 5&nbsp;days”.'],
      ['Swipe for the next step.', 'Publish, Ship, Sell or Archive, depending on where the item stands. Each change can be undone for a few seconds.'],
      ['Details you can correct.', 'Tap the status pill to change it; the asking price, purchase price and fees can be edited from the item’s details.'],
      ['Listings gathering dust.', 'StockMe spots items that have been published for more than 30&nbsp;days without selling.'],
    ],
  },
  sales: {
    h2: 'From sale to net profit.',
    p: 'Record each sale at the price you actually received, with its fees, and see what you really have left.',
    items: [
      ['Net profit and margin.', 'Collected minus purchase price and fees. A sale without a purchase price is flagged instead of silently inflating the result.'],
      ['Sale fees.', 'Shipping, commission: enter them when you record the sale and they’re deducted from profit.'],
      ['This month against last.', 'Plus a monthly chart of amounts collected or profit: tap a month to show only its sales.'],
      ['Insights into your sales.', 'Average time to sell, profit by platform and by category.'],
      ['Filters and CSV export.', 'Period, platform, location and category; an Excel-compatible export for your bookkeeping.'],
    ],
  },
  ipad: {
    "h2": "On iPad, everything fits on one screen.",
    p: "StockMe makes the most of the larger display instead of stretching the iPhone version.",
    altStock: "StockMe on iPad: the inventory table on the left, the mechanical keyboard’s details on the right",
    altFinance: "StockMe on iPad: Finances figures on the left, recorded sales on the right",
    items: [
      [
        "List and details side by side.",
        "Tap an item and its details open on the right, without leaving the list."
      ],
      [
        "A clear table.",
        "Location, status, price, cost, margin, platform and time listed in columns whenever there’s room; tap a header to sort."
      ],
      [
        "Finances in two panes.",
        "Figures and chart on one side, recorded sales on the other."
      ],
      [
        "Add with a review.",
        "Entry on the left, a summary of the item on the right before adding."
      ]
    ]
  },
  privacy: {
    h2: 'Your stock stays yours.',
    p: 'No account to create, no ads, no inventory server.',
    items: [
      { icon: 'device', title: 'On your device', text: 'Items, photos, locations and history stay in the app’s private storage, on your iPhone or iPad.' },
      { icon: 'backup', title: 'Complete backups', text: 'Export a backup that includes your photos, and restore it on another device. An emergency copy is made before every restore.' },
      { icon: 'shield', title: 'Optional statistics', text: 'Sharing usage statistics and error reports is off by default. StockMe asks you once, and you can change your mind in Settings.' },
    ],
  },
  plans: {
    h2: 'Free to start. One purchase to go further.',
    p: 'StockMe Pro is bought once, with no subscription and no automatic renewal.',
    free: 'Free',
    freeItems: ['Up to 10 items, added or imported', 'Up to 3 locations', 'Sales, Finances and CSV export', 'Backup and restore'],
    pro: 'One-time purchase',
    proItems: ['Unlimited items, added or imported', 'Unlimited locations', 'Everything in the free version', 'Price shown in the app, for your country'],
  },
  faq: {
    h2: 'Frequently asked questions',
    items: [
      ['Is StockMe free?', 'Yes, for up to 10 items (added by hand or imported) and 3 locations. StockMe Pro removes those limits with a <strong>one-time purchase</strong>, no subscription. If you already have more, everything is kept and stays editable; only adding new items or locations is limited. Backup, restore and exports stay free.'],
      ['Do I need an account?', 'No. StockMe works without an account: open the app and add your first item.'],
      ['How do I import a listing?', 'In the Vinted, Leboncoin or eBay app or website, tap Share then StockMe: the import starts on its own. You can also copy the listing link and, in Add&nbsp;› From a listing, tap <em>Paste link and import</em>. The available details (name, price, photo, category, platform) are filled in and you check them before adding. Some sites occasionally limit access: manual entry always works.'],
      ['Is StockMe affiliated with Vinted, Leboncoin or eBay?', 'No. StockMe is independent of these sites; it only reads the public details of the listings you choose to import.'],
      ['How is profit calculated?', 'Amount collected minus purchase price and fees, sale fees included. If a sale has no purchase price, it counts as €0 and StockMe says so under the profit, so you know the figure is optimistic.'],
      ['I got a new iPhone. How do I get my stock back?', 'On the old device, open Settings&nbsp;› Data&nbsp;› <em>Export a backup</em>, then on the new one, <em>Restore a backup</em>. For StockMe Pro, tap <em>Restore purchases</em> with the same App&nbsp;Store account.'],
      ['Does my data go anywhere?', 'Your inventory stays on your device: StockMe doesn’t send it to any server. If you agree (it’s off by default), limited usage statistics and error reports are sent to services hosted in the European Union, never your items, photos or notes. Details and providers are in the <a href="{privacy}">privacy policy</a>.'],
      ['Which languages is StockMe available in?', 'English, French, Spanish, Italian, German and Portuguese.'],
    ],
  },
  help: {
    h2: 'Need help?',
    ps: [
      'Write to me at <a href="mailto:abdelhafid.younes@gmail.com?subject=StockMe%20support">abdelhafid.younes@gmail.com</a>. I reply within 48 business hours.',
      'To speed things up, include your iOS version, your iPhone or iPad model and what you were doing when the problem happened. For an import, mention the listing’s website.',
      'StockMe is made by Abdelhafid Younes, an independent developer in France.',
    ],
  },
  closing: { h2a: 'Your stock', h2b: 'starts here.', p: 'Add your first item in under a minute, without creating an account.' },
  footer: { privacy: 'Privacy policy', contact: 'Contact' },
};
