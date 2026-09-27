/*!
 * "reaper" — seed-composed 2D avatar style. Spooky-fun grim reapers: a dark
 * hood/cowl framing a skull or deeply shadowed face. All parts authored on one
 * template (viewBox 0 0 240 240, face at cx=120) so every combination fits.
 * The hood covers all hair, so there is no hair category. Add entries to any
 * array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('reaper');
const S = '#20202a';
const W = 4;
const H = '#0b0b10'; // hollow / void (sockets, nasal gap, cowl interior)

// Hood cloth: black, dark grey, deep purple, deep blue, sickly green, gloom.
const HOODC = ['#101014', '#1a1a20', '#242430', '#2a2138', '#1c2436', '#2b1f2b', '#0e1410', '#332a3f'];
// Eye-socket glow pinpoints: green, red, blue, white, purple, amber.
const GLOW = ['#57ff5a', '#ff3b3b', '#3aa0ff', '#f2f2f2', '#b45cff', '#ff9a3c'];
// Moody backdrops: graveyard night, void black, sickly green, blood red, cold fog, purple gloom.
const BG = ['#12161f', '#0a0a0e', '#14251a', '#241016', '#1b2430', '#1d1424', '#0f1a18', '#26202c', '#101820', '#1a1410', '#0d1512', '#201a26'];

const teeth = '#e9e4d5';

// A shadowed skull (jaw drawn behind, cranium in front) sized to sit inside the cowl.
const skull = (bone) =>
  `<path d="M96 176 C96 194 106 202 120 202 C134 202 144 194 144 176 Z" fill="${bone}" stroke="${S}" stroke-width="3"/>` +
  `<path d="M120 66 C158 66 172 98 172 128 C172 150 160 166 146 174 L94 174 C80 166 68 150 68 128 C68 98 82 66 120 66 Z" fill="${bone}" stroke="${S}" stroke-width="3"/>`;

// Dark interior of the cowl; the face base sits just inside it, leaving a shadow ring.
const inner = `<ellipse cx="120" cy="130" rx="60" ry="76" fill="${H}"/>`;

// A glowing pinpoint (halo + core) for an eye socket.
const glow = (x, y, g) => `<circle cx="${x}" cy="${y}" r="9" fill="${g}" opacity="0.28"/><circle cx="${x}" cy="${y}" r="4.5" fill="${g}"/>`;
const glowSmall = (x, y, g) => `<circle cx="${x}" cy="${y}" r="7" fill="${g}" opacity="0.25"/><circle cx="${x}" cy="${y}" r="3" fill="${g}"/>`;
const flame = (x, g) => `<path d="M${x} 104 q6 -12 0 -22 q-6 10 -8 4 q-2 8 8 18 Z" fill="${g}" opacity="0.55"/>`;

const HOOD = [
  // classic peaked cowl
  (c) => `<path d="M120 14 C70 14 44 54 40 106 C36 154 40 208 40 240 L200 240 C200 208 204 154 200 106 C196 54 170 14 120 14 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>${inner}`,
  // tall sharp peak
  (c) => `<path d="M120 8 C64 12 42 56 40 108 C38 156 42 206 40 240 L200 240 C198 206 202 156 200 108 C198 56 176 12 120 8 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M120 8 L120 40" stroke="${S}" stroke-width="2" opacity="0.3"/>${inner}`,
  // wide slouch
  (c) => `<path d="M120 22 C60 20 34 60 30 108 C26 158 30 206 28 240 L212 240 C210 206 214 158 210 108 C206 60 180 20 120 22 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>${inner}`,
  // tattered lower edge
  (c) => `<path d="M120 14 C70 14 44 54 40 106 C36 154 40 208 40 240 L52 226 L64 240 L76 226 L88 240 L100 226 L112 240 L124 226 L136 240 L148 226 L160 240 L172 226 L184 240 L196 226 L200 240 C200 208 204 154 200 106 C196 54 170 14 120 14 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>${inner}`,
  // pointed with draped side folds
  (c) => `<path d="M120 12 C66 14 42 56 40 106 C36 154 40 208 40 240 L200 240 C200 208 204 154 200 106 C198 56 174 14 120 12 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M70 60 Q60 130 72 226" fill="none" stroke="${S}" stroke-width="2" opacity="0.28"/><path d="M170 60 Q180 130 168 226" fill="none" stroke="${S}" stroke-width="2" opacity="0.28"/>${inner}`,
  // low draped
  (c) => `<path d="M120 26 C62 26 38 64 36 110 C34 156 38 206 36 240 L204 240 C202 206 206 156 204 110 C202 64 178 26 120 26 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>${inner}`,
  // hunched, asymmetric drape
  (c) => `<path d="M118 14 C66 16 44 56 42 106 C34 156 36 210 34 240 L202 240 C204 208 206 152 200 104 C194 54 168 14 118 14 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M60 70 Q52 140 66 230" fill="none" stroke="${S}" stroke-width="2" opacity="0.25"/>${inner}`,
  // ragged high collar
  (c) => `<path d="M120 16 C70 16 46 56 42 106 C38 154 42 208 42 240 L198 240 C198 208 202 154 198 106 C194 56 170 16 120 16 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M56 200 L70 222 L84 200 L98 224 L120 204 L142 224 L156 200 L170 222 L184 200" fill="none" stroke="${S}" stroke-width="2" opacity="0.3"/>${inner}`,
];

const FACEBASE = [
  // shadow void
  () => `<ellipse cx="120" cy="130" rx="52" ry="66" fill="#0d0d13"/>`,
  // deeper shadow with a faint underlit cheek
  () => `<ellipse cx="120" cy="130" rx="52" ry="66" fill="#101018"/><ellipse cx="120" cy="150" rx="30" ry="26" fill="#171722" opacity="0.8"/>`,
  // aged bone skull
  () => skull('#cfc9b8'),
  // pale bone skull
  () => skull('#e6e0cf'),
  // undead greenish skull
  () => skull('#bcc9ad'),
];

const BROW = [
  () => '',
  // subtle shadowed ridge
  () => `<path d="M80 104 q16 -6 30 -1" fill="none" stroke="#2a2a33" stroke-width="4" stroke-linecap="round" opacity="0.7"/><path d="M130 103 q14 -5 30 1" fill="none" stroke="#2a2a33" stroke-width="4" stroke-linecap="round" opacity="0.7"/>`,
  // heavy bony ridge (bone highlight)
  () => `<path d="M78 106 q18 -8 34 -2" fill="none" stroke="#b8b2a0" stroke-width="4" stroke-linecap="round" opacity="0.5"/><path d="M128 104 q16 -6 34 2" fill="none" stroke="#b8b2a0" stroke-width="4" stroke-linecap="round" opacity="0.5"/>`,
  // angry angled ridge
  () => `<path d="M82 102 L112 114" stroke="#2a2a33" stroke-width="5" stroke-linecap="round" opacity="0.75"/><path d="M158 102 L128 114" stroke="#2a2a33" stroke-width="5" stroke-linecap="round" opacity="0.75"/>`,
];

const SOCKETS = [
  // round hollows
  (g) => `<ellipse cx="96" cy="122" rx="15" ry="17" fill="${H}"/><ellipse cx="144" cy="122" rx="15" ry="17" fill="${H}"/>` + glow(96, 124, g) + glow(144, 124, g),
  // tall oval hollows
  (g) => `<ellipse cx="96" cy="122" rx="12" ry="19" fill="${H}"/><ellipse cx="144" cy="122" rx="12" ry="19" fill="${H}"/>` + glow(96, 124, g) + glow(144, 124, g),
  // angry slanted
  (g) => `<path d="M80 110 L112 120 L108 134 L84 132 Z" fill="${H}"/><path d="M160 110 L128 120 L132 134 L156 132 Z" fill="${H}"/>` + glow(98, 124, g) + glow(142, 124, g),
  // square sockets
  (g) => `<rect x="82" y="108" width="28" height="30" rx="5" fill="${H}"/><rect x="130" y="108" width="28" height="30" rx="5" fill="${H}"/>` + glow(96, 124, g) + glow(144, 124, g),
  // deep tiny pinpoints in big hollows
  (g) => `<ellipse cx="96" cy="122" rx="16" ry="18" fill="${H}"/><ellipse cx="144" cy="122" rx="16" ry="18" fill="${H}"/>` + glowSmall(96, 124, g) + glowSmall(144, 124, g),
  // wide sockets with a lower slant
  (g) => `<path d="M78 112 Q96 106 114 114 L110 132 Q96 138 82 132 Z" fill="${H}"/><path d="M162 112 Q144 106 126 114 L130 132 Q144 138 158 132 Z" fill="${H}"/>` + glow(97, 124, g) + glow(143, 124, g),
  // flaming sockets
  (g) => `<ellipse cx="96" cy="122" rx="14" ry="16" fill="${H}"/><ellipse cx="144" cy="122" rx="14" ry="16" fill="${H}"/>` + flame(96, g) + flame(144, g) + glow(96, 124, g) + glow(144, 124, g),
  // menacing mismatched pair
  (g) => `<ellipse cx="96" cy="122" rx="17" ry="19" fill="${H}"/><ellipse cx="144" cy="123" rx="11" ry="12" fill="${H}"/>` + glow(96, 123, g) + glowSmall(144, 123, g),
];

const NOSE = [
  // inverted heart
  () => `<path d="M120 142 C116 148 110 150 110 155 C110 159 116 160 120 156 C124 160 130 159 130 155 C130 150 124 148 120 142 Z" fill="${H}"/>`,
  // triangle
  () => `<path d="M120 140 L111 156 L129 156 Z" fill="${H}"/>`,
  // two slots
  () => `<path d="M114 142 q-4 8 0 14" fill="none" stroke="${H}" stroke-width="5" stroke-linecap="round"/><path d="M126 142 q4 8 0 14" fill="none" stroke="${H}" stroke-width="5" stroke-linecap="round"/>`,
  // single hole
  () => `<ellipse cx="120" cy="150" rx="6" ry="9" fill="${H}"/>`,
  // upside-down T slot
  () => `<path d="M120 140 v14 M112 154 h16" stroke="${H}" stroke-width="5" stroke-linecap="round"/>`,
];

const MOUTH = [
  // single row grin
  () => `<g fill="${teeth}" stroke="${S}" stroke-width="2">${[94, 105, 116, 127, 138].map((x) => `<rect x="${x}" y="176" width="9" height="14" rx="1.5"/>`).join('')}</g>`,
  // gritted grid
  () => `<g stroke="${S}" stroke-width="2"><rect x="92" y="174" width="56" height="20" rx="3" fill="${teeth}"/><path d="M92 184 H148"/>${[104, 116, 128, 140].map((x) => `<path d="M${x} 174 V194"/>`).join('')}</g>`,
  // wide grin, six teeth
  () => `<g fill="${teeth}" stroke="${S}" stroke-width="2">${[90, 101, 112, 123, 134, 145].map((x) => `<rect x="${x}" y="176" width="8" height="15" rx="1.5"/>`).join('')}</g>`,
  // jagged fangs
  () => `<rect x="92" y="172" width="56" height="6" fill="${teeth}" stroke="${S}" stroke-width="1.5"/><g fill="${teeth}" stroke="${S}" stroke-width="1.5" stroke-linejoin="round">${[94, 106, 118, 130, 142].map((x) => `<path d="M${x} 178 l6 0 l-3 12 Z"/>`).join('')}</g>`,
  // open cavity with upper teeth
  () => `<path d="M96 174 Q120 178 144 174 L142 190 Q120 200 98 190 Z" fill="${H}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><g fill="${teeth}">${[102, 112, 122, 132].map((x) => `<rect x="${x - 3}" y="173" width="7" height="8"/>`).join('')}</g>`,
  // gap-tooth grin
  () => `<g fill="${teeth}" stroke="${S}" stroke-width="2">${[94, 106, 130, 142].map((x) => `<rect x="${x}" y="176" width="9" height="14" rx="1.5"/>`).join('')}</g>`,
  // stitched clench
  () => `<path d="M96 184 h48" stroke="${teeth}" stroke-width="3"/><g stroke="${teeth}" stroke-width="2">${[104, 116, 128, 140].map((x) => `<path d="M${x} 179 v10"/>`).join('')}</g>`,
  // screaming cavity
  () => `<path d="M92 172 Q120 178 148 172 L146 194 Q120 204 94 194 Z" fill="${H}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><g fill="${teeth}">${[100, 110, 120, 130, 140].map((x) => `<rect x="${x - 3}" y="172" width="6" height="7"/>`).join('')}</g>`,
];

const SCYTHE = [
  () => '',
  () => '',
  // over the left shoulder
  () => `<path d="M42 238 L92 30" stroke="#5a4326" stroke-width="6" stroke-linecap="round"/><path d="M92 30 C60 12 24 20 12 48 C40 34 70 36 96 46 Z" fill="#c3c9cf" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // over the right shoulder
  () => `<path d="M198 238 L148 30" stroke="#5a4326" stroke-width="6" stroke-linecap="round"/><path d="M148 30 C180 12 216 20 228 48 C200 34 170 36 144 46 Z" fill="#c3c9cf" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // left shoulder, glowing green blade
  () => `<path d="M42 238 L92 30" stroke="#463320" stroke-width="6" stroke-linecap="round"/><path d="M92 30 C58 12 22 20 10 50 C40 34 70 36 96 46 Z" fill="#b6f2c8" stroke="#3aa06a" stroke-width="3" stroke-linejoin="round"/><path d="M92 30 C58 12 22 20 10 50 C40 34 70 36 96 46 Z" fill="#57ff9a" opacity="0.3"/>`,
  // right shoulder, long curved blade
  () => `<path d="M200 238 L150 26" stroke="#5a4326" stroke-width="6" stroke-linecap="round"/><path d="M150 26 C186 10 222 26 226 58 C210 40 182 36 150 46 Z" fill="#c3c9cf" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
];

const WISP = [
  () => '',
  () => '',
  // faint cold aura
  () => `<ellipse cx="120" cy="120" rx="96" ry="108" fill="#5a6cff" opacity="0.06"/><ellipse cx="120" cy="120" rx="72" ry="86" fill="#5a6cff" opacity="0.06"/>`,
  // green mist aura
  () => `<ellipse cx="120" cy="126" rx="100" ry="112" fill="#57ff8a" opacity="0.07"/>`,
  // soul wisps drifting up the left
  () => `<g fill="#9ad8ff" opacity="0.5">${[[30, 72], [22, 106], [32, 142]].map(([x, y]) => `<path d="M${x} ${y} q-7 -10 0 -20 q7 10 0 20 Z"/>`).join('')}</g>`,
  // soul wisps on both sides
  () => `<g fill="#c9b6ff" opacity="0.5">${[[28, 80], [212, 80], [24, 134], [216, 134]].map(([x, y]) => `<path d="M${x} ${y} q-6 -9 0 -18 q6 9 0 18 Z"/>`).join('')}</g>`,
];

const RELIC = [
  () => '',
  () => '',
  // a lit candle at the lower left
  () => `<rect x="40" y="196" width="12" height="34" rx="2" fill="#e6dfc8" stroke="${S}" stroke-width="2"/><path d="M46 196 v-8" stroke="${S}" stroke-width="1.5"/><path d="M46 178 q-6 6 0 12 q6 -6 0 -12 Z" fill="#ffb648"/><ellipse cx="46" cy="186" rx="3" ry="5" fill="#ff7a1f" opacity="0.6"/>`,
  // an hourglass at the lower right
  () => `<g stroke="${S}" stroke-width="2.5"><rect x="182" y="196" width="28" height="4" fill="#c9b98a"/><rect x="182" y="232" width="28" height="4" fill="#c9b98a"/><path d="M186 200 L206 200 L198 216 L206 232 L186 232 L194 216 Z" fill="#6b4a2a"/></g><path d="M194 216 L198 216 L196 228 Z" fill="#e6c878"/>`,
  // a bony hand reaching up at the lower right
  () => `<g fill="#cfc9b6" stroke="${S}" stroke-width="1.5"><rect x="150" y="204" width="6" height="24" rx="3"/><rect x="160" y="200" width="6" height="28" rx="3"/><rect x="170" y="202" width="6" height="26" rx="3"/><rect x="180" y="206" width="6" height="22" rx="3"/><path d="M148 226 h42 v10 q-21 6 -42 0 Z"/></g>`,
  // a small hovering skull at the upper right
  () => `<g transform="translate(202 172)" fill="#d9d3c2" stroke="${S}" stroke-width="2"><circle cx="0" cy="0" r="10"/><rect x="-6" y="7" width="12" height="6" rx="1"/></g><circle cx="198.5" cy="171" r="2.4" fill="${H}"/><circle cx="205.5" cy="171" r="2.4" fill="${H}"/>`,
];

const COLLAR = [
  () => '',
  // dark robe neck fold
  () => `<path d="M84 196 L120 220 L156 196 L164 214 Q120 236 76 214 Z" fill="#161620" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // exposed ribcage
  () => `<g stroke="#cfc9b6" stroke-width="4" fill="none" opacity="0.9"><path d="M120 196 V236"/>${[204, 214, 224].map((y, i) => `<path d="M120 ${y} q-24 ${4 + i * 2} -30 ${16 + i * 2} M120 ${y} q24 ${4 + i * 2} 30 ${16 + i * 2}"/>`).join('')}</g>`,
  // bone collar with a vertebra
  () => `<g fill="#cfc9b6" stroke="${S}" stroke-width="2"><path d="M78 206 q42 22 84 0 l4 12 q-46 24 -92 0 Z"/><circle cx="120" cy="224" r="6"/></g>`,
  // tattered cloth collar
  () => `<path d="M80 200 L92 216 L100 202 L112 218 L120 204 L128 218 L140 202 L148 216 L160 200 L166 216 Q120 236 74 216 Z" fill="#1a1622" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
];

const CATS = { bg: BG, hoodColor: HOODC, glow: GLOW, wisp: WISP, scythe: SCYTHE, hood: HOOD, faceBase: FACEBASE, brow: BROW, sockets: SOCKETS, nose: NOSE, mouth: MOUTH, collar: COLLAR, relic: RELIC };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const hoodc = p('hoodColor');
  const g = p('glow');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('wisp')(),
    p('scythe')(),
    p('hood')(hoodc),
    p('faceBase')(),
    p('brow')(),
    p('sockets')(g),
    p('nose')(),
    p('mouth')(),
    p('collar')(),
    p('relic')(),
  ];
  return svgDoc(options.size, layers);
}
