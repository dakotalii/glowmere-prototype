/* Product captions: the line shows only while the pointer is on a product, never on the snow or background.
   It goes at once when the pointer leaves, and stays only while the pointer is moving down to the words.
   Touch screens: the first tap on a product shows its caption, the second opens it. */
(() => {
  const PHOTO = '.xi, .fbig, .fim, .pt-look';
  const SWITCH_MS = 160;     // a second piece only passed over does not take the caption over
  const LEAVE_MS = 50;       // off the product: gone at once
  const TRAVEL_MS = 120;     // unless the pointer is still moving down towards the words
  const touch = matchMedia('(hover: none)');
  let timer;

  const show = (photo, n) => {
    document.querySelectorAll('.live').forEach((p) => { if (p !== photo) p.classList.remove('live'); });
    photo.querySelectorAll('.xt').forEach((c) => c.classList.toggle('cur', c.dataset.n === n));
    photo.classList.add('live');
  };
  const after = (ms, fn) => { clearTimeout(timer); timer = setTimeout(fn, ms); };

  const wire = (root) => {
    root.querySelectorAll('.xh').forEach((piece) => {
      const photo = piece.closest(PHOTO);
      piece.addEventListener('pointerenter', (e) => {
        if (e.pointerType !== 'mouse' || (photo.matches('.xi') && !photo.matches('.on'))) return;
        after(photo.matches('.live') ? SWITCH_MS : 0, () => show(photo, piece.dataset.n));
      });
      piece.addEventListener('focus', () => { if (piece.matches(':focus-visible')) show(photo, piece.dataset.n); });
    });

    root.querySelectorAll(PHOTO).forEach((photo) => {
      if (!photo.querySelector('.xt') || photo.dataset.wired) return;
        photo.dataset.wired = 1;
      const hide = () => photo.classList.remove('live');
      let y = 0;
      photo.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const down = e.clientY > y, up = e.clientY < y;
        const on = e.target.closest('.xh, .xt b, .xt em');
        y = e.clientY;
        if (on && on.matches('.xh')) {            // resting on a piece, also after the carousel has moved it here
          if (!photo.matches('.live') && (!photo.matches('.xi') || photo.matches('.on'))) after(0, () => show(photo, on.dataset.n));
          return;
        }
        if (on) clearTimeout(timer);
        else if (photo.matches('.live') && down) after(TRAVEL_MS, hide);
        else if (up) { clearTimeout(timer); hide(); }
      });
      photo.addEventListener('pointerout', (e) => {
        if (e.pointerType !== 'mouse' || !photo.matches('.live')) return;
        if (e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest('.xh, .xt b, .xt em')) return;
        if (e.target.closest('.xh, .xt')) after(LEAVE_MS, hide);
      });
      photo.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse') { clearTimeout(timer); hide(); } });
    });
  };
  wire(document);
  window.GMTAGS = wire;        // for photos added later (product pages)

  document.addEventListener('click', (e) => {
    if (!touch.matches) return;
    const photo = e.target.closest(PHOTO);
    const piece = e.target.closest('.xh');
    if (!piece && !e.target.closest('.xt')) document.querySelectorAll('.live').forEach((p) => p.classList.remove('live'));
    if (!photo || !piece || (photo.matches('.xi') && !photo.matches('.on'))) return;
    const cur = photo.querySelector('.xt.cur');
    if (photo.matches('.live') && cur && cur.dataset.n === piece.dataset.n) return;
    e.preventDefault();
    e.stopPropagation();
    show(photo, piece.dataset.n);
  }, true);
})();
