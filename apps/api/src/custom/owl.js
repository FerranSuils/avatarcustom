/*!
 * "owl" — seed-composed 2D avatar style. Cute front-facing owls.
 * HUGE round eyes ringed by feather discs (the surprised-wide stare is peak
 * owl), ear-tufts up top, a small hooked BEAK that carries the expression,
 * brow-feathers and breast patterns, plus a barn-owl heart-shaped face. Every
 * part is authored on the shared template (viewBox 0 0 240 240, face at
 * cx=120) so any tuft + hat + expression lines up. Expression-rich
 * (avataaars-grade beaks and eyes). Add entries to any array for variety.
 */
import { pickers, svgDoc, normColor, crownFill } from './hash.js';

const { idx } = pickers('owl');
const S = '#241d17';
const W = 4;
const MTH = '#3a1720'; // dark open-beak interior
const TNG = '#e5738a';

// Feathers — brown, snowy white, grey, tawny, rufous, sandy, dark… (12).
const FEATHER = ['#8a5a3c', '#f3ede0', '#9aa0a6', '#c98a4a', '#b5502f', '#7a5230', '#6f6a63', '#d9b382', '#a86e3c', '#5c4632', '#c2b280', '#e8ddc7'];
// Secondary / marking tones for patterns.
const MARK = ['#5c4632', '#3a2e22', '#f3ede0', '#d9b382', '#efe6d2', '#8a7a5c'];
// Pale facial-disc tones.
const DISC = ['#f3ede0', '#efe6d2', '#e8ddc7', '#f7f2e6', '#eae0cf'];
// Small hooked-beak horn tones.
const BEAKC = ['#e8a83c', '#d9932e', '#f0b84a', '#c9832a'];
// Night blue · forest · dusk purple · autumn · moonlit.
const BG = ['#2b3a67', '#1f2b4d', '#3a4a7a', '#22403a', '#2e5245', '#3c2f57', '#4a3a6b', '#5a3a2e', '#7a4a2e', '#42506b', '#e8b04a', '#c98a3c', '#dfe6f0', '#eae7d8'];
// Accent for hats.
const ACCENT = ['#8e5db0', '#4a6bb0', '#5b8c5a', '#c0553e', '#3aa6a6'];

// Body (feather-colored head/torso — owls read as one round tubby shape).
const body = (f) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${f}" stroke="${S}" stroke-width="${W}"/>`;

// The feather-disc rings around each huge eye — the owl signature. Fixed.
const eyeDiscs = (disc) =>
  `<circle cx="96" cy="116" r="26" fill="${disc}" stroke="${S}" stroke-width="2.5"/>` +
  `<circle cx="144" cy="116" r="26" fill="${disc}" stroke="${S}" stroke-width="2.5"/>` +
  `<circle cx="96" cy="116" r="19" fill="none" stroke="${S}" stroke-width="1.5" opacity="0.6"/>` +
  `<circle cx="144" cy="116" r="19" fill="none" stroke="${S}" stroke-width="1.5" opacity="0.6"/>`;

// Eye expression building blocks (shared anchors: cy 116, cx 96 / 144).
const owlEye = (cx, r = 15, pr = 9) =>
  `<circle cx="${cx}" cy="116" r="${r}" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx}" cy="117" r="${pr}" fill="${S}"/><circle cx="${cx - 3}" cy="112" r="3" fill="#fff"/>`;
const bigHeart = (cx, cy) =>
  `<path d="M${cx} ${cy + 11} C${cx - 14} ${cy} ${cx - 13} ${cy - 12} ${cx - 6} ${cy - 12} ` +
  `C${cx - 2} ${cy - 12} ${cx} ${cy - 9} ${cx} ${cy - 6} C${cx} ${cy - 9} ${cx + 2} ${cy - 12} ${cx + 6} ${cy - 12} ` +
  `C${cx + 13} ${cy - 12} ${cx + 14} ${cy} ${cx} ${cy + 11} Z" fill="#e8476b" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const bigX = (cx, cy) =>
  `<path d="M${cx - 10} ${cy - 10} L${cx + 10} ${cy + 10} M${cx + 10} ${cy - 10} L${cx - 10} ${cy + 10}" stroke="${S}" stroke-width="5.5" stroke-linecap="round"/>`;
const owlTear = (cx) =>
  `<path d="M${cx} 128 C${cx - 5} 140 ${cx - 5} 148 ${cx} 150 C${cx + 5} 148 ${cx + 5} 140 ${cx} 128 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`;

