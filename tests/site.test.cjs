const {test}=require('node:test');
const assert=require('node:assert/strict');
const path=require('node:path');
const fs=require('node:fs');
const {JSDOM}=require('jsdom');
const {pages, company, products, services, publications, chipFigures, layoutGallery}=require('../site/content.cjs');
const dist=path.join(__dirname,'../dist');
const read=file=>fs.readFileSync(path.join(dist,file),'utf8');
const url=id=>company.base+(id==='index'?'':id+'.html');
const html=id=>read(id+'.html');

function open(t,id='index',query='',interactive=true) {
  const dom=new JSDOM(html(id),{url:url(id)+query,runScripts:'outside-only',pretendToBeVisual:true});
  t.after(()=>dom.window.close());
  const {window}=dom, {document}=window;
  const media=new Map();
  window.matchMedia=key=>{
    if(!media.has(key))media.set(key,Object.assign(new window.EventTarget(),{matches:true}));
    return media.get(key);
  };
  if(interactive)window.eval(read('script.js'));
  const get=selector=>document.querySelector(selector);
  const input=(selector,value,type='input')=>{
    get(selector).value=value;
    get(selector).dispatchEvent(new window.Event(type,{bubbles:true}));
  };
  return {window,document,media,get,input};
}

test('all generated pages have unique IDs, working links, accessible landmarks and local assets', t=>{
  const docs=new Map(Object.keys(pages).map(id=>[id,open(t,id,'',false).document]));
  for(const [id,doc] of docs){
    for(const selector of ['main','h1','nav[aria-label="Main"]','footer'])assert.equal(doc.querySelectorAll(selector).length,1,id+' '+selector);
    const ids=[...doc.querySelectorAll('[id]')].map(el=>el.id);
    assert.equal(ids.length,new Set(ids).size,id);
    for(const el of doc.querySelectorAll('[aria-controls],[aria-labelledby],[aria-describedby]')){
      for(const attr of ['aria-controls','aria-labelledby','aria-describedby']){
        if(el.hasAttribute(attr))assert.ok(doc.getElementById(el.getAttribute(attr)),id+' '+attr);
      }
    }
    for(const anchor of doc.links){
      const target=new URL(anchor.href);
      if(!target.href.startsWith(company.base)){
        assert.ok(['https:','mailto:'].includes(target.protocol),target.href);
        continue;
      }
      const file=target.pathname.slice(new URL(company.base).pathname.length).replace(/\.html$/,'')||'index';
      if(anchor.matches('.layout-view')){
        assert.match(file,/^assets\/chip\/[a-z0-9-]+\.webp$/);
        assert.ok(fs.statSync(path.join(dist,file)).isFile(),file);
        continue;
      }
      assert.ok(docs.has(file),id+' -> '+target.href);
      if(target.hash)assert.ok(docs.get(file).getElementById(target.hash.slice(1)),target.href);
    }
    for(const el of doc.querySelectorAll('img,script[src],link:not([rel="canonical"])')){
      const file=new URL(el.src||el.href).pathname;
      assert.ok(fs.statSync(path.join(dist,file)).isFile(),file);
      if(el.tagName==='IMG')assert.ok(el.hasAttribute('alt'));
    }
  }
});

test('homepage, technologies and organization metadata agree on the four pillars',t=>{
  const names=['Neurotechnology','Neuromorphic Computing','Hardware Acceleration','ASIC & Physical Design Research'];
  const home=open(t,'index','',false), tech=open(t,'technologies','',false);
  const links=[...home.document.querySelectorAll('.areas a')];
  assert.deepEqual(links.map(a=>a.textContent.trim()),names);
  assert.deepEqual(links.map(a=>a.hash),['#neural','#neuromorphic','#fpga','#asic']);
  assert.deepEqual([...tech.document.querySelectorAll('.pillars > .split h2')].map(h=>h.textContent),names);
  for(const link of links){
    assert.equal(link.pathname,'/technologies.html');
    assert.equal(tech.get(link.hash+' h2').textContent,link.textContent.trim());
    assert.ok(tech.get(link.hash+' a[href]'));
  }
  for(const id of ['edge','tools'])assert.ok(tech.get('#'+id+':not(.pillars > *)'));
  const org=JSON.parse(home.get('script[type="application/ld+json"]').textContent)['@graph'][0];
  assert.deepEqual(org.knowsAbout,names);
});

