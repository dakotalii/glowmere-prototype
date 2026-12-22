/**
 * Phone and tablet navigation: menu button in the header and a full-screen menu.
 * Used by every page, the homepage included. Styles: assets/css/mobile-nav.css.
 */
(() => {
  'use strict';
  const LINKS = [
    ['Women', 'collection.html?c=women'], ['Men', 'collection.html?c=men'], ['Gifts', 'gifts.html?g=festive'],
    ['New arrivals', 'collection.html?c=new-arrivals'], ['Our story', 'story.html'],
  ];
  const MORE = [
    ['Search', 'search.html'], ['Account', 'account.html'], ['Gift card', 'gift-card.html'],
    ['Cashmere care', 'care.html'], ['Journal', 'journal.html'], ['Contact', 'contact.html'],
  ];
  const list = (l) => l.map(([t, h]) => `<a href="${h}">${t}</a>`).join('');

  function init() {
    const hd = document.querySelector('header.hd'); if (!hd) return;
    const btn = document.createElement('button');
    btn.type = 'button'; btn.className = 'mburger'; btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', 'mmenu'); btn.setAttribute('aria-label', 'Menu'); btn.innerHTML = '<i></i><i></i>';
    const bag = document.createElement('a');
    bag.className = 'mbagl'; bag.href = 'bag.html'; bag.innerHTML = 'Bag (<span class="bc">0</span>)';
    hd.prepend(btn); hd.append(bag);
    const count = hd.querySelector('.nav .bc'); if (count) bag.querySelector('.bc').textContent = count.textContent;

    const menu = document.createElement('nav');
    menu.id = 'mmenu'; menu.className = 'mmenu'; menu.setAttribute('aria-label', 'Menu'); menu.inert = true;
    menu.innerHTML = `<div class="mm-main">${list(LINKS)}</div><div class="mm-more">${list(MORE)}</div>`;
    hd.after(menu);

    const set = (open) => {
      btn.setAttribute('aria-expanded', open); btn.setAttribute('aria-label', open ? 'Close menu' : 'Menu');
      menu.classList.toggle('on', open); menu.inert = !open;
      hd.classList.toggle('menu-open', open); document.documentElement.classList.toggle('menu-lock', open);
    };
    btn.addEventListener('click', () => set(!menu.classList.contains('on')));
    menu.addEventListener('click', (e) => { if (e.target.closest('a')) set(false); });
    addEventListener('keydown', (e) => { if (e.key === 'Escape') set(false); });
    matchMedia('(min-width:901px)').addEventListener('change', (e) => { if (e.matches) set(false); });
  }
  // inner pages build their header on DOMContentLoaded (gm.js), so wait for it when it isn't there yet
  document.querySelector('header.hd') ? init() : document.addEventListener('DOMContentLoaded', init);
})();
