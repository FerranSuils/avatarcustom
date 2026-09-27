/*!
 * "genie" — seed-composed 2D avatar style. Magical genies:
 * signature silk turban (center jewel + feather plume), a topknot curl that
 * pokes out the top, bold kohl-lined eyes, gold hoop earrings, curled facial
 * hair and a wisp of lamp-smoke below. All parts authored on one template
 * (viewBox 0 0 240 240, face at cx=120) so every combination fits.
 * The turban ALWAYS suppresses crown hair — only the topknot shows.
 * Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('genie');
const S = '#2a2233';   // deep aubergine outline
const W = 4;
const DARK = '#20232b'; // pupils / kohl liner
const GOLD = '#e6b23c';
const GOLDD = '#c98f2a';

// Genie blue / violet / teal tints PLUS warm golds & human tones.
const SKIN = ['#8fbdea', '#6f9fe0', '#7f8fda', '#9a7fd6', '#6fc3c0', '#8ed0c8', '#f2c48a', '#e0a463', '#c68642', '#9c6640', '#6b4526', '#ffdcc0'];
// The topknot/curl is dark natural hair (the turban hides the rest).
const HAIRC = ['#2b2b2b', '#1f1f1f', '#4a3222', '#3a2a20', '#5b4636', '#6f4e37'];
// Silk turban colours: purple, teal, crimson, royal blue, gold, emerald, ruby, indigo.
const TURBANC = ['#7b3fb0', '#1fa3a3', '#c0392b', '#2a5cd0', '#e0b23c', '#2e9e6b', '#b0453f', '#3b57b0'];
const JEWELC = ['#e74c3c', '#2ecc71', '#3498db', '#f1c40f', '#9b59b6'];
const PLUMEC = ['#fdf3e3', '#f1c40f', '#e74c3c', '#2ecc71', '#8fd0ff'];
const IRISG = ['#4a2f1a', '#2b2b2b', '#3a5f8a', '#5a3a7a'];
const BG = ['#efe0f7', '#e2d0f2', '#d9c4ef', '#d0e8e6', '#c2e6e2', '#f7ecc9', '#f2e2b8', '#f7dcd6', '#efc9c2', '#d6dcf5', '#cfd6f0', '#dcd2ef', '#e8dcf5'];

const ears = (skin) =>
  `<ellipse cx="55" cy="134" rx="14" ry="18" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="134" rx="14" ry="18" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const neck = (skin) =>
  `<path d="M100 190 L100 206 C62 212 40 230 36 240 L204 240 C200 230 178 212 140 206 L140 190 Z" fill="${skin}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;

// A topknot / curl of hair that pokes out the top of the turban (always shown).
const TOPKNOT = [
  (c) => `<path d="M120 40 C118 28 118 20 120 14 C122 20 122 28 120 40 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><circle cx="120" cy="13" r="6" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  (c) => `<circle cx="120" cy="22" r="9" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 31 L120 40" stroke="${S}" stroke-width="${W}"/>`,
  (c) => `<path d="M120 40 C112 32 112 22 120 16 C122 24 128 26 130 20 C132 30 126 38 120 40 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
];

// Turban building blocks (dome sits above the brows so the face reads clean).
const turbanDome = (tc, extra) =>
  `<path d="M50 96 C50 52 84 32 120 32 C156 32 190 52 190 96 C168 82 72 82 50 96 Z" fill="${tc}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  (extra || '') +
  `<path d="M48 88 C80 78 160 78 192 88 L190 100 C160 90 80 90 50 100 Z" fill="${tc}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const folds =
  `<path d="M60 84 C92 72 148 72 180 84" fill="none" stroke="${S}" stroke-width="2" opacity="0.35"/>` +
  `<path d="M56 74 C92 60 148 60 184 74" fill="none" stroke="${S}" stroke-width="2" opacity="0.35"/>`;
const jewelFrag = (jc) =>
  `<g stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><ellipse cx="120" cy="66" rx="6" ry="4" fill="${GOLD}"/><path d="M120 54 L131 66 L120 80 L109 66 Z" fill="${jc}"/><path d="M120 54 L131 66 L120 66 Z" fill="#fff" opacity="0.3"/></g>`;
const plumeFrag = (pc) =>
  `<path d="M112 40 C92 30 84 10 96 2 C98 20 112 30 120 40 Z" fill="${pc}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/><path d="M100 8 C104 18 110 28 116 38" fill="none" stroke="${S}" stroke-width="1.2" opacity="0.5"/>`;

// SIGNATURE turban: plain, jeweled, plumed, striped, tall, grand, double.
const TURBAN = [
  // 0 plain wrap (small centre jewel)
  (tc, jc, pc) => turbanDome(tc, folds) + `<circle cx="120" cy="70" r="5" fill="${jc}" stroke="${S}" stroke-width="2.5"/>`,
  // 1 jeweled (big faceted centre jewel)
  (tc, jc, pc) => turbanDome(tc, folds) + jewelFrag(jc),
  // 2 plumed (jewel + feather plume)
  (tc, jc, pc) => turbanDome(tc, folds) + plumeFrag(pc) + jewelFrag(jc),
  // 3 striped silk
  (tc, jc, pc) => turbanDome(tc, `<path d="M58 78 C90 64 150 64 182 78" fill="none" stroke="#ffffff" stroke-width="4" opacity="0.22"/><path d="M52 90 C88 76 152 76 188 90" fill="none" stroke="#ffffff" stroke-width="4" opacity="0.22"/>`) + `<circle cx="120" cy="70" r="5" fill="${jc}" stroke="${S}" stroke-width="2.5"/>`,
  // 4 tall wrap
  (tc, jc, pc) => `<path d="M54 96 C54 44 84 18 120 18 C156 18 186 44 186 96 C166 82 74 82 54 96 Z" fill="${tc}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M60 78 C92 62 148 62 180 78" fill="none" stroke="${S}" stroke-width="2" opacity="0.35"/><path d="M48 88 C80 78 160 78 192 88 L190 100 C160 90 80 90 50 100 Z" fill="${tc}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` + jewelFrag(jc),
  // 5 grand (gold band + plume + jewel)
  (tc, jc, pc) => turbanDome(tc, folds) + `<path d="M48 86 C80 76 160 76 192 86 L191 92 C160 82 80 82 49 92 Z" fill="${GOLD}" stroke="${S}" stroke-width="1.5"/>` + plumeFrag(pc) + jewelFrag(jc),
  // 6 double-wrap (extra fold line + ringed jewel)
  (tc, jc, pc) => turbanDome(tc, folds) + `<path d="M52 94 C88 80 152 80 188 94" fill="none" stroke="${S}" stroke-width="2.5" opacity="0.5"/><circle cx="120" cy="70" r="6" fill="${jc}" stroke="${GOLD}" stroke-width="3"/>`,
];

// Bold expressive eyes with kohl liner. Both eyes share one inner() at 98 & 142.
const eyePair = (inner) => `<g>${[98, 142].map((x, i) => inner(x, i === 0 ? -1 : 1)).join('')}</g>`;
const EYES = [
  // 0 bold round + kohl wing
  (ec) => eyePair((x, d) => `<ellipse cx="${x}" cy="126" rx="12" ry="10" fill="#fff" stroke="${S}" stroke-width="2.5"/><circle cx="${x}" cy="126" r="6.5" fill="${ec}"/><circle cx="${x}" cy="126" r="3" fill="${DARK}"/><circle cx="${x - 2}" cy="123" r="1.6" fill="#fff"/><path d="M${x - 12} 118 Q${x} 112 ${x + 12} 118" fill="none" stroke="${DARK}" stroke-width="3.5" stroke-linecap="round"/><path d="M${x + d * 12} 126 l${d * 7} 0" stroke="${DARK}" stroke-width="3" stroke-linecap="round"/>`),
  // 1 sharp almond wing
  (ec) => eyePair((x, d) => `<path d="M${x - 12} 127 Q${x} 118 ${x + 12} 127 Q${x} 132 ${x - 12} 127 Z" fill="#fff" stroke="${DARK}" stroke-width="3" stroke-linejoin="round"/><circle cx="${x}" cy="125" r="5.5" fill="${ec}"/><circle cx="${x}" cy="125" r="2.6" fill="${DARK}"/><path d="M${x + d * 12} 127 l${d * 8} -3" stroke="${DARK}" stroke-width="3" stroke-linecap="round"/>`),
  // 2 intense narrow
  (ec) => eyePair((x, d) => `<path d="M${x - 12} 124 q12 -3 24 0" fill="none" stroke="${DARK}" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="${x}" cy="128" rx="10" ry="6" fill="#fff" stroke="${S}" stroke-width="2"/><circle cx="${x}" cy="128" r="4.5" fill="${ec}"/><circle cx="${x}" cy="128" r="2.2" fill="${DARK}"/><path d="M${x + d * 11} 125 l${d * 7} -2" stroke="${DARK}" stroke-width="2.5" stroke-linecap="round"/>`),
  // 3 wide commanding
  (ec) => eyePair((x, d) => `<circle cx="${x}" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="2.5"/><circle cx="${x}" cy="126" r="7" fill="${ec}"/><circle cx="${x}" cy="126" r="3.4" fill="${DARK}"/><circle cx="${x - 3}" cy="122" r="2" fill="#fff"/><path d="M${x - 12} 115 Q${x} 108 ${x + 12} 115" fill="none" stroke="${DARK}" stroke-width="3.5" stroke-linecap="round"/>`),
  // 4 smouldering half-lid
  (ec) => eyePair((x, d) => `<path d="M${x - 12} 123 Q${x} 118 ${x + 12} 123" fill="none" stroke="${DARK}" stroke-width="4" stroke-linecap="round"/><path d="M${x - 11} 127 Q${x} 134 ${x + 11} 127 Z" fill="#fff" stroke="${S}" stroke-width="2"/><circle cx="${x}" cy="128" r="5" fill="${ec}"/><circle cx="${x}" cy="128" r="2.5" fill="${DARK}"/>`),
  // 5 sly wink (left closed)
  (ec) => `<path d="M86 126 q12 6 24 0" fill="none" stroke="${DARK}" stroke-width="4" stroke-linecap="round"/><path d="M80 118 q6 -4 12 -1" fill="none" stroke="${DARK}" stroke-width="3" stroke-linecap="round"/><ellipse cx="142" cy="126" rx="12" ry="10" fill="#fff" stroke="${S}" stroke-width="2.5"/><circle cx="142" cy="126" r="6.5" fill="${ec}"/><circle cx="142" cy="126" r="3" fill="${DARK}"/><circle cx="140" cy="123" r="1.6" fill="#fff"/><path d="M130 118 Q142 112 154 118" fill="none" stroke="${DARK}" stroke-width="3.5" stroke-linecap="round"/><path d="M154 126 l7 0" stroke="${DARK}" stroke-width="3" stroke-linecap="round"/>`,
];

// Thick confident brows.
const BROWS = [
  () => `<path d="M84 106 q13 -6 26 -2" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M130 104 q13 -4 26 2" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  () => `<path d="M84 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M130 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  () => `<path d="M84 104 q13 5 26 1" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M130 105 q13 -4 26 -1" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  () => `<path d="M84 108 q13 -9 26 -3" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M130 105 q13 -6 26 3" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  () => `<path d="M86 102 l24 6" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M130 108 l24 -6" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  () => `<path d="M84 105 q13 -3 26 -1 q-13 5 -26 3 Z" fill="${S}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/><path d="M130 104 q13 -2 26 1 q-13 4 -26 2 Z" fill="${S}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
];

// Strong noses.
const NOSE = [
  () => `<path d="M120 130 q-7 14 -3 18 q4 3 8 1" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<path d="M118 130 q-8 12 -5 17 q5 4 12 2" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<path d="M120 132 L112 148 q8 4 16 0 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M116 130 q-6 12 -2 16 q6 3 12 0 q4 -4 -2 -16" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
  () => `<path d="M120 130 q-8 14 -4 18 q4 3 8 1 M120 148 q6 1 10 -2" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
];

// Confident grin, sly smile, big toothy grin, smirk, neutral, laugh, glossy.
const MOUTH = [
  () => `<path d="M102 162 Q120 178 138 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M104 164 q16 8 32 -3" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M100 160 Q120 182 140 160 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 160 h40" stroke="${S}" stroke-width="4"/><path d="M114 160 v6 M126 160 v6" stroke="${S}" stroke-width="2"/>`,
  () => `<path d="M106 164 q14 7 28 -3" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M134 161 l6 -2" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<path d="M104 166 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M104 160 Q120 186 136 160 Z" fill="#a83a52" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 162 q12 6 24 0" fill="#fff"/><path d="M112 176 q8 6 16 0" fill="#d46a80"/>`,
  () => `<path d="M104 163 Q120 174 136 163 Q120 170 104 163 Z" fill="#b0455f" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>`,
];

// Facial hair: clean, curled mustache, pointed goatee, full beard, thin
// mustache, long pointed beard, mustache + soul patch.
const FACIAL = [
  () => '',
  (c) => `<path d="M120 158 C108 150 92 150 84 160 C80 168 86 172 92 166 C98 160 108 158 120 162 C132 158 142 160 148 166 C154 172 160 168 156 160 C148 150 132 150 120 158 Z" fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  (c) => `<path d="M120 158 C112 153 100 153 94 159 C102 158 110 159 120 162 C130 159 138 158 146 159 C140 153 128 153 120 158 Z" fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M110 174 q10 5 20 0 q2 16 -4 26 c8 -2 12 -10 10 -18 q6 12 -6 20 q-14 -6 -20 -28 Z" fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  (c) => `<path d="M68 148 C74 196 96 210 120 210 C144 210 166 196 172 148 C172 176 166 186 150 190 C150 176 90 176 90 190 C74 186 68 176 68 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M120 158 C108 152 96 152 90 160 C100 158 110 159 120 162 C130 159 140 158 150 160 C144 152 132 152 120 158 Z" fill="${c}" stroke="${S}" stroke-width="2.5"/>`,
  (c) => `<path d="M96 160 q24 8 48 0" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
  (c) => `<path d="M78 152 C82 190 98 210 120 232 C142 210 158 190 162 152 C160 178 150 188 134 190 C134 178 106 178 106 190 C90 188 80 178 78 152 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M120 158 C110 152 98 153 92 160 C102 158 111 159 120 162 C129 159 138 158 148 160 C142 153 130 152 120 158 Z" fill="${c}" stroke="${S}" stroke-width="2.5"/>`,
  (c) => `<path d="M120 158 C110 151 94 151 86 160 C82 167 88 171 94 166 C100 160 110 158 120 161 C130 158 140 160 146 166 C152 171 158 167 154 160 C146 151 130 151 120 158 Z" fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M114 176 q6 4 12 0 q-2 10 -6 14 q-4 -4 -6 -14 Z" fill="${c}" stroke="${S}" stroke-width="2"/>`,
];

// Large gold hoop earrings.
const EARRING = [
  () => '',
  () => `<circle cx="55" cy="156" r="8" fill="none" stroke="${GOLD}" stroke-width="3.5"/><circle cx="185" cy="156" r="8" fill="none" stroke="${GOLD}" stroke-width="3.5"/>`,
  () => `<circle cx="55" cy="158" r="11" fill="none" stroke="${GOLD}" stroke-width="4"/><circle cx="185" cy="158" r="11" fill="none" stroke="${GOLD}" stroke-width="4"/>`,
  () => `<g stroke="${GOLD}" stroke-width="3.5" fill="none"><circle cx="55" cy="156" r="8"/><circle cx="185" cy="156" r="8"/></g><circle cx="55" cy="166" r="3" fill="${GOLD}"/><circle cx="185" cy="166" r="3" fill="${GOLD}"/>`,
  () => `<g fill="none" stroke="${GOLD}" stroke-width="3"><circle cx="55" cy="152" r="6"/><circle cx="55" cy="163" r="7"/><circle cx="185" cy="152" r="6"/><circle cx="185" cy="163" r="7"/></g>`,
  () => `<g stroke="${GOLD}" stroke-width="3.5" fill="none"><circle cx="55" cy="156" r="9"/><circle cx="185" cy="156" r="9"/></g><circle cx="55" cy="165" r="3.4" fill="#3aa0d0" stroke="${S}" stroke-width="1.5"/><circle cx="185" cy="165" r="3.4" fill="#3aa0d0" stroke="${S}" stroke-width="1.5"/>`,
];

// Forehead / third-eye gem (sits between the brows).
const FOREHEADGEM = [
  () => '',
  () => `<circle cx="120" cy="106" r="4" fill="${GOLD}" stroke="${S}" stroke-width="1.5"/>`,
  () => `<path d="M120 100 L124 106 L120 112 L116 106 Z" fill="#c0392b" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`,
];

// Gold collar / vest hint / chest medallion on the shoulders.
const COLLAR = [
  () => '',
  () => `<path d="M84 210 C100 224 140 224 156 210 L164 240 L76 240 Z" fill="${GOLD}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  () => `<path d="M92 206 L120 226 L148 206 L156 240 L84 240 Z" fill="#5a3a7a" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M120 226 L120 240" stroke="${S}" stroke-width="2"/>`,
  () => `<path d="M100 208 Q120 220 140 208" fill="none" stroke="${GOLD}" stroke-width="3"/><circle cx="120" cy="226" r="9" fill="${GOLD}" stroke="${S}" stroke-width="2.5"/><circle cx="120" cy="226" r="4" fill="#c0392b"/>`,
  () => `<path d="M84 210 C100 224 140 224 156 210 L164 240 L76 240 Z" fill="${GOLD}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><circle cx="120" cy="230" r="8" fill="#c0392b" stroke="${S}" stroke-width="2.5"/><circle cx="120" cy="230" r="3" fill="#fff" opacity="0.4"/>`,
];

// A wisp of magic lamp-smoke at the very bottom (back layer, optional).
const SMOKE = [
  () => '',
  () => '',
  (tc) => `<g fill="${tc}" opacity="0.16"><path d="M60 240 C50 210 70 194 84 200 C74 210 80 224 96 220 C88 232 74 240 72 240 Z"/><path d="M180 240 C190 210 170 194 156 200 C166 210 160 224 144 220 C152 232 166 240 168 240 Z"/></g>`,
  (tc) => `<g fill="${tc}" opacity="0.14"><path d="M120 240 C96 224 100 200 116 196 C104 210 112 224 120 224 C128 224 136 210 124 196 C140 200 144 224 120 240 Z"/></g><g fill="${tc}" opacity="0.12"><circle cx="70" cy="214" r="10"/><circle cx="172" cy="210" r="12"/><circle cx="54" cy="192" r="6"/></g>`,
];

// Magic sparkles around the head.
const SPARKLE = [
  () => '',
  () => `<g fill="${GOLD}" stroke="${S}" stroke-width="1.2" stroke-linejoin="round"><path d="M40 60 l2.4 6 l6 2.4 l-6 2.4 l-2.4 6 l-2.4 -6 l-6 -2.4 l6 -2.4 Z"/><path d="M200 70 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 Z"/></g>`,
  () => `<g fill="${GOLD}" stroke="${S}" stroke-width="1.2" stroke-linejoin="round"><path d="M44 80 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 Z"/><path d="M196 96 l2.4 6 l6 2.4 l-6 2.4 l-2.4 6 l-2.4 -6 l-6 -2.4 l6 -2.4 Z"/><path d="M198 150 l1.6 4 l4 1.6 l-4 1.6 l-1.6 4 l-1.6 -4 l-4 -1.6 l4 -1.6 Z"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, turbanColor: TURBANC, jewel: JEWELC, plume: PLUMEC, eyeColor: IRISG, smoke: SMOKE, collar: COLLAR, turban: TURBAN, topknot: TOPKNOT, eyes: EYES, brows: BROWS, nose: NOSE, mouth: MOUTH, facialHair: FACIAL, earring: EARRING, foreheadGem: FOREHEADGEM, sparkle: SPARKLE };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const tc = p('turbanColor');
  const jc = p('jewel');
  const pc = p('plume');
  const ec = p('eyeColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('smoke')(tc),
    neck(skin),
    p('collar')(),
    head(skin),
    ears(skin),
    p('earring')(),
    p('facialHair')(hairc),
    p('brows')(),
    p('eyes')(ec),
    p('nose')(),
    p('mouth')(),
    p('foreheadGem')(),
    p('turban')(tc, jc, pc),
    p('topknot')(hairc),
    p('sparkle')(),
  ];
  return svgDoc(options.size, layers);
}