test('board tests, illustrations and the smaller simulation have distinct descriptions',t=>{
  const home=open(t), fpga=open(t,'fpga'), tech=open(t,'technologies');
  const projects=open(t,'projects'), chip=open(t,'chip-design');
  for(const [href,id] of [['chip-design.html','chip-design'],['projects.html#inference','inference']]){
    assert.equal(home.get(`.feature[href="${href}"] h3`).textContent,projects.get('#'+id+' h2').textContent);
  }
  assert.equal(home.get('.feature[href="projects.html#inference"] .concept span').textContent,'Concept illustration');
  assert.equal(fpga.get('.concept figcaption').textContent,'Concept illustration');
  assert.doesNotMatch(fpga.get('main').textContent,/in preparation|coming soon/i);
  assert.equal(tech.get('#experiment p:not(.eyebrow)').textContent,fpga.get('#snn p:not(.eyebrow)').textContent);
  assert.match(fpga.get('#snn').textContent,/voltage reaches the threshold/);
  assert.match(chip.get('.chip-intro').textContent,/simulation of the smaller circuit/);
  assert.match(chip.get('.chip-notes').textContent,/single-weight demo passed seven functional checks/);
  assert.match(chip.get('#weight-update .lede').textContent,/89.*90.*reads back 90/);
  assert.ok(open(t,'leadership').get('#harpreet a[href="chip-design.html"]'));
  assert.ok(open(t,'about').get('.milestone a[href="chip-design.html"]'));
  const paper=open(t,'research').get('#speech');
  for(const href of [publications[0].abstract,publications[0].url,'https://doi.org/'+publications[0].doi]){
    assert.ok(paper.querySelector(`a[href="${href}"]`),href);
  }
});

test('chip figures are linked from the site and remain accessible without JavaScript',t=>{
  for(const id of ['index','projects','technologies']){
    assert.ok(open(t,id,'',false).get('main a[href="chip-design.html"]'),id);
  }
  const {document,get}=open(t,'chip-design','',false);
  assert.equal(document.querySelectorAll('.layout-figure:not([hidden])').length,11);
  assert.equal(chipFigures.length,7);
  assert.ok(get('.trace-controls').hidden);
  const figures=[...chipFigures,...layoutGallery];
  for(const f of figures){
    const card=get('#'+f.id);
    assert.equal(card.querySelector('a').href,company.base+'assets/chip/'+f.id+'.webp');
    assert.equal(card.querySelector('img').alt,f.alt);
    assert.ok(f.focus.every(n=>n>=0 && n<=1));
    assert.ok(card.querySelector('figcaption').textContent.includes(f.caption));
    assert.equal(card.querySelector('.mono').textContent,f.tool||`${f.width} × ${f.height}`);
    const file=fs.readFileSync(path.join(dist,'assets/chip/'+f.id+'.webp'));
    assert.equal(file.toString('ascii',8,12),'WEBP');
    assert.equal(file.toString('ascii',12,16),'VP8L');
    const size=file.readUInt32LE(21);
    assert.deepEqual([(size & 16383)+1,((size>>>14) & 16383)+1],[f.width,f.height]);
  }
  assert.deepEqual(fs.readdirSync(path.join(dist,'assets/chip')).sort(),
    [...figures.map(f=>f.id+'.webp'),'controller-path-preview.webp'].sort());
});

test('gallery preserves the four supplied resolutions and stays separate from the demo steps',t=>{
  const {document,get}=open(t,'chip-design');
  const views=[...document.querySelectorAll('#layout-gallery figure')];
  assert.ok(get('.chip-intro a[href="#layout-gallery"]'));
  assert.deepEqual(views.map(el=>[el.id,el.querySelector('img').width,el.querySelector('img').height]),[
    ['block-placement',3840,3000],['single-block',3200,2400],
    ['routing-density',2800,3000],['track-crossings',2400,2400]
  ]);
  for(const view of views){
    const image=view.querySelector('img'),link=view.querySelector('a');
    assert.equal(image.src,link.href);
    assert.equal(image.getAttribute('loading'),'lazy');
    assert.ok(image.alt.trim());
    assert.ok(link.getAttribute('aria-label').includes(view.querySelector('h3').textContent));
    assert.ok(!view.hidden);
  }
  assert.deepEqual([...document.querySelectorAll('.trace-controls button')].map(b=>b.getAttribute('aria-controls')),
    ['update-detail','read','sum','write']);
  assert.equal(open(t,'index').get('link[href^="chip-gallery.css"]'),null);
});

