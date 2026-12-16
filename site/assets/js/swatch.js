window.GMC = { // colour swatches
 'Coffee Brown':'#5a3a2b','Midnight':'#1f2533','Mist':'#c9ccc9','Oat':'#d9cbb3','Natural Oat':'#d9cbb3','Oatmeal':'#d6c9b2','Pearl':'#efe9df','Pearl White':'#f1ece3','Shadow':'#5d5a57','White':'#f6f3ee','Snow':'#f4f2ee',
 'Camel':'#b38b5d','Soft Camel':'#c2a07a','Mid Camel':'#a57b4f','Natural Camel':'#b8916a','Lilac':'#b9a6c6','Black':'#1c1a19','Night Black':'#1c1a19','Charcoal':'#3c3b3a','Mid Grey':'#9a9894',
 'Elephant Grey':'#8c8780','Heather Grey':'#a9a6a1','Heather Blue':'#5f6f86','Forest Green':'#2f4a3a','Sage':'#a9b5a0','Dusty Pink':'#d7b2ac','Olive':'#6f6b3a','Olive Green':'#6f6b3a','Soft Olive':'#7e7a4c',
 'Lemon Yellow':'#e8d77a','Crystal Blue':'#a8c3d6','Begonia Red':'#c4463f','Mint Green':'#b5d6c4','Taro Purple':'#9a86a8','Blossom Pink':'#e6c1c0','Rust Red':'#9a4a2e','Warm Wine Red':'#6e2430','Cedar Green':'#3f4b35',
 'Silver':'#bdbcb9','Lake':'#7f9aa3','Haze':'#c9c3cf','Heather Camel':'#b99a78','Holly':'#7a2a2a','Light Camel':'#cdb08a','Grey':'#9a9894','Light Grey':'#c4c2be','Sky Blue':'#a9c2d4','Pink':'#e2b9b8','Burgundy':'#6a2232','Warm White':'#f3ede2','Blossom':'#e6c1c0','Rust':'#9a4a2e','Chartreuse':'#c9c46a','Heather Brown':'#7a6050','Sand':'#d2bf9c','Tobacco':'#6b4a2f'
};
// homepage product tiles: colour swatches appear under the price on hover (same tiles as the inner pages)
document.addEventListener('DOMContentLoaded',()=>{
  const P=window.GMCAT||{},C=window.GMC,lum=h=>{const n=parseInt(h.slice(1),16);return(.299*(n>>16)+.587*(n>>8&255)+.114*(n&255))/255};
  document.querySelectorAll('a.p[href*="product.html?p="]').forEach(a=>{
    const p=P[new URL(a.href).searchParams.get('p')];if(!p||!p.c||!p.c.length||a.querySelector('.pcol'))return;
    const s=document.createElement('span');s.className='pcol';s.setAttribute('aria-label',p.c.length+' colours: '+p.c.join(', '));
    s.innerHTML=p.c.map(c=>{const h=C[c]||'#cccccc';return `<i title="${c}" class="${lum(h)>.86?'lt':''}" style="background:${h}"></i>`}).join('');
    a.append(s);
  });
});
// homepage tiles: hovering a swatch shows that colour's photo (stand-in: nth colour -> nth catalogue photo)
document.addEventListener('mouseover',e=>{
  const sw=e.target.closest&&e.target.closest('a.p .pcol i');if(!sw)return;
  const a=sw.closest('a.p'),p=(window.GMCAT||{})[new URL(a.href).searchParams.get('p')];if(!p||!p.im||!p.im.length)return;
  const img=a.querySelector('.pi img:not(.alt)');if(!img)return;
  if(!img.dataset.orig)img.dataset.orig=img.src;
  const i=[...sw.parentElement.children].indexOf(sw),j=p.ci&&sw.title in p.ci?p.ci[sw.title]:i%p.im.length;img.src='assets/img/'+p.im[j];a.classList.add('swon');
});
document.addEventListener('mouseout',e=>{
  const a=e.target.closest&&e.target.closest('a.p.swon');if(!a||a.contains(e.relatedTarget))return;
  const img=a.querySelector('.pi img:not(.alt)');if(img&&img.dataset.orig)img.src=img.dataset.orig;a.classList.remove('swon');
});
// homepage tiles: white square arrows on hover to step through the product's photos (same as the inner-page cards)
document.addEventListener('DOMContentLoaded',()=>{
  const P=window.GMCAT||{};
  document.querySelectorAll('a.p[href*="product.html?p="]').forEach(a=>{
    const p=P[new URL(a.href).searchParams.get('p')],pi=a.querySelector('.pi');if(!p||!p.im||p.im.length<2||!pi||pi.querySelector('.harw'))return;
    pi.style.position='relative';
    pi.insertAdjacentHTML('beforeend','<span class="harw l" role="button" aria-label="Previous photo">‹</span><span class="harw r" role="button" aria-label="Next photo">›</span>');
    let i=-1;const img=pi.querySelector('img:not(.alt)');
    pi.querySelectorAll('.harw').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();
      if(!img.dataset.orig)img.dataset.orig=img.src;
      i=(i+(b.classList.contains('r')?1:-1)+p.im.length+1)%(p.im.length+1);
      img.src=i===p.im.length?img.dataset.orig:'assets/img/'+p.im[i];a.classList.add('stepped')}));
  });
});
