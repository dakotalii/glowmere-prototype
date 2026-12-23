/* "Pairs well with" on product pages: photos in which more than one Glowmere piece is really worn.
   Only pieces visible in the photo are listed beside it, in the colour that is worn.
   pieces: [product, colour, outline(s) in % of the photo]; light: white caption on a dark photo. */
window.GMLOOKS = (() => {
  const SOPHIE = 'sophies-world-brushed-cashmere-triangle-scarf', CLOUD = 'cloud-brushed-cashmere-beanie',
    LETTER = 'letter-fingerless-brushed-cashmere-gloves', PORTRAIT = 'portrait-classic-cashmere-off-shoulder-top',
    JUNE = 'june-womens-cashmere-thermal-leggings', STEP = 'step-classic-cashmere-ankle-socks',
    CELLO = 'cello-brushed-cashmere-triangle-wrap', CHIMNEY = 'chimney-classic-cashmere-neck-warmer',
    SCORE = 'score-ribbed-cashmere-leg-warmers', PLANE = 'paper-plane-brushed-cashmere-scarf',
    EDINBURGH = 'edinburgh-checked-brushed-cashmere-scarf', PINECONE = 'pinecone-cable-knit-cashmere-beanie', HEARTH = 'hearth-classic-cashmere-vest';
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
    fireside: { img: 'hero-man.jpg', ratio: '1017/1445', light: 1, alt: 'A man by a fireplace, with an olive triangle scarf over a navy sweater', pieces: [
      [SOPHIE, 'Olive', '40,31 47,28 51,28 54,31 53.5,43 50,36 49,32 45,37 41.5,42 40,37'] ] },
    rust: { img: 'live/gm-restore-cmb-sc-tri-4df6afbe70f897be5673.jpg', ratio: '3/4', light: 1, alt: 'A woman in a rust brushed cashmere triangle scarf', pieces: [
      [SOPHIE, 'Rust', '27,43 38,33 45,43 53,51 58,36 67,41 66,47 59,54 61,74 56,76 52,64 48,85 42,80 37,65 45,53 33,47'] ] },
    brown: { img: 'cloud-on.jpg', ratio: '4/5', light: 1, alt: 'A woman in a coffee brown brushed cashmere beanie and a brown coat', pieces: [
      [CLOUD, 'Coffee Brown', '25,10 35,4 55,2 68,8 73,20 72,28 60,25 45,25 30,29 25,25'] ] },
    vest: { img: 'hearth-on.jpg', ratio: '3/4', alt: 'A man in a mid grey cashmere vest', pieces: [
      [HEARTH, 'Mid Grey', '41,20 50,28 60,22 71,28 76,45 75,70 70,73 42,71 38,50 40,35'] ] },
  };

  /* Which look a product shows. Best is a photo that contains the product in the chosen colour; otherwise the
     photo in the same colour mood and the same cashmere series, so the two sit together. */
  const MOOD = { winterWhite: ['white', 'pastel', 'black', 'grey'], park: ['white', 'black', 'green'], base: ['black', 'brown', 'neutral'],
    wrap: ['brown', 'neutral', 'white'], sage: ['green', 'pastel', 'grey', 'black'], legs: ['white', 'brown', 'neutral'], kept: ['neutral', 'brown', 'black'],
    snow: ['red', 'neutral', 'white'], armchair: ['red', 'brown'], fireside: ['green', 'black', 'grey'], rust: ['red', 'white'], brown: ['brown', 'red'], vest: ['grey', 'black', 'white'] };
  const SERIES = { base: 'classic', sage: 'classic', legs: 'classic', vest: 'classic' };        // all others: brushed
  const mood = (c) => (/rust|wine|burgundy|holly/i.test(c) ? 'red' : /olive|green|sage|chartreuse/i.test(c) ? 'green'
    : /oat|sand/i.test(c) ? 'neutral' : /brown|camel|tobacco/i.test(c) ? 'brown' : /pearl|white|snow/i.test(c) ? 'white'
    : /black|midnight/i.test(c) ? 'black' : /blue|pink|blossom|lake|haze|lilac|purple|yellow|begonia/i.test(c) ? 'pastel' : 'grey');
  // the pieces to list: worn in the photo, not this product, and not a second scarf beside a scarf
  const rest = (look, p, P) => look.pieces.filter(([id]) => id !== p.id && P[id].z !== p.z);
  const score = (key, p, colour, P) => {
    const own = looks[key].pieces.find(([id]) => id === p.id), list = rest(looks[key], p, P);
    if (!list.length) return -99;
    const rank = MOOD[key].indexOf(mood(colour));
    return (own ? (own[1] === colour ? 9 : 2) : 0) + ([5, 3, 1.5, 1][rank] || 0) + ((SERIES[key] || 'brushed') === p.ser ? 2.5 : 0)
      + list.length * .5 - looks[key].pieces.filter(([id]) => id !== p.id && P[id].z === p.z).length * 2.5;
  };
  const pick = (p, colour, P) => Object.keys(looks).map((k) => [score(k, p, colour, P), k]).sort((a, b) => b[0] - a[0])[0][1];
  return { for: (p, colour, P) => looks[pick(p, colour, P)], pick, rest, all: looks };
})();