test('trace controls show the selected step and the viewer uses the full-resolution image',t=>{
  const {document,get}=open(t,'chip-design','',false);
  const viewer=get('#layout-viewer');
  viewer.showModal=()=>{viewer.open=true;};
  viewer.close=()=>{viewer.open=false;};
  document.defaultView.eval(read('script.js'));
  assert.equal(get('.trace-controls').hidden,false);
  assert.equal(get('.trace-views figure:not([hidden])').id,'update-detail');
  for(const id of ['read','sum','write','update-detail']){
    get('.trace-controls [aria-controls="'+id+'"]').click();
    assert.equal(get('.trace-controls [aria-pressed="true"]').getAttribute('aria-controls'),id);
    assert.deepEqual([...document.querySelectorAll('.trace-views figure:not([hidden])')].map(f=>f.id),[id]);
  }
  for(const id of ['metal-layers','controller-path','update-detail',...layoutGallery.map(f=>f.id)]){
    get('#'+id+' .layout-view').click();
    assert.ok(viewer.open);
    assert.equal(get('.viewer-canvas img').src,company.base+'assets/chip/'+id+'.webp');
    assert.equal(get('.viewer-canvas img').alt,get('#'+id+' img').alt);
    assert.equal(get('#viewer-title').textContent,get('#'+id+' figcaption').firstElementChild.textContent);
    assert.equal(get('.viewer-canvas img').dataset.x,get('#'+id+' a').dataset.x);
    assert.equal(get('#viewer-zoom').textContent,'Zoom in');
    get('#viewer-zoom').click();
    assert.ok(get('.viewer-canvas').classList.contains('magnified'));
    get('#viewer-zoom').click();
    assert.equal(get('.viewer-canvas').classList.contains('magnified'),false);
    get('#viewer-close').click();
    assert.equal(viewer.open,false);
  }
});

test('search metadata, social images and sitemap include only public content pages',t=>{
  const sitemap=read('sitemap.xml');
  const titles=new Set();
  assert.equal(company.base,'https://jitdatainsights.com/');
  assert.ok(read('robots.txt').includes('Sitemap: https://jitdatainsights.com/sitemap.xml'));
  assert.equal(open(t,'404','',false).get('base').getAttribute('href'),'/');
  for(const id of Object.keys(pages)){
    const {document,get}=open(t,id,'',false);
    assert.ok(!titles.has(document.title));titles.add(document.title);
    const entry='<loc>'+url(id)+'</loc>';
    if(['404','thanks'].includes(id)){
      assert.equal(get('meta[name=robots]').content,'noindex');
      assert.equal(get('meta[property="og:image"],meta[name="twitter:image"]'),null);
      assert.ok(!sitemap.includes(entry));
    }else{
      assert.equal(get('link[rel=canonical]').href,url(id));
      assert.equal(get('meta[property="og:url"]').content,url(id));
      assert.equal(get('meta[property="og:title"]').content,document.title);
      const image=company.base+'assets/jdi-lab-preview.png';
      assert.equal(get('meta[property="og:image"]').content,image);
      assert.equal(get('meta[property="og:image:type"]').content,'image/png');
      assert.equal(get('meta[property="og:image:width"]').content,'1200');
      assert.equal(get('meta[property="og:image:height"]').content,'630');
      assert.equal(get('meta[name="twitter:image"]').content,image);
      assert.equal(get('meta[name="twitter:card"]').content,'summary_large_image');
      assert.equal(get('meta[name="twitter:title"]').content,document.title);
      assert.equal(get('meta[name="twitter:description"]').content,get('meta[name="description"]').content);
      assert.equal(get('meta[property="og:image:alt"]').content,get('meta[name="twitter:image:alt"]').content);
      assert.match(get('meta[name="twitter:image:alt"]').content,/Where Neuroscience Meets Silicon/);
      assert.ok(sitemap.includes(entry));
      const org=JSON.parse(get('script[type="application/ld+json"]').textContent)['@graph'][0];
      assert.equal(org.name,company.name);
      assert.equal(org.slogan,company.tagline.join(' '));
      assert.equal(org.logo,company.base+'assets/jdi-lab-512.png');
    }
  }
});

