// English copy. Same claims as the French page; labels match the app's English UI.
export default {
  langName: 'English',
  locale: 'en-GB',
  ogLocale: 'en_GB',
  suggest: 'This page is available in English',
  close: 'Close',
  chooseLanguage: 'Choose language',
  title: 'StockMe — Inventory for resellers, on iPhone and iPad',
  description: 'Find every item you resell: photos, locations, statuses and sales. Import your Vinted, Leboncoin or eBay listings. No account needed, and your data stays on your device.',
  ogTitle: 'StockMe — A place for every item',
  ogDescription: 'Your resale inventory, organised: locations, imported listings, sales and profit. No account needed.',
  nav: { features: 'Features', sales: 'Sales', faq: 'FAQ' },
  download: 'Download',
  downloadStore: 'Download on the App&nbsp;Store',
  iconAlt: 'StockMe icon',
  hero: {
    eyebrow: 'Inventory for resellers',
    h1a: 'A place for', h1b: 'every item.',
    lead: 'Just sold something? Find it without digging through every box. StockMe organises your resale stock with photos and locations, imports your Vinted, Leboncoin or eBay listings, and tracks your sales all the way to profit.',
    meta: 'Free for up to 15 items · No account · iPhone and iPad · iOS&nbsp;15.1 or later',
  },
  demo: {
    aria: 'Demo: a StockMe inventory list',
    filterAria: 'Filter by status',
    undo: 'Undo',
    hint: 'Try it: tap a status or a button.',
    all: 'All',
    labels: { stock: 'In stock', pub: 'Published', ship: 'Shipped', sold: 'Sold' },
    publish: 'List', sold: 'Sold', alreadySold: 'Already sold',
    article: 'item', articles: 'items', unit: '1 unit',
    quote: ['“', '”'],
    items: [
      ['Mechanical keyboard', 'Computers · Leboncoin', 65, 'pub', 'Box A1', 'keyboard'],
      ['Vintage denim jacket', 'Clothing · Vinted', 35, 'stock', 'Wardrobe', 'jacket'],
      ['Desk lamp', 'Home · Leboncoin', 30, 'pub', 'Workshop shelf', 'lamp'],
      ['Wireless earbuds', 'Audio · eBay', 80, 'sold', 'Box A1', 'airpods'],
      ['Handheld console', 'Video games · Leboncoin', 120, 'ship', 'Box A2', ''],
    ],
  },
  features: {
    h2: 'Your resale stock, finally sorted.',
    p: 'From the storage box to the shipped parcel, StockMe keeps track of every item and where it is.',
    items: [
      { icon: 'locations', title: 'Locations', text: 'Box A1, the wardrobe, the workshop shelf: every item knows where it lives. Rename, merge or move several items at once.' },
      { icon: 'import', title: 'Imported listings', text: 'Paste a Vinted, Leboncoin or eBay listing link, or share it to StockMe: the available details are filled in, and you check them before adding.' },
      { icon: 'camera', title: 'Photos on the spot', text: 'Take a photo of the item from within the app, or pick one from your photo library.' },
      { icon: 'status', title: 'A status for every step', text: 'In stock, published, shipped, sold, archived: tabs with counters show where each item stands.' },
      { icon: 'gestures', title: 'Quick gestures', text: 'Swipe a card to archive it, long-press to select several. Every status change can be undone in one tap.' },
      { icon: 'ipad', title: 'iPhone and iPad', text: 'On iPad, the list and the item details sit side by side. Dark Mode, larger text and VoiceOver are supported.' },
    ],
  },
  alt: {
    finance: 'StockMe’s Finances screen: amount collected, profit and amounts collected by month',
    stock: 'The StockMe inventory list, with status tabs and item cards',
    add: 'StockMe’s Add screen in “Manually” mode, with photo capture',
    item: 'An item’s details in StockMe: photo, prices and estimated margin',
  },
  sales: {
    h2: 'From listing to sale, all the way to profit.',
    p: 'Record each sale at the price you actually received, and see what you really have left.',
    items: [
      ['Amount collected and profit.', 'Collected minus purchase price and fees. A sale without a purchase price is flagged instead of silently inflating the result.'],
      ['A chart by month.', 'Tap a month to show only its sales.'],
      ['Useful filters.', 'Period, platform, location and category, with a calendar for dates.'],
      ['CSV export.', 'Works with Excel, for your bookkeeping.'],
      ['Listings gathering dust.', 'StockMe spots items that have been published for more than 30&nbsp;days without selling.'],
    ],
  },
  add: {
    h2: 'Adding an item takes seconds.',
    p: 'From a listing or manually, your choice: StockMe remembers how you like to work.',
    items: [
      ['From a listing.', 'A link, or the Share button in Safari or the site’s app: the available name, price and photo are filled in.'],
      ['Manually.', 'Name, price, photo, location, quantity. The last location you used is suggested.'],
      ['An estimated margin.', 'Enter your purchase price and fees to see the margin before you even sell.'],
      ['Drafts are kept.', 'If you leave the screen, your entry is waiting when you come back.'],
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
        "Location, status and price in columns whenever there’s room."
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
    freeItems: ['Up to 15 items', 'Up to 5 locations', 'Up to 10 imported listings', 'Sales, Finances and CSV export', 'Backup and restore'],
    pro: 'One-time purchase',
    proItems: ['Unlimited items', 'Unlimited locations', 'Unlimited imported listings', 'Everything in the free version', 'Price shown in the app, for your country'],
  },
  faq: {
    h2: 'Frequently asked questions',
    items: [
      ['Is StockMe free?', 'Yes, for up to 15 items, 5 locations and 10 imported listings. StockMe Pro removes those limits with a <strong>one-time purchase</strong>, no subscription. Backup, restore and exports stay free.'],
      ['Do I need an account?', 'No. StockMe works without an account: open the app and add your first item.'],
      ['How do I import a listing?', 'In Add, paste the listing link and tap <em>Import</em>, or use the Share button from the Vinted, Leboncoin or eBay website or app and choose StockMe. The available details are filled in and you check them before adding. Some sites occasionally limit access: manual entry always works.'],
      ['Is StockMe affiliated with Vinted, Leboncoin or eBay?', 'No. StockMe is independent of these sites; it only reads the public details of the listings you choose to import.'],
      ['How is profit calculated?', 'Amount collected minus purchase price and fees. If a sale has no purchase price, it counts as €0 and StockMe says so under the profit, so you know the figure is optimistic.'],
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
