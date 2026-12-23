/**
 * Season carousel — homepage section 2 ("The Christmas world of Glowmere").
 *
 * Five photos are on screen at once (three on phones): one wide, bright "open"
 * photo that is always in the centre, and narrow, darker ones beside it. The
 * photos form a ring, so any of them, first and last included, can be centred.
 *
 * Interaction:
 *   - mouse: hovering a side photo moves it to the centre and opens it. Only a
 *     cursor that moves counts, so photos sliding under a still cursor never
 *     set off a chain. Staying on the same side, a small move of the mouse
 *     brings in the next photo. On the way back to the centre the cursor may
 *     cross a side photo without opening it.
 *   - touch or keyboard: a side photo moves to the centre first.
 *   - on the centre photo, hovering a piece names it at the foot of the photo;
 *     clicking the piece or its name opens that product. The rest of the photo opens its main piece.
 *   - swipe or two-finger horizontal scroll: one photo at a time.
 *   - autoplay: one photo every AUTOPLAY_MS while on screen, paused under the
 *     mouse.
 *
 * Motion: each tile's left edge, visible width and image scale follow their
 * targets with a critically damped spring. The spring itself chases a softened
 * goal, so a move eases in as gently as it eases out, and re-targeting mid-move
 * keeps the current velocity. A photo that leaves on
 * one side comes back on the other only while it has no visible width.
 */
