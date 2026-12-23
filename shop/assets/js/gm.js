/* Glowmere — shared header, footer, product cards and bag. Products come from catalog.js; checkout and forms go through store.js. */
(function(){
const I = 'assets/img/';
const C = { // colour swatches
 'Coffee Brown':'#5a3a2b','Midnight':'#1f2533','Mist':'#c9ccc9','Oat':'#d9cbb3','Natural Oat':'#d9cbb3','Oatmeal':'#d6c9b2','Pearl':'#efe9df','Pearl White':'#f1ece3','Shadow':'#5d5a57','White':'#f6f3ee','Snow':'#f4f2ee',
 'Camel':'#b38b5d','Soft Camel':'#c2a07a','Mid Camel':'#a57b4f','Natural Camel':'#b8916a','Lilac':'#b9a6c6','Black':'#1c1a19','Night Black':'#1c1a19','Charcoal':'#3c3b3a','Mid Grey':'#9a9894',
 'Elephant Grey':'#8c8780','Heather Grey':'#a9a6a1','Heather Blue':'#5f6f86','Forest Green':'#2f4a3a','Sage':'#a9b5a0','Dusty Pink':'#d7b2ac','Olive':'#6f6b3a','Olive Green':'#6f6b3a','Soft Olive':'#7e7a4c',
 'Lemon Yellow':'#e8d77a','Crystal Blue':'#a8c3d6','Begonia Red':'#c4463f','Mint Green':'#b5d6c4','Taro Purple':'#9a86a8','Blossom Pink':'#e6c1c0','Rust Red':'#9a4a2e','Warm Wine Red':'#6e2430','Cedar Green':'#3f4b35',
 'Silver':'#bdbcb9','Lake':'#7f9aa3','Haze':'#c9c3cf','Heather Camel':'#b99a78','Holly':'#7a2a2a','Light Camel':'#cdb08a','Grey':'#9a9894','Light Grey':'#c4c2be','Sky Blue':'#a9c2d4','Pink':'#e2b9b8','Burgundy':'#6a2232','Warm White':'#f3ede2','Blossom':'#e6c1c0','Rust':'#9a4a2e','Chartreuse':'#c9c46a','Heather Brown':'#7a6050','Sand':'#d2bf9c','Tobacco':'#6b4a2f'
};
const P = window.GMCAT; for (const k in P) P[k].id = k;
const has=(p,t)=>p.tg.includes(t);
// Collection titles and descriptions as on glowmere.com
const COLL = {
 all:{t:'All',d:'The finest cashmere, for a vibrant life in softness.',im:'live/gm-plp-brushed-hero.jpg',pos:'50% 50%'},
 women:{t:"Women's Cashmere",d:"Women's cashmere scarves, beanies, and layers—brushed and classic knits for everyday warmth.",im:'live/gm-home-updated-women-park.jpg',pos:'50% 12%',f:p=>!has(p,'kids')&&(has(p,'women')||has(p,'unisex'))},
 men:{t:"Men's Cashmere",d:"Men's cashmere beanies, scarves, and layers—clean rib and brushed finishes for winter.",im:'live/gm-home-look-men-park.jpg',pos:'50% 6%',f:p=>!has(p,'kids')&&(has(p,'men')||has(p,'unisex'))},
 kids:{t:"Kids' Cashmere",d:'',im:'live/gm-home-kids-park-01.jpg',pos:'22% 4%',f:p=>p.fr.includes('kids')},
 'all-gifts':{t:'Cashmere Gifts',d:'Thoughtful cashmere gifts—scarves, beanies, socks, and soft layers.',im:'live/gm-plp-brushed-hero.jpg',pos:'50% 50%',f:p=>has(p,'gift')},
 gifts:{t:'Cashmere Gifts',d:'Thoughtful cashmere gifts—scarves, beanies, socks, and soft layers.',im:'live/gm-plp-brushed-hero.jpg',pos:'50% 50%',f:p=>has(p,'gift')},
 scarves:{t:'Scarves',d:'',im:'live/gm-plp-brushed-hero.jpg',pos:'50% 50%',f:p=>has(p,'scarf')||has(p,'shawl')},
 'new-arrivals':{t:'New In',d:'The finest cashmere, for a vibrant life in softness.',im:'live/gm-plp-brushed-hero.jpg',pos:'50% 50%',f:p=>has(p,'homepage')},
 'cashmere-sweaters':{t:'Cashmere Sweaters',d:'The finest cashmere, for a vibrant life in softness.',im:'live/gm-plp-brushed-hero.jpg',pos:'50% 50%',f:p=>has(p,'upper-body')},
 'cashmere-beanies':{t:'Cashmere Beanies',d:'The finest cashmere, for a vibrant life in softness.',im:'live/gm-plp-brushed-hero.jpg',pos:'50% 50%',f:p=>has(p,'head')}
};

const $ = (s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const money = n => '$'+n.toLocaleString('en-US');
const qs = k => new URLSearchParams(location.search).get(k);
const ls = {get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
// drop anything the catalogue no longer sells, so an old bag can never break the page or the checkout
let mem = ls.get('gm-bag',[]).filter(x=>x&&P[x.id]&&P[x.id].v[x.size?x.color+'/'+x.size:x.color]&&x.q>0);
const bag = {
 items(){return mem},
 save(){ls.set('gm-bag',mem);renderBag();},
 add(id,color,size,qty=1,wrap=false){const k=id+'|'+color+'|'+(size||'')+(wrap?'|w':'');const f=mem.find(x=>x.k===k);f?f.q+=qty:mem.push({k,id,color,size,q:qty,wrap});this.save();},
 set(k,q){const f=mem.find(x=>x.k===k);if(!f)return;f.q=q;if(q<=0)mem=mem.filter(x=>x.k!==k);this.save();},
 count(){return mem.reduce((a,x)=>a+x.q,0)},
 total(){return mem.reduce((a,x)=>a+P[x.id].pr*x.q,0)}
};
const FREE=217; // free shipping from €198, in USD at the shop's rate of 21 Dec 2026 (€150 = $163.77), rounded up

function media(p,cls=''){
  if(p.im&&p.im.length) return `<img src="${I+p.im[0]}" alt="${p.n}, ${p.s}" loading="lazy">`+(p.im[1]?`<img class="alt" src="${I+p.im[1]}" alt="" loading="lazy">`:'');
  return `<span class="ph"><b>${p.n}</b></span>`;
}
function swatches(p){
  const n=p.c.length;if(!n)return'';
  const lum=h=>{const n=parseInt(h.slice(1),16);return(.299*(n>>16)+.587*(n>>8&255)+.114*(n&255))/255};
  const dots=p.c.map(c=>{const h=C[c]||'#cccccc';return `<i title="${c}" class="${lum(h)>.86?'lt':''}" style="background:${h}"></i>`}).join('');
  return `<span class="pcol" aria-label="${n} ${n>1?'colours':'colour'}: ${p.c.join(', ')}">${dots}</span>`;
}
function card(p,o={}){
  // Hermès-style tile: several angles in one card, white square arrows on hover, bag icon beside the name
  const imgs=p.im.length?p.im.map((s,i)=>`<img src="${I+s}" alt="${i?'':p.n+', '+p.s}" loading="lazy">`).join(''):media(p);
  const arrows=p.im.length>1?`<span class="arw l" role="button" aria-label="Previous angle">‹</span><span class="arw r" role="button" aria-label="Next angle">›</span>`:'';
  return `<a class="p rv" href="product.html?p=${p.id}"><span class="pi"><span class="trk">${imgs}</span>${arrows}</span><span class="pmeta"><span><span class="pn">${p.n}</span><span class="pp">${money(p.pr)}</span></span>${swatches(p)}</span></a>`;
}
// one listener for every card: arrows switch angle, bag icon adds the first colour and size
document.addEventListener('click',e=>{
  const ar=e.target.closest('.arw'), q=e.target.closest('.qadd');
  if(ar){e.preventDefault();e.stopPropagation();const t=ar.parentElement.querySelector('.trk');t.scrollBy({left:(ar.classList.contains('l')?-1:1)*t.clientWidth,behavior:'smooth'});}
  if(q){e.preventDefault();e.stopPropagation();const p=P[q.dataset.add];bag.add(p.id,p.c[0],p.sz?p.sz[0]:null,1,false);window.GM.toast(p.n+' added to your bag');}
});

function chrome(){
  const over = document.body.dataset.over==='1';
  const hd = document.createElement('header'); hd.className='hd'+(over?' over':''); hd.id='hd';
  hd.innerHTML = `<nav class="nav"><a href="collection.html?c=women">Women</a><a href="collection.html?c=men">Men</a><a href="gifts.html?g=festive">Gifts</a><a href="story.html">Our story</a></nav>
  <a class="logo" href="index.html"><img src="${I}logo.svg" alt="Glowmere"></a>
  <nav class="nav r"><a href="search.html" data-open="search">Search</a><a href="account.html">Account</a><a href="bag.html" class="bagl" data-open="bag">Bag (<span class="bc">0</span>)</a></nav>`;
  document.body.prepend(hd);
  if(over){const f=()=>hd.classList.toggle('over',scrollY<innerHeight*.5-72);addEventListener('scroll',f,{passive:true});f();}

  const ft=document.createElement('footer');ft.className='ft';
  ft.innerHTML=`<div class="cols">
  <div><h5 class="lb">Shop</h5><a href="collection.html?c=women">Women</a><a href="collection.html?c=men">Men</a><a href="gifts.html?g=festive">Gifts</a><a href="gift-card.html">Gift card</a></div>
  <div><h5 class="lb">Glowmere</h5><a href="story.html">Our story</a><a href="care.html">Cashmere care</a><a href="journal.html">Journal</a></div>
  <div><h5 class="lb">Help</h5><a href="contact.html">Contact</a><a href="policy.html?p=shipping-policy">Shipping</a><a href="policy.html?p=refund-policy">Returns</a><a href="contact.html#faq">FAQ</a><a href="contact.html?subject=b2b">B2B</a></div>
  <div><h5 class="lb">Follow</h5><a href="https://www.instagram.com/glowmere_official/" target="_blank" rel="noopener">Instagram</a><a href="https://www.tiktok.com/@glowmere90" target="_blank" rel="noopener">TikTok</a></div>
  <a class="logo" href="index.html"><img src="${I}logo.svg" alt="Glowmere"></a></div>
  <div class="legal"><span>© 2026 Glowmere · Munich</span><span>United States · USD · English</span><span><a href="policy.html?p=privacy-policy">Privacy</a> · <a href="policy.html?p=terms-of-service">Terms</a> · <a data-shop="/pages/data-sharing-opt-out" href="https://glowmere.com/pages/data-sharing-opt-out">Your privacy choices</a></span></div>`;
  document.body.append(ft);

  const veil=document.createElement('div');veil.className='veil';
  const dr=document.createElement('aside');dr.className='drawer';dr.setAttribute('aria-label','Bag');
  dr.innerHTML=`<div class="dh"><span class="lb">Your bag</span><button class="lb x">Close</button></div><div class="db"></div><div class="df"></div>`;
  const se=document.createElement('div');se.className='search';
  se.innerHTML=`<div class="sh"><span class="lb">Search</span><button class="lb x">Close</button></div><input type="search" placeholder="Search" aria-label="Search"><div class="sug"></div><div class="grid"></div>`;
  const toast=document.createElement('div');toast.className='toast';toast.setAttribute('role','status');
  document.body.append(veil,dr,se,toast);
  const close=()=>{veil.classList.remove('on');dr.classList.remove('on');se.classList.remove('on')};
  veil.onclick=close; $$('.x').forEach(b=>b.onclick=close);
  addEventListener('keydown',e=>{if(e.key==='Escape')close()});
  $$('[data-open]').forEach(a=>a.addEventListener('click',e=>{
    if(a.dataset.open==='bag'&&/bag\.html/.test(location.pathname))return;
    e.preventDefault();openPanel(a.dataset.open)}));
  window.GM.openPanel=openPanel;
  function openPanel(w){veil.classList.add('on');veil.classList.add('light');(w==='bag'?dr:se).classList.add('on');if(w==='search')setTimeout(()=>$('input',se).focus(),300)}
  window.GM.toast=t=>{toast.textContent=t;toast.classList.add('on');clearTimeout(toast._t);toast._t=setTimeout(()=>toast.classList.remove('on'),2400)};
  initSearch(se);
  renderBag();
}

function initSearch(root){
  const inp=$('input',root),grid=$('.grid',root),sug=$('.sug',root);
  const terms=['Scarf','Beanie','Socks','Gloves','Brushed','Classic'];
  sug.innerHTML=terms.map(t=>`<button class="chip">${t}</button>`).join('');
  $$('.chip',sug).forEach(b=>b.onclick=()=>{inp.value=b.textContent;run()});
  function run(){
    const q=inp.value.trim().toLowerCase();
    let list=Object.values(P);
    if(q){list=list.filter(p=>[p.n,p.s,p.t,p.ser,...p.tg,...p.c].join(' ').toLowerCase().includes(q))}
    else list=list.filter(p=>p.tg.includes('homepage'));
    const compact=root.classList.contains('search');
    if(compact){grid.innerHTML=list.length?list.slice(0,6).map(p=>`<a class="srow" href="product.html?p=${p.id}"><span class="sim">${p.im.length?`<img src="${I+p.im[0]}" alt="">`:''}</span><span class="stx"><span class="sn">${p.n}</span><span class="ss">${p.s}</span>${swatches(p)}</span><span class="sp">${money(p.pr)}</span></a>`).join('')+(list.length>6||q?`<a class="sall lb" href="search.html${q?'?q='+encodeURIComponent(inp.value):''}">See all results</a>`:''):`<p class="empty">No results for “${inp.value}”.</p>`;return}
    grid.innerHTML=list.length?list.slice(0,12).map(p=>card(p,{dots:false,quick:false})).join(''):`<p class="empty" style="grid-column:1/-1">No results for “${inp.value}”.</p>`;
    $$('.rv',grid).forEach(e=>e.classList.add('in'));
  }
  inp.addEventListener('input',run);run();
  inp.addEventListener('keydown',e=>{if(e.key==='Enter'&&inp.value.trim()&&!e.isComposing){e.preventDefault();location.href='search.html?q='+encodeURIComponent(inp.value.trim())}});
  window.GM.runSearch=(v)=>{inp.value=v;run()};
}

function lineItem(x,big){
  const p=P[x.id];
  return `<div class="li"><a class="im" href="product.html?p=${p.id}">${p.ci&&x.color in p.ci?`<img src="${I+p.im[p.ci[x.color]]}" alt="">`:media(p)}</a><div><h4>${p.n} <span class="mute">${p.s}</span></h4><div class="meta">${x.color}${x.size?' · '+x.size:''}${x.wrap?' · Gift wrapped':''}</div><div class="qty"><button data-k="${x.k}" data-d="-1" aria-label="Less">−</button><span>${x.q}</span><button data-k="${x.k}" data-d="1" aria-label="More">+</button></div><button class="rm" data-k="${x.k}" data-d="rm">Remove</button></div><div>${money(p.pr*x.q)}</div></div>`;
}
function shipLine(){
  const t=bag.total(),left=Math.max(0,FREE-t);
  return `<div class="lb">${left>0?`${money(left)} away from complimentary shipping`:'Complimentary shipping'}</div><div class="prog"><i style="width:${Math.min(100,t/FREE*100)}%"></i></div>`;
}
function renderBag(){
  $$('.bc').forEach(e=>e.textContent=bag.count());
  const dr=$('.drawer');if(!dr)return;
  const it=bag.items();
  const n=bag.count();
  $('.dh',dr).innerHTML=`<span class="dt">Added (${n})</span><button class="x dx" aria-label="Close">✕</button>`;
  $('.dh .x',dr).onclick=()=>{$('.veil').classList.remove('on');dr.classList.remove('on')};
  const ids=new Set(it.map(x=>x.id)),more=Object.values(P).filter(p=>!ids.has(p.id)&&p.im.length).slice(0,6);
  $('.db',dr).innerHTML=it.length?`<a class="dview" href="bag.html">View bag</a>`+it.map(x=>{const p=P[x.id];return `<div class="dli"><a class="dim" href="product.html?p=${p.id}">${p.ci&&x.color in p.ci?`<img src="${I+p.im[p.ci[x.color]]}" alt="">`:media(p)}</a><div class="dtx"><a class="dn" href="product.html?p=${p.id}">${p.n} — ${p.s}</a><div class="dp">${money(p.pr)}</div><div class="dm">${[x.size,x.color].filter(Boolean).join('  |  ')}${x.wrap?'  |  Gift wrapped':''}</div><div class="drow"><div class="qty"><button data-k="${x.k}" data-d="-1" aria-label="Less">−</button><span>${x.q}</span><button data-k="${x.k}" data-d="1" aria-label="More">+</button></div><button class="rm" data-k="${x.k}" data-d="rm">Remove</button></div></div></div>`}).join('')
    +`<div class="dmore"><div class="dmh">You may also like</div><div class="drail">${more.map(p=>`<a href="product.html?p=${p.id}"><span>${media(p)}</span><em>${p.n}</em><b>${money(p.pr)}</b></a>`).join('')}</div></div>`
    :`<div class="empty">Your shopping bag, is still empty<br><a class="more lb" style="margin-top:20px" href="collection.html?c=all">Discover the collections</a></div>`;
  $('.df',dr).innerHTML=it.length?`<div class="dship">${bag.total()>=FREE?'Complimentary shipping':money(FREE-bag.total())+' away from complimentary shipping'}</div><div class="dsub"><span>Subtotal</span><span>${money(bag.total())}</span></div><button class="btn wide dco" type="button">Checkout</button>`:'';
  const co=$('.dco',dr);if(co)co.onclick=checkout;
  bindQty(document);
  document.dispatchEvent(new CustomEvent('gm:bag'));
}
// the whole bag goes to the shop's own checkout
function checkout(){if(!GMSTORE.checkout(bag.items()))window.GM.toast('Your bag could not be opened at checkout. Please try again.')}
function bindQty(root){
  $$('[data-k]',root).forEach(b=>b.onclick=()=>{const f=mem.find(x=>x.k===b.dataset.k);if(!f)return;b.dataset.d==='rm'?bag.set(f.k,0):bag.set(f.k,f.q+ +b.dataset.d)});
}

function motion(){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{rootMargin:'0px 0px -8% 0px'});
  $$('.rv').forEach(e=>io.observe(e));
  const fo=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){setTimeout(()=>e.target.classList.add('on'),120);fo.unobserve(e.target)}}),{threshold:.25});
  $$('.film').forEach(e=>fo.observe(e));
  window.GM.observe=el=>{$$('.rv',el).forEach(e=>io.observe(e))};
}

