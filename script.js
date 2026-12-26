(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const menu = byId('menu');
  const nav = byId('navigation');
  const bar = document.querySelector('.bar');
  if (document.querySelector('base')) {
    for (const a of document.querySelectorAll('a[href^="#"]')) a.href = location.pathname+a.hash;
  }
  function toggleMenu(open) {
    menu.setAttribute('aria-expanded',String(open));
    menu.setAttribute('aria-label',open?'Close menu':'Open menu');
    nav.classList.toggle('open',open);
  }
  menu.hidden = false;
  bar.classList.add('ready');
  document.documentElement.classList.remove('menu-pending');
  menu.addEventListener('click',()=>toggleMenu(!nav.classList.contains('open')));
  const mobile = matchMedia('(max-width: 1020px)');
  mobile.addEventListener('change',()=>{
    if (mobile.matches && nav.contains(document.activeElement)) menu.focus();
    toggleMenu(false);
  });
  document.addEventListener('click',e=>{
    if (!bar.contains(e.target) || e.target.closest('a')) toggleMenu(false);
  });
  document.addEventListener('focusin',e=>{if (!bar.contains(e.target)) toggleMenu(false);});
  document.addEventListener('keydown',e=>{
    if (e.key==='Escape' && nav.classList.contains('open')) {
      toggleMenu(false);
      menu.focus();
    }
  });

  // Keep the original site's bookmarked section links useful.
  if (byId('home')) {
    const oldPages = new Map([['#contact','contact.html'],['#leadership','leadership.html'],['#mission','about.html'],['#fpga-ip','fpga.html'],['#research','research.html'],['#technologies','technologies.html']]);
    function followBookmark() {
      if (oldPages.has(location.hash)) location.replace(oldPages.get(location.hash));
    }
    followBookmark();
    window.addEventListener('hashchange',followBookmark);
  }

  const visual = document.querySelector('.visual');
  if (visual) {
    const motion = visual.querySelector('.motion');
    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const setPaused = paused=>{
      visual.classList.toggle('playing',!paused);
      motion.setAttribute('aria-label',paused?'Play animation':'Pause animation');
    };
    motion.hidden = false;
    setPaused(reduced.matches);
    reduced.addEventListener('change',()=>setPaused(reduced.matches));
    motion.addEventListener('click',()=>setPaused(visual.classList.contains('playing')));
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry])=>visual.classList.toggle('offscreen',!entry.isIntersecting)).observe(visual);
    }
    const buttons = [...visual.querySelectorAll('.hotspot button')];
    function show(active) {
      for (const btn of buttons) {
        btn.setAttribute('aria-expanded',String(btn===active));
        byId(btn.getAttribute('aria-controls')).hidden = btn!==active;
      }
    }
    for (const btn of buttons) {
      btn.hidden = false;
      btn.addEventListener('click',()=>show(btn.getAttribute('aria-expanded')==='true'?null:btn));
    }
    for (const name of ['click','focusin']) document.addEventListener(name,e=>{
      if (!e.target.closest('.hotspot')) show(null);
    });
    document.addEventListener('keydown',e=>{
      const active = buttons.find(b=>b.getAttribute('aria-expanded')==='true');
      if (e.key==='Escape' && active) {show(null);active.focus();}
    });
  }

  // Without scripting, every figure remains visible and links to its full image.
  const steps = document.querySelector('.trace-controls');
  if (steps) {
    const buttons = [...steps.querySelectorAll('button')];
    function choose(selected) {
      for (const button of buttons) {
        button.setAttribute('aria-pressed',String(button===selected));
        byId(button.getAttribute('aria-controls')).hidden = button!==selected;
      }
    }
    for (const button of buttons) button.addEventListener('click',()=>choose(button));
    choose(buttons[0]);
    steps.hidden = false;
  }

  const viewer = byId('layout-viewer');
  if (viewer && typeof viewer.showModal==='function') {
    const canvas = viewer.querySelector('.viewer-canvas');
    const zoom = byId('viewer-zoom');
    function magnify(on) {
      canvas.classList.toggle('magnified',on);
      zoom.textContent = on?'Fit image':'Zoom in';
      const {x,y} = canvas.firstElementChild.dataset;
      canvas.scrollLeft = on ? canvas.scrollWidth*x-canvas.clientWidth/2 : 0;
      canvas.scrollTop = on ? canvas.scrollHeight*y-canvas.clientHeight/2 : 0;
    }
    for (const link of document.querySelectorAll('.layout-view')) {
      link.setAttribute('aria-haspopup','dialog');
      link.addEventListener('click',event=>{
        if (event.button!==0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        const image = new Image();
        image.alt = link.querySelector('img').alt;
        image.dataset.x = link.dataset.x;
        image.dataset.y = link.dataset.y;
        image.addEventListener('load',()=>{
          if (canvas.contains(image) && canvas.classList.contains('magnified')) magnify(true);
        });
        image.src = link.href;
        byId('viewer-title').textContent = link.closest('figure').querySelector('figcaption :is(h2,h3)').textContent;
        canvas.replaceChildren(image);
        viewer.showModal();
        magnify(false);
      });
    }
    zoom.addEventListener('click',()=>magnify(!canvas.classList.contains('magnified')));
    byId('viewer-close').addEventListener('click',()=>viewer.close());
    viewer.addEventListener('click',event=>{ if (event.target===viewer) viewer.close(); });
  }

  const query = byId('query');
  if (query) {
    const topic = byId('topic');
    const list = [...document.querySelectorAll('.publication')];
    function filter() {
      let matches = 0;
      for (const entry of list) {
        const sameTopic = !topic.value || entry.dataset.topic===topic.value;
        entry.hidden = !sameTopic || !entry.textContent.toLowerCase().includes(query.value.trim().toLowerCase());
        if (!entry.hidden) matches++;
      }
      byId('result-total').textContent = matches? matches+' result'+(matches===1?'':'s'):'No results. Try another search.';
    }
    query.closest('.filters').hidden = false;
    query.addEventListener('input',filter);
    topic.addEventListener('change',filter);
    byId('clear-query').addEventListener('click',()=>{
      query.value = topic.value = '';
      filter();query.focus();
    });
    filter();
  }

  const form = byId('contact-form');
  if (form) {
    const params = new URLSearchParams(location.search);
    // Select existing public options only. Never insert URL text into the message or relay fields.
    for (const [key,field] of [['topic','category'],['design','design']]) {
      const select = form.elements[field];
      const match = [...select.options].find(opt=>opt.dataset.key===params.get(key));
      if (match) match.selected = true;
    }
    const {category,design} = form.elements;
    function syncDesignField() {
      const chipInquiry = category.selectedOptions[0]?.dataset.key === 'asic';
      if (chipInquiry) design.selectedIndex = 0;
      design.disabled = chipInquiry;
      design.closest('label').hidden = chipInquiry;
      category.closest('label').classList.toggle('full', chipInquiry);
    }
    category.addEventListener('change', syncDesignField);
    window.addEventListener('pageshow', syncDesignField);
    syncDesignField();
  }

  const drive = byId('drive');
  if (drive) {
    const leak = byId('leak');
    const controls = drive.closest('.controls');
    function simulate() {
      const current = Number(drive.value)/100;
      const retention = 1-Number(leak.value)/100;
      let v = 0, spikes = 0, path = 'M10 210';
      for (let i=1; i<=120; i++) {
        v = retention*v+current;
        const x = (10+i*500/120).toFixed(1);
        if (v >= 1) {
          path += ` L${x} 50 V16 V210`;
          v = 0; spikes++;
        } else path += ` L${x} ${(210-160*v).toFixed(1)}`;
      }
      byId('trace').setAttribute('d',path);
      byId('spikes').textContent = spikes+' spike'+(spikes===1?'':'s');
      drive.labels[0].querySelector('output').value = drive.value;
      leak.labels[0].querySelector('output').value = leak.value+'%';
      leak.setAttribute('aria-valuetext',leak.value+' percent');
    }
    controls.hidden = false;
    controls.addEventListener('input',simulate);
    byId('reset-model').addEventListener('click',()=>{
      drive.value = drive.defaultValue; leak.value = leak.defaultValue; simulate();
    });
    simulate();
  }
})();
