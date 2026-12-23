/* Product captions: the line follows the piece under the pointer and stays while the pointer is on the photo.
   Touch screens: the first tap on a photo shows lights and caption, the second opens the product. */
(() => {
  const PHOTO = '.xi, .fbig, .fim';
  const touch = matchMedia('(hover: none)');

  const show = (photo, n) => photo.querySelectorAll('.xt').forEach((c) => c.classList.toggle('cur', c.dataset.n === n));

  document.querySelectorAll('.xh').forEach((piece) => {
    const pick = () => show(piece.closest(PHOTO), piece.dataset.n);
    piece.addEventListener('pointerenter', pick);
    piece.addEventListener('focus', pick);
  });

  document.addEventListener('click', (e) => {
    if (!touch.matches) return;
    const photo = e.target.closest(PHOTO);
    document.querySelectorAll('.live').forEach((p) => { if (p !== photo) p.classList.remove('live'); });
    if (!photo || !photo.querySelector('.xt') || (photo.matches('.xi') && !photo.matches('.on'))) return;
    const piece = e.target.closest('.xh');
    if (photo.classList.contains('live')) return;
    e.preventDefault();
    e.stopPropagation();
    photo.classList.add('live');
    if (piece) show(photo, piece.dataset.n);
  }, true);
})();
