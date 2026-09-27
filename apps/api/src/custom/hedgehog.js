/*!
 * "hedgehog" — seed-composed 2D avatar style. Flat, bold-outline CUTE HEDGEHOGS,
 * front-facing. Authored on the shared template (viewBox 0 0 240 240, face cx=120)
 * so every combo lines up: eyes cy≈124 (cx 98/142), little pointy snout + round
 * nose ~y146, mouth ~y162, tiny rounded ears peeking at the temples. The SIGNATURE
 * is a crown of SPINES/QUILLS framing the top of the head (neat rows, spiky-wild,
 * banded, two-tone tips, mohawk, short-tidy, side-swept) with coordinated spine
 * tones, plus avataaars-grade expressions (curled-up-shy theme, snout blep, hearts,
 * berry-eating). Add entries to any array for more variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('hedgehog');
const S = '#3a2a20';
const W = 4;
const INNER = '#f2b0bf'; // pink inner-ear
const NOSEC = '#3a2a24'; // round snout nose

// 10 face-fur tones — tan, cream, brown, grey, white, cinnamon, fawn, caramel…
const FUR = ['#e0b98a', '#f2e0c8', '#b98a5e', '#b3a99e', '#f6efe6', '#d38a5a', '#e8c9a0', '#c9b6a0', '#f0cba6', '#cfa06a'];
// 10 spine base tones (coordinate with fur). Tips below share the same index.
const SPINEC = ['#8a5a36', '#6f4a2f', '#8b8178', '#5c534b', '#a06b3c', '#9c5a34', '#7d7268', '#857060', '#7a4d2e', '#6b6a66'];
const SPINETIP = ['#c69a6a', '#a57a52', '#c3b8ac', '#8f867d', '#d0a06a', '#c78a5e', '#b3a89a', '#b7a894', '#b07e52', '#9d9c96'];
// 13 cozy backgrounds — autumn orange, forest, meadow, cream, dusk, +.
const BG = ['#ffd9a8', '#f6c58a', '#cfe6c4', '#d9f0c9', '#fdf3e2', '#d9cef0', '#fce7f3', '#dbeafe', '#dcfce7', '#ffe4c8', '#efe0fb', '#d6e4b8', '#ffd6c2'];
// Accent — party hat / flower / scarf pops.
const ACCENTC = ['#e0507a', '#f2a03d', '#7a5cc4', '#4f9dd8', '#e05a5a', '#f2c14e', '#63b26a'];

// Shared head oval (fur-colored). Spines cap the top; ears peek at the temples.
const head = (f) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${f}" stroke="${S}" stroke-width="${W}"/>`;
// Soft lighter snout patch (the little pointy muzzle).
const muzzle = () =>
  `<path d="M100 140 Q100 168 120 168 Q140 168 140 140 Q120 134 100 140 Z" fill="#ffffff" opacity="0.3"/>`;
// Tiny rounded ears nestled at the temples.
const ears = (f) =>
  `<circle cx="66" cy="106" r="10" fill="${f}" stroke="${S}" stroke-width="${W}"/><circle cx="66" cy="106" r="4" fill="${INNER}"/>` +
  `<circle cx="174" cy="106" r="10" fill="${f}" stroke="${S}" stroke-width="${W}"/><circle cx="174" cy="106" r="4" fill="${INNER}"/>`;

// --- expression building blocks (shared eye anchors: cy 124, cx 98 / 142) ---
const eye = (cx, r = 11) =>
  `<circle cx="${cx}" cy="124" r="${r}" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx}" cy="125.5" r="5.5" fill="${S}"/><circle cx="${cx - 3}" cy="120.5" r="2" fill="#fff"/>`;
const heart = (cx, cy) =>
  `<path d="M${cx} ${cy + 9} C${cx - 11} ${cy + 1} ${cx - 10} ${cy - 9} ${cx - 4.5} ${cy - 9} ` +
  `C${cx - 2} ${cy - 9} ${cx - 0.5} ${cy - 7} ${cx} ${cy - 4.5} C${cx + 0.5} ${cy - 7} ${cx + 2} ${cy - 9} ${cx + 4.5} ${cy - 9} ` +
  `C${cx + 10} ${cy - 9} ${cx + 11} ${cy + 1} ${cx} ${cy + 9} Z" fill="#e8476b" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const xeye = (cx, cy) =>
  `<path d="M${cx - 8} ${cy - 8} L${cx + 8} ${cy + 8} M${cx + 8} ${cy - 8} L${cx - 8} ${cy + 8}" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`;
const tear = (cx) =>
  `<path d="M${cx} 138 C${cx - 4} 148 ${cx - 4} 155 ${cx} 157 C${cx + 4} 155 ${cx + 4} 148 ${cx} 138 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;

// EYES — avataaars-grade set incl. hearts, dizzy, crying, wink, squint-happy,
// surprised, closed-content, side-glance + curled-up-shy theme (downcast).
const EYES = [
  () => eye(98) + eye(142),
  () => heart(98, 124) + heart(142, 124),
  () => xeye(98, 124) + xeye(142, 124),
  () => eye(98) + eye(142) + tear(92) + tear(150),
  () => `<path d="M87 124 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eye(142),
  () => `<path d="M87 127 Q98 117 109 127" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 127 Q142 117 153 127" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<circle cx="97" cy="124" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="97" cy="126" r="5" fill="${S}"/><circle cx="143" cy="124" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="126" r="5" fill="${S}"/>`,
  () => `<path d="M88 121 Q98 131 108 121" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 121 Q142 131 152 121" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<circle cx="98" cy="124" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="102" cy="125" r="5.5" fill="${S}"/><circle cx="142" cy="124" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="146" cy="125" r="5.5" fill="${S}"/>`,
  // curled-up-shy (theme) — downcast, glancing away
  () => `<path d="M88 120 Q98 126 108 121" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 121 Q142 126 152 120" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="99" cy="127" r="2.4" fill="${S}"/><circle cx="141" cy="127" r="2.4" fill="${S}"/>`,
];

// NOSE — always a little round snout nose, with variants.
const NOSE = [
  () => `<ellipse cx="120" cy="146" rx="6" ry="5" fill="${NOSEC}" stroke="${S}" stroke-width="2.5"/><ellipse cx="117.5" cy="144" rx="2" ry="1.4" fill="#fff" opacity="0.6"/>`,
  () => `<path d="M120 152 C116 146 110 147 110 151 C110 155 116 158 120 161 C124 158 130 155 130 151 C130 147 124 146 120 152 Z" fill="${NOSEC}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  () => `<circle cx="120" cy="147" r="4.5" fill="${NOSEC}" stroke="${S}" stroke-width="2.5"/>`,
  () => `<ellipse cx="120" cy="146" rx="5.5" ry="4.5" fill="${NOSEC}" stroke="${S}" stroke-width="2.5"/><path d="M120 150 v8" stroke="${S}" stroke-width="2.5"/>`,
];

// MOUTH — avataaars-grade set. Takes (fur) for the berry-eating puffed cheeks.
// Includes snout blep (theme), berry-eating (theme), vomit, scream, grimace…
const MOUTH = [
  // smile
  () => `<path d="M104 162 Q120 174 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // content :3 (theme)
  () => `<path d="M105 162 Q113 170 120 162 Q127 170 135 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
  // big laugh open
  () => `<path d="M104 160 Q120 168 136 160 Q134 182 120 184 Q106 182 104 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 178 Q120 172 132 178 Q120 184 108 178 Z" fill="#e5738a"/>`,
  // snout blep — tongue out (theme)
  () => `<path d="M104 161 Q120 172 136 161" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M113 166 C112 182 128 182 127 166 Q120 171 113 166 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // grimace — teeth grid
  () => `<rect x="98" y="157" width="44" height="18" rx="7" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M110 157 v18 M120 157 v18 M130 157 v18" stroke="${S}" stroke-width="2"/><path d="M98 166 h44" stroke="${S}" stroke-width="2"/>`,
  // eating a berry (theme) — puffed cheeks + a held berry (takes fur)
  (f) => `<circle cx="94" cy="160" r="12" fill="${f}" stroke="${S}" stroke-width="3.5"/><circle cx="146" cy="160" r="12" fill="${f}" stroke="${S}" stroke-width="3.5"/><path d="M108 166 q6 6 12 0 q6 6 12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="120" cy="182" r="8" fill="#c0324a" stroke="${S}" stroke-width="2.5"/><path d="M120 174 l5 -6" stroke="#4a7c2f" stroke-width="2.5" stroke-linecap="round"/><circle cx="116" cy="179" r="2" fill="#fff" opacity="0.6"/>`,
  // vomit — queasy green stream over the chin
  () => `<path d="M104 158 Q120 150 136 158 Q136 172 120 176 Q104 172 104 158 Z" fill="#7a2233" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M110 165 C107 178 106 190 109 199 Q120 207 131 199 C134 190 133 178 130 165 Q120 172 110 165 Z" fill="#8fce4a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="115" cy="186" rx="2.6" ry="3.4" fill="#6fae37"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#6fae37"/>`,
  // scream — huge dark open mouth
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 174 132 184 Q120 190 108 184 Z" fill="#e5738a"/>`,
  // sad frown
  () => `<path d="M104 173 Q120 159 136 173" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M106 166 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy line
  () => `<path d="M102 166 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised little o
  () => `<ellipse cx="120" cy="167" rx="7" ry="9" fill="#a5283b" stroke="${S}" stroke-width="4"/>`,
];

const BLUSH = [
  () => '',
  () => '',
  () => `<ellipse cx="80" cy="150" rx="10" ry="5.5" fill="#ff9aa2" opacity="0.6"/><ellipse cx="160" cy="150" rx="10" ry="5.5" fill="#ff9aa2" opacity="0.6"/>`,
];

// --- SPINES (signature) --- a spiky cap over the crown. `pts` is the top
// silhouette left->right (spike apexes + valleys); the base closes with a
// forehead arc so the whole quill mass reads as ONE shape framing the face.
const cap = (pts, c) =>
  `<path d="${pts.map(([x, y], i) => (i ? 'L' : 'M') + x + ' ' + y).join(' ')} Q120 116 ${pts[0][0]} ${pts[0][1]} Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;

const A = [[52, 112], [46, 72], [62, 42], [72, 16], [90, 44], [100, 16], [120, 10], [140, 16], [150, 44], [168, 16], [178, 42], [194, 72], [188, 112]];
const B = [[52, 112], [42, 66], [58, 30], [66, 6], [82, 34], [92, 8], [104, 30], [116, 4], [128, 30], [140, 8], [156, 34], [166, 6], [182, 30], [198, 66], [188, 112]];
const Cp = [[54, 112], [48, 78], [64, 50], [76, 26], [92, 50], [104, 26], [120, 20], [136, 26], [148, 50], [164, 26], [176, 50], [192, 78], [186, 112]];
const Dp = [[54, 112], [50, 76], [66, 48], [78, 24], [94, 48], [106, 24], [120, 18], [134, 24], [146, 48], [162, 24], [174, 48], [190, 76], [186, 112]];
const Ep = [[54, 112], [50, 96], [66, 86], [82, 56], [96, 22], [110, 8], [120, 2], [130, 8], [144, 22], [158, 56], [174, 86], [190, 96], [186, 112]];
const Fp = [[54, 112], [50, 82], [64, 56], [76, 38], [92, 54], [104, 36], [120, 32], [136, 36], [148, 54], [164, 38], [176, 56], [190, 82], [186, 112]];
const Gp = [[54, 112], [48, 76], [60, 50], [78, 32], [92, 46], [108, 26], [126, 40], [142, 20], [160, 36], [176, 18], [190, 44], [196, 80], [186, 112]];

const rows = (t) => `<g stroke="${t}" stroke-width="3" stroke-linecap="round" fill="none" opacity="0.65"><path d="M66 92 Q120 78 174 92"/><path d="M72 74 Q120 62 168 74"/></g>`;
const band = (t) => `<path d="M56 82 Q120 68 184 82 L182 98 Q120 84 58 98 Z" fill="${t}" opacity="0.85"/>`;
const tipsD = (t) => `<g fill="${t}">${[[78, 24], [106, 24], [120, 18], [134, 24], [162, 24]].map(([x, y]) => `<path d="M${x} ${y} L${x - 7} ${y + 18} L${x + 7} ${y + 18} Z"/>`).join('')}</g>`;

const SPINES = [
  (c, t) => cap(A, c) + rows(t),      // neat rows
  (c, t) => cap(B, c),                 // spiky-wild
  (c, t) => cap(Cp, c) + band(t),      // banded
  (c, t) => cap(Dp, c) + tipsD(t),     // two-tone tips
  (c) => cap(Ep, c),                   // mohawk-quills
  (c) => cap(Fp, c),                   // short-tidy (baby)
  (c) => cap(Gp, c),                   // side-swept
];

// HAT — small headwear perched over the spines. Single silhouettes (hat rule).
const HAT = [
  () => '',
  () => '',
  // party hat cone
  (a) => `<path d="M120 6 L102 50 L138 50 Z" fill="${a}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="120" cy="6" r="4.5" fill="#f2c14e" stroke="${S}" stroke-width="2"/><path d="M108 34 h24 M112 22 h16" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.7"/>`,
  // acorn cap perched on the crown
  (a) => `<path d="M92 40 Q120 12 148 40 Q148 50 120 50 Q92 50 92 40 Z" fill="#8a5a2f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M120 12 v-8" stroke="${S}" stroke-width="4" stroke-linecap="round"/><g stroke="#5c3a1e" stroke-width="1.5" opacity="0.6"><path d="M104 44 v-8 M120 46 v-10 M136 44 v-8"/></g>`,
  // autumn leaf perched (tilted)
  (a) => `<g transform="translate(120 30) rotate(18)"><path d="M0 -22 C10 -14 12 0 0 20 C-12 0 -10 -14 0 -22 Z" fill="#e07a3c" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M0 -18 V16 M0 -6 l8 -4 M0 4 l-8 -4 M0 -1 l-8 -2 M0 8 l8 -2" stroke="${S}" stroke-width="1.6" opacity="0.6" fill="none"/></g>`,
  // tiny flower tucked by the ear
  (a) => `<g transform="translate(168 88)"><g fill="${a}" stroke="${S}" stroke-width="2">${[0, 72, 144, 216, 288].map((d) => `<ellipse cx="0" cy="-8" rx="5" ry="8" transform="rotate(${d})"/>`).join('')}</g><circle cx="0" cy="0" r="4" fill="#f2c14e" stroke="${S}" stroke-width="2"/></g>`,
];

// SCARF — cozy knit cowl around the neck. Single silhouette.
const scarf = (col) =>
  `<path d="M66 196 Q120 210 174 196 Q188 214 174 228 Q120 240 66 228 Q52 214 66 196 Z" fill="${col}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<g stroke="${S}" stroke-width="1.5" opacity="0.35" fill="none"><path d="M80 202 v22 M100 206 v26 M120 208 v28 M140 206 v26 M160 202 v22"/></g>` +
  `<path d="M150 220 l12 22 l16 -6 l-11 -20 Z" fill="${col}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const SCARF = [
  () => '',
  () => '',
  () => scarf('#d0574e'),
  (a) => scarf(a),
];

// PROP — a little forest friend / treat by the corner. Mostly none.
const PROP = [
  () => '',
  () => '',
  // mushroom, bottom-left
  () => `<g transform="translate(46 196)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-6" y="0" width="12" height="20" rx="5" fill="#f0e6d2"/><path d="M-20 2 Q-20 -18 0 -18 Q20 -18 20 2 Q0 10 -20 2 Z" fill="#d0453f"/><g fill="#fff"><circle cx="-8" cy="-6" r="3"/><circle cx="6" cy="-9" r="2.5"/><circle cx="12" cy="-2" r="2"/></g></g>`,
  // apple, bottom-right
  () => `<g transform="translate(194 196)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M0 -8 C-12 -12 -18 0 -14 10 C-10 20 -4 22 0 18 C4 22 10 20 14 10 C18 0 12 -12 0 -8 Z" fill="#d64545"/><path d="M0 -8 V-16" stroke="${S}" stroke-width="3"/><path d="M0 -14 Q10 -20 14 -12 Q6 -10 0 -14 Z" fill="#5fa848"/></g>`,
  // snail friend, bottom-right
  () => `<g transform="translate(192 202)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M-26 6 Q-30 -6 -18 -6 L2 -6 Q6 -6 6 0 L6 6 Z" fill="#bfe08a"/><circle cx="-2" cy="-2" r="13" fill="#e0a860"/><path d="M-2 -2 Q-8 -2 -8 -8 Q-8 -15 0 -15 Q10 -15 10 -4 Q10 8 -4 8" fill="none" stroke="${S}" stroke-width="2.5"/><path d="M-24 -6 l-3 -8 M-18 -6 l1 -9" stroke-linecap="round"/><circle cx="-27" cy="-15" r="1.6" fill="${S}"/><circle cx="-17" cy="-16" r="1.6" fill="${S}"/></g>`,
  // acorn, bottom-left
  () => `<g transform="translate(48 198)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M-12 0 Q0 22 12 0 Q0 6 -12 0 Z" fill="#c98a4a"/><path d="M-14 -2 Q0 -14 14 -2 Q0 6 -14 -2 Z" fill="#8a5a2f"/><path d="M0 -12 v-6" stroke="${S}" stroke-width="3" stroke-linecap="round"/></g>`,
];

const CATS = { bg: BG, fur: FUR, spineColor: SPINEC, accent: ACCENTC, spines: SPINES, eyes: EYES, nose: NOSE, mouth: MOUTH, blush: BLUSH, hat: HAT, scarf: SCARF, prop: PROP };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const fur = p('fur');
  const si = idx(seed, 'spineColor', SPINEC.length);
  const spineC = SPINEC[si];
  const spineTip = SPINETIP[si];
  const accent = p('accent');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    head(fur),
    p('spines')(spineC, spineTip),
    muzzle(),
    p('blush')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(fur),
    ears(fur),
    p('scarf')(accent),
    p('hat')(accent),
    p('prop')(),
  ];
  return svgDoc(options.size, layers);
}
