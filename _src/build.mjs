// Génère la page commerciale dans les 6 langues de l'app.
// Usage : node _src/build.mjs  (depuis la racine du site)
// Sources : _src/style.css, _src/i18n/<langue>.mjs. Les dossiers commençant par « _ »
// ne sont pas publiés par GitHub Pages (Jekyll).
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const site = join(here, '..');
const BASE = 'https://hafidnes.github.io/stockme-site/';
const APP_ID = '6782598173';
// Lien sans pays : l'App Store ouvre la vitrine du visiteur.
const STORE = `https://apps.apple.com/app/id${APP_ID}`;
const LANGS = ['fr', 'en', 'es', 'it', 'de', 'pt'];
const css = readFileSync(join(here, 'style.css'), 'utf8');

const dicts = {};
for (const l of LANGS) dicts[l] = (await import(join(here, 'i18n', `${l}.mjs`))).default;

const dir = (l) => (l === 'fr' ? '' : `${l}/`);
const ICONS = {
  locations: '<path d="M4 7h16v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1Z"/><path d="M3 4h18v3H3zM10 11h4"/>',
  import: '<path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1"/><path d="M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4Z"/><circle cx="12" cy="13" r="3.5"/>',
  status: '<path d="M4 6h16M4 12h10M4 18h6"/>',
  gestures: '<path d="M15 5 8 12l7 7"/><path d="M20 12H9"/>',
  ipad: '<rect x="2.5" y="4" width="19" height="16" rx="2.5"/><path d="M9 4v16"/>',
  device: '<rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M10.5 18.5h3"/>',
  backup: '<path d="M12 3v12M7 10l5 5 5-5"/><path d="M4 17v3h16v-3"/>',
  shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.1 7.5 9.5 4.4-1.4 7.5-4.9 7.5-9.5V6Z"/><path d="m9 12 2.2 2.2L15.2 10"/>',
};
const APPLE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M16.37 12.6c-.02-2.2 1.8-3.26 1.88-3.31-1.02-1.5-2.62-1.7-3.19-1.73-1.36-.14-2.65.8-3.34.8-.69 0-1.75-.78-2.88-.76-1.48.02-2.85.86-3.61 2.19-1.54 2.67-.39 6.62 1.11 8.79.73 1.06 1.6 2.25 2.75 2.21 1.1-.04 1.52-.71 2.85-.71 1.33 0 1.7.71 2.87.69 1.19-.02 1.94-1.08 2.66-2.15.84-1.23 1.19-2.42 1.21-2.48-.03-.01-2.32-.89-2.34-3.54ZM14.2 6.1c.61-.74 1.02-1.77.91-2.8-.88.04-1.94.59-2.57 1.33-.56.65-1.06 1.7-.93 2.7.98.08 1.98-.5 2.59-1.23Z"/></svg>';
const GLOBE = '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.6 3.7 5.6 3.7 9s-1.2 6.4-3.7 9c-2.5-2.6-3.7-5.6-3.7-9S9.5 5.6 12 3Z"/></svg>';

const feat = (f) => `      <div class="feat reveal">
        <div class="ic"><svg viewBox="0 0 24 24">${ICONS[f.icon]}</svg></div>
        <h3>${f.title}</h3>
        <p>${f.text}</p>
      </div>`;
const li = ([b, t]) => `        <li><span><b>${b}</b> ${t}</span></li>`;
// Captures 1.1.12 : la version sombre n'existe que pour le stock ; ailleurs, la capture claire
// sert dans les deux thèmes plutôt qu'une capture sombre de l'ancienne interface.
const DARK = new Set(['stock', 'ipad-stock']);
const picture = (r, l, file, alt, w, h) => {
  const dark = DARK.has(file) ? `<source srcset="${r}assets/shots/${l}/${file}-sombre.jpg" media="(prefers-color-scheme: dark)">` : '';
  return `<picture>${dark}<img src="${r}assets/shots/${l}/${file}-clair.jpg" alt="${alt}" loading="lazy" width="${w}" height="${h}"></picture>`;
};
const tablet = (r, l, name, alt) => `<div class="tablet">${picture(r, l, `ipad-${name}`, alt, 744, 1133)}</div>`;
const shot = (r, l, name, alt) => `<div class="device">${picture(r, l, name, alt, 603, 1311)}</div>`;

