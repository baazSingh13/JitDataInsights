const {company, pillars, supportingAreas, neuronRule, publications, projects, products, services, chipFigures, layoutGallery} = require('./content.cjs');
const {esc, count, icon, link, label, contact, topics, select, subhead, figure, pipeline, document} = require('./components.cjs');

function home() {
  const controller = chipFigures.find(f=>f.id==='metal-layers');
  const overview = services.filter(s=>s.summary);
  return document('index',`
  <section id="home" class="engineering-hero">
    <div class="wrap hardware-intro">
      <div>
        ${label(company.name+' · Canada')}
        <h1>FPGA engineering <span>&amp; embedded AI</span></h1>
        <p class="lede">We help engineering teams run neural networks on FPGAs, prototype sensor electronics and develop firmware for embedded systems.</p>
        <div class="actions">${link('contact.html','Discuss a project','btn','out')}${link('projects.html','View projects','btn secondary')}</div>
      </div>
      <div class="layout-field">
        <a class="layout-sample" href="chip-design.html" aria-label="Explore the routed Sky130 ASIC layout in KLayout">
          <div class="drawing">${chipImage(controller,true)}</div>
          <div class="sample-caption"><span class="mono">KLayout</span><span>Sky130 · Routed ASIC layout</span>${icon('out')}</div>
        </a>
      </div>
    </div>
  </section>
  <section id="services" class="service-overview band">
    <div class="wrap">
      <div class="row-title"><h2>Engineering services</h2>${link('services.html','All services')}</div>
      <div class="service-links">${overview.map(s=>`<a href="services.html#${s.id}">
        ${icon(s.icon)}<h3>${esc(s.name)}</h3>${icon('out')}<p>${esc(s.summary)}</p>
      </a>`).join('')}</div>
    </div>
  </section>
  ${selectedProjects()}
  <section class="band" id="fpga-ip"><div class="wrap split section">
    <div>${label('Hardware acceleration · FPGA IP')}<h2>Neural inference on FPGAs</h2><p>Compare three approaches to neural inference, their target platforms and their development status. Ask about board compatibility, demonstrations or licensing.</p>${link('fpga.html','Compare FPGA designs','btn secondary')}</div>
    <div class="listing">${products.map(p=>`<a href="fpga.html#${p.id}"><span class="mono">${p.short}</span><strong>${p.name}</strong>${icon('right')}</a>`).join('')}</div>
  </div></section>
  <nav class="areas" id="technologies" aria-label="Four technology pillars">
    <div class="wrap">${pillars.map(a=>`<a href="technologies.html#${a.id}">${icon(a.icon)}<span>${esc(a.title)}</span>${icon('out')}</a>`).join('')}</div>
  </nav>
  ${researchFeature()}
  <section class="band"><div class="wrap section">
    <div class="row-title"><div>${label('How we work')}<h2>Planning an engineering project</h2></div>${link('services.html','Explore services')}</div>
    <ol class="method">
      <li><h3>Define the problem</h3><p>Identify the target device, the input signal and the timing or memory constraints. Agree on a practical scope and what the prototype should demonstrate.</p></li>
      <li><h3>Build a reference</h3><p>Choose representative inputs and a reference for comparison. Use them to guide the hardware design, firmware or model implementation.</p></li>
      <li><h3>Evaluate the prototype</h3><p>Compare the output with the reference, document the limits of the test and identify what still needs to be checked.</p></li>
    </ol>
  </div></section>
  <section class="section wrap split" id="mission">
    <div>${label('About JDI Lab')}<h2>Engineering and research in Surrey, Canada</h2></div>
    <div id="leadership"><p>JitDataInsights Lab Inc. is based in Surrey, British Columbia. CEO and co-founder Harpreet Singh leads the lab’s work on neural interfaces, embedded AI and FPGA acceleration.</p>
    <div class="actions">${link('about.html','About the lab')}${link('leadership.html','Meet the leadership')}</div></div>
  </section>
  <div id="contact"></div>`);
}

