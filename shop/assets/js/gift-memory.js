/**
 * Gift section — "falling into a memory" (homepage, #gifts).
 *
 * A sticky stage plays a short film driven entirely by scroll: the framed
 * photo falls open to full screen, three memories fade through, then the
 * frame rises back and the gift links appear. Scrolling slowly watches it,
 * a quick flick skips it, scrolling back replays it — the visitor is always
 * in control, so there is no autoplay, skip or replay button.
 *
 * Progress `p` runs 0 → 1 across the section's scroll length (its height in
 * CSS, .gift { height }); draw(p) is a pure function of it.
 */
(() => {
  'use strict';

  const section = document.getElementById('gifts');
  if (!section) return;

  const header = document.getElementById('hd');   // fixed site header, overlaps the stage
  const stage = document.getElementById('gstage');
  const frame = document.getElementById('gwin');
  const scrim = document.getElementById('gscr');
  const caption = document.getElementById('gcap');
  const ending = document.getElementById('gend');
  const shots = Array.from(section.querySelectorAll('.shot'));
  const words = Array.from(section.querySelectorAll('.w'));
  const subs = Array.from(section.querySelectorAll('.sub'));
  const count = shots.length;

  /* ---- timeline (fractions of the whole film) ---- */
  const FALL_END = 0.16;           // frame has fallen open to full screen
  const SHOTS_START = 0.30;        // first memory starts
  const RISE_START = 0.86;         // frame starts rising back
  const SHOT_SPAN = (RISE_START - SHOTS_START) / count;
  const FADE = 0.07;               // cross-fade length between memories
  const EASE = 0.12;               // scroll smoothing per frame
  const GAP_BELOW_FRAME = 24;      // px between the framed photo and the caption / gift links
  const MIN_PAD = 32;              // px of space kept above and below the framed block

  const DIM = 0.84;                // the house stays faintly visible behind the memories, never plain black

  const PAPER = [246, 243, 238];
  const INK = [14, 10, 8];

  /* ---- helpers ---- */
  const clamp = (v, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
  const smooth = (t) => t * t * (3 - 2 * t);
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  const mix = (a, b, t) => a + (b - a) * t;

  /* ---- renderer ---- */
  function draw(p) {
    const vh = window.innerHeight;
    const vw = window.innerWidth;

    const fall = easeOut(clamp(p / FALL_END));
    const rise = smooth(clamp((p - RISE_START) / (1 - RISE_START - 0.03)));
    const open = fall * (1 - rise);

    // While framed, the photo plus the text under it (caption at the start,
    // gift links at the end) is centred in the visible area below the fixed
    // header, so the space above and below the block is equal.
    const headerH = header ? header.offsetHeight : 0;

    // framed photo: small → full screen → small again; on short or narrow
    // screens the frame shrinks further so the block keeps MIN_PAD above and below
    const preferred = vw <= 600 ? 0.78 : vw <= 900 ? 0.7 : 0.62;
    const tallestText = Math.max(caption.offsetHeight, ending.offsetHeight);
    const fits = (vh - headerH - GAP_BELOW_FRAME - tallestText - 2 * MIN_PAD) / vh;
    const startScale = Math.max(0.4, Math.min(preferred, fits));
    const scale = mix(startScale, 1, open);

    const centredShift = (textH) => {
      const blockH = vh * startScale + GAP_BELOW_FRAME + textH;
      const wantTop = (headerH + vh) / 2 - blockH / 2;
      return wantTop - vh * (1 - startScale) / 2;
    };
    const startShift = centredShift(caption.offsetHeight);
    const endShift = centredShift(ending.offsetHeight);
    const shiftY = rise > 0 ? endShift * rise * (1 - open) : startShift * (1 - fall);
    frame.style.transform = `translateY(${shiftY}px) scale(${scale})`;
    frame.style.borderRadius = `${2 / scale}px`;

    // caption and ending sit just below the framed photo
    const below = vh * 0.5 + vh * 0.5 * startScale + shiftY + GAP_BELOW_FRAME;
    caption.style.opacity = 1 - smooth(clamp(p / (FALL_END * 0.45)));
    caption.style.top = `${below}px`;

    // stage background darkens while the frame is open
    const dark = smooth(clamp(p / (FALL_END * 0.8))) * (1 - smooth(clamp((p - RISE_START) / (1 - RISE_START - 0.06))));
    stage.style.background = `rgb(${PAPER.map((c, i) => Math.round(mix(c, INK[i], dark))).join(',')})`;
    scrim.style.opacity = DIM * smooth(clamp((p - (SHOTS_START - 0.09)) / 0.08)) * (1 - smooth(clamp((p - RISE_START) / 0.05)));

    // memories: each photo cross-fades with the next and settles from 1.06 to 1.
    // Text never cross-fades: across each change the outgoing word and product
    // line fade out in the first half of the fade, the incoming ones fade in
    // during the second half, so two lines of text are never on screen at once.
    const half = FADE / 2;
    shots.forEach((shot, i) => {
      const start = SHOTS_START + i * SHOT_SPAN;
      const end = start + SHOT_SPAN;
      const o = smooth(clamp((p - start) / FADE)) * (1 - smooth(clamp((p - end) / FADE)));
      const textIn = i === 0 ? smooth(clamp((p - start) / FADE)) : smooth(clamp((p - start - half) / half));
      const textOut = i === count - 1 ? 1 - smooth(clamp((p - end) / FADE)) : 1 - smooth(clamp((p - end) / half));
      const t = textIn * textOut;
      const on = t > 0.6;
      shot.style.opacity = o;
      words[i].style.opacity = t;
      words[i].classList.toggle('on', on);
      subs[i].style.opacity = t;
      subs[i].classList.toggle('on', on);
      shot.querySelector('img').style.transform = `scale(${1.06 - 0.06 * clamp((p - start) / SHOT_SPAN)})`;
    });

    const endOpacity = smooth(clamp((p - RISE_START - 0.02) / 0.08));
    ending.style.opacity = endOpacity;
    ending.classList.toggle('on', endOpacity > 0.6);
    ending.style.top = `${below}px`;
  }

  /* ---- scroll → progress, smoothed ---- */
  let current = 0;
  let target = 0;
  let raf = 0;

  function scrollProgress() {
    const r = section.getBoundingClientRect();
    return clamp(-r.top / (section.offsetHeight - window.innerHeight));
  }

  function tick() {
    current += (target - current) * EASE;
    draw(current);
    raf = Math.abs(target - current) > 0.0005 ? requestAnimationFrame(tick) : 0;
  }

  function onScroll() {
    target = scrollProgress();
    if (!raf) raf = requestAnimationFrame(tick);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);

  // Safari can throttle scroll events during momentum scrolling: while the
  // section is on screen, read its position every frame so it plays the same
  // way in both directions, every pass.
  let onScreen = false;
  const poll = () => {
    if (!onScreen) return;
    onScroll();
    requestAnimationFrame(poll);
  };
  new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const was = onScreen;
      onScreen = entry.isIntersecting;
      if (onScreen && !was) requestAnimationFrame(poll);
    });
  }).observe(section);

  // first paint
  current = target = scrollProgress();
  draw(current);
})();
