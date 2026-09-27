/*!
 * "slime" — seed-composed 2D avatar style. Cute gelatinous RPG slime blobs.
 * The head is restyled into a gooey BLOB silhouette (wider base, drippy top)
 * but the eye/mouth anchors are preserved (eyes cy≈126 at cx≈98/142, mouth
 * ~y165) so the avataaars-grade expressions line up on every blob shape.
 * viewBox 0 0 240 240, centered at cx=120. Add entries to any array for variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('slime');
const S = '#20343a';
const W = 4;

// 12 translucent-looking jelly colors: lime, teal, blue, pink, purple, orange,
// mint, aqua, grape, coral, lemon, green. Each gets a lighter inner-glow ellipse.
const SKIN = ['#7ed957', '#37c6a4', '#4aa3f0', '#ff86c8', '#a56be0', '#ff9d4d', '#7fe0c0', '#5ad2f0', '#c77dff', '#ff7a7a', '#f4cf4d', '#6be08a'];
// 13 themed grounds: dungeon stone, meadow, cave blue, sunset, lab teal…
const BG = ['#c9c6bd', '#cdeeb0', '#a9c7e8', '#ffd6a5', '#cdeff0', '#e7e2d6', '#bfe3c6', '#b7d0ef', '#ffcdb2', '#d9edf5', '#e6d9f2', '#f3d9e6', '#d7d2c8'];

const PINK = '#ff5d8f';
const MOUTHD = '#5b2740';
const TONGUE = '#ff8fa3';
const VOM = '#b6f06e';
const VOMD = '#8fd24e';
const GOLD = '#f4c542';

// Tonal helper — inner glow / bubbles stay in-family with the jelly color.
const clamp = (x) => Math.max(0, Math.min(255, Math.round(x)));
const shade = (hex, f) => {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  if (f <= 1) { r *= f; g *= f; b *= f; }
  else { const t = f - 1; r += (255 - r) * t; g += (255 - g) * t; b += (255 - b) * t; }
  return `#${((1 << 24) | (clamp(r) << 16) | (clamp(g) << 8) | clamp(b)).toString(16).slice(1)}`;
};

// SIGNATURE — gooey BLOB silhouettes. All keep the face zone (y110..175) roomy
// and share the eye/mouth anchors. Takes the jelly color (c).
const blobP = (d, c) => `<path d="${d}" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const BLOB = [
  // classic dome-drop (egg)
  (c) => blobP('M120 54 C158 54 186 90 186 138 C186 186 156 210 120 210 C84 210 54 186 54 138 C54 90 82 54 120 54 Z', c),
  // wobbly, bumpy sides
  (c) => blobP('M120 54 C156 54 182 88 180 122 C179 140 190 148 188 166 C185 192 156 210 120 210 C84 210 55 192 52 166 C50 148 61 140 60 122 C58 88 84 54 120 54 Z', c),
  // tall drip peak on top
  (c) => blobP('M120 32 C124 50 130 60 144 70 C170 88 186 110 186 142 C186 187 156 210 120 210 C84 210 54 187 54 142 C54 110 70 88 96 70 C110 60 116 50 120 32 Z', c),
  // wide short puddle
  (c) => blobP('M120 74 C170 74 206 106 206 146 C206 186 168 210 120 210 C72 210 34 186 34 146 C34 106 70 74 120 74 Z', c),
  // drippy crown top (melting rim bumps)
  (c) => blobP('M120 58 C138 58 140 44 156 44 C172 44 172 66 182 86 C194 108 190 128 190 150 C190 188 158 210 120 210 C82 210 50 188 50 150 C50 128 46 108 58 86 C68 66 68 44 84 44 C100 44 102 58 120 58 Z', c),
  // teardrop — narrow top, wide bottom
  (c) => blobP('M120 50 C136 50 148 66 154 88 C162 116 188 130 188 160 C188 190 156 210 120 210 C84 210 52 190 52 160 C52 130 78 116 86 88 C92 66 104 50 120 50 Z', c),
  // asymmetric wobble
  (c) => blobP('M116 56 C152 52 186 88 182 130 C180 152 192 156 188 172 C182 194 152 210 116 210 C84 210 54 192 52 168 C50 150 56 150 56 128 C56 90 82 60 116 56 Z', c),
];

// Surface BUBBLES inside the body (kept below the face). Mostly none.
const bub = (x, y, r) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${S}" stroke-width="2.5" opacity="0.55"/>` +
  `<circle cx="${x - r * 0.32}" cy="${y - r * 0.32}" r="${Math.max(1, r * 0.28)}" fill="#fff" opacity="0.7"/>`;
const BUBBLES = [
  () => '',
  () => '',
  () => bub(96, 190, 7) + bub(140, 196, 5) + bub(120, 200, 4),
  () => bub(80, 180, 6) + bub(92, 196, 4) + bub(150, 184, 7) + bub(162, 196, 4),
  () => bub(120, 192, 10) + bub(100, 202, 4) + bub(140, 200, 5),
  () => bub(70, 168, 5) + bub(64, 150, 4) + bub(172, 168, 5) + bub(176, 150, 4) + bub(120, 204, 5),
];

// A DRIP falling from the bottom (drawn BEHIND the body so it merges cleanly).
// Takes the jelly color (c). Mostly none.
const dripP = (d, c) => `<path d="${d}" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const DRIP = [
  () => '',
  () => '',
  // single center drip
  (c) => dripP('M112 202 C110 218 110 230 120 233 C130 230 130 218 128 202 Z', c),
  // two side drips
  (c) => dripP('M74 198 C72 214 72 224 80 227 C88 224 88 214 86 198 Z', c) + dripP('M154 200 C152 214 152 224 160 227 C168 224 168 214 166 200 Z', c),
  // long stretchy drip
  (c) => dripP('M114 200 C112 220 110 236 120 238 C130 236 128 220 126 200 Z', c),
  // pinched drop breaking away
  (c) => dripP('M114 202 C112 212 112 220 120 222 C128 220 128 212 126 202 Z', c) + `<circle cx="120" cy="232" r="6" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

// A swallowed ITEM visible inside the translucent body (lower belly, ~y188).
const SWALLOWED = [
  () => '',
  () => '',
  // gold coin
  () => `<g opacity="0.92"><circle cx="120" cy="189" r="12" fill="${GOLD}" stroke="${S}" stroke-width="3"/><circle cx="120" cy="189" r="6.5" fill="none" stroke="#c9992e" stroke-width="2"/><path d="M120 184 v10" stroke="#c9992e" stroke-width="1.6"/></g>`,
  // old key
  () => `<g opacity="0.92" transform="rotate(22 120 189)" stroke="${S}" stroke-width="3" stroke-linejoin="round" fill="none"><circle cx="106" cy="188" r="7"/><path d="M113 188 h24"/><path d="M131 188 v7 M137 188 v7"/></g>`,
  // fish bone
  () => `<g opacity="0.92" stroke="#e9e4d8" stroke-width="3" stroke-linecap="round" fill="none"><path d="M100 190 h32"/><path d="M104 184 l6 6 -6 6 M114 184 l6 6 -6 6 M124 184 l6 6 -6 6"/></g><circle cx="98" cy="190" r="3" fill="#e9e4d8"/><path d="M132 190 l9 -6 v12 Z" fill="#e9e4d8"/>`,
  // sword hilt (blade sunk into the goo)
  () => `<g opacity="0.94" transform="translate(120 190) rotate(26)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><rect x="-2.5" y="-22" width="5" height="18" fill="#c9cdd4"/><rect x="-11" y="-6" width="22" height="5" rx="2" fill="#c9a24a"/><rect x="-3" y="-2" width="6" height="16" rx="2.5" fill="#8a5a33"/><circle cx="0" cy="16" r="4" fill="#c9a24a"/></g>`,
  // shiny star gem
  () => `<path d="M120 176 l4 10 11 1 -8 8 3 11 -10 -6 -10 6 3 -11 -8 -8 11 -1 Z" fill="#5ad2f0" stroke="${S}" stroke-width="2.5" stroke-linejoin="round" opacity="0.92"/>`,
];

// Expression building blocks (shared anchors: cy 126, cx 98 / 142).
const eyeO = (cx, r = 11) =>
  `<circle cx="${cx}" cy="126" r="${r}" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx + 1}" cy="127" r="${r * 0.46}" fill="${S}"/><circle cx="${cx - 2}" cy="123" r="2" fill="#fff"/>`;
const heart = (cx, cy, fill) =>
  `<path d="M${cx} ${cy + 9} C${cx - 11} ${cy + 1} ${cx - 10} ${cy - 9} ${cx - 4.5} ${cy - 9} ` +
  `C${cx - 2} ${cy - 9} ${cx - 0.5} ${cy - 7} ${cx} ${cy - 4.5} C${cx + 0.5} ${cy - 7} ${cx + 2} ${cy - 9} ${cx + 4.5} ${cy - 9} ` +
  `C${cx + 10} ${cy - 9} ${cx + 11} ${cy + 1} ${cx} ${cy + 9} Z" fill="${fill}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const xeye = (cx, cy) =>
  `<path d="M${cx - 8} ${cy - 8} L${cx + 8} ${cy + 8} M${cx + 8} ${cy - 8} L${cx - 8} ${cy + 8}" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`;
const tear = (cx) =>
  `<path d="M${cx} 140 C${cx - 4} 150 ${cx - 4} 156 ${cx} 158 C${cx + 4} 156 ${cx + 4} 150 ${cx} 140 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;

// EYES — avataaars-grade set. Index 1 hearts, 2 dizzy X-X, 3 crying.
const EYES = [
  // round open
  () => eyeO(98) + eyeO(142),
  // hearts — smitten slime
  () => heart(98, 126, PINK) + heart(142, 126, PINK) +
    `<circle cx="84" cy="112" r="1.7" fill="${PINK}"/><circle cx="156" cy="112" r="1.7" fill="${PINK}"/>`,
  // dizzy X-X
  () => xeye(98, 126) + xeye(142, 126),
  // crying — welling tears
  () => eyeO(98) + eyeO(142) + tear(90) + tear(150),
  // wink
  () => `<path d="M87 127 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142),
  // squint-happy (upward arcs)
  () => `<path d="M87 129 Q98 118 109 129" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 129 Q142 118 153 129" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  () => `<circle cx="97" cy="126" r="15" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="97" cy="128" r="5" fill="${S}"/><circle cx="143" cy="126" r="15" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="128" r="5" fill="${S}"/>`,
  // closed content (downward arcs)
  () => `<path d="M88 124 Q98 133 108 124" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 124 Q142 133 152 124" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side-glance
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="104" cy="127" r="5.5" fill="${S}"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="148" cy="127" r="5.5" fill="${S}"/>`,
  // sparkly cute (theme) — big shiny jelly eyes
  () => `<circle cx="98" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="8" fill="${S}"/><circle cx="94" cy="122" r="3.5" fill="#fff"/><circle cx="102" cy="131" r="2" fill="#fff" opacity="0.85"/>` +
    `<circle cx="142" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="8" fill="${S}"/><circle cx="138" cy="122" r="3.5" fill="#fff"/><circle cx="146" cy="131" r="2" fill="#fff" opacity="0.85"/>`,
  // sleepy half-lidded
  () => `<path d="M86 124 q12 6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M89 130 q9 3 18 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><path d="M130 124 q12 6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M133 130 q9 3 18 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
];

// MOUTH — full avataaars-grade set. Index 4 vomit (a slime vomiting slime!),
// 5 scream-open. Anchored ~y165.
const MOUTH = [
  // smile
  () => `<path d="M104 163 Q120 179 136 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big laugh
  () => `<path d="M100 160 Q120 166 140 160 Q138 186 120 188 Q102 186 100 160 Z" fill="${MOUTHD}" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#fff"/><path d="M110 180 q10 6 20 0" fill="${TONGUE}"/>`,
  // grimace — teeth grid
  () => `<rect x="96" y="157" width="48" height="20" rx="7" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="${TONGUE}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // vomit — cartoon lime stream with drips (index 4)
  () => `<path d="M104 158 Q120 150 136 158 Q136 170 120 175 Q104 170 104 158 Z" fill="${MOUTHD}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M110 164 C107 178 106 190 109 199 Q120 206 131 199 C134 190 133 178 130 164 Q120 171 110 164 Z" fill="${VOM}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="115" cy="186" rx="2.6" ry="3.4" fill="${VOMD}"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="${VOMD}"/>` +
    `<circle cx="106" cy="203" r="3" fill="${VOM}" stroke="${S}" stroke-width="2"/><circle cx="133" cy="201" r="2.6" fill="${VOM}" stroke="${S}" stroke-width="2"/>`,
  // scream — huge open (index 5)
  () => `<path d="M102 156 Q120 148 138 156 Q144 178 120 192 Q96 178 102 156 Z" fill="${MOUTHD}" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 176 132 184 Q120 190 108 184 Z" fill="${TONGUE}"/>`,
  // eating / chewing — wavy mouth mid-chew with a morsel
  () => `<path d="M106 165 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="150" cy="160" r="4" fill="#c9a24a" stroke="${S}" stroke-width="2"/><path d="M157 155 l6 -3 M158 164 l6 2" stroke="${S}" stroke-width="2" stroke-linecap="round"/>`,
  // sad frown
  () => `<path d="M104 173 Q120 159 136 173" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious line
  () => `<path d="M104 167 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // uwu / cat (theme)
  () => `<path d="M108 164 q6 8 12 0 q6 8 12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // goo drool open (theme)
  () => `<ellipse cx="120" cy="166" rx="9" ry="8" fill="${MOUTHD}" stroke="${S}" stroke-width="4"/><path d="M124 172 C124 182 122 190 126 194 C130 190 129 182 128 173 Z" fill="${VOM}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
];

// TOPPER — a leaf / crown / snorkel / flag / straw poking from the top. Mostly none.
const TOPPER = [
  () => '',
  () => '',
  // leaf sprout
  () => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M120 60 L120 28" fill="none" stroke-linecap="round"/><path d="M120 42 C108 36 100 40 98 50 C110 52 118 50 120 42 Z" fill="#6bbf59"/><path d="M120 36 C132 30 140 34 142 44 C130 46 122 44 120 36 Z" fill="#7ed957"/></g>`,
  // tiny crown
  () => `<path d="M96 56 L100 34 L112 48 L120 30 L128 48 L140 34 L144 56 Z" fill="${GOLD}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="120" cy="30" r="3" fill="${PINK}" stroke="${S}" stroke-width="2"/>`,
  // snorkel
  () => `<path d="M150 60 C150 40 150 30 150 24 C150 18 156 16 160 20" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><rect x="145" y="20" width="10" height="12" rx="2" fill="#e2604f" stroke="${S}" stroke-width="3"/>`,
  // little flag
  () => `<path d="M118 60 L118 20" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M118 22 L142 30 L118 38 Z" fill="#e2604f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // bendy straw
  () => `<g transform="rotate(16 132 42)"><rect x="128" y="16" width="8" height="46" rx="3" fill="${PINK}" stroke="${S}" stroke-width="3"/><path d="M128 32 h8 M128 40 h8" stroke="${S}" stroke-width="1.6"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, blob: BLOB, drip: DRIP, swallowed: SWALLOWED, bubbles: BUBBLES, eyes: EYES, mouth: MOUTH, topper: TOPPER };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const bg = normColor(options.backgroundColor) || p('bg');
  const glowc = shade(skin, 1.42);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    // drip is drawn behind the body so it reads as one continuous goo
    p('drip')(skin),
    p('blob')(skin),
    // jelly inner glow + a shine so the blob looks translucent
    `<ellipse cx="102" cy="106" rx="40" ry="32" fill="${glowc}" opacity="0.5"/>`,
    `<ellipse cx="95" cy="92" rx="13" ry="9" fill="#ffffff" opacity="0.5" transform="rotate(-24 95 92)"/>`,
    p('swallowed')(),
    p('bubbles')(),
    p('eyes')(),
    p('mouth')(),
    p('topper')(),
  ];
  return svgDoc(options.size, layers);
}
