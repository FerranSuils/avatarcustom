/*!
 * "gnome" — seed-composed 2D avatar style. Garden / fairytale gnomes.
 * All parts authored on one template (viewBox 0 0 240 240, face at cx=120)
 * so every combination fits: a tall floppy pointed hat drooping low over the
 * brow, a huge bushy beard, and a big red bulbous nose poking out between the
 * two. Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('gnome');
const OUT = '#3b332e'; // warm woodland outline
const W = 4;
const NOSEC = '#d1574a';

// Fair to ruddy skin (mostly hidden by hat + beard).
const SKIN = ['#f3c9a3', '#eab38a', '#e5a679', '#dc9a6c', '#f6d3b0', '#d98f68'];
// Forest greens, toadstool reds, mossy, earthy browns, cream, dusk.
const BG = ['#2f6b3f', '#3f8f5a', '#7aa35a', '#b5432e', '#c65a3a', '#6b4a2e', '#8a6a44', '#f0e4c8', '#e8d5a8', '#4a3b5a', '#3a4a6b', '#5a7a4a', '#9a6a3a', '#d9c39a'];
// Classic red plus blue / green / brown / grey / plum / mustard.
const HATC = ['#c0392b', '#3b6fb0', '#3f7a4a', '#7a4a2a', '#7d7f86', '#8d4a6a', '#d1a13a'];
// White, off-white, greys, cream, plus brown and ginger.
const BEARDC = ['#f4f4f2', '#e9e9e6', '#dcdcd8', '#cfcfca', '#efe9dd', '#b8b0a4', '#9a8f80', '#7a5a3a', '#a86a3a'];

const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${OUT}" stroke-width="${W}"/>`;

// Wide brim, rolled low over the brow (front edge nearly reaches the eyes).
const brim = (c) =>
  `<path d="M42 100 C42 88 78 96 120 96 C162 96 198 88 198 100 C198 116 162 122 120 122 C78 122 42 116 42 100 Z" fill="${c}" stroke="${OUT}" stroke-width="${W}"/>`;
// Soft shadow the brim casts across the eyes.
const brimShadow = () =>
  `<path d="M56 120 C90 130 150 130 184 120 C182 128 150 134 120 134 C90 134 58 128 56 120 Z" fill="#000000" opacity="0.13"/>`;

// A tunic collar peeking below the beard (mostly hidden by longer beards).
const COLLAR = [
  () => '',
  () => '',
  () => `<path d="M84 204 L120 214 L156 204 L164 240 L76 240 Z" fill="#3f7a4a" stroke="${OUT}" stroke-width="${W}" stroke-linejoin="round"/><rect x="110" y="220" width="20" height="14" rx="2" fill="#d9a441" stroke="${OUT}" stroke-width="2"/><rect x="115" y="224" width="10" height="6" fill="none" stroke="${OUT}" stroke-width="1.5"/>`,
];

const CHEEKS = [
  () => '',
  () => '',
  () => `<ellipse cx="94" cy="136" rx="8" ry="5" fill="#e08a7a" opacity="0.5"/><ellipse cx="146" cy="136" rx="8" ry="5" fill="#e08a7a" opacity="0.5"/>`,
];

// Bushy brows in beard colour — usually swallowed by the low brim.
const BROWS = [
  () => '',
  () => '',
  (c) => `<path d="M92 112 q12 -4 22 0" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M126 112 q12 -4 22 0" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`,
  (c) => `<path d="M92 112 q12 -6 24 2 q-4 4 -8 3 q-8 -4 -16 -1 Z" fill="${c}" stroke="${OUT}" stroke-width="1.5"/><path d="M124 114 q12 -8 24 -2 q-4 5 -9 4 q-7 -4 -15 0 Z" fill="${c}" stroke="${OUT}" stroke-width="1.5"/>`,
];

// Tiny eyes peeking under the brim (some lost in shadow).
const EYES = [
  () => `<circle cx="104" cy="127" r="4" fill="${OUT}"/><circle cx="136" cy="127" r="4" fill="${OUT}"/>`,
  () => `<path d="M99 128 q5 -6 10 0" fill="none" stroke="${OUT}" stroke-width="3" stroke-linecap="round"/><path d="M131 128 q5 -6 10 0" fill="none" stroke="${OUT}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<path d="M99 128 q5 -6 10 0" fill="none" stroke="${OUT}" stroke-width="3" stroke-linecap="round"/><circle cx="136" cy="127" r="4" fill="${OUT}"/>`,
  () => `<circle cx="104" cy="127" r="4.5" fill="${OUT}"/><circle cx="102" cy="125" r="1.5" fill="#fff"/><circle cx="136" cy="127" r="4.5" fill="${OUT}"/><circle cx="134" cy="125" r="1.5" fill="#fff"/>`,
  () => `<path d="M98 127 q6 3 12 0 M126 127 q6 3 12 0" fill="none" stroke="${OUT}" stroke-width="2.5" stroke-linecap="round" opacity="0.6"/>`,
  () => `<circle cx="104" cy="127" r="5" fill="#fff" stroke="${OUT}" stroke-width="2"/><circle cx="104" cy="127" r="2.5" fill="${OUT}"/><circle cx="136" cy="127" r="5" fill="#fff" stroke="${OUT}" stroke-width="2"/><circle cx="136" cy="127" r="2.5" fill="${OUT}"/>`,
];

const NOSE = [
  // classic bulb
  () => `<circle cx="120" cy="142" r="13" fill="${NOSEC}" stroke="${OUT}" stroke-width="${W}"/><circle cx="114" cy="137" r="4" fill="#fff" opacity="0.3"/>`,
  // big bulb
  () => `<circle cx="120" cy="143" r="16" fill="${NOSEC}" stroke="${OUT}" stroke-width="${W}"/><circle cx="113" cy="137" r="5" fill="#fff" opacity="0.3"/>`,
  // small round
  () => `<circle cx="120" cy="141" r="10" fill="${NOSEC}" stroke="${OUT}" stroke-width="${W}"/><circle cx="116" cy="138" r="3" fill="#fff" opacity="0.3"/>`,
  // wide potato
  () => `<ellipse cx="120" cy="143" rx="15" ry="12" fill="${NOSEC}" stroke="${OUT}" stroke-width="${W}"/><circle cx="113" cy="138" r="4" fill="#fff" opacity="0.3"/>`,
  // long droopy
  () => `<path d="M120 128 C107 130 104 148 113 156 C120 161 130 157 133 149 C137 139 132 129 120 128 Z" fill="${NOSEC}" stroke="${OUT}" stroke-width="${W}" stroke-linejoin="round"/><circle cx="115" cy="139" r="3.5" fill="#fff" opacity="0.3"/>`,
  // bumpy three-lobe
  () => `<ellipse cx="112" cy="143" rx="9" ry="10" fill="${NOSEC}" stroke="${OUT}" stroke-width="${W}"/><ellipse cx="128" cy="143" rx="9" ry="10" fill="${NOSEC}" stroke="${OUT}" stroke-width="${W}"/><ellipse cx="120" cy="146" rx="9" ry="9" fill="${NOSEC}" stroke="${OUT}" stroke-width="${W}"/>`,
];

// The beard hides the mouth; only occasionally does a little grin peek out.
const MOUTH = [
  () => '',
  () => '',
  () => '',
  () => `<path d="M112 170 q8 6 16 0" fill="none" stroke="#7a3b36" stroke-width="3" stroke-linecap="round"/>`,
  () => `<ellipse cx="120" cy="171" rx="4" ry="5" fill="#7a3b36"/>`,
];

const PIPE = [
  () => '',
  () => '',
  () => `<path d="M138 178 q16 4 20 -6" fill="none" stroke="#6a4a2a" stroke-width="5" stroke-linecap="round"/><path d="M156 176 l4 -14 l10 0 l-2 16 Z" fill="#7a4a24" stroke="${OUT}" stroke-width="2" stroke-linejoin="round"/><path d="M164 158 q6 -8 0 -14 q-5 -5 0 -11" fill="none" stroke="#cfd8dc" stroke-width="2.5" stroke-linecap="round" opacity="0.6"/>`,
];

// Round spectacles perched on the big nose.
const GLASSES = [
  () => '',
  () => '',
  () => `<g fill="none" stroke="${OUT}" stroke-width="3"><circle cx="104" cy="127" r="11"/><circle cx="136" cy="127" r="11"/><path d="M115 127 h10"/><path d="M93 124 l-8 -3"/><path d="M147 124 l8 -3"/></g>`,
  () => `<g fill="none" stroke="${OUT}" stroke-width="3"><path d="M93 126 a11 8 0 0 0 22 0"/><path d="M93 126 h22"/><path d="M125 126 a11 8 0 0 0 22 0"/><path d="M125 126 h22"/><path d="M115 126 h10"/></g>`,
];

// Huge bushy beards; a scalloped upper edge tucks under the nose.
const BEARD = [
  // round
  (c) => `<path d="M60 142 C58 178 82 208 120 208 C158 208 182 178 180 142 C178 152 168 156 158 152 C150 150 140 153 132 151 C128 156 112 156 108 151 C100 153 90 150 82 152 C72 156 62 152 60 142 Z" fill="${c}" stroke="${OUT}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // long tapering
  (c) => `<path d="M60 142 C56 186 74 224 120 230 C166 224 184 186 180 142 C178 152 168 156 158 152 C150 150 140 153 132 151 C128 156 112 156 108 151 C100 153 90 150 82 152 C72 156 62 152 60 142 Z" fill="${c}" stroke="${OUT}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // forked
  (c) => `<path d="M60 142 C58 184 78 214 104 224 C112 216 116 210 120 210 C124 210 128 216 136 224 C162 214 182 184 180 142 C178 152 168 156 158 152 C150 150 140 153 132 151 C128 156 112 156 108 151 C100 153 90 150 82 152 C72 156 62 152 60 142 Z" fill="${c}" stroke="${OUT}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // wide
  (c) => `<path d="M48 142 C46 184 82 210 120 210 C158 210 194 184 192 142 C190 154 176 158 164 153 C154 150 142 154 132 151 C128 157 112 157 108 151 C98 154 86 150 76 153 C64 158 50 154 48 142 Z" fill="${c}" stroke="${OUT}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // long pointed
  (c) => `<path d="M62 144 C60 184 78 210 108 220 Q120 226 132 220 C162 210 178 184 176 144 C174 154 166 157 156 153 C148 150 138 154 130 151 C126 156 114 156 110 151 C102 154 92 150 84 153 C74 157 64 154 62 144 Z" fill="${c}" stroke="${OUT}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // curly (bumpy hem)
  (c) => `<path d="M60 144 C58 178 70 198 84 202 A10 10 0 0 0 104 204 A10 10 0 0 0 124 204 A10 10 0 0 0 144 202 C170 198 182 178 180 144 C178 154 168 157 158 153 C150 150 140 154 132 151 C128 156 112 156 108 151 C100 154 90 150 82 153 C72 157 62 154 60 144 Z" fill="${c}" stroke="${OUT}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // braided
  (c) => `<path d="M64 146 C62 182 82 204 120 204 C158 204 178 182 176 146 C174 156 166 158 156 154 C148 151 138 154 130 152 C126 157 114 157 110 152 C102 154 92 151 84 154 C74 158 66 156 64 146 Z" fill="${c}" stroke="${OUT}" stroke-width="${W}" stroke-linejoin="round"/><path d="M104 200 C104 200 100 224 120 236 C140 224 136 200 136 200 Z" fill="${c}" stroke="${OUT}" stroke-width="3" stroke-linejoin="round"/><path d="M106 208 q14 5 28 0 M108 218 q12 5 24 0 M110 228 q10 4 20 0" fill="none" stroke="${OUT}" stroke-width="2" opacity="0.5"/>`,
];

// A tall floppy pointed hat that droops to one side (brim drawn separately).
const HAT = [
  // droop right
  (c) => `<path d="M56 104 C50 68 66 34 92 26 C126 12 178 18 190 40 C196 51 189 62 176 59 C161 56 151 63 151 73 C151 86 162 97 184 104 Z" fill="${c}" stroke="${OUT}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // droop left
  (c) => `<path d="M184 104 C190 68 174 34 148 26 C114 12 62 18 50 40 C44 51 51 62 64 59 C79 56 89 63 89 73 C89 86 78 97 56 104 Z" fill="${c}" stroke="${OUT}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // tall, slight right lean
  (c) => `<path d="M58 104 C56 60 80 24 112 20 C148 16 172 26 178 44 C182 56 170 60 158 58 C152 70 162 92 182 104 Z" fill="${c}" stroke="${OUT}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // big flop right, low tip
  (c) => `<path d="M58 104 C50 66 66 32 100 24 C150 13 200 24 204 50 C206 68 190 80 170 76 C154 73 150 82 152 90 C154 99 164 104 184 104 Z" fill="${c}" stroke="${OUT}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // big flop left, low tip
  (c) => `<path d="M182 104 C190 66 174 32 140 24 C90 13 40 24 36 50 C34 68 50 80 70 76 C86 73 90 82 88 90 C86 99 76 104 56 104 Z" fill="${c}" stroke="${OUT}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // short rounded
  (c) => `<path d="M60 104 C58 76 74 50 108 44 C146 38 176 50 178 70 C180 82 168 86 158 82 C150 90 162 100 182 104 Z" fill="${c}" stroke="${OUT}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // patched (droop right + stitched patch)
  (c) => `<path d="M56 104 C50 68 66 34 92 26 C126 12 178 18 190 40 C196 51 189 62 176 59 C161 56 151 63 151 73 C151 86 162 97 184 104 Z" fill="${c}" stroke="${OUT}" stroke-width="${W}" stroke-linejoin="round"/><path d="M92 46 h24 v20 h-24 Z" fill="#b98a52" stroke="${OUT}" stroke-width="2"/><rect x="92" y="46" width="24" height="20" fill="none" stroke="${OUT}" stroke-width="1.5" stroke-dasharray="3 3"/>`,
];

// A small woodland companion / trinket beside the shoulder.
const PROP = [
  () => '',
  () => '',
  // toadstool
  () => `<g transform="translate(196 192)"><rect x="-6" y="-2" width="12" height="20" rx="4" fill="#f0e9d8" stroke="${OUT}" stroke-width="2.5"/><path d="M-16 0 q16 -20 32 0 q-16 8 -32 0 Z" fill="#cf4b3e" stroke="${OUT}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="-6" cy="-6" r="2.5" fill="#f7f2e7"/><circle cx="6" cy="-4" r="2.5" fill="#f7f2e7"/><circle cx="0" cy="-9" r="2" fill="#f7f2e7"/></g>`,
  // acorn
  () => `<g transform="translate(198 194)"><path d="M-9 0 q9 18 18 0 Z" fill="#c98a4a" stroke="${OUT}" stroke-width="2.5" stroke-linejoin="round"/><path d="M-11 0 q9 -12 22 0 Z" fill="#7a4a24" stroke="${OUT}" stroke-width="2.5" stroke-linejoin="round"/><path d="M0 -10 v-5" stroke="${OUT}" stroke-width="2.5" stroke-linecap="round"/></g>`,
  // lantern
  () => `<g transform="translate(198 190)"><path d="M0 -14 v-4" stroke="${OUT}" stroke-width="2.5"/><path d="M-8 -14 h16" stroke="${OUT}" stroke-width="2.5" stroke-linecap="round"/><rect x="-8" y="-12" width="16" height="22" rx="3" fill="#f5d76e" stroke="${OUT}" stroke-width="2.5"/><rect x="-8" y="-12" width="16" height="22" rx="3" fill="#ffe9a8" opacity="0.5"/><path d="M-8 -2 h16" stroke="${OUT}" stroke-width="1.5" opacity="0.5"/></g>`,
  // little robin
  () => `<g transform="translate(196 194)"><ellipse cx="0" cy="0" rx="12" ry="10" fill="#7a8a6a" stroke="${OUT}" stroke-width="2.5"/><circle cx="-8" cy="-6" r="6" fill="#7a8a6a" stroke="${OUT}" stroke-width="2.5"/><ellipse cx="-2" cy="4" rx="7" ry="5" fill="#d0553f"/><path d="M-13 -6 l-7 2 l6 3 Z" fill="#e0a02e" stroke="${OUT}" stroke-width="1.5" stroke-linejoin="round"/><circle cx="-9" cy="-7" r="1.6" fill="${OUT}"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, hatColor: HATC, beardColor: BEARDC, collar: COLLAR, cheeks: CHEEKS, brows: BROWS, eyes: EYES, beard: BEARD, nose: NOSE, mouth: MOUTH, pipe: PIPE, glasses: GLASSES, hat: HAT, prop: PROP };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hatc = p('hatColor');
  const beardc = p('beardColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('collar')(),
    head(skin),
    p('cheeks')(),
    p('brows')(beardc),
    p('eyes')(),
    p('beard')(beardc),
    p('nose')(),
    p('mouth')(),
    p('pipe')(),
    p('glasses')(),
    // Fill the head crown behind the floppy hat so no skin pokes at the sides.
    // Kept just inside the head silhouette and unstroked: the head's own
    // outline bounds it, so it reads as the cap hugging the skull — not as a
    // second outlined hat underneath.
    `<path d="M120 46 C172 46 186 80 187 98 L53 98 C54 80 68 46 120 46 Z" fill="${hatc}"/>`,
    p('hat')(hatc),
    brim(hatc),
    brimShadow(),
    p('prop')(),
  ];
  return svgDoc(options.size, layers);
}
