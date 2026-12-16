/* Glowmere — shared chrome, catalogue and bag for the branch pages.
   Product names, prices and colours follow glowmere.com (Dec 2026);
   the eight homepage pieces keep the prices shown on the refined homepage. */
(function(){
const I = 'assets/img/';
const C = { // colour swatches
 'Coffee Brown':'#5a3a2b','Midnight':'#1f2533','Mist':'#c9ccc9','Oat':'#d9cbb3','Natural Oat':'#d9cbb3','Oatmeal':'#d6c9b2','Pearl':'#efe9df','Pearl White':'#f1ece3','Shadow':'#5d5a57','White':'#f6f3ee','Snow':'#f4f2ee',
 'Camel':'#b38b5d','Soft Camel':'#c2a07a','Mid Camel':'#a57b4f','Natural Camel':'#b8916a','Lilac':'#b9a6c6','Black':'#1c1a19','Night Black':'#1c1a19','Charcoal':'#3c3b3a','Mid Grey':'#9a9894',
 'Elephant Grey':'#8c8780','Heather Grey':'#a9a6a1','Heather Blue':'#5f6f86','Forest Green':'#2f4a3a','Sage':'#a9b5a0','Dusty Pink':'#d7b2ac','Olive':'#6f6b3a','Olive Green':'#6f6b3a','Soft Olive':'#7e7a4c',
 'Lemon Yellow':'#e8d77a','Crystal Blue':'#a8c3d6','Begonia Red':'#c4463f','Mint Green':'#b5d6c4','Taro Purple':'#9a86a8','Blossom Pink':'#e6c1c0','Rust Red':'#9a4a2e','Warm Wine Red':'#6e2430','Cedar Green':'#3f4b35',
 'Silver':'#bdbcb9','Heather Brown':'#7a6050','Sand':'#d2bf9c','Tobacco':'#6b4a2f'
};
const SZ = ['S','M','L','XL','2XL','3XL'];
const P = {
 'cloud-brushed-cashmere-beanie':{n:'Cloud',s:'Brushed Cashmere Beanie',pr:119,c:['Coffee Brown','Midnight','Mist','Oat','Pearl','Shadow'],ser:'brushed',f:'unisex',t:'Beanie',z:'Head',im:['cloud.jpg','cloud-on.jpg'],g:1,nw:1},
 'cello-brushed-cashmere-triangle-wrap':{n:'Cello',s:'Brushed Cashmere Triangle Wrap',pr:251,c:['Coffee Brown','Midnight','Oat','Shadow','White'],ser:'brushed',f:'women',t:'Wrap',z:'Neck',im:['cello.jpg','cello-on.jpg'],g:1,nw:1},
 'hearth-classic-cashmere-vest':{n:'Hearth',s:'Classic Cashmere Vest',pr:308,c:['Mid Grey','Black','Charcoal','Soft Camel','Mid Camel'],ser:'classic',f:'men',t:'Vest',z:'Upper Body',im:['hearth.jpg','hearth-on.jpg'],sz:SZ,g:1,nw:1},
 'sophies-world-brushed-cashmere-triangle-scarf':{n:'Sophie’s World',s:'Brushed Cashmere Triangle Scarf',pr:119,c:['Olive'],ser:'brushed',f:'women',t:'Scarf',z:'Neck',im:['sophie.jpg','sophie-on.jpg'],g:1,nw:1},
 'chimney-classic-cashmere-neck-warmer':{n:'Chimney',s:'Classic Cashmere Neck Warmer',pr:86,c:['Sage','Black','Natural Oat','Dusty Pink','Mid Grey','Olive','Snow'],ser:'classic',f:'unisex',t:'Neck Warmer',z:'Neck',im:['chimney.jpg','chimney-on.jpg'],g:1,nw:1},
 'cocoon-brushed-cashmere-balaclava':{n:'Cocoon',s:'Brushed Cashmere Balaclava',pr:163,c:['Coffee Brown','Black','Oat','Shadow'],ser:'brushed',f:'unisex',t:'Balaclava',z:'Head',im:['cocoon.jpg'],g:1,nw:1},
 'acorn-brushed-cashmere-cuff-beanie':{n:'Acorn',s:'Brushed Cashmere Cuff Beanie',pr:119,c:['Camel','Midnight','Mist','Oat','Pearl','Shadow','Lilac'],ser:'brushed',f:'unisex',t:'Beanie',z:'Head',im:['acorn.jpg','beanies-macro.jpg'],g:1,nw:1},
 'dawn-brushed-cashmere-sweater':{n:'Dawn',s:'Brushed Cashmere Sweater',pr:417,c:['Natural Oat','Night Black','Lemon Yellow','Crystal Blue','Begonia Red','Pearl White','Mint Green','Taro Purple'],ser:'brushed',f:'women',t:'Sweater',z:'Upper Body',im:['dawn-ivory.jpg','ivory-a.jpg'],sz:['XS','S','M','L','XL'],g:1,nw:1},
 'edinburgh-checked-brushed-cashmere-scarf':{n:'Edinburgh',s:'Checked Brushed Cashmere Scarf',pr:184,c:['Warm Wine Red','Cedar Green','Soft Olive','Rust Red'],ser:'brushed',f:'unisex',t:'Scarf',z:'Neck',im:['scarf-argyle.jpg','scarf-detail.jpg'],g:1},
 'harbor-brushed-cashmere-mock-neck-sweater':{n:'Harbor',s:'Brushed Cashmere Mock Neck Sweater',pr:470,c:['Elephant Grey','Heather Grey','Heather Blue','Forest Green','Night Black','Natural Camel'],ser:'brushed',f:'men',t:'Sweater',z:'Upper Body',im:['harbor.jpg'],sz:SZ},
 'sunday-classic-cashmere-crewneck-sweater':{n:'Sunday',s:'Classic Cashmere Crewneck Sweater',pr:418,c:['Black','Charcoal','Soft Camel','Mid Camel','Mid Grey'],ser:'classic',f:'men',t:'Sweater',z:'Upper Body',im:['sunday.jpg'],sz:SZ},
 'ballet-classic-cashmere-leg-warmers':{n:'Ballet',s:'Classic Cashmere Leg Warmers',pr:108,c:['Black','Charcoal','Natural Oat','Heather Brown','Silver'],ser:'classic',f:'women',t:'Leg Warmers',z:'Legs',im:['legs.jpg']},
 'wisp-brushed-cashmere-sleeveless-top':{n:'Wisp',s:'Brushed Cashmere Sleeveless Top',pr:308,c:['Natural Oat','Elephant Grey','Blossom Pink','Olive Green','Pearl White','Rust Red'],ser:'brushed',f:'women',t:'Top',z:'Upper Body',im:[],sz:['XS','S','M','L','XL'],g:1},
 'letter-fingerless-brushed-cashmere-gloves':{n:'Letter',s:'Fingerless Brushed Cashmere Gloves',pr:86,c:['Oat','Coffee Brown','Shadow'],ser:'brushed',f:'unisex',t:'Gloves',z:'Hands',im:[],g:1},
 'paper-plane-brushed-cashmere-scarf':{n:'Paper Plane',s:'Brushed Cashmere Scarf',pr:119,c:['Oat','Shadow','Coffee Brown'],ser:'brushed',f:'men',t:'Scarf',z:'Neck',im:[],g:1},
 'june-womens-cashmere-thermal-leggings':{n:'June',s:'Women’s Cashmere Thermal Leggings',pr:218,c:['Black','Charcoal','Oatmeal'],ser:'classic',f:'women',t:'Thermal',z:'Lower Body',im:[],sz:['XS','S','M','L','XL'],g:1},
 'june-mens-cashmere-thermal-pants':{n:'June',s:'Men’s Cashmere Thermal Pants',pr:218,c:['Black','Charcoal','Oatmeal'],ser:'classic',f:'men',t:'Thermal',z:'Lower Body',im:[],sz:SZ,g:1},
 'step-classic-cashmere-ankle-socks':{n:'Step',s:'Classic Cashmere Ankle Socks',pr:42,c:['Oatmeal','Charcoal','Black'],ser:'classic',f:'unisex',t:'Socks',z:'Feet',im:[],g:1}
};
for (const k in P) P[k].id = k;

const COLL = {
 all:{t:'All cashmere',d:'The finest cashmere, for a vibrant life in softness.',im:'gift-stack.jpg',pos:'50% 60%',q:'Every piece begins as a winter in Inner Mongolia.',qi:'mongolia.jpg'},
 women:{t:'Women',d:'Scarves, beanies and layers — brushed and classic knits for everyday warmth.',im:'women.jpg',pos:'50% 30%',f:p=>p.f!=='men',q:'Worn close, for the long way home.',qi:'city-mother.jpg'},
 men:{t:'Men',d:'Beanies, scarves and layers — clean rib and brushed finishes for winter.',im:'men.jpg',pos:'50% 30%',f:p=>p.f!=='women',q:'A vest by the fire, a scarf for the field.',qi:'field-scarf.jpg'},
 scarves:{t:'Scarves & wraps',d:'Triangles, checks and neck warmers — the first thing reached for, the last thing taken off.',im:'scarves-tree.jpg',pos:'50% 20%',f:p=>p.z==='Neck',q:'Tied once, worn every winter after.',qi:'kept.jpg'},
 gifts:{t:'The gift edit',d:'Wrapped by hand in ivory and red, with a card in your own words.',im:'gift-hand.jpg',pos:'50% 50%',f:p=>p.g,q:'A Glowmere is given once, and remembered every winter after.',qi:'house-arrival.jpg'},
 'all-gifts':{t:'All gifts',d:'Every piece we would wrap for someone we love.',im:'stack-box.jpg',pos:'50% 50%',f:p=>p.g,q:'A Glowmere is given once, and remembered every winter after.',qi:'house-arrival.jpg'},
 'new-arrivals':{t:'The winter selection',d:'New this season — eight pieces for the coldest weeks.',im:'tree.jpg',pos:'50% 15%',f:p=>p.nw,q:'First snow, first wear.',qi:'park-dusk.jpg'},
 'cashmere-sweaters':{t:'Sweaters & layers',d:'Brushed for a halo, classic for a clean line.',im:'dawn-ivory.jpg',pos:'50% 50%',f:p=>['Sweater','Vest','Top'].includes(p.t),q:'The weight of a sweater, the warmth of a coat.',qi:'hero-sofa.jpg'},
 'cashmere-beanies':{t:'Beanies & balaclavas',d:'Brushed cashmere for the head — the softest place to start.',im:'acorn.jpg',pos:'50% 50%',f:p=>['Beanie','Balaclava'].includes(p.t),q:'Warmth begins at the crown.',qi:'beanies-macro.jpg'}
};

const $ = (s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const money = n => '$'+n.toLocaleString('en-US');
const qs = k => new URLSearchParams(location.search).get(k);
const ls = {get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
let mem = ls.get('gm-bag',[]);
const bag = {
 items(){return mem},
 save(){ls.set('gm-bag',mem);renderBag();},
 add(id,color,size,qty=1,wrap=false){const k=id+'|'+color+'|'+(size||'');const f=mem.find(x=>x.k===k);f?f.q+=qty:mem.push({k,id,color,size,q:qty,wrap});this.save();},
 set(k,q){const f=mem.find(x=>x.k===k);if(!f)return;f.q=q;if(q<=0)mem=mem.filter(x=>x.k!==k);this.save();},
 count(){return mem.reduce((a,x)=>a+x.q,0)},
 total(){return mem.reduce((a,x)=>a+P[x.id].pr*x.q,0)}
};
const FREE=198;

function media(p,cls=''){
  if(p.im&&p.im.length) return `<img src="${I+p.im[0]}" alt="${p.n}, ${p.s}" loading="lazy">`+(p.im[1]?`<img class="alt" src="${I+p.im[1]}" alt="" loading="lazy">`:'');
  return `<span class="ph"><b>${p.n}</b><span class="lb">Photography to come</span></span>`;
}
function card(p,o={}){
  const dots = p.c.slice(0,5).map(c=>`<i style="background:${C[c]||'#ccc'}" title="${c}"></i>`).join('')+(p.c.length>5?`<em>+${p.c.length-5}</em>`:'');
  return `<a class="p rv" href="product.html?p=${p.id}"><span class="pi">${media(p)}${o.quick!==false?'<span class="quick lb">View piece</span>':''}</span><span class="pn">${p.n}</span><span class="ps">${p.s}</span><span class="pp">${money(p.pr)}</span>${o.dots!==false?`<span class="dots">${dots}</span>`:''}</a>`;
}

function chrome(){
  const over = document.body.dataset.over==='1';
  const hd = document.createElement('header'); hd.className='hd'+(over?' over':''); hd.id='hd';
  hd.innerHTML = `<nav class="nav"><button class="burger" aria-label="Menu"></button><a href="collection.html?c=women">Women</a><a href="collection.html?c=men">Men</a><a href="gifts.html?g=festive">Gifts</a><a href="story.html">Our story</a></nav>
  <a class="logo" href="index.html"><img src="${I}logo.png" alt="Glowmere"></a>
  <nav class="nav r"><a href="search.html" data-open="search">Search</a><a href="account.html">Account</a><a href="bag.html" class="bagl" data-open="bag">Bag (<span class="bc">0</span>)</a></nav>`;
  document.body.prepend(hd);
  const mn=document.createElement('nav');mn.className='mnav';
  mn.innerHTML=`<a href="collection.html?c=women">Women</a><a href="collection.html?c=men">Men</a><a href="gifts.html?g=festive">Gifts</a><a href="collection.html?c=scarves">Scarves</a><a href="story.html">Our story</a><a href="care.html">Cashmere care</a><a href="search.html">Search</a><a href="account.html">Account</a>`;
  hd.after(mn);
  $('.burger',hd).onclick=()=>mn.classList.toggle('on');
  if(over){const f=()=>hd.classList.toggle('over',scrollY<innerHeight*.5-72);addEventListener('scroll',f,{passive:true});f();}

  const ft=document.createElement('footer');ft.className='ft';
  ft.innerHTML=`<div class="cols">
  <div><h5 class="lb">Shop</h5><a href="collection.html?c=women">Women</a><a href="collection.html?c=men">Men</a><a href="gifts.html?g=festive">Gifts</a><a href="gift-card.html">Gift card</a></div>
  <div><h5 class="lb">Glowmere</h5><a href="story.html">Our story</a><a href="care.html">Cashmere care</a><a href="journal.html">Journal</a></div>
  <div><h5 class="lb">Help</h5><a href="contact.html">Contact</a><a href="policy.html?p=shipping-policy">Shipping</a><a href="policy.html?p=refund-policy">Returns</a></div>
  <div><h5 class="lb">Follow</h5><a href="https://www.instagram.com/glowmere_official/" target="_blank" rel="noopener">Instagram</a><a href="https://www.tiktok.com/@glowmere90" target="_blank" rel="noopener">TikTok</a></div>
  <a class="logo" href="index.html"><img src="${I}logo.png" alt="Glowmere"></a></div>
  <div class="legal"><span>© 2026 Glowmere · Munich</span><span>United States · USD · English</span><span><a href="policy.html?p=privacy-policy">Privacy</a> · <a href="policy.html?p=terms-of-service">Terms</a></span></div>`;
  document.body.append(ft);

  const veil=document.createElement('div');veil.className='veil';
  const dr=document.createElement('aside');dr.className='drawer';dr.setAttribute('aria-label','Bag');
  dr.innerHTML=`<div class="dh"><span class="lb">Your bag</span><button class="lb x">Close</button></div><div class="db"></div><div class="df"></div>`;
  const se=document.createElement('div');se.className='search';
  se.innerHTML=`<div class="sh"><span class="lb">Search</span><button class="lb x">Close</button></div><input type="search" placeholder="Search for a scarf, a colour, a gift…" aria-label="Search"><div class="sug"></div><div class="grid"></div>`;
  const toast=document.createElement('div');toast.className='toast';
  const note=document.createElement('div');note.className='branchnote';note.textContent='Branch design · not the live site';
  document.body.append(veil,dr,se,toast,note);
  const close=()=>{veil.classList.remove('on');dr.classList.remove('on');se.classList.remove('on')};
  veil.onclick=close; $$('.x').forEach(b=>b.onclick=close);
  addEventListener('keydown',e=>{if(e.key==='Escape')close()});
  $$('[data-open]').forEach(a=>a.addEventListener('click',e=>{
    if(a.dataset.open==='bag'&&/bag\.html/.test(location.pathname))return;
    e.preventDefault();openPanel(a.dataset.open)}));
  window.GM.openPanel=openPanel;
  function openPanel(w){veil.classList.add('on');(w==='bag'?dr:se).classList.add('on');if(w==='search')setTimeout(()=>$('input',se).focus(),300)}
  window.GM.toast=t=>{toast.textContent=t;toast.classList.add('on');clearTimeout(toast._t);toast._t=setTimeout(()=>toast.classList.remove('on'),2400)};
  initSearch(se);
  renderBag();
}

function initSearch(root){
  const inp=$('input',root),grid=$('.grid',root),sug=$('.sug',root);
  const terms=['Scarf','Beanie','Brushed','Classic','Sweater','For him','Coffee Brown','Olive'];
  sug.innerHTML=terms.map(t=>`<button class="chip">${t}</button>`).join('');
  $$('.chip',sug).forEach(b=>b.onclick=()=>{inp.value=b.textContent;run()});
  function run(){
    const q=inp.value.trim().toLowerCase();
    let list=Object.values(P);
    if(q){list=list.filter(p=>[p.n,p.s,p.t,p.ser,p.f==='men'?'for him men':p.f==='women'?'for her women':'unisex',...p.c].join(' ').toLowerCase().includes(q.replace('for him','men').replace('for her','women')))}
    else list=list.filter(p=>p.nw);
    grid.innerHTML=list.length?list.slice(0,12).map(p=>card(p,{dots:false,quick:false})).join(''):`<p class="empty" style="grid-column:1/-1">Nothing yet for “${inp.value}”. Try a colour, or “scarf”.</p>`;
    $$('.rv',grid).forEach(e=>e.classList.add('in'));
  }
  inp.addEventListener('input',run);run();
  window.GM.runSearch=(v)=>{inp.value=v;run()};
}

function lineItem(x,big){
  const p=P[x.id];
  return `<div class="li"><a class="im" href="product.html?p=${p.id}">${media(p)}</a><div><h4>${p.n} <span class="mute">${p.s}</span></h4><div class="meta">${x.color}${x.size?' · '+x.size:''}${x.wrap?' · Gift wrapped':''}</div><div class="qty"><button data-k="${x.k}" data-d="-1" aria-label="Less">−</button><span>${x.q}</span><button data-k="${x.k}" data-d="1" aria-label="More">+</button></div><button class="rm" data-k="${x.k}" data-d="rm">Remove</button></div><div>${money(p.pr*x.q)}</div></div>`;
}
function shipLine(){
  const t=bag.total(),left=Math.max(0,FREE-t);
  return `<div class="lb">${left>0?`${money(left)} away from complimentary delivery`:'Complimentary delivery unlocked'}</div><div class="prog"><i style="width:${Math.min(100,t/FREE*100)}%"></i></div>`;
}
function renderBag(){
  $$('.bc').forEach(e=>e.textContent=bag.count());
  const dr=$('.drawer');if(!dr)return;
  const it=bag.items();
  $('.db',dr).innerHTML=it.length?it.map(x=>lineItem(x)).join(''):`<div class="empty">Your bag is empty.<br><a class="more lb" style="margin-top:20px" href="collection.html?c=new-arrivals">The winter selection</a></div>`;
  $('.df',dr).innerHTML=it.length?`${shipLine()}<div class="row serif" style="font-size:20px;margin-bottom:16px"><span>Subtotal</span><span>${money(bag.total())}</span></div><a class="btn solid wide" href="bag.html">View bag &amp; checkout</a>`:'';
  bindQty(document);
  document.dispatchEvent(new CustomEvent('gm:bag'));
}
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

window.GM={P,C,COLL,I,$,$$,money,qs,card,media,bag,lineItem,shipLine,bindQty,FREE,ls};
document.addEventListener('DOMContentLoaded',()=>{chrome();motion();});
})();
