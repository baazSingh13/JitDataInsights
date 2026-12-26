const { company, pages, pillars, services } = require('./content.cjs');

const esc = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const count = i => String(i + 1).padStart(2, '0');
const paths = {
  right: 'M4 12h16m-7-7 7 7-7 7',
  out: 'M5 19 19 5M6 5h13v13',
  down: 'M12 4v16m7-7-7 7-7-7',
  up: 'M12 20V4m7 7-7-7-7 7',
  plus: 'M5 12h14M12 5v14',
  expand: 'M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5',
  close: 'M5 5l14 14M19 5 5 19',
  play: 'M6 4v16l13-8z',
  pause: 'M8 5v14m8-14v14',
  search: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0m-2 5 6 6',
  mail: 'M2 5h20v14H2z M2 5l10 8L22 5',
  signal: 'M1 12h3l2-6 3 13 3-17 3 20 3-15 2 5h3',
  nodes: 'M6 5a2 2 0 1 0 4 0 2 2 0 0 0-4 0M2 15a2 2 0 1 0 4 0 2 2 0 0 0-4 0M17 9a2 2 0 1 0 4 0 2 2 0 0 0-4 0M13 19a2 2 0 1 0 4 0 2 2 0 0 0-4 0M7 7l-2 6m1 3 7 2M10 6l7 2m1 3-2 6M9 7l5 10M6 14l11-4',
  chip: 'M5 5h14v14H5z M9 9h6v6H9z M8 2v3m4-3v3m4-3v3M8 19v3m4-3v3m4-3v3M2 8h3m-3 4h3m-3 4h3M19 8h3m-3 4h3m-3 4h3',
  board: 'M12 2 22 7.5v9L12 22 2 16.5v-9zM2 7.5 12 13l10-5.5M12 13v9M7 5l10 5.4v4',
  layers: 'M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5',
  link: 'M9 15l6-6M10 8l3-3a4.3 4.3 0 0 1 6 6l-3 3m-2 2-3 3a4.3 4.3 0 0 1-6-6l3-3',
  check: 'm4 13 5 5L20 6'
};

function icon(name) {
  return `<svg aria-hidden="true" class="icon i-${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[name]}"/></svg>`;
}
const link = (href, label, css='text-link', arrow=href.startsWith('https:')?'out':'right') =>
  `<a class="${css}" href="${esc(href)}">${esc(label)}${arrow ? icon(arrow) : ''}</a>`;
const label = text => `<p class="eyebrow">${esc(text)}</p>`;
const contact = (topic='general', product='') => `contact.html?topic=${encodeURIComponent(topic)}${product?'&design='+encodeURIComponent(product):''}`;
const projectContact = page => page==='chip-design'?contact('asic'):page==='fpga'?contact('hardware'):'contact.html';
const topics = [['general','General inquiry'], ...services.map(({id,name})=>[id,name]), ['technical','Technical inquiry'], ['demo','Demonstration request'], ['licensing','FPGA licensing']];
const select = (name,title,choices) => `<label>${title}<select name="${name}">${choices.map(([id,name])=>`<option value="${esc(name)}" data-key="${id}">${esc(name)}</option>`).join('')}</select></label>`;
const subhead = (name,title,description) => `<div class="intro wrap">${label(name)}<h1>${esc(title)}</h1><p class="lede">${esc(description)}</p></div>`;
const figure = (name, alt, immediate=false) => `<img class="art" src="assets/${name}.webp" srcset="assets/${name}-sm.webp 768w, assets/${name}.webp 1536w" sizes="(max-width: 800px) 100vw, 65vw" alt="${esc(alt)}" width="1536" height="1024" ${immediate?'fetchpriority="high"':'loading="lazy"'} decoding="async">`;

function pipeline(items) {
  return `<ol class="flow" aria-label="Conceptual processing stages">${items.map((item,i)=>`<li>${i?icon('right'):''}<span>${esc(item)}</span></li>`).join('')}</ol>`;
}
const nav = [['index','Home'],['technologies','Technologies'],['fpga','FPGA IP'],['research','Research'],['projects','Projects'],['services','Services'],['about','About']];
const tagline = company.tagline.join(' ');
const preview = company.base+'assets/jdi-lab-preview.png';
const previewAlt = esc(`${company.short} — ${tagline} Neurotechnology, embedded AI and FPGA.`);
const logo = (file, width, height) =>
  `<a class="logo" href="index.html" aria-label="JDI Lab home"><img src="assets/${file}.svg" alt="" width="${width}" height="${height}"></a>`;
