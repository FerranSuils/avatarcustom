/*!
 * "cat" — seed-composed 2D avatar style. Flat, bold-outline CUTE CATS,
 * front-facing. All parts authored on the shared template (viewBox 0 0 240 240,
 * face at cx=120) so every combo lines up: eyes cy≈124 (cx 98/142), pink triangle
 * nose ~y146, mouth ~y162, pointed triangle EARS on top. The signature variety is
 * fur color + ear shape + fur PATTERN + whiskers, plus avataaars-grade expressions
 * (hairball vomit, blep tongue, :3, slit-pupils). Add entries to any array for more.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('cat');
const S = '#2b2320';
const W = 4;
const INNER = '#f2b0bf'; // pink inner-ear / nose

// 13 fur colors (tabby, black, white, grey, calico base, siamese point, cream…).
const FUR = ['#ef9440', '#e57e3c', '#3b3a3c', '#f6f3ec', '#9aa3ac', '#8592a0', '#a9794e', '#6f4a34', '#f0dcb8', '#efe4d2', '#f2e6d2', '#c8ccd2', '#c9b8c6'];
// Dark/warm accents for stripes, patches, spots (blended over fur so always read).
const MARK = ['#5c3a21', '#2e2b2a', '#7a5330', '#4a4744', '#6a5140', '#3a3a3c', '#8a5a3c', '#6a7078'];
// 13 cozy backgrounds — cream, mint, coral, sky, lilac…
const BG = ['#fdf3e2', '#e3f4e6', '#ffe0d6', '#dbeafe', '#f3e8ff', '#dcfce7', '#fee2e2', '#fef9c3', '#e0f2fe', '#fce7f3', '#ffedd5', '#e2e8f0', '#d1fae5'];

// Shared head oval (fur-colored face). Ears layer on top.
const head = (fur) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${fur}" stroke="${S}" stroke-width="${W}"/>`;

// --- expression building blocks (shared eye anchors: cy 124, cx 98 / 142) ---
const eye = (cx, r = 11) =>
  `<circle cx="${cx}" cy="124" r="${r}" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx}" cy="125.5" r="5.5" fill="${S}"/><circle cx="${cx - 3}" cy="120.5" r="2" fill="#fff"/>`;
const slit = (cx) =>
  `<ellipse cx="${cx}" cy="124" rx="9" ry="12.5" fill="#f2c14e" stroke="${S}" stroke-width="3"/>` +
  `<ellipse cx="${cx}" cy="124" rx="2.6" ry="10" fill="${S}"/><circle cx="${cx - 3}" cy="118" r="1.8" fill="#fff"/>`;
const heart = (cx, cy) =>
  `<path d="M${cx} ${cy + 9} C${cx - 11} ${cy + 1} ${cx - 10} ${cy - 9} ${cx - 4.5} ${cy - 9} ` +
  `C${cx - 2} ${cy - 9} ${cx - 0.5} ${cy - 7} ${cx} ${cy - 4.5} C${cx + 0.5} ${cy - 7} ${cx + 2} ${cy - 9} ${cx + 4.5} ${cy - 9} ` +
  `C${cx + 10} ${cy - 9} ${cx + 11} ${cy + 1} ${cx} ${cy + 9} Z" fill="#e8476b" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const xeye = (cx, cy) =>
  `<path d="M${cx - 8} ${cy - 8} L${cx + 8} ${cy + 8} M${cx + 8} ${cy - 8} L${cx - 8} ${cy + 8}" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`;
const tear = (cx) =>
  `<path d="M${cx} 138 C${cx - 4} 148 ${cx - 4} 155 ${cx} 157 C${cx + 4} 155 ${cx + 4} 148 ${cx} 138 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;

// EYES — avataaars-grade set incl. slit-pupil (theme), hearts, dizzy, crying,
// wink, squint-happy, surprised, closed-content, side-glance.
const EYES = [
  () => eye(98) + eye(142),
  () => slit(98) + slit(142),
  () => heart(98, 124) + heart(142, 124),
  () => xeye(98, 124) + xeye(142, 124),
  () => eye(98) + eye(142) + tear(92) + tear(150),
  () => `<path d="M87 124 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eye(142),
  () => `<path d="M87 127 Q98 117 109 127" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 127 Q142 117 153 127" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<circle cx="97" cy="124" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="97" cy="126" r="5" fill="${S}"/><circle cx="143" cy="124" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="126" r="5" fill="${S}"/>`,
  () => `<path d="M88 121 Q98 131 108 121" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 121 Q142 131 152 121" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<circle cx="98" cy="124" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="102" cy="125" r="5.5" fill="${S}"/><circle cx="142" cy="124" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="146" cy="125" r="5.5" fill="${S}"/>`,
];

// EARS — pointed triangle cat ears, the signature variety. Takes (fur, inner).
const EARS = [
  // perky classic
  (f, i) => `<path d="M56 80 L72 20 L112 58 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M184 80 L168 20 L128 58 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M70 66 L78 36 L96 54 Z" fill="${i}"/><path d="M170 66 L162 36 L144 54 Z" fill="${i}"/>`,
  // tall alert
  (f, i) => `<path d="M60 78 L66 14 L106 56 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M180 78 L174 14 L134 56 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M70 64 L74 32 L92 52 Z" fill="${i}"/><path d="M170 64 L166 32 L148 52 Z" fill="${i}"/>`,
  // wide-set, lower
  (f, i) => `<path d="M46 82 L58 26 L100 62 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M194 82 L182 26 L140 62 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M60 68 L66 40 L86 58 Z" fill="${i}"/><path d="M180 68 L174 40 L154 58 Z" fill="${i}"/>`,
  // rounded kitten tips
  (f, i) => `<path d="M58 80 C60 40 66 22 76 24 C90 30 104 46 112 58 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M182 80 C180 40 174 22 164 24 C150 30 136 46 128 58 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M70 66 C72 46 76 36 82 38 C90 44 94 52 98 56 Z" fill="${i}"/><path d="M170 66 C168 46 164 36 158 38 C150 44 146 52 142 56 Z" fill="${i}"/>`,
  // tufted (lynx tufts)
  (f, i) => `<path d="M56 80 L72 20 L112 58 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M184 80 L168 20 L128 58 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M70 66 L78 36 L96 54 Z" fill="${i}"/><path d="M170 66 L162 36 L144 54 Z" fill="${i}"/><g stroke="${S}" stroke-width="3" stroke-linecap="round"><path d="M72 20 l-4 -12 M72 20 l3 -12 M168 20 l4 -12 M168 20 l-3 -12"/></g>`,
  // notched / battle-worn (left ear torn)
  (f, i) => `<path d="M56 80 L66 40 L72 54 L80 34 L112 58 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M184 80 L168 20 L128 58 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M72 66 L80 42 L96 54 Z" fill="${i}"/><path d="M170 66 L162 36 L144 54 Z" fill="${i}"/>`,
  // folded / airplane (tips bent outward)
  (f, i) => `<path d="M56 78 L74 34 L112 58 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M184 78 L166 34 L128 58 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M74 34 L54 30 L64 46 Z" fill="${f}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M166 34 L186 30 L176 46 Z" fill="${f}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M72 62 L80 44 L96 56 Z" fill="${i}"/><path d="M168 62 L160 44 L144 56 Z" fill="${i}"/>`,
  // one up, one folded
  (f, i) => `<path d="M56 80 L72 20 L112 58 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M70 66 L78 36 L96 54 Z" fill="${i}"/><path d="M184 78 L166 34 L128 58 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M166 34 L186 30 L176 46 Z" fill="${f}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M168 62 L160 44 L144 56 Z" fill="${i}"/>`,
  // big kitten (large, wide)
  (f, i) => `<path d="M48 82 L64 18 L114 60 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M192 82 L176 18 L126 60 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M64 66 L72 34 L96 56 Z" fill="${i}"/><path d="M176 66 L168 34 L144 56 Z" fill="${i}"/>`,
];

// PATTERN — fur markings on the face. Takes (mark). Drawn under the features.
const PATTERN = [
  // solid
  () => '',
  // classic tabby — forehead stripes + cheek stripes
  (m) => `<g fill="${m}" opacity="0.42"><path d="M120 52 C116 70 116 88 120 102 C124 88 124 70 120 52 Z"/><path d="M104 58 C101 72 103 86 108 96 C106 82 106 70 110 58 Z"/><path d="M136 58 C139 72 137 86 132 96 C134 82 134 70 130 58 Z"/><path d="M88 72 C84 82 86 94 94 102 C90 92 90 82 94 74 Z"/><path d="M152 72 C156 82 154 94 146 102 C150 92 150 82 146 74 Z"/></g><g stroke="${m}" stroke-width="4" stroke-linecap="round" opacity="0.4" fill="none"><path d="M60 150 q16 -2 24 3"/><path d="M58 160 q16 -1 26 4"/><path d="M180 150 q-16 -2 -24 3"/><path d="M182 160 q-16 -1 -26 4"/></g>`,
  // tuxedo — white muzzle + chin + chest bib
  () => `<path d="M120 150 C104 150 98 166 102 180 C99 190 104 198 112 200 L128 200 C136 198 141 190 138 180 C142 166 136 150 120 150 Z" fill="#f8f5ef" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // calico — ginger + dark patches
  () => `<path d="M66 58 C86 52 102 62 96 84 C80 94 64 90 60 74 Z" fill="#e0842e" opacity="0.78"/><path d="M150 58 C168 56 182 66 176 84 C162 92 150 86 148 74 Z" fill="#3a352f" opacity="0.7"/><path d="M150 150 C170 146 184 158 178 178 C162 188 148 182 146 166 Z" fill="#3a352f" opacity="0.68"/>`,
  // point coloring (siamese) — darker mask + muzzle
  (m) => `<g fill="${m}" opacity="0.3"><ellipse cx="120" cy="170" rx="34" ry="24"/><ellipse cx="120" cy="60" rx="26" ry="15"/></g>`,
  // spots
  (m) => `<g fill="${m}" opacity="0.5"><circle cx="80" cy="84" r="6"/><circle cx="160" cy="84" r="6"/><circle cx="70" cy="120" r="6"/><circle cx="170" cy="120" r="6"/><circle cx="92" cy="158" r="5.5"/><circle cx="148" cy="158" r="5.5"/><circle cx="120" cy="182" r="6"/></g>`,
  // bold tabby "M" on the forehead
  (m) => `<path d="M92 98 L100 60 L112 84 L120 62 L128 84 L140 60 L148 98" fill="none" stroke="${m}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity="0.5"/>`,
  // white blaze down the face + chest
  () => `<path d="M120 48 C112 80 112 118 116 150 L124 150 C128 118 128 80 120 48 Z" fill="#f8f5ef" opacity="0.92" stroke="${S}" stroke-width="2"/><path d="M120 178 C108 178 102 190 106 200 L134 200 C138 190 132 178 120 178 Z" fill="#f8f5ef" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
];

// NOSE — always a little pink triangle, with variants. Philtrum drops to the mouth.
const NOSE = [
  () => `<path d="M112 143 L128 143 L120 153 Z" fill="${INNER}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M120 153 v8" fill="none" stroke="${S}" stroke-width="2.5"/>`,
  () => `<path d="M120 146 C116 140 108 141 108 147 C108 152 116 156 120 160 C124 156 132 152 132 147 C132 141 124 140 120 146 Z" fill="${INNER}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  () => `<path d="M113 144 L127 144 L120 152 Z" fill="${INNER}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  () => `<path d="M115 145 L125 145 L120 152 Z" fill="${INNER}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M120 152 v7" fill="none" stroke="${S}" stroke-width="2.5"/>`,
];

// WHISKERS
const WHISKERS = [
  () => '',
  () => `<g stroke="${S}" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.8"><path d="M88 150 L54 144"/><path d="M88 157 L52 157"/><path d="M88 164 L54 170"/><path d="M152 150 L186 144"/><path d="M152 157 L188 157"/><path d="M152 164 L186 170"/></g>`,
  () => `<g fill="${S}"><circle cx="98" cy="152" r="1.6"/><circle cx="94" cy="158" r="1.6"/><circle cx="102" cy="158" r="1.6"/><circle cx="142" cy="152" r="1.6"/><circle cx="146" cy="158" r="1.6"/><circle cx="138" cy="158" r="1.6"/></g><g stroke="${S}" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.75"><path d="M90 154 L60 150"/><path d="M90 161 L60 166"/><path d="M150 154 L180 150"/><path d="M150 161 L180 166"/></g>`,
];

// MOUTH — avataaars-grade set. Takes (fur) for the puffed-cheek eating variant.
// Includes :3 (theme), blep tongue, hairball vomit, yowl/scream.
const MOUTH = [
  // :3 cat mouth (theme)
  () => `<path d="M104 162 Q113 171 120 162 Q127 171 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
  // small smile
  () => `<path d="M108 163 Q120 174 132 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big happy open (panting-ish)
  () => `<path d="M104 160 Q120 168 136 160 Q134 182 120 184 Q106 182 104 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 178 Q120 172 132 178 Q120 184 108 178 Z" fill="#e5738a"/>`,
  // blep — tongue sticking out
  () => `<path d="M104 161 Q120 172 136 161" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M113 166 C112 182 128 182 127 166 Q120 171 113 166 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // grimace — teeth grid
  () => `<rect x="98" y="157" width="44" height="18" rx="7" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M110 157 v18 M120 157 v18 M130 157 v18" stroke="${S}" stroke-width="2"/><path d="M98 166 h44" stroke="${S}" stroke-width="2"/>`,
  // eating / chewing — puffed cheeks (takes fur)
  (f) => `<circle cx="94" cy="161" r="13" fill="${f}" stroke="${S}" stroke-width="3.5"/><circle cx="146" cy="161" r="13" fill="${f}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sad frown
  () => `<path d="M104 173 Q120 159 136 173" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M106 166 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy line
  () => `<path d="M102 166 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // hairball vomit — green stream + a fuzzy hairball (PEAK)
  () => `<path d="M104 158 Q120 150 136 158 Q136 172 120 176 Q104 172 104 158 Z" fill="#7a2233" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M110 165 C107 178 106 190 109 199 Q120 207 131 199 C134 190 133 178 130 165 Q120 172 110 165 Z" fill="#8fce4a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="115" cy="186" rx="2.6" ry="3.4" fill="#6fae37"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#6fae37"/>` +
    `<ellipse cx="120" cy="201" rx="8" ry="5.5" fill="#8a6a3a" stroke="${S}" stroke-width="2"/><path d="M113 200 l-3 3 M120 196 v-3 M127 200 l3 3" stroke="${S}" stroke-width="1.5" stroke-linecap="round"/>`,
  // yowl / scream — huge dark open mouth
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 174 132 184 Q120 190 108 184 Z" fill="#e5738a"/>`,
];

const BLUSH = [
  () => '',
  () => '',
  () => `<ellipse cx="80" cy="150" rx="10" ry="5.5" fill="#ff9aa2" opacity="0.6"/><ellipse cx="160" cy="150" rx="10" ry="5.5" fill="#ff9aa2" opacity="0.6"/>`,
];

// COLLAR — around the neck (~y196). SINGLE silhouette (hat rule).
const COLLAR = [
  () => '',
  () => '',
  // collar with a bell
  () => `<path d="M74 196 Q120 214 166 196" fill="none" stroke="#d64545" stroke-width="9" stroke-linecap="round"/><circle cx="120" cy="210" r="6.5" fill="#f2c14e" stroke="${S}" stroke-width="2.5"/><path d="M120 205 v10" stroke="${S}" stroke-width="1.5"/><circle cx="120" cy="211" r="1.7" fill="${S}"/>`,
  // bow tie
  () => `<g transform="translate(120 200)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M0 0 L-20 -11 L-20 11 Z" fill="#e0507a"/><path d="M0 0 L20 -11 L20 11 Z" fill="#e0507a"/><rect x="-5" y="-7" width="10" height="14" rx="3" fill="#c53f66"/></g>`,
  // bandana knotted at the neck
  () => `<path d="M80 195 Q120 210 160 195 L140 214 L120 224 L100 214 Z" fill="#4f9dd8" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><g fill="#fff" opacity="0.65"><circle cx="110" cy="204" r="2.5"/><circle cx="122" cy="209" r="2.5"/><circle cx="132" cy="204" r="2.5"/></g>`,
];

// TOPPER — small toppers on the fur head / props by the corner. Mostly none.
const TOPPER = [
  () => '',
  () => '',
  // tiny crown
  () => `<g transform="translate(120 46)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M-20 8 L-20 -8 L-10 0 L0 -13 L10 0 L20 -8 L20 8 Z" fill="#f2c14e"/><circle cx="0" cy="-13" r="2.6" fill="#e0507a"/><circle cx="-20" cy="-8" r="2.2" fill="#e0507a"/><circle cx="20" cy="-8" r="2.2" fill="#e0507a"/></g>`,
  // party hat (single cone, hat rule)
  () => `<path d="M120 4 L103 46 L137 46 Z" fill="#e0507a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="120" cy="4" r="4.5" fill="#f2c14e" stroke="${S}" stroke-width="2"/><g fill="#f2c14e"><circle cx="112" cy="30" r="2.6"/><circle cx="124" cy="22" r="2.6"/><circle cx="128" cy="38" r="2.6"/></g>`,
  // a fish (favourite snack) by the corner
  () => `<g transform="translate(192 194) rotate(-18)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M-18 0 C-8 -11 10 -11 20 0 C10 11 -8 11 -18 0 Z" fill="#8fb8d8"/><path d="M20 0 L32 -9 L32 9 Z" fill="#8fb8d8"/><circle cx="-10" cy="-2" r="1.8" fill="${S}"/></g>`,
  // a ball of yarn by the corner
  () => `<g transform="translate(48 200)" stroke="${S}" stroke-width="2.5"><circle cx="0" cy="0" r="15" fill="#e0507a"/><g fill="none" stroke-width="2"><path d="M-15 -2 Q0 -10 15 -2"/><path d="M-2 -15 Q8 0 -2 15"/><path d="M-11 -11 Q2 0 11 11"/><path d="M-13 5 Q0 12 13 4"/></g></g>`,
];

const CATS = { bg: BG, fur: FUR, patternColor: MARK, ears: EARS, pattern: PATTERN, eyes: EYES, nose: NOSE, whiskers: WHISKERS, mouth: MOUTH, blush: BLUSH, collar: COLLAR, topper: TOPPER };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const fur = p('fur');
  const mark = p('patternColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    head(fur),
    p('pattern')(mark),
    p('blush')(),
    p('whiskers')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(fur),
    p('collar')(),
    p('ears')(fur, INNER),
    p('topper')(),
  ];
  return svgDoc(options.size, layers);
}