function selectedProjects() {
  const chip = projects.find(p=>p.id==='chip-design');
  const board = projects.find(p=>p.id==='inference');
  const game = projects.find(p=>p.id==='bci');
  return `<section class="section wrap" id="projects">
    <div class="row-title"><div>${label('Engineering projects')}<h2>Selected work</h2></div>${link('projects.html','All projects')}</div>
    <div class="features">
      <a class="feature" href="projects.html#inference">
        <div class="photo concept">${figure('silicon','Illustration of a silicon die on a circuit board')}<span>Concept illustration</span></div>
        <div class="meta">FPGA · Board prototype</div><h3>${esc(board.title)}</h3>
        <p>See how a programmable board classifies handwritten digits and sends the scores to a computer for comparison.</p>
        <span class="text-link">Read the case study ${icon('right')}</span>
      </a>
      <a class="feature" href="chip-design.html">
        <div class="photo chip-pair">${chipFigures.filter(f=>f.id==='controller-path'||f.id==='update-detail').map(f=>chipImage(f)).join('')}</div>
        <div class="meta">ASIC · Layout and simulation</div><h3>${esc(chip.title)}</h3>
        <p>Inspect the controller’s metal layers in KLayout and trace a single weight update in a separate OpenROAD demo.</p>
        <span class="text-link">Explore the layouts ${icon('right')}</span>
      </a>
      <a class="feature" href="projects.html#bci">
        <div class="photo concept">${figure('neuron','Illustration of a neuron and its connections')}<span>Concept illustration</span></div>
        <div class="meta">Neurotechnology · Research prototype</div><h3>${esc(game.title)}</h3>
        <p>Follow the steps from recording EEG and labelling trials to sending live commands to a browser game.</p>
        <span class="text-link">Read the case study ${icon('right')}</span>
      </a>
    </div>
  </section>`;
}

function researchFeature() {
  const recent = publications[0];
  const hotspots = [
    ['brain', 'Neural activity', 'A recording captures how signals change over time. A model learns to associate patterns in those signals with a task.', 'technologies.html#neural','Explore neural interfaces'],
    ['die', 'On-device inference', 'A programmable chip applies a trained model to incoming samples and sends the result to the application.', 'fpga.html','Explore FPGA designs']
  ];
  return `<section id="research" class="hero lab-research">
    <div class="wrap stage">
      <div class="hero-copy">
        ${label('Neuroscience and hardware research')}
        <h2>${esc(company.tagline[0])}<br> ${esc(company.tagline[1])}<br> <span>${esc(company.tagline[2])}</span></h2>
        <p class="lede">How does the timing of a spike affect a neural connection? Our interactive model shows when a neuron fires. Our Sky130 study explores how a digital circuit can use spike timing to adjust a connection.</p>
        <div class="actions">${link('research.html','Publications','btn secondary')}${link('technologies.html#experiment','Try the neuron model')}</div>
        <div class="paper-link">${link('research.html#'+recent.id,'EEG and inner speech · '+recent.year)}${link('technologies.html','Explore technologies')}</div>
      </div>
      <div class="visual" role="group" aria-label="Interactive concept illustration">
        ${figure('cortex','Concept illustration of neural pathways connecting a brain to a processor.')}
        <svg class="fibres" viewBox="0 0 1536 1024" aria-hidden="true">
          <path d="M747 524Q814 661 626 741"/><path d="M849 485Q890 679 803 790"/>
          <path d="M965 504Q902 675 1108 731"/><path d="M1012 537Q938 685 1170 763"/>
        </svg>
        ${hotspots.map(([id,title,body,url,cta])=>`<div class="hotspot ${id}">
          <button type="button" hidden aria-label="${title}" aria-expanded="false" aria-controls="pop-${id}">${icon('plus')}</button>
          <div class="popover" id="pop-${id}" hidden><h2>${title}</h2><p>${body}</p>${link(url,cta)}</div></div>`).join('')}
        <button class="motion" hidden type="button" aria-label="Pause animation">${icon('pause')}${icon('play')}</button>
      </div>
    </div>
  </section>`;
}

function technologySection(a) {
  return `<section id="${a.id}" class="line split">
    <div>${icon(a.icon)}<h2>${esc(a.title)}</h2><span class="meta">${esc(a.status)}</span></div>
    <div><p>${esc(a.description)}</p><p>${esc(a.use)}</p>
      ${a.related?`<div class="actions">${link(a.link,a.label)}${link(...a.related)}</div>`:link(a.link,a.label)}</div>
  </section>${a.id==='neuromorphic'?experiment():''}`;
}