// EYES — big and expressive (surprised-wide is peak owl; 360-dizzy X-X).
const EYES = [
  // round huge stare
  () => owlEye(96) + owlEye(144),
  // hearts
  () => bigHeart(96, 116) + bigHeart(144, 116),
  // dizzy X-X — spun 360
  () => bigX(96, 116) + bigX(144, 116),
  // crying
  () => owlEye(96) + owlEye(144) + owlTear(84) + owlTear(156),
  // wink
  () => `<path d="M82 116 q14 10 28 0" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>` + owlEye(144),
  // squint-happy ^ ^
  () => `<path d="M82 118 Q96 104 110 118" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><path d="M130 118 Q144 104 158 118" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`,
  // surprised super-wide — peak owl
  () => owlEye(96, 19, 6) + owlEye(144, 19, 6),
  // closed content arcs
  () => `<path d="M82 112 Q96 124 110 112" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><path d="M130 112 Q144 124 158 112" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`,
  // side glance
  () => `<circle cx="96" cy="116" r="15" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="117" r="8" fill="${S}"/><circle cx="144" cy="116" r="15" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="151" cy="117" r="8" fill="${S}"/>`,
  // sleepy half-lidded
  () => `<path d="M81 114 q15 8 30 0" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><path d="M85 122 q11 4 22 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><path d="M129 114 q15 8 30 0" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><path d="M133 122 q11 4 22 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
];

// Small hooked-beak base — `line` draws the closed split. Takes (c).
const beakHook = (c, line) =>
  `<path d="M112 131 Q120 127 128 131 Q127 143 120 150 Q113 143 112 131 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>${line}`;

// BEAK — avataaars-grade "mouth" set on a small hooked beak. Takes (c).
// Index 5 is vomit (owl pellet!), 6 is scream/squawk.
const BEAK = [
  // smile — closed hook, gentle upturn
  (c) => beakHook(c, `<path d="M114 139 Q120 135 126 139" fill="none" stroke="${S}" stroke-width="2" stroke-linecap="round"/>`),
  // big laugh — hook open, dark interior
  (c) => `<ellipse cx="120" cy="146" rx="12" ry="10" fill="${MTH}" stroke="${S}" stroke-width="3"/>` +
    `<path d="M110 130 Q120 126 130 130 Q126 140 120 142 Q114 140 110 130 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M111 148 q9 6 18 0" fill="${TNG}" stroke="none"/>`,
  // grimace — clenched hook with a gritted split
  (c) => beakHook(c, `<path d="M114 139 l3 -3 l3 3 l3 -3 l3 3" fill="none" stroke="${S}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`),
  // tongue out — hook parted, tiny tongue
  (c) => beakHook(c, `<path d="M114 139 h12" stroke="${S}" stroke-width="2" stroke-linecap="round"/>`) +
    `<path d="M116 148 q4 9 8 0 Z" fill="${TNG}" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`,
  // eating — a little worm/tail dangling from the beak (dinner)
  (c) => beakHook(c, `<path d="M114 139 h12" stroke="${S}" stroke-width="2" stroke-linecap="round"/>`) +
    `<path d="M126 144 q10 2 8 12 q-2 8 -8 6" fill="none" stroke="#c98a5a" stroke-width="4" stroke-linecap="round"/>`,
  // vomit — coughing up a grey owl pellet (index 5, theme)
  (c) => beakHook(c, `<path d="M114 138 h12" stroke="${S}" stroke-width="2" stroke-linecap="round"/>`) +
    `<ellipse cx="120" cy="168" rx="9" ry="13" fill="#8f8a82" stroke="${S}" stroke-width="2.5"/>` +
    `<g stroke="${S}" stroke-width="1" fill="#6f6a63"><ellipse cx="116" cy="164" rx="2" ry="3"/><ellipse cx="123" cy="172" rx="2" ry="3"/></g>` +
    `<circle cx="120" cy="152" r="2.5" fill="#8f8a82" stroke="${S}" stroke-width="1.5"/>`,
  // scream / squawk — hook wide open (index 6)
  (c) => `<ellipse cx="120" cy="152" rx="13" ry="16" fill="${MTH}" stroke="${S}" stroke-width="3"/>` +
    `<path d="M110 128 Q120 124 130 128 Q126 138 120 140 Q114 138 110 128 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M112 158 q8 7 16 0" fill="${TNG}" stroke="none"/>`,
  // sad — closed hook, split curves down
  (c) => beakHook(c, `<path d="M114 137 Q120 143 126 137" fill="none" stroke="${S}" stroke-width="2" stroke-linecap="round"/>`),
  // serious — flat split
  (c) => beakHook(c, `<path d="M114 139 h12" stroke="${S}" stroke-width="2" stroke-linecap="round"/>`),
  // disbelief — wavy split
  (c) => beakHook(c, `<path d="M113 139 q3 -4 6 0 t6 0" fill="none" stroke="${S}" stroke-width="2" stroke-linecap="round"/>`),
  // surprised — small round open beak
  (c) => `<ellipse cx="120" cy="141" rx="7" ry="10" fill="${c}" stroke="${S}" stroke-width="3"/><ellipse cx="120" cy="143" rx="3" ry="5" fill="${MTH}"/>`,
  // hoot — little round mid-hoot beak (theme)
  (c) => `<path d="M112 130 Q120 126 128 130 Q126 138 120 139 Q114 138 112 130 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="120" cy="147" rx="5" ry="6" fill="${MTH}" stroke="${S}" stroke-width="2.5"/>`,
];

// FACE — the facial-disc shape, incl. the barn-owl heart face. Takes (f, disc).
const FACE = [
  // plain (rely on the eye-disc rings)
  () => '',
  // barn-owl heart face
  (f, disc) => `<path d="M120 74 C104 60 78 62 72 84 C66 104 74 128 88 150 C100 168 112 176 120 178 C128 176 140 168 152 150 C166 128 174 104 168 84 C162 62 136 60 120 74 Z" fill="${disc}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>`,
  // round pale disc
  (f, disc) => `<ellipse cx="120" cy="120" rx="60" ry="56" fill="${disc}" opacity="0.85" stroke="${S}" stroke-width="2.5"/>`,
  // soft bandit mask across the eyes
  () => `<path d="M62 116 Q120 94 178 116 Q120 142 62 116 Z" fill="${S}" opacity="0.16"/>`,
];

// BROWS — feather brows above the discs. Takes (f).
const BROWS = [
  () => '',
  // angry V
  () => `<path d="M74 96 L104 106 M166 96 L136 106" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // worried
  () => `<path d="M76 100 Q92 92 106 98 M164 100 Q148 92 134 98" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // bushy feather brows
  (f) => `<g fill="${f}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M72 98 L108 96 L104 105 L74 107 Z"/><path d="M168 98 L132 96 L136 105 L166 107 Z"/></g>`,
  // raised surprised
  () => `<path d="M74 92 Q90 86 106 92 M166 92 Q150 86 134 92" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
];

// PATTERN — breast feather markings on the lower body. Takes (m).
const PATTERN = [
  () => '',
  // spots (snowy owl)
  (m) => `<g fill="${m}" opacity="0.55">${[[100, 176], [120, 184], [140, 176], [110, 194], [130, 194], [120, 166]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5"/>`).join('')}</g>`,
  // vertical streaks
  (m) => `<g stroke="${m}" stroke-width="4" stroke-linecap="round" opacity="0.55"><path d="M100 164 v28"/><path d="M114 168 v26"/><path d="M128 168 v26"/><path d="M142 164 v28"/></g>`,
  // horizontal bars
  (m) => `<g stroke="${m}" stroke-width="3.5" stroke-linecap="round" opacity="0.5"><path d="M98 170 h44"/><path d="M96 180 h48"/><path d="M100 190 h40"/></g>`,
  // chevrons
  (m) => `<g fill="none" stroke="${m}" stroke-width="3.5" opacity="0.55">${[168, 180, 192].map((y) => `<path d="M104 ${y} L120 ${y - 6} L136 ${y}"/>`).join('')}</g>`,
  // heart belly
  (m) => `<path d="M120 188 C112 180 100 182 100 192 C100 201 110 206 120 214 C130 206 140 201 140 192 C140 182 128 180 120 188 Z" fill="${m}" opacity="0.5"/>`,
];

// TUFTS — ear-tufts up top. Hidden when a hat is worn. Takes (f).
const TUFTS = [
  () => '',
  // great-horned — two big tufts
  (f) => `<g fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M74 52 L60 14 L96 44 Z"/><path d="M166 52 L180 14 L144 44 Z"/></g>`,
  // small rounded tufts
  (f) => `<g fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M78 50 C72 30 78 20 90 24 C86 34 90 44 96 48 Z"/><path d="M162 50 C168 30 162 20 150 24 C154 34 150 44 144 48 Z"/></g>`,
  // asymmetric — one up, one flopped
  (f) => `<g fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M76 52 L64 16 L98 46 Z"/><path d="M164 50 C178 40 186 48 180 60 C172 56 168 54 158 52 Z"/></g>`,
  // wide-set little horns
  (f) => `<g fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M68 54 L56 22 L88 48 Z"/><path d="M172 54 L184 22 L152 48 Z"/></g>`,
  // tiny center tuft
  (f) => `<path d="M120 44 C114 26 118 16 126 12 C122 22 127 31 132 33 C124 37 122 40 120 44 Z" fill="${f}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
];

// HAT — a SINGLE wide silhouette over the dome (never a narrow crown with a
// skullcap behind). Takes accent color.
const HAT = [
  () => '',
  () => '',
  // graduation cap — wise owl! wide mortarboard + tassel
  () => crownFill('#2a2c34', S) +
    `<path d="M120 40 L188 62 L120 84 L52 62 Z" fill="#2a2c34" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M120 62 L120 50 L150 50" fill="none" stroke="#f5c542" stroke-width="2.5"/>` +
    `<circle cx="150" cy="50" r="4" fill="#f5c542"/><path d="M150 50 l0 14" stroke="#f5c542" stroke-width="3"/><path d="M145 64 h10 l-3 9 h-4 Z" fill="#f5c542" stroke="${S}" stroke-width="1"/>`,
  // floppy nightcap
  (a) => `<path d="M54 96 C54 56 88 40 120 40 C150 40 180 54 186 84 C190 104 200 108 214 104 C206 118 190 120 178 112 C168 104 150 96 120 96 Z" fill="${a}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><circle cx="210" cy="104" r="8" fill="${a}" stroke="${S}" stroke-width="${W}"/>`,
];

// GLASSES — fitted to the big eyes (cx 96/144, cy 116). Mostly none.
const GLASSES = [
  () => '',
  () => '',
  // round wire glasses
  () => `<g fill="none" stroke="${S}" stroke-width="3.5"><circle cx="96" cy="116" r="20"/><circle cx="144" cy="116" r="20"/><path d="M116 116 h8"/><path d="M76 112 l-12 -3"/><path d="M164 112 l12 -3"/></g>`,
  // half-moon reading glasses
  () => `<g fill="none" stroke="${S}" stroke-width="3.5"><path d="M78 118 a18 12 0 0 0 36 0"/><path d="M126 118 a18 12 0 0 0 36 0"/><path d="M114 118 h12"/><path d="M78 118 l-12 -4"/><path d="M162 118 l12 -4"/></g>`,
];

// ACCESSORY — wise-owl props. Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  // an open book held below
  () => `<g transform="translate(120 210)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M0 -6 C-14 -14 -30 -14 -34 -10 L-34 12 C-30 8 -14 8 0 16 C14 8 30 8 34 12 L34 -10 C30 -14 14 -14 0 -6 Z" fill="#c9704a"/><path d="M0 -6 L0 16" fill="none"/><path d="M-28 -4 h20 M-28 3 h20 M8 -4 h20 M8 3 h20" stroke="#ffffff" stroke-width="1.5" opacity="0.7"/></g>`,
  // a branch perch across the bottom
  () => `<path d="M20 230 Q120 222 220 230 L220 238 Q120 232 20 238 Z" fill="#7a5230" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><g fill="#5b8c5a" stroke="${S}" stroke-width="2" stroke-linejoin="round"><path d="M60 226 C50 216 40 216 34 220 C42 224 54 226 60 226 Z"/><path d="M180 226 C190 216 200 216 206 220 C198 224 186 226 180 226 Z"/></g>`,
  // a little mouse friend in the corner
  () => `<g transform="translate(204 200)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><ellipse cx="0" cy="6" rx="18" ry="13" fill="#a9a5a0"/><circle cx="-12" cy="-4" r="7" fill="#a9a5a0"/><circle cx="-17" cy="-8" r="4.5" fill="#a9a5a0"/><path d="M14 10 q16 2 18 -8" fill="none" stroke="${S}" stroke-width="2"/><circle cx="-11" cy="-4" r="1.6" fill="${S}"/><circle cx="-19" cy="-2" r="1.4" fill="#e58fa2"/></g>`,
  // a full moon glowing in the corner
  () => `<circle cx="204" cy="40" r="22" fill="#f7f2d8" stroke="${S}" stroke-width="2.5"/><g fill="#e6dfb8" opacity="0.7"><circle cx="198" cy="34" r="4"/><circle cx="210" cy="44" r="3"/><circle cx="200" cy="48" r="2.5"/></g>`,
];

const CATS = { bg: BG, feather: FEATHER, markColor: MARK, discColor: DISC, beakColor: BEAKC, accentColor: ACCENT, face: FACE, pattern: PATTERN, brows: BROWS, eyes: EYES, beak: BEAK, glasses: GLASSES, tufts: TUFTS, hat: HAT, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const feather = p('feather');
  const mark = p('markColor');
  const disc = p('discColor');
  const beakC = p('beakColor');
  const accentC = p('accentColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // The hat hides the ear-tufts so they never poke through the crown.
  const hatFrag = p('hat')(accentC);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    body(feather),
    p('face')(feather, disc),
    p('pattern')(mark),
    eyeDiscs(disc),
    p('brows')(feather),
    p('eyes')(),
    p('beak')(beakC),
    p('glasses')(),
    hatFrag ? '' : p('tufts')(feather),
    hatFrag,
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