test('JDI Lab artwork, home links and icons appear on every page',t=>{
  for(const id of Object.keys(pages)){
    const {get}=open(t,id,'',false);
    for(const [tag,asset] of [['header','jdi-lab'],['footer','jdi-corporate']]){
      const home=get(tag+' .logo');
      assert.equal(home.href,company.base+'index.html',id);
      assert.equal(home.getAttribute('aria-label'),'JDI Lab home');
      assert.equal(home.querySelector('img').src,company.base+'assets/'+asset+'.svg');
      assert.equal(home.textContent.trim(),'');
    }
    const slogan='Where Neuroscience Meets Silicon.';
    assert.equal(get('footer p').textContent,slogan);
    if(id==='index'){
      assert.equal(get('.lab-research h2').textContent,slogan);
      assert.equal(get('h1').textContent,'FPGA engineering & embedded AI');
      assert.ok(get('.lab-research .visual .hotspot'));
      assert.ok(get('.engineering-hero a[href="chip-design.html"] img[src="assets/chip/metal-layers.webp"]'));
    }
    assert.equal(get('link[rel=icon][sizes=any]').href.split('?')[0],company.base+'assets/favicon.svg');
    assert.equal(get('link[href="favicon.ico"]').rel,'icon');
    assert.equal(get('link[rel=apple-touch-icon]').href,company.base+'assets/apple-touch-icon.png');
  }
});

test('published brand images match the browser, email and sharing dimensions',()=>{
  for(const [name,w,h] of [['jdi-lab-preview',1200,630],['jdi-lab-512',512,512],['apple-touch-icon',180,180],['jdi-email',144,144]]){
    const png=fs.readFileSync(path.join(dist,'assets',name+'.png'));
    assert.equal(png.toString('ascii',1,4),'PNG',name);
    assert.deepEqual([png.readUInt32BE(16),png.readUInt32BE(20)],[w,h],name);
  }
  const ico=fs.readFileSync(path.join(dist,'favicon.ico'));
  assert.equal(ico.readUInt16LE(2),1);
  assert.deepEqual(Array.from({length:ico.readUInt16LE(4)},(_,i)=>ico[6+16*i]),[16,32,48,64]);
  for(const name of ['jdi-lab','jdi-corporate','jdi-traces','favicon']){
    const source=read('assets/'+name+'.svg');
    assert.match(source,/<svg[^>]+viewBox=/,name);
    assert.doesNotMatch(source,/<(script|image|foreignObject)\b/i,name);
  }
});

test('all primary navigation, research, and native contact fields work without JavaScript',t=>{
  for(const id of Object.keys(pages)){
    const {get}=open(t,id,'',false);
    assert.equal(get('#menu').hidden,true);
    assert.equal(get('#navigation').hidden,false);
    assert.ok(get('main').textContent.trim());
  }
  const {document}=open(t,'research','',false);
  assert.equal(document.querySelectorAll('article').length,publications.length);
  for(const p of publications)assert.ok([...document.links].some(a=>a.href===p.url));
});

test('menu closes on Escape, destination click, focus exit and resize',t=>{
  const {window,document,get,media}=open(t);
  const menu=get('#menu');
  menu.click();
  assert.equal(menu.getAttribute('aria-expanded'),'true');
  document.dispatchEvent(new window.KeyboardEvent('keydown',{key:'Escape'}));
  assert.equal(document.activeElement, menu);
  assert.equal(menu.getAttribute('aria-expanded'),'false');
  menu.click();
  get('#navigation a').addEventListener('click',e=>e.preventDefault());
  get('#navigation a').click();
  assert.equal(menu.getAttribute('aria-expanded'),'false');
  menu.click();get('main a').focus();
  assert.equal(menu.getAttribute('aria-expanded'),'false');
  menu.click();
  media.get('(max-width: 1020px)').dispatchEvent(new window.Event('change'));
  assert.equal(menu.getAttribute('aria-expanded'),'false');
});

test('motion respects device settings and hotspot disclosures are mutually exclusive',t=>{
  const {document,get,window}=open(t);
  assert.equal(get('.motion').getAttribute('aria-label'),'Play animation');
  get('.motion').click();assert.ok(get('.playing'));
  get('.motion').click();assert.ok(!get('.playing'));
  get('.brain button').click();assert.equal(get('#pop-brain').hidden,false);
  get('.die button').click();assert.ok(get('#pop-brain').hidden && !get('#pop-die').hidden);
  document.dispatchEvent(new window.KeyboardEvent('keydown',{key:'Escape'}));
  assert.ok(get('#pop-die').hidden);
  assert.equal(document.activeElement,get('.die button'));
});