const stripHtml = (s) => s.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
function jsonLd(l, t) {
  const url = `${BASE}${dir(l)}`;
  const faq = (t.faq?.items || []).map(([q, a]) => ({
    '@type': 'Question',
    name: stripHtml(q),
    acceptedAnswer: { '@type': 'Answer', text: stripHtml(a.replace(/\{privacy\}/g, `${BASE}privacy/#${l}`)) },
  }));
  const graph = [
    {
      '@type': 'SoftwareApplication',
      name: 'StockMe',
      operatingSystem: 'iOS 15.1+, iPadOS 15.1+',
      applicationCategory: 'BusinessApplication',
      inLanguage: l,
      url,
      downloadUrl: STORE,
      image: `${BASE}assets/touch-icon.png`,
      screenshot: `${BASE}assets/shots/${l}/stock-clair.jpg`,
      description: t.description,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' },
      author: { '@type': 'Person', name: 'Abdelhafid Younes' },
    },
    ...(faq.length ? [{ '@type': 'FAQPage', mainEntity: faq }] : []),
  ];
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}

function page(l) {
  const t = dicts[l];
  const r = l === 'fr' ? '' : '../';
  const alternates = LANGS.map((x) => `<link rel="alternate" hreflang="${x}" href="${BASE}${dir(x)}">`).join('\n')
    + `\n<link rel="alternate" hreflang="x-default" href="${BASE}en/">`;
  const langLinks = LANGS.map((x) =>
    `<li><a href="${r}${dir(x)}" hreflang="${x}" lang="${x}"${x === l ? ' aria-current="true"' : ''}>${dicts[x].langName}</a></li>`).join('');
  const footLangs = LANGS.map((x) =>
    `<a href="${r}${dir(x)}" hreflang="${x}" lang="${x}"${x === l ? ' aria-current="true"' : ''}>${dicts[x].langName}</a>`).join('');
  // Textes de la bannière « cette page existe dans ta langue », dans la langue proposée.
  const suggest = Object.fromEntries(LANGS.filter((x) => x !== l).map((x) => [x, { text: dicts[x].suggest, href: `${r}${dir(x)}` }]));
  const demo = { ...t.demo, locale: t.locale, suggest, current: l, root: r };

  return `<!DOCTYPE html>
<html lang="${l}">
<head>
<script>document.documentElement.classList.add("js")</script>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${t.title}</title>
<meta name="description" content="${t.description}">
<link rel="canonical" href="${BASE}${dir(l)}">
${alternates}
<meta property="og:title" content="${t.ogTitle}">
<meta property="og:description" content="${t.ogDescription}">
<meta property="og:type" content="website">
<meta property="og:locale" content="${t.ogLocale}">
<meta property="og:url" content="${BASE}${dir(l)}">
<meta property="og:image" content="${BASE}assets/shots/${l}/stock-clair.jpg">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${t.ogTitle}">
<meta name="twitter:description" content="${t.ogDescription}">
<meta name="twitter:image" content="${BASE}assets/shots/${l}/stock-clair.jpg">
<meta name="apple-itunes-app" content="app-id=${APP_ID}">
<script type="application/ld+json">${jsonLd(l, t)}</script>
<link rel="icon" href="${r}assets/touch-icon.png">
<link rel="apple-touch-icon" href="${r}assets/touch-icon.png">
<style>
${css}
</style>
</head>
<body>

<div class="suggest" id="suggest" role="region" aria-label="Language"><div class="wrap"><span id="suggestText"></span><button type="button" id="suggestClose" aria-label="${t.close}">×</button></div></div>

<nav>
  <div class="wrap">
    <a class="brand" href="#top"><img src="${r}assets/icon.png" alt="" width="32" height="32">StockMe</a>
    <div class="links">
      <a href="#fonctions">${t.nav.features}</a>
      <a href="#ajouter">${t.nav.add}</a>
      <a href="#ventes">${t.nav.sales}</a>
      <a href="#pro">StockMe Pro</a>${l === 'fr' ? '\n      <a href="calculateur-marge-revente/">Calculateur marge</a>' : ''}
      <a href="#questions">${t.nav.faq}</a>
    </div>
    <details class="lang">
      <summary aria-label="${t.chooseLanguage}">${GLOBE}${l.toUpperCase()}</summary>
      <ul>${langLinks}</ul>
    </details>
    <a class="btn small" href="${STORE}">${t.download}</a>
  </div>
</nav>

<header class="hero" id="top">
  <div class="wrap">
    <div>
      <span class="eyebrow">${t.hero.eyebrow}</span>
      <h1>${t.hero.h1a} <span class="grad">${t.hero.h1b}</span></h1>
      <p class="lead">${t.hero.lead}</p>
      <a class="btn" href="${STORE}">
        ${APPLE}
        ${t.downloadStore}
      </a>
      <p class="meta">${t.hero.meta}</p>
    </div>

    <div class="stage">
      <div class="phone" role="group" aria-label="${t.demo.aria}">
        <div class="island" aria-hidden="true"></div>
        <div class="app">
          <span class="sb" aria-hidden="true">9:41</span>
          <h4>StockMe</h4>
          <div class="tabs" id="tabs" role="group" aria-label="${t.demo.filterAria}"></div>
          <div class="count" id="count" aria-live="polite"></div>
          <div class="cards" id="cards"></div>
        </div>
        <div class="toast" id="toast" role="status"><span id="toastText"></span><button type="button" id="undo">${t.demo.undo}</button></div>
      </div>
      <p class="hint">${t.demo.hint}</p>
    </div>
  </div>
</header>

<main>

<section id="fonctions">
  <div class="wrap">
    <div class="head reveal">
      <h2>${t.features.h2}</h2>
      <p>${t.features.p}</p>
    </div>
    <div class="grid">
${t.features.items.map(feat).join('\n')}
    </div>
  </div>
</section>

<section id="ajouter" class="tint">
  <div class="wrap duo">
    <div class="reveal">
      <h2>${t.add.h2}</h2>
      <p style="color:var(--ink-2);font-size:1.08rem;margin:0">${t.add.p}</p>
      <ul class="list">
${t.add.items.map(li).join('\n')}
      </ul>
    </div>
    <div class="shots reveal">
      ${shot(r, l, 'annonce', t.alt.listing)}
      ${shot(r, l, 'ajouter', t.alt.add)}
    </div>
  </div>
</section>

<section id="stock">
  <div class="wrap duo flip">
    <div class="reveal">
      <h2>${t.stock.h2}</h2>
      <p style="color:var(--ink-2);font-size:1.08rem;margin:0">${t.stock.p}</p>
      <ul class="list">
${t.stock.items.map(li).join('\n')}
      </ul>
    </div>
    <div class="shots reveal">
      ${shot(r, l, 'stock', t.alt.stock)}
      ${shot(r, l, 'fiche', t.alt.item)}
    </div>
  </div>
</section>

<section id="ventes" class="tint">
  <div class="wrap duo">
    <div class="reveal">
      <h2>${t.sales.h2}</h2>
      <p style="color:var(--ink-2);font-size:1.08rem;margin:0">${t.sales.p}</p>
      <ul class="list">
${t.sales.items.map(li).join('\n')}
      </ul>
    </div>
    <div class="shots solo reveal">
      ${shot(r, l, 'finance', t.alt.finance)}
    </div>
  </div>
</section>

<section id="ipad">
  <div class="wrap">
    <div class="head reveal">
      <h2>${t.ipad.h2}</h2>
      <p>${t.ipad.p}</p>
    </div>
    <div class="ipad-duo">
      <div class="tablets reveal">
        ${tablet(r, l, 'stock', t.ipad.altStock)}
        ${tablet(r, l, 'finance', t.ipad.altFinance)}
      </div>
      <ul class="list reveal">
${t.ipad.items.map(li).join('\n')}
      </ul>
    </div>
  </div>
</section>

<section id="vie-privee" class="tint">
  <div class="wrap">
    <div class="head reveal">
      <h2>${t.privacy.h2}</h2>
      <p>${t.privacy.p}</p>
    </div>
    <div class="grid">
${t.privacy.items.map(feat).join('\n')}
    </div>
  </div>
</section>

<section id="pro">
  <div class="wrap">
    <div class="head reveal">
      <h2>${t.plans.h2}</h2>
      <p>${t.plans.p}</p>
    </div>
    <div class="plans reveal">
      <div class="plan">
        <h3>StockMe</h3>
        <div class="price">${t.plans.free}</div>
        <ul>
${t.plans.freeItems.map((x) => `          <li>${x}</li>`).join('\n')}
        </ul>
      </div>
      <div class="plan plus">
        <h3>StockMe Pro</h3>
        <div class="price">${t.plans.pro}</div>
        <ul>
${t.plans.proItems.map((x) => `          <li>${x}</li>`).join('\n')}
        </ul>
      </div>
    </div>
  </div>
</section>

<section id="questions" class="tint">
  <div class="wrap">
    <div class="head reveal"><h2>${t.faq.h2}</h2></div>
    <div class="faq reveal">
${t.faq.items.map(([q, a]) => `      <details>
        <summary>${q}</summary>
        <p>${a.replaceAll('{privacy}', `${r}privacy/#${l}`)}</p>
      </details>`).join('\n')}
    </div>
  </div>
</section>

<section id="aide">
  <div class="wrap">
    <div class="head reveal"><h2>${t.help.h2}</h2></div>
    <div class="help reveal">
${t.help.ps.map((p) => `      <p>${p}</p>`).join('\n')}
    </div>
  </div>
</section>

<section class="closing tint">
  <div class="wrap reveal">
    <img src="${r}assets/icon.png" alt="${t.iconAlt}" width="84" height="84" loading="lazy">
    <h2>${t.closing.h2a} <span class="grad">${t.closing.h2b}</span></h2>
    <p>${t.closing.p}</p>
    <a class="btn" href="${STORE}">${t.downloadStore}</a>
  </div>
</section>

</main>

<footer>
  <div class="wrap">${l === 'fr' ? '\n    <a href="calculateur-marge-revente/">Calculateur de marge</a>' : ''}
    <a href="${r}privacy/#${l}">${t.footer.privacy}</a>
    <a href="mailto:abdelhafid.younes@gmail.com">${t.footer.contact}</a>
    <span class="sp"></span>
    <span class="langs">${footLangs}</span>
    <span>© 2026 Abdelhafid Younes</span>
  </div>
</footer>

<script>
(function(){
  var T=${JSON.stringify(demo)};
  // Démonstration vivante, sur le modèle de la liste Stock de l'app 1.1.12 : onglet « Actifs »
  // par défaut, vignette de statut, marge et « En ligne depuis » sur les cartes, glissement vers
  // la gauche pour l'étape suivante (utils/swipe-steps.ts), changement annulable.
  var labels=T.labels;
  // Icônes Material de l'app (inventory_2, campaign, local_shipping, sell, archive, trending_up).
  var P={
    stock:'M20 2H4c-1 0-2 .9-2 2v3.01c0 .72.43 1.34 1 1.69V20c0 1.1 1.1 2 2 2h14c.9 0 2-.9 2-2V8.7c.57-.35 1-.97 1-1.69V4c0-1.1-1-2-2-2zm-5 12H9v-2h6v2zm5-7H4V4l16-.02V7z',
    pub:'M18 11v2h4v-2h-4zm-2 6.61c.96.71 2.21 1.65 3.2 2.39.4-.53.8-1.07 1.2-1.6-.99-.74-2.24-1.68-3.2-2.4-.4.54-.8 1.08-1.2 1.61zM20.4 5.6c-.4-.53-.8-1.07-1.2-1.6-.99.74-2.24 1.68-3.2 2.4.4.53.8 1.07 1.2 1.6.96-.72 2.21-1.65 3.2-2.4zM4 9c-1.1 0-2 .9-2 2v2c0 1.1.9 2 2 2h1v4h2v-4h1l5 3V6L8 9H4zm11.5 3c0-1.33-.58-2.53-1.5-3.35v6.69c.92-.81 1.5-2.01 1.5-3.34z',
    ship:'M20 8h-3V4H3c-1.1 0-2 .9-2 2v11h2c0 1.66 1.34 3 3 3s3-1.34 3-3h6c0 1.66 1.34 3 3 3s3-1.34 3-3h2v-5l-3-4zM6 18.5c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm13.5-9l1.96 2.5H17V9.5h2.5zm-1.5 9c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5z',
    sold:'M21.41 11.41l-8.83-8.83c-.37-.37-.88-.58-1.41-.58H4c-1.1 0-2 .9-2 2v7.17c0 .53.21 1.04.59 1.41l8.83 8.83c.78.78 2.05.78 2.83 0l7.17-7.17c.78-.78.78-2.04-.01-2.83zM6.5 8C5.67 8 5 7.33 5 6.5S5.67 5 6.5 5 8 5.67 8 6.5 7.33 8 6.5 8z',
    arch:'M20.54 5.23l-1.39-1.68C18.88 3.21 18.47 3 18 3H6c-.47 0-.88.21-1.16.55L3.46 5.23C3.17 5.57 3 6.02 3 6.5V19c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6.5c0-.48-.17-.93-.46-1.27zM12 17.5L6.5 12H10v-2h4v2h3.5L12 17.5zM5.12 5l.81-1h12l.94 1H5.12z',
    up:'M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z'
  };
  function ic(k){return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+P[k]+'"/></svg>'}
  // Étapes proposées au glissement, la principale en premier (comme getSwipeSteps).
  var steps={stock:["pub","arch"],pub:["ship","sold","arch"],ship:["sold","arch"],sold:["arch"],arch:[]};
  var active=["stock","pub","ship"];
  var items=T.items.map(function(i){return {n:i[0],m:i[1],p:i[2],s:i[3],l:i[4],img:i[5]?T.root+"assets/item-"+i[5]+".jpg":"",g:i[6],d:i[7]}});
  var filter="active", openRow=-1, undo=null, tabs=document.getElementById("tabs"), cards=document.getElementById("cards"),
      count=document.getElementById("count"), toast=document.getElementById("toast"), toastText=document.getElementById("toastText"),
      undoBtn=document.getElementById("undo"), timer;
  var euro=new Intl.NumberFormat(T.locale,{style:"currency",currency:"EUR"});
  function esc(t){return String(t).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
  function shown(k){return items.filter(function(i){return k==="all"||(k==="active"?active.indexOf(i.s)>=0:i.s===k)})}
  function render(){
    var keys=["active","all","stock","pub","ship","sold","arch"].filter(function(k){return k==="active"||k==="all"||shown(k).length||k===filter});
    tabs.innerHTML=keys.map(function(k){
      return '<button type="button" aria-pressed="'+(k===filter)+'" data-k="'+k+'">'+(k==="active"?T.active:k==="all"?T.all:labels[k])+'<span>'+shown(k).length+'</span></button>';
    }).join("");
    var list=shown(filter);
    count.textContent=list.length+" "+(list.length===1?T.article:T.articles);
    openRow=-1;
    cards.innerHTML=list.slice(0,4).map(function(i){
      var idx=items.indexOf(i), st=steps[i.s];
      var acts=st.map(function(k){
        return '<button type="button" class="a-'+k+'" data-i="'+idx+'" data-k="'+k+'" tabindex="-1">'+ic(k)+esc(T.steps[k])+'</button>';
      }).join("");
      var label=[i.n,i.m,labels[i.s],euro.format(i.p)].join(", ");
      return '<div class="sw" data-i="'+idx+'"><div class="acts">'+acts+'</div>'+
        '<div class="card"'+(st.length?' tabindex="0" role="button" aria-expanded="false" aria-label="'+esc(label)+'"':'')+'>'+
        (i.img?'<img src="'+i.img+'" alt="">':'<div class="ph" aria-hidden="true">'+esc(i.n.split(" ").map(function(w){return w[0]}).slice(0,2).join("").toUpperCase())+'</div>')+
        '<div class="tx"><b>'+esc(i.n)+'</b><small>'+esc(i.m)+'</small><div class="row"><span class="price">'+euro.format(i.p)+'</span>'+
        (i.g?'<span class="gain">'+ic("up")+'+'+euro.format(i.g)+'</span>':'')+'</div>'+
        '<small>'+esc(T.unit)+' · '+esc(i.l)+'</small>'+(i.s==="pub"&&i.d?'<small>'+esc(T.listed.replace("{n}",i.d))+'</small>':'')+'</div>'+
        '<div class="tile t-'+i.s+'" aria-hidden="true">'+ic(i.s)+'<span>'+esc(labels[i.s])+'</span></div>'+
      '</div></div>';
    }).join("");
  }
  function rowOf(idx){return cards.querySelector('.sw[data-i="'+idx+'"]')}
  function setOpen(idx,open){
    if(open&&openRow>=0&&openRow!==idx)setOpen(openRow,false);
    var sw=rowOf(idx);if(!sw)return;
    var card=sw.querySelector(".card"), acts=sw.querySelector(".acts");
    card.style.transition=""; sw.classList.toggle("on",open);
    card.style.transform=open?"translateX("+(-acts.offsetWidth)+"px)":"";
    card.setAttribute("aria-expanded",open);
    acts.querySelectorAll("button").forEach(function(b){b.tabIndex=open?0:-1});
    openRow=open?idx:(openRow===idx?-1:openRow);
  }
  function show(text){
    toastText.textContent=text; toast.classList.add("show"); clearTimeout(timer);
    timer=setTimeout(function(){toast.classList.remove("show");undo=null},4000);
  }
  tabs.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;filter=b.dataset.k;render()});
  // Glisser une carte avec le doigt ou la souris ; un toucher ou Entrée l'ouvre aussi.
  var drag=null, moved=false;
  cards.addEventListener("pointerdown",function(e){
    var card=e.target.closest(".card[tabindex]");if(!card||e.button>0)return;
    var sw=card.parentNode, idx=+sw.dataset.i;
    drag={idx:idx,sw:sw,card:card,x:e.clientX,y:e.clientY,base:openRow===idx?-sw.querySelector(".acts").offsetWidth:0,on:false,tx:0};
    moved=false;
  });
  cards.addEventListener("pointermove",function(e){
    if(!drag)return;
    var dx=e.clientX-drag.x, dy=e.clientY-drag.y;
    if(!drag.on){ if(Math.abs(dx)<8||Math.abs(dx)<Math.abs(dy))return;
      drag.on=moved=true; if(openRow>=0&&openRow!==drag.idx)setOpen(openRow,false);
      drag.sw.classList.add("on"); drag.card.style.transition="none";
      try{drag.card.setPointerCapture(e.pointerId)}catch(err){} }
    var w=drag.sw.querySelector(".acts").offsetWidth;
    drag.tx=Math.max(-w-24,Math.min(0,drag.base+dx));
    drag.card.style.transform="translateX("+drag.tx+"px)";
  });
  function end(){
    if(!drag)return;
    if(drag.on){var w=drag.sw.querySelector(".acts").offsetWidth;setOpen(drag.idx,drag.tx<-w/2)}
    drag=null;
  }
  cards.addEventListener("pointerup",end); cards.addEventListener("pointercancel",end);
  cards.addEventListener("click",function(e){
    var b=e.target.closest(".acts button");
    if(b){
      var it=items[+b.dataset.i]; undo={i:+b.dataset.i,s:it.s}; it.s=b.dataset.k;
      render(); show(T.quote[0]+it.n+T.quote[1]+" → "+labels[it.s]); return;
    }
    var card=e.target.closest(".card[tabindex]");
    if(!card||moved){moved=false;return}
    var idx=+card.parentNode.dataset.i; setOpen(idx,openRow!==idx);
  });
  cards.addEventListener("keydown",function(e){
    var card=e.target.closest(".card[tabindex]");
    if(!card||e.target!==card||(e.key!=="Enter"&&e.key!==" "))return;
    e.preventDefault(); var idx=+card.parentNode.dataset.i; setOpen(idx,openRow!==idx);
    if(openRow===idx)card.parentNode.querySelector(".acts button").focus();
  });
  undoBtn.addEventListener("click",function(){
    if(!undo)return; items[undo.i].s=undo.s; undo=null;
    toast.classList.remove("show"); render();
  });
  render();

  // Propose la page dans la langue de l'appareil, sans jamais rediriger.
  try{
    var bar=document.getElementById("suggest"), seen=localStorage.getItem("stockme-lang-hint");
    var pref=(navigator.languages||[navigator.language||""]).map(function(x){return String(x).slice(0,2).toLowerCase()})
      .filter(function(x){return x===T.current||T.suggest[x]})[0];
    if(!seen && pref && pref!==T.current){
      var s=T.suggest[pref], tx=document.getElementById("suggestText");
      tx.innerHTML='<a href="'+s.href+'" hreflang="'+pref+'" lang="'+pref+'">'+esc(s.text)+'</a>';
      bar.classList.add("show");
      document.getElementById("suggestClose").addEventListener("click",function(){bar.classList.remove("show");try{localStorage.setItem("stockme-lang-hint","1")}catch(e){}});
    }
  }catch(e){}

  var els=document.querySelectorAll(".reveal");
  if(!("IntersectionObserver" in window) || matchMedia("(prefers-reduced-motion: reduce)").matches){
    els.forEach(function(e){e.classList.add("in")}); return;
  }
  var io=new IntersectionObserver(function(entries){
    entries.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } });
  },{threshold:.12});
  els.forEach(function(e){io.observe(e)});
})();
</script>
</body>
</html>
`;
}

