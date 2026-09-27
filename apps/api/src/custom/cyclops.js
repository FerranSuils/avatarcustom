/*!
 * "cyclops" — seed-composed 2D avatar style. Friendly, fun one-eyed monsters.
 * All parts authored on one template (viewBox 0 0 240 240, face at cx=120)
 * with a SINGLE large central eye at cx=120 cy=124. Add array entries for variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('cyclops');
const S = '#20182e';
const W = 4;

// Bright, playful monster skins + candy backgrounds.
const SKIN = ['#7ac74f', '#8e6bd4', '#2fb8a8', '#f5993d', '#4bb4e6', '#ff7aa2', '#a8d84a', '#e2604f', '#5fc9a0', '#c77dff', '#f4c542', '#5ad2f0'];
const BG = ['#dcfce7', '#f3e8ff', '#cffafe', '#ffe4e6', '#e0f2fe', '#ffedd5', '#fef9c3', '#ede9fe', '#d1fae5', '#fae8ff', '#e0e7ff', '#ffe8d6', '#fee2e2'];

// Tonal accents (horns, spots, warts) stay in-family with the skin colour.
const clamp = (x) => Math.max(0, Math.min(255, Math.round(x)));
const shade = (hex, f) => {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  if (f <= 1) { r *= f; g *= f; b *= f; }
  else { const t = f - 1; r += (255 - r) * t; g += (255 - g) * t; b += (255 - b) * t; }
  return `#${((1 << 24) | (clamp(r) << 16) | (clamp(g) << 8) | clamp(b)).toString(16).slice(1)}`;
};

// Mirror a left-side fragment across x=120 so pairs stay perfectly symmetric.
const pair = (m) => `${m}<g transform="translate(240 0) scale(-1 1)">${m}</g>`;

const head = (c) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;

// Little rounded ears / none. Drawn behind the head.
const EARS = [
  () => '',
  () => '',
  (c) => pair(`<ellipse cx="52" cy="132" rx="13" ry="16" fill="${c}" stroke="${S}" stroke-width="${W}"/>`),
  (c) => pair(`<path d="M40 112 L60 150 L74 122 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`),
  (c) => pair(`<circle cx="50" cy="122" r="12" fill="${c}" stroke="${S}" stroke-width="${W}"/>`),
];

// Skin spots / warts (tonal, in-family). Kept off the central eye zone.
const SPOTS = [
  () => '',
  () => '',
  (c) => `<g fill="${shade(c, 0.8)}" stroke="${S}" stroke-width="2"><circle cx="80" cy="150" r="6"/><circle cx="160" cy="150" r="5"/><circle cx="150" cy="92" r="4"/></g>`,
  (c) => `<g fill="${shade(c, 0.82)}"><circle cx="78" cy="96" r="4"/><circle cx="88" cy="104" r="3"/><circle cx="162" cy="96" r="4"/><circle cx="152" cy="104" r="3"/></g>`,
  (c) => `<g fill="${shade(c, 0.78)}" stroke="${S}" stroke-width="2"><ellipse cx="76" cy="150" rx="11" ry="8"/><ellipse cx="166" cy="146" rx="9" ry="7"/></g>`,
];

// Cheek blush.
const CHEEKS = [
  () => '',
  () => '',
  () => `<ellipse cx="80" cy="156" rx="11" ry="6" fill="#ff8fa3" opacity="0.55"/><ellipse cx="160" cy="156" rx="11" ry="6" fill="#ff8fa3" opacity="0.55"/>`,
];

// One big central brow, sitting just above the eye (~y98).
const BROWS = [
  // flat bar
  () => `<path d="M92 100 h56" fill="none" stroke="${S}" stroke-width="7" stroke-linecap="round"/>`,
  // angry V (dips at centre)
  () => `<path d="M92 94 L120 106 L148 94" fill="none" stroke="${S}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,
  // raised arch
  () => `<path d="M92 102 Q120 86 148 102" fill="none" stroke="${S}" stroke-width="7" stroke-linecap="round"/>`,
  // bushy filled
  () => `<path d="M90 104 Q120 88 150 104 Q120 96 90 104 Z" fill="${S}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
  // wavy
  () => `<path d="M92 100 q14 8 28 0 q14 -8 28 0" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // raised inner (surprised)
  () => `<path d="M94 98 L120 92 L146 98" fill="none" stroke="${S}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,
];

// SIGNATURE: a single large eye centred at cx=120 cy=124.
const EYE = [
  // big round
  () => `<circle cx="120" cy="124" r="26" fill="#fff" stroke="${S}" stroke-width="${W}"/><circle cx="123" cy="127" r="12" fill="${S}"/><circle cx="116" cy="118" r="5" fill="#fff"/>`,
  // sleepy half-lid
  () => `<circle cx="120" cy="124" r="26" fill="#fff" stroke="${S}" stroke-width="${W}"/><circle cx="120" cy="132" r="9" fill="${S}"/><path d="M96 116 q24 10 48 0" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // angry (converging lids)
  () => `<circle cx="120" cy="124" r="26" fill="#fff" stroke="${S}" stroke-width="${W}"/><circle cx="120" cy="128" r="11" fill="${S}"/><path d="M94 106 L120 120 M146 106 L120 120" fill="none" stroke="${S}" stroke-width="7" stroke-linecap="round"/>`,
  // sparkly cute
  () => `<circle cx="120" cy="124" r="26" fill="#fff" stroke="${S}" stroke-width="${W}"/><circle cx="120" cy="126" r="14" fill="${S}"/><circle cx="114" cy="119" r="5" fill="#fff"/><circle cx="126" cy="130" r="3" fill="#fff" opacity="0.85"/><circle cx="123" cy="118" r="2" fill="#fff"/>`,
  // bloodshot
  () => `<circle cx="120" cy="124" r="26" fill="#fff" stroke="${S}" stroke-width="${W}"/><g stroke="#e2604f" stroke-width="1.5" fill="none" opacity="0.8"><path d="M101 110 q6 8 9 13"/><path d="M139 112 q-6 8 -9 13"/><path d="M104 140 q6 -6 9 -10"/></g><circle cx="120" cy="126" r="10" fill="${S}"/><circle cx="116" cy="121" r="3" fill="#fff"/>`,
  // cross-eyed (twin pupils pulled together)
  () => `<circle cx="120" cy="124" r="26" fill="#fff" stroke="${S}" stroke-width="${W}"/><circle cx="112" cy="126" r="7" fill="${S}"/><circle cx="128" cy="126" r="7" fill="${S}"/>`,
  // googly (loose offset pupil)
  () => `<circle cx="120" cy="124" r="26" fill="#fff" stroke="${S}" stroke-width="${W}"/><circle cx="127" cy="131" r="11" fill="${S}"/><circle cx="123" cy="127" r="3.5" fill="#fff"/>`,
  // wide surprised
  () => `<circle cx="120" cy="124" r="27" fill="#fff" stroke="${S}" stroke-width="${W}"/><circle cx="120" cy="124" r="7" fill="${S}"/><circle cx="120" cy="124" r="15" fill="none" stroke="${S}" stroke-width="1.5" opacity="0.5"/>`,
  // happy closed arc
  () => `<path d="M92 128 q28 -26 56 0" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // dizzy / hypnotised
  () => `<circle cx="120" cy="124" r="26" fill="#fff" stroke="${S}" stroke-width="${W}"/><circle cx="120" cy="124" r="16" fill="none" stroke="${S}" stroke-width="3"/><circle cx="120" cy="124" r="8" fill="none" stroke="${S}" stroke-width="3"/><circle cx="120" cy="124" r="2.5" fill="${S}"/>`,
];

// Small nose just below the eye / none.
const NOSE = [
  () => '',
  () => '',
  () => `<circle cx="114" cy="156" r="2.5" fill="${S}"/><circle cx="126" cy="156" r="2.5" fill="${S}"/>`,
  () => `<path d="M115 154 L120 161 L125 154" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
  () => `<circle cx="120" cy="156" r="4" fill="${S}"/>`,
];

// Wide mouths (~y168-186).
const MOUTH = [
  // fanged grin
  () => `<path d="M94 168 Q120 200 146 168 Z" fill="#7a2540" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M104 170 L110 182 L116 170 Z" fill="#fff"/><path d="M124 170 L130 182 L136 170 Z" fill="#fff"/>`,
  // goofy smile
  () => `<path d="M98 170 q22 20 44 0" fill="none" stroke="${S}" stroke-width="${W}" stroke-linecap="round"/>`,
  // gasp O
  () => `<ellipse cx="120" cy="176" rx="15" ry="17" fill="#7a2540" stroke="${S}" stroke-width="${W}"/>`,
  // tongue out
  () => `<path d="M100 170 q20 16 40 0" fill="none" stroke="${S}" stroke-width="${W}" stroke-linecap="round"/><ellipse cx="124" cy="184" rx="8" ry="9" fill="#e5738a" stroke="${S}" stroke-width="2"/>`,
  // underbite tusks
  () => `<path d="M98 176 q22 14 44 0" fill="none" stroke="${S}" stroke-width="${W}" stroke-linecap="round"/><path d="M106 180 L110 168 L114 180 Z" fill="#fff" stroke="${S}" stroke-width="2" stroke-linejoin="round"/><path d="M126 180 L130 168 L134 180 Z" fill="#fff" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
  // wobbly nervous
  () => `<path d="M98 176 q7 -8 14 0 q7 8 14 0 q7 -8 14 0" fill="none" stroke="${S}" stroke-width="${W}" stroke-linecap="round"/>`,
  // big toothy grin
  () => `<path d="M92 168 Q120 196 148 168 Z" fill="#7a2540" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><rect x="100" y="170" width="40" height="9" fill="#fff"/><path d="M110 170 v9 M120 170 v9 M130 170 v9" fill="none" stroke="${S}" stroke-width="2"/>`,
  // content little smile
  () => `<path d="M104 172 q16 12 32 0" fill="none" stroke="${S}" stroke-width="${W}" stroke-linecap="round"/>`,
];

// Small horns / antennae / tuft on top (several none). Drawn above the hairline.
const HORNS = [
  () => '',
  () => '',
  // curved nubs
  (c) => pair(`<path d="M84 54 C74 40 78 28 90 30 C85 38 88 46 98 50 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`),
  // straight triangle horns
  (c) => pair(`<path d="M78 56 L66 26 L96 50 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`),
  // antennae with bobbles
  (c) => `<g stroke="${S}" stroke-width="${W}" stroke-linecap="round" fill="none"><path d="M104 50 C98 32 92 26 90 18"/><path d="M136 50 C142 32 148 26 150 18"/></g><circle cx="89" cy="16" r="8" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="151" cy="16" r="8" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // single spike
  (c) => `<path d="M108 52 L120 16 L132 52 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // sprout hair tuft
  () => `<g fill="none" stroke="${S}" stroke-width="${W}" stroke-linecap="round"><path d="M120 48 L120 22"/><path d="M106 52 L98 30"/><path d="M134 52 L142 30"/></g>`,
  // stubby side nubs
  (c) => pair(`<ellipse cx="92" cy="40" rx="9" ry="14" fill="${c}" stroke="${S}" stroke-width="${W}" transform="rotate(-14 92 40)"/>`),
];

// Little extras: drool, sweat drop, a sparkle.
const EXTRA = [
  () => '',
  () => '',
  // sweat drop at temple
  () => `<path d="M158 66 q-7 9 0 14 q7 -5 0 -14 Z" fill="#7ec8ff" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`,
  // drool drip
  () => `<path d="M134 186 q5 8 1 15 q-5 -3 -5 -9 q0 -4 4 -6 Z" fill="#bfe8ff" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`,
  // sparkle
  () => `<path d="M74 88 l2.5 6 6 2.5 -6 2.5 -2.5 6 -2.5 -6 -6 -2.5 6 -2.5 Z" fill="#fff3a8" stroke="${S}" stroke-width="1" stroke-linejoin="round"/>`,
];

const CATS = { bg: BG, skin: SKIN, ears: EARS, spots: SPOTS, cheeks: CHEEKS, brows: BROWS, eye: EYE, nose: NOSE, mouth: MOUTH, horns: HORNS, extra: EXTRA };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const bg = normColor(options.backgroundColor) || p('bg');
  const hornc = shade(skin, 1.25);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('ears')(skin),
    head(skin),
    p('spots')(skin),
    p('cheeks')(),
    p('brows')(),
    p('eye')(),
    p('nose')(),
    p('mouth')(),
    p('horns')(hornc),
    p('extra')(),
  ];
  return svgDoc(options.size, layers);
}
