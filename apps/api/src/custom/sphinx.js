/*!
 * "sphinx" — seed-composed 2D avatar style. The riddling sphinx: a human face
 * framed by Egyptian regalia and lion attributes. All parts authored on one
 * template (viewBox 0 0 240 240, face at cx=120) so every combination fits: a
 * striped nemes head-cloth (or a golden lion mane, or a bare diadem) crowns the
 * head as ONE wide silhouette, a broad usekh collar melts into a golden
 * lion-fur mantle at the shoulders, kohl-lined eyes, and an avataaars-grade
 * expression set with a riddling smirk. Add entries to any array for variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('sphinx');
const S = '#2a1c0e';
const W = 4;

const GOLD = '#e8b93a';
const GOLDD = '#b8862a';
const LAPIS = '#2748b0';
const RED = '#b0202a';
const TEAL = '#2ca6a4';
const WHITE = '#f2ede0';
const PINK = '#e28f86';

// Diverse human complexions (light through deep).
const SKIN = ['#ffdbb4', '#f8d3b0', '#f1c27d', '#eab188', '#e0ac69', '#d29b68', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21', '#e6b06a'];
// Golden lion-fur mantle / mane tones.
const FURC = ['#d9a441', '#c88f30', '#e0b45a', '#cf9a3a'];
// Second colour of the nemes stripes (gold is the constant first colour).
const STRIPE = ['#2748b0', '#b0202a', '#2ca6a4', '#25408f', '#1f8a7a'];
// Feather colours for the peeking wing tips.
const WINGCOL = ['#f0ead6', '#efe3b0', '#e8d49a'];
// Desert gold, lapis, sunset sand, deep teal, night…
const BG = ['#e3b24a', '#d8a63c', '#c9a24a', '#2748b0', '#1f3a8a', '#e8a15a', '#e6884a', '#d98f52', '#1f5a54', '#1c4a46', '#20264f', '#141a3a', '#c9a86a', '#8a5a2a'];

// --- shared body geometry -------------------------------------------------
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="14" ry="19" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="14" ry="19" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const neck = (skin) =>
  `<path d="M104 188 h32 v18 q-16 10 -32 0 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// --- expression building blocks (kohl + avataaars-grade) ------------------
// Kohl-lined almond eye centred at cx; `dir` flicks the liner outward.
const almond = (cx, dir, { iris = S, w = 14, up = 12, dn = 7, flick = 12, r = 4.5, gaze = 0 } = {}) =>
  `<path d="M${cx - w} 126 Q${cx} ${126 - up} ${cx + w} 126 Q${cx} ${126 + dn} ${cx - w} 126 Z" fill="#fff" stroke="${S}" stroke-width="2.5"/>` +
  `<circle cx="${cx + gaze}" cy="126" r="${r}" fill="${iris}"/>` +
  `<path d="M${cx - w} 126 Q${cx} ${125 - up} ${cx + w} 125" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` +
  `<path d="M${cx + dir * w} 125 l${dir * flick} -3" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`;
const eyeO = (cx, r = 11) =>
  `<circle cx="${cx}" cy="126" r="${r}" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx}" cy="127" r="5" fill="${S}"/>`;
const kohlLine = (cx, dir) =>
  `<path d="M${cx - 13} 118 Q${cx} 110 ${cx + 13} 117" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>` +
  `<path d="M${cx + dir * 13} 117 l${dir * 10} -3" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`;
const heart = (cx, cy) =>
  `<path d="M${cx} ${cy + 9} C${cx - 11} ${cy + 1} ${cx - 10} ${cy - 9} ${cx - 4.5} ${cy - 9} C${cx - 2} ${cy - 9} ${cx - 0.5} ${cy - 7} ${cx} ${cy - 4.5} C${cx + 0.5} ${cy - 7} ${cx + 2} ${cy - 9} ${cx + 4.5} ${cy - 9} C${cx + 10} ${cy - 9} ${cx + 11} ${cy + 1} ${cx} ${cy + 9} Z" fill="#e8476b" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const xeye = (cx, cy) =>
  `<path d="M${cx - 8} ${cy - 8} L${cx + 8} ${cy + 8} M${cx + 8} ${cy - 8} L${cx - 8} ${cy + 8}" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`;
const tear = (cx) =>
  `<path d="M${cx} 140 C${cx - 4} 150 ${cx - 4} 156 ${cx} 158 C${cx + 4} 156 ${cx + 4} 150 ${cx} 140 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;

// EYES — kohl-lined signature plus an avataaars-grade expression set.
const EYES = [
  // classic kohl almond
  () => almond(98, -1) + almond(142, 1),
  // lapis irises
  () => almond(98, -1, { iris: LAPIS, r: 5 }) + almond(142, 1, { iris: LAPIS, r: 5 }),
  // heavy kohl with a lower line
  () => almond(98, -1, { up: 13 }) + almond(142, 1, { up: 13 }) +
    `<path d="M85 132 q13 5 26 -2" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M129 132 q13 5 26 -2" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // hearts — smitten with a good riddle
  () => heart(98, 126) + heart(142, 126) + kohlLine(98, -1) + kohlLine(142, 1),
  // dizzy X-X
  () => xeye(98, 126) + xeye(142, 126),
  // crying
  () => almond(98, -1) + almond(142, 1) + tear(90) + tear(150),
  // wink
  () => `<path d="M86 126 q12 8 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + kohlLine(98, -1) + almond(142, 1),
  // surprised wide
  () => eyeO(98, 13) + eyeO(142, 13) + kohlLine(98, -1) + kohlLine(142, 1),
  // closed content arcs
  () => `<path d="M86 128 Q98 118 110 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 128 Q142 118 154 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // mysterious side-glance (irises slid to the side)
  () => almond(98, -1, { gaze: 6 }) + almond(142, 1, { gaze: 6 }),
  // sleepy, half-lidded and inscrutable
  () => `<path d="M84 124 q14 6 28 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M88 130 q10 3 20 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><path d="M128 124 q14 6 28 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 130 q10 3 20 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
];

// Strong Egyptian brows.
const BROWS = [
  () => `<path d="M84 108 h26" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M130 108 h26" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  () => `<path d="M84 108 q13 -5 26 0" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M130 108 q13 -5 26 0" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // extended toward the temple, echoing the kohl
  () => `<path d="M82 108 h28 l7 -3" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M158 108 h-28 l-7 -3" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // angled, commanding
  () => `<path d="M84 105 l26 4" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M156 105 l-26 4" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // thinner, refined
  () => `<path d="M85 108 h24" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M131 108 h24" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  // high, quizzical arch
  () => `<path d="M84 106 q13 -7 26 -1" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><path d="M130 105 q13 -6 26 1" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`,
];

// NOSE — human ridges plus subtle muzzle-less feline options.
const NOSE = [
  () => `<path d="M120 132 v10" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><path d="M113 143 q7 6 14 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<path d="M120 130 v14" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><path d="M114 144 q6 4 12 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  // feline nose with faint whiskers
  () => `<path d="M114 140 L126 140 L120 148 Z" fill="${S}"/><path d="M120 148 v4" stroke="${S}" stroke-width="2"/><g stroke="${S}" stroke-width="1.6" stroke-linecap="round" opacity="0.55"><path d="M100 146 l-18 -3 M100 150 l-18 3 M140 146 l18 -3 M140 150 l18 3"/></g>`,
  // small feline button nose
  () => `<path d="M115 141 q5 6 10 0 q-1 5 -5 5 q-4 0 -5 -5 Z" fill="${PINK}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
];

// MOUTH — full avataaars-grade set (vomit, scream, grimace…) plus a riddling
// smirk theme. Index 7 (eating) takes the skin tone; the rest ignore it.
const MOUTH = [
  // serene smile
  () => `<path d="M104 164 Q120 178 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big toothy grin
  () => `<path d="M100 162 Q120 184 140 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 162 h40" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M112 163 v8 M120 163 v10 M128 163 v8" stroke="${S}" stroke-width="1.5"/>`,
  // open laugh
  () => `<path d="M100 160 Q120 166 140 160 Q138 186 120 188 Q102 186 100 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#fff"/>`,
  // grimace — wide rectangle with a teeth grid
  () => `<rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // vomit — green stream and drips over the chin
  () => `<path d="M103 158 Q120 150 137 158 Q137 172 120 176 Q103 172 103 158 Z" fill="#7a2233" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M109 165 C106 178 105 190 108 199 Q120 207 132 199 C135 190 134 178 131 165 Q120 172 109 165 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="186" rx="2.6" ry="3.4" fill="#7cc94e"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#7cc94e"/>` +
    `<circle cx="107" cy="205" r="3" fill="#a8e05f" stroke="${S}" stroke-width="2"/><circle cx="133" cy="203" r="2.6" fill="#a8e05f" stroke="${S}" stroke-width="2"/>`,
  // scream — huge dark open mouth
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 174 132 184 Q120 190 108 184 Z" fill="#e5738a"/>`,
  // eating / chewing — puffed cheeks (takes skin)
  (c) => `<circle cx="95" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="145" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sad frown
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M104 167 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy line
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // riddling smirk — a knowing, asymmetric half-smile (theme)
  () => `<path d="M104 168 q12 4 22 -2 q6 -3 10 -8" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="138" cy="156" r="1.6" fill="${S}"/>`,
];

// --- wings (optional, peeking from behind at the lower sides) --------------
const featherFan = (tx, ty, dir, c) =>
  `<g transform="translate(${tx} ${ty})" stroke="${S}" stroke-width="2.5" stroke-linejoin="round" fill="${c}">` +
  [0, 1, 2, 3].map((i) => `<path transform="rotate(${dir * (8 + i * 15)})" d="M0 0 C-6 -20 -4 -40 0 -52 C5 -40 6 -20 0 0 Z"/>`).join('') +
  `</g>`;
const WINGS = [
  () => '',
  () => '',
  // a pair of wing tips
  (c) => featherFan(46, 206, -1, c) + featherFan(194, 206, 1, c),
  // broader double-layered wings
  (c) => featherFan(46, 208, -1, c) + featherFan(194, 208, 1, c) + featherFan(32, 198, -1, c) + featherFan(208, 198, 1, c),
];

// --- headwear (ONE wide silhouette covering the head dome) -----------------
// The uraeus cobra that rears at the centre of the brow.
const uraeus =
  `<g stroke="${S}" stroke-width="1.5" stroke-linejoin="round">` +
  `<path d="M120 92 C113 84 116 72 120 66 C124 72 127 84 120 92 Z" fill="${GOLD}"/>` +
  `<path d="M112 80 q8 -12 16 0 q-8 -4 -16 0 Z" fill="${RED}"/>` +
  `<circle cx="120" cy="64" r="3.5" fill="${GOLD}"/>` +
  `<circle cx="118" cy="64" r="0.9" fill="${S}"/><circle cx="122" cy="64" r="0.9" fill="${S}"/>` +
  `</g>`;
const hedjet =
  `<path d="M104 66 C100 28 108 6 120 4 C132 6 140 28 136 66 Z" fill="${WHITE}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const plumes =
  `<g stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M110 62 C104 24 108 8 113 6 C114 26 116 46 118 62 Z" fill="${WHITE}"/><path d="M130 62 C136 24 132 8 127 6 C126 26 124 46 122 62 Z" fill="${WHITE}"/><path d="M113 12 v46 M127 12 v46" stroke="${GOLDD}" stroke-width="1.5"/></g>`;

// The striped nemes head-cloth: wide crown dome, headband and two side lappets.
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

// Small rounded lion ear pinned at (x) on the crown.
const lionEar = (x, fur) =>
  `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">` +
  `<path d="M${x} 50 C${x - 13} 38 ${x - 13} 20 ${x - 3} 16 C${x} 24 ${x + 2} 24 ${x + 5} 16 C${x + 15} 22 ${x + 13} 40 ${x} 50 Z" fill="${fur}"/>` +
  `<path d="M${x - 1} 44 C${x - 6} 37 ${x - 6} 28 ${x - 2} 25 C${x} 30 ${x + 1} 30 ${x + 3} 25 C${x + 7} 30 ${x + 5} 38 ${x - 1} 44 Z" fill="${PINK}"/>` +
  `</g>`;

// A golden lion mane framing the face (spiky ring with a face-shaped hole).
const lionMane = (fur) => {
  const cx = 120, cy = 116, n = 22;
  let outer = '';
  for (let i = 0; i <= n; i++) {
    const a = -Math.PI / 2 + (i / n) * Math.PI * 2;
    const rad = i % 2 === 0 ? 98 : 80;
    const x = (cx + rad * Math.cos(a)).toFixed(1);
    const y = (cy + rad * Math.sin(a)).toFixed(1);
    outer += (i === 0 ? 'M' : 'L') + x + ' ' + y + ' ';
  }
  outer += 'Z';
  const inner = 'M120 74 C86 74 72 100 72 130 C72 166 94 190 120 190 C146 190 168 166 168 130 C168 100 154 74 120 74 Z';
  return `<path fill-rule="evenodd" d="${outer}${inner}" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    lionEar(78, fur) + lionEar(162, fur);
};

// A bare, shaven-crowned head with a simple gold diadem (skin shows on top).
const diadem =
  `<path d="M60 84 Q120 74 180 84 L180 96 Q120 86 60 96 Z" fill="${GOLD}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<circle cx="120" cy="84" r="5" fill="${LAPIS}" stroke="${S}" stroke-width="2"/>` +
  uraeus;

const HEADDRESS = [
  // classic striped nemes
  (stripe) => nemesCloth(stripe) + uraeus,
  // nemes with broad lappets
  (stripe) => nemesCloth(stripe, { broad: true }) + uraeus,
  // plain gold nemes
  (stripe) => nemesCloth(stripe, { plain: true }) + uraeus,
  // nemes crowned with the white hedjet
  (stripe) => nemesCloth(stripe) + hedjet + uraeus,
  // nemes with twin ostrich plumes
  (stripe) => nemesCloth(stripe) + plumes + uraeus,
  // golden lion mane
  (stripe, fur) => lionMane(fur),
  // lion mane banded with a gold diadem
  (stripe, fur) => lionMane(fur) + `<path d="M80 82 Q120 72 160 82 L158 92 Q120 84 82 92 Z" fill="${GOLD}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // bare crowned (diadem only, showing the shaven scalp)
  () => diadem,
];

// Optional small lion ears pinned to the top of the headwear.
const FELEARS = [
  () => '',
  () => '',
  (fur) => lionEar(74, fur) + lionEar(166, fur),
  (fur) => lionEar(70, fur) + lionEar(170, fur),
];

// --- collar: golden lion-fur mantle + broad usekh gem collar ---------------
const furMantle = (fur) => {
  let tufts = `<g fill="${fur}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round">`;
  for (let x = 40; x <= 200; x += 20) tufts += `<path d="M${x - 11} 200 L${x} 184 L${x + 11} 200 Z"/>`;
  tufts += `</g>`;
  return `<path d="M28 240 L28 212 C28 198 70 190 120 190 C170 190 212 198 212 212 L212 240 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` + tufts;
};
const usekh = (arcs) =>
  `<g stroke="${S}" stroke-width="2" stroke-linejoin="round">` +
  `<path d="M66 198 Q120 184 174 198 Q184 216 176 236 L64 236 Q56 216 66 198 Z" fill="${GOLD}"/>` +
  arcs.map((c, i) => `<path d="M${78 - i * 4} ${206 + i * 8} Q120 ${196 + i * 8} ${162 + i * 4} ${206 + i * 8}" fill="none" stroke="${c}" stroke-width="6"/>`).join('') +
  `<g fill="${arcs[arcs.length - 1]}" stroke="${S}" stroke-width="1">` +
  Array.from({ length: 11 }, (_, k) => { const t = k / 10; const x = Math.round(72 + t * 96); const y = Math.round(232 - Math.sin(t * Math.PI) * 3); return `<circle cx="${x}" cy="${y}" r="2.6"/>`; }).join('') +
  `</g></g>`;
const COLLAR = [
  (fur) => furMantle(fur) + usekh([TEAL, LAPIS, GOLD]),
  (fur) => furMantle(fur) + usekh([RED, GOLD, TEAL]),
  (fur) => furMantle(fur) + usekh([LAPIS, TEAL, RED]),
  (fur) => furMantle(fur) + usekh([GOLD, GOLDD, GOLD]),
  (fur) => furMantle(fur) + usekh([TEAL, RED, LAPIS, GOLD]),
];

// Optional riddling props by the face and shoulders.
const ACCESSORY = [
  () => '',
  () => '',
  // an ankh held at the shoulder
  () => `<g transform="translate(196 202)" stroke="${GOLD}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none"><circle cx="0" cy="-7" r="6"/><path d="M0 -1 v18 M-9 5 h18"/></g>`,
  // a rolled riddle scroll
  () => `<g transform="translate(30 198) rotate(-12)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><rect x="-2" y="-19" width="24" height="38" rx="2" fill="${WHITE}"/><ellipse cx="-2" cy="0" rx="5" ry="19" fill="#e6dcc0"/><ellipse cx="22" cy="0" rx="5" ry="19" fill="#e6dcc0"/><g stroke="${GOLDD}" stroke-width="1.4"><path d="M4 -11 h14 M4 -4 h14 M4 3 h10"/></g></g>`,
  // a desert star twinkling overhead
  () => `<g stroke="${GOLDD}" stroke-width="1.5" stroke-linejoin="round"><path transform="translate(202 42)" d="M0 -11 L3 -3 L11 -3 L4.5 2 L7 10 L0 5 L-7 10 L-4.5 2 L-11 -3 L-3 -3 Z" fill="${WHITE}"/></g><g fill="${WHITE}"><circle cx="182" cy="30" r="2"/><circle cx="216" cy="60" r="1.6"/><circle cx="196" cy="22" r="1.4"/></g>`,
  // a lion paw resting by the chin
  () => `<g transform="translate(150 198)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M-16 6 C-18 -8 -8 -16 2 -14 C12 -12 16 -2 12 8 Z" fill="#d9a441"/><g fill="#c88f30"><ellipse cx="-8" cy="-7" rx="4" ry="5"/><ellipse cx="0" cy="-10" rx="4" ry="5"/><ellipse cx="8" cy="-6" rx="4" ry="5"/><ellipse cx="5" cy="3" rx="5" ry="6"/></g></g>`,
  // a scarab on the brow
  () => `<g stroke="${S}" stroke-width="1.5" stroke-linejoin="round"><ellipse cx="120" cy="99" rx="7" ry="8" fill="${TEAL}"/><path d="M113 97 l-6 -2 M113 101 l-6 2 M127 97 l6 -2 M127 101 l6 2" stroke-width="1.8"/><path d="M120 91 v16" stroke-width="1.2"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, fur: FURC, stripe: STRIPE, wingColor: WINGCOL, wings: WINGS, headdress: HEADDRESS, felineEars: FELEARS, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, collar: COLLAR, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const fur = p('fur');
  const stripe = p('stripe');
  const wingC = p('wingColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('wings')(wingC),
    neck(skin),
    ears(skin),
    head(skin),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    p('headdress')(stripe, fur, skin),
    p('felineEars')(fur),
    p('collar')(fur),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
