/*!
 * "knight" — seed-composed 2D avatar style. Medieval armored knights.
 * All parts authored on one template (viewBox 0 0 240 240, face at cx=120)
 * so every combination fits: steel helms up top, mail and pauldrons below.
 * The helmet drives whether the face shows — CLOSED helms cover the head
 * (only a visor slit + a subtle eye-glint), OPEN helms frame a visible face.
 * Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('knight');
const S = '#111';
const W = 4;
const DARK = '#00000022';
const LITE = '#ffffff33';
const GLINT = '#e6eef7';
const MAIL = '#9aa0a6';

// Human skin tones.
const SKIN = ['#ffdbb4', '#f8d3b0', '#eab188', '#c68642', '#8d5524', '#5c3a21', '#fcece2', '#e8b98c', '#7a4a2b', '#a9744f'];
// Steel: cool silvers/greys grading down to dark iron, plus a couple of bronzes.
const STEEL = ['#cfd4da', '#c2c8cf', '#b2b8c0', '#a0a6ae', '#8b9098', '#767b82', '#5a5d62', '#b0813f', '#8f6a34'];
// Heraldic colours for plume, crest and emblem.
const PLUME = ['#c0392b', '#2e6fb7', '#e0b53a', '#f2f2f2', '#2e8b57', '#7d3ca5', '#1f2a44', '#e08a2e'];
// Castle stone, heraldic tints and parchment backdrops.
const BG = ['#e8ebf0', '#dfe3ea', '#d4dae2', '#e2e8f0', '#dbeafe', '#fee2e2', '#fef3c7', '#e7f0e4', '#efe7dd', '#f1e9d2', '#dde5ec', '#e9e2f0', '#e3e7eb', '#f5efe3'];

// Shared face/body geometry (same anchors as the reference style).
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const neck = (skin) =>
  `<path d="M100 184 h40 v20 q-20 10 -40 0 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const shoulders = (steel) =>
  `<path d="M28 240 C34 208 74 194 120 194 C166 194 206 208 212 240 Z" fill="${steel}" stroke="${S}" stroke-width="${W}"/>` +
  `<path d="M120 196 L120 240" stroke="${DARK}" stroke-width="6"/>` +
  `<path d="M62 214 q58 22 116 0" fill="none" stroke="${DARK}" stroke-width="5"/>`;

const rivets = (pts) => `<g fill="${DARK}">${pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2"/>`).join('')}</g>`;
const holes = (pts) => `<g fill="${S}">${pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2"/>`).join('')}</g>`;

// Helmets. The parallel HELMET_OPEN flags which reveal the face.
const HELMET = [
  // 0 — closed great helm (flat-topped bucket, horizontal visor slit)
  (c) =>
    `<path d="M60 52 C60 44 80 40 120 40 C160 40 180 44 180 52 L180 176 C180 196 152 206 120 206 C88 206 60 196 60 176 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M60 96 L180 96" stroke="${DARK}" stroke-width="6"/>` +
    `<rect x="114" y="52" width="12" height="150" fill="${DARK}"/>` +
    `<rect x="72" y="112" width="96" height="11" rx="4" fill="${S}"/>` +
    `<circle cx="102" cy="117" r="2.2" fill="${GLINT}"/><circle cx="138" cy="117" r="2.2" fill="${GLINT}"/>` +
    holes([[104, 150], [120, 150], [136, 150], [112, 162], [128, 162], [120, 174]]) +
    rivets([[68, 60], [172, 60], [68, 150], [172, 150], [68, 186], [172, 186]]),
  // 1 — closed armet (rounded, curved vision slit)
  (c) =>
    `<path d="M56 118 C56 66 84 40 120 40 C156 40 184 66 184 118 C184 170 156 206 120 206 C84 206 56 170 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M58 118 Q120 106 182 118" fill="none" stroke="${LITE}" stroke-width="6"/>` +
    `<path d="M74 118 Q120 110 166 118 L166 126 Q120 118 74 126 Z" fill="${S}"/>` +
    `<circle cx="100" cy="120" r="2.2" fill="${GLINT}"/><circle cx="140" cy="120" r="2.2" fill="${GLINT}"/>` +
    `<path d="M120 128 L120 200" stroke="${DARK}" stroke-width="5"/>` +
    holes([[112, 150], [128, 150], [120, 160], [112, 170], [128, 170]]) +
    rivets([[62, 110], [178, 110], [70, 150], [170, 150]]),
  // 2 — closed sallet + bevor (vision gap between the two plates)
  (c) =>
    `<path d="M50 116 C50 62 84 38 120 38 C156 38 190 62 190 116 C190 124 184 128 176 128 L64 128 C56 128 50 124 50 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M176 118 C198 116 208 128 202 140 C192 138 184 134 176 130 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M62 140 C62 136 90 132 120 132 C150 132 178 136 178 140 L178 176 C178 196 150 206 120 206 C90 206 62 196 62 176 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<rect x="66" y="126" width="108" height="8" fill="${S}"/>` +
    `<circle cx="102" cy="130" r="2" fill="${GLINT}"/><circle cx="138" cy="130" r="2" fill="${GLINT}"/>` +
    `<path d="M62 150 Q120 158 178 150" fill="none" stroke="${DARK}" stroke-width="5"/>` +
    rivets([[70, 150], [170, 150], [84, 196], [156, 196]]),
  // 3 — closed houndskull bascinet (central ridge, V eye-slits, breath holes)
  (c) =>
    `<path d="M54 108 C54 56 84 34 120 34 C156 34 186 56 186 108 C186 158 156 200 120 200 C84 200 54 158 54 108 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M120 40 L120 150" stroke="${DARK}" stroke-width="6"/>` +
    `<path d="M82 118 L110 108" stroke="${S}" stroke-width="7" stroke-linecap="round"/>` +
    `<path d="M158 118 L130 108" stroke="${S}" stroke-width="7" stroke-linecap="round"/>` +
    `<circle cx="98" cy="112" r="2" fill="${GLINT}"/><circle cx="142" cy="112" r="2" fill="${GLINT}"/>` +
    holes([[110, 132], [120, 130], [130, 132], [112, 144], [120, 142], [128, 144], [116, 154], [124, 154]]) +
    rivets([[62, 100], [178, 100]]),
  // 4 — closed frog-mouth tournament helm (jutting top plate over a high slit)
  (c) =>
    `<path d="M56 62 C56 48 80 42 120 42 C160 42 184 48 184 62 L184 152 C184 182 154 206 120 206 C86 206 56 182 56 152 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M56 92 L184 82 L184 104 L56 110 Z" fill="${DARK}"/>` +
    `<rect x="66" y="98" width="108" height="8" rx="2" fill="${S}"/>` +
    `<circle cx="150" cy="102" r="2" fill="${GLINT}"/><circle cx="118" cy="102" r="2" fill="${GLINT}"/>` +
    `<path d="M56 150 Q120 160 184 150" fill="none" stroke="${DARK}" stroke-width="6"/>` +
    rivets([[68, 70], [172, 70], [66, 150], [174, 150], [100, 196], [140, 196]]),
  // 5 — OPEN raised-visor armet (visor lifted, cheek plates frame the face)
  (c) =>
    `<path d="M56 100 C56 56 84 32 120 32 C156 32 184 56 184 100 C168 92 148 88 120 88 C92 88 72 92 56 100 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M60 44 C60 36 88 30 120 30 C152 30 180 36 180 44 L184 30 C184 22 150 16 120 16 C90 16 56 22 56 30 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M64 40 L176 40" stroke="${DARK}" stroke-width="4"/>` +
    `<path d="M54 104 C50 134 56 170 74 190 C64 164 62 134 70 108 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M186 104 C190 134 184 170 166 190 C176 164 178 134 170 108 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    rivets([[58, 100], [182, 100], [66, 120], [174, 120]]),
  // 6 — OPEN barbute (rounded shell with a T-shaped opening)
  (c) =>
    `<path fill-rule="evenodd" d="M56 116 C56 60 86 36 120 36 C154 36 184 60 184 116 C184 168 158 202 120 202 C82 202 56 168 56 116 Z M84 112 H156 V132 H136 V186 H104 V132 H84 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M120 40 L120 112" stroke="${DARK}" stroke-width="6"/>` +
    rivets([[64, 110], [176, 110], [70, 150], [170, 150], [92, 190], [148, 190]]),
  // 7 — OPEN sallet with a low gorget (brim over the brow, chin plate below the mouth)
  (c) =>
    `<path d="M50 92 C50 52 84 30 120 30 C156 30 190 52 190 92 C190 98 186 102 178 102 L62 102 C54 102 50 98 50 92 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M178 96 C202 92 214 104 206 120 C194 116 184 110 178 104 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M56 96 Q120 106 184 96" fill="none" stroke="${DARK}" stroke-width="5"/>` +
    `<path d="M74 196 C74 190 96 184 120 184 C144 184 166 190 166 196 L166 208 Q120 218 74 208 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    rivets([[60, 92], [180, 92], [92, 196], [148, 196]]),
  // 8 — OPEN nasal helm (conical spangenhelm with a nasal bar)
  (c) =>
    `<path d="M120 26 C150 26 168 58 174 96 C174 102 170 106 162 106 L78 106 C70 106 66 102 66 96 C72 58 90 26 120 26 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M62 96 L178 96 L178 110 L62 110 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M113 108 L127 108 L125 150 Q120 156 115 150 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M120 30 L120 96" stroke="${DARK}" stroke-width="5"/>` +
    rivets([[72, 103], [96, 103], [144, 103], [168, 103]]),
];
const HELMET_OPEN = [false, false, false, false, false, true, true, true, true];

// Plume/crest toppers mounted on the helm — carry the heraldic colour.
const CREST = [
  () => '',
  // feather fan
  (pc) => `<g>` +
    [-34, -18, 0, 18, 34].map((a) =>
      `<path transform="translate(120 48) rotate(${a})" d="M0 0 C-7 -16 -7 -34 0 -44 C7 -34 7 -16 0 0 Z" fill="${pc}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
      `<path transform="translate(120 48) rotate(${a})" d="M0 -6 L0 -40" stroke="${S}" stroke-width="1.4"/>`).join('') +
    `<circle cx="120" cy="46" r="6" fill="${pc}" stroke="${S}" stroke-width="2.5"/></g>`,
  // single tall plume swept to one side
  (pc) => `<path d="M120 46 C112 24 128 8 152 12 C138 20 140 32 128 46 Z" fill="${pc}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<path d="M122 44 C120 30 130 18 146 16" fill="none" stroke="${S}" stroke-width="1.4"/>` +
    `<circle cx="120" cy="46" r="5" fill="${pc}" stroke="${S}" stroke-width="2.5"/>`,
  // pair of curved horns
  (pc) => `<path d="M96 46 C72 40 58 22 60 6 C74 14 92 26 100 44 Z" fill="${pc}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<path d="M144 46 C168 40 182 22 180 6 C166 14 148 26 140 44 Z" fill="${pc}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // brush comb / roach
  (pc) => `<path d="M92 46 C96 22 108 10 120 8 C132 10 144 22 148 46 C140 30 128 24 120 24 C112 24 100 30 92 46 Z" fill="${pc}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<g stroke="${S}" stroke-width="1.4">${[100, 110, 120, 130, 140].map((x) => `<path d="M${x} 40 L${x} 20"/>`).join('')}</g>`,
  // pennant on a pole
  (pc) => `<path d="M120 48 L120 6" stroke="${S}" stroke-width="3"/>` +
    `<path d="M120 8 L156 16 L120 26 Z" fill="${pc}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<circle cx="120" cy="6" r="3" fill="${pc}" stroke="${S}" stroke-width="2"/>`,
  // short three-feather cluster
  (pc) => `<g>` +
    [-16, 0, 16].map((a) => `<path transform="translate(120 48) rotate(${a})" d="M0 0 C-5 -12 -5 -26 0 -34 C5 -26 5 -12 0 0 Z" fill="${pc}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`).join('') +
    `<circle cx="120" cy="46" r="5" fill="${pc}" stroke="${S}" stroke-width="2.5"/></g>`,
];

// Heraldic emblem on the helm brow — carries the heraldic colour.
const EMBLEM = [
  () => '',
  // cross
  (pc) => `<path d="M115 72 h10 v10 h10 v10 h-10 v10 h-10 v-10 h-10 v-10 h10 Z" fill="${pc}" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`,
  // fleur-de-lis
  (pc) => `<path d="M120 70 C124 78 132 80 128 88 C126 92 122 92 120 90 C118 92 114 92 112 88 C108 80 116 78 120 70 Z" fill="${pc}" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>` +
    `<path d="M108 92 h24" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  // five-point star (mullet)
  (pc) => `<path transform="translate(120 86)" d="M0 -12 L3.5 -3.7 L11.4 -3.7 L5 1.4 L7 9.7 L0 5 L-7 9.7 L-5 1.4 L-11.4 -3.7 L-3.5 -3.7 Z" fill="${pc}" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`,
  // chevron
  (pc) => `<path d="M104 94 L120 78 L136 94 L136 86 L120 70 L104 86 Z" fill="${pc}" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`,
  // roundel
  (pc) => `<circle cx="120" cy="86" r="9" fill="${pc}" stroke="${S}" stroke-width="1.5"/>`,
  // crescent
  (pc) => `<path d="M124 76 a10 10 0 1 0 0 20 a7.5 7.5 0 1 1 0 -20 Z" fill="${pc}" stroke="${S}" stroke-width="1.5"/>`,
];

// Chainmail coif / gorget below the jaw — the plate parts take the steel colour.
const COIF = [
  () => '',
  // mail drape framing the jaw
  () => `<path d="M44 116 C44 152 58 194 92 206 L92 190 C66 180 64 150 66 120 Z" fill="${MAIL}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M196 116 C196 152 182 194 148 206 L148 190 C174 180 176 150 174 120 Z" fill="${MAIL}" stroke="${S}" stroke-width="${W}"/>`,
  // plate gorget at the neck
  (st) => `<path d="M78 196 C78 188 98 182 120 182 C142 182 162 188 162 196 L166 208 Q120 220 74 208 Z" fill="${st}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M80 200 q40 12 80 0" fill="none" stroke="${DARK}" stroke-width="4"/>`,
  // mail drape + plate gorget
  (st) => `<path d="M44 116 C44 152 58 194 92 206 L92 190 C66 180 64 150 66 120 Z" fill="${MAIL}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M196 116 C196 152 182 194 148 206 L148 190 C174 180 176 150 174 120 Z" fill="${MAIL}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M78 198 C78 190 98 186 120 186 C142 186 162 190 162 198 L166 210 Q120 222 74 210 Z" fill="${st}" stroke="${S}" stroke-width="${W}"/>`,
];

// Face features (only shown when the helmet is open).
const EYES = [
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="5" fill="${S}"/>`,
  () => `<ellipse cx="98" cy="126" rx="12" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="100" cy="126" r="4.5" fill="${S}"/><ellipse cx="142" cy="126" rx="12" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="144" cy="126" r="4.5" fill="${S}"/>`,
  () => `<path d="M86 124 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 124 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="130" r="3" fill="${S}"/><circle cx="142" cy="130" r="3" fill="${S}"/>`,
  () => `<path d="M86 128 q12 -4 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="126" r="4" fill="${S}"/><path d="M130 128 q12 -4 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="126" r="4" fill="${S}"/>`,
  () => `<circle cx="97" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="127" r="6" fill="${S}"/><circle cx="143" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="145" cy="127" r="6" fill="${S}"/>`,
  () => `<path d="M86 124 q12 6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M89 130 q9 3 18 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><path d="M130 124 q12 6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M133 130 q9 3 18 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

const BROWS = [
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 104 q12 6 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 106 q12 -4 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M88 103 l22 4" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 107 l22 -4" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M120 130 q-7 14 -5 19 q5 4 10 1" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<path d="M116 132 q-2 10 4 16" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
];

const MOUTH = [
  () => `<path d="M104 164 Q120 180 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M106 168 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M106 166 q14 6 28 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M104 172 Q120 158 136 172" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M108 162 Q120 178 132 162 Q120 170 108 162 Z" fill="#b0324a" stroke="${S}" stroke-width="4" stroke-linejoin="round"/>`,
  () => `<path d="M100 162 Q120 184 140 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 162 h40" stroke="${S}" stroke-width="4"/>`,
];

const CATS = { bg: BG, steel: STEEL, plume: PLUME, skin: SKIN, helmet: HELMET, eyes: EYES, brows: BROWS, nose: NOSE, mouth: MOUTH, coif: COIF, crest: CREST, emblem: EMBLEM };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const steel = p('steel');
  const plume = p('plume');
  const bg = normColor(options.backgroundColor) || p('bg');
  const helmetI = idx(seed, 'helmet', HELMET.length);
  const open = HELMET_OPEN[helmetI];
  const helmetFrag = HELMET[helmetI](steel);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    shoulders(steel),
    p('coif')(steel),
    neck(skin),
    head(skin),
    ears(skin),
    // The face only shows through an OPEN helm; a closed helm hides it (just slit + glint).
    open ? p('brows')() : '',
    open ? p('eyes')() : '',
    open ? p('nose')() : '',
    open ? p('mouth')() : '',
    helmetFrag,
    p('crest')(plume),
    p('emblem')(plume),
  ];
  return svgDoc(options.size, layers);
}
