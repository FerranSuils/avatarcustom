/*!
 * "pharaoh" — seed-composed 2D avatar style. Egyptian god-kings.
 * All parts authored on one template (viewBox 0 0 240 240, face at cx=120)
 * so every combination fits: a striped nemes head-cloth (or crown) frames the
 * face, a uraeus cobra rears at the brow, kohl-lined almond eyes, a false
 * ceremonial beard, and a broad usekh collar over the shoulders. The nemes is
 * a full head-cloth, so no hair is ever shown. Add entries to any array to vary.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('pharaoh');
const S = '#2a1c0e';
const W = 4;

const GOLD = '#e8b93a';
const GOLDD = '#b8862a';
const WHITE = '#f2ede0';
const RED = '#b0202a';
const LAPIS = '#2748b0';
const TURQ = '#2ca6a4';
const CARN = '#b0402a';
const GREEN = '#2a7d4f';
const BEARDC = '#241c14';

// Golden, bronze and brown complexions.
const SKIN = [
  '#e6b06a', '#d99a52', '#cf8c46', '#c07a38', '#b06a2e',
  '#9c5a28', '#8a4e24', '#d8a860', '#c68a40', '#7a4420', '#e0a858',
];
// The second colour of the nemes stripes (gold is the constant first colour).
const STRIPE = ['#1f57c8', '#b0202a', '#1f8a7a', '#25408f', '#2a7d4f', '#3350a0'];
// Royal blue, gold, tomb teal, sandstone, deep lapis…
const BG = [
  '#1f3a8a', '#25408f', '#b8862a', '#a3781f', '#1f5a54',
  '#1c4a46', '#c9a86a', '#d8bd82', '#142a6e', '#1a234f',
  '#8a5a2a', '#2a6a60', '#b0902f', '#3a4f9c', '#7a4a24',
];

const head = (skin) =>
  `<path d="M120 44 C174 44 188 90 188 128 C188 176 156 206 120 206 C84 206 52 176 52 128 C52 90 66 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const shoulders = (skin) =>
  `<path d="M36 240 L36 216 C36 200 76 192 120 192 C164 192 204 200 204 216 L204 240 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const neck = (skin) =>
  `<path d="M104 190 h32 v16 q0 8 -16 8 q-16 0 -16 -8 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// The uraeus cobra emblem that rears at the centre of the brow.
const uraeus =
  `<g stroke="${S}" stroke-width="1.5" stroke-linejoin="round">` +
  `<path d="M120 92 C113 84 116 72 120 66 C124 72 127 84 120 92 Z" fill="${GOLD}"/>` +
  `<path d="M112 80 q8 -12 16 0 q-8 -4 -16 0 Z" fill="${RED}"/>` +
  `<circle cx="120" cy="64" r="3.5" fill="${GOLD}"/>` +
  `<circle cx="118" cy="64" r="0.9" fill="${S}"/><circle cx="122" cy="64" r="0.9" fill="${S}"/>` +
  `</g>`;

// The striped nemes head-cloth: crown dome, headband and two side lappets.
const nemesCloth = (stripe, { broad = false, plain = false } = {}) => {
  const li = broad ? 74 : 80;
  const ri = 240 - li;
  const lo = broad ? 36 : 42;
  const ro = 240 - lo;
  let s =
    `<path d="M52 88 C52 50 84 32 120 32 C156 32 188 50 188 88 Q120 82 52 88 Z" fill="${GOLD}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M${li} 86 L${li} 206 L${lo} 210 L${lo - 4} 120 L52 86 Z" fill="${GOLD}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M${ri} 86 L${ri} 206 L${ro} 210 L${ro + 4} 120 L188 86 Z" fill="${GOLD}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
  if (!plain) {
    s += `<g stroke="${stripe}" stroke-width="5" stroke-linecap="round">`;
    s += [[94, 146, 48], [86, 154, 56], [76, 164, 64], [66, 174, 72], [58, 182, 80]]
      .map(([x1, x2, y]) => `<path d="M${x1} ${y} L${x2} ${y}"/>`).join('');
    const lys = [102, 116, 130, 144, 158, 172, 186, 198];
    s += lys.map((y) => `<path d="M${lo + 8} ${y} L${li - 2} ${y}"/>`).join('');
    s += lys.map((y) => `<path d="M${ri + 2} ${y} L${ro - 8} ${y}"/>`).join('');
    s += `</g>`;
  }
  return s;
};

// The tall white crown (hedjet).
const hedjet =
  `<path d="M104 66 C100 28 108 6 120 4 C132 6 140 28 136 66 Z" fill="${WHITE}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;

// The blue war crown (khepresh) — a domed helmet studded with gold discs.
const khepresh = (() => {
  const studs = [];
  for (let r = 0; r < 5; r++) {
    for (let c = 0; c < 7; c++) {
      const x = 62 + c * 16 + (r % 2 ? 8 : 0);
      const y = 50 + r * 15;
      if (x > 54 && x < 186) studs.push(`<circle cx="${x}" cy="${y}" r="2.4"/>`);
    }
  }
  return `<path d="M50 118 C50 58 84 32 120 32 C156 32 190 58 190 118 C190 100 176 92 160 96 C150 88 90 88 80 96 C64 92 50 100 50 118 Z" fill="#1f57c8" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<g fill="${GOLD}" opacity="0.9">${studs.join('')}</g>`;
})();

// HEADDRESS — the nemes always suppresses hair (it is a full head-cloth).
const HEADDRESS = [
  // classic nemes
  (stripe) => nemesCloth(stripe) + uraeus,
  // nemes crowned with the white hedjet
  (stripe) => nemesCloth(stripe) + hedjet + uraeus,
  // blue war crown
  () => khepresh + uraeus,
  // nemes with broad lappets
  (stripe) => nemesCloth(stripe, { broad: true }) + uraeus,
  // plain gold nemes
  (stripe) => nemesCloth(stripe, { plain: true }) + uraeus,
  // double crown (hedjet within a red deshret band)
  (stripe) => nemesCloth(stripe) + hedjet +
    `<path d="M103 42 Q120 36 137 42 L137 54 Q120 48 103 54 Z" fill="${RED}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` + uraeus,
  // nemes with twin ostrich plumes
  (stripe) => nemesCloth(stripe) +
    `<g stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M110 62 C104 24 108 8 113 6 C114 26 116 46 118 62 Z" fill="${WHITE}"/><path d="M130 62 C136 24 132 8 127 6 C126 26 124 46 122 62 Z" fill="${WHITE}"/><path d="M113 12 v46 M127 12 v46" stroke="${GOLDD}" stroke-width="1.5"/></g>` + uraeus,
];

// Strong, straight brows.
const BROWS = [
  () => `<path d="M84 108 h26" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M130 108 h26" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  () => `<path d="M84 108 q13 -5 26 0" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M130 108 q13 -5 26 0" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // extended toward the temple (echoing the kohl)
  () => `<path d="M82 108 h28 l7 -3" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M158 108 h-28 l-7 -3" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // angled, commanding
  () => `<path d="M84 105 l26 4" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M156 105 l-26 4" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // thinner refined
  () => `<path d="M85 108 h24" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M131 108 h24" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  // high arch
  () => `<path d="M84 106 q13 -7 26 -1" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><path d="M130 105 q13 -6 26 1" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`,
];

// Kohl-lined almond eye centred at cx; `dir` points the liner flick outward.
const almond = (cx, dir, { iris = S, w = 14, up = 12, dn = 7, flick = 12, r = 4.5 } = {}) =>
  `<path d="M${cx - w} 126 Q${cx} ${126 - up} ${cx + w} 126 Q${cx} ${126 + dn} ${cx - w} 126 Z" fill="#fff" stroke="${S}" stroke-width="2.5"/>` +
  `<circle cx="${cx}" cy="126" r="${r}" fill="${iris}"/>` +
  `<path d="M${cx - w} 126 Q${cx} ${125 - up} ${cx + w} 125" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` +
  `<path d="M${cx + dir * w} 125 l${dir * flick} -3" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` +
  `<path d="M${cx - w + 1} 129 q${w - 1} 4 ${2 * (w - 1)} -3" fill="none" stroke="${S}" stroke-width="2" stroke-linecap="round"/>`;

const EYES = [
  // classic kohl almond
  () => almond(98, -1) + almond(142, 1),
  // lapis irises
  () => almond(98, -1, { iris: LAPIS, r: 5 }) + almond(142, 1, { iris: LAPIS, r: 5 }),
  // heavy kohl with a lower line
  () => almond(98, -1, { up: 13 }) + almond(142, 1, { up: 13 }) +
    `<path d="M85 132 q13 5 26 -2" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M129 132 q13 5 26 -2" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // wide and alert
  () => almond(98, -1, { w: 16, up: 13, r: 5 }) + almond(142, 1, { w: 16, up: 13, r: 5 }),
  // serene half-closed
  () => `<path d="M84 125 Q98 131 112 125" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M84 125 l-10 -2" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M156 125 Q142 131 128 125" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M156 125 l10 -2" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // falcon eyes with wedjat tails
  () => almond(98, -1) + almond(142, 1) +
    `<path d="M84 133 l-9 7 M84 133 q-1 8 4 12" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><path d="M156 133 l9 7 M156 133 q1 8 -4 12" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  // green irises
  () => almond(98, -1, { iris: GREEN, r: 5 }) + almond(142, 1, { iris: GREEN, r: 5 }),
  // bold double liner
  () => almond(98, -1) + almond(142, 1) +
    `<path d="M86 119 q12 -4 24 -1" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><path d="M130 118 q12 -3 24 1" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
];

const NOSE = [
  () => '',
  () => `<path d="M120 108 v28" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><path d="M112 138 q8 6 16 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<path d="M120 112 v24" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><path d="M113 140 q-3 4 1 6 M127 140 q3 4 -1 6" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  () => `<path d="M120 130 q-5 10 -2 14 q3 2 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<path d="M120 116 v22" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><path d="M115 140 h10" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
];

const MOUTH = [
  () => `<path d="M106 166 Q120 174 134 166" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M108 168 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // full lips
  () => `<path d="M108 165 Q120 160 132 165 Q120 174 108 165 Z" fill="#a0512e" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M106 166 Q120 172 134 166" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M110 167 q10 3 20 0" fill="none" stroke="${S}" stroke-width="2" stroke-linecap="round"/>`,
  () => `<path d="M107 167 q13 3 26 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M110 167 q10 4 20 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
];

// The broad usekh collar: gold body, gem-bead rows and a beaded fringe.
const usekh = (arcs, { drops = true, terminals = false } = {}) =>
  `<g stroke="${S}" stroke-width="2" stroke-linejoin="round">` +
  `<path d="M56 198 Q120 182 184 198 Q192 224 180 240 L60 240 Q48 224 56 198 Z" fill="${GOLD}"/>` +
  arcs.map((c, i) => `<path d="M${70 - i * 4} ${208 + i * 9} Q120 ${196 + i * 9} ${170 + i * 4} ${208 + i * 9}" fill="none" stroke="${c}" stroke-width="6"/>`).join('') +
  (drops
    ? `<g fill="${arcs[arcs.length - 1]}" stroke="${S}" stroke-width="1">${Array.from({ length: 13 }, (_, k) => { const t = k / 12; const x = Math.round(64 + t * 112); const y = Math.round(235 - Math.sin(t * Math.PI) * 3); return `<circle cx="${x}" cy="${y}" r="3"/>`; }).join('')}</g>`
    : '') +
  (terminals ? `<g fill="${GOLDD}" stroke="${S}" stroke-width="1.5"><circle cx="58" cy="200" r="7"/><circle cx="182" cy="200" r="7"/></g>` : '') +
  `<path d="M98 190 Q120 200 142 190" fill="none" stroke="${S}" stroke-width="2"/>` +
  `</g>`;

const COLLAR = [
  () => '',
  () => usekh([TURQ, LAPIS, GOLD]),
  () => usekh([CARN, GOLD, TURQ]),
  () => usekh([LAPIS, TURQ, CARN], { terminals: true }),
  () => usekh([GOLD, GOLDD, GOLD]),
  () => usekh([TURQ, CARN, LAPIS], { terminals: true }),
  () => usekh([LAPIS, TURQ, CARN, GOLD]),
];

// False ceremonial beard (straight, plaited) — several, plus none.
const BEARD = [
  () => '',
  () => '',
  // short plaited
  () => `<path d="M108 200 h24 l-2 22 q-10 6 -20 0 Z" fill="${BEARDC}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><g stroke="#000" stroke-width="1.5" opacity="0.35"><path d="M110 207 h20 M111 213 h18 M113 219 h14"/></g>`,
  // long straight plaited with a gold tie
  () => `<path d="M108 200 h24 l-1 34 q-11 6 -22 0 Z" fill="${BEARDC}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><g stroke="#000" stroke-width="1.5" opacity="0.35"><path d="M110 208 h20 M110 216 h20 M111 224 h18"/></g><rect x="108" y="228" width="24" height="4" fill="${GOLD}" stroke="${S}" stroke-width="1"/>`,
  // curved-tip (Osiris) beard
  () => `<path d="M108 200 h24 l-1 28 q3 11 -11 13 q-9 -1 -8 -9 q6 3 10 -2 q-2 -16 -4 -30 Z" fill="${BEARDC}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><g stroke="#000" stroke-width="1.5" opacity="0.35"><path d="M110 208 h20 M111 216 h18 M113 224 h13"/></g>`,
  // braided with gold bands
  () => `<path d="M108 200 h24 l-1 32 q-11 6 -22 0 Z" fill="${BEARDC}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><g fill="${GOLD}" stroke="${S}" stroke-width="1"><rect x="108" y="209" width="24" height="4"/><rect x="109" y="219" width="22" height="4"/><rect x="110" y="229" width="20" height="4"/></g>`,
];

// Optional royal accessories.
const ACCESSORY = [
  () => '',
  () => '',
  // ankh held at the shoulder
  () => `<g transform="translate(168 206)" stroke="${S}" stroke-width="2" stroke-linejoin="round"><circle cx="0" cy="-7" r="6" fill="none" stroke="${GOLD}" stroke-width="4"/><path d="M0 -1 v18 M-9 5 h18" stroke="${GOLD}" stroke-width="4" stroke-linecap="round"/></g>`,
  // gold ear studs on the lappets
  () => `<circle cx="66" cy="150" r="4" fill="${GOLD}" stroke="${S}" stroke-width="1.5"/><circle cx="174" cy="150" r="4" fill="${GOLD}" stroke="${S}" stroke-width="1.5"/>`,
  // scarab on the brow
  () => `<g stroke="${S}" stroke-width="1.5" stroke-linejoin="round"><ellipse cx="120" cy="100" rx="7" ry="8" fill="${TURQ}"/><path d="M113 98 l-6 -2 M113 102 l-6 2 M127 98 l6 -2 M127 102 l6 2" stroke-width="1.8"/><path d="M120 92 v16" stroke-width="1.2"/></g>`,
  // eye-of-Horus mark on the cheek
  () => `<g stroke="${S}" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M138 148 q10 -7 21 -1"/><path d="M159 147 q-8 7 -21 3"/><path d="M147 154 v7 l-4 5"/><path d="M154 155 l5 9"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, stripe: STRIPE, headdress: HEADDRESS, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, collar: COLLAR, beard: BEARD, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = SKIN[idx(seed, 'skin', SKIN.length)];
  const stripe = STRIPE[idx(seed, 'stripe', STRIPE.length)];
  const bg = normColor(options.backgroundColor) || BG[idx(seed, 'bg', BG.length)];
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    shoulders(skin),
    neck(skin),
    head(skin),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(),
    p('headdress')(stripe),
    p('collar')(),
    p('beard')(),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