// Politique de confidentialité : une page, les 6 versions de l'app.
// Sources : _src/privacy/<langue>.json, copies de StockMe/data/privacy-policy*.json.
// À recopier depuis l'app à chaque mise à jour de la politique.
const UPDATED = { fr: 'Mise à jour', en: 'Updated', es: 'Actualización', it: 'Aggiornamento', de: 'Aktualisiert', pt: 'Atualização' };
const escHtml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
function privacyPage() {
  const policies = [...LANGS,'nl'];
  UPDATED.nl='Bijgewerkt';
  const nav = policies.map((x) => `<a href="#${x}" hreflang="${x}" lang="${x}">${dicts[x]?.langName ?? 'Nederlands'}</a>`).join('');
  const articles = policies.map((x) => {
    const p = JSON.parse(readFileSync(join(here, 'privacy', `${x}.json`), 'utf8'));
    const sections = p.sections.map((s) => `<section><h2>${escHtml(s.title)}</h2><p>${escHtml(s.text)}</p></section>`).join('');
    return `<article id="${x}" lang="${x}">
  <div class="top"><h1>${dicts[x]?.footer.privacy ?? "Privacybeleid"}</h1><a class="sw" href="../${dir(x==="nl"?"en":x)}">StockMe</a></div>
  <p class="upd">${UPDATED[x]} : ${escHtml(p.updatedAt)}</p>
  ${sections}
</article>`.replace(`${UPDATED[x]} :`, x === 'fr' ? `${UPDATED[x]}&nbsp;:` : `${UPDATED[x]}:`);
  }).join('\n');
  return `<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>StockMe — Confidentialité · Privacy</title>
<meta name="description" content="Politique de confidentialité de StockMe en français, anglais, espagnol, italien, allemand, portugais et néerlandais. StockMe privacy policy in six languages.">
<link rel="canonical" href="${BASE}privacy/">
<link rel="icon" href="../assets/touch-icon.png">
<style>
  :root{color-scheme:light dark;--bg:#f4f6fb;--card:#fff;--ink:#0f172a;--ink-2:#475569;--muted:#64748b;--line:#dde4ef;--accent:#0067d9}
  @media (prefers-color-scheme: dark){:root{--bg:#0b0f17;--card:#161d2b;--ink:#f1f5f9;--ink-2:#c3cddb;--muted:#94a3b8;--line:#263043;--accent:#5aa2ff}}
  *{box-sizing:border-box}
  html{scroll-behavior:smooth}
  body{margin:0;background:var(--bg);color:var(--ink);font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;line-height:1.6;-webkit-font-smoothing:antialiased}
  .wrap{max-width:46rem;margin:0 auto;padding:2rem 1.25rem 4rem}
  header{display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:1rem;margin-bottom:2rem}
  header .brand{display:flex;align-items:center;gap:.6rem;color:var(--ink);text-decoration:none;font-weight:800}
  header img{width:32px;height:32px;border-radius:8px}
  .langs{display:flex;flex-wrap:wrap;gap:.4rem}
  .langs a{color:var(--ink-2);text-decoration:none;font-size:.9rem;font-weight:600;padding:.3rem .65rem;border:1px solid var(--line);border-radius:999px;background:var(--card)}
  .langs a:hover{color:var(--accent)}
  article{background:var(--card);border:1px solid var(--line);border-radius:1.4rem;padding:1.6rem;margin-bottom:1.5rem;scroll-margin-top:1rem}
  .top{display:flex;align-items:baseline;justify-content:space-between;gap:1rem;flex-wrap:wrap}
  h1{font-size:clamp(1.6rem,4vw,2.1rem);letter-spacing:-.03em;margin:0}
  .sw{color:var(--accent);font-weight:650;text-decoration:none}
  .upd{color:var(--muted);margin:.3rem 0 1.2rem;font-size:.92rem}
  h2{font-size:1.1rem;margin:1.4rem 0 .4rem}
  p{color:var(--ink-2);margin:0}
  footer{color:var(--muted);font-size:.88rem;text-align:center}
  footer a{color:var(--muted)}
</style>
</head>
<body>
<div class="wrap">
<header><a class="brand" href="../"><img src="../assets/icon.png" alt="" width="32" height="32">StockMe</a><nav class="langs" aria-label="Langue · Language">${nav}</nav></header>
${articles}
<footer><a href="../">StockMe</a> · <a href="mailto:abdelhafid.younes@gmail.com">Contact</a> · © 2026 Abdelhafid Younes</footer>
</div>
</body>
</html>
`;
}
writeFileSync(join(site, 'privacy', 'index.html'), privacyPage());
console.log('écrit privacy/index.html');

for (const l of LANGS) {
  const out = join(site, dir(l), 'index.html');
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, page(l));
  console.log('écrit', out.replace(site + '/', ''));
}

const lastmod = new Date().toISOString().slice(0, 10);
const altXml = LANGS.map((x) => `    <xhtml:link rel="alternate" hreflang="${x}" href="${BASE}${dir(x)}"/>`).join('\n')
  + `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${BASE}en/"/>`;
const sitemapUrls = [
  ...LANGS.map((l) => `  <url>\n    <loc>${BASE}${dir(l)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>${l === 'fr' || l === 'en' ? '1.0' : '0.9'}</priority>\n${altXml}\n  </url>`),
  `  <url>\n    <loc>${BASE}calculateur-marge-revente/</loc>\n    <lastmod>2026-12-10</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>`,
  `  <url>\n    <loc>${BASE}privacy/</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.4</priority>\n  </url>`,
].join('\n');
writeFileSync(join(site, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${sitemapUrls}\n</urlset>\n`);
console.log('écrit sitemap.xml');

writeFileSync(join(site, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${BASE}sitemap.xml\n`);
console.log('écrit robots.txt');