test('publication search combines keywords and topics and supports reset',t=>{
  const {get,input,document}=open(t,'research');
  const visible=()=>[...document.querySelectorAll('article:not([hidden])')].map(el=>el.id);
  input('#query','eeg');assert.deepEqual(visible(),['speech']);
  input('#topic','Machine learning','change');assert.deepEqual(visible(),[]);
  assert.match(get('#result-total').textContent,/No results/);
  get('#clear-query').click();assert.equal(visible().length,publications.length);
});

test('simulated spiking responds to drive and leak and resets to the original trace',t=>{
  const {get,input}=open(t,'technologies');
  const trace=get('#trace').getAttribute('d');
  assert.equal(get('#spikes').textContent,'15 spikes');
  input('#drive',0);assert.equal(get('#spikes').textContent,'0 spikes');
  input('#drive',18);input('#leak',30);assert.equal(get('#spikes').textContent,'0 spikes');
  input('#leak',0);assert.equal(get('#spikes').textContent,'20 spikes');
  get('#reset-model').click();assert.equal(get('#trace').getAttribute('d'),trace);
});

test('product and service calls to action preselect only existing inquiry options',t=>{
  const {document}=open(t,'fpga');
  const calls=[...document.querySelectorAll('.product a'),...open(t,'services').document.querySelectorAll('.service-grid a[href^="contact.html?"]')];
  assert.equal(calls.length,products.length*3+services.length);
  for(const a of calls){
    const target=new URL(a.href);
    const {get}=open(t,'contact',target.search);
    assert.equal(get('[name=category]').selectedOptions[0].dataset.key,target.searchParams.get('topic'));
    assert.equal(get('[name=design]').selectedOptions[0].dataset.key,target.searchParams.get('design')||'');
  }
  const {get}=open(t,'contact','?topic=unknown&design=bad&message=forged');
  assert.equal(get('[name=category]').value,'General inquiry');
  assert.equal(get('textarea').value,'');
});

test('homepage presents services and engineering evidence before the research feature',t=>{
  const {document,get}=open(t,'index','',false);
  assert.ok(get('#home a[href="contact.html"]'));
  assert.ok(get('#home a[href="projects.html"]'));
  assert.ok(get('#services a[href="services.html"]'));
  assert.deepEqual([...document.querySelectorAll('.service-links a')].map(a=>a.hash),['#hardware','#asic','#firmware']);
  const sections=[...document.querySelectorAll('main > section, main > nav')];
  assert.deepEqual(sections.slice(0,6).map(s=>s.id),['home','services','projects','fpga-ip','technologies','research']);
  assert.equal(get('#projects .feature').getAttribute('href'),'projects.html#inference');
  assert.ok(get('#research a[href="technologies.html#experiment"]'));
  assert.ok(get('#research a[href="research.html#speech"]'));
  assert.ok(get('#mission a[href="leadership.html"]'));
  assert.ok(get('.invite a[href="contact.html"]'));
});

test('all seven services lead to public examples and back to the matching inquiry',t=>{
  const servicesPage=open(t,'services','',false), cases=open(t,'projects','',false);
  const expected={hardware:'inference',asic:'chip-design',firmware:'stm32',ai:'bci',
    sensing:'recording',automation:'dataset',collaboration:'simulator'};
  const records=JSON.parse(servicesPage.get('script[type="application/ld+json"]').textContent)['@graph']
    .filter(item=>item['@type']==='Service');
  assert.equal(records.length,Object.keys(expected).length);
  assert.equal(services.length,records.length);
  for(const [id,example] of Object.entries(expected)){
    const section=servicesPage.get('#'+id);
    assert.equal(section.querySelectorAll('a').length,2);
    assert.ok(section.querySelector('.scope').textContent.length>35);
    const project=section.querySelector('a[href^="projects.html"]');
    assert.equal(project.href,company.base+'projects.html#'+example);
    const direct=section.querySelector('a[href^="contact.html"]');
    const fromProject=cases.get('#'+example+' a[href^="contact.html"]');
    assert.equal(fromProject.href,direct.href);
    assert.equal(fromProject.search,'?topic='+id);
    const heading=section.querySelector('h2').textContent;
    assert.equal(open(t,'contact',fromProject.search).get('select[name=category]').value,heading);
    const record=records.find(r=>r.url===company.base+'services.html#'+id);
    assert.equal(record.name,heading);
    assert.equal(record.description,section.querySelector('p').textContent);
    assert.equal(record.provider['@id'],company.base+'#organization');
  }
});

