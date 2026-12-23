/* "Pairs well with" on product pages. The picture always contains the product above it, in the chosen colour:
   a photo where it is worn with other pieces if there is one, otherwise a sheet laid out from the product photos.
   Only the other pieces in the picture are listed beside it.
   pieces: [product, colour, outline(s) in % of the photo]; light: white caption on a dark photo. */
window.GMLOOKS = (() => {
  const SOPHIE = 'sophies-world-brushed-cashmere-triangle-scarf', CLOUD = 'cloud-brushed-cashmere-beanie',
    LETTER = 'letter-fingerless-brushed-cashmere-gloves', PORTRAIT = 'portrait-classic-cashmere-off-shoulder-top',
    JUNE = 'june-womens-cashmere-thermal-leggings', STEP = 'step-classic-cashmere-ankle-socks',
    CELLO = 'cello-brushed-cashmere-triangle-wrap', CHIMNEY = 'chimney-classic-cashmere-neck-warmer',
    SCORE = 'score-ribbed-cashmere-leg-warmers', PLANE = 'paper-plane-brushed-cashmere-scarf',
    EDINBURGH = 'edinburgh-checked-brushed-cashmere-scarf', PINECONE = 'pinecone-cable-knit-cashmere-beanie';
  const looks = {
    winterWhite: { img: 'p/017.jpg', ratio: '1000/1333', light: 1, alt: 'A woman in a pearl brushed cashmere beanie and matching triangle scarf', pieces: [
      [CLOUD, 'Pearl', '23,9 32,5 50,4 64,9 70,18 71,26 60,21 45,20 35,26 27,31'],
      [SOPHIE, 'Pearl', '30,49 36,55 45,62 53,63 62,57 72,54 74,60 66,66 73,73 81,84 78,87 66,80 55,70 50,69 48,85 46,96 40,92 37,80 40,70 28,66 18,59'] ] },
    park: { img: 'live/gm-home-updated-women-park.jpg', ratio: '1122/1402', light: 1, alt: 'A woman in a park wearing a pearl triangle scarf and fingerless gloves', pieces: [
      [SOPHIE, 'Pearl', '44,34 55,32 63,35 61,40 54,47 45,49 40,46 37,39'],
      [LETTER, 'Pearl', '31,66 35,63 40,66 39,70 42,72 37,75 31,72 29,69', '45,69 53,67 55,70 53,75 47,75 43,72'] ] },
    base: { img: 'felt-classic-legs.jpg', ratio: '1350/1800', alt: 'Tan cashmere top, black cashmere leggings and brown cashmere ankle socks', pieces: [
      [PORTRAIT, 'Tobacco', '33,0 72,0 69,24 62,24 63,19 33,19 32,24 27,24'],
      [JUNE, 'Black', '33,19 62,19 60,28 65,31 62,45 63,64 60,80 51,79 50,77 44,77 40,55 33,33'],
      [STEP, 'Heather Camel', '44,78 59,81 59,89 45,95 34,93 34,89 43,85'] ] },
    wrap: { img: 'cello-on.jpg', ratio: '3/4', alt: 'A woman in a coffee brown cashmere wrap over a cream cashmere top', pieces: [
      [PORTRAIT, 'Sand', '38,32 47,33 57,33 65,31 65,36 53,50 38,35', '28,68 34,71 35,76 41,78 34,85 26,83', '71,69 77,67 78,83 71,82'],
      [CELLO, 'Coffee Brown', '30,33 38,31 40,39 53,50 65,37 66,30 73,34 80,51 83,62 67,75 60,81 49,91 48,76 34,72 22,65 27,48'] ] },
    sage: { img: 'chimney-on.jpg', ratio: '3/4', alt: 'A woman seated, wearing a sage cashmere neck warmer and brown cashmere socks', pieces: [
      [CHIMNEY, 'Sage', '35,21 39,28 47,30 54,27 53,33 47,38 39,35 34,28'],
      [STEP, 'Heather Camel', '42,65 47,67 47,79 42,83 39,80 40,70', '50,72 55,72 60,86 60,92 54,90 53,82'] ] },
    legs: { img: 'legs.jpg', ratio: '557/737', alt: 'Snow ribbed cashmere leg warmers over brown cashmere socks', pieces: [
      [SCORE, 'Snow', '36,41 54,40 52,58 49,74 36,74 36,58', '69,47 87,46 88,82 81,83 69,78 72,65'],
      [STEP, 'Heather Camel', '35,74 49,75 50,84 32,87 14,89 12,86 27,81', '68,79 87,83 86,86 72,90 57,91 53,87'] ] },
    kept: { img: 'kept.jpg', ratio: '733/1100', light: 1, alt: 'A woman in an oat striped cashmere scarf and pearl fingerless gloves', pieces: [
      [PLANE, 'Oat', '24,40 32,36 37,46 47,50 62,44 80,36 92,44 90,52 76,53 68,60 45,58 40,60 43,70 40,92 34,92 36,62 25,50'],
      [LETTER, 'Pearl', '8,48 22,49 30,53 33,62 29,70 20,75 10,63 6,56', '69,60 85,57 92,60 90,72 78,81 60,79 61,70'] ] },
    snow: { img: 'look-snow.jpg', ratio: '3/4', alt: 'A cream cable-knit beanie on a rust red checked scarf, on snow', pieces: [
      [EDINBURGH, 'Rust Red', '27.1,30.0 71.4,28.6 71.4,72.9 27.1,71.4'],
      [PINECONE, 'Natural Oat', '30.0,51.4 32.9,40.0 44.3,34.3 58.6,35.7 68.6,44.3 72.9,57.1 72.9,65.7 27.1,65.7 27.1,57.1'] ] },
    armchair: { img: 'live/gm-hero-woman-selected-20261026.jpg', ratio: '3/4', light: 1, alt: 'A woman in an armchair, in a deep brown cashmere wrap over a cream cashmere top', pieces: [
      [CELLO, 'Coffee Brown', '56,36 43,40 37,43 43,54 57,60 64,62 77,69 81,70 85,64 87,59 83,44 80,36 73,35 64,48'],
      [PORTRAIT, 'Oatmeal', '59,37 72,36 64,48 59,44', '38,44 40,48 34,50 28,49 31,45', '74,55 78,57 63,66 57,64 63,59'] ] },
  };

  const mood = (c) => (/rust|wine|burgundy|holly/i.test(c) ? 'red' : /olive|green|sage|chartreuse/i.test(c) ? 'green'
    : /oat|sand/i.test(c) ? 'neutral' : /brown|camel|tobacco/i.test(c) ? 'brown' : /pearl|white|snow/i.test(c) ? 'white'
    : /black|midnight/i.test(c) ? 'black' : /blue|pink|blossom|lake|haze|lilac|purple|yellow|begonia/i.test(c) ? 'pastel' : 'grey');

  /* ---- composed looks: this product in the chosen colour, laid out with two pieces of the same series ---- */
  const WITH = { 'Upper Body': ['Neck', 'Head'], Neck: ['Upper Body', 'Head'], Head: ['Neck', 'Upper Body'], Hands: ['Neck', 'Head'],
    'Lower Body': ['Upper Body', 'Feet'], Legs: ['Upper Body', 'Feet'], Feet: ['Upper Body', 'Lower Body'] };
  // which moods sit well beside a mood, best first
  const TONES = { red: { neutral: 3, brown: 1.5, red: 1 }, green: { neutral: 2.5, white: 2.5, green: 1.5 }, pastel: { white: 3, grey: 2, neutral: 1.5 },
    white: { neutral: 2.5, white: 2, grey: 2 }, neutral: { brown: 2.5, neutral: 2.5, white: 2.5 }, brown: { neutral: 3, brown: 2, white: 1.5 },
    grey: { white: 2.5, grey: 2.5, black: 2 }, black: { grey: 2.5, white: 2, black: 1.5 } };
  // where each area lies on the 3:4 sheet: centre x, centre y, largest width, largest height (%)
  const PLACE = { top: { 'Upper Body': [47, 67, 72, 54], Head: [27, 21, 32, 25], Neck: [70, 23, 38, 31] },
    hands: { Neck: [46, 66, 60, 50], Head: [27, 22, 34, 28], Hands: [73, 24, 34, 32] },
    legs: { 'Upper Body': [36, 34, 60, 50], 'Lower Body': [73, 60, 36, 66], Legs: [74, 62, 32, 58], Feet: [32, 79, 34, 28] } };
  const NOT_PARTNERS = [PORTRAIT, SCORE, 'handshake-kids-brushed-cashmere-scarf', 'stirrup-merino-wool-crew-socks', 'veil-knitted-cashmere-shawl', 'june-mens-cashmere-thermal-pants'];
  const file = (p, c) => p.im[p.ci[c]];
  // photographed on a person or on cloth: shown as a photo, not as a cut-out
  const framed = (p, c) => p.id === PORTRAIT || p.id === SCORE || (p.id === CELLO && c === 'White') || (/^opera/.test(p.id) && c === 'White');
  const far = (a, b) => { const v = (h) => [1, 3, 5].map((k) => parseInt(h.slice(k, k + 2), 16)); const x = v(a), y = v(b); return Math.hypot(x[0] - y[0], x[1] - y[1], x[2] - y[2]); };

  function compose(p, colour, P, HEX) {
    const m = mood(colour), series = p.ser === 'merino' ? 'classic' : p.ser, all = Object.values(P), at = all.findIndex((q) => q.id === p.id);
    const chosen = [];
    for (const area of WITH[p.z]) {
      let best = null;
      all.forEach((q, n) => {
        if (q.z !== area || q.ser !== series || q.id === p.id || NOT_PARTNERS.includes(q.id)) return;
        q.c.forEach((c) => {
          if (framed(q, c) || (/^dawn/.test(q.id) && c === 'Pearl White')) return;      // that photo has a green cast
          let v = TONES[m][mood(c)] || 0;
          const d = HEX[colour] && HEX[c] ? far(HEX[colour], HEX[c]) : 200;
          if (c === colour) v += 1.2;
          else if ((m === 'green' || m === 'pastel') && mood(c) === m) v += d < 45 ? 1.5 : -2;      // two different brights never meet
          if (chosen.length && mood(chosen[0][1]) === mood(c) && mood(c) === m) v -= .8;            // not three of one tone
          v += ((n * 7 + at * 3) % 11) / 20;                                                       // let the partners vary between products
          if (!best || v > best[0]) best = [v, q.id, c];
        });
      });
      if (best) chosen.push([best[1], best[2]]);
    }
    const plan = PLACE[p.z === 'Hands' ? 'hands' : ['Lower Body', 'Legs', 'Feet'].includes(p.z) ? 'legs' : 'top'];
    const lay = ([id, c]) => {
      const q = P[id], f = file(q, c), photo = framed(q, c), [x, y, w0, h0] = plan[q.z];
      const big = id === p.id && q.z !== 'Upper Body' && q.z !== 'Lower Body' ? 1.2 : 1, w = w0 * big, h = h0 * big;      // the product above leads
      const ratio = photo ? .75 : GMPIECES[f.slice(2, 5)], W = Math.min(w, h * ratio * 4 / 3), H = W / ratio * .75;
      return [id, c, { src: photo ? f : `c/${f.slice(2, 5)}.webp`, photo, box: [x - W / 2, y - H / 2, W, H] }];
    };
    return { key: p.id + colour, sheet: 1, ratio: '3/4', pieces: [[p.id, colour], ...chosen].map(lay) };
  }

  /* A real photo is used only when this product is worn in it in this very colour, together with other pieces. */
  function pick(p, colour, P, HEX) {
    let best = null;
    for (const key in looks) {
      const L = looks[key];
      if (L.pieces.some(([id, c]) => id === p.id && c === colour) && L.pieces.length > 1 && (!best || L.pieces.length > best.pieces.length)) best = L;
    }
    return best || compose(p, colour, P, HEX);
  }
  return { for: pick, rest: (L, p) => L.pieces.filter(([id]) => id !== p.id), all: looks };
})();