function technologies() {
  return document('technologies',`
  ${subhead('Four technology pillars','From neural signals to circuits','We record brain activity, model how neurons fire, test inference on programmable hardware and study the physical layout of learning circuits.')}
  <div class="wrap stacked pillars">${pillars.map(technologySection).join('')}</div>
  <div class="band"><div class="wrap section">
    ${label('Supporting engineering')}
    ${supportingAreas.map(technologySection).join('')}
  </div></div>`);
}

function experiment() {
  return `<section class="experiment" id="experiment" aria-labelledby="demo-title">
    <div>${label('Interactive model')}<h2 id="demo-title">When does a neuron fire?</h2>
    <p>${esc(neuronRule)}</p>
    <p class="note">Simplified simulation over 120 steps in arbitrary units. The dashed line marks the firing threshold.</p>
    <div class="controls" hidden>
      <label for="drive">Input strength <output for="drive">18</output></label>
      <input type="range" min="0" max="45" step="1" value="18" id="drive">
      <label for="leak">Leak per step <output for="leak">10%</output></label>
      <input type="range" min="0" max="30" step="1" value="10" id="leak">
      <button type="button" class="text-link" id="reset-model">Reset model</button>
    </div></div>
    <div class="chart"><div class="chart-key"><span>Membrane voltage</span><strong role="status" id="spikes"></strong></div>
      <svg viewBox="0 0 520 230" role="img" aria-label="Simulated voltage over time, with a spike each time it reaches the dashed threshold.">
        <path d="M10 50h500 M10 90h500 M10 130h500 M10 170h500 M10 210h500" stroke="#273c55"/>
        <path d="M10 50h500" stroke="#bbabff" stroke-dasharray="6 6"/>
        <path id="trace" d="M10 210l35-160v160l35-160v160l35-160v160l35-160v160l35-160v160l35-160v160l35-160v160l35-160v160l35-160v160l35-160v160l35-160v160l35-160v160l35-160v160l35-160v160" stroke="#00d9ff" fill="none" stroke-width="2.2"/>
      </svg><span class="mono">Time steps →</span>
    </div>
  </section>`;
}

function fpga() {
  return document('fpga',`
  <div class="illustrated"><div class="wrap"><div>${label('Hardware acceleration · FPGA IP')}<h1>Neural accelerators</h1>
    <p class="lede">Compare engineering previews and research prototypes for AMD FPGAs. The Artix-7 case study shows how a spiking network classifies handwritten digits on a programmable board.</p>
    <p class="notice">Ask us about board compatibility, demonstrations and licensing availability for a specific design.</p>
    <div class="actions">${link('projects.html#inference','See the Artix-7 board test')}</div></div>
    <figure class="concept">${figure('silicon','Concept illustration of an integrated circuit package',true)}<figcaption>Concept illustration</figcaption></figure></div></div>
  <div class="wrap stacked">
    ${products.map(p=>`<section id="${p.id}" class="line split product"><div>
      ${label(p.short+' / '+p.state)}<h2>${p.name}</h2><p>${p.intro}</p>
      <div class="actions">${link(contact('technical',p.id),'Technical inquiry','btn secondary')}${link(contact('demo',p.id),'Request a demo')}</div>
      ${link(contact('licensing',p.id),'Ask about licensing')}
    </div><div class="diagram"><span class="mono">Conceptual data path</span>${pipeline(p.stages)}
      <dl><dt>Hardware</dt><dd>${p.platform}</dd><dt>Applications</dt><dd>${p.use}</dd></dl>
    </div></section>`).join('')}
  </div>`);
}

