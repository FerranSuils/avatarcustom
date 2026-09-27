/*!
 * "punk" — seed-composed 2D avatar style. Rebellious faces: tall colorful
 * mohawks, facial piercings, studded collars and bold eye makeup.
 * Authored on the shared template (viewBox 0 0 240 240, face at cx=120)
 * so every combination lines up. Add entries to any array for more variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('punk');
const S = '#111';
const W = 4;

const SKIN = ['#ffe0bd', '#f1c27d', '#e0ac69', '#c68642', '#8d5524', '#5c3a21', '#f5d6c6', '#d8bfa8', '#e8c8b0'];
// Rebellious palette: neon dye jobs, bleach, plus punk black & white.
const HAIRC = ['#e63946', '#ff3cac', '#ff6b00', '#ffd000', '#39ff14', '#00e5ff', '#3a86ff', '#8338ec', '#d90429', '#ff006e', '#00f5d4', '#111111', '#f5f5f5'];
const BG = ['#2b2d42', '#463f3a', '#4a4e69', '#22223b', '#3d2645', '#5a189a', '#1b263b', '#495057', '#6d6875', '#37423d', '#582f0e', '#33415c'];

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// Tall mohawks (colored via parameter). Sides of the head stay shaved so
// the crest reads clearly; heights and spike counts vary.
const MOHAWK = [
  // classic 5-spike
  (c) => `<path d="M98 56 L106 16 L114 44 L120 8 L126 44 L134 16 L142 56 C142 56 132 48 120 48 C108 48 98 56 98 56 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // tall liberty spikes (center spike tallest)
  (c) => `<path d="M92 58 L100 24 L108 46 L114 18 L120 6 L126 18 L132 46 L140 24 L148 58 C148 58 134 48 120 48 C106 48 92 58 92 58 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // smooth curved fin
  (c) => `<path d="M96 58 C96 58 98 20 120 12 C142 20 144 58 144 58 C144 58 132 48 120 48 C108 48 96 58 96 58 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // wide fanned spikes leaning outward
  (c) => `<path d="M90 58 L78 20 L108 46 L116 10 L120 40 L124 10 L132 46 L162 20 L150 58 C150 58 134 48 120 48 C106 48 90 58 90 58 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // short spiky all-over hair
  (c) => `<path d="M50 96 L58 64 L70 84 L80 54 L94 78 L104 50 L118 76 L120 48 L134 76 L146 50 L158 78 L170 56 L180 84 L190 66 L188 96 C188 70 158 46 120 46 C82 46 52 70 50 96 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
];

// Bold eye makeup. Colored shadow tracks the hair color; drawn behind the
// eyes so the whites cut a clean rim over it.
const MAKEUP = [
  () => '',
  () => `<g fill="none" stroke="#111" stroke-width="3.5" stroke-linecap="round"><path d="M86 120 q12 -6 24 -2"/><path d="M78 115 l9 4"/><path d="M154 120 q-12 -6 -24 -2"/><path d="M162 115 l-9 4"/></g>`,
  (c) => `<g><g fill="${c}" opacity="0.5"><path d="M84 122 q14 -14 28 -3 q-14 3 -28 3 Z"/><path d="M128 122 q14 -14 28 -3 q-14 3 -28 3 Z"/></g><g fill="none" stroke="#111" stroke-width="3.5" stroke-linecap="round"><path d="M78 115 l9 5"/><path d="M162 115 l-9 5"/></g></g>`,
  () => `<g fill="#111" opacity="0.62"><ellipse cx="98" cy="126" rx="17" ry="15"/><ellipse cx="142" cy="126" rx="17" ry="15"/></g>`,
  () => `<g fill="#111" opacity="0.8"><path d="M92 138 l4 11 l4 -11 Z"/><path d="M101 138 l3 8 l3 -8 Z"/></g>`,
  (c) => `<g fill="${c}" opacity="0.55"><path d="M82 124 q16 -16 32 -2 q-16 4 -32 2 Z"/><path d="M126 124 q16 -16 32 -2 q-16 4 -32 2 Z"/></g>`,
];

const BROWS = [
  () => `<path d="M84 102 l26 6" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M130 108 l26 -6" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  () => `<path d="M84 106 h26" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M130 106 h26" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  () => `<path d="M84 108 l26 -6" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 102 l26 6" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 104 q12 -4 24 2" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M130 106 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M84 103 l26 5" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M130 108 l26 -5" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  () => `<path d="M86 105 h24" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M130 105 h24" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
];

const EYES = [
  () => `<ellipse cx="98" cy="126" rx="12" ry="7" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="102" cy="126" r="4.5" fill="${S}"/><ellipse cx="142" cy="126" rx="12" ry="7" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="138" cy="126" r="4.5" fill="${S}"/>`,
  () => `<path d="M86 124 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 124 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="129" r="3.5" fill="${S}"/><circle cx="142" cy="129" r="3.5" fill="${S}"/>`,
  () => `<g stroke="${S}" stroke-width="4" stroke-linecap="round"><path d="M88 120 L108 128"/><path d="M88 128 L108 120"/><path d="M132 120 L152 128"/><path d="M132 128 L152 120"/></g>`,
  () => `<circle cx="98" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="4" fill="${S}"/><circle cx="142" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="4" fill="${S}"/>`,
  () => `<g stroke="${S}" stroke-width="4" stroke-linecap="round"><path d="M86 122 L110 128"/><path d="M130 128 L154 122"/></g><circle cx="100" cy="128" r="3.5" fill="${S}"/><circle cx="140" cy="128" r="3.5" fill="${S}"/>`,
  () => `<circle cx="98" cy="126" r="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="127" r="4.5" fill="${S}"/><circle cx="142" cy="126" r="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="127" r="4.5" fill="${S}"/>`,
];

const NOSE = [
  () => '',
  () => `<path d="M120 132 q-5 12 -2 16 q3 2 5 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
];

const MOUTH = [
  () => `<path d="M104 168 q16 6 32 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M102 166 L138 166 L134 176 L106 176 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M110 166 v10 M120 166 v10 M130 166 v10" stroke="${S}" stroke-width="2"/>`,
  () => `<path d="M104 166 Q120 156 136 166" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M106 164 q14 4 28 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M116 168 q6 10 12 0" fill="#e5738a" stroke="${S}" stroke-width="2"/>`,
  () => `<ellipse cx="120" cy="170" rx="10" ry="9" fill="#7a1f2b" stroke="${S}" stroke-width="3"/>`,
  () => `<path d="M104 168 Q120 176 136 168 Q120 172 104 168 Z" fill="#111" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M104 170 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

// Facial piercings in metal tones; septum, nostril, lip and eyebrow variants
// plus combinations.
const PIERCING = [
  () => '',
  () => `<path d="M110 148 a10 9 0 0 0 20 0" fill="none" stroke="#d9d9d9" stroke-width="3"/><circle cx="110" cy="148" r="2" fill="#bdbdbd"/><circle cx="130" cy="148" r="2" fill="#bdbdbd"/>`,
  () => `<circle cx="132" cy="144" r="2.6" fill="#e8e8e8" stroke="#9a9a9a" stroke-width="1"/>`,
  () => `<circle cx="120" cy="184" r="6" fill="none" stroke="#d9d9d9" stroke-width="3"/><circle cx="120" cy="178" r="2" fill="#bdbdbd"/>`,
  () => `<g stroke="#9a9a9a" stroke-width="1" fill="#e8e8e8"><circle cx="108" cy="103" r="3"/><circle cx="108" cy="113" r="3"/></g>`,
  () => `<path d="M110 148 a10 9 0 0 0 20 0" fill="none" stroke="#d9d9d9" stroke-width="3"/><circle cx="120" cy="184" r="6" fill="none" stroke="#d9d9d9" stroke-width="3"/>`,
  () => `<path d="M110 148 a10 9 0 0 0 20 0" fill="none" stroke="#d9d9d9" stroke-width="3"/><circle cx="132" cy="144" r="2.6" fill="#e8e8e8" stroke="#9a9a9a" stroke-width="1"/><g stroke="#9a9a9a" stroke-width="1" fill="#e8e8e8"><circle cx="108" cy="103" r="3"/><circle cx="108" cy="113" r="3"/></g>`,
];

// Studded / spiked collar around the base of the neck.
const COLLAR = [
  () => '',
  () => `<g><path d="M72 210 C72 210 94 222 120 222 C146 222 168 210 168 210 L168 224 C168 224 146 236 120 236 C94 236 72 224 72 224 Z" fill="#1a1a1a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>${[84, 100, 116, 132, 148].map((x) => `<circle cx="${x}" cy="222" r="3" fill="#d9d9d9"/>`).join('')}</g>`,
  () => `<g><path d="M72 208 C72 208 94 220 120 220 C146 220 168 208 168 208 L168 222 C168 222 146 234 120 234 C94 234 72 222 72 222 Z" fill="#1a1a1a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>${[82, 98, 114, 130, 146, 158].map((x) => `<path d="M${x - 4} 232 L${x} 240 L${x + 4} 232 Z" fill="#cfcfcf" stroke="${S}" stroke-width="1"/>`).join('')}</g>`,
  () => `<g><path d="M74 210 C74 210 96 220 120 220 C144 220 166 210 166 210 L166 220 C166 220 144 230 120 230 C96 230 74 220 74 220 Z" fill="#1a1a1a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="120" cy="230" r="7" fill="none" stroke="#d9d9d9" stroke-width="3"/></g>`,
  () => `<g fill="none" stroke="#cbcbcb" stroke-width="3">${[0, 1, 2, 3, 4].map((i) => `<ellipse cx="${88 + i * 16}" cy="222" rx="7" ry="5"/>`).join('')}</g>`,
];

const EARRING = [
  () => '',
  () => `<circle cx="55" cy="150" r="6" fill="none" stroke="#d9d9d9" stroke-width="3"/><circle cx="185" cy="150" r="6" fill="none" stroke="#d9d9d9" stroke-width="3"/>`,
  () => `<g fill="#d9d9d9">${[144, 150, 156].map((y) => `<circle cx="55" cy="${y}" r="2.4"/>`).join('')}${[144, 150, 156].map((y) => `<circle cx="185" cy="${y}" r="2.4"/>`).join('')}</g>`,
  () => `<g stroke="#bdbdbd" stroke-width="3"><path d="M50 126 L60 138"/><circle cx="50" cy="126" r="2.5" fill="#e8e8e8"/><circle cx="60" cy="138" r="2.5" fill="#e8e8e8"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, earring: EARRING, collar: COLLAR, makeup: MAKEUP, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, piercing: PIERCING, mohawk: MOHAWK };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    ears(skin),
    head(skin),
    p('earring')(),
    p('collar')(),
    p('makeup')(hairc),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(),
    p('piercing')(),
    p('mohawk')(hairc),
  ];
  return svgDoc(options.size, layers);
}