/* Product pages open on a photo of the piece being worn, or a styled photo, and then show the product photos.
   colour -> photo in assets/img. A colour that is not listed has no such photo yet and opens on its product photo. */
window.GMLEAD = {
  'cloud-brushed-cashmere-beanie': { Pearl: 'p/017.jpg', 'Coffee Brown': 'cloud-on.jpg' },
  'sophies-world-brushed-cashmere-triangle-scarf': { Olive: 'sophie-on.jpg', Rust: 'live/gm-restore-cmb-sc-tri-4df6afbe70f897be5673.jpg', Pearl: 'live/gm-home-updated-women-park.jpg' },
  'hug-brushed-cashmere-neck-warmer': { Haze: 'p/043.jpg' },
  'cocoon-brushed-cashmere-balaclava': { Oat: 'on-cocoon-oat.jpg' },
  'cello-brushed-cashmere-triangle-wrap': { 'Coffee Brown': 'cello-on.jpg', White: 'p/004.jpg' },
  'letter-fingerless-brushed-cashmere-gloves': { Pearl: 'on-letter-pearl.jpg' },
  'paper-plane-brushed-cashmere-scarf': { Oat: 'on-paper-plane-oat.jpg' },
  'hearth-classic-cashmere-vest': { 'Mid Grey': 'hearth-on.jpg' },
  'chimney-classic-cashmere-neck-warmer': { Sage: 'chimney-on.jpg', 'Natural Oat': 'p/005.jpg' },
  'pinecone-cable-knit-cashmere-beanie': { 'Natural Oat': 'look-snow.jpg', Black: 'p/087.jpg' },
  'edinburgh-checked-brushed-cashmere-scarf': { 'Rust Red': 'look-gift.jpg' },
  'dawn-brushed-cashmere-sweater': { 'Pearl White': 'look-ivory.jpg' },
  'harbor-brushed-cashmere-mock-neck-sweater': { 'Elephant Grey': 'look-grey.jpg' },
  'june-womens-cashmere-thermal-leggings': { Black: 'felt-classic-legs.jpg' },
  'step-classic-cashmere-ankle-socks': { 'Heather Camel': 'felt-classic-legs.jpg' },
  'score-ribbed-cashmere-leg-warmers': { Snow: 'legs.jpg' },
  'opera-long-classic-cashmere-gloves': { White: 'p/106.jpg' },
};