function research() {
  const topics = [...new Set(publications.map(p=>p.topic))];
  return document('research',`
  <div class="illustrated"><div class="wrap">
    <div>${label('Research library')}<h1>Research &amp; publications</h1><p class="lede">Conference papers and a master’s thesis by Harpreet Singh, covering EEG connectivity, inner speech and machine learning for network security.</p>
      <div class="actions">${link('projects.html','Browse engineering case studies')}</div></div>
    ${figure('neuron','Concept illustration of a neuron and its branching dendrites',true)}
  </div></div>
  <div class="wrap stacked">
    <div class="filters" hidden>
      <label>${icon('search')}<input id="query" aria-label="Search publications" type="search" placeholder="Search papers, authors or topics"></label>
      <select aria-label="Filter by topic" id="topic"><option value="">All topics</option>${topics.map(t=>`<option>${esc(t)}</option>`).join('')}</select>
      <button id="clear-query" type="button" class="text-link">Clear filters</button>
      <span id="result-total" role="status"></span>
    </div>
    ${publications.map(p=>`<article class="publication line" data-topic="${esc(p.topic)}" id="${p.id}">
      <div><span class="year">${p.year}</span><span class="meta">${esc(p.topic)}</span></div>
      <div><h2>${esc(p.title)}</h2><p class="authors">${esc(p.authors)}</p><p class="venue">${esc(p.venue)}</p>
      <p>${esc(p.summary)}</p><div class="actions">${p.abstract?link(p.abstract,'Conference abstract'):''}${link(p.url,p.label)}${p.doi?link('https://doi.org/'+p.doi,'DOI '+p.doi,'doi'):''}</div></div>
    </article>`).join('')}
  </div>`, publications.map(p=>({'@type':p.doi?'ScholarlyArticle':'Thesis',name:p.title,url:p.url,author:p.authors.split(/, | and /).map(name=>({'@type':'Person',name})),datePublished:String(p.year),identifier:p.doi,abstract:p.summary})));
}
function projectActions(project) {
  const service = services.find(s=>s.project===project.id);
  const links = (project.links || []).map(([url,name],i)=>link(url,name,i?'text-link':'btn'));
  if (service) links.push(link(contact(service.id),service.action,links.length?'text-link':'btn secondary'));
  return links.length?`<div class="actions">${links.join('')}</div>`:'';
}

function cases() {
  return document('projects',`
    ${subhead('Engineering projects','Engineering case studies','Explore Harpreet Singh’s prototypes and experiments. Each project describes the engineering question, the tools used and what the tests established.')}
    <div class="wrap stacked cases">
      <nav class="case-nav" aria-label="Case studies">${projects.map((p,i)=>`<a href="#${p.id}"><span class="mono">${count(i)}</span> ${esc(p.area)}</a>`).join('')}</nav>
      <div>${projects.map((p,i)=>`<article class="line" id="${p.id}">
        ${label(count(i)+' / '+p.state)}<h2>${esc(p.title)}</h2><p class="question">${esc(p.question)}</p>
        ${pipeline(p.flow)}
        <p>${esc(p.approach)}</p><p>${esc(p.outcome)}</p>
        <p class="stack">${p.stack.map(esc).join(' &nbsp; / &nbsp; ')}</p>
        ${projectActions(p)}
      </article>`).join('')}</div>
    </div>`);
}

function chipImage(f, immediate=false) {
  const preview = f.id==='controller-path'?'-preview':'';
  return `<img src="assets/chip/${f.id}${preview}.webp" width="${f.width}" height="${f.height}" alt="${esc(f.alt)}"
    ${immediate?'fetchpriority="high"':'loading="lazy"'} decoding="async">`;
}

function layoutFigure(f, immediate=false) {
  const heading = immediate?'h2':'h3';
  const info = f.tool || `${f.width} × ${f.height}`;
  const description = f.tool ? ' in '+f.tool : ' at full resolution';
  return `<figure class="layout-figure" id="${f.id}">
    <a class="layout-view" href="assets/chip/${f.id}.webp" aria-label="Enlarge ${esc(f.title+description)}"
      data-x="${f.focus[0]}" data-y="${f.focus[1]}">
      ${chipImage(f,immediate)}
      <span class="figure-bar"><span class="mono">${esc(info)}</span><span>Enlarge ${icon('expand')}</span></span>
    </a>
    <figcaption><${heading}>${esc(f.title)}</${heading}><p>${esc(f.caption)}</p></figcaption>
  </figure>`;
}

