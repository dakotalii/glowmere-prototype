/**
 * Store bridge: everything that has to reach the real Glowmere shop (Shopify).
 *
 *   GMSTORE.checkout(items)   bag lines → this site's checkout.html
 *   GMSTORE.pay(items, d)     checkout.html → Shopify payment page (cart permalink, details filled in)
 *   GMSTORE.giftCard(fields)  gift card → Shopify cart, with recipient details
 *   GMSTORE.post(path, data)  contact form and newsletter → Shopify's own form endpoint
 *   GMSTORE.url(path)         account, privacy choices and other shop pages
 *
 * ORIGIN is the only setting. Orders, stock, payment, customer accounts and
 * e-mails are all handled by the shop itself; nothing is stored on this site.
 */
(() => {
  'use strict';

  const ORIGIN = 'https://glowmere.com';

  // value on the card (EUR) → Shopify variant id of "Glowmere Digital Gift Card"
  const GIFT_CARD = {
    25: '49071569895542', 50: '49071568257142', 75: '49071569928310', 100: '49071569698934',
    150: '49071569731702', 200: '49071569764470', 250: '49071569961078', 300: '49071569797238',
    400: '49071569993846', 500: '49071570026614', 750: '49071570059382', 1000: '49071570092150',
  };

  // Inside a frame (a design preview) the shop can't open by itself: offer a plain link instead.
  const framed = window.top !== window.self;
  const url = (path) => ORIGIN + path;
  function handoff(href, text, label = 'Continue') {
    document.querySelector('.handoff')?.remove();
    const d = document.createElement('div'); d.className = 'handoff'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', text);
    const p = document.createElement('p'); p.textContent = text; d.append(p);
    if (href) { const a = document.createElement('a'); a.className = 'btn'; a.href = href; a.target = '_blank'; a.rel = 'noopener'; a.textContent = label; d.append(a); }
    const x = document.createElement('button'); x.type = 'button'; x.className = 'more lb'; x.textContent = 'Close'; x.onclick = () => d.remove(); d.append(x);
    document.body.append(d); (d.querySelector('a') || x).focus();
  }
  const go = (href) => { if (framed) handoff(href, 'Continue to the secure Glowmere payment page.'); else window.location.href = href; };

  const variantId = (line) => {
    const p = (window.GMCAT || {})[line.id];
    return p && p.v[line.size ? `${line.color}/${line.size}` : line.color];
  };

  // Buy now, gift sets and the bag all open this site's own checkout page first.
  // Only products travel in its address (id~colour~size~quantity~gift wrap), so it can be reloaded.
  function checkout(items) {
    if (!items.length || items.some((x) => !variantId(x))) return false;
    window.location.href = 'checkout.html?items=' + items
      .map((x) => [x.id, x.color, x.size || '', x.q, x.wrap ? 1 : ''].map(encodeURIComponent).join('~')).join('!');
    return true;
  }
  function checkoutItems() {
    return (new URLSearchParams(window.location.search).get('items') || '').split('!').filter(Boolean).map((t) => {
      const [id, color, size, q, wrap] = t.split('~').map((v) => { try { return decodeURIComponent(v); } catch (_) { return v; } });
      return { id, color, size: size || null, q: Math.min(99, Math.max(1, parseInt(q, 10) || 1)), wrap: wrap === '1' };
    }).filter(variantId);
  }

  // The last step: Shopify's payment page, opened with the bag and the delivery details filled in.
  // Shopify offers cards and Apple Pay once it knows the delivery address, so the address goes with it.
  function pay(items, d) {
    const wrapped = items.filter((x) => x.wrap)
      .map((x) => `${x.q} × ${window.GMCAT[x.id].n} (${[x.color, x.size].filter(Boolean).join(', ')})`);
    const q = [['country', d.country], ['checkout[email]', d.email]];
    ['first_name', 'last_name', 'address1', 'address2', 'city', 'province', 'zip', 'country', 'phone']
      .forEach((k) => { if (d[k]) q.push([`checkout[shipping_address][${k}]`, d[k]]); });
    if (wrapped.length) q.push(['attributes[Gift wrapping]', wrapped.join('; ')]);
    go(url('/cart/' + items.map((x) => `${variantId(x)}:${x.q}`).join(',') + '?' + q.map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`).join('&')));
  }

  // sent as a form body, never in the address bar: these fields hold personal data
  function post(path, data) {
    const f = document.createElement('form');
    f.method = 'post'; f.action = url(path); f.acceptCharset = 'UTF-8'; f.hidden = true;
    if (window.location.origin !== ORIGIN) f.target = '_blank';
    Object.entries(data).forEach(([name, value]) => {
      const i = document.createElement('input'); i.type = 'hidden'; i.name = name; i.value = value; f.append(i);
    });
    document.body.append(f); f.submit(); f.remove();
    return true;
  }

  // a preview frame can't send forms: say so, and link to the same form in the shop
  function preview(path, text, label) { handoff(url(path), text, label); return false; }

  function giftCard({ value, email, name, message, sendOn }) {
    if (framed) return preview(`/cart/add?id=${GIFT_CARD[value]}&quantity=1&return_to=/checkout`, 'You are viewing a preview. The gift card opens in the Glowmere shop; recipient details are passed on once this site is hosted.', 'Continue to checkout');
    const data = { id: GIFT_CARD[value], quantity: 1, return_to: '/checkout' };
    if (email) {
      data['properties[__shopify_send_gift_card_to_recipient]'] = 'on';
      data['properties[Recipient email]'] = email;
      if (name) data['properties[Recipient name]'] = name;
      if (message) data['properties[Message]'] = message;
      if (sendOn) {
        data['properties[Send on]'] = sendOn;
        data['properties[__shopify_offset]'] = new Date().getTimezoneOffset();
      }
    }
    post('/cart/add', data);
  }

  const contact = (f) => framed ? preview('/pages/contact', 'You are viewing a preview, so your message was not sent. It can be sent from the Glowmere shop.', 'Open the contact form') : post('/contact#contact_form', {
    form_type: 'contact', utf8: '✓', 'contact[name]': f.name, 'contact[email]': f.email,
    'contact[subject]': f.subject, 'contact[body]': f.message,
  });

  const subscribe = (email) => framed ? preview('/pages/contact', 'You are viewing a preview, so you are not subscribed yet. The Glowmere shop has the same newsletter form at the foot of the page.', 'Subscribe at glowmere.com') : post('/contact#newsletter', {
    form_type: 'customer', utf8: '✓', 'contact[tags]': 'newsletter', 'contact[email]': email,
  });

  window.GMSTORE = { url, go, checkout, checkoutItems, pay, giftCard, contact, subscribe, giftCardValues: Object.keys(GIFT_CARD).map(Number) };

  // <a data-shop="/account"> → the shop's own page
  document.addEventListener('DOMContentLoaded', () => {
    const wire = (root) => root.querySelectorAll('a[data-shop]').forEach((a) => {
      a.href = url(a.dataset.shop); if (framed) { a.target = '_blank'; a.rel = 'noopener'; }
    });
    wire(document);
    new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => {
      if (n.nodeType === 1) wire(n.parentElement || n);
    }))).observe(document.body, { childList: true, subtree: true });
  });

  // Some preview frames block forms completely: no validation, no submit event. Run both by hand there.
  if (framed) {
    const run = (e, form) => { e.preventDefault(); if (form.reportValidity()) form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true })); };
    document.addEventListener('click', (e) => {
      const b = e.target.closest('form button, form input[type=submit]');
      if (b && b.type === 'submit') run(e, b.form);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && e.target.form && e.target.matches('input:not([type=checkbox]):not([type=radio])')) run(e, e.target.form);
    });
  }

  // a missing or mistyped address is explained in the line under the field
  document.addEventListener('invalid', (e) => {
    const f = e.target.closest('form[data-newsletter]'); if (!f) return;
    e.preventDefault(); e.target.focus();
    const ok = f.parentElement.querySelector('[data-newsletter-ok]');
    if (ok) ok.textContent = 'Please enter a valid email address.';
  }, true);

  // newsletter forms
  document.addEventListener('submit', (e) => {
    const f = e.target.closest('form[data-newsletter]'); if (!f) return;
    e.preventDefault();
    if (!subscribe(f.elements.email.value.trim())) return;
    const ok = f.parentElement.querySelector('[data-newsletter-ok]');
    if (ok) ok.textContent = 'Thank you. Your subscription is confirmed on the page that has just opened.';
    f.reset();
  });
})();
