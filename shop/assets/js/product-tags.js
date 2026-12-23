/* Product tags on touch screens: the first tap opens a piece's card, the second opens the product. */
(() => {
  const touch = matchMedia('(hover: none)');
  const close = (except) => document.querySelectorAll('.xh.open').forEach((x) => { if (x !== except) x.classList.remove('open'); });
  document.addEventListener('click', (e) => {
    if (!touch.matches) return;
    const piece = e.target.closest('.xh');
    close(piece);
    if (!piece || piece.classList.contains('open')) return;
    e.preventDefault();
    e.stopPropagation();
    piece.classList.add('open');
  }, true);
})();
