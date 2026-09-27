/*!
 * "frog" — seed-composed 2D avatar style. Flat, bold-outline CUTE FROGS,
 * front-facing. All parts authored on the shared template (viewBox 0 0 240 240,
 * face at cx=120) so every combo lines up. The frog SIGNATURE is two big BULGING
 * EYES set high & wide on TOP of the head (cx 84/156, cy≈50) — every eye variant
 * keeps the bumps — plus a WIDE froggy grin ~y152, tiny nostrils ~y116 and rosy
 * cheeks. Variety is skin tone + spot/wart PATTERN + expression, with a
 * tongue-catching-a-FLY eating variant. Add entries to any array for more.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('frog');
const S = '#243026';
const W = 4;

// 10 skin tones — classic green, tree-frog lime, red-eyed green, blue poison-dart,
// yellow, brown toad, glass-frog mint, tomato, pale blue, spring green.
const SKIN = ['#6cbf4b', '#8fd94f', '#57b84a', '#3f7fd6', '#e9d84a', '#b5894f', '#7ec9a0', '#c0533f', '#5aa0c9', '#9bd36a'];
// Darker green/brown/blue accents for spots, warts, stripes (always read over skin).
const MARK = ['#3f8f3a', '#2f7a3f', '#7a9e3a', '#8a6a3a', '#356b8f', '#5a8f6a', '#b5894f', '#2e6b4f'];
// 13 wetland backgrounds — pond green, lily blue, swamp, rain grey, sunset…
const BG = ['#cfeecb', '#bfe3c0', '#d6f0d0', '#cfe8f6', '#bfe0f2', '#e6efc9', '#c7e0cf', '#e9e2c0', '#f6d9c0', '#f7c9b0', '#d9d9e0', '#c9d6c0', '#e0efe0'];

// Wide friendly head — the eye bulges emerge from its top edge.
const head = (skin) =>
  `<path d="M120 58 C168 58 194 86 194 130 C194 176 160 200 120 200 C80 200 46 176 46 130 C46 86 72 58 120 58 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// Golden froggy iris — except the red-eyed tree frog, which gets red eyes.
const irisFor = (skin) => (skin === '#57b84a' ? '#e0483f' : '#f2c14e');

// --- eye building blocks. Bulges sit high & wide (cx 84/156, cy 50, r 22). ---
const BX1 = 84, BX2 = 156, BY = 50, BR = 22;
const bulge = (x) => `<circle cx="${x}" cy="${BY}" r="${BR}" fill="#fff" stroke="${S}" stroke-width="${W}"/>`;
const iris = (x, ec) =>
  `<circle cx="${x}" cy="52" r="11" fill="${ec}" stroke="${S}" stroke-width="2"/>` +
  `<circle cx="${x}" cy="53" r="6" fill="${S}"/><circle cx="${x - 3}" cy="48" r="2.6" fill="#fff"/>`;
const heartP = (x, y) =>
  `<path d="M${x} ${y + 8} C${x - 10} ${y} ${x - 9} ${y - 8} ${x - 4} ${y - 8} ` +
  `C${x - 1.5} ${y - 8} ${x - 0.5} ${y - 6} ${x} ${y - 4} C${x + 0.5} ${y - 6} ${x + 1.5} ${y - 8} ${x + 4} ${y - 8} ` +
  `C${x + 9} ${y - 8} ${x + 10} ${y} ${x} ${y + 8} Z" fill="#e8476b" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`;
const xP = (x, y) =>
  `<path d="M${x - 8} ${y - 8} L${x + 8} ${y + 8} M${x + 8} ${y - 8} L${x - 8} ${y + 8}" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`;
const tearP = (x) =>
  `<path d="M${x} 66 C${x - 4} 76 ${x - 4} 83 ${x} 85 C${x + 4} 83 ${x + 4} 76 ${x} 66 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;

// EYES — avataaars-grade set, always keeping the twin bulges. Takes (iris color):
// round, hearts, dizzy X-X, crying, wink, squint-happy, bulge-surprised (theme),
// closed-content, side-glance, sleepy.
const EYES = [
  (ec) => bulge(BX1) + iris(BX1, ec) + bulge(BX2) + iris(BX2, ec),
  () => bulge(BX1) + heartP(BX1, 52) + bulge(BX2) + heartP(BX2, 52),
  () => bulge(BX1) + xP(BX1, 50) + bulge(BX2) + xP(BX2, 50),
  (ec) => bulge(BX1) + iris(BX1, ec) + bulge(BX2) + iris(BX2, ec) + tearP(BX1 - 6) + tearP(BX2 + 6),
  (ec) => bulge(BX1) + `<path d="M${BX1 - 12} 50 Q${BX1} 60 ${BX1 + 12} 50" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + bulge(BX2) + iris(BX2, ec),
  () => bulge(BX1) + `<path d="M${BX1 - 12} 54 Q${BX1} 42 ${BX1 + 12} 54" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + bulge(BX2) + `<path d="M${BX2 - 12} 54 Q${BX2} 42 ${BX2 + 12} 54" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => bulge(BX1) + `<circle cx="${BX1}" cy="52" r="4.5" fill="${S}"/>` + bulge(BX2) + `<circle cx="${BX2}" cy="52" r="4.5" fill="${S}"/>`,
  () => bulge(BX1) + `<path d="M${BX1 - 11} 48 Q${BX1} 58 ${BX1 + 11} 48" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + bulge(BX2) + `<path d="M${BX2 - 11} 48 Q${BX2} 58 ${BX2 + 11} 48" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  (ec) => bulge(BX1) + `<circle cx="${BX1 + 6}" cy="52" r="9" fill="${ec}" stroke="${S}" stroke-width="2"/><circle cx="${BX1 + 7}" cy="53" r="5" fill="${S}"/>` + bulge(BX2) + `<circle cx="${BX2 + 6}" cy="52" r="9" fill="${ec}" stroke="${S}" stroke-width="2"/><circle cx="${BX2 + 7}" cy="53" r="5" fill="${S}"/>`,
  (ec) => bulge(BX1) + `<circle cx="${BX1}" cy="56" r="8" fill="${ec}" stroke="${S}" stroke-width="2"/><circle cx="${BX1}" cy="57" r="4.5" fill="${S}"/><path d="M${BX1 - 16} 47 Q${BX1} 43 ${BX1 + 16} 47" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + bulge(BX2) + `<circle cx="${BX2}" cy="56" r="8" fill="${ec}" stroke="${S}" stroke-width="2"/><circle cx="${BX2}" cy="57" r="4.5" fill="${S}"/><path d="M${BX2 - 16} 47 Q${BX2} 43 ${BX2 + 16} 47" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

// NOSE — tiny frog nostrils high on the snout (~y116).
const NOSE = [
  () => `<circle cx="110" cy="116" r="2.4" fill="${S}"/><circle cx="130" cy="116" r="2.4" fill="${S}"/>`,
  () => `<path d="M107 117 q3 -4 6 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><path d="M127 117 q3 -4 6 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  () => `<path d="M112 116 q4 4 8 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  () => `<circle cx="112" cy="116" r="1.8" fill="${S}"/><circle cx="128" cy="116" r="1.8" fill="${S}"/><path d="M108 122 q12 5 24 0" fill="none" stroke="${S}" stroke-width="2" stroke-linecap="round" opacity="0.4"/>`,
];

// MOUTH — the WIDE froggy set incl. tongue+fly (theme eating), wide grin (theme),
// vomit, scream, tongue-out, grimace, sad, serious, disbelief wavy, big laugh.
const MOUTH = [
  // wide froggy grin (theme)
  () => `<path d="M64 148 Q120 180 176 148" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M64 148 q-3 8 3 12 M176 148 q3 8 -3 12" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // wide open smile with tongue
  () => `<path d="M72 148 Q120 166 168 148 Q120 194 72 148 Z" fill="#8a1f2b" stroke="${S}" stroke-width="4.5" stroke-linejoin="round"/><path d="M92 180 Q120 170 148 180 Q120 192 92 180 Z" fill="#e5738a"/>`,
  // tongue + fly (theme eating!)
  () => `<path d="M78 149 Q120 168 162 149 Q120 190 78 149 Z" fill="#7a1f2b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M120 168 Q150 156 176 130" fill="none" stroke="#e5738a" stroke-width="8" stroke-linecap="round"/><circle cx="177" cy="128" r="6" fill="#e5738a" stroke="${S}" stroke-width="2"/><g stroke="${S}" stroke-width="1.5"><ellipse cx="184" cy="118" rx="4.5" ry="3.2" fill="${S}"/><ellipse cx="179" cy="113" rx="4" ry="2.6" fill="#cfe0f0" opacity="0.9"/><ellipse cx="189" cy="113" rx="4" ry="2.6" fill="#cfe0f0" opacity="0.9"/></g>`,
  // grimace — wide teeth grid
  () => `<rect x="82" y="150" width="76" height="18" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M100 150 v18 M120 150 v18 M140 150 v18" stroke="${S}" stroke-width="2"/><path d="M82 159 h76" stroke="${S}" stroke-width="2"/>`,
  // blep — tongue sticking out
  () => `<path d="M72 150 Q120 172 168 150" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><path d="M108 164 C106 184 134 184 132 164 Q120 170 108 164 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // vomit — swamp-green stream
  () => `<path d="M96 150 Q120 142 144 150 Q144 166 120 170 Q96 166 96 150 Z" fill="#5a1a24" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><path d="M106 160 C102 176 101 190 105 200 Q120 209 135 200 C139 190 138 176 134 160 Q120 168 106 160 Z" fill="#9ed64a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><ellipse cx="114" cy="188" rx="2.8" ry="3.6" fill="#79b53a"/><ellipse cx="127" cy="194" rx="2.6" ry="3.2" fill="#79b53a"/>`,
  // scream — huge dark open mouth
  () => `<path d="M88 148 Q120 138 152 148 Q160 176 120 196 Q80 176 88 148 Z" fill="#3a1018" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 184 Q120 176 136 184 Q120 192 104 184 Z" fill="#e5738a"/>`,
  // sad frown (wide)
  () => `<path d="M74 170 Q120 144 166 170" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`,
  // serious flat line (wide)
  () => `<path d="M76 158 h88" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`,
  // disbelief wavy line (wide)
  () => `<path d="M74 158 q11 -8 22 0 t22 0 t22 0 t22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big laugh — wide open
  () => `<path d="M72 146 Q120 160 168 146 Q160 192 120 196 Q80 192 72 146 Z" fill="#8a1f2b" stroke="${S}" stroke-width="4.5" stroke-linejoin="round"/><path d="M96 182 Q120 174 144 182 Q120 192 96 182 Z" fill="#e5738a"/>`,
  // content wide smile
  () => `<path d="M80 152 Q120 172 160 152" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`,
];

// PATTERN — spots / warts / stripes on the skin. Takes (mark). Under the features.
const PATTERN = [
  () => '',
  // warts / spots
  (m) => `<g fill="${m}" opacity="0.5"><circle cx="78" cy="120" r="6"/><circle cx="162" cy="120" r="6"/><circle cx="68" cy="150" r="5"/><circle cx="172" cy="150" r="5"/><circle cx="100" cy="98" r="5"/><circle cx="140" cy="98" r="5"/></g>`,
  // top blotch across the brow
  (m) => `<path d="M84 96 C104 78 136 78 156 96 C140 108 100 108 84 96 Z" fill="${m}" opacity="0.4"/>`,
  // light belly
  () => `<ellipse cx="120" cy="182" rx="42" ry="22" fill="#f2efce" opacity="0.6"/>`,
  // lateral side stripes (tree frog)
  (m) => `<path d="M46 128 C70 120 92 120 104 128 C92 134 70 134 48 138 Z" fill="${m}" opacity="0.42"/><path d="M194 128 C170 120 148 120 136 128 C148 134 170 134 192 138 Z" fill="${m}" opacity="0.42"/>`,
  // bold poison-dart blotches
  (m) => `<g fill="${m}" opacity="0.62"><ellipse cx="86" cy="110" rx="12" ry="9"/><ellipse cx="156" cy="150" rx="13" ry="10"/><ellipse cx="112" cy="170" rx="10" ry="8"/></g>`,
  // cheek warts
  (m) => `<g fill="${m}" opacity="0.5"><circle cx="74" cy="142" r="4"/><circle cx="82" cy="150" r="3.4"/><circle cx="70" cy="152" r="3"/><circle cx="166" cy="142" r="4"/><circle cx="158" cy="150" r="3.4"/><circle cx="170" cy="152" r="3"/></g>`,
  // speckles
  (m) => `<g fill="${m}" opacity="0.45">${[[80, 104], [100, 120], [140, 120], [160, 104], [92, 150], [148, 150], [120, 168], [70, 132], [170, 132]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6"/>`).join('')}</g>`,
];

// CHEEKS — rosy frog cheeks.
const CHEEKS = [
  () => '',
  () => '',
  () => `<ellipse cx="78" cy="150" rx="11" ry="6" fill="#ff9aa2" opacity="0.6"/><ellipse cx="162" cy="150" rx="11" ry="6" fill="#ff9aa2" opacity="0.6"/>`,
  () => `<circle cx="78" cy="152" r="9" fill="#ff8fa3" opacity="0.55"/><circle cx="162" cy="152" r="9" fill="#ff8fa3" opacity="0.55"/><circle cx="75" cy="149" r="2.6" fill="#fff" opacity="0.6"/><circle cx="159" cy="149" r="2.6" fill="#fff" opacity="0.6"/>`,
];

// HAT — themed toppers. SINGLE wide silhouette (hat rule). Mostly none.
const HAT = [
  () => '',
  () => '',
  // a lily pad balanced on the eye bulges (notch at the front)
  () => `<path d="M120 30 L112 12 A34 14 0 1 1 128 12 Z" fill="#4fa84a" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><g stroke="#2f7a3f" stroke-width="2" fill="none" opacity="0.55"><path d="M120 30 L96 22 M120 30 L144 22 M120 30 L104 38 M120 30 L136 38"/></g>`,
  // a crown (frog prince!) between the bulges
  () => `<g transform="translate(120 30)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M-20 10 L-20 -8 L-10 0 L0 -14 L10 0 L20 -8 L20 10 Z" fill="#f2c14e"/><circle cx="0" cy="-14" r="2.8" fill="#e0507a"/><circle cx="-20" cy="-8" r="2.4" fill="#8ec7e6"/><circle cx="20" cy="-8" r="2.4" fill="#8ec7e6"/></g>`,
  // a leaf umbrella held above
  () => `<path d="M120 44 L120 96" stroke="#7a5330" stroke-width="4" stroke-linecap="round"/><g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M40 40 Q120 -10 200 40 Q120 22 40 40 Z" fill="#5fae4a"/></g><path d="M120 26 Q126 34 120 40" fill="none" stroke="#2f7a3f" stroke-width="2"/>`,
  // a snorkel mask over the bulges + tube
  () => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M180 40 q22 -2 20 24 l0 26" fill="none" stroke="#e0507a" stroke-width="6" stroke-linecap="round"/><rect x="60" y="34" width="120" height="34" rx="16" fill="#7fd0e8" opacity="0.5"/></g><path d="M120 34 v34" stroke="${S}" stroke-width="2" opacity="0.4"/>`,
];

// BUDDY — a wetland friend / prop by the corner. Drawn behind the frog.
const BUDDY = [
  () => '',
  () => '',
  // a fly buddy buzzing top-right
  () => `<g transform="translate(198 62)" stroke="${S}" stroke-width="2"><ellipse cx="0" cy="0" rx="6" ry="4.5" fill="${S}"/><ellipse cx="-6" cy="-6" rx="5.5" ry="3.6" fill="#cfe0f0" opacity="0.9"/><ellipse cx="6" cy="-6" rx="5.5" ry="3.6" fill="#cfe0f0" opacity="0.9"/><path d="M-16 10 q4 -4 8 -2 M16 10 q-4 -4 -8 -2" fill="none" stroke="${S}" stroke-width="1.5" stroke-linecap="round" opacity="0.5"/></g>`,
  // a lotus flower lower-left
  () => `<g transform="translate(50 196)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><g fill="#f6a5c0">${[-40, -20, 0, 20, 40].map((a) => `<ellipse cx="0" cy="-12" rx="5" ry="12" transform="rotate(${a})"/>`).join('')}</g><g fill="#f7c9d8">${[-20, 0, 20].map((a) => `<ellipse cx="0" cy="-8" rx="4.5" ry="9" transform="rotate(${a})"/>`).join('')}</g><circle cx="0" cy="-2" r="4" fill="#f2c14e"/></g>`,
  // cattail reeds on the right
  () => `<g transform="translate(206 150)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M-4 60 C-6 20 -6 0 -2 -18" fill="none" stroke="#5a8f3a" stroke-width="3"/><rect x="-9" y="-40" width="12" height="26" rx="6" fill="#8a5a2a"/><path d="M8 58 C8 30 10 14 14 2" fill="none" stroke="#5a8f3a" stroke-width="3"/><path d="M10 4 L18 -14" fill="none" stroke="#7aa53a" stroke-width="3"/></g>`,
  // a lily-pad perch at the bottom
  () => `<path d="M120 214 L108 196 A56 18 0 1 1 132 196 Z" fill="#4fa84a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><g stroke="#2f7a3f" stroke-width="2" fill="none" opacity="0.5"><path d="M120 214 L86 206 M120 214 L154 206 M120 214 L120 230"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, spotColor: MARK, eyes: EYES, nose: NOSE, mouth: MOUTH, pattern: PATTERN, cheeks: CHEEKS, hat: HAT, buddy: BUDDY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const mark = p('spotColor');
  const ec = irisFor(skin);
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('buddy')(),
    head(skin),
    p('pattern')(mark),
    p('cheeks')(),
    p('nose')(),
    p('mouth')(),
    p('eyes')(ec),
    p('hat')(),
  ];
  return svgDoc(options.size, layers);
}
