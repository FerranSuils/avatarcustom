/*!
 * "koala" — seed-composed 2D avatar style. Flat, bold-outline CUTE KOALAS,
 * front-facing. Authored on the shared template (viewBox 0 0 240 240, face at
 * cx=120) so every combo lines up: small beady eyes cy≈122 (cx 90/150), the big
 * black leathery NOSE centered ~y148 (the koala signature), a small mouth ~y180
 * on a white chin, and HUGE fluffy round EARS on top. Signatures: giant fluffy
 * ears (several fluff styles), the iconic oval nose (several), sleepy half-lidded
 * eyes, white chin/cheek fluff. Plus avataaars-grade expressions (munching
 * eucalyptus, yawn, hearts, dizzy, vomit…). Add entries to any array for more.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('koala');
const S = '#33302e';
const W = 4;
const NOSEC = '#3a3531'; // leathery near-black nose
const PINK = '#e7b3b7';  // inner-ear pink

// 10 grey/taupe fur tones — grey, silver, slate, taupe, brown-grey, blue-grey…
const FUR = ['#9aa1a8', '#b3b9bf', '#8a9096', '#a79f96', '#9a8f86', '#8f9aa3', '#c2c7cc', '#7e858c', '#ab9d92', '#b8b0a6'];
// 13 backgrounds — eucalyptus green, dusty blue, cream, dawn, gum-leaf sage…
const BG = ['#dfeadd', '#d6e3ee', '#f3ecdd', '#ffe6d2', '#dde8dc', '#dbeafe', '#d1fae5', '#efe3f6', '#e6e3dd', '#fce7f0', '#f7eece', '#cfe8e4', '#e3f0e0'];

// Shared head oval (fur-colored face). Ears + fluff layer on top / around.
const head = (fur) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${fur}" stroke="${S}" stroke-width="${W}"/>`;

// Scalloped (cloud/fluff) closed path — the koala's fluffy signature.
const scallop = (cx, cy, r, n) => {
  let d = '';
  for (let k = 0; k <= n; k++) {
    const a = (k / n) * Math.PI * 2 - Math.PI / 2;
    const x = cx + Math.cos(a) * r, y = cy + Math.sin(a) * r;
    if (k === 0) { d = `M${x.toFixed(1)} ${y.toFixed(1)}`; continue; }
    const am = ((k - 0.5) / n) * Math.PI * 2 - Math.PI / 2;
    const mx = cx + Math.cos(am) * r * 1.32, my = cy + Math.sin(am) * r * 1.32;
    d += ` Q${mx.toFixed(1)} ${my.toFixed(1)} ${x.toFixed(1)} ${y.toFixed(1)}`;
  }
  return d + ' Z';
};

// White chin/chest fluff + fluffy cheek tufts (fixed, the koala's soft face).
const fluff = () =>
  `<path d="${scallop(72, 150, 20, 9)}" fill="#f6f2ea"/>` +
  `<path d="${scallop(168, 150, 20, 9)}" fill="#f6f2ea"/>` +
  `<path d="M120 170 C102 170 92 186 96 199 C100 210 112 214 120 214 C128 214 140 210 144 199 C148 186 138 170 120 170 Z" fill="#f6f2ea" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;

// --- expression building blocks (shared eye anchors: cy 122, cx 90 / 150) ---
const eye = (cx) =>
  `<circle cx="${cx}" cy="122" r="9" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx}" cy="123" r="5" fill="${S}"/><circle cx="${cx - 2.5}" cy="119" r="1.8" fill="#fff"/>`;
const heart = (cx, cy) =>
  `<path d="M${cx} ${cy + 8} C${cx - 10} ${cy + 1} ${cx - 9} ${cy - 8} ${cx - 4} ${cy - 8} ` +
  `C${cx - 1.8} ${cy - 8} ${cx - 0.4} ${cy - 6} ${cx} ${cy - 4} C${cx + 0.4} ${cy - 6} ${cx + 1.8} ${cy - 8} ${cx + 4} ${cy - 8} ` +
  `C${cx + 9} ${cy - 8} ${cx + 10} ${cy + 1} ${cx} ${cy + 8} Z" fill="#e8476b" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const xeye = (cx, cy) =>
  `<path d="M${cx - 7} ${cy - 7} L${cx + 7} ${cy + 7} M${cx + 7} ${cy - 7} L${cx - 7} ${cy + 7}" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`;
const tear = (cx) =>
  `<path d="M${cx} 134 C${cx - 4} 144 ${cx - 4} 151 ${cx} 153 C${cx + 4} 151 ${cx + 4} 144 ${cx} 134 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;

// EYES — avataaars-grade set incl. VERY sleepy half-lids (theme), hearts, dizzy,
// crying, wink, squint-happy, surprised, closed-content, side-glance.
const EYES = [
  // round beady open
  () => eye(90) + eye(150),
  // sleepy half-lidded (theme) — droopy lids + lower lashes
  () => `<path d="M81 120 Q90 126 99 120" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M83 124 q7 2.5 14 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><path d="M141 120 Q150 126 159 120" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M143 124 q7 2.5 14 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  // hearts
  () => heart(90, 122) + heart(150, 122),
  // dizzy X-X
  () => xeye(90, 122) + xeye(150, 122),
  // crying
  () => eye(90) + eye(150) + tear(84) + tear(156),
  // wink (left closed)
  () => `<path d="M81 122 q9 7 18 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eye(150),
  // squint-happy (upward arcs)
  () => `<path d="M81 125 Q90 116 99 125" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M141 125 Q150 116 159 125" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  () => `<circle cx="90" cy="122" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="90" cy="123" r="5" fill="${S}"/><circle cx="150" cy="122" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="150" cy="123" r="5" fill="${S}"/>`,
  // closed content (downward arcs)
  () => `<path d="M81 119 Q90 128 99 119" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M141 119 Q150 128 159 119" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side glance
  () => `<circle cx="90" cy="122" r="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="93" cy="123" r="4.5" fill="${S}"/><circle cx="150" cy="122" r="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="153" cy="123" r="4.5" fill="${S}"/>`,
];

// NOSE — the iconic big black leathery oval, the koala signature. Always present.
const shine = (cx, cy) => `<ellipse cx="${cx}" cy="${cy}" rx="4" ry="3" fill="#ffffff" opacity="0.28"/>`;
const NOSE = [
  // classic big oval
  () => `<ellipse cx="120" cy="147" rx="17" ry="24" fill="${NOSEC}" stroke="${S}" stroke-width="${W}"/>${shine(112, 135)}`,
  // wide rounded oval
  () => `<ellipse cx="120" cy="149" rx="18" ry="21" fill="${NOSEC}" stroke="${S}" stroke-width="${W}"/>${shine(112, 139)}`,
  // tall oval
  () => `<ellipse cx="120" cy="147" rx="15" ry="26" fill="${NOSEC}" stroke="${S}" stroke-width="${W}"/>${shine(113, 133)}`,
  // spade — rounded top, tapered bottom
  () => `<path d="M120 124 C104 124 102 140 104 150 C106 162 114 170 120 172 C126 170 134 162 136 150 C138 140 136 124 120 124 Z" fill="${NOSEC}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>${shine(112, 136)}`,
  // oval with visible nostrils
  () => `<ellipse cx="120" cy="147" rx="17" ry="23" fill="${NOSEC}" stroke="${S}" stroke-width="${W}"/><ellipse cx="112" cy="150" rx="2.6" ry="4" fill="#1c1a18"/><ellipse cx="128" cy="150" rx="2.6" ry="4" fill="#1c1a18"/>${shine(112, 134)}`,
  // bumpy leathery with a big shine
  () => `<path d="M120 124 C103 124 101 138 104 150 C106 164 115 171 120 171 C125 171 134 164 136 150 C139 138 137 124 120 124 Z" fill="${NOSEC}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><ellipse cx="113" cy="136" rx="6" ry="4" fill="#ffffff" opacity="0.3"/><circle cx="128" cy="140" r="1.6" fill="#ffffff" opacity="0.22"/>`,
  // soft rounded-square
  () => `<rect x="102" y="126" width="36" height="44" rx="18" fill="${NOSEC}" stroke="${S}" stroke-width="${W}"/>${shine(112, 137)}`,
];

// MOUTH — avataaars-grade set (small, below the nose). Takes (fur) for the
// puffed-cheek eating variant. Includes munching eucalyptus & yawn (themes).
const MOUTH = [
  // tiny smile
  () => `<path d="M110 180 Q120 187 130 180" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  // munching eucalyptus (theme) — chewing a gum-leaf sprig
  () => `<path d="M110 181 q10 6 20 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>` +
    `<g transform="translate(128 178) rotate(14)" stroke="${S}" stroke-width="2" stroke-linejoin="round"><path d="M0 0 L44 -4" fill="none" stroke-width="2.5"/><g fill="#7cbf6a"><ellipse cx="12" cy="-5" rx="7" ry="4"/><ellipse cx="26" cy="-7" rx="7" ry="4"/><ellipse cx="39" cy="-9" rx="6" ry="3.5"/></g></g>`,
  // big happy open
  () => `<path d="M106 178 Q120 184 134 178 Q132 196 120 197 Q108 196 106 178 Z" fill="#a5283b" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><path d="M110 192 Q120 187 130 192 Q120 197 110 192 Z" fill="#e5738a"/>`,
  // content wide smile
  () => `<path d="M104 179 Q120 190 136 179" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  // grimace — small teeth grid
  () => `<rect x="104" y="177" width="32" height="14" rx="5" fill="#fff" stroke="${S}" stroke-width="3"/><path d="M114 177 v14 M124 177 v14" stroke="${S}" stroke-width="1.8"/><path d="M104 184 h32" stroke="${S}" stroke-width="1.8"/>`,
  // blep — little tongue out
  () => `<path d="M108 179 q12 6 24 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M116 183 C115 195 125 195 124 183 Q120 187 116 183 Z" fill="#e5738a" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // eating / chewing — puffed cheeks (takes fur)
  (f) => `<circle cx="98" cy="180" r="11" fill="${f}" stroke="${S}" stroke-width="3.5"/><circle cx="142" cy="180" r="11" fill="${f}" stroke="${S}" stroke-width="3.5"/><path d="M108 184 q6 5 12 0 q6 5 12 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  // sad frown
  () => `<path d="M108 189 Q120 178 132 189" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M108 183 h24" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  // disbelief wavy line
  () => `<path d="M106 183 q5 -6 10 0 t10 0 t10 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  // vomit — green stream over the chin
  () => `<path d="M108 176 Q120 170 132 176 Q132 187 120 190 Q108 187 108 176 Z" fill="#7a2233" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M112 183 C110 194 109 203 112 210 Q120 216 128 210 C131 203 130 194 128 183 Q120 189 112 183 Z" fill="#8fce4a" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="116" cy="199" rx="2.2" ry="3" fill="#6fae37"/>`,
  // yawn (sleepy theme) — big oval sleepy open mouth
  () => `<ellipse cx="120" cy="184" rx="13" ry="16" fill="#7a1f2b" stroke="${S}" stroke-width="3.5"/><path d="M111 192 Q120 186 129 192 Q120 198 111 192 Z" fill="#e5738a"/>`,
];

const BLUSH = [
  () => '',
  () => '',
  () => `<ellipse cx="82" cy="152" rx="9" ry="5" fill="#ff9aa2" opacity="0.5"/><ellipse cx="158" cy="152" rx="9" ry="5" fill="#ff9aa2" opacity="0.5"/>`,
];

// EARS — HUGE fluffy round ears (the koala signature), several fluff styles.
// Layered on top of the head's upper corners. Takes (fur).
const earFluff = (cx, cy, r, n, fur) =>
  `<path d="${scallop(cx, cy, r, n)}" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<path d="${scallop(cx, cy, r * 0.6, Math.max(7, n - 1))}" fill="#f2ede2"/>` +
  `<circle cx="${cx}" cy="${cy}" r="${(r * 0.24).toFixed(1)}" fill="${PINK}"/>`;
const EARS = [
  // classic big fluff
  (f) => earFluff(62, 68, 29, 11, f) + earFluff(178, 68, 29, 11, f),
  // extra shaggy
  (f) => earFluff(60, 66, 30, 15, f) + earFluff(180, 66, 30, 15, f),
  // tall fluff
  (f) => earFluff(62, 62, 28, 10, f) + earFluff(178, 62, 28, 10, f),
  // wide fluff
  (f) => earFluff(58, 70, 32, 12, f) + earFluff(182, 70, 32, 12, f),
  // small neat fluff
  (f) => earFluff(66, 68, 25, 9, f) + earFluff(174, 68, 25, 9, f),
  // huge fluff
  (f) => earFluff(60, 68, 33, 13, f) + earFluff(180, 68, 33, 13, f),
  // tilted-out fluff
  (f) => `<g transform="rotate(-12 62 68)">${earFluff(62, 68, 29, 12, f)}</g><g transform="rotate(12 178 68)">${earFluff(178, 68, 29, 12, f)}</g>`,
  // wispy fine fluff
  (f) => earFluff(62, 66, 29, 18, f) + earFluff(178, 66, 29, 18, f),
];

// COLLAR — around the lower head (~y200). SINGLE silhouette. Mostly none.
const COLLAR = [
  () => '',
  () => '',
  // cozy scarf with a hanging end
  () => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M80 199 Q120 216 160 199 L165 210 Q120 228 75 210 Z" fill="#7a9e7e"/><path d="M148 212 L160 240 L180 240 L166 208 Z" fill="#7a9e7e"/></g>`,
  // bandana knotted at the neck
  () => `<path d="M82 201 Q120 214 158 201 L148 220 L120 228 L102 220 Z" fill="#5b8bd0" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><g fill="#fff" opacity="0.7"><circle cx="110" cy="211" r="2.3"/><circle cx="122" cy="215" r="2.3"/><circle cx="132" cy="211" r="2.3"/></g>`,
];

// TOPPER — hats/crowns/flowers on top (between the ears). SINGLE silhouette.
const TOPPER = [
  () => '',
  () => '',
  // tiny hat (single round-crown bowler, hat rule)
  () => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M98 44 Q98 24 120 24 Q142 24 142 44 Z" fill="#6b5545"/><path d="M86 46 Q120 36 154 46 Q120 54 86 46 Z" fill="#6b5545"/></g>`,
  // eucalyptus / gum-leaf crown
  () => `<g transform="translate(120 40)" stroke="${S}" stroke-width="2" stroke-linejoin="round"><g fill="#7cbf6a">${[-34, -18, 0, 18, 34].map((x, k) => `<ellipse cx="${x}" cy="${-2 - (2 - Math.abs(k - 2)) * 3}" rx="8" ry="4.5" transform="rotate(${x * 0.8} ${x} 0)"/>`).join('')}</g><path d="M-36 2 Q0 -6 36 2" fill="none" stroke-width="2.5"/></g>`,
  // gum blossom flower tucked by the ear
  () => `<g transform="translate(150 46)" stroke="${S}" stroke-width="1.5"><circle cx="0" cy="0" r="7" fill="#f6a6c4"/><g stroke="#e0507a" stroke-width="1.5">${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<path d="M0 0 L${(Math.cos(a * Math.PI / 180) * 10).toFixed(1)} ${(Math.sin(a * Math.PI / 180) * 10).toFixed(1)}"/>`).join('')}</g><circle cx="0" cy="0" r="3" fill="#f2c14e"/></g>`,
  // tiny beanie
  () => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M92 46 Q92 22 120 22 Q148 22 148 46 Z" fill="#c98bb8"/><rect x="90" y="42" width="60" height="9" rx="4" fill="#c98bb8"/><circle cx="120" cy="20" r="5" fill="#f6f2ea"/></g>`,
];

// ACCESSORY — koala props (eucalyptus, branch, joey). Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  // eucalyptus sprig held up at the side
  () => `<g transform="translate(180 150) rotate(-20)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M0 40 L-4 -40" fill="none"/><g fill="#8ccf78">${[[-10, 8], [10, -4], [-12, -18], [8, -30]].map(([dx, dy]) => `<ellipse cx="${dx}" cy="${dy}" rx="9" ry="5" transform="rotate(${dx * 2} ${dx} ${dy})"/>`).join('')}</g></g>`,
  // gum-leaf branch perch across the bottom corner
  () => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M150 236 Q186 224 208 196" fill="none" stroke="#8a6a4a" stroke-width="6"/><g fill="#7cbf6a"><ellipse cx="176" cy="214" rx="10" ry="5" transform="rotate(-30 176 214)"/><ellipse cx="196" cy="206" rx="9" ry="4.5" transform="rotate(-40 196 206)"/></g></g>`,
  // baby joey peeking from the bottom corner
  () => `<g transform="translate(48 210)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><circle cx="-14" cy="-2" r="9" fill="#9aa1a8"/><circle cx="14" cy="-2" r="9" fill="#9aa1a8"/><path d="M-20 6 C-20 -12 20 -12 20 6 Z" fill="#a8afb5"/><ellipse cx="0" cy="-2" rx="6" ry="8" fill="${NOSEC}"/><circle cx="-9" cy="-6" r="2.4" fill="${S}"/><circle cx="9" cy="-6" r="2.4" fill="${S}"/></g>`,
  // single gum blossom sprig at the shoulder
  () => `<g transform="translate(50 198)" stroke="${S}" stroke-width="2"><circle cx="0" cy="0" r="9" fill="#f0a6c8"/><g stroke="#e0507a" stroke-width="1.5">${[0, 40, 80, 120, 160, 200, 240, 280, 320].map((a) => `<path d="M0 0 L${(Math.cos(a * Math.PI / 180) * 13).toFixed(1)} ${(Math.sin(a * Math.PI / 180) * 13).toFixed(1)}"/>`).join('')}</g><circle cx="0" cy="0" r="4" fill="#f2c14e"/></g>`,
];

const CATS = { bg: BG, fur: FUR, eyes: EYES, nose: NOSE, mouth: MOUTH, blush: BLUSH, ears: EARS, collar: COLLAR, topper: TOPPER, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const fur = p('fur');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    head(fur),
    fluff(),
    p('blush')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(fur),
    p('collar')(),
    p('ears')(fur),
    p('topper')(),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
