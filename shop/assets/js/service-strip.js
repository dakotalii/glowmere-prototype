/**
 * Service strip — rules linked to the closing section ("Delivery / Returns / Payment").
 *
 * The strip has no motion of its own. Its top and bottom rules always end
 * exactly where the closing section's image edges are: as that image opens
 * out from its 64px inset to full width while scrolling, the rules extend
 * with it, frame for frame. The inset formula mirrors the closing script
 * (closingfxjs in index.html): inset = 64px × (1 − progress), where progress
 * is 0 when the closing section's top meets the bottom of the viewport and
 * 1 when it reaches the top. Styles live in assets/css/service-strip.css.
 */
(() => {
  'use strict';

  const strip = document.querySelector('.svc3 .s3');
  const closing = document.getElementById('closing');
  if (!strip || !closing) return;

  const CLOSING_INSET_PX = 64;   // must match the closing section's starting inset
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

  let frame = 0;

  function update() {
    frame = 0;
    const vh = window.innerHeight;
    const vw = document.documentElement.clientWidth;
    const progress = Math.min(1, Math.max(0, 1 - closing.getBoundingClientRect().top / vh));
    const inset = CLOSING_INSET_PX * (1 - progress);
    // rules span the full viewport at scale 1; trim the same inset from each side
    strip.style.setProperty('--line-scale', ((vw - 2 * inset) / vw).toFixed(4));
  }

  function request() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  if (reduceMotion.matches) return;   // closing image is static then; CSS default is full width

  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
  update();
})();
