/* Header dropdowns — links and labels as on glowmere.com's menu, mapped to this branch's pages */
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
const keyOf=a=>{const t=a.textContent.trim().toLowerCase();return t==='women'?'women':t==='men'?'men':t==='gifts'?'gifts':t==='our story'?'story':null};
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
  const wrap=document.createElement('div');wrap.className='mega-wrap';hd.appendChild(wrap);
  const panels={};let open=null,tIn=0,tOut=0;
  const show=k=>{clearTimeout(tOut);if(open===k)return;Object.values(panels).forEach(p=>{p.hidden=true;p.classList.remove('on')});
    const p=panels[k]||(panels[k]=wrap.appendChild(build(k)));p.hidden=false;requestAnimationFrame(()=>p.classList.add('on'));
    links.forEach(a=>a.classList.toggle('mega-on',keyOf(a)===k));hd.classList.add('mega-open');open=k};
  const hide=()=>{Object.values(panels).forEach(p=>{p.classList.remove('on');setTimeout(()=>{if(!p.classList.contains('on'))p.hidden=true},300)});
    links.forEach(a=>a.classList.remove('mega-on'));hd.classList.remove('mega-open');open=null};
  links.forEach(a=>{const k=keyOf(a);
    a.addEventListener('mouseenter',()=>{clearTimeout(tIn);tIn=setTimeout(()=>show(k),open?0:120)});
    a.addEventListener('mouseleave',()=>clearTimeout(tIn));
    a.addEventListener('click',e=>{if(matchMedia('(hover:none)').matches||open!==k){e.preventDefault();open===k?hide():show(k)}});});
  hd.addEventListener('mouseleave',()=>{clearTimeout(tIn);tOut=setTimeout(hide,220)});
  hd.addEventListener('mouseenter',()=>clearTimeout(tOut));
  hd.querySelectorAll('.nav a:not(.mega-on)').forEach(a=>{if(!keyOf(a))a.addEventListener('mouseenter',()=>{tOut=setTimeout(hide,120)})});
  addEventListener('keydown',e=>{if(e.key==='Escape')hide()});
  document.addEventListener('click',e=>{if(open&&!hd.contains(e.target))hide()});
  addEventListener('scroll',()=>{if(open)hide()},{passive:true});
}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',()=>setTimeout(init,0)):setTimeout(init,0);
})();
