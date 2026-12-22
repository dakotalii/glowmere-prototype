/**
 * Season carousel — homepage section 2 ("The Christmas world of Glowmere").
 *
 * A linear (non-looping) strip of photos. Five are on screen at once (three on
 * phones): one wide, landscape "open" tile and narrow, darker ones beside it. Photos keep their order — the first
 * photo is always the left end, the last photo always the right end — and
 * nothing ever wraps from one end to the other.
 *
 * Layout:
 *   - In the middle of the strip the open tile sits in the centre slot and
 *     the strip slides underneath it.
 *   - Near either end the strip stops at its edge and the open tile moves
 *     towards that edge instead, so no empty space ever shows.
 *
 * Interaction:
 *   - mouse: hovering a photo brings it to the centre and opens it (no click
 *     needed). Clicking any photo goes to its product. Only a cursor that
 *     moves onto a different slot triggers a change, so photos sliding under
 *     a still cursor never start a chain reaction.
 *   - touch: tap a photo to go to its product; horizontal swipe moves by one photo.
 *   - trackpad: two-finger horizontal swipe moves by one photo.
 *   - autoplay: while on screen and not hovered, moves one photo every
 *     AUTOPLAY_MS and turns around at each end (no jump back).
 *
 * Motion: each tile's left edge, visible width and image scale follow their
 * targets with a critically damped spring, integrated per animation frame,
 * so re-targeting mid-move keeps the current velocity.
 */