function header(page) {
  return `<a href="#main" class="skip">Skip to content</a>
  <header class="bar">
    <nav class="wrap" aria-label="Main">
      ${logo('jdi-lab',152,35)}
      <button id="menu" hidden aria-expanded="false" aria-controls="navigation" aria-label="Open menu"><span></span><span></span></button>
      <div id="navigation">${nav.map(([id,title])=>`<a href="${id}.html"${page===id?' aria-current="page"':page==='chip-design'&&id==='projects'?' aria-current="location"':''}>${title}</a>`).join('')}
        <a class="mobile-link" href="leadership.html">Leadership</a><a class="mobile-link" href="${projectContact(page)}">Contact</a>
      </div>
      <a class="btn small" href="${projectContact(page)}"><span>Discuss a project</span><span>Contact</span>${icon('out')}</a>
    </nav>
  </header>`;
}
function invitation(page) {
  if (['contact','thanks','404'].includes(page)) return '';
  if (['index','services'].includes(page)) return `<aside class="invite project-invite"><div class="wrap">
    <div>${label('Work with JDI Lab')}<h2>Let’s discuss your project</h2>
      <p>Share a non-confidential overview of your target hardware and the problem you want to solve.</p></div>
    <div class="invite-links">${link('contact.html','Discuss a project','btn','out')}${link('mailto:'+company.email,company.email,'text-link','mail')}</div>
  </div></aside>`;
  return `<aside class="invite"><div class="wrap">
    <div>${label('Work with us')}<h2>What are you building?</h2></div>${link(projectContact(page),'Discuss a project','btn','out')}
  </div></aside>`;
}
function footer(page) {
  return `${invitation(page)}
  <footer><div class="wrap">
    <div class="footgrid">
      <div>${logo('jdi-corporate',226,40)}<p>${esc(tagline)}</p></div>
      <div><h2>Explore</h2>${nav.slice(1,5).map(([id,title])=>link(id+'.html',title,'',false)).join('')}${link('chip-design.html','Chip design','',false)}</div>
      <div><h2>Company</h2>${[['about','About the lab'],['leadership','Leadership'],['services','Services'],['contact','Contact']].map(([id,title])=>link(id+'.html',title,'',false)).join('')}</div>
      <div><h2>Get in touch</h2>${link('mailto:'+company.email,company.email,'',false)}${link(company.linkedin,'JDI Lab on LinkedIn','')}${link(company.harpreetLinkedin,'Harpreet on LinkedIn','')}</div>
    </div>
    <div class="legal"><span>© ${new Date().getUTCFullYear()} ${company.name}</span>${link('#top','Back to top','','up')}</div>
  </div></footer>`;
}

function document(page, content, structured=[]) {
  const [name,description] = pages[page];
  const url = company.base+(page==='index'?'':page+'.html');
  const title = esc(page==='index'?company.name+' | '+name:name+' | '+company.short);
  const hidden = ['404','thanks'].includes(page);
  const extraStyles = page==='chip-design' ? 'chip-gallery.css' :
    ['index','services','projects','contact'].includes(page) ? 'engineering.css' : '';
  const schema = {'@context':'https://schema.org','@graph':[
    {'@type':'Organization','@id':company.base+'#organization', name:company.name, alternateName:company.short, url:company.base, logo:company.base+'assets/jdi-lab-512.png', slogan:tagline, email:company.email, sameAs:company.linkedin,
      knowsAbout:pillars.map(p=>p.title),address:{'@type':'PostalAddress',addressLocality:'Surrey',addressRegion:'BC',addressCountry:'CA'}},
    {'@type':page==='contact'?'ContactPage':page==='about'?'AboutPage':'WebPage',url,name,description,publisher:{'@id':company.base+'#organization'}}, ...structured
  ]};
  return `<!doctype html>
<html lang="en" id="top">
<head>
  <meta charset="utf-8">
  ${page==='404'?`<base href="${new URL(company.base).pathname}">`:''}
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="theme-color" content="#050b18">
  <meta name="referrer" content="strict-origin-when-cross-origin">
  ${hidden?'<meta name="robots" content="noindex">':`<link rel="canonical" href="${url}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${company.short}">
  <meta property="og:title" content="${title}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="${preview}">
  <meta property="og:image:type" content="image/png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="${previewAlt}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${title}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${preview}">
  <meta name="twitter:image:alt" content="${previewAlt}">
  <script type="application/ld+json">${JSON.stringify(schema).replaceAll('<','\\u003c')}</script>`}
  <link rel="icon" href="favicon.ico" sizes="16x16 32x32 48x48 64x64">
  <link rel="icon" href="assets/favicon.svg?v=06" type="image/svg+xml" sizes="any">
  <link rel="apple-touch-icon" sizes="180x180" href="assets/apple-touch-icon.png">
  <link rel="preload" as="font" href="assets/fonts/space-grotesk.woff2" type="font/woff2" crossorigin>
  <link rel="preload" as="font" href="assets/fonts/inter.woff2" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="style.css?v=08">${extraStyles?`\n  <link rel="stylesheet" href="${extraStyles}?v=1">`:''}
  <script>document.documentElement.classList.add('menu-pending')</script>
  <script src="script.js?v=08" defer onerror="document.documentElement.classList.remove('menu-pending')"></script>${page==='projects'?'\n  <script src="project-inquiries.js?v=1" defer></script>':''}
</head>
<body class="page-${page}">
  ${header(page)}
  <main id="main" tabindex="-1">${content}</main>
  ${footer(page)}
</body>
</html>
`;
}
module.exports = {esc, count, icon, link, label, contact, topics, select, subhead, figure, pipeline, document};
