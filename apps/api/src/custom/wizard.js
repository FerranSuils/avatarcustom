/*!
 * "wizard" — seed-composed 2D avatar style. Mystical robed spellcasters.
 * All parts authored on one template (viewBox 0 0 240 240, face at cx=120)
 * so every combination fits: tall pointy hats up top, long flowing beards
 * below. Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('wizard');
const S = '#111';
const W = 4;
const STAR = '#f5d76e';

const SKIN = ['#ffdbb4', '#f8d3b0', '#eab188', '#c68642', '#8d5524', '#5c3a21', '#fcece2', '#e8b98c', '#7a4a2b', '#f1c9a5', '#a9744f'];
// Beards/brows: greys and whites for the classic sage look, plus a few browns
// and blondes. A lone mystic lavender is available for hair.
const HAIRC = ['#f5f5f5', '#e8e8e8', '#dcdcdc', '#cfcfcf', '#bdbdbd', '#d8d2c4', '#b8b0a0', '#8a8a8a', '#6f6f6f', '#7a4a24', '#caa14a', '#b9a7d6', '#efe9df', '#a99e88'];
// Deep enchanted hues for the hat.
const HATC = ['#5b3a8c', '#4c1d95', '#6d28d9', '#4338ca', '#3730a3', '#1e3a8a', '#2c2c54', '#5a3d7a', '#312e81', '#6b21a8', '#3b0764'];
// Mystical skies: soft violets and blues, plus a few deep night backdrops.
const BG = ['#f3e8ff', '#ede9fe', '#e9d5ff', '#e0e7ff', '#dbeafe', '#ddd6fe', '#c7d2fe', '#312e81', '#4c1d95', '#1e1b4b', '#3730a3', '#faf5ff', '#f5f3ff', '#d8b4fe', '#1e1b3a'];

// A beard should read as hair: natural tones pass through, but the single
// magical dye (lavender) falls back to a silver beard.
const NATURAL = ['#f5f5f5', '#e8e8e8', '#dcdcdc', '#cfcfcf', '#bdbdbd', '#d8d2c4', '#b8b0a0', '#8a8a8a', '#6f6f6f', '#7a4a24', '#caa14a', '#efe9df', '#a99e88'];
const beardColor = (c) => (NATURAL.includes(c) ? c : '#cfcfcf');

// A four-point twinkle, scaled and placed. Reused by hats and the sky.
const star = (x, y, r, fill = STAR) =>
  `<path transform="translate(${x} ${y}) scale(${r})" d="M0 -1 L0.34 -0.34 L1 0 L0.34 0.34 L0 1 L-0.34 0.34 L-1 0 L-0.34 -0.34 Z" fill="${fill}"/>`;

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="14" ry="19" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="14" ry="19" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// Hat building blocks — a straight cone, a bent-tip cone and two brims.
const cone = (c) =>
  `<path d="M120 26 C123 26 125 30 126 36 L156 96 L84 96 L114 36 C115 30 117 26 120 26 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;
const bentCone = (c) =>
  `<path d="M84 96 L110 58 C110 44 122 34 136 40 C148 46 146 60 132 62 L156 96 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;
const brim = (c) =>
  `<path d="M38 92 C38 81 74 78 120 78 C166 78 202 81 202 92 C202 103 166 106 120 106 C74 106 38 103 38 92 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;
const brimFloppy = (c) =>
  `<path d="M30 90 C40 74 78 76 120 76 C162 76 200 74 210 90 C214 100 198 112 176 106 C176 100 168 98 160 98 C120 96 120 96 80 98 C72 98 64 100 64 106 C42 112 26 100 30 90 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;
const band = `<path d="M97 70 L143 70 L148 80 L92 80 Z" fill="#f5d76e" stroke="${S}" stroke-width="3"/>`;
const buckle = `<rect x="112" y="68" width="16" height="14" rx="2" fill="none" stroke="${S}" stroke-width="3"/>`;
const moon = `<path d="M120 54 A11 11 0 1 0 120 76 A8 8 0 1 1 120 54 Z" fill="#f5d76e"/>`;

const HAT = [
  () => '',
  // plain tall pointy hat
  (c) => cone(c) + brim(c),
  // pointy hat with a golden band and twinkles
  (c) => cone(c) + band + buckle + star(108, 58, 2.6) + star(132, 60, 2.2) + brim(c),
  // celestial hat: crescent moon and stars
  (c) => cone(c) + moon + star(108, 84, 2.4) + star(132, 86, 2.4) + star(120, 44, 2) + brim(c),
  // classic bent-tip hat
  (c) => bentCone(c) + brim(c) + star(136, 40, 2.4),
  // banded buckle hat
  (c) => cone(c) + band + buckle + brim(c),
  // wide floppy-brim hat scattered with stars
  (c) => cone(c) + star(112, 54, 2.6) + star(128, 66, 2.2) + star(120, 40, 2) + brimFloppy(c),
  // double-banded, crowned with stars
  (c) => cone(c) + band + buckle + star(120, 50, 2.4) + star(110, 68, 2) + star(130, 68, 2) + brim(c),
  // bent-tip hat over a floppy brim
  (c) => bentCone(c) + star(112, 60, 2.4) + star(150, 48, 2) + brimFloppy(c),
  // buckle band under a floppy brim
  (c) => cone(c) + band + buckle + brimFloppy(c),
  // crescent moon over a floppy brim
  (c) => cone(c) + moon + star(106, 90, 2) + star(134, 90, 2) + star(120, 40, 1.8) + brimFloppy(c),
];

const HAIR = [
  () => '',
  // long straight hair falling past the shoulders
  (c) => `<path d="M50 122 C50 66 84 42 120 42 C156 42 190 66 190 122 C190 152 186 182 180 202 L164 202 C172 172 172 142 168 122 C168 100 152 86 150 86 C150 68 90 68 90 86 C88 86 72 100 72 122 C68 142 68 172 76 202 L60 202 C54 182 50 152 50 122 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // wild frizzy mane
  (c) => `<path d="M48 120 C44 92 46 60 64 66 C60 48 74 40 86 50 C92 36 108 36 112 50 C120 38 134 40 136 54 C148 44 162 52 158 68 C176 60 182 92 176 120 C176 100 160 88 150 90 C150 70 90 70 90 90 C64 88 48 100 48 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // centre-parted hair
  (c) => `<path d="M52 120 C52 66 86 44 120 44 C154 44 188 66 188 120 C188 100 172 88 154 90 C152 72 130 66 122 82 L120 84 L118 82 C110 66 88 72 86 90 C68 88 52 100 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // receding wispy tufts
  (c) => `<path d="M58 116 C56 90 72 72 92 76 C96 70 104 68 110 72 C104 84 106 92 110 96 C96 90 78 96 74 112 C68 104 60 106 58 116 Z M182 116 C184 90 168 72 148 76 C144 70 136 68 130 72 C136 84 134 92 130 96 C144 90 162 96 166 112 C172 104 180 106 182 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // shoulder-length wavy
  (c) => `<path d="M50 118 C50 64 84 42 120 42 C156 42 190 64 190 118 C190 150 184 178 176 198 C172 190 170 182 172 172 C166 182 160 184 158 176 C160 160 160 130 156 118 C156 98 150 86 150 86 C150 68 90 68 90 86 C90 86 84 98 84 118 C80 130 80 160 82 176 C80 184 74 182 68 172 C70 182 68 190 64 198 C56 178 50 150 50 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // bald with side tufts
  (c) => `<path d="M58 112 C56 92 70 80 88 84 C82 96 84 104 90 110 C76 104 62 104 58 112 Z M182 112 C184 92 170 80 152 84 C158 96 156 104 150 110 C164 104 178 104 182 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // topknot sage
  (c) => `<path d="M56 116 C56 72 86 48 120 48 C154 48 184 72 184 116 C184 98 170 88 152 90 C152 74 88 74 88 90 C70 88 56 98 56 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="120" cy="42" r="12" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 30 v-8" stroke="${S}" stroke-width="3"/>`,
  // windswept to one side
  (c) => `<path d="M48 116 C46 78 64 50 96 52 C80 44 70 34 84 34 C92 26 112 30 116 44 C130 34 156 40 168 58 C182 52 190 84 184 118 C184 100 168 90 150 92 C150 72 90 72 90 92 C68 90 50 98 48 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // very long, straight to the waist
  (c) => `<path d="M52 120 C52 64 86 42 120 42 C154 42 188 64 188 120 C190 160 186 200 180 224 L164 224 C172 190 170 150 166 120 C166 100 150 88 150 88 C150 70 90 70 90 88 C90 88 74 100 74 120 C70 150 68 190 76 224 L60 224 C54 200 50 160 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

const EYES = [
  // wise almond
  () => `<ellipse cx="98" cy="126" rx="11" ry="7.5" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="4" fill="${S}"/><ellipse cx="142" cy="126" rx="11" ry="7.5" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="4" fill="${S}"/>`,
  // gentle content
  () => `<path d="M87 128 Q98 119 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 119 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // twinkling
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="4.5" fill="${S}"/><circle cx="95" cy="123" r="1.8" fill="#fff"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="4.5" fill="${S}"/><circle cx="139" cy="123" r="1.8" fill="#fff"/>`,
  // half-lidded, knowing
  () => `<path d="M86 124 q12 5 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="128" r="3" fill="${S}"/><path d="M130 124 q12 5 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="128" r="3" fill="${S}"/>`,
  // kind round
  () => `<circle cx="98" cy="126" r="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="127" r="4" fill="${S}"/><circle cx="97" cy="124" r="1.5" fill="#fff"/><circle cx="142" cy="126" r="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="127" r="4" fill="${S}"/><circle cx="141" cy="124" r="1.5" fill="#fff"/>`,
  // deep-set, lidded
  () => `<path d="M86 120 q12 -3 24 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><ellipse cx="98" cy="127" rx="10" ry="6" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="3.5" fill="${S}"/><path d="M130 120 q12 -3 24 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><ellipse cx="142" cy="127" rx="10" ry="6" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="3.5" fill="${S}"/>`,
  // wide with wonder
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="5" fill="${S}"/><circle cx="95" cy="123" r="1.8" fill="#fff"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="5" fill="${S}"/><circle cx="139" cy="123" r="1.8" fill="#fff"/>`,
  // serene, closed
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M131 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  // arcane glow
  () => `<ellipse cx="98" cy="126" rx="10" ry="7.5" fill="#e9d5ff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="4" fill="#7c3aed"/><ellipse cx="142" cy="126" rx="10" ry="7.5" fill="#e9d5ff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="4" fill="#7c3aed"/>`,
  // stern and narrowed
  () => `<path d="M86 124 q12 3 24 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="98" cy="128" rx="8" ry="4" fill="#fff" stroke="${S}" stroke-width="2.5"/><circle cx="98" cy="128" r="3" fill="${S}"/><path d="M130 124 q12 3 24 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="142" cy="128" rx="8" ry="4" fill="#fff" stroke="${S}" stroke-width="2.5"/><circle cx="142" cy="128" r="3" fill="${S}"/>`,
];

// Bushy brows — thick strokes carry the beard colour.
const BROWS = [
  (c) => `<path d="M83 107 q14 -8 28 -2" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/><path d="M129 105 q14 -6 28 2" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`,
  (c) => `<path d="M83 106 h28" stroke="${c}" stroke-width="8" stroke-linecap="round"/><path d="M129 106 h28" stroke="${c}" stroke-width="8" stroke-linecap="round"/>`,
  (c) => `<path d="M83 106 q14 -12 28 -3" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M129 103 q14 -9 28 3" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`,
  // very bushy, filled
  (c) => `<path d="M82 108 q14 -12 30 -4 q-2 6 -6 7 q-12 -4 -24 2 Z" fill="${c}" stroke="${S}" stroke-width="1.5"/><path d="M128 104 q16 -8 30 4 q-6 5 -10 4 q-10 -6 -20 -1 Z" fill="${c}" stroke="${S}" stroke-width="1.5"/>`,
  // furrowed inward
  (c) => `<path d="M84 102 q14 4 27 6" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/><path d="M129 108 q13 -2 27 -6" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`,
  // long wispy, drooping tails
  (c) => `<path d="M82 106 q14 -4 30 0 q-8 6 -16 6" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M128 106 q16 -4 30 0 q8 6 16 6" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`,
  // raised high, surprised
  (c) => `<path d="M83 102 q14 -6 28 0" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/><path d="M129 102 q14 -6 28 0" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`,
];

const NOSE = [
  () => '',
  () => `<path d="M120 128 q-5 16 -4 22 q4 4 8 1" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  // aquiline
  () => `<path d="M118 126 q-8 14 -6 20 q3 5 10 3 M116 132 q-4 8 -2 12" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // long and pointed
  () => `<path d="M120 126 q-8 18 -10 26 q6 4 14 1" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // small button
  () => `<ellipse cx="120" cy="144" rx="5" ry="4" fill="none" stroke="${S}" stroke-width="2.5"/>`,
];

const MOUTH = [
  () => `<path d="M106 166 Q120 178 134 166" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M108 168 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M108 170 q12 -6 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<ellipse cx="120" cy="168" rx="7" ry="6" fill="#7a3b46" stroke="${S}" stroke-width="3"/>`,
  () => `<path d="M104 164 Q120 180 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M110 167 q10 4 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // hearty open laugh
  () => `<path d="M104 162 Q120 158 136 162 Q132 180 120 182 Q108 180 104 162 Z" fill="#7a3b46" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>`,
  // chanting "o"
  () => `<ellipse cx="120" cy="168" rx="5" ry="7" fill="#7a3b46" stroke="${S}" stroke-width="3"/>`,
  // thoughtful frown
  () => `<path d="M108 168 q12 7 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

// Long flowing beards of many lengths; the inner curve keeps the mouth clear.
const BEARD = [
  () => '',
  // short rounded
  (c) => `<path d="M72 150 C78 190 98 200 120 200 C142 200 162 190 168 150 C168 176 150 188 120 188 C90 188 72 176 72 150 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // medium
  (c) => `<path d="M70 148 C74 196 94 212 120 212 C146 212 166 196 170 148 C170 176 152 188 120 188 C88 188 70 176 70 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // long pointed
  (c) => `<path d="M70 148 C72 192 84 216 108 226 C114 230 126 230 132 226 C156 216 168 192 170 148 C170 176 152 188 120 188 C88 188 70 176 70 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // very long wavy
  (c) => `<path d="M70 148 C68 194 76 220 88 232 C94 226 100 230 106 228 C112 234 120 231 126 228 C132 234 140 226 146 232 C158 220 168 194 170 148 C170 176 152 188 120 188 C88 188 70 176 70 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // forked
  (c) => `<path d="M70 148 C72 196 84 214 106 224 C112 214 116 208 120 208 C124 208 128 214 134 224 C156 214 168 196 170 148 C170 176 152 188 120 188 C88 188 70 176 70 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // braided
  (c) => `<path d="M72 150 C76 192 92 206 120 206 C148 206 164 192 168 150 C168 176 150 188 120 188 C90 188 72 176 72 150 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M104 196 C104 196 100 220 120 232 C140 220 136 196 136 196 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M106 204 q14 6 28 0 M108 214 q12 6 24 0" fill="none" stroke="${S}" stroke-width="2.5"/>`,
  // extremely long, tapering
  (c) => `<path d="M70 148 C70 200 78 232 96 240 L104 236 Q112 240 120 238 Q128 240 136 236 L144 240 C162 232 170 200 170 148 C170 176 152 188 120 188 C88 188 70 176 70 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // curled tip
  (c) => `<path d="M70 148 C72 196 86 214 108 222 C100 232 112 240 122 232 C112 230 118 224 122 222 C144 214 168 196 170 148 C170 176 152 188 120 188 C88 188 70 176 70 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // wide and bushy
  (c) => `<path d="M60 148 C64 200 88 216 120 216 C152 216 176 200 180 148 C180 178 162 190 120 190 C78 190 60 178 60 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // double-braided
  (c) => `<path d="M72 150 C76 194 92 208 120 208 C148 208 164 194 168 150 C168 176 150 188 120 188 C90 188 72 176 72 150 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M100 200 q-4 20 6 34 q8 -14 4 -34 Z" fill="${c}" stroke="${S}" stroke-width="3"/><path d="M140 200 q4 20 -6 34 q-8 -14 -4 -34 Z" fill="${c}" stroke="${S}" stroke-width="3"/>`,
];

// Optional round spectacles.
const GLASSES = [
  () => '',
  () => '',
  // round wire spectacles
  () => `<g fill="none" stroke="${S}" stroke-width="3.5"><circle cx="98" cy="126" r="15"/><circle cx="142" cy="126" r="15"/><path d="M113 126 h14"/><path d="M83 122 l-13 -3"/><path d="M157 122 l13 -3"/></g>`,
  // half-moon spectacles
  () => `<g fill="none" stroke="${S}" stroke-width="3.5"><path d="M84 126 a14 10 0 0 0 28 0"/><path d="M84 126 h28"/><path d="M128 126 a14 10 0 0 0 28 0"/><path d="M128 126 h28"/><path d="M112 126 h16"/><path d="M84 125 l-14 -4"/><path d="M156 125 l14 -4"/></g>`,
  // round enchanted tint
  () => `<g stroke="${S}" stroke-width="3.5"><circle cx="98" cy="126" r="14" fill="#5b3a8c" opacity="0.55"/><circle cx="142" cy="126" r="14" fill="#5b3a8c" opacity="0.55"/><path d="M112 126 h16" fill="none"/><path d="M84 122 l-14 -3" fill="none"/><path d="M156 122 l14 -3" fill="none"/></g>`,
  // square wire spectacles
  () => `<g fill="none" stroke="${S}" stroke-width="3.5"><rect x="83" y="116" width="30" height="22" rx="3"/><rect x="127" y="116" width="30" height="22" rx="3"/><path d="M113 126 h14"/><path d="M83 122 l-13 -3"/><path d="M157 122 l13 -3"/></g>`,
  // a single monocle
  () => `<g fill="none" stroke="${S}" stroke-width="3.5"><circle cx="142" cy="126" r="15"/><path d="M142 141 v22" stroke-width="2"/></g>`,
  // pince-nez on the bridge
  () => `<g fill="none" stroke="${S}" stroke-width="3"><circle cx="104" cy="128" r="11"/><circle cx="136" cy="128" r="11"/><path d="M115 128 h10"/></g>`,
  // star-tinted rounds
  () => `<g stroke="${S}" stroke-width="3.5"><circle cx="98" cy="126" r="14" fill="#1e3a8a" opacity="0.5"/><circle cx="142" cy="126" r="14" fill="#1e3a8a" opacity="0.5"/><path d="M112 126 h16" fill="none"/><path d="M84 122 l-14 -3" fill="none"/><path d="M156 122 l14 -3" fill="none"/></g>` + star(98, 126, 2) + star(142, 126, 2),
];

// Twinkling stars in the sky behind the wizard.
const SPARKLES = [
  () => '',
  () => star(46, 52, 3) + star(196, 60, 2.5) + star(64, 38, 2),
  () => star(40, 44, 3.4) + star(58, 66, 2) + star(30, 74, 2) + star(200, 50, 3.4) + star(184, 70, 2) + star(210, 82, 2),
  () => star(38, 48, 3) + star(60, 34, 2) + star(28, 90, 2) + star(202, 46, 3) + star(180, 34, 2) + star(212, 92, 2) + star(120, 20, 2.4),
  () => star(42, 46, 3.4) + star(64, 34, 2) + star(30, 70, 2.4) + star(50, 88, 2) + star(198, 44, 3.4) + star(178, 34, 2) + star(210, 66, 2.4) + star(190, 88, 2),
  () => star(200, 40, 3) + `<path d="M196 44 L152 78" stroke="#f5d76e" stroke-width="2" opacity="0.5" stroke-linecap="round"/>` + star(50, 60, 2.4) + star(36, 88, 2),
];

// Optional amulet at the neck.
const AMULET = [
  () => '',
  () => `<path d="M120 190 v10" stroke="#caa14a" stroke-width="2.5"/><path d="M112 202 L120 198 L128 202 L120 214 Z" fill="#7c3aed" stroke="${S}" stroke-width="2"/>`,
  () => `<path d="M120 190 v8" stroke="#caa14a" stroke-width="2.5"/>` + star(120, 206, 6),
  // crescent-moon pendant
  () => `<path d="M120 190 v8" stroke="#caa14a" stroke-width="2.5"/><path d="M120 200 a8 8 0 1 0 0 16 a6 6 0 1 1 0 -16 Z" fill="#f5d76e" stroke="${S}" stroke-width="2"/>`,
  // sapphire gem pendant
  () => `<path d="M120 190 v8" stroke="#caa14a" stroke-width="2.5"/><circle cx="120" cy="206" r="8" fill="#1e3a8a" stroke="${S}" stroke-width="2"/><circle cx="117" cy="203" r="2" fill="#fff" opacity="0.6"/>`,
];

// Optional floating runes drawn beside the head, out past the face.
const RUNES = [
  () => '',
  () => '',
  () => '',
  // a glowing rune-circle at the left
  () => `<g stroke="#c7a3ff" stroke-width="2" fill="none" opacity="0.7" stroke-linecap="round"><circle cx="34" cy="150" r="9"/><path d="M34 143 v14 M27 150 h14"/></g>`,
  // a floating glyph at the right
  () => `<g stroke="#a5b4fc" stroke-width="2" fill="none" opacity="0.7" stroke-linejoin="round"><path d="M206 148 l9 15 l-18 0 Z"/><path d="M206 154 v7"/></g>`,
  // twin sigils flanking the head
  () => `<g stroke="#d8b4fe" stroke-width="2" fill="none" opacity="0.6"><path d="M30 158 l6 -10 l6 10 M33 154 h6"/><path d="M198 158 l6 -10 l6 10 M201 154 h6"/></g>`,
];

// Optional warmed cheeks (usually hidden beneath a full beard).
const CHEEKS = [
  () => '',
  () => '',
  () => '',
  () => '',
  // rosy, age-warmed
  () => `<ellipse cx="86" cy="150" rx="8" ry="5" fill="#e0808a" opacity="0.22"/><ellipse cx="154" cy="150" rx="8" ry="5" fill="#e0808a" opacity="0.22"/>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, hatColor: HATC, hat: HAT, hair: HAIR, eyes: EYES, brows: BROWS, nose: NOSE, mouth: MOUTH, beard: BEARD, glasses: GLASSES, sparkles: SPARKLES, runes: RUNES, cheeks: CHEEKS, amulet: AMULET };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const hatc = p('hatColor');
  const beardc = beardColor(hairc);
  const bg = normColor(options.backgroundColor) || p('bg');
  // A hat hides the hair so tall styles don't poke through the point.
  const hatFrag = p('hat')(hatc);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('sparkles')(),
    p('runes')(),
    ears(skin),
    head(skin),
    p('cheeks')(),
    p('beard')(beardc),
    p('brows')(beardc),
    p('eyes')(),
    p('nose')(),
    p('mouth')(),
    p('glasses')(),
    hatFrag ? '' : p('hair')(hairc),
    hatFrag,
    p('amulet')(),
  ];
  return svgDoc(options.size, layers);
}