(() => {
  'use strict';

  const root = document.getElementById('xs');
  if (!root) return;

  const tiles = Array.from(root.children);
  const imgs = tiles.map((t) => t.querySelector('img'));
  const count = tiles.length;
  if (!count) return;

  const phone = matchMedia('(max-width: 760px)');
  let WINDOW = 5;                    // tiles visible at once (3 on phones)
  let HALF = 2;
  const OPEN_RATIO = 1.4;           // open tile, width : height
  const OPEN_SHARE = 0.56;           // …but never more than this share of the strip
  const PHONE_SHARE = 0.76;          // open tile's share of the strip on phones
  function setWindow() {
    WINDOW = Math.min(phone.matches ? 3 : 5, count);
    HALF = Math.floor((WINDOW - 1) / 2);
  }
  setWindow();
  const REST_SCALE = 1.05;           // image zoom on narrow tiles; the open tile settles to 1
  const SEAM_OVERLAP = 1;            // px each tile extends under its right neighbour (hides seams)
  const AUTOPLAY_MS = 5200;
  const HOVER_DELAY_MS = 90;         // ignore slots the cursor only brushes across
  const SWIPE_PX = 40;
  const WHEEL_PX = 60;
  const WHEEL_LOCK_MS = 900;
  const OMEGA = 6.2;                 // spring stiffness (≈ 4.6 / OMEGA s to settle)

  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));

  let active = Math.min(2, count - 1); // index of the open photo
  let direction = 1;                   // autoplay direction, flips at each end
  let hovering = false;
  let visible = false;
  let autoplayTimer = 0;
  let hoverTimer = 0;

  // per-tile spring state: x = left edge, w = visible width, s = image scale
  const state = tiles.map(() => ({
    x: 0, w: 0, s: REST_SCALE,
    vx: 0, vw: 0, vs: 0,
    tx: 0, tw: 0, ts: REST_SCALE,
    openW: 0,
  }));

  /* ---- geometry ---- */

  /** First tile in the visible window for the current active photo. */
  const windowStart = () => clamp(active - HALF, 0, count - WINDOW);

  /** Slot geometry (px) for the current state: left edge and width of each slot. */
  function geometry() {
    const H = root.clientHeight;
    const W = root.clientWidth;
    const openW = Math.floor(phone.matches ? W * PHONE_SHARE : Math.min(H * OPEN_RATIO, W * OPEN_SHARE));
    const narrowW = WINDOW > 1 ? (W - openW) / (WINDOW - 1) : 0;
    const start = windowStart();
    const openSlot = active - start;
    const slots = [];
    for (let p = 0; p < WINDOW; p++) {
      slots.push({
        x: p * narrowW + (p > openSlot ? openW - narrowW : 0),
        w: p === openSlot ? openW : narrowW,
      });
    }
    return { W, openW, start, slots };
  }

  /** Slot index under a viewport x-coordinate, or null if outside. */
  function slotAt(clientX) {
    const x = clientX - root.getBoundingClientRect().left;
    const { slots } = geometry();
    for (let p = 0; p < slots.length; p++) {
      if (x >= slots[p].x && x < slots[p].x + slots[p].w) return p;
    }
    return null;
  }

  /** Recompute every tile's target from `active`. */
  function setTargets() {
    const { W, openW, start, slots } = geometry();

    tiles.forEach((tile, i) => {
      const st = state[i];
      const p = i - start;
      const onScreen = p >= 0 && p < WINDOW;

      st.openW = openW;
      tile.style.width = `${Math.ceil(openW) + SEAM_OVERLAP}px`;

      if (onScreen) {
        st.tx = slots[p].x;
        st.tw = slots[p].w;
      } else {
        // off-screen tiles rest against their own end of the strip, always
        st.tx = p < 0 ? 0 : W;
        st.tw = 0;
      }
      st.ts = i === active ? 1 : REST_SCALE;

      tile.classList.toggle('on', i === active);
      tile.setAttribute('aria-hidden', String(!onScreen));
      tile.tabIndex = onScreen ? 0 : -1;
    });

    kick();
    scheduleAutoplay();
  }

  /* ---- rendering ---- */

  const dpr = () => window.devicePixelRatio || 1;
  const toDevicePx = (v) => Math.round(v * dpr()) / dpr();

  /** Write a tile's current spring state to the DOM, snapped to device pixels. */
  function paint(i) {
    const st = state[i];
    const left = toDevicePx(st.x);
    const width = Math.max(0, toDevicePx(st.x + st.w) - left);
    const box = st.openW + SEAM_OVERLAP;                 // element width
    const insetL = Math.max(0, (st.openW - width) / 2);  // keep each photo centred in its window
    // extend the window SEAM_OVERLAP px to the right (under the next tile)
    const insetR = width > 0 ? Math.max(0, box - insetL - width - SEAM_OVERLAP) : box - insetL;
    const clip = `inset(0 ${insetR.toFixed(2)}px 0 ${insetL.toFixed(2)}px)`;

    tiles[i].style.transform = `translate3d(${(left - insetL).toFixed(2)}px, 0, 0)`;
    tiles[i].style.clipPath = clip;
    tiles[i].style.webkitClipPath = clip;
    imgs[i].style.transform = `scale(${st.s.toFixed(4)})`;
  }

  let raf = 0;
  let last = 0;

  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000 || 0.016); // clamp after tab switches
    last = now;
    let moving = false;

    state.forEach((st, i) => {
      // critically damped spring: a = ω²(target − value) − 2ω·velocity
      for (const [k, v, eps] of [['x', 'vx', 0.05], ['w', 'vw', 0.05], ['s', 'vs', 1e-4]]) {
        const target = st['t' + k];
        const a = OMEGA * OMEGA * (target - st[k]) - 2 * OMEGA * st[v];
        st[v] += a * dt;
        st[k] += st[v] * dt;
        if (Math.abs(target - st[k]) > eps || Math.abs(st[v]) > eps) {
          moving = true;
        } else {
          st[k] = target;
          st[v] = 0;
        }
      }
      paint(i);
    });

    raf = moving ? requestAnimationFrame(frame) : 0;
  }

  function kick() {
    if (reduceMotion.matches) {
      snap();
      return;
    }
    if (!raf) {
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }
  }

  /** Jump straight to the targets (first paint, resize, reduced motion). */
  function snap() {
    cancelAnimationFrame(raf);
    raf = 0;
    state.forEach((st, i) => {
      st.x = st.tx;
      st.w = st.tw;
      st.s = st.ts;
      st.vx = st.vw = st.vs = 0;
      paint(i);
    });
  }

  /* ---- navigation ---- */

  function open(i) {
    const next = clamp(i, 0, count - 1);
    if (next === active) return;
    active = next;
    setTargets();
  }

  const step = (n) => open(active + n);

  function scheduleAutoplay() {
    clearTimeout(autoplayTimer);
    if (!visible || hovering || count < 2) return;
    autoplayTimer = setTimeout(() => {
      if (active + direction < 0 || active + direction > count - 1) direction = -direction;
      step(direction);
    }, AUTOPLAY_MS);
  }

  /* ---- mouse: hover brings the photo under the cursor to the centre ---- */
  let lastSlot = null;   // slot the cursor was in when last acted on
  let mouseX = 0;

  function onMouse(e) {
    if (e.pointerType !== 'mouse') return;
    mouseX = e.clientX;
    const p = slotAt(mouseX);
    if (p === lastSlot) return;            // still in the same slot: no new intent
    lastSlot = p;
    clearTimeout(hoverTimer);
    if (p === null) return;
    hoverTimer = setTimeout(() => {
      open(windowStart() + p);
      lastSlot = slotAt(mouseX);           // re-read with the new layout, so a still cursor stays put
    }, HOVER_DELAY_MS);
  }

  root.addEventListener('pointerenter', (e) => {
    if (e.pointerType !== 'mouse') return;
    hovering = true;
    lastSlot = null;
    clearTimeout(autoplayTimer);
    onMouse(e);
  });

  root.addEventListener('pointermove', onMouse);

  root.addEventListener('pointerleave', (e) => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(hoverTimer);
    hovering = false;
    lastSlot = null;
    scheduleAutoplay();
  });

  /* ---- click: every photo goes to its product (a swipe never counts as a click) ---- */
  let dragged = false;
  tiles.forEach((tile) => {
    tile.addEventListener('click', (e) => { if (dragged) e.preventDefault(); });
  });

  /* ---- touch / pen swipe ---- */
  let startX = 0;
  let startY = 0;
  let pressing = false;

  root.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse') return;
    pressing = true;
    dragged = false;
    startX = e.clientX;
    startY = e.clientY;
  });

  root.addEventListener('pointermove', (e) => {
    if (!pressing) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(e.clientY - startY)) dragged = true;
  });

  root.addEventListener('pointerup', (e) => {
    if (!pressing) return;
    pressing = false;
    const dx = e.clientX - startX;
    if (dragged && Math.abs(dx) > SWIPE_PX) step(dx < 0 ? 1 : -1);
    setTimeout(() => { dragged = false; }, 50); // let the following click see `dragged`
  });

  root.addEventListener('pointercancel', () => {
    pressing = false;
    dragged = false;
  });

  /* ---- trackpad horizontal swipe: one photo per gesture ---- */
  let wheelSum = 0;
  let wheelLockUntil = 0;

  root.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; // vertical scroll stays with the page
    e.preventDefault();
    const now = performance.now();
    if (now < wheelLockUntil) return;
    wheelSum += e.deltaX;
    if (Math.abs(wheelSum) > WHEEL_PX) {
      step(wheelSum > 0 ? 1 : -1);
      wheelSum = 0;
      wheelLockUntil = now + WHEEL_LOCK_MS;
    }
  }, { passive: false });

  /* ---- resize & visibility ---- */
  let resizeFrame = 0;
  window.addEventListener('resize', () => {
    cancelAnimationFrame(resizeFrame);
    resizeFrame = requestAnimationFrame(() => {
      setWindow();
      setTargets();
      snap();
    });
  });

  new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      visible = entry.isIntersecting;
      scheduleAutoplay();
    });
  }, { threshold: 0.3 }).observe(root);

  // first paint: place everything without animation
  setTargets();
  snap();
})();
