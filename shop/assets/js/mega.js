/* Header dropdowns — links and labels as on glowmere.com's menu */
(()=>{
const C='collection.html?c=';
const MENU={
 women:{img:'women.jpg',cap:'The cashmere edit',view:C+'women',sec:[
  ['Shop',[['New arrivals',C+'new-arrivals'],['All cashmere sweaters',C+'women&t=Sweater,Top,Vest'],['Cashmere scarves',C+'women&t=Scarf'],['Snoods & neck warmers',C+'women&t=Neck Warmer'],['Wraps & ponchos',C+'women&t=Shawl'],['Cashmere beanies',C+'women&t=Beanie,Balaclava,Headband'],['Cashmere gloves & mittens',C+'women&t=Gloves'],['Cashmere socks',C+'women&t=Socks,Leg Warmers'],['View all',C+'women']]],
  ['Our finishes',[['Brushed cashmere',C+'women&ser=brushed'],['Classic cashmere',C+'women&ser=classic'],['View all',C+'women']]]]},
 men:{img:'men.jpg',cap:'The cashmere edit',view:C+'men',sec:[
  ['Shop',[['New arrivals',C+'new-arrivals'],['All cashmere sweaters',C+'men&t=Sweater,Vest'],['Cashmere scarves',C+'men&t=Scarf'],['Snoods & neck warmers',C+'men&t=Neck Warmer'],['Cashmere beanies',C+'men&t=Beanie,Balaclava'],['Cashmere gloves & mittens',C+'men&t=Gloves'],['Cashmere socks',C+'men&t=Socks,Thermal Pants'],['View all',C+'men']]],
  ['Our finishes',[['Brushed cashmere',C+'men&ser=brushed'],['Classic cashmere',C+'men&ser=classic'],['View all',C+'men']]]]},
 gifts:{img:'gift-stack.jpg',cap:'Create your own Gift Set',view:C+'all-gifts',sec:[
  ['By recipient',[['For her','gifts.html?g=her-him'],['For him','gifts.html?g=her-him'],['For family','gifts.html?g=family'],['View all',C+'all-gifts']]],
  ['Services',[['Gift card','gift-card.html'],['Create your own gift set','contact.html?subject=gift-set'],['Corporate gifting','contact.html?subject=corporate-gifting'],['Bespoke','contact.html?subject=bespoke'],['View all',C+'all-gifts']]]]},
 story:{img:'fibre.jpg',cap:'The cashmere edit',view:'story.html',sec:[
  ['Our finishes',[['Brushed cashmere',C+'all&ser=brushed'],['Classic cashmere',C+'all&ser=classic'],['View all',C+'all']]],
  ['Learn',[['Cashmere care','care.html'],['Lifestyle stories','journal.html'],['View all','journal.html']]],
  ['About us',[['About Glowmere','story.html'],['Journal','journal.html'],['View all','story.html']]]]}
};
const keyOf=a=>{const t=a.textContent.trim().toLowerCase();if(t.startsWith('bag'))return 'bag';return {women:'women',men:'men',gifts:'gifts','our story':'story',search:'search',account:'account'}[t]||null};
const IMG='assets/img/',money=n=>'$'+Number(n).toLocaleString('en-US');
const cat=()=>window.GMCAT||{},readBag=()=>{try{return JSON.parse(localStorage.getItem('gm-bag'))||[]}catch(e){return []}};
const tile=(p,meta='',price)=>`<a class="mtile" href="product.html?p=${p.id||''}"><span class="mega-im">${p.im&&p.im.length?`<img src="${IMG+p.im[0]}" alt="" loading="lazy">`:''}</span><span class="mt-n">${p.n}</span>${meta?`<span class="mt-m">${meta}</span>`:''}<span class="mt-p">${money(price??p.pr)}</span></a>`;
function special(k){
  const el=document.createElement('div');el.className='mega mega-'+k;el.dataset.k=k;el.hidden=true;
  if(k==='account'){
    el.innerHTML=`<div class="mega-in"><ul class="mega-cols"><li><button type="button" class="on">Account</button></li></ul>
     <div class="mega-links"><div class="mega-p"><ul style="--r:3"><li><a data-shop="/account" href="https://glowmere.com/account">Log in</a></li><li><a data-shop="/account" href="https://glowmere.com/account">Create account</a></li><li><a data-shop="/account" href="https://glowmere.com/account">My orders</a></li></ul></div></div>
     <a class="mega-feat" href="account.html"><span class="mega-im"><img src="${IMG}gift-hand.jpg" alt="" loading="lazy"></span><span class="mega-cap">Account</span><span class="mega-va">Log in</span></a></div>`;
  }
  if(k==='search'){
    el.innerHTML=`<div class="mega-in"><ul class="mega-cols">${['Scarf','Beanie','Socks','Gloves','Brushed','Classic'].map(t=>`<li><button type="button" data-q="${t}">${t}</button></li>`).join('')}</ul>
     <div class="mega-search"><input type="text" placeholder="Search" aria-label="Search"><div class="mrow"></div></div>
     <a class="mega-feat msall" href="search.html"><span class="mega-cap">All results</span><span class="mega-va">View all</span></a></div>`;
    const inp=el.querySelector('input'),row=el.querySelector('.mrow'),all=el.querySelector('.msall');
    const run=()=>{const q=inp.value.trim().toLowerCase(),P=Object.entries(cat()).map(([id,p])=>Object.assign({id},p));
      let L=q?P.filter(p=>[p.n,p.s,p.t,p.ser,...(p.tg||[]),...(p.c||[])].join(' ').toLowerCase().includes(q)):P.filter(p=>(p.tg||[]).includes('homepage'));
      row.innerHTML=L.length?L.slice(0,6).map(p=>tile(p)).join(''):`<p class="mempty">No results for “${inp.value}”.</p>`;
      all.href='search.html'+(q?'?q='+encodeURIComponent(inp.value):'');
      el.querySelectorAll('.mega-cols button').forEach(b=>b.classList.toggle('on',b.dataset.q.toLowerCase()===q))};
    inp.addEventListener('input',run);inp.addEventListener('keydown',e=>{if(e.key==='Enter'&&inp.value.trim())location.href='search.html?q='+encodeURIComponent(inp.value.trim())});el.querySelectorAll('.mega-cols button').forEach(b=>b.onclick=()=>{inp.value=b.dataset.q;run()});
    el._open=()=>{run();setTimeout(()=>inp.focus(),60)};
  }
  if(k==='bag'){
    el.innerHTML=`<div class="mega-in"><ul class="mega-cols"><li><button type="button" class="on">Your bag</button></li></ul><div class="mrow mbag"></div><div class="mega-sum"></div></div>`;
    el._open=()=>{const P=cat(),B=readBag(),row=el.querySelector('.mbag'),sum=el.querySelector('.mega-sum');
      const tot=B.reduce((a,x)=>a+(P[x.id]?P[x.id].pr*x.q:0),0),left=Math.max(0,217-tot);
      row.innerHTML=B.length?B.map(x=>{const p=Object.assign({id:x.id},P[x.id]||{n:x.id,pr:0,im:[]});if(p.ci&&x.color in p.ci&&p.im[p.ci[x.color]])p.im=[p.im[p.ci[x.color]]];return tile(p,[x.color,x.size].filter(Boolean).join(' · ')+(x.q>1?' × '+x.q:''),p.pr*x.q)}).join('')+(B.length>0?`<a class="mega-va mmore" href="bag.html">${B.length} ${B.length>1?'pieces':'piece'} in your bag</a>`:''):`<p class="mempty">Your shopping bag, is still empty</p>`;
      sum.innerHTML=`<span class="lb">${left>0?money(left)+' away from complimentary shipping':'Complimentary shipping'}</span><div class="ms-t"><span>Subtotal</span><span>${money(tot)}</span></div><a class="btn wide mco" href="${B.length?'bag.html':'collection.html?c=all'}">${B.length?'Checkout':'Discover the collections'}</a><a class="mega-va" href="bag.html">View bag</a>`;
      if(B.length)sum.querySelector('.mco').onclick=e=>{if(window.GMSTORE&&GMSTORE.checkout(B))e.preventDefault()};};
  }
  return el;
}
function build(k){
  const m=MENU[k],el=document.createElement('div');el.className='mega';el.dataset.k=k;el.hidden=true;
  el.innerHTML=`<div class="mega-in"><ul class="mega-cols">${m.sec.map((s,i)=>`<li><button type="button" data-i="${i}"${i?'':' class="on"'}>${s[0]}</button></li>`).join('')}</ul>
   <div class="mega-links">${m.sec.map((s,i)=>{const items=s[1].filter(x=>x[0]!=='View all'),va=s[1].find(x=>x[0]==='View all');return `<div class="mega-p" data-p="${i}"${i?' hidden':''}><ul style="--r:${Math.min(4,items.length)}">${items.map(([t,h])=>`<li><a href="${h}">${t}</a></li>`).join('')}</ul>${va?`<a class="mega-va" href="${va[1]}">View all</a>`:''}</div>`}).join('')}</div>
   <a class="mega-feat" href="${m.view}"><span class="mega-im"><img src="assets/img/${m.img}" alt="" loading="lazy"></span><span class="mega-cap">${m.cap}</span><span class="mega-va">View all</span></a></div>`;
  el.querySelectorAll('.mega-cols button').forEach(b=>{const sw=()=>{el.querySelectorAll('.mega-cols button').forEach(x=>x.classList.toggle('on',x===b));el.querySelectorAll('.mega-p').forEach(u=>u.hidden=u.dataset.p!==b.dataset.i)};b.onmouseenter=sw;b.onclick=sw});
  return el;
}
function init(){
  const hd=document.querySelector('header.hd');if(!hd||hd.dataset.mega)return;hd.dataset.mega=1;
  const links=[...hd.querySelectorAll('.nav a')].filter(keyOf);if(!links.length)return;
  const wrap=document.createElement('div');wrap.className='mega-wrap';document.documentElement.appendChild(wrap);const pin=()=>{wrap.style.cssText='position:fixed;left:0;right:0;z-index:39;margin:0;transform:none;top:'+Math.max(0,Math.round(hd.getBoundingClientRect().bottom))+'px'};pin();addEventListener('resize',pin);
  const panels={};let open=null,tIn=0,tOut=0;
  const show=k=>{clearTimeout(tOut);if(open===k)return;Object.values(panels).forEach(p=>{p.hidden=true;p.classList.remove('on')});
    const p=panels[k]||(panels[k]=wrap.appendChild(MENU[k]?build(k):special(k)));if(p._open)p._open();pin();p.hidden=false;requestAnimationFrame(()=>p.classList.add('on'));
    links.forEach(a=>a.classList.toggle('mega-on',keyOf(a)===k));hd.classList.add('mega-open');open=k};
  const hide=()=>{Object.values(panels).forEach(p=>{p.classList.remove('on');setTimeout(()=>{if(!p.classList.contains('on'))p.hidden=true},300)});
    links.forEach(a=>a.classList.remove('mega-on'));hd.classList.remove('mega-open');open=null};
  links.forEach(a=>{const k=keyOf(a);
    a.addEventListener('mouseenter',()=>{clearTimeout(tIn);tIn=setTimeout(()=>show(k),open?0:120)});
    a.addEventListener('mouseleave',()=>clearTimeout(tIn));
    /* convention (Hermès, Net-a-Porter, Reformation): on a mouse, hover opens the menu and a click on the label always goes to that page; on touch, the first tap opens the menu and a second tap goes to the page */
    a.addEventListener('click',e=>{if(matchMedia('(hover:none)').matches&&open!==k){e.preventDefault();show(k)}});});
  hd.addEventListener('mouseleave',()=>{clearTimeout(tIn);tOut=setTimeout(hide,220)});
  hd.addEventListener('mouseenter',()=>clearTimeout(tOut));
  wrap.addEventListener('mouseenter',()=>clearTimeout(tOut));wrap.addEventListener('mouseleave',()=>{tOut=setTimeout(hide,220)});
  hd.querySelectorAll('.nav a:not(.mega-on)').forEach(a=>{if(!keyOf(a))a.addEventListener('mouseenter',()=>{tOut=setTimeout(hide,120)})});
  addEventListener('keydown',e=>{if(e.key==='Escape')hide()});
  document.addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('header.hd .nav a');if(!a)return;const k=keyOf(a);if(k==='search'||k==='bag'||k==='account'){e.stopPropagation();const touch=matchMedia('(hover:none)').matches;if(k==='search'||(touch&&open!==k)){e.preventDefault();show(k)}}},true);
  window.GM=window.GM||{};const orig=window.GM.openPanel;window.GM.openPanel=w=>{if(w==='bag'&&orig){hide();orig('bag')}else show(w==='search'?'search':'bag')};
  document.addEventListener('click',e=>{if(open&&!hd.contains(e.target)&&!wrap.contains(e.target))hide()});
  addEventListener('scroll',()=>{if(open&&!(open==='search'&&document.activeElement&&document.activeElement.tagName==='INPUT'))hide()},{passive:true});
}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',()=>setTimeout(init,0)):setTimeout(init,0);
})();