function chipDesign() {
  const [metals,controller,demo,...steps] = chipFigures;
  return document('chip-design',`
    <section class="wrap section chip-intro">
      <div>${label('ASIC & Physical Design Research · Sky130')}<h1>Inside a learning circuit</h1>
        <p class="lede">Harpreet Singh designed a Sky130 controller that uses the timing of spikes to adjust the strength of connections in a six-layer neural network.</p>
        <p>The layouts below show the controller and a separate, smaller test circuit. A post-route simulation of the smaller circuit shows how one connection weight changes in memory. Electrical checks remain open.</p>
        <div class="actions">
          ${link('#weight-update','Follow one weight','btn','down')}
          <div class="chip-jumps">${link('#layouts','Compare layouts','text-link','down')}${link('#layout-gallery','Layout gallery','text-link','down')}</div>
        </div>
      </div>
      <div>${layoutFigure(metals,true)}
        <ul class="layer-key" aria-label="KLayout metal layer colours"><li>Metal 2</li><li>Metal 3</li><li>Metal 4</li><li>Metal 5</li></ul>
      </div>
    </section>
    <section class="band" id="layouts"><div class="wrap section">
      ${label('OpenROAD · Physical design')}<h2>Two circuits at different scales</h2>
      <p class="lede">The controller uses a learning rule called spike-timing-dependent plasticity (STDP). The smaller circuit isolates three operations on one weight. It reads the value, adds an adjustment and writes the result back to memory.</p>
      <div class="layout-pair">${layoutFigure(controller)}${layoutFigure(demo)}</div>
    </div></section>
    <section class="wrap section" id="weight-update">
      ${label('OpenROAD · Single-weight demo')}<h2>How 89 becomes 90</h2>
      <p class="lede">In the simulation, the test circuit reads a 16-bit weight of 89, adds 1 and writes 90 to the same address. The next simulated update reads back 90.</p>
      <p>Follow the lowest bit through the read, addition and write steps. It changes from 1 to 0 as the weight goes from odd to even.</p>
      <div class="trace-controls" role="group" aria-label="Inspect a step in the weight update" hidden>
        ${steps.map(f=>`<button type="button" aria-controls="${f.id}">${esc(f.step)}</button>`).join('')}
      </div>
      <div class="trace-views" aria-live="polite">${steps.map(f=>layoutFigure(f)).join('')}</div>
    </section>
    <section class="wrap line stacked chip-notes">
      ${label('Engineering status')}<h2>What the figures show</h2>
      <p>Harpreet used LibreLane to place and route both designs with the Sky130 process libraries. KLayout shows the geometry of the metal layers. OpenROAD highlights how signals travel between cells.</p>
      <p>The single-weight demo passed seven functional checks in post-route simulation. Electrical checks on signal transition times and wire loads remain open before fabrication.</p>
      <div class="actions">${link(contact('asic'),'Discuss the design')}${link('technologies.html#asic','ASIC research')}${link('projects.html#chip-design','Engineering projects')}</div>
    </section>
    <section id="layout-gallery" class="band" aria-labelledby="gallery-title">
      <div class="wrap section">
        ${label('Physical design')}<h2 id="gallery-title">Chip layout gallery</h2>
        <div class="gallery-grid">${layoutGallery.map(f=>layoutFigure(f)).join('')}</div>
      </div>
    </section>
    <dialog id="layout-viewer" aria-labelledby="viewer-title">
      <div class="viewer-bar">
        <strong id="viewer-title"></strong>
        <button type="button" id="viewer-zoom">Zoom in</button>
        <button type="button" id="viewer-close" aria-label="Close figure" autofocus>${icon('close')}</button>
      </div>
      <div class="viewer-canvas" role="region" aria-label="Circuit detail" tabindex="0"></div>
    </dialog>`);
}