(() => {
  'use strict';

  const root = document.getElementById('xs');
  if (!root) return;

  const tiles = Array.from(root.children);
  const imgs = tiles.map((t) => t.querySelector('img'));
  const maps = tiles.map((t) => t.querySelector('.xm'));   // hover areas, in % of the photo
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
  const HOVER_FAST = 1.3;            // px per ms: a cursor slower than this opens a photo on contact
  const HOVER_MS = 60;               // …a faster one is only passing by, unless it stops for this long
  const HOVER_INWARD_MS = 170;       // on the way to the centre photo a side photo waits a little
  const HOVER_AGAIN_MS = 70;         // staying on the same side: a small move brings in the next one
  const HOVER_LOCK_MS = 420;         // …once the last one has arrived
  const HOVER_AGAIN_PX = 8;
  const MOVE_MS = 700;               // a click this soon after a hover means the photo just opened
  const SWIPE_PX = 40;
  const WHEEL_PX = 60;
  const WHEEL_LOCK_MS = 900;
  const OMEGA = 8.8;                 // spring stiffness: half way in about a quarter of a second
  const SOFTEN = 26;                 // takes the jerk out of the first frame without delaying it
  const STEP = 1 / 240;              // fixed time step, so the motion is identical on every screen

  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');

  let active = Math.min(2, count - 1); // index of the open photo
  let hovering = false;
  let visible = false;
  let autoplayTimer = 0;

  // per-tile spring state: x = left edge, w = visible width, s = image scale
  const state = tiles.map(() => ({
    x: 0, w: 0, s: REST_SCALE,
    vx: 0, vw: 0, vs: 0,
    gx: 0, gw: 0, gs: REST_SCALE,    // softened goals
    tx: 0, tw: 0, ts: REST_SCALE,
    openW: 0,
  }));

  /* ---- geometry ---- */

  /** Signed distance of tile i from the open photo, the short way round the ring. */
  function offset(i) {
    const d = (((i - active) % count) + count) % count;
    return d > count / 2 ? d - count : d;
  }

  /** Slot geometry (px): left edge and width of each slot; the open one is always in the middle. */
  let geo = null;                    // measured once per size, never while photos move
  function geometry() {
    if (geo) return geo;
    const H = root.clientHeight;
    const W = root.clientWidth;
    const openW = Math.floor(phone.matches ? W * PHONE_SHARE : Math.min(H * OPEN_RATIO, W * OPEN_SHARE));
    const narrowW = WINDOW > 1 ? (W - openW) / (WINDOW - 1) : 0;
    const openSlot = HALF;
    const slots = [];
    for (let p = 0; p < WINDOW; p++) {
      slots.push({
        x: p * narrowW + (p > openSlot ? openW - narrowW : 0),
        w: p === openSlot ? openW : narrowW,
      });
    }
    return (geo = { W, openW, slots });
  }

  /** Lay each tile's hover areas exactly over its photo (object-fit: cover crops it). */
  function placeMaps(openW) {
    const w = Math.ceil(openW) + SEAM_OVERLAP;
    const h = root.clientHeight;
    imgs.forEach((img, i) => {
      if (!maps[i] || !img.naturalWidth) return;
      const k = Math.max(w / img.naturalWidth, h / img.naturalHeight);
      const [px, py] = (img.style.objectPosition || '50% 50%').split(' ').map((v) => parseFloat(v) / 100);
      const pw = img.naturalWidth * k;
      const ph = img.naturalHeight * k;
      maps[i].style.cssText = `left:${(w - pw) * px}px;top:${(h - ph) * py}px;width:${pw}px;height:${ph}px`;
    });
  }

  let edge = null;
  const left0 = () => (edge === null ? (edge = root.getBoundingClientRect().left) : edge);

  /** Slot index under a viewport x-coordinate, or null if outside. */
  function slotAt(clientX) {
    const x = clientX - left0();
    const p = geometry().slots.findIndex((s) => x >= s.x && x < s.x + s.w);
    return p < 0 ? null : p;
  }

  let sized = 0;

  /** Recompute every tile's target from `active`. */
  function setTargets() {
    const { W, openW, slots } = geometry();
    if (sized !== openW) {
      sized = openW;
      placeMaps(openW);
      tiles.forEach((tile) => { tile.style.width = `${Math.ceil(openW) + SEAM_OVERLAP}px`; });
    }

    tiles.forEach((tile, i) => {
      const st = state[i];
      const p = offset(i) + HALF;
      const onScreen = p >= 0 && p < WINDOW;

      st.openW = openW;

      // -1 left of the centre, 1 right of it
      const side = Math.sign(p - HALF);
      if (onScreen) {
        // coming back in from the other end: start from that edge, with no width
        if (st.w < 0.5 || (side && st.side && side !== st.side && !st.shown)) {
          st.x = side < 0 ? 0 : W;
          st.gx = st.x;
          st.w = st.gw = st.vx = st.vw = 0;
        }
        st.tx = slots[p].x;
        st.tw = slots[p].w;
      } else {
        // leaving: close against the edge the photo is already nearest to
        st.tx = st.x + st.w / 2 < W / 2 ? 0 : W;
        st.tw = 0;
      }
      st.shown = onScreen;
      st.side = onScreen ? side : (st.tx === 0 ? -1 : 1);
      st.ts = i === active ? 1 : REST_SCALE;

      tile.classList.toggle('on', i === active);
      if (i !== active) tile.classList.remove('live');
      tile.setAttribute('aria-hidden', String(!onScreen));
      tile.tabIndex = onScreen ? 0 : -1;
    });

    kick();
    scheduleAutoplay();
  }

  /* ---- rendering ---- */

  const dpr = () => window.devicePixelRatio || 1;
  const toDevicePx = (v) => Math.round(v * dpr()) / dpr();

  /** Write a tile's spring state to the DOM: sub-pixel while moving, on whole device pixels at rest. */
  function paint(i, moving) {
    const px = moving ? (v) => v : toDevicePx;
    const st = state[i];
    const left = px(st.x);
    const width = Math.max(0, px(st.x + st.w) - left);
    const box = st.openW + SEAM_OVERLAP;                 // element width
    const insetL = Math.max(0, (st.openW - width) / 2);  // keep each photo centred in its window
    // extend the window SEAM_OVERLAP px to the right (under the next tile)
    const insetR = width > 0 ? Math.max(0, box - insetL - width - SEAM_OVERLAP) : box - insetL;
    const clip = `inset(0 ${insetR.toFixed(2)}px 0 ${insetL.toFixed(2)}px)`;

    const move = `translate3d(${(left - insetL).toFixed(2)}px, 0, 0)`;
    const zoom = `scale(${st.s.toFixed(4)})`;
    if (move !== st.move) tiles[i].style.transform = st.move = move;
    if (clip !== st.clip) tiles[i].style.clipPath = st.clip = clip;
    if (zoom !== st.zoom) imgs[i].style.transform = st.zoom = zoom;
  }

  let raf = 0;
  let last = 0;
  let lag = 0;

  function frame(now) {
    lag = Math.min(0.05, lag + (now - last) / 1000 || 0.016);   // clamp after tab switches
    last = now;
    const steps = Math.floor(lag / STEP);
    lag -= steps * STEP;
    const glide = 1 - Math.exp(-SOFTEN * STEP);
    let moving = false;

    state.forEach((st) => {
      for (const [k, eps] of [['x', 0.04], ['w', 0.04], ['s', 1e-4]]) {
        const target = st['t' + k];
        for (let n = 0; n < steps; n++) {
          st['g' + k] += (target - st['g' + k]) * glide;
          st['v' + k] += (OMEGA * OMEGA * (st['g' + k] - st[k]) - 2 * OMEGA * st['v' + k]) * STEP;
          st[k] += st['v' + k] * STEP;
        }
        if (Math.abs(target - st[k]) > eps || Math.abs(st['v' + k]) > eps * 4) {
          moving = true;
        } else {
          st[k] = st['g' + k] = target;
          st['v' + k] = 0;
        }
      }
    });
    state.forEach((_, i) => paint(i, moving));

    raf = moving ? requestAnimationFrame(frame) : 0;
  }

  function kick() {
    if (reduceMotion.matches) {
      snap();
      return;
    }
    if (!raf) {
      last = performance.now();
      lag = 0;
      raf = requestAnimationFrame(frame);
    }
  }

  /** Jump straight to the targets (first paint, resize, reduced motion). */
  function snap() {
    cancelAnimationFrame(raf);
    raf = 0;
    state.forEach((st, i) => {
      st.x = st.gx = st.tx;
      st.w = st.gw = st.tw;
      st.s = st.gs = st.ts;
      st.vx = st.vw = st.vs = 0;
      paint(i);
    });
  }

  /* ---- navigation ---- */

  function open(i) {
    const next = ((i % count) + count) % count;
    if (next === active) return;
    active = next;
    setTargets();
  }

  const step = (n) => open(active + n);

  function scheduleAutoplay() {
    clearTimeout(autoplayTimer);
    if (!visible || hovering || count < 2) return;
    autoplayTimer = setTimeout(() => {
      if (root.querySelector('.xi.on.live')) scheduleAutoplay();   // a caption is being read
      else step(1);
    }, AUTOPLAY_MS);
  }

  /* ---- mouse: hover brings the photo under the cursor to the centre ---- */
  let lastX = 0;
  let lastT = 0;
  let stamp = -1;
  let waiting = false;               // passing over a slot fast: opens as soon as the cursor slows down
  let slot = null;       // slot the cursor is in
  let hoverTimer = 0;
  let hoverOpenedAt = -Infinity;
  let restX = 0;         // where the cursor was when its slot last opened a photo

  function hoverOpen(p) {
    waiting = false;
    hoverOpenedAt = performance.now();
    restX = lastX;
    open(active + p - HALF);
  }

  function onMouse(e) {
    if (e.pointerType !== 'mouse') return;
    if (e.timeStamp === stamp && slot !== null) return;      // enter and move arrive together
    stamp = e.timeStamp;
    const now = performance.now();
    const speed = Math.abs(e.clientX - lastX) / Math.max(1, now - lastT);
    const entering = slot === null && now - lastT > 120 && e.clientX > 40 && e.clientX < window.innerWidth - 40;    // no speed known yet
    lastX = e.clientX;
    lastT = now;
    const p = slotAt(e.clientX);
    if (p === slot) {
      if (waiting) {
        clearTimeout(hoverTimer);
        if (speed < HOVER_FAST) hoverOpen(p);
        else hoverTimer = setTimeout(() => hoverOpen(p), HOVER_MS);
        return;
      }
      // same side photo again: a move, then a short pause, brings in the next one
      if (p === null || p === HALF || Math.abs(lastX - restX) < HOVER_AGAIN_PX) return;
      if (now - hoverOpenedAt < HOVER_LOCK_MS) return;
      clearTimeout(hoverTimer);
      hoverTimer = setTimeout(() => hoverOpen(p), HOVER_AGAIN_MS);
      return;
    }
    const inward = slot !== null && p !== null && Math.abs(p - HALF) < Math.abs(slot - HALF);
    slot = p;
    waiting = false;
    clearTimeout(hoverTimer);
    if (p === null || p === HALF) return;
    hoverOpenedAt = -Infinity;
    restX = lastX;
    if (inward) {
      hoverTimer = setTimeout(() => hoverOpen(p), HOVER_INWARD_MS);
    } else if (entering || speed < HOVER_FAST) {
      hoverOpen(p);
    } else {
      waiting = true;
      hoverTimer = setTimeout(() => hoverOpen(p), HOVER_MS);
    }
  }

  root.addEventListener('pointerenter', (e) => {
    if (e.pointerType !== 'mouse') return;
    hovering = true;
    slot = null;
    edge = null;
    clearTimeout(autoplayTimer);
    onMouse(e);
  });

  root.addEventListener('pointermove', onMouse);

  // know how fast the cursor is before it arrives
  window.addEventListener('pointermove', (e) => {
    if (hovering) return;
    lastX = e.clientX;
    lastT = performance.now();
  }, { passive: true });

  root.addEventListener('pointerleave', (e) => {
    if (e.pointerType !== 'mouse') return;
    clearTimeout(hoverTimer);
    hovering = false;
    waiting = false;
    slot = null;
    scheduleAutoplay();
  });

  /* ---- click: a side photo moves to the centre; the centre photo goes to its product ---- */
  let dragged = false;
  tiles.forEach((tile, i) => {
    tile.addEventListener('click', (e) => {
      if (dragged) {
        e.preventDefault();
      } else if (i !== active) {
        e.preventDefault();
        clearTimeout(hoverTimer);
        if (performance.now() - hoverOpenedAt < MOVE_MS) location.href = tiles[active].href;
        else open(i);
      } else {
        const piece = e.target.closest('.xh, .xt');
        if (!piece) {
          // the snow is not a link, except for a click aimed at a side photo that has just slid in; the keyboard opens the main piece
          if (e.detail && performance.now() - hoverOpenedAt > MOVE_MS) e.preventDefault();
          return;
        }
        e.preventDefault();
        location.href = piece.dataset.href;
      }
    });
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
      geo = edge = null;
      sized = 0;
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

  imgs.forEach((img) => img.addEventListener('load', () => placeMaps(geometry().openW)));

  // first paint: place everything without animation
  setTargets();
  snap();
})();
