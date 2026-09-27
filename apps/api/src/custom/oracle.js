/*!
 * "oracle" — seed-composed 2D avatar style. Greek oracles / seers. A serene
 * human face (shared head from suils.js) with flowing classical hair, a golden
 * DIADEM / laurel (some with a translucent VEIL), a draped chiton collar with a
 * gold brooch and an ethereal glow. The SIGNATURE prophecy EYES category runs
 * from ordinary through all-white glowing to a golden BLINDFOLD band — when the
 * blindfold is worn the mouth still carries the expression. Floating gold leaf /
 * star motes and an optional third-eye gem complete the seer. All parts sit on
 * the shared template (viewBox 0 0 240 240, head cx=120, eyes cy≈126 at cx
 * 98/142, brows y≈106, mouth ~y168) and the face carries the full avataaars-
 * grade expression set (prophetic gasp, serene closed eyes, vomit, scream…).
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('oracle');
const S = '#3a2f22';
const W = 4;
const GOLD = '#d9b44a';
const GOLDD = '#a97e2a';

// Diverse human skin tones.
const SKIN = ['#ffdbb4', '#f8d3b0', '#f1c27d', '#eab188', '#e0ac69', '#d29b68', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21'];
// Classical hair — black, browns, auburn, chestnut, golden, silver, white.
const HAIRC = ['#2b2b2b', '#3a2a1a', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#b5651d', '#caa14a', '#d9c48a', '#cfcfcf', '#e8e8e8', '#8a8a8a'];
// Temple white-gold, sea blue, twilight lavender, dawn.
const BG = ['#f4ecd8', '#f0e6cf', '#e8dcc0', '#efe2c8', '#dfeaf0', '#cfe0ec', '#b8cfe0', '#e6ddef', '#d8cce8', '#c8bfe0', '#efd9e0', '#f6e0cf', '#f2d3b8', '#e0d0c0'];
// Chiton cloth — creams and soft pastels.
const CHITONC = ['#f4ecd8', '#efe6cf', '#e8ddc4', '#dfe6ec', '#e6dcec', '#f0dcd0'];

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const neck = (skin) =>
  `<path d="M104 194 L104 214 Q120 222 136 214 L136 194 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const gw = (inner) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${inner}</g>`;
const pair = (m) => `${m}<g transform="translate(240 0) scale(-1 1)">${m}</g>`;
const shoulders = (c) => `<path d="M50 240 L54 206 C84 224 156 224 186 206 L190 240 Z" fill="${c}"/>`;

// Gold decorative motes — a small laurel leaf and a four-point star.
const goldLeaf = (x, y, rot, s = 1) =>
  `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})"><path d="M0 -7 C5 -3 5 5 0 9 C-5 5 -5 -3 0 -7 Z" fill="${GOLD}" stroke="${GOLDD}" stroke-width="1.2" stroke-linejoin="round"/><path d="M0 -5 L0 6" stroke="${GOLDD}" stroke-width="0.8"/></g>`;
const starMote = (x, y, r) =>
  `<path transform="translate(${x} ${y}) scale(${r})" d="M0 -1 L0.3 -0.3 L1 0 L0.3 0.3 L0 1 L-0.3 0.3 L-1 0 L-0.3 -0.3 Z" fill="${GOLD}"/>`;

// --- Expression building blocks (shared eye anchors: cy 126 at cx 98/142) ---
const eyeO = (cx, r = 10) =>
  `<circle cx="${cx}" cy="126" r="${r}" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx + 1}" cy="127" r="5" fill="${S}"/><circle cx="${cx - 2}" cy="123" r="1.8" fill="#fff"/>`;
const heart = (cx, cy) =>
  `<path d="M${cx} ${cy + 9} C${cx - 11} ${cy + 1} ${cx - 10} ${cy - 9} ${cx - 4.5} ${cy - 9} ` +
  `C${cx - 2} ${cy - 9} ${cx - 0.5} ${cy - 7} ${cx} ${cy - 4.5} C${cx + 0.5} ${cy - 7} ${cx + 2} ${cy - 9} ${cx + 4.5} ${cy - 9} ` +
  `C${cx + 10} ${cy - 9} ${cx + 11} ${cy + 1} ${cx} ${cy + 9} Z" fill="#e8476b" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const xeye = (cx, cy) =>
  `<path d="M${cx - 8} ${cy - 8} L${cx + 8} ${cy + 8} M${cx + 8} ${cy - 8} L${cx - 8} ${cy + 8}" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`;
const tear = (cx) =>
  `<path d="M${cx} 140 C${cx - 4} 150 ${cx - 4} 156 ${cx} 158 C${cx + 4} 156 ${cx + 4} 150 ${cx} 140 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;

// Ethereal glow behind the head. Mostly a soft halo; one "none".
const BACKDROP = [
  () => '',
  () => `<circle cx="120" cy="116" r="90" fill="#fff2cf" opacity="0.55"/>`,
  () => `<circle cx="120" cy="118" r="92" fill="none" stroke="${GOLD}" stroke-width="3" opacity="0.5"/><circle cx="120" cy="118" r="82" fill="none" stroke="${GOLD}" stroke-width="1.5" opacity="0.4"/>`,
  () => `<g fill="#ffffff" opacity="0.4"><rect x="0" y="150" width="240" height="16" rx="8"/><rect x="0" y="178" width="240" height="20" rx="10"/><rect x="0" y="206" width="240" height="24" rx="12"/></g>`,
  () => `<g opacity="0.4" fill="${GOLD}">` + [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((a) => `<path d="M120 118 L114 22 L126 22 Z" transform="rotate(${a} 120 118)"/>`).join('') + `</g><circle cx="120" cy="118" r="70" fill="#fff2cf" opacity="0.45"/>`,
];

// Flowing classical hair (always shown; the diadem sits on top). Takes (c).
const HAIR = [
  // long centre-parted waves
  (c) => `<path d="M52 120 C52 66 86 44 120 44 C154 44 188 66 188 120 C188 152 184 180 178 200 L164 200 C172 172 170 142 168 118 C166 100 144 92 124 86 L120 92 L116 86 C96 92 74 100 72 118 C70 142 68 172 76 200 L62 200 C56 180 52 152 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // long side-swept
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M48 116 C46 74 70 44 118 46 C158 48 192 72 190 116 C172 98 150 92 120 92 C92 92 66 98 48 116 Z"/><path d="M190 110 C202 150 200 196 188 228 L166 224 C176 188 176 150 170 118 Z"/><path d="M52 112 C44 146 48 182 60 206 L74 200 C66 176 66 150 72 118 Z"/></g>`,
  // gathered updo with loose tendrils
  (c) => `<path d="M54 116 C54 68 84 44 120 44 C156 44 186 68 186 116 C186 96 168 84 150 88 C150 68 90 68 90 88 C72 84 54 96 54 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="120" cy="36" r="16" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<g fill="none" stroke-linecap="round"><path d="M60 100 C52 130 54 160 62 186" stroke="${S}" stroke-width="9"/><path d="M60 100 C52 130 54 160 62 186" stroke="${c}" stroke-width="5.5"/><path d="M180 100 C188 130 186 160 178 186" stroke="${S}" stroke-width="9"/><path d="M180 100 C188 130 186 160 178 186" stroke="${c}" stroke-width="5.5"/></g>`,
  // long straight curtains to the shoulders
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M52 114 C52 68 84 46 120 46 C156 46 188 68 188 114 C170 98 150 92 120 92 C90 92 70 98 52 114 Z"/><path d="M52 108 C44 156 46 210 54 240 L78 240 C70 204 66 156 70 116 Z"/><path d="M188 108 C196 156 194 210 186 240 L162 240 C170 204 174 156 170 116 Z"/></g>`,
  // voluminous curls
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M42 120 C36 92 44 58 62 66 C58 46 76 40 88 52 C96 38 116 40 120 52 C124 40 144 38 152 52 C164 40 182 46 178 66 C196 58 204 92 198 120 C186 100 160 92 120 92 C80 92 54 100 42 120 Z"/><path d="M44 116 C34 156 44 196 58 224 C62 196 58 160 66 122 Z"/><path d="M196 116 C206 156 196 196 182 224 C178 196 182 160 174 122 Z"/></g>`,
  // braided crown wrap over long hair
  (c) => `<path d="M52 118 C52 66 86 44 120 44 C154 44 188 66 188 118 C188 150 184 178 178 200 L164 200 C172 172 170 142 168 118 C168 98 150 86 150 86 C150 68 90 68 90 86 C90 86 72 98 72 118 C70 142 68 172 76 200 L62 200 C56 178 52 150 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M56 92 Q120 68 184 92" fill="none" stroke="${S}" stroke-width="9" stroke-linecap="round"/><path d="M56 92 Q120 68 184 92" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M70 84 l10 8 M92 76 l7 9 M112 72 l6 9 M130 72 l-6 9 M150 76 l-7 9 M170 84 l-10 8" stroke="${S}" stroke-width="1.5" opacity="0.5"/>`,
  // shoulder-length soft waves
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M52 116 C52 70 84 46 120 46 C156 46 188 70 188 116 C170 100 150 94 120 94 C90 94 70 100 52 116 Z"/><path d="M52 110 C46 140 50 172 60 196 C64 186 64 172 66 160 C62 176 66 196 78 208 C80 188 76 150 74 118 Z"/><path d="M188 110 C194 140 190 172 180 196 C176 186 176 172 174 160 C178 176 174 196 162 208 C160 188 164 150 166 118 Z"/></g>`,
  // long with a thin braided tendril
  (c) => `<path d="M52 120 C52 66 86 44 120 44 C154 44 188 66 188 120 C188 152 184 180 178 202 L164 202 C172 174 170 142 168 118 C168 98 150 86 150 86 C150 68 90 68 90 86 C90 86 72 98 72 118 C70 142 68 174 76 202 L62 202 C56 180 52 152 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M150 92 C160 120 160 160 154 196" fill="none" stroke="${S}" stroke-width="6.5" stroke-linecap="round"/><path d="M150 92 C160 120 160 160 154 196" fill="none" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/>`,
];

// SIGNATURE — golden diadem / laurel, some with a translucent veil. On top of
// the hair (does not suppress it). Two "none" entries.
const DIADEM = [
  () => '',
  () => '',
  // simple gold fillet
  () => `<path d="M56 92 C74 80 96 76 120 76 C144 76 166 80 184 92" fill="none" stroke="${GOLD}" stroke-width="6" stroke-linecap="round"/><path d="M56 92 C74 80 96 76 120 76 C144 76 166 80 184 92" fill="none" stroke="${GOLDD}" stroke-width="1.5" stroke-linecap="round" opacity="0.5"/>`,
  // laurel wreath
  () => `<path d="M54 96 C72 84 96 80 120 80 C144 80 168 84 186 96" fill="none" stroke="${GOLDD}" stroke-width="3"/>` +
    pair(goldLeaf(70, 86, -40) + goldLeaf(86, 82, -28) + goldLeaf(102, 80, -14)) + goldLeaf(120, 78, 0),
  // gold tiara with a central gem
  () => `<path d="M58 94 C76 82 98 78 120 78 C142 78 164 82 182 94 L178 100 C160 90 142 86 120 86 C98 86 80 90 62 100 Z" fill="${GOLD}" stroke="${GOLDD}" stroke-width="2" stroke-linejoin="round"/><path d="M120 88 L112 78 L120 66 L128 78 Z" fill="#7ec8e0" stroke="${GOLDD}" stroke-width="1.5" stroke-linejoin="round"/>`,
  // gold band with a translucent veil draping the sides
  () => `<path d="M50 90 C50 90 84 74 120 74 C156 74 190 90 190 90 C196 140 190 200 180 240 L60 240 C50 200 44 140 50 90 Z" fill="#ffffff" opacity="0.22"/><path d="M56 92 C74 80 96 76 120 76 C144 76 166 80 184 92" fill="none" stroke="${GOLD}" stroke-width="6" stroke-linecap="round"/>`,
  // full translucent veil over the crown + gold band
  () => `<path d="M48 110 C44 66 82 40 120 40 C158 40 196 66 192 110 C196 160 190 210 182 240 L58 240 C50 210 44 160 48 110 Z" fill="#fbf4e6" opacity="0.35" stroke="${GOLDD}" stroke-width="1.5"/><path d="M56 96 C74 84 96 80 120 80 C144 80 166 84 184 96" fill="none" stroke="${GOLD}" stroke-width="5" stroke-linecap="round"/>`,
  // diadem with side rosettes + centre boss
  () => `<path d="M56 92 C74 80 96 76 120 76 C144 76 166 80 184 92" fill="none" stroke="${GOLD}" stroke-width="5" stroke-linecap="round"/>` +
    pair(`<circle cx="72" cy="86" r="5" fill="${GOLD}" stroke="${GOLDD}" stroke-width="1.5"/><circle cx="72" cy="86" r="1.8" fill="${GOLDD}"/>`) +
    `<circle cx="120" cy="74" r="5.5" fill="#e0c060" stroke="${GOLDD}" stroke-width="1.5"/>`,
];

// Draped chiton collar with a gold brooch. Always clothed.
const COLLAR = [
  // draped chiton with a round gold brooch
  (ch) => gw(shoulders(ch) + `<path d="M96 208 Q120 200 150 210 L146 226 Q120 220 100 226 Z" fill="${ch}"/>`) +
    `<circle cx="150" cy="210" r="7" fill="${GOLD}" stroke="${GOLDD}" stroke-width="2"/><circle cx="150" cy="210" r="2.5" fill="${GOLDD}"/>`,
  // chiton with a gold-trim neckline
  (ch) => gw(shoulders(ch)) + `<path d="M92 210 Q120 224 148 210" fill="none" stroke="${GOLD}" stroke-width="3.5"/>`,
  // one-shoulder chiton with a brooch
  (ch) => gw(`<path d="M50 240 L54 206 C84 224 156 224 186 206 L190 240 Z" fill="${ch}"/><path d="M150 206 L120 240 L96 240 L128 204 Z" fill="${ch}"/>`) +
    `<circle cx="150" cy="208" r="6" fill="${GOLD}" stroke="${GOLDD}" stroke-width="2"/>`,
  // pleated chiton
  (ch) => gw(shoulders(ch)) + `<g stroke="${GOLDD}" stroke-width="1.5" opacity="0.4"><path d="M80 214 v26 M96 220 v20 M120 222 v18 M144 220 v20 M160 214 v26"/></g>`,
  // chiton with a gold torc and gem
  (ch) => gw(shoulders(ch)) + `<path d="M100 206 Q120 224 140 206" fill="none" stroke="${GOLD}" stroke-width="5" stroke-linecap="round"/><circle cx="120" cy="218" r="4" fill="#7ec8e0" stroke="${GOLDD}" stroke-width="1.5"/>`,
  // himation wrap over one shoulder with a brooch
  (ch) => gw(shoulders(ch) + `<path d="M60 210 C90 230 150 230 180 210 L176 240 L64 240 Z" fill="${ch}" opacity="0.7"/>`) +
    `<circle cx="96" cy="212" r="6" fill="${GOLD}" stroke="${GOLDD}" stroke-width="2"/>`,
];

const BROWS = [
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 104 q12 6 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 106 q12 -4 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M88 103 l22 4" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 107 l22 -4" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

// SIGNATURE — prophecy eyes. Ordinary through all-white glow to a golden
// blindfold band. When the blindfold is worn the mouth carries the expression.
const EYES = [
  () => eyeO(98) + eyeO(142),
  () => heart(98, 126) + heart(142, 126),
  () => xeye(98, 126) + xeye(142, 126),
  () => eyeO(98) + eyeO(142) + tear(92) + tear(148),
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142),
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="97" cy="128" r="4.5" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="128" r="4.5" fill="${S}"/>`,
  () => `<path d="M88 124 Q98 133 108 124" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 124 Q142 133 152 124" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="5" fill="${S}"/>`,
  // all-white glowing prophecy eyes
  () => `<g fill="#fff8e0" opacity="0.5"><circle cx="98" cy="126" r="15"/><circle cx="142" cy="126" r="15"/></g><ellipse cx="98" cy="126" rx="11" ry="9" fill="#ffffff" stroke="${GOLDD}" stroke-width="2.5"/><ellipse cx="142" cy="126" rx="11" ry="9" fill="#ffffff" stroke="${GOLDD}" stroke-width="2.5"/>`,
  // golden blindfold band (mouth carries the expression)
  () => `<path d="M74 122 C90 116 150 116 166 122 L166 132 C150 138 90 138 74 132 Z" fill="${GOLD}" stroke="${GOLDD}" stroke-width="2.5" stroke-linejoin="round"/><path d="M78 127 h84" stroke="${GOLDD}" stroke-width="1.2" opacity="0.5"/><g fill="${GOLDD}" opacity="0.7"><circle cx="98" cy="127" r="1.6"/><circle cx="142" cy="127" r="1.6"/></g>`,
];

const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M120 130 L118 148 h8" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
];

// MOUTH — full avataaars-grade set. Takes (skin) for the eating variant; the
// rest ignore it. Index 5 vomit, 6 scream, 11 prophetic gasp (theme).
const MOUTH = [
  () => `<path d="M104 163 Q120 179 136 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M100 160 Q120 166 140 160 Q138 186 120 188 Q102 186 100 160 Z" fill="#8a3242" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#fff"/>`,
  () => `<path d="M106 164 Q120 172 134 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M108 170 Q120 176 132 170" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M103 158 Q120 150 137 158 Q137 172 120 176 Q103 172 103 158 Z" fill="#5a1e28" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M109 165 C106 178 105 190 108 199 Q120 207 132 199 C135 190 134 178 131 165 Q120 172 109 165 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="186" rx="2.6" ry="3.4" fill="#7cc94e"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#7cc94e"/>` +
    `<circle cx="107" cy="205" r="3" fill="#a8e05f" stroke="${S}" stroke-width="2"/><circle cx="133" cy="203" r="2.6" fill="#a8e05f" stroke="${S}" stroke-width="2"/>`,
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#3a1018" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 174 132 184 Q120 190 108 184 Z" fill="#e5738a"/>`,
  (c) => `<circle cx="95" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="145" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="90" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/><ellipse cx="140" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/>`,
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M104 167 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // prophetic gasp — a small open breath with a faint glow (theme)
  () => `<circle cx="120" cy="169" r="13" fill="#fff2cf" opacity="0.35"/><ellipse cx="120" cy="169" rx="7" ry="10" fill="#7a2233" stroke="${S}" stroke-width="4"/>`,
];

// Optional third-eye gem on the brow. Mostly none.
const THIRDEYE = [
  () => '',
  () => '',
  // gold-set oval gem
  () => `<ellipse cx="120" cy="104" rx="5" ry="7" fill="#7ec8e0" stroke="${GOLD}" stroke-width="2.5"/><circle cx="118" cy="101" r="1.5" fill="#fff" opacity="0.7"/>`,
  // glowing star
  () => `<circle cx="120" cy="104" r="9" fill="#fff2cf" opacity="0.45"/>` + starMote(120, 104, 5) + starMote(120, 104, 3),
  // painted seer eye
  () => `<path d="M110 104 Q120 98 130 104 Q120 110 110 104 Z" fill="#fff" stroke="${GOLDD}" stroke-width="2" stroke-linejoin="round"/><circle cx="120" cy="104" r="2.6" fill="${GOLDD}"/>`,
];

// Floating gold leaf / star motes. Mostly none.
const MOTES = [
  () => '',
  () => starMote(44, 80, 3) + starMote(60, 140, 2.4) + starMote(196, 70, 3) + starMote(184, 150, 2.6) + starMote(40, 190, 2.2) + starMote(204, 110, 2.4),
  () => goldLeaf(46, 90, 20) + goldLeaf(58, 150, -30) + goldLeaf(192, 80, -15) + goldLeaf(182, 160, 25) + goldLeaf(40, 190, 10),
  () => `<g fill="#fff2cf" opacity="0.3"><circle cx="48" cy="100" r="10"/><circle cx="192" cy="120" r="9"/><circle cx="60" cy="176" r="8"/></g>` + starMote(48, 100, 2.6) + starMote(192, 120, 2.6) + starMote(60, 176, 2.2),
];

// Accessories — seer props and omens. Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  // scrying orb on a gold stand
  () => `<g transform="translate(52 202)"><circle cx="0" cy="0" r="20" fill="#cfe6ff" opacity="0.9" stroke="${S}" stroke-width="3"/><ellipse cx="-6" cy="-7" rx="6" ry="4" fill="#ffffff" opacity="0.8"/><path d="M-18 20 h36 l-5 14 h-26 Z" fill="${GOLD}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/></g>`,
  // censer with rising incense smoke
  () => `<g transform="translate(190 210)"><path d="M-12 22 h24 l-4 -14 h-16 Z" fill="${GOLD}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="0" cy="7" rx="12" ry="4" fill="${GOLDD}"/><g fill="none" stroke="#e8e8e8" stroke-width="3" opacity="0.6" stroke-linecap="round"><path d="M0 5 C-8 -9 8 -19 0 -33 C-6 -45 6 -53 0 -65"/></g></g>`,
  // golden laurel branch
  () => `<g transform="translate(42 200)"><path d="M0 40 C-2 10 2 -18 8 -44" fill="none" stroke="${GOLDD}" stroke-width="3" stroke-linecap="round"/>` +
    goldLeaf(-4, 26, -40) + goldLeaf(6, 26, 40) + goldLeaf(-2, 8, -40) + goldLeaf(8, 8, 40) + goldLeaf(2, -12, -40) + goldLeaf(11, -12, 40) + goldLeaf(6, -34, -20) + `</g>`,
  // golden snake winding up the side
  () => `<g fill="none" stroke-linecap="round"><path d="M196 230 C180 210 212 190 196 170 C182 154 206 138 196 122" stroke="${S}" stroke-width="10"/><path d="M196 230 C180 210 212 190 196 170 C182 154 206 138 196 122" stroke="${GOLD}" stroke-width="6.5"/></g><g transform="translate(196 122)"><path d="M0 0 l-8 -6 M0 0 l8 -6" stroke="${GOLD}" stroke-width="4" stroke-linecap="round"/><circle cx="-3" cy="-4" r="1.6" fill="${S}"/><circle cx="3" cy="-4" r="1.6" fill="${S}"/></g>`,
  // floating scroll of prophecy
  () => `<g transform="translate(48 198) rotate(-8)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><rect x="-18" y="-22" width="36" height="44" rx="3" fill="#f4ecd8"/><path d="M-18 -22 a5 22 0 0 0 0 44 M18 -22 a5 22 0 0 1 0 44" fill="#e8dcc0"/><g stroke="${GOLDD}" stroke-width="1.5" opacity="0.6" fill="none"><path d="M-10 -10 h20 M-10 -2 h20 M-10 6 h16"/></g></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, chitonColor: CHITONC, backdrop: BACKDROP, collar: COLLAR, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, thirdEye: THIRDEYE, hair: HAIR, diadem: DIADEM, motes: MOTES, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const chiton = p('chitonColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('backdrop')(),
    neck(skin),
    ears(skin),
    head(skin),
    p('collar')(chiton),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    p('thirdEye')(),
    p('hair')(hairc),
    p('diadem')(),
    p('motes')(),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