window.GM={checkout,P,C,COLL,I,$,$$,money,qs,card,media,bag,lineItem,shipLine,bindQty,FREE,ls};
// Hermès-like image blocks: the image carries only a small label; the rest of the text sits under it
function captions(){
  $$('.film .ttl').forEach(t=>{
    const film=t.closest('.film'), h=t.querySelector('h1,h2');
    const rest=[...t.querySelectorAll(':scope > div > *, :scope > nav')].filter(e=>e!==h);
    if(h){const tag=document.createElement('div');tag.className='tag';tag.append(h);film.append(tag)}
    if(rest.length){const cap=document.createElement('section');cap.className='cap';rest.forEach(e=>cap.append(e));film.after(cap)}
    t.remove();
  });
}
// parallax: large photos drift inside their frames, slower than the page
function parallax(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const sel='.film>img,.ab-img img,.duo .im img,.acct .frame .cv img,.giftnote .ph-img img,.art figure .cv img,.pdet figure img';
  const imgs=$$(sel);if(!imgs.length)return;
  imgs.forEach(i=>i.classList.add('plx'));
  let tick=false;
  const run=()=>{tick=false;const vh=innerHeight;
    for(const i of imgs){const box=i.parentElement.getBoundingClientRect();
      if(box.bottom<-200||box.top>vh+200)continue;
      // driven by scroll distance: 0.25px of drift per px scrolled, clamped to the spare room the 1.3x scale leaves
      const room=box.height*0.045, y=Math.max(-room,Math.min(room,-(box.top-vh*0.15)*0.25));
      i.style.transform=`translate3d(0,${y.toFixed(1)}px,0) scale(1.1)`;}};
  addEventListener('scroll',()=>{if(!tick){tick=true;requestAnimationFrame(run)}},{passive:true});
  addEventListener('resize',run);run();
}
// every native <select> becomes the house dropdown: it always opens downwards, in the page's own type and colours.
// The real <select> stays underneath, so forms, validation and the browser's autofill keep working.
// Keys: arrows, Home/End, Enter/Space, Escape, or type the first letters.
const ddClose=()=>$$('.ddmenu').forEach(x=>{x.hidden=true;const w=x.parentElement;w.classList.remove('open');w.querySelector('.ddbtn').setAttribute('aria-expanded','false')});
let ddId=0;
function enhance(sel){
  if(sel.dataset.dd)return;sel.dataset.dd=1;
  const w=document.createElement('div');w.className='ddw';
  const field=sel.closest('.field'),name=sel.getAttribute('aria-label')||'';
  const b=document.createElement('button');b.type='button';b.className='ddbtn';b.setAttribute('role','combobox');b.setAttribute('aria-haspopup','listbox');b.setAttribute('aria-expanded','false');
  const lbl=document.createElement('span');b.append(lbl);b.insertAdjacentHTML('beforeend','<svg viewBox="0 0 12 12"><path d="M2 4.5l4 3.5 4-3.5"/></svg>');
  const m=document.createElement('ul');m.className='ddmenu';m.id='dd'+(++ddId);m.setAttribute('role','listbox');m.hidden=true;b.setAttribute('aria-controls',m.id);
  let cur=-1,typed='',tt=0;
  const text=()=>sel.options[sel.selectedIndex]?.text||'';
  const paint=()=>{lbl.textContent=text();b.setAttribute('aria-label',((field&&field.querySelector('span')?.textContent)||name)+(text()?', '+text():''));
    m.innerHTML=[...sel.options].map((o,i)=>o.disabled||!o.text?'':`<li role="option" id="${m.id}-${i}" data-i="${i}" aria-selected="${i===sel.selectedIndex}"${i===sel.selectedIndex?' class="on"':''}>${o.text}</li>`).join('')};
  const rows=()=>[...m.children];
  const mark=n=>{const r=rows();if(!r.length)return;cur=Math.max(0,Math.min(r.length-1,n));r.forEach((x,i)=>x.classList.toggle('at',i===cur));b.setAttribute('aria-activedescendant',r[cur].id);
    const t=r[cur];if(t.offsetTop<m.scrollTop)m.scrollTop=t.offsetTop;else if(t.offsetTop+t.offsetHeight>m.scrollTop+m.clientHeight)m.scrollTop=t.offsetTop+t.offsetHeight-m.clientHeight};
  const open=()=>{ddClose();paint();m.hidden=false;w.classList.add('open');b.setAttribute('aria-expanded','true');const on=rows().findIndex(x=>x.classList.contains('on'));mark(on<0?0:on);if(on>0)m.scrollTop=rows()[on].offsetTop-m.clientHeight/2+24;
    const r=m.getBoundingClientRect(),over=r.bottom-innerHeight+16;if(over>0)scrollBy({top:over,behavior:'smooth'})};
  const choose=li=>{if(!li)return;sel.selectedIndex=+li.dataset.i;sel.dispatchEvent(new Event('input',{bubbles:true}));sel.dispatchEvent(new Event('change',{bubbles:true}));paint();ddClose();b.focus({preventScroll:true})};
  const find=k=>{clearTimeout(tt);tt=setTimeout(()=>typed='',700);typed+=k.toLowerCase();const r=rows();let i=r.findIndex(x=>x.textContent.toLowerCase().startsWith(typed));if(i<0){typed=k.toLowerCase();i=r.findIndex(x=>x.textContent.toLowerCase().startsWith(typed))}if(i>=0)mark(i)};
  new MutationObserver(paint).observe(sel,{childList:true});
  sel.addEventListener('change',paint);sel.addEventListener('focus',()=>b.focus());
  paint();
  sel.after(w);w.append(sel,b,m);sel.classList.add('ddnative');sel.tabIndex=-1;sel.setAttribute('aria-hidden','true');
  b.onclick=e=>{e.preventDefault();e.stopPropagation();m.hidden?open():ddClose()};
  b.onkeydown=e=>{const k=e.key,shut=m.hidden;
    if(['ArrowDown','ArrowUp','Home','End'].includes(k)){e.preventDefault();e.stopPropagation();if(shut)return open();mark(k==='Home'?0:k==='End'?1e4:cur+(k==='ArrowDown'?1:-1))}
    else if(k==='Enter'||k===' '){e.preventDefault();e.stopPropagation();shut?open():choose(rows()[cur])}
    else if(k==='Tab')ddClose();
    else if(k.length===1&&!e.metaKey&&!e.ctrlKey&&!e.altKey){e.preventDefault();e.stopPropagation();if(shut)open();find(k)}};
  m.onmousemove=e=>{const li=e.target.closest('li');if(li)mark(rows().indexOf(li))};
  m.onclick=e=>{e.preventDefault();e.stopPropagation();choose(e.target.closest('li'))};
}
function enhanceAll(root=document){$$('select:not([data-plain])',root).forEach(enhance)}
document.addEventListener('click',ddClose);
addEventListener('keydown',e=>{if(e.key==='Escape')ddClose()});
document.addEventListener('DOMContentLoaded',()=>{captions();chrome();motion();parallax();enhanceAll();
  new MutationObserver(ms=>ms.forEach(m=>m.addedNodes.forEach(n=>{if(n.nodeType===1){if(n.tagName==='SELECT')enhance(n);else enhanceAll(n)}}))).observe(document.body,{childList:true,subtree:true});});
})();
// accordions open and close with a soft height animation instead of snapping
document.addEventListener('click',e=>{
  const s=e.target.closest('.acc summary');if(!s)return;
  const d=s.parentElement,ab=d.querySelector('.ab');if(!ab)return;
  e.preventDefault();
  if(d._anim){d._anim.cancel();}
  const ease='cubic-bezier(.22,.61,.36,1)';
  if(!d.open){
    d.open=true;d.classList.add('opening');
    const h=ab.scrollHeight;
    d._anim=ab.animate([{height:"0px",paddingBottom:"0px",opacity:0},{height:h+"px",paddingBottom:"28px",opacity:1}],{duration:420,easing:ease});
    d._anim.onfinish=()=>{d._anim=null;d.classList.remove('opening')};
  }else{
    d.classList.add('closing');
    const h=ab.offsetHeight;
    d._anim=ab.animate([{height:h+"px",paddingBottom:"28px",opacity:1},{height:"0px",paddingBottom:"0px",opacity:0}],{duration:360,easing:ease,fill:'forwards'});
    d._anim.onfinish=()=>{d.open=false;d._anim.cancel();d._anim=null;d.classList.remove('closing')};
  }
});
// "Pairs well with" look: drifts left/right with the cursor, matching the site's side-to-side gestures
document.addEventListener('DOMContentLoaded',()=>{
  const sec=document.querySelector('.partner'),img=document.querySelector('.pt-look .pt-cam');
  if(!sec||!img||matchMedia('(hover:none)').matches||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  img.style.transform='scale(1.12)';img.style.willChange='transform';
  let target=0,x=0,raf=0;
  const tick=()=>{x+=(target-x)*0.08;img.style.transform=`translateX(${x.toFixed(2)}%) scale(1.12)`;
    raf=Math.abs(target-x)>0.01?requestAnimationFrame(tick):0};
  const kick=()=>{if(!raf)raf=requestAnimationFrame(tick)};
  sec.addEventListener('mousemove',e=>{const r=sec.getBoundingClientRect();target=-((e.clientX-r.left)/r.width-0.5)*8;kick()});
  sec.addEventListener('mouseleave',()=>{target=0;kick()});
});
// hovering a colour swatch on a card shows that colour's photo
document.addEventListener('mouseover',e=>{
  const sw=e.target.closest&&e.target.closest('.pcol i');if(!sw)return;
  const card=sw.closest('.p,.srow,.mtile');const trk=card&&card.querySelector('.trk');if(!trk)return;
  const i=[...sw.parentElement.children].indexOf(sw),n=trk.children.length;if(!n)return;
  const a=card.closest('a')||card,id=(a.getAttribute('href')||'').split('p=')[1],P=window.GMCAT[id],c=sw.title;
  const j=P&&P.ci&&c in P.ci?P.ci[c]:i%n;trk.scrollTo({left:Math.min(j,n-1)*trk.clientWidth,behavior:'smooth'});
});
