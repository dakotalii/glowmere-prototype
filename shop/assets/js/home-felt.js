/* Homepage "made to be felt": the arrows move the product row by one photo; swipe and trackpad scroll natively. */
(() => {
  const rail = document.querySelector('.frail');
  if (!rail) return;
  const track = rail.querySelector('.ftrk');
  const [prev, next] = rail.querySelectorAll('.farw');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const step = (n) => {
    const [a, b] = track.children;
    track.scrollBy({ left: n * (b.offsetLeft - a.offsetLeft), behavior: calm.matches ? 'auto' : 'smooth' });
  };
  const update = () => {
    prev.disabled = track.scrollLeft < 4;
    next.disabled = track.scrollLeft > track.scrollWidth - track.clientWidth - 4;
  };
  prev.onclick = () => step(-1);
  next.onclick = () => step(1);
  track.addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
})();