test('project header follows a visible selected case and clears stale or invalid topics',t=>{
  const {document,window,get}=open(t,'projects','#inference');
  let active;
  window.IntersectionObserver=class {
    constructor(callback){this.notify=isIntersecting=>callback([{isIntersecting}],this);}
    observe(article){this.article=article;active=this;}
    disconnect(){active=null;}
  };
  assert.ok(get('script[src^="project-inquiries.js"]'));
  window.eval(read('project-inquiries.js'));
  const check=topic=>{
    const links=document.querySelectorAll('header .btn,header a.mobile-link[href^="contact"],.invite a');
    assert.equal(links.length,3);
    for(const link of links)assert.equal(link.getAttribute('href'),'contact.html'+(topic?'?topic='+topic:''));
  };
  const navigate=hash=>{
    window.history.replaceState(null,'',hash);
    window.dispatchEvent(new window.HashChangeEvent('hashchange'));
  };
  assert.equal(active.article.id,'inference');
  check('hardware');
  active.notify(false);
  check();
  active.notify(true);
  check('hardware');
  const first=active;
  navigate('#chip-design');
  first.notify(false);
  check('asic');
  navigate('#navigation');
  check();
  navigate('#missing?topic=hardware');
  check();
  assert.ok(get('#inference a[href="contact.html?topic=hardware"]'));
  assert.equal(open(t,'index').get('script[src^="project-inquiries.js"]'),null);
});

test('optional project context reaches the form without adding requirements or trusting URL values',t=>{
  for(const interactive of [true,false]){
    const {window,get}=open(t,'contact','?topic=asic&platform=ignored&timeline=ignored&region=ignored',interactive);
    const form=get('#contact-form');
    form.elements.name.value='Test visitor';
    form.elements.email.value='test@example.com';
    form.elements.message.value='Assess a hardware prototype';
    assert.ok(form.checkValidity());
    for(const [key,value] of Object.entries({platform:'Artix-7',timeline:'Next quarter',region:'Canada'})){
      const field=form.elements[key];
      assert.equal(field.required,false);
      assert.equal(field.value,'');
      assert.ok(field.maxLength>0 && field.labels.length);
      field.value=value;
    }
    let submission;
    form.addEventListener('submit',event=>{
      event.preventDefault();
      submission=new window.FormData(form);
    });
    form.requestSubmit();
    assert.equal(submission.get('platform'),'Artix-7');
    assert.equal(submission.get('region'),'Canada');
    assert.equal(submission.get('timeline'),'Next quarter');
    assert.equal(submission.get('_next'),company.base+'thanks.html');
    assert.equal(submission.get('_honey'),'');
    if(interactive)assert.equal(submission.has('design'),false);
  }
});

test('chip inquiries retain their topic and never send a stale FPGA selection',t=>{
  const chip=open(t,'chip-design');
  for(const selector of ['.chip-notes a[href^="contact"]','header .btn','.invite a']){
    assert.equal(chip.get(selector).search,'?topic=asic');
  }
  const {get,input,window}=open(t,'contact','?topic=asic&design=qsnn');
  const design=get('[name=design]'), form=get('#contact-form');
  function checkChip(){
    const data=new window.FormData(form);
    assert.equal(data.get('category'),'Chip design research');
    assert.equal(data.has('design'),false);
    assert.ok(design.disabled && design.closest('label').hidden);
    assert.equal(design.selectedIndex,0);
  }
  checkChip();
  input('[name=category]','FPGA engineering','change');
  assert.ok(!design.disabled && !design.closest('label').hidden);
  input('[name=design]','SNN','change');
  assert.equal(new window.FormData(form).get('design'),'SNN');
  input('[name=category]','Chip design research','change');
  checkChip();
});

test('leadership portraits match the person shown and their structured data',t=>{
  const {get}=open(t,'leadership','',false);
  const graph=JSON.parse(get('script[type="application/ld+json"]').textContent)['@graph'];
  for(const [id,name,size] of [['harpreet','Harpreet Singh',1254],['gurjit','Gurjit Singh',600]]){
    const img=get(`#${id} img`);
    const person=graph.find(item=>item['@type']==='Person'&&item.name===name);
    assert.equal(img.alt,name);
    assert.equal(new URL(img.src).pathname,`/assets/${id}.webp`);
    assert.deepEqual([img.width,img.height],[size,size]);
    assert.equal(person.image,img.src);
  }
});

