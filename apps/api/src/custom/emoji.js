/*!
 * "emoji" — seed-composed emoji-smiley avatar style. Round classic faces.
 * All parts authored on one template (viewBox 0 0 240 240, face at cx=120)
 * so every combination fits. Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('emoji');
const S = '#664500'; // classic emoji feature brown
const W = 4;

// Classic emoji smiley tones: warm yellow default, plus a few other faces.
const FACE = ['#ffcc4d', '#f4b73f', '#ffd983', '#ffe08a', '#f6a04d', '#e0245e', '#77b255', '#5dadec', '#c39be0', '#8d5524', '#7fd1b9', '#b39ddb'];
const BG = ['#fff8e1', '#dbeafe', '#dcfce7', '#fee2e2', '#fef9c3', '#f3e8ff', '#e0f2fe', '#fce7f3', '#ffedd5', '#e2e8f0', '#e6fff7', '#ffeaf2', '#eaefff'];
const TOPC = ['#8a5a2b', '#e0245e', '#5dadec', '#77b255', '#9b59b6', '#f6a04d', '#e63946', '#2b2b2b', '#00b3b3', '#ffd23f'];

const head = (c) =>
  `<circle cx="120" cy="122" r="80" fill="${c}" stroke="#00000026" stroke-width="${W}"/>`;

const EYES = [
  // classic dots
  () => `<ellipse cx="98" cy="124" rx="8" ry="12" fill="${S}"/><ellipse cx="142" cy="124" rx="8" ry="12" fill="${S}"/>`,
  // closed happy arcs
  () => `<path d="M87 128 Q98 116 109 128" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M131 128 Q142 116 153 128" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // wide open
  () => `<circle cx="98" cy="124" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="126" r="6" fill="${S}"/><circle cx="142" cy="124" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="126" r="6" fill="${S}"/>`,
  // hearts
  () => `<g fill="#e0245e"><path d="M0 -4 C-2 -8 -8 -9 -11 -5 C-14 -1 -12 5 0 14 C12 5 14 -1 11 -5 C8 -9 2 -8 0 -4 Z" transform="translate(98 120)"/><path d="M0 -4 C-2 -8 -8 -9 -11 -5 C-14 -1 -12 5 0 14 C12 5 14 -1 11 -5 C8 -9 2 -8 0 -4 Z" transform="translate(142 120)"/></g>`,
  // stars
  () => `<g fill="#f5b400"><polygon points="0,-12 2.9,-4.1 11.4,-3.7 4.8,1.6 7.1,9.7 0,5 -7.1,9.7 -4.8,1.6 -11.4,-3.7 -2.9,-4.1" transform="translate(98 124)"/><polygon points="0,-12 2.9,-4.1 11.4,-3.7 4.8,1.6 7.1,9.7 0,5 -7.1,9.7 -4.8,1.6 -11.4,-3.7 -2.9,-4.1" transform="translate(142 124)"/></g>`,
  // sunglasses over eyes
  () => `<g fill="#15151f"><path d="M80 113 H116 V121 A18 13 0 0 1 80 121 Z"/><path d="M124 113 H160 V121 A18 13 0 0 1 124 121 Z"/><path d="M116 116 H124" stroke="#15151f" stroke-width="5"/><path d="M80 115 L62 110" stroke="#15151f" stroke-width="4" fill="none"/><path d="M160 115 L178 110" stroke="#15151f" stroke-width="4" fill="none"/></g>`,
  // teary
  () => `<ellipse cx="98" cy="122" rx="8" ry="11" fill="${S}"/><ellipse cx="142" cy="122" rx="8" ry="11" fill="${S}"/><path d="M89 132 c-4 8 -4 14 0 16 c4 -2 4 -8 0 -16 Z" fill="#5dadec"/><path d="M151 132 c-4 8 -4 14 0 16 c4 -2 4 -8 0 -16 Z" fill="#5dadec"/>`,
  // wink
  () => `<path d="M87 124 Q98 132 109 124" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><ellipse cx="142" cy="124" rx="8" ry="12" fill="${S}"/>`,
  // surprised wide
  () => `<ellipse cx="98" cy="124" rx="9" ry="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="5" fill="${S}"/><ellipse cx="142" cy="124" rx="9" ry="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="5" fill="${S}"/>`,
  // laughing carets ^^
  () => `<path d="M88 128 L98 120 L108 128" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M132 128 L142 120 L152 128" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
  // angry slant
  () => `<path d="M86 118 L110 126 L108 132 L86 128 Z" fill="${S}"/><path d="M154 118 L130 126 L132 132 L154 128 Z" fill="${S}"/>`,
  // sparkly excited
  () => `<circle cx="98" cy="124" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="7" fill="${S}"/><circle cx="94" cy="121" r="2.5" fill="#fff"/><circle cx="142" cy="124" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="7" fill="${S}"/><circle cx="138" cy="121" r="2.5" fill="#fff"/>`,
  // dizzy spirals
  () => `<path d="M98 124 m-11 0 a11 11 0 1 1 5 9" fill="none" stroke="${S}" stroke-width="3.5"/><path d="M142 124 m-11 0 a11 11 0 1 1 5 9" fill="none" stroke="${S}" stroke-width="3.5"/>`,
  // happy squint ><
  () => `<path d="M88 116 L108 124 L88 132" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><path d="M152 116 L132 124 L152 132" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
  // sleepy half-lids
  () => `<path d="M86 122 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M90 128 q8 4 16 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 122 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M134 128 q8 4 16 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

const BROWS = [
  () => '',
  () => '',
  () => '',
  // angry
  () => `<path d="M84 108 L110 116" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M156 108 L130 116" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // worried
  () => `<path d="M86 112 Q98 106 110 110" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M130 110 Q142 106 154 112" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // raised surprised
  () => `<path d="M84 106 h26" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M130 106 h26" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // thick flat serious
  () => `<path d="M84 110 h26" stroke="${S}" stroke-width="7" stroke-linecap="round"/><path d="M130 110 h26" stroke="${S}" stroke-width="7" stroke-linecap="round"/>`,
  // skeptical (one raised)
  () => `<path d="M84 104 h26" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M130 112 h26" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
];

const MOUTH = [
  // smile
  () => `<path d="M96 160 Q120 182 144 160" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // big open laugh
  () => `<path d="M92 158 Q120 164 148 158 Q140 196 120 196 Q100 196 92 158 Z" fill="#7a1f2b"/><path d="M94 158 Q120 164 146 158 L143 168 Q120 173 97 168 Z" fill="#fff"/><ellipse cx="120" cy="188" rx="14" ry="8" fill="#e0596b"/>`,
  // sad frown
  () => `<path d="M96 176 Q120 158 144 176" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // surprised O
  () => `<ellipse cx="120" cy="168" rx="12" ry="15" fill="#7a1f2b"/>`,
  // flat
  () => `<path d="M100 167 h40" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // tongue out
  () => `<path d="M98 158 Q120 176 142 158" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M108 166 h24 v6 a12 12 0 0 1 -24 0 Z" fill="#f4788a" stroke="${S}" stroke-width="2"/><path d="M120 166 v10" stroke="#c85a6b" stroke-width="2"/>`,
  // grimace teeth
  () => `<rect x="94" y="158" width="52" height="16" rx="6" fill="#fff" stroke="${S}" stroke-width="4"/><path d="M94 166 h52" stroke="${S}" stroke-width="3"/><path d="M108 158 v16" stroke="${S}" stroke-width="3"/><path d="M120 158 v16" stroke="${S}" stroke-width="3"/><path d="M132 158 v16" stroke="${S}" stroke-width="3"/>`,
  // grin with teeth
  () => `<path d="M94 158 Q120 180 146 158 Q120 190 94 158 Z" fill="#7a1f2b"/><path d="M98 160 Q120 168 142 160 L140 168 Q120 174 100 168 Z" fill="#fff"/>`,
  // slight smile
  () => `<path d="M104 165 Q120 175 136 165" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // kiss
  () => `<path d="M110 164 q10 -7 20 0 q-5 8 -10 8 q-5 0 -10 -8 Z" fill="#e0596b" stroke="${S}" stroke-width="2"/>`,
  // unsure wavy
  () => `<path d="M100 167 q10 -8 20 0 q10 8 20 0" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // cat mouth ω
  () => `<path d="M104 162 q8 9 16 2 q8 7 16 -2" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // wide toothy laugh
  () => `<path d="M90 158 Q120 166 150 158 Q142 194 120 194 Q98 194 90 158 Z" fill="#7a1f2b"/><path d="M92 159 Q120 166 148 159 L146 168 Q120 174 94 168 Z" fill="#fff"/><path d="M96 186 Q120 192 144 186 L142 180 Q120 185 98 180 Z" fill="#fff"/>`,
  // drooling
  () => `<path d="M98 160 Q120 176 142 160" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M132 172 q3 10 -1 16" fill="none" stroke="#5dadec" stroke-width="4" stroke-linecap="round"/>`,
  // yelling wide
  () => `<path d="M96 158 Q120 150 144 158 Q150 186 120 200 Q90 186 96 158 Z" fill="#7a1f2b" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M100 160 Q120 154 140 160 L138 168 Q120 172 102 168 Z" fill="#fff"/>`,
];

const BLUSH = [
  () => '',
  () => '',
  () => `<ellipse cx="80" cy="150" rx="11" ry="6" fill="#ff8da1" opacity="0.55"/><ellipse cx="160" cy="150" rx="11" ry="6" fill="#ff8da1" opacity="0.55"/>`,
];

const TOPPER = [
  () => '',
  () => '',
  () => '',
  () => '',
  // party hat
  (c) => `<path d="M120 18 L102 56 H138 Z" fill="${c}" stroke="#00000026" stroke-width="3"/><path d="M108 46 h24" stroke="#ffffffaa" stroke-width="3"/><path d="M112 36 h16" stroke="#ffffffaa" stroke-width="3"/><circle cx="120" cy="16" r="6" fill="#fff"/>`,
  // ahoge tuft
  (c) => `<path d="M116 46 C112 30 118 20 126 16 C122 26 128 34 134 34 C126 38 120 40 116 46 Z" fill="${c}"/>`,
  // halo
  () => `<ellipse cx="120" cy="34" rx="30" ry="9" fill="none" stroke="#ffe066" stroke-width="5"/>`,
  // leaf sprout
  () => `<path d="M120 46 v-8" stroke="#3f7a2e" stroke-width="3"/><g fill="#77b255" stroke="#3f7a2e" stroke-width="2"><path d="M120 44 C118 30 108 24 98 26 C102 38 112 44 120 44 Z"/><path d="M120 44 C122 30 132 24 142 26 C138 38 128 44 120 44 Z"/></g>`,
  // mini top hat
  (c) => `<g stroke="#00000026" stroke-width="2"><rect x="86" y="48" width="68" height="7" rx="3" fill="#2b2b2b"/><rect x="98" y="24" width="44" height="26" rx="2" fill="#2b2b2b"/><rect x="98" y="40" width="44" height="7" fill="${c}"/></g>`,
  // crown
  (c) => `<path d="M96 44 L96 24 L108 34 L120 20 L132 34 L144 24 L144 44 Z" fill="${c}" stroke="#00000026" stroke-width="3" stroke-linejoin="round"/><circle cx="120" cy="28" r="3" fill="#fff"/>`,
  // bow
  (c) => `<g fill="${c}" stroke="#00000026" stroke-width="3" stroke-linejoin="round"><path d="M120 42 L98 30 L98 54 Z"/><path d="M120 42 L142 30 L142 54 Z"/><circle cx="120" cy="42" r="6"/></g>`,
  // cat ears
  (c) => `<g fill="${c}" stroke="#00000026" stroke-width="3" stroke-linejoin="round"><path d="M74 60 L70 26 L100 48 Z"/><path d="M166 60 L170 26 L140 48 Z"/></g>`,
  // devil horns
  () => `<g fill="#c0392b" stroke="#00000026" stroke-width="3" stroke-linejoin="round"><path d="M84 52 Q76 34 88 26 Q90 40 100 48 Z"/><path d="M156 52 Q164 34 152 26 Q150 40 140 48 Z"/></g>`,
];

// Optional: a nervous sweat drop or two.
const SWEAT = [
  () => '',
  () => '',
  () => '',
  // nervous drop by the temple
  () => `<path d="M164 92 q-7 12 0 18 q7 -6 0 -18 Z" fill="#5dadec" stroke="#3d8fd6" stroke-width="1.5"/>`,
  // two small drops
  () => `<path d="M72 96 q-5 8 0 12 q5 -4 0 -12 Z" fill="#5dadec"/><path d="M60 108 q-4 6 0 9 q4 -3 0 -9 Z" fill="#5dadec"/>`,
];

// Optional: sparkles or little stars around the face.
const SPARKLE = [
  () => '',
  () => '',
  () => '',
  // sparkles around the face
  () => `<g fill="#ffd23f">${[[52, 70, 6], [190, 88, 7], [64, 180, 5]].map(([x, y, r]) => `<path d="M${x} ${y - r} L${x + r * 0.35} ${y - r * 0.35} L${x + r} ${y} L${x + r * 0.35} ${y + r * 0.35} L${x} ${y + r} L${x - r * 0.35} ${y + r * 0.35} L${x - r} ${y} L${x - r * 0.35} ${y - r * 0.35} Z"/>`).join('')}</g>`,
  // little stars in the corners
  () => `<g fill="#ff9ff3">${[[54, 60], [188, 66]].map(([x, y]) => `<polygon points="${x},${y - 7} ${x + 2},${y - 2} ${x + 7},${y - 2} ${x + 3},${y + 1} ${x + 4},${y + 6} ${x},${y + 3} ${x - 4},${y + 6} ${x - 3},${y + 1} ${x - 7},${y - 2} ${x - 2},${y - 2}"/>`).join('')}</g>`,
];

const CATS = { bg: BG, face: FACE, topColor: TOPC, brows: BROWS, eyes: EYES, mouth: MOUTH, blush: BLUSH, sweat: SWEAT, sparkle: SPARKLE, topper: TOPPER };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const face = p('face');
  const topc = p('topColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    head(face),
    p('blush')(),
    p('brows')(),
    p('eyes')(),
    p('mouth')(),
    p('sweat')(),
    p('topper')(topc),
    p('sparkle')(),
  ];
  return svgDoc(options.size, layers);
}