/* Header text adapts to the photo behind it: when the area under the transparent header is light,
   the words and logo switch to the house ink (dark brown) so they never disappear into the picture. */
(function boot(tries){const hd=document.querySelector('header.hd');if(!hd){if(tries<60)setTimeout(()=>boot(tries+1),50);return}
 const cache=new Map();
 const sampler=img=>{let c=cache.get(img);if(c&&c.src===img.currentSrc)return c;
   if(!img.complete||!img.naturalWidth)return null;
   const w=160,h=Math.max(1,Math.round(160*img.naturalHeight/img.naturalWidth)),cv=document.createElement('canvas');cv.width=w;cv.height=h;
   try{const g=cv.getContext('2d',{willReadFrequently:true});g.drawImage(img,0,0,w,h);c={src:img.currentSrc,w,h,d:g.getImageData(0,0,w,h).data}}catch(e){c={src:img.currentSrc,bad:1}}
   cache.set(img,c);return c};
 const lum=(img,x,y)=>{const c=sampler(img);if(!c||c.bad)return null;const r=img.getBoundingClientRect(),cs=getComputedStyle(img);
   const nw=img.naturalWidth,nh=img.naturalHeight,fit=cs.objectFit;
   let s=fit==='contain'?Math.min(r.width/nw,r.height/nh):fit==='cover'?Math.max(r.width/nw,r.height/nh):null;
   let dw,dh,ox,oy;if(s===null){dw=r.width;dh=r.height;ox=oy=0}else{dw=nw*s;dh=nh*s;const p=cs.objectPosition.split(' ').map(v=>parseFloat(v)/100);ox=(r.width-dw)*(isNaN(p[0])?.5:p[0]);oy=(r.height-dh)*(isNaN(p[1])?.5:p[1])}
   const u=(x-r.left-ox)/dw,v=(y-r.top-oy)/dh;if(u<0||u>1||v<0||v>1)return null;
   const i=(Math.min(c.h-1,Math.floor(v*c.h))*c.w+Math.min(c.w-1,Math.floor(u*c.w)))*4,d=c.d;
   return (0.2126*d[i]+0.7152*d[i+1]+0.0722*d[i+2])/255};
 const transparent=()=>{const b=getComputedStyle(hd).backgroundColor;const m=b.match(/rgba?\(([^)]+)\)/);if(!m)return true;const a=m[1].split(',');return a.length===4&&parseFloat(a[3])<.5};
 let on=false,raf=0;
 /* elementsFromPoint skips images with pointer-events:none, so look at the large photos directly */
 const pick=(x,y)=>{let best=null,ba=0;for(const im of document.querySelectorAll('img')){if(hd.contains(im))continue;const r=im.getBoundingClientRect();if(r.width<300||x<r.left||x>r.right||y<r.top||y>r.bottom)continue;const cs=getComputedStyle(im);if(cs.visibility==='hidden'||+cs.opacity<.3)continue;const a=r.width*r.height;if(a>ba){ba=a;best=im}}return best};
 const zones={l:[.04,.08,.12,.16,.2,.24],c:[.44,.47,.5,.53,.56],r:[.76,.8,.84,.88,.92,.96]};const st={l:false,c:false,r:false};
 const check=()=>{raf=0;const tr=transparent();const hr=hd.getBoundingClientRect(),y=hr.top+hr.height/2;
   /* narrow screens: one tone for the whole bar */
   const all=innerWidth<=900?[...zones.l,...zones.c,...zones.r]:null;
   for(const k in zones){let sum=0,n=0;if(tr)for(const f of all||zones[k]){const x=f*innerWidth,img=pick(x,y);if(!img)continue;const L=lum(img,x,y);if(L!=null){sum+=L;n++}}
     const avg=n?sum/n:0,next=tr&&n?(st[k]?avg>.55:avg>.62):false;if(next!==st[k]){st[k]=next;hd.classList.toggle('onlight-'+k,next)}}
   hd.classList.toggle('onlight',st.l&&st.c&&st.r)};
 const req=()=>{if(!raf)raf=requestAnimationFrame(check)};
 addEventListener('scroll',req,{passive:true});addEventListener('resize',req);addEventListener('load',req);
 document.addEventListener('load',e=>{if(e.target.tagName==='IMG')req()},true);
 new MutationObserver(req).observe(hd,{attributes:true,attributeFilter:['class']});
 setTimeout(req,300);setTimeout(req,1200);req();
})(0);
