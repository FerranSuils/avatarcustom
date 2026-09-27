/*!
 * "bard" — seed-composed 2D avatar style. Traveling bards and minstrels: a human
 * face (shared head template) under a jaunty feathered cap or beret, a lute neck
 * rising by the shoulder and music notes drifting overhead. Every part is authored
 * on the shared template (viewBox 0 0 240 240, head cx=120, eyes cy≈126 at cx
 * 98/142, brows y≈106, nose ~y140, mouth ~y165) so every cap + lute + expression
 * lines up. The face carries the full avataaars-grade expression set (vomit,
 * scream, tongue-out, grimace…) plus a serenading "ooo" and starry, smitten eyes.
 * Add entries to any array for more variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('bard');
const S = '#2a1c2a';
const W = 4;

// Diverse human skin tones.
const SKIN = ['#ffdbb4', '#f8d3b0', '#f1c27d', '#eab188', '#e0ac69', '#d29b68', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21', '#4a2e1c'];
// Charming wavy hair — browns, black, auburn, blonde, plus a whimsical pink and blue.
const HAIRC = ['#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#b34a3a', '#caa14a', '#e6c878', '#8a5a2b', '#d76fb0', '#5b6cc4', '#e8e8e8'];
// Tavern gold, festival, twilight, wine red, meadow.
const BG = ['#f3d9a8', '#e8c48a', '#efd3a0', '#f0c56a', '#7a3b5a', '#8a2e4a', '#3a2a5e', '#4a3a6e', '#2a2a48', '#6aa86a', '#8ac07a', '#d9b48a', '#f2e0c0'];
// Colourful cap / beret jewel tones.
const CAPC = ['#8e44ad', '#c0392b', '#2e86de', '#27ae60', '#d81b60', '#e67e22', '#16a085', '#5b4a8a'];
// Colourful doublet / cape tones.
const DOUBLETC = ['#8e44ad', '#c0392b', '#2e86de', '#1e7a5a', '#d81b60', '#e0a000', '#6d4aa0', '#b83b6a'];

// Vibrant dye colours look wrong as facial hair, so a moustache falls back to brown.
const NATURAL = ['#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#b34a3a', '#caa14a', '#e6c878', '#8a5a2b', '#e8e8e8'];
const stache = (c) => NATURAL.includes(c) ? c : '#5a4028';

// Mirror a left-side fragment across x=120 so pairs stay symmetric.
const pair = (m) => `${m}<g transform="translate(240 0) scale(-1 1)">${m}</g>`;

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const neck = (skin) =>
  `<path d="M104 194 L104 214 Q120 222 136 214 L136 194 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const gw = (inner) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${inner}</g>`;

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
const star = (x, y) =>
  `<path d="M${x} ${y - 4} l1.3 3 l3.3 0.3 l-2.5 2.2 l0.8 3.2 l-2.9 -1.7 l-2.9 1.7 l0.8 -3.2 l-2.5 -2.2 l3.3 -0.3 Z" fill="#fff"/>`;

// A quill feather (for caps). Rooted at (x,y), rotated, colour c.
const feather = (x, y, rot, c) =>
  `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0 4 C-6 -16 -4 -40 1 -58 C7 -40 9 -16 3 4 Z" fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M1 -50 L1 0" stroke="${S}" stroke-width="1.4"/></g>`;
const leafShape = (x, y, rot, c) =>
  `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0 -9 C6 -3 6 6 0 11 C-6 6 -6 -3 0 -9 Z" fill="${c}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/><path d="M0 -6 L0 7" stroke="${S}" stroke-width="1.2"/></g>`;
const flower = (x, y, c) =>
  `<g transform="translate(${x} ${y})" stroke="${S}" stroke-width="1.3"><g fill="${c}"><circle cx="0" cy="-5" r="3.4"/><circle cx="-5" cy="-1.5" r="3.4"/><circle cx="5" cy="-1.5" r="3.4"/><circle cx="-3" cy="4" r="3.4"/><circle cx="3" cy="4" r="3.4"/></g><circle cx="0" cy="0" r="2.4" fill="#f5d76e"/></g>`;

// Floating music-note glyphs.
const note = (x, y, s, c) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="8" rx="5.5" ry="4.2" transform="rotate(-22 0 8)" fill="${c}" stroke="${S}" stroke-width="1.5"/><path d="M4.6 7 L4.6 -12" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/><path d="M4.6 -12 C11 -11 12 -4 9 0" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round"/></g>`;
const note2 = (x, y, s, c) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="0" cy="8" rx="5" ry="3.9" transform="rotate(-22 0 8)" fill="${c}" stroke="${S}" stroke-width="1.5"/><ellipse cx="16" cy="4" rx="5" ry="3.9" transform="rotate(-22 16 4)" fill="${c}" stroke="${S}" stroke-width="1.5"/><path d="M4.4 7 L4.4 -13 L20.4 -17 L20.4 3" fill="none" stroke="${c}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M4.4 -13 L20.4 -17" stroke="${c}" stroke-width="3.6" stroke-linecap="round"/></g>`;

// SIGNATURE lute — a fretted neck rising past the shoulder (drawn behind the head).
const luteNeck = (bottom, top) =>
  `<path d="M${bottom} 236 L${top} 76" stroke="${S}" stroke-width="16" stroke-linecap="round"/>` +
  `<path d="M${bottom} 236 L${top} 76" stroke="#7a5330" stroke-width="11" stroke-linecap="round"/>` +
  `<g stroke="#efe4c8" stroke-width="1.1" opacity="0.8"><path d="M${bottom - 3} 235 L${top - 3} 75"/><path d="M${bottom + 3} 237 L${top + 3} 77"/></g>`;
const pegHead = (x) =>
  `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M${x - 6} 82 L${x - 14} 44 Q${x - 15} 34 ${x - 4} 34 L${x + 14} 38 Q${x + 24} 40 ${x + 20} 52 L${x + 10} 86 Z" fill="#5c4326"/><circle cx="${x - 7} " cy="52" r="3" fill="#caa14a"/><circle cx="${x + 1}" cy="46" r="3" fill="#caa14a"/><circle cx="${x + 9}" cy="60" r="3" fill="#caa14a"/></g>`;
const INSTRUMENT = [
  () => '',
  () => '',
  // lute rising past the right shoulder
  () => luteNeck(170, 198) + `<g stroke="${S}" stroke-width="1.5"><path d="M176 208 l16 -3 M181 174 l16 -3 M186 140 l15 -3"/></g>` + pegHead(196),
  // lute rising past the left shoulder
  () => luteNeck(70, 42) + `<g stroke="${S}" stroke-width="1.5"><path d="M64 208 l-16 -3 M59 174 l-16 -3 M54 140 l-15 -3"/></g>` +
    `<g transform="translate(240 0) scale(-1 1)">${pegHead(196)}</g>`,
  // fancy carved scroll headstock (right)
  () => luteNeck(170, 198) + `<g stroke="${S}" stroke-width="1.5"><path d="M176 208 l16 -3 M181 174 l16 -3"/></g>` +
    `<g stroke="${S}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M194 84 C188 62 190 44 202 42 C214 40 220 52 212 58 C206 62 200 56 204 50"/></g>`,
];

// Drifting music notes in the upper corners.
const NOTES = [
  () => '',
  () => '',
  () => '',
  // rising on the left
  () => note(44, 82, 1.5, '#8e44ad') + note2(50, 42, 1.05, '#c0392b'),
  // rising on the right
  () => note(198, 82, 1.5, '#2e86de') + note2(184, 42, 1.05, '#e0a000'),
  // a little trail on both sides
  () => note(40, 98, 1.2, '#d81b60') + note(64, 58, 1.0, '#27ae60') + note(200, 74, 1.2, '#8e44ad'),
];

// --- SIGNATURE headwear (HAT RULE: one wide silhouette over the head dome) ---
// Robin-Hood-style soft cap with a forward peak and a turned-up brim.
const capBody = (c) =>
  `<path d="M56 96 C52 58 84 40 120 42 C124 30 137 30 141 44 C167 50 186 66 184 94 C160 84 88 84 56 96 Z" fill="${c}"/>` +
  `<path d="M48 94 C92 82 148 82 192 94 L188 106 C148 96 92 96 52 106 Z" fill="${c}"/>`;
// Soft beret covering the whole crown, with a little stalk.
const beret = (c) =>
  `<path d="M54 86 C50 56 82 42 120 42 C158 42 190 56 186 86 C186 98 150 92 120 92 C90 92 54 98 54 86 Z" fill="${c}"/>` +
  `<circle cx="120" cy="42" r="5" fill="${c}"/><path d="M56 88 Q120 100 184 88" fill="none" stroke="#00000022" stroke-width="4"/>`;
const HAT = [
  () => '',
  () => '',
  () => '',
  // feathered cap with a tall double plume
  (c) => gw(capBody(c)) + feather(70, 84, -40, '#c0392b') + feather(78, 86, -24, '#e0a000'),
  // tilted feathered cap, single jaunty plume
  (c) => `<g transform="rotate(-6 120 70)">${gw(capBody(c))}</g>` + feather(170, 80, 34, '#2e86de'),
  // soft beret with a gold brooch
  (c) => gw(beret(c)) + `<circle cx="150" cy="70" r="4.5" fill="#f5d76e" stroke="${S}" stroke-width="2"/>`,
  // tilted beret
  (c) => `<g transform="rotate(-11 120 68)">${gw(beret(c))}</g>`,
];

// A flower crown / circlet that sits ON the hair (only when bare-headed). Some none.
const circletBand = (c) => `<path d="M56 96 C72 82 96 78 120 78 C144 78 168 82 184 96" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`;
const WREATH = [
  () => '',
  () => '',
  () => '',
  // a daisy flower crown along the hairline
  () => circletBand('#5a8a3c') + flower(78, 86, '#e0578a') + flower(100, 80, '#f0d24a') + flower(120, 78, '#6aa8e0') + flower(140, 80, '#e0578a') + flower(162, 86, '#f0d24a'),
  // an ivy circlet with little leaves
  () => circletBand('#5a7a3c') + pair(leafShape(78, 84, -30, '#6ea83e') + leafShape(98, 80, -12, '#5a8a3c')),
  // a single rose tucked at the side
  () => circletBand('#6b4a2a') + `<g transform="translate(158 84)"><circle cx="0" cy="0" r="7" fill="#d0324a" stroke="${S}" stroke-width="2"/><path d="M-3 -1 A3 3 0 1 1 3 0 A2 2 0 1 1 -1 1" fill="none" stroke="#8a1e30" stroke-width="1.4"/></g>` + leafShape(146, 88, -40, '#5a8a3c'),
];

// CHARMING wavy hair (shown only when bare-headed). Takes (c).
const crownCap = (c) => `<path d="M54 116 C54 68 84 44 120 44 C156 44 186 68 186 116 C186 96 168 84 150 86 C150 68 90 68 90 86 C72 84 54 96 54 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;
const HAIR = [
  // wavy crown swoop
  (c) => `<path d="M52 118 C52 66 82 40 120 40 C158 40 188 66 188 118 C188 96 170 78 150 82 C150 62 96 62 90 82 C70 78 52 96 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // long wavy with side locks
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M48 120 C48 70 82 42 120 42 C158 42 192 70 192 120 C192 98 174 82 152 86 C152 66 88 66 88 86 C66 82 48 98 48 120 Z"/><path d="M50 108 C44 150 46 180 52 200 C60 190 62 176 66 158 C60 140 56 122 58 110 Z"/><path d="M190 108 C196 150 194 180 188 200 C180 190 178 176 174 158 C180 140 184 122 182 110 Z"/></g>`,
  // shoulder-length waves
  (c) => `<path d="M50 122 C50 66 84 42 120 42 C156 42 190 66 190 122 C190 150 186 168 182 184 L168 184 C172 162 172 140 168 116 C168 98 152 88 150 88 C150 70 90 70 90 88 C88 88 72 98 72 116 C68 140 68 162 74 184 L60 184 C56 168 50 150 50 122 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // charming side-swept quiff
  (c) => `<path d="M54 116 C54 68 84 44 120 44 C160 44 186 70 186 112 C186 94 170 80 150 84 C150 66 116 62 106 74 C102 66 78 70 72 92 C60 96 54 104 54 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // curly mop
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="72" cy="78" r="24"/><circle cx="104" cy="60" r="26"/><circle cx="140" cy="60" r="26"/><circle cx="170" cy="80" r="22"/><path d="M56 110 C56 74 84 48 120 48 C156 48 186 74 186 110 C186 94 170 84 150 86 C150 70 90 70 90 86 C70 84 56 94 56 110 Z"/></g>`,
  // a low ponytail
  (c) => crownCap(c) + `<path d="M168 100 C192 116 196 160 182 198 C178 184 174 152 158 122 C160 112 164 104 168 100 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // a top bun
  (c) => crownCap(c) + `<circle cx="120" cy="38" r="15" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 38 L120 58" stroke="${S}" stroke-width="${W}"/>`,
  // centre-parted long wavy
  (c) => `<path d="M52 120 C52 66 86 44 120 44 C154 44 188 66 188 120 C188 152 184 180 178 200 L164 200 C172 172 170 142 168 118 C166 100 144 92 124 86 L120 92 L116 86 C96 92 74 100 72 118 C70 142 68 172 76 200 L62 200 C56 180 52 152 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // scalloped fringe / bangs
  (c) => `<path d="M52 116 C52 66 84 42 120 42 C156 42 188 66 188 116 C188 116 180 118 172 112 C170 118 160 120 156 112 C154 118 144 120 140 112 C138 118 128 120 124 112 C122 118 112 120 108 112 C106 118 96 120 92 112 C90 118 80 120 76 112 C72 118 60 118 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

// Expressive brows (≥5).
const BROWS = [
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // playful, uneven
  () => `<path d="M86 104 q12 6 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 106 q12 -4 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // one raised (charming)
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 100 q12 -7 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // both raised / surprised
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thick and bold
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

// EYES — avataaars-grade set (hearts, dizzy, crying, wink, squint, wide, closed,
// side-glance) plus starry, smitten eyes for the serenading bard.
const EYES = [
  // round open
  () => eyeO(98) + eyeO(142),
  // hearts — smitten
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X — one too many tavern ales
  () => xeye(98, 126) + xeye(142, 126),
  // crying tears
  () => eyeO(98) + eyeO(142) + tear(92) + tear(148),
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142),
  // squint-happy closed
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="97" cy="128" r="4.5" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="128" r="4.5" fill="${S}"/>`,
  // closed content arcs
  () => `<path d="M88 123 Q98 132 108 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 123 Q142 132 152 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side glance
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="5" fill="${S}"/>`,
  // starry-eyed (theme)
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="5.5" fill="#5b6cc4"/>${star(98, 124)}<circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="5.5" fill="#5b6cc4"/>${star(142, 124)}`,
];

const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M114 144 q6 5 12 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="114" cy="143" r="1.6" fill="${S}"/><circle cx="126" cy="143" r="1.6" fill="${S}"/>`,
];

// MOUTH — full avataaars-grade set. Takes (skin) for the puffed-cheek eating
// variant; the rest ignore it. Index 5 vomit, 6 scream.
const MOUTH = [
  // gentle smile
  () => `<path d="M104 163 Q120 179 136 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big laugh
  () => `<path d="M100 160 Q120 166 140 160 Q138 186 120 188 Q102 186 100 160 Z" fill="#8a3242" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#fff"/>`,
  // toothy grin
  () => `<path d="M100 162 Q120 184 140 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 162 h40" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M112 163 v8 M120 163 v10 M128 163 v8" stroke="${S}" stroke-width="1.5"/>`,
  // grimace — wide teeth grid
  () => `<rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // vomit — too much tavern wine (index 5)
  () => `<path d="M103 158 Q120 150 137 158 Q137 172 120 176 Q103 172 103 158 Z" fill="#5a1e28" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M109 165 C106 178 105 190 108 199 Q120 207 132 199 C135 190 134 178 131 165 Q120 172 109 165 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="186" rx="2.6" ry="3.4" fill="#7cc94e"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#7cc94e"/>` +
    `<circle cx="107" cy="205" r="3" fill="#a8e05f" stroke="${S}" stroke-width="2"/><circle cx="133" cy="203" r="2.6" fill="#a8e05f" stroke="${S}" stroke-width="2"/>`,
  // scream — huge dark open mouth (index 6)
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#3a1018" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 174 132 184 Q120 190 108 184 Z" fill="#e5738a"/>`,
  // eating / chewing — puffed cheeks (takes skin)
  (c) => `<circle cx="95" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="145" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="90" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/><ellipse cx="140" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/>`,
  // sad frown
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M104 167 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serenade "ooo" — a rounded open singing mouth (theme)
  () => `<ellipse cx="120" cy="170" rx="9" ry="12" fill="#7a2233" stroke="${S}" stroke-width="4"/><ellipse cx="120" cy="166" rx="5" ry="5.5" fill="#a5283b"/><path d="M111 158 q9 -5 18 0" fill="none" stroke="${S}" stroke-width="2" stroke-linecap="round" opacity="0.5"/>`,
];

// A charming little moustache / goatee. Takes a (natural) colour. Mostly none.
const MUSTACHE = [
  () => '',
  () => '',
  () => '',
  // curled handlebar
  (c) => `<path d="M120 159 C112 153 100 154 94 160 C90 166 97 167 100 162 M120 159 C128 153 140 154 146 160 C150 166 143 167 140 162" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
  // pointed goatee
  (c) => `<path d="M108 172 q12 6 24 0 q4 16 -12 30 q-16 -14 -12 -30 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // pencil moustache + soul patch
  (c) => `<path d="M100 160 q20 -6 40 0" fill="none" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="120" cy="182" rx="4" ry="5" fill="${c}"/>`,
];

// COLLAR — doublet / frilled ruff / cape-clasp. Takes a colourful (doublet) tone.
const shoulders = (c) => `<path d="M50 240 L54 206 C84 224 156 224 186 206 L190 240 Z" fill="${c}"/>`;
const COLLAR = [
  () => '',
  // frilled white ruff over a doublet
  (c) => gw(shoulders(c)) + `<path d="M86 208 Q94 198 102 208 Q111 198 120 208 Q129 198 138 208 Q146 198 154 208 L150 228 Q120 238 90 228 Z" fill="#f5f0e6" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M104 216 q16 6 32 0" fill="none" stroke="${S}" stroke-width="1.5" opacity="0.4"/>`,
  // laced doublet with a V and gold ties
  (c) => gw(shoulders(c) + `<path d="M104 206 L120 224 L136 206 L132 240 L108 240 Z" fill="#3a2a3a"/>`) +
    `<path d="M112 212 L128 218 M112 220 L128 226 M112 228 L128 234" stroke="#f5d76e" stroke-width="2"/>`,
  // cape with a round jewelled clasp
  (c) => gw(shoulders(c) + `<path d="M96 206 Q120 220 144 206 L138 240 L102 240 Z" fill="${c}"/>`) +
    `<circle cx="120" cy="212" r="6" fill="#6aa8e0" stroke="${S}" stroke-width="2.5"/><circle cx="120" cy="210" r="2.2" fill="#fff" opacity="0.7"/>`,
  // buttoned doublet with a stand collar
  (c) => gw(shoulders(c) + `<path d="M104 206 L104 240 L136 240 L136 206 Q120 216 104 206 Z" fill="${c}"/>`) +
    `<g fill="#f5d76e" stroke="${S}" stroke-width="1.5"><circle cx="120" cy="216" r="3"/><circle cx="120" cy="228" r="3"/></g>`,
  // a colourful sash across a dark tunic
  (c) => gw(shoulders('#3a2e4a')) + `<path d="M62 208 L178 232 L174 240 L58 216 Z" fill="${c}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
];

// Accessories — a scroll of song, a wine cup, a rose, a songbird. Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  () => '',
  // a scroll of song by the shoulder
  () => `<g transform="translate(54 206)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><rect x="-16" y="-14" width="32" height="30" rx="3" fill="#f2e2b8"/><path d="M-16 -14 a5 5 0 0 0 0 10 M16 6 a5 5 0 0 0 0 10" fill="none"/><g stroke="#a5673f" stroke-width="1.6"><path d="M-9 -6 h18 M-9 0 h18 M-9 6 h12"/></g><g fill="none" stroke="#8e44ad" stroke-width="1.6"><path d="M-6 -9 q3 -3 6 0"/></g></g>`,
  // a raised wine cup
  () => `<g transform="translate(188 200)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M-11 -14 Q0 -2 11 -14 Q11 -6 0 -2 Q-11 -6 -11 -14 Z" fill="#8a1e30"/><ellipse cx="0" cy="-14" rx="11" ry="3" fill="#c0324a"/><path d="M0 -2 L0 12" stroke="${S}" stroke-width="3"/><path d="M-9 14 L9 14" stroke="${S}" stroke-width="3" stroke-linecap="round"/></g>`,
  // a rose held up for serenading
  () => `<g transform="translate(66 168)"><path d="M6 6 L14 30" stroke="#3a5a34" stroke-width="3" stroke-linecap="round"/><path d="M9 16 q8 -2 10 4 q-8 2 -10 -4 Z" fill="#5a8a3c" stroke="${S}" stroke-width="1.6" stroke-linejoin="round"/><circle cx="2" cy="2" r="9" fill="#d0324a" stroke="${S}" stroke-width="2.5"/><path d="M-3 0 A4 4 0 1 1 4 2 A2.5 2.5 0 1 1 -1 3" fill="none" stroke="#8a1e30" stroke-width="1.6"/></g>`,
  // a songbird perched on the shoulder
  () => `<g transform="translate(182 190)"><path d="M0 0 C-10 -4 -14 4 -8 10 C-2 14 8 10 10 2 C11 -4 6 -8 0 -6 Z" fill="#f0b03a" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M10 2 L20 -1 L12 6 Z" fill="#e08a2a" stroke="${S}" stroke-width="2" stroke-linejoin="round"/><circle cx="2" cy="-1" r="1.8" fill="${S}"/><path d="M-2 3 l-8 2" stroke="#e0532a" stroke-width="2.5" stroke-linecap="round"/><path d="M-4 10 v6 M2 11 v6" stroke="${S}" stroke-width="2" stroke-linecap="round"/><path d="M-6 -10 q4 -4 8 -2" fill="none" stroke="${S}" stroke-width="1.4" opacity="0.7"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, capColor: CAPC, doubletColor: DOUBLETC, instrument: INSTRUMENT, collar: COLLAR, mustache: MUSTACHE, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, hair: HAIR, wreath: WREATH, hat: HAT, accessory: ACCESSORY, notes: NOTES };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const capc = p('capColor');
  const doublet = p('doubletColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // The cap / beret is one wide silhouette that suppresses the crown hair (and the
  // thin flower crown, which only rides on bare hair).
  const hatFrag = p('hat')(capc);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('instrument')(),
    neck(skin),
    ears(skin),
    head(skin),
    p('collar')(doublet),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    p('mustache')(stache(hairc)),
    hatFrag ? '' : p('hair')(hairc),
    hatFrag ? '' : p('wreath')(),
    hatFrag,
    p('accessory')(),
    p('notes')(),
  ];
  return svgDoc(options.size, layers);
}