function consulting() {
  const schema = services.map(s=>({
    '@type':'Service', name:s.name, serviceType:s.name, description:s.body,
    provider:{'@id':company.base+'#organization'}, url:company.base+'services.html#'+s.id
  }));
  return document('services',`
    ${subhead('Surrey, BC, Canada','Engineering services','Tell us what your hardware needs to do and how you’ll measure success. Explore possible deliverables and examples from JDI Lab and co-founder Harpreet Singh.')}
    <div class="wrap service-grid stacked">${services.map(s=>`<section class="line" id="${s.id}">
      <div>${icon(s.icon)}<h2>${esc(s.name)}</h2></div>
      <div>
        <p>${esc(s.body)}</p>
        <p class="scope"><strong>Possible deliverables</strong> ${esc(s.output)}</p>
        <div class="actions">${link('projects.html#'+s.project,s.example,'example-link','out')}${link(contact(s.id),s.action)}</div>
      </div>
    </section>`).join('')}</div>`,schema);
}

function about() {
  return document('about',`
    ${subhead('About JDI Lab','JitDataInsights Lab Inc.','JDI Lab is a research and engineering company in Surrey, British Columbia, Canada. We build neural interfaces and FPGA accelerators and study how spiking networks learn in digital circuits.')}
    <section class="band"><div class="wrap section split">
      <div>${label('Our mission')}<h2>Make real-time neural computing practical.</h2></div>
      <div><p>A model can perform well on saved recordings and still miss a deadline on a device. We prototype the full path from sensor to application to see where timing, memory and accuracy change.</p>
      <p>Our FPGA work compares hardware output with software models. Our chip design research examines how a learning rule translates into logic, memory and physical connections.</p>
      <div class="actions">${link('technologies.html','Explore the four technology pillars')}${link('leadership.html','Meet the leadership')}${link(company.linkedin,'Follow JDI Lab on LinkedIn')}</div></div>
    </div></section>
    <section class="wrap section"><div class="row-title">${label('Engineering method')}<h2>How we work</h2></div>
      <ol class="method">
        <li><h3>Define the test</h3><p>Choose a representative signal, the target hardware and the result the application needs.</p></li>
        <li><h3>Build a reference</h3><p>Record a software baseline and use the same inputs when evaluating a device prototype.</p></li>
        <li><h3>Measure on hardware</h3><p>Compare outputs, examine timing and memory use, and document the limits of the test.</p></li>
      </ol>
    </section>
    <section class="wrap stacked"><h2>Lab milestones</h2>
      <div class="line milestone"><span class="mono">April 2025</span><div><h3>Incorporation in British Columbia</h3><p>JitDataInsights Lab Inc. entered the provincial corporate registry.</p>${link(company.registry,'Corporate registry notice')}</div></div>
      <div class="line milestone"><span class="mono">September 2026</span><div><h3>FPGA engineering preview</h3><p>The lab introduced its accelerator portfolio for discussions with engineering teams.</p>${link('fpga.html','See the designs')}</div></div>
      <div class="line milestone"><span class="mono">October 2026</span><div><h3>Research on inner speech</h3><p>Springer published Harpreet Singh and co-authors’ work on EEG functional connectivity.</p>${link('research.html#speech','Read about the study')}</div></div>
      <div class="line milestone"><span class="mono">December 2026</span><div><h3>Sky130 layout walkthrough</h3><p>JDI Lab published seven KLayout and OpenROAD views of Harpreet’s learning controller and a separate test circuit.</p>${link('chip-design.html','Explore the layouts')}</div></div>
    </section>`);
}

function leadership() {
  const profiles = [
    ['harpreet','Harpreet Singh','CEO & Co-Founder',{src:'assets/harpreet.webp?v=2',size:1254},
      'Harpreet leads the lab’s work in neural interfaces, embedded AI and FPGA acceleration. His chip design research includes a Sky130 controller that updates connection weights in a spiking neural network.',
      'He is a research assistant and PhD student in computational behavioural neuroscience at the University of Lethbridge. His projects include combined EEG and fNIRS recording, a brain-controlled game and spiking neural networks on FPGAs.',
      'He earned an MSc in Computer Science from the University of Regina in 2024, where he studied how probabilistic models can detect network intrusions.'],
    ['gurjit','Gurjit Singh','Director',{src:'assets/gurjit.webp',size:600},
      'Gurjit oversees operations at JitDataInsights Lab Inc. He supports the engineering team as it develops research ideas into hardware and software prototypes.']
  ];
  return document('leadership',`
    ${subhead('People','Leadership','Meet the people responsible for engineering and operations at JDI Lab.')}
    <div class="wrap stacked">${profiles.map(([id,name,role,photo,...body],i)=>`<article class="line profile" id="${id}">
      <img src="${photo.src}" width="${photo.size}" height="${photo.size}" alt="${name}" ${i?'loading="lazy"':''}>
      <div>${label(role)}<h2>${name}</h2>${body.map(p=>`<p>${esc(p)}</p>`).join('')}
      <div class="actions">${i?link('about.html','About the lab'):link(company.harpreetLinkedin,'Harpreet on LinkedIn')+link('research.html','Publications')+link('projects.html','Projects')+link('chip-design.html','Chip design')}</div></div>
    </article>`).join('')}</div>`, profiles.map(([id,name,jobTitle,photo])=>({'@type':'Person',name,jobTitle,image:company.base+photo.src,worksFor:{'@id':company.base+'#organization'},sameAs:id==='harpreet'?company.harpreetLinkedin:undefined})));
}

