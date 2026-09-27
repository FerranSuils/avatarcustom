/*!
 * "mime" — seed-composed 2D avatar style. Classic French mime: solid white
 * face-paint, thin black marks, a tilted beret, a Breton-striped collar and
 * theatrical expressions. All parts authored on one template (viewBox
 * 0 0 240 240, face at cx=120) so every combination fits. A beret suppresses
 * the crown hair (it bakes in a little peeking fringe instead). Add entries to
 * any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('mime');
const S = '#17171f'; // classic near-black
const W = 4;
const INK = '#17171f'; // black face marks
const LIP = '#c0392b'; // classic red lip
const STRIPE = '#20202a'; // Breton stripe / shirt dark

// White & off-white face paint.
const FACE = ['#ffffff', '#fdfdfb', '#fbf7f0', '#f7f3ea', '#fffef9', '#f8f6f1'];
// Neat natural hair (peeks under the beret; full when bare-headed).
const HAIRC = ['#2b2b2b', '#4a3222', '#6f4e37', '#a85a2a', '#caa14a', '#7a7a7a', '#171717'];
// Beret colours — mostly black, a few theatrical accents.
const BERETC = ['#20202a', '#20202a', '#7a2233', '#254a7a', '#2d5a3d', '#3a3a42', '#4a3a5a'];
// Theatrical backdrops: grey, black, spotlight cream, deep red, blue, plum…
const BG = ['#8a8f98', '#2a2a30', '#f3ead6', '#6e1f28', '#2c3e63', '#4a3355', '#d9d9df', '#3a3a42', '#7a2f3a', '#33506e', '#5a4a68', '#e8e2d4'];

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="14" ry="19" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="14" ry="19" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// Neat hair, shown only when there is no beret.
const HAIR = [
  // short side part
  (c) => `<path d="M52 112 C52 68 84 44 120 44 C156 44 188 68 188 112 C188 94 174 84 156 88 C156 72 92 70 88 90 C78 74 60 82 52 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // slicked back
  (c) => `<path d="M54 110 C54 66 86 46 120 46 C154 46 186 66 186 110 C182 96 176 92 168 94 C160 78 80 78 72 94 C64 92 58 96 54 110 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // short crop
  (c) => `<path d="M56 114 C56 70 86 48 120 48 C154 48 184 70 184 114 C184 100 172 92 156 94 C156 82 84 82 84 94 C68 92 56 100 56 114 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // tidy centre part
  (c) => `<path d="M54 112 C54 66 86 46 120 46 C154 46 186 66 186 112 C182 96 172 90 158 92 C158 76 122 74 120 88 C118 74 82 76 82 92 C68 90 58 96 54 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 50 L120 86" stroke="${S}" stroke-width="2" opacity="0.5"/>`,
  // very short / receding
  (c) => `<path d="M60 106 C62 74 88 54 120 54 C152 54 178 74 180 106 C176 96 168 92 158 94 C154 84 86 84 82 94 C72 92 64 96 60 106 Z" fill="${c}" stroke="${S}" stroke-width="${W}" opacity="0.95"/>`,
];

// White face-paint base + classic black mime marks (layers with the eyes).
const MARKS = [
  () => '',
  () => '',
  // classic vertical lines through each eye
  () => `<path d="M98 104 V118 M98 134 V150" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="M142 104 V118 M142 134 V150" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
  // single tear under the left eye
  () => `<path d="M98 138 C94 148 94 156 98 160 C102 156 102 148 98 138 Z" fill="${INK}"/>`,
  // single tear under the right eye
  () => `<path d="M142 138 C138 148 138 156 142 160 C146 156 146 148 142 138 Z" fill="${INK}"/>`,
  // Pierrot diamonds above & below both eyes
  () => `<g fill="${INK}"><path d="M98 104 L103 114 L98 124 L93 114 Z"/><path d="M98 130 L103 140 L98 150 L93 140 Z"/><path d="M142 104 L147 114 L142 124 L137 114 Z"/><path d="M142 130 L147 140 L142 150 L137 140 Z"/></g>`,
  // curved sad accents under the eyes
  () => `<path d="M88 138 Q98 150 108 140" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="M132 138 Q142 150 152 140" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
  // dramatic: eye lines + a single tear
  () => `<path d="M98 104 V116 M142 104 V116" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="M142 138 C138 148 138 156 142 160 C146 156 146 148 142 138 Z" fill="${INK}"/>`,
];

// Theatrical eyes.
const EYES = [
  // wide open
  () => `<g>${[98, 142].map((x) => `<ellipse cx="${x}" cy="126" rx="11" ry="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="${x}" cy="127" r="6" fill="${INK}"/><circle cx="${x - 2}" cy="123" r="2" fill="#fff"/>`).join('')}</g>`,
  // surprised (very round)
  () => `<g>${[98, 142].map((x) => `<circle cx="${x}" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="${x}" cy="127" r="6" fill="${INK}"/><circle cx="${x - 2}" cy="123" r="2" fill="#fff"/>`).join('')}</g>`,
  // wink (left closed)
  () => `<path d="M87 127 Q98 120 109 127" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="142" cy="126" rx="11" ry="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="6" fill="${INK}"/><circle cx="140" cy="123" r="2" fill="#fff"/>`,
  // sad (looking down, upper lids drawn)
  () => `<g>${[98, 142].map((x) => `<ellipse cx="${x}" cy="128" rx="11" ry="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="${x}" cy="132" r="6" fill="${INK}"/><path d="M${x - 12} 122 Q${x} 116 ${x + 12} 122" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`).join('')}</g>`,
  // half-lidded (sleepy dramatic)
  () => `<path d="M86 124 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 124 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="130" r="4" fill="${INK}"/><circle cx="142" cy="130" r="4" fill="${INK}"/>`,
  // neutral almond
  () => `<g>${[98, 142].map((x) => `<path d="M${x - 12} 126 Q${x} 118 ${x + 12} 126 Q${x} 134 ${x - 12} 126 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="${x}" cy="126" r="5" fill="${INK}"/>`).join('')}</g>`,
  // looking up (dramatic)
  () => `<g>${[98, 142].map((x) => `<ellipse cx="${x}" cy="126" rx="11" ry="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="${x}" cy="121" r="6" fill="${INK}"/><circle cx="${x - 2}" cy="118" r="2" fill="#fff"/>`).join('')}</g>`,
  // serene closed with lashes
  () => `<path d="M86 126 Q98 133 110 126" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 126 Q142 133 154 126" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M110 126 l5 3 M130 126 l-5 3" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
];

// Thin black brows.
const BROWS = [
  () => `<path d="M87 106 Q98 99 109 105" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="M131 105 Q142 99 153 106" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<path d="M87 106 h22" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="M131 106 h22" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
  // raised / surprised
  () => `<path d="M87 100 Q98 92 109 99" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="M131 99 Q142 92 153 100" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
  // worried (inner-up)
  () => `<path d="M88 102 L108 108" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="M152 102 L132 108" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
  // quizzical (one raised)
  () => `<path d="M87 106 h22" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="M131 99 Q142 92 153 100" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
];

// Subtle nose (mostly none).
const NOSE = [
  () => '',
  () => '',
  () => `<path d="M120 132 q-4 9 -1 12 q3 2 5 0" fill="none" stroke="${INK}" stroke-width="2.5" stroke-linecap="round"/>`,
];

const MOUTH = [
  // neutral line
  () => `<path d="M106 168 h28" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`,
  // small red smile
  () => `<path d="M106 164 Q120 176 134 164" fill="none" stroke="${LIP}" stroke-width="5" stroke-linecap="round"/>`,
  // surprised o
  () => `<ellipse cx="120" cy="168" rx="9" ry="11" fill="${LIP}" stroke="${S}" stroke-width="3"/><ellipse cx="120" cy="170" rx="4" ry="5" fill="#7a1d16"/>`,
  // sad frown
  () => `<path d="M106 172 Q120 158 134 172" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`,
  // pursed red lips
  () => `<path d="M110 166 q10 -6 20 0 q-6 9 -10 9 q-4 0 -10 -9 Z" fill="${LIP}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M120 168 v7" stroke="#7a1d16" stroke-width="2"/>`,
  // wide grin with teeth
  () => `<path d="M100 162 Q120 182 140 162 Q120 172 100 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 162 h40" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // slight open (neutral)
  () => `<ellipse cx="120" cy="168" rx="12" ry="6" fill="none" stroke="${INK}" stroke-width="3.5"/>`,
  // red neutral line
  () => `<path d="M106 167 Q120 171 134 167" fill="none" stroke="${LIP}" stroke-width="5" stroke-linecap="round"/>`,
];

// Breton-striped white shirt shared base.
const shirt =
  `<path d="M40 240 C44 206 80 192 120 192 C160 192 196 206 200 240 Z" fill="#ffffff" stroke="${S}" stroke-width="${W}"/>` +
  `<g fill="${STRIPE}"><rect x="92" y="198" width="56" height="7" rx="3"/><rect x="66" y="210" width="108" height="7" rx="3"/><rect x="52" y="222" width="136" height="7" rx="3"/><rect x="44" y="234" width="152" height="6" rx="3"/></g>`;

const COLLAR = [
  // plain Breton
  () => shirt,
  // Breton + black neckerchief
  () => shirt + `<path d="M102 192 L120 214 L138 192 Z" fill="${STRIPE}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M112 196 q8 6 16 0" fill="none" stroke="#000" stroke-width="2" opacity="0.4"/>`,
  // Breton + ruffle collar
  () => shirt + `<g fill="#ffffff" stroke="${S}" stroke-width="3">${[92, 108, 124, 140, 156].map((x) => `<circle cx="${x}" cy="196" r="11"/>`).join('')}</g>`,
  // Breton + suspenders
  () => shirt + `<path d="M98 196 L102 240 M142 196 L138 240" stroke="${STRIPE}" stroke-width="8" stroke-linecap="round" fill="none"/><rect x="94" y="206" width="10" height="6" rx="1.5" fill="#caa14a"/><rect x="136" y="206" width="10" height="6" rx="1.5" fill="#caa14a"/>`,
  // dark shirt + white neckerchief bow
  () => `<path d="M40 240 C44 206 80 192 120 192 C160 192 196 206 200 240 Z" fill="${STRIPE}" stroke="${S}" stroke-width="${W}"/><g fill="#ffffff" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M120 200 L98 190 L98 214 Z"/><path d="M120 200 L142 190 L142 214 Z"/><circle cx="120" cy="202" r="7"/></g>`,
  // Breton + bow tie
  () => shirt + `<g fill="${STRIPE}" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M120 200 L100 192 L100 212 Z"/><path d="M120 200 L140 192 L140 212 Z"/><rect x="114" y="196" width="12" height="12" rx="2"/></g>`,
];

// Tilted beret (some none → hair shows). Takes (beretColor, hairColor);
// bakes a little peeking fringe of the given hair colour.
const BERET = [
  () => '',
  () => '',
  // classic tilted beret
  (c, h) => `<g><path d="M62 86 C64 76 78 72 92 74 C104 66 136 66 148 74 C162 72 176 76 178 86 C178 80 170 76 160 78 C160 72 80 72 80 78 C70 76 62 80 62 86 Z" fill="${h}" stroke="${S}" stroke-width="3"/><g transform="rotate(-12 120 58)"><path d="M58 64 C58 40 86 30 122 30 C160 30 184 44 184 60 C184 72 148 76 118 76 C90 76 58 74 58 64 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><ellipse cx="118" cy="72" rx="64" ry="9" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="150" cy="30" r="5" fill="${c}" stroke="${S}" stroke-width="2.5"/></g></g>`,
  // beret tilted the other way
  (c, h) => `<g><path d="M62 86 C64 76 78 72 92 74 C104 66 136 66 148 74 C162 72 176 76 178 86 C178 80 170 76 160 78 C160 72 80 72 80 78 C70 76 62 80 62 86 Z" fill="${h}" stroke="${S}" stroke-width="3"/><g transform="rotate(12 120 58)"><path d="M56 60 C56 44 80 30 118 30 C154 30 182 40 182 64 C182 74 150 76 122 76 C92 76 56 72 56 60 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><ellipse cx="122" cy="72" rx="64" ry="9" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="90" cy="30" r="5" fill="${c}" stroke="${S}" stroke-width="2.5"/></g></g>`,
  // beret with a headband trim
  (c, h) => `<g><path d="M62 86 C64 76 78 72 92 74 C104 66 136 66 148 74 C162 72 176 76 178 86 C178 80 170 76 160 78 C160 72 80 72 80 78 C70 76 62 80 62 86 Z" fill="${h}" stroke="${S}" stroke-width="3"/><g transform="rotate(-10 120 60)"><path d="M58 62 C58 40 86 32 120 32 C156 32 184 44 184 62 L184 70 C184 82 56 82 56 70 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M56 70 h128" stroke="${S}" stroke-width="2" opacity="0.5"/><circle cx="148" cy="32" r="5" fill="${c}" stroke="${S}" stroke-width="2.5"/></g></g>`,
  // snug centred beret with a top nub
  (c, h) => `<g><path d="M62 86 C64 76 78 72 92 74 C104 66 136 66 148 74 C162 72 176 76 178 86 C178 80 170 76 160 78 C160 72 80 72 80 78 C70 76 62 80 62 86 Z" fill="${h}" stroke="${S}" stroke-width="3"/><g transform="rotate(-6 120 58)"><path d="M60 66 C60 42 88 34 120 34 C152 34 180 42 180 66 C180 76 150 78 120 78 C90 78 60 76 60 66 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M120 34 q22 2 40 16" fill="none" stroke="#ffffff" stroke-width="3" opacity="0.15"/><circle cx="120" cy="32" r="6" fill="${c}" stroke="${S}" stroke-width="2.5"/></g></g>`,
  // flat wide beret
  (c, h) => `<g><path d="M62 86 C64 76 78 72 92 74 C104 66 136 66 148 74 C162 72 176 76 178 86 C178 80 170 76 160 78 C160 72 80 72 80 78 C70 76 62 80 62 86 Z" fill="${h}" stroke="${S}" stroke-width="3"/><g transform="rotate(-8 120 58)"><ellipse cx="120" cy="52" rx="70" ry="26" fill="${c}" stroke="${S}" stroke-width="${W}"/><ellipse cx="120" cy="70" rx="60" ry="9" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="120" cy="26" r="5" fill="${c}" stroke="${S}" stroke-width="2.5"/></g></g>`,
];

// Optional props: a white-glove hand, a red rose, a boutonnière tear.
const ACCESSORY = [
  () => '',
  () => '',
  // white glove hand at the shoulder (invisible-box gesture)
  () => `<g transform="translate(188 208)"><path d="M-9 8 C-15 2 -13 -10 -4 -10 C-2 -17 7 -15 6 -8 C13 -10 17 -3 12 3 C17 8 12 16 3 15 C1 20 -8 16 -9 8 Z" fill="#ffffff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M-8 9 q10 4 19 0" fill="none" stroke="${S}" stroke-width="2"/></g>`,
  // red rose at the lapel
  () => `<g transform="translate(66 210)"><path d="M6 4 l12 12" stroke="#2d5a3d" stroke-width="3"/><path d="M12 10 q7 -2 9 -9 q-9 0 -9 9 Z" fill="#3fbf6f" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/><circle cx="0" cy="0" r="8" fill="${LIP}" stroke="${S}" stroke-width="2"/><path d="M-4 -1 a4 4 0 0 1 8 0 M-4 2 a4 3 0 0 0 8 0" fill="none" stroke="#7a1d16" stroke-width="1.5"/></g>`,
  // a shiny boutonnière + a single glove finger-point
  () => `<g transform="translate(188 208)"><path d="M-9 8 C-15 2 -13 -10 -4 -10 C-2 -17 7 -15 6 -8 C13 -10 17 -3 12 3 C17 8 12 16 3 15 C1 20 -8 16 -9 8 Z" fill="#ffffff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/></g>`,
];

const CATS = { bg: BG, face: FACE, hairColor: HAIRC, beretColor: BERETC, collar: COLLAR, hair: HAIR, beret: BERET, marks: MARKS, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const face = p('face');
  const hairc = p('hairColor');
  const beretc = p('beretColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // A beret hides the crown hair (and bakes in its own peeking fringe).
  const beretFrag = p('beret')(beretc, hairc);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('collar')(),
    ears(face),
    head(face),
    beretFrag ? '' : p('hair')(hairc),
    p('marks')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(),
    beretFrag,
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
