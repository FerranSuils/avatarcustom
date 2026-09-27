/*!
 * "jester" — seed-composed 2D avatar style. Medieval court fools: signature
 * two-tone belled cap-and-bells, frilled harlequin collars, diamond face paint,
 * rosy cheeks and wide theatrical grins. All parts authored on one template
 * (viewBox 0 0 240 240, face at cx=120) so every combination fits. Add entries
 * to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('jester');
const S = '#20202e';
const W = 4;
const BELL = '#f5c542';

// Diverse skin tones, plus a couple of painted-white fool faces.
const SKIN = ['#ffdbb4', '#f8d3b0', '#eab188', '#c68642', '#8d5524', '#5c3a21', '#e8b98c', '#7a4a2b', '#9c6b4a', '#fdfdfb', '#fff3ea'];
// Natural hair, shown only when the cap is off.
const HAIRC = ['#2b2b2b', '#4a3222', '#6f4e37', '#a85a2a', '#caa14a', '#b34a3a', '#e8e8e8', '#3aa0a0', '#d76fb0'];
// Two-tone harlequin pairs [A, B] shared by cap, collar, paint and props.
const PAIRS = [
  ['#c62828', '#f5c542'], // red + gold
  ['#6a2ca0', '#2e9e5b'], // purple + green
  ['#2456c8', '#f2c53d'], // blue + yellow
  ['#26262e', '#f2f2f2'], // black + white
  ['#178f8f', '#d6489b'], // teal + magenta
  ['#d64541', '#2456c8'], // red + blue
  ['#8e3ca0', '#f28d2b'], // purple + orange
];
// Rich theatrical backdrops: deep red, royal purple, gold, teal.
const BG = ['#7a1f2b', '#8a1f3a', '#3a1f6a', '#4a2c8a', '#b5892a', '#c8a23a', '#1f6a5a', '#2a7a6a', '#5a1f4a', '#6a2a2a', '#2a2a4a', '#8a3a1f', '#3a5a2a'];

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const neck = (skin) =>
  `<path d="M106 198 L106 216 C106 222 134 222 134 216 L134 198 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

const bell = (x, y) => `<circle cx="${x}" cy="${y}" r="7" fill="${BELL}" stroke="${S}" stroke-width="2.5"/><circle cx="${x}" cy="${y + 2}" r="2" fill="${S}"/>`;

// --- Cap building blocks. Two-tone dome split at cx=120, plus horns tipped
// with bells and an optional diamond trim row. ---
const capBand = (a, b) => `<path d="M60 92 C60 58 88 44 120 44 L120 84 C96 84 74 86 60 92 Z" fill="${a}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M120 44 C152 44 180 58 180 92 C166 86 144 84 120 84 L120 44 Z" fill="${b}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const hornL = (c) => `<path d="M70 60 C58 44 44 34 34 30 C40 44 48 58 64 74 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const hornR = (c) => `<path d="M170 60 C182 44 196 34 206 30 C200 44 192 58 176 74 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const hornC = (c) => `<path d="M108 54 C112 34 118 20 120 14 C122 20 128 34 132 54 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const diamondTrim = (a, b) => `<g stroke="${S}" stroke-width="1.5">${[66, 86, 106, 126, 146, 166].map((x, i) => `<path d="M${x} 84 L${x + 10} 92 L${x} 100 L${x - 10} 92 Z" fill="${i % 2 ? a : b}"/>`).join('')}</g>`;

const CAP = [
  () => '',
  // three-point, two-tone halves, three bells
  ([a, b]) => hornL(a) + hornR(b) + hornC(b) + capBand(a, b) + bell(34, 30) + bell(206, 30) + bell(120, 14),
  // two-point classic
  ([a, b]) => hornL(a) + hornR(b) + capBand(a, b) + bell(34, 30) + bell(206, 30),
  // three-point with a harlequin diamond trim
  ([a, b]) => hornL(b) + hornR(a) + hornC(a) + capBand(a, b) + diamondTrim(a, b) + bell(34, 30) + bell(206, 30) + bell(120, 14),
  // two-point drooping to the sides
  ([a, b]) => `<path d="M64 72 C40 70 24 78 16 92 C30 92 44 88 62 82 Z" fill="${a}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M176 72 C200 70 216 78 224 92 C210 92 196 88 178 82 Z" fill="${b}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` + capBand(a, b) + bell(18, 92) + bell(222, 92),
  // tall three-point, alternating colours per horn
  ([a, b]) => hornL(a) + hornC(b) + hornR(a) + capBand(b, a) + bell(34, 30) + bell(120, 14) + bell(206, 30),
  // three-point with diamond trim, centre pitched forward
  ([a, b]) => hornL(a) + hornR(b) + `<path d="M110 52 C112 32 118 18 120 12 C124 22 122 40 130 52 Z" fill="${b}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` + capBand(a, b) + diamondTrim(b, a) + bell(34, 30) + bell(206, 30) + bell(124, 12),
];

// --- Frilled two-tone collars at the shoulders. ---
const COLLAR = [
  () => '',
  // scalloped ruffle, alternating, centre bell
  ([a, b]) => `<g stroke="${S}" stroke-width="3">${[58, 80, 102, 124, 146, 168, 190].map((x, i) => `<circle cx="${x}" cy="216" r="16" fill="${i % 2 ? b : a}"/>`).join('')}</g>` + bell(120, 214),
  // two-layer ruffle
  ([a, b]) => `<g stroke="${S}" stroke-width="3">${[52, 74, 96, 118, 140, 162, 184, 206].map((x, i) => `<circle cx="${x}" cy="222" r="15" fill="${i % 2 ? a : b}"/>`).join('')}</g><g stroke="${S}" stroke-width="3">${[64, 88, 112, 136, 160, 184].map((x, i) => `<circle cx="${x}" cy="210" r="14" fill="${i % 2 ? b : a}"/>`).join('')}</g>`,
  // pointed tabs, alternating
  ([a, b]) => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round">${[54, 78, 102, 126, 150, 174, 198].map((x, i) => `<path d="M${x - 14} 204 L${x} 234 L${x + 14} 204 Z" fill="${i % 2 ? a : b}"/>`).join('')}</g>`,
  // banded ruffle with polka dots and a bell
  ([a, b]) => `<path d="M50 208 Q120 226 190 208 L190 224 Q120 240 50 224 Z" fill="${a}" stroke="${S}" stroke-width="3"/><g fill="${b}">${[70, 100, 130, 160].map((x) => `<circle cx="${x}" cy="218" r="4"/>`).join('')}</g>` + bell(120, 222),
  // wide ruffle studded with diamonds
  ([a, b]) => `<g stroke="${S}" stroke-width="3">${[56, 80, 104, 128, 152, 176, 200].map((x, i) => `<circle cx="${x}" cy="218" r="16" fill="${i % 2 ? b : a}"/>`).join('')}</g><g stroke="${S}" stroke-width="1">${[80, 128, 176].map((x) => `<path d="M${x} 210 L${x + 7} 218 L${x} 226 L${x - 7} 218 Z" fill="${BELL}"/>`).join('')}</g>`,
];

// --- Diamond face paint over one or both eyes (drawn behind the eyes). ---
const FACEPAINT = [
  () => '',
  // diamond over the left eye
  (pc) => `<path d="M98 104 L108 126 L98 150 L88 126 Z" fill="${pc}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
  // diamonds over both eyes
  (pc) => `<path d="M98 104 L108 126 L98 148 L88 126 Z" fill="${pc}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/><path d="M142 104 L152 126 L142 148 L132 126 Z" fill="${pc}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
  // diamonds with a painted drip line under each eye
  (pc) => `<g fill="${pc}" stroke="${S}" stroke-width="2" stroke-linejoin="round"><path d="M98 106 L106 126 L98 146 L90 126 Z"/><path d="M142 106 L150 126 L142 146 L134 126 Z"/></g><g stroke="${pc}" stroke-width="4" stroke-linecap="round"><path d="M98 150 v10"/><path d="M142 150 v10"/></g>`,
  // teardrops under both eyes
  (pc) => `<g fill="${pc}" stroke="${S}" stroke-width="1.5">${[98, 142].map((x) => `<path d="M${x} 140 C${x - 5} 148 ${x - 5} 154 ${x} 156 C${x + 5} 154 ${x + 5} 148 ${x} 140 Z"/>`).join('')}</g>`,
  // diamond over one eye plus a star on the cheek
  (pc) => `<path d="M98 104 L108 126 L98 148 L88 126 Z" fill="${pc}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/><g transform="translate(150 152)" fill="${pc}" stroke="${S}" stroke-width="1"><polygon points="0,-9 2.6,-2.8 9,-2.8 3.8,1.4 5.6,8 0,4 -5.6,8 -3.8,1.4 -9,-2.8 -2.6,-2.8"/></g>`,
  // harlequin half-mask over one side
  (pc) => `<path d="M74 100 C60 118 60 140 74 158 L120 150 L120 108 Z" fill="${pc}" opacity="0.5"/>`,
];

const CHEEKS = [
  () => '',
  // rosy circles
  () => `<circle cx="80" cy="150" r="11" fill="#f2607a" opacity="0.8"/><circle cx="160" cy="150" r="11" fill="#f2607a" opacity="0.8"/>`,
  // glossy rosy circles
  () => `<circle cx="80" cy="150" r="10" fill="#e0506a" opacity="0.7"/><circle cx="160" cy="150" r="10" fill="#e0506a" opacity="0.7"/><circle cx="76" cy="146" r="3" fill="#ffffff88"/><circle cx="156" cy="146" r="3" fill="#ffffff88"/>`,
  // outlined red circles
  () => `<circle cx="80" cy="150" r="10" fill="none" stroke="#d64541" stroke-width="3"/><circle cx="160" cy="150" r="10" fill="none" stroke="#d64541" stroke-width="3"/>`,
];

const BROWS = [
  (c) => `<path d="M86 106 q12 -6 24 -1" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -5 24 1" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
  // high, surprised
  (c) => `<path d="M86 101 q12 -8 24 -1" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/><path d="M130 100 q12 -7 24 1" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
  // straight
  (c) => `<path d="M86 106 h24" stroke="${c}" stroke-width="4" stroke-linecap="round"/><path d="M130 106 h24" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
  // one raised, playful
  (c) => `<path d="M86 107 h24" stroke="${c}" stroke-width="4" stroke-linecap="round"/><path d="M130 100 q12 -7 24 0" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
  // mischievous, inner-up angle
  (c) => `<path d="M86 102 q12 3 24 5" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/><path d="M130 107 q12 -2 24 -5" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
];

const EYES = [
  // wide and happy
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="126" r="5" fill="${S}"/><circle cx="96" cy="123" r="1.8" fill="#fff"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="126" r="5" fill="${S}"/><circle cx="140" cy="123" r="1.8" fill="#fff"/>`,
  // winking
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="126" r="5" fill="${S}"/><circle cx="140" cy="123" r="1.8" fill="#fff"/>`,
  // happy upturned arcs
  () => `<path d="M87 128 q11 -10 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 q11 -10 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // bright sparkle eyes
  () => `<g fill="${S}"><circle cx="98" cy="126" r="7"/><circle cx="142" cy="126" r="7"/></g><g fill="#fff"><circle cx="95" cy="123" r="2.2"/><circle cx="139" cy="123" r="2.2"/></g>`,
  // sly half-lidded
  () => `<path d="M86 124 q12 4 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="128" r="3" fill="${S}"/><path d="M130 124 q12 4 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="128" r="3" fill="${S}"/>`,
  // big cartoon eyes
  () => `<circle cx="98" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="100" cy="127" r="6" fill="${S}"/><circle cx="142" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="144" cy="127" r="6" fill="${S}"/>`,
  // dizzy spirals
  () => `<circle cx="98" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><path d="M98 126 m-8 0 a8 8 0 1 1 3 6" fill="none" stroke="${S}" stroke-width="2.5"/><circle cx="142" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><path d="M142 126 m-8 0 a8 8 0 1 1 3 6" fill="none" stroke="${S}" stroke-width="2.5"/>`,
];

const NOSE = [
  () => `<path d="M120 134 q-5 10 -2 14 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="4" fill="${S}"/>`,
  () => `<ellipse cx="120" cy="145" rx="6" ry="5" fill="#e06a6a" stroke="${S}" stroke-width="2.5"/>`,
  () => `<path d="M114 144 q6 6 12 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
];

const MOUTH = [
  // wide open grin with teeth
  () => `<path d="M92 166 Q120 186 148 166 Q140 196 120 196 Q100 196 92 166 Z" fill="#7a1420" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M98 170 Q120 180 142 170 L139 178 Q120 186 101 178 Z" fill="#fff"/>`,
  // cheeky smirk
  () => `<path d="M104 172 q18 8 34 -6" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // tongue out
  () => `<path d="M100 166 Q120 180 140 166" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 174 q6 14 12 0 Z" fill="#e5738a" stroke="${S}" stroke-width="2.5"/>`,
  // laughing, open
  () => `<path d="M100 164 Q120 172 140 164 Q134 192 120 192 Q106 192 100 164 Z" fill="#7a1420" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M108 186 q12 6 24 0 Z" fill="#e5738a"/>`,
  // wide closed smile
  () => `<path d="M96 166 Q120 190 144 166" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // sly double-line grin
  () => `<path d="M100 170 q20 10 40 -4" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M104 172 q16 6 32 -3" fill="none" stroke="${S}" stroke-width="2" stroke-linecap="round"/>`,
  // whistling "o"
  () => `<ellipse cx="120" cy="176" rx="8" ry="10" fill="#7a1420" stroke="${S}" stroke-width="3"/>`,
];

// Optional teardrop / cheek-star marks (accent colour from the pair).
const MARK = [
  () => '',
  () => '',
  // teardrop under the left eye
  (mc) => `<path d="M98 138 C93 146 93 152 98 154 C103 152 103 146 98 138 Z" fill="${mc}" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`,
  // star on the right cheek
  (mc) => `<g transform="translate(150 150)" fill="${mc}" stroke="${S}" stroke-width="1"><polygon points="0,-9 2.6,-2.8 9,-2.8 3.8,1.4 5.6,8 0,4 -5.6,8 -3.8,1.4 -9,-2.8 -2.6,-2.8"/></g>`,
  // teardrop and cheek-star together
  (mc) => `<path d="M98 138 C93 146 93 152 98 154 C103 152 103 146 98 138 Z" fill="${mc}" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/><g transform="translate(150 150)" fill="${mc}" stroke="${S}" stroke-width="1"><polygon points="0,-9 2.6,-2.8 9,-2.8 3.8,1.4 5.6,8 0,4 -5.6,8 -3.8,1.4 -9,-2.8 -2.6,-2.8"/></g>`,
];

// Optional jester scepter (marotte) resting by a shoulder.
const PROP = [
  () => '',
  () => '',
  () => '',
  // marotte at the lower left
  ([a, b]) => `<path d="M40 238 L52 196" stroke="#8a5a2a" stroke-width="5" stroke-linecap="round"/><circle cx="54" cy="188" r="14" fill="${a}" stroke="${S}" stroke-width="3"/><path d="M44 180 l-8 -10 M64 180 l8 -10" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="40" cy="168" r="4" fill="${BELL}" stroke="${S}" stroke-width="1.5"/><circle cx="68" cy="168" r="4" fill="${BELL}" stroke="${S}" stroke-width="1.5"/><circle cx="50" cy="186" r="1.8" fill="${S}"/><circle cx="59" cy="186" r="1.8" fill="${S}"/><path d="M49 193 q5 4 10 0" fill="none" stroke="${S}" stroke-width="2"/>`,
  // marotte at the lower right
  ([a, b]) => `<path d="M200 238 L188 196" stroke="#8a5a2a" stroke-width="5" stroke-linecap="round"/><circle cx="186" cy="188" r="14" fill="${b}" stroke="${S}" stroke-width="3"/><path d="M176 180 l-8 -10 M196 180 l8 -10" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="172" cy="168" r="4" fill="${BELL}" stroke="${S}" stroke-width="1.5"/><circle cx="200" cy="168" r="4" fill="${BELL}" stroke="${S}" stroke-width="1.5"/><circle cx="182" cy="186" r="1.8" fill="${S}"/><circle cx="191" cy="186" r="1.8" fill="${S}"/><path d="M181 193 q5 4 10 0" fill="none" stroke="${S}" stroke-width="2"/>`,
];

// Faint theatrical backdrop behind the fool: harlequin diamonds, spotlight,
// stage curtains, confetti.
const BACKDROP = [
  () => '',
  () => '',
  () => `<g fill="#ffffff14">${[[40, 40], [120, 40], [200, 40], [80, 100], [160, 100], [40, 160], [120, 160], [200, 160], [80, 220], [160, 220]].map(([x, y]) => `<path d="M${x} ${y - 26} L${x + 22} ${y} L${x} ${y + 26} L${x - 22} ${y} Z"/>`).join('')}</g>`,
  () => `<ellipse cx="120" cy="120" rx="110" ry="120" fill="#ffffff18"/><ellipse cx="120" cy="110" rx="70" ry="80" fill="#ffffff14"/>`,
  () => `<g fill="#00000026">${[0, 1, 2].map((i) => `<path d="M${i * 18} 0 q10 120 0 240 L${i * 18 + 18} 240 q-8 -120 0 -240 Z"/>`).join('')}${[0, 1, 2].map((i) => `<path d="M${240 - i * 18} 0 q-10 120 0 240 L${240 - i * 18 - 18} 240 q8 -120 0 -240 Z"/>`).join('')}</g>`,
  () => `<g>${[[40, 50, '#f5c542'], [196, 64, '#f2f2f2'], [54, 190, '#f2c53d'], [188, 182, '#ffffffaa'], [210, 120, '#f5c542']].map(([x, y, c]) => `<rect x="${x}" y="${y}" width="7" height="7" rx="1.5" fill="${c}" transform="rotate(25 ${x} ${y})"/>`).join('')}</g>`,
];

const HAIR = [
  // rounded crop
  (c) => `<path d="M56 116 C56 68 86 42 120 42 C154 42 184 68 184 116 C184 96 168 84 150 86 C150 66 90 66 90 86 C72 84 56 96 56 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // centre part
  (c) => `<path d="M52 118 C52 66 86 44 120 44 C154 44 188 66 188 118 C188 98 172 86 154 88 C152 72 130 66 122 82 L120 84 L118 82 C110 66 88 72 86 88 C68 86 52 98 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // curly
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="3"><circle cx="74" cy="74" r="20"/><circle cx="104" cy="60" r="22"/><circle cx="138" cy="60" r="22"/><circle cx="168" cy="76" r="20"/><path d="M56 108 C56 80 84 58 120 58 C156 58 184 80 184 108 C184 94 168 86 150 88 C150 74 90 74 90 88 C72 86 56 94 56 108 Z"/></g>`,
  // short
  (c) => `<path d="M58 114 C58 70 86 46 120 46 C154 46 182 70 182 114 C182 100 170 90 150 92 C150 80 90 80 90 92 C70 90 58 100 58 114 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // bald
  () => '',
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, pair: PAIRS, backdrop: BACKDROP, collar: COLLAR, facepaint: FACEPAINT, cheeks: CHEEKS, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, mark: MARK, hair: HAIR, cap: CAP, prop: PROP };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const pair = p('pair');
  const paintc = pair[0];
  const markc = pair[1];
  const bg = normColor(options.backgroundColor) || p('bg');
  // The cap hides the crown hair so the belled points read cleanly.
  const capFrag = p('cap')(pair);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('backdrop')(),
    neck(skin),
    ears(skin),
    head(skin),
    p('collar')(pair),
    p('facepaint')(paintc),
    p('cheeks')(),
    p('brows')(hairc),
    p('eyes')(),
    p('nose')(),
    p('mouth')(),
    p('mark')(markc),
    capFrag ? '' : p('hair')(hairc),
    capFrag,
    p('prop')(pair),
  ];
  return svgDoc(options.size, layers);
}