test('LinkedIn links identify the company and its CEO separately',t=>{
  const lab='https://www.linkedin.com/company/jitdatainsights/';
  const ceo='https://www.linkedin.com/in/harpreet-singh-b42942213/';
  for(const id of Object.keys(pages)){
    const {get}=open(t,id,'',false);
    assert.equal(get(`footer a[href="${lab}"]`).textContent,'JDI Lab on LinkedIn',id);
    assert.equal(get(`footer a[href="${ceo}"]`).textContent,'Harpreet on LinkedIn',id);
    if(id==='about'||id==='contact')assert.ok(get(`main a[href="${lab}"]`),id);
    if(id==='contact')assert.ok(get(`.direct a[href="${ceo}"]`));
    if(id==='404'||id==='thanks')continue;
    const graph=JSON.parse(get('script[type="application/ld+json"]').textContent)['@graph'];
    const org=graph.find(item=>item['@type']==='Organization');
    assert.equal(org.sameAs,lab,id);
    if(id==='leadership'){
      const founder=graph.find(item=>item['@type']==='Person'&&item.name==='Harpreet Singh');
      assert.equal(founder.jobTitle,'CEO & Co-Founder');
      assert.equal(founder.worksFor['@id'],org['@id']);
      assert.equal(founder.sameAs,ceo);
      assert.ok(get(`#harpreet a[href="${ceo}"]`));
    }
  }
});

test('the public contact address is consistent in links, structured data and the form',t=>{
  const address='contact@jitdatainsights.com';
  assert.equal(company.email,address);
  for(const id of Object.keys(pages)){
    const {document,get}=open(t,id,'',false);
    const links=[...document.querySelectorAll('a[href^="mailto:"]')];
    assert.equal(links.length,['contact','index','services'].includes(id)?2:1,id);
    if(['index','services'].includes(id))assert.ok(get('.invite a[href^="mailto:"]'),id);
    assert.ok(get('footer a[href^="mailto:"]'),id);
    for(const link of links){
      assert.equal(link.href,'mailto:'+address,id);
      assert.equal(link.textContent.trim(),address,id);
    }
    const schema=get('script[type="application/ld+json"]');
    if(schema)assert.equal(JSON.parse(schema.textContent)['@graph'][0].email,address,id);
    if(id==='contact')assert.equal(get('form').action,'https://formsubmit.co/'+address);
    assert.doesNotMatch(html(id),/@gmail\.com/i,id);
  }
});

test('native form validation, reply email, spam protection and confirmation destination are preserved',t=>{
  const {get,window}=open(t,'contact','',false);
  const form=get('form');
  assert.equal(form.method,'post');
  assert.equal(form.elements._next.value,'https://jitdatainsights.com/thanks.html');
  assert.equal(form.noValidate,false);
  assert.ok(form.elements._honey);
  assert.ok(!get('[name=_cc],[name=_captcha],[name=_autoresponse]'));
  assert.equal(form.checkValidity(),false);
  for(const field of form.querySelectorAll('input:not([type=hidden]),select,textarea'))assert.ok(field.labels.length);
  form.elements.name.value='Test visitor';
  form.elements.email.value='invalid';
  form.elements.message.value='Discuss my FPGA project';
  assert.equal(form.checkValidity(),false);
  form.elements.email.value='test@example.com';
  assert.equal(form.checkValidity(),true);
  const data=new window.FormData(form);
  assert.equal(data.get('message'),form.elements.message.value);
  assert.equal(data.get('email'),'test@example.com');
  assert.equal(open(t,'thanks').get('main a').href,company.base+'index.html');
});

test('publication directory does not include source code, owner notes or developer files',()=>{
  const files=fs.readdirSync(dist,{recursive:true}).map(String);
  assert.deepEqual(files.filter(file=>/^((node_modules|site|tools|tests)(\/|$)|\.)|\.(md|cjs|pem|lic|docx)$/.test(file)),[]);
  assert.ok(files.includes('assets/jdi-lab-preview.png'));
  assert.ok(!files.includes('assets/social.jpg'));
});