function inquiry() {
  return document('contact',`
    <div class="wrap section contact-layout"><div>
      ${label('Contact JDI Lab')}<h1>Discuss a project</h1>
      <p class="lede">Send Harpreet Singh a short, non-confidential overview of what you want to build or test.</p>
      <p>JDI Lab is based in Surrey, British Columbia, Canada. If you’re writing from another time zone, include a convenient time to reach you.</p>
      <div class="direct">${link('mailto:'+company.email,company.email,'text-link','mail')}${link(company.linkedin,'JDI Lab on LinkedIn')}${link(company.harpreetLinkedin,'Harpreet on LinkedIn')}</div>
    </div>
    <form action="https://formsubmit.co/${company.email}" method="post" accept-charset="UTF-8" id="contact-form" aria-describedby="privacy">
      <input type="hidden" name="_subject" value="New JitDataInsights website inquiry">
      <input type="hidden" name="_template" value="table">
      <input type="hidden" name="_next" value="${company.base}thanks.html">
      <label hidden>Leave this field blank<input type="text" name="_honey" autocomplete="off" tabindex="-1"></label>
      <label>Full name<input name="name" autocomplete="name" maxlength="100" required></label>
      <label>Email address<input name="email" type="email" autocomplete="email" maxlength="254" required></label>
      <label class="full">Organization <span>(optional)</span><input name="organization" autocomplete="organization" maxlength="160"></label>
      ${select('category','Inquiry category',topics)}
      ${select('design','FPGA design (optional)',[['','No selection'], ...products.map(p=>[p.id,p.short])])}
      <label class="full">Target hardware <span>(optional)</span><input name="platform" maxlength="120" placeholder="Board, device or process"></label>
      <label class="full">Project description<textarea name="message" rows="5" minlength="10" maxlength="5000" placeholder="What would you like to build or test?" required></textarea></label>
      <details class="full project-details">
        <summary>Region and timeline <span>(optional)</span></summary>
        <div><label>Country or region<input name="region" autocomplete="country-name" maxlength="90"></label>
        <label>Desired timeline<input name="timeline" maxlength="100"></label></div>
      </details>
      <p class="full note" id="privacy">Your details go through <a href="https://formsubmit.co/">FormSubmit</a> to Harpreet so he can reply by email. You may see a spam check. Please leave out confidential designs and personal research data.</p>
      <button type="submit" class="btn full">Send message ${icon('right')}</button>
    </form></div>`);
}

function message(thanks) {
  return document(thanks?'thanks':'404',`<div class="wrap message">
    ${thanks?icon('check'):label('404')}
    <h1>${thanks?'Thank you for reaching out.':'Page not found'}</h1>
    <p class="lede">${thanks?'Your inquiry has been submitted. Harpreet can reply to the email address you provided.':'This address may have changed. Explore the lab or get in touch with our team.'}</p>
    <div class="actions">${link('index.html','Back to JDI Lab','btn')}${link('contact.html',thanks?'Send another message':'Contact us')}</div></div>`);
}

module.exports = {index:home, technologies, fpga, research, projects:cases, 'chip-design':chipDesign, services:consulting, about, leadership, contact:inquiry, thanks:()=>message(true), '404':()=>message(false)};
