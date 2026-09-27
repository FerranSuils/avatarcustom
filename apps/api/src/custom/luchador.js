/*!
 * "luchador" — seed-composed 2D avatar style. Lucha libre wrestlers: the whole
 * head wears a vivid two-tone lucha mask that hugs the head like a second skin
 * (full cover — no hair), with bold accent shapes and skin-showing eye/mouth
 * openings so full avataaars-grade expressions always read through. All parts
 * authored on one template (viewBox 0 0 240 240, face at cx=120) so every
 * combination fits. Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('luchador');
const S = '#111';
const W = 4;

const SKIN = ['#ffdbb4', '#f8d3b0', '#eab188', '#d9a066', '#c68642', '#a86a3c', '#8d5524', '#7a4a2b', '#5c3a21', '#e8b98c', '#fcece2', '#b97a50'];
// Two-tone mask combos: [mask primary, accent trim].
const COMBO = [
  ['#c0392b', '#f5d76e'], // red / gold
  ['#2e5fa8', '#cfd6e0'], // blue / silver
  ['#1e8a4c', '#ffffff'], // green / white
  ['#1d1d24', '#d63031'], // black / red
  ['#6d28d9', '#f5d76e'], // purple / gold
  ['#0f9b8e', '#e84393'], // teal / magenta
  ['#b3282d', '#ffffff'], // crimson / white
  ['#1f2a5e', '#f2b632'], // navy / gold
  ['#d63384', '#40e0d0'], // magenta / cyan
  ['#e2711d', '#1d1d24'], // orange / black
  ['#0b6e3f', '#f5d76e'], // emerald / gold
  ['#f2f2f2', '#c0392b'], // white / red (the classic)
];
// Arena purples, ring-canvas tans, hot pink, electric blue, gold…
const BG = ['#7c3aed', '#5b21b6', '#e8d3a2', '#d9b98a', '#ff5fa2', '#e91e8c', '#2e86de', '#1e5fa8', '#f5c542', '#e8a020', '#20b2aa', '#2f2f3a', '#ff7043'];

// Reusable little shapes (translate/scale so stroke weight stays readable).
const STARP = 'M0 -10 L2.9 -3.4 L10 -3.4 L4.4 1.2 L6.2 8.1 L0 4.2 L-6.2 8.1 L-4.4 1.2 L-10 -3.4 L-2.9 -3.4 Z';
const star = (x, y, s, f) =>
  `<path d="${STARP}" transform="translate(${x} ${y}) scale(${s})" fill="${f}" stroke="${S}" stroke-width="${(2.5 / s).toFixed(2)}" stroke-linejoin="round"/>`;
const HEARTP = 'M0 6.5 C-7.5 0.5 -9 -6 -4.5 -8 C-1.8 -9.2 -0.3 -7 0 -5.5 C0.3 -7 1.8 -9.2 4.5 -8 C9 -6 7.5 0.5 0 6.5 Z';
const heart = (x, y, s, f) =>
  `<path d="${HEARTP}" transform="translate(${x} ${y}) scale(${s})" fill="${f}" stroke="${S}" stroke-width="${(2.5 / s).toFixed(2)}" stroke-linejoin="round"/>`;
const BOLTP = 'M2 -14 L-6 2 L-1 2 L-4 14 L7 -3 L1 -3 Z';
const bolt = (x, y, s, f) =>
  `<path d="${BOLTP}" transform="translate(${x} ${y}) scale(${s})" fill="${f}" stroke="${S}" stroke-width="${(2.5 / s).toFixed(2)}" stroke-linejoin="round"/>`;
// Mirror a fragment across the face axis (x=120).
const mirror = (frag) => `<g transform="translate(240 0) scale(-1 1)">${frag}</g>`;

const neck = (skin) =>
  `<path d="M104 194 L104 214 Q120 222 136 214 L136 194 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const shoulders = (skin) =>
  `<path d="M58 240 Q62 212 92 205 L148 205 Q178 212 182 240 Z" fill="${skin}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
// The mask wraps the ears too — same ear geometry as the shared face, mask-colored.
const earsM = (m) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${m}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${m}" stroke="${S}" stroke-width="${W}"/>`;
// The mask base: the shared head silhouette filled with the mask color, plus a
// chin-edge seam and a laced-back hint along the right edge.
const maskBase = (m) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${m}" stroke="${S}" stroke-width="${W}"/>` +
  `<path d="M86 190 Q120 208 154 190" fill="none" stroke="${S}" stroke-width="2.5" opacity="0.35"/>` +
  `<g stroke="${S}" stroke-width="2" opacity="0.45"><path d="M177 104 l7 7 M184 104 l-7 7 M179 124 l7 7 M186 124 l-7 7 M177 144 l7 7 M184 144 l-7 7"/></g>`;
// Eye + mouth openings: accent trim plates with skin windows punched through.
// Everything expressive is drawn inside these windows.
const openings = (skin, a) =>
  `<ellipse cx="98" cy="122" rx="19" ry="19" fill="${a}" stroke="${S}" stroke-width="3.5"/>` +
  `<ellipse cx="142" cy="122" rx="19" ry="19" fill="${a}" stroke="${S}" stroke-width="3.5"/>` +
  `<ellipse cx="98" cy="123" rx="15" ry="16" fill="${skin}" stroke="${S}" stroke-width="2.5"/>` +
  `<ellipse cx="142" cy="123" rx="15" ry="16" fill="${skin}" stroke="${S}" stroke-width="2.5"/>` +
  `<ellipse cx="120" cy="168" rx="28" ry="20" fill="${a}" stroke="${S}" stroke-width="3.5"/>` +
  `<ellipse cx="120" cy="168" rx="22" ry="15" fill="${skin}" stroke="${S}" stroke-width="2.5"/>`;

// CAPE — peeks out behind the shoulders (back layer). Mostly none.
const capeShape = (c) =>
  `<path d="M36 240 L48 168 Q120 146 192 168 L204 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<path d="M66 176 L58 240 M174 176 L182 240" stroke="${S}" stroke-width="2" opacity="0.3"/>`;
const CAPE = [
  () => '',
  () => '',
  (a) => capeShape(a),
  () => capeShape('#b3282d'),
  () => capeShape('#1f2430'),
];

// COLLAR — bare shoulders, singlet straps, cape clasp, singlet front. Takes (m, a).
const COLLAR = [
  () => '',
  () => '',
  // singlet straps
  (m) => `<path d="M86 240 L96 208 L112 214 L104 240 Z" fill="${m}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><path d="M154 240 L144 208 L128 214 L136 240 Z" fill="${m}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>`,
  // cape clasp band with a gold medallion
  (m, a) => `<path d="M94 214 Q120 226 146 214 L146 226 Q120 238 94 226 Z" fill="${a}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><circle cx="120" cy="225" r="7" fill="#f5d76e" stroke="${S}" stroke-width="2.5"/>`,
  // singlet front with a chest star
  (m, a) => `<path d="M76 240 L84 210 Q120 228 156 210 L164 240 Z" fill="${m}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` + star(120, 228, 1, a),
];

// MASK DESIGN — bold accent shapes over the mask. Takes (a, m). 11 designs.
const MASKDESIGN = [
  // two-tone crown panel
  (a) => `<path d="M58 98 C58 58 86 44 120 44 C154 44 182 58 182 98 C162 86 78 86 58 98 Z" fill="${a}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // flame eyes
  (a) => {
    const flame = `<path d="M76 118 C70 100 74 86 86 78 C84 90 90 94 94 88 C96 78 104 74 110 70 C106 82 110 88 114 92 C118 98 118 108 114 118 C102 110 88 110 76 118 Z" fill="${a}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
    return flame + mirror(flame);
  },
  // star crest + cheek mini-stars
  (a) => star(120, 76, 2.2, a) + star(76, 152, 0.9, a) + star(164, 152, 0.9, a),
  // lightning bolts
  (a) => bolt(120, 74, 1.6, a) + `<path d="${BOLTP}" transform="translate(84 152) scale(1.3)" fill="${a}" stroke="${S}" stroke-width="1.92" stroke-linejoin="round"/><path d="${BOLTP}" transform="translate(156 152) scale(-1.3 1.3)" fill="${a}" stroke="${S}" stroke-width="1.92" stroke-linejoin="round"/>`,
  // wing sweeps from the eyes to the temples
  (a) => {
    const wing = `<g fill="${a}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M80 118 Q58 116 54 102 L78 106 Z"/><path d="M80 108 Q60 98 56 82 L84 98 Z"/><path d="M86 100 Q74 84 76 68 L94 92 Z"/></g>`;
    return wing + mirror(wing);
  },
  // bold forehead cross
  (a) => `<path d="M113 52 h14 v18 h16 v14 h-16 v18 h-14 v-18 h-16 v-14 h16 Z" fill="${a}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // diamonds — forehead + cheeks
  (a) => `<g fill="${a}" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M120 52 L136 76 L120 100 L104 76 Z"/><path d="M78 140 L86 152 L78 164 L70 152 Z"/><path d="M162 140 L170 152 L162 164 L154 152 Z"/></g>`,
  // tri-stripe crown
  (a) => `<g fill="${a}" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M110 45 Q120 42 130 45 L130 96 Q120 101 110 96 Z"/><path d="M88 52 L100 48 L100 94 L88 96 Z"/><path d="M152 52 L140 48 L140 94 L152 96 Z"/></g>`,
  // sun rays around the crown
  (a) => `<g fill="${a}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round">${[-64, -32, 0, 32, 64].map((r) => `<path d="M116 72 L124 72 L120 46 Z" transform="rotate(${r} 120 105)"/>`).join('')}</g>`,
  // chevron V over the eyes (openings punch through it)
  (a) => `<path d="M74 74 L120 116 L166 74 L166 92 L120 134 L74 92 Z" fill="${a}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // forehead bullseye + temple dots
  (a, m) => `<circle cx="120" cy="76" r="17" fill="${a}" stroke="${S}" stroke-width="3"/><circle cx="120" cy="76" r="8" fill="${m}" stroke="${S}" stroke-width="2.5"/><circle cx="76" cy="88" r="5" fill="${a}" stroke="${S}" stroke-width="2.5"/><circle cx="164" cy="88" r="5" fill="${a}" stroke="${S}" stroke-width="2.5"/>`,
];

// BROWS — drawn inside the eye openings (y108–116, short spans).
const BROWS = [
  // soft arch
  () => `<path d="M88 113 q10 -6 20 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 112 q10 -5 20 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // flat
  () => `<path d="M88 112 h20" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 112 h20" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // angry (inner ends down)
  () => `<path d="M88 108 l20 6" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M152 108 l-20 6" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // worried (inner ends up)
  () => `<path d="M88 114 l20 -6" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M152 114 l-20 -6" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thick and bold
  () => `<path d="M87 112 h22" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M131 112 h22" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // raised high
  () => `<path d="M88 110 q10 -7 20 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 108 q10 -5 20 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

// EYES — full expression set drawn inside the openings (cx≈98/142, cy≈126).
const EYES = [
  // fierce determined (theme)
  () => `<path d="M87 119 L110 127 Q99 133 90 131 Q86 125 87 119 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="101" cy="127" r="4.2" fill="${S}"/><path d="M153 119 L130 127 Q141 133 150 131 Q154 125 153 119 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="139" cy="127" r="4.2" fill="${S}"/>`,
  // hearts
  () => heart(98, 126, 1.2, '#e0426a') + heart(142, 126, 1.2, '#e0426a'),
  // dizzy X-X
  () => `<path d="M89 118 L107 134 M107 118 L89 134" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><path d="M133 118 L151 134 M151 118 L133 134" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`,
  // crying tear
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="4.5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="4.5" fill="${S}"/><path d="M92 138 C87 148 88 155 92 155 C96 155 97 148 92 138 Z" fill="#4aa3df" stroke="${S}" stroke-width="2"/>`,
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="4.5" fill="${S}"/>`,
  // squint-happy
  () => `<path d="M88 128 Q98 117 108 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 128 Q142 117 152 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised-wide
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="128" r="3.6" fill="${S}"/><circle cx="95" cy="122" r="1.8" fill="#fff" stroke="${S}" stroke-width="1"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="128" r="3.6" fill="${S}"/><circle cx="139" cy="122" r="1.8" fill="#fff" stroke="${S}" stroke-width="1"/>`,
  // closed-content
  () => `<path d="M88 125 q10 7 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 125 q10 7 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side-glance
  () => `<ellipse cx="98" cy="126" rx="11" ry="8.5" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="4.2" fill="${S}"/><ellipse cx="142" cy="126" rx="11" ry="8.5" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="4.2" fill="${S}"/>`,
  // star-struck (theme)
  () => star(98, 126, 1.05, '#f5d76e') + star(142, 126, 1.05, '#f5d76e'),
];

// MOUTH — full expression set inside the mouth opening (the mask never hides it).
const MOUTH = [
  // smile
  () => `<path d="M106 163 Q120 177 134 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big open laugh
  () => `<path d="M104 159 Q120 165 136 159 Q134 181 120 183 Q106 181 104 159 Z" fill="#7d2231" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M105 160 h30" stroke="#fff" stroke-width="4"/>`,
  // serious line
  () => `<path d="M106 168 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sad frown
  () => `<path d="M106 173 Q120 159 134 173" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // grimace (teeth grid)
  () => `<rect x="103" y="160" width="34" height="14" rx="5" fill="#fff" stroke="${S}" stroke-width="3"/><path d="M112 160 v14 M120 160 v14 M128 160 v14" stroke="${S}" stroke-width="2"/><path d="M103 167 h34" stroke="${S}" stroke-width="2"/>`,
  // scream-open
  () => `<path d="M105 156 Q120 150 135 156 Q137 179 120 183 Q103 179 105 156 Z" fill="#5a1d24" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M107 157 Q120 153 133 157 L133 162 Q120 158 107 162 Z" fill="#fff" stroke="${S}" stroke-width="1.5"/><ellipse cx="120" cy="177" rx="7" ry="4" fill="#e5738a" stroke="${S}" stroke-width="2"/>`,
  // tongue-out
  () => `<path d="M104 161 Q120 175 136 161" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="123" cy="172" rx="7" ry="8" fill="#e5738a" stroke="${S}" stroke-width="3"/>`,
  // vomit — cartoonish green stream over the chin
  () => `<ellipse cx="120" cy="161" rx="12" ry="7" fill="#5a1d24" stroke="${S}" stroke-width="3.5"/><path d="M109 163 Q120 170 131 163 L129 199 Q120 206 111 199 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="116" cy="180" r="1.8" fill="#7cbf3f"/><circle cx="124" cy="189" r="1.8" fill="#7cbf3f"/><circle cx="112" cy="207" r="3.5" fill="#a8e05f" stroke="${S}" stroke-width="2"/><circle cx="127" cy="205" r="3" fill="#a8e05f" stroke="${S}" stroke-width="2"/>`,
  // eating / chewing (puffed cheek + crumbs)
  () => `<path d="M105 165 q8 7 15 1 q7 -6 15 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="137" cy="167" r="8" fill="none" stroke="${S}" stroke-width="2.5" opacity="0.45"/><circle cx="103" cy="176" r="1.7" fill="#b5651d"/><circle cx="99" cy="170" r="1.4" fill="#b5651d"/>`,
  // disbelief wavy
  () => `<path d="M103 168 q5.5 -6 11 0 q5.5 6 11 0 q5.5 -6 11 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // fierce gritted snarl (theme)
  () => `<path d="M102 162 L138 162 L132 175 L108 175 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M111 162 l2 13 M120 162 v13 M129 162 l-2 13" stroke="${S}" stroke-width="2"/><path d="M100 161 q-4 2 -5 6 M140 161 q4 2 5 6" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // cocky smirk (theme)
  () => `<path d="M105 168 q16 8 30 -3" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M133 161 l4 -3" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
];

// ACCESSORY — championship belt hint, cheek decals on the mask. Takes (a). Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  // championship belt hint along the bottom
  () => `<path d="M78 224 L162 224 L162 240 L78 240 Z" fill="#2b2b31" stroke="${S}" stroke-width="3"/><ellipse cx="120" cy="232" rx="17" ry="11" fill="#f5d76e" stroke="${S}" stroke-width="2.5"/><circle cx="120" cy="232" r="5" fill="#c9a24b" stroke="${S}" stroke-width="1.5"/><circle cx="94" cy="232" r="3.5" fill="#f5d76e" stroke="${S}" stroke-width="1.5"/><circle cx="146" cy="232" r="3.5" fill="#f5d76e" stroke="${S}" stroke-width="1.5"/>`,
  // small star decal on the mask cheek
  (a) => star(78, 156, 0.8, a),
  // small lightning decal on the mask cheek
  (a) => `<path d="${BOLTP}" transform="translate(162 154) scale(0.9)" fill="${a}" stroke="${S}" stroke-width="2.78" stroke-linejoin="round"/>`,
  () => '',
];

const CATS = { bg: BG, skin: SKIN, combo: COMBO, cape: CAPE, collar: COLLAR, maskDesign: MASKDESIGN, brows: BROWS, eyes: EYES, mouth: MOUTH, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const [mcol, acol] = p('combo');
  const bg = normColor(options.backgroundColor) || p('bg');
  // Back to front: cape, bare shoulders, ring gear, then the masked head with
  // its accent design, then the openings and the expression inside them.
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('cape')(acol),
    neck(skin),
    shoulders(skin),
    p('collar')(mcol, acol),
    earsM(mcol),
    maskBase(mcol),
    p('maskDesign')(acol, mcol),
    openings(skin, acol),
    p('brows')(),
    p('eyes')(),
    p('mouth')(),
    p('accessory')(acol),
  ];
  return svgDoc(options.size, layers);
}
