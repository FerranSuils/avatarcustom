/*!
 * "archer" — seed-composed 2D avatar style. Forest rangers and archers: a human
 * face (shared head template) under a deep hood or feathered cap, a quiver of
 * arrows over the shoulder and a bow limb curving by the head. Every part is
 * authored on the shared template (viewBox 0 0 240 240, head cx=120, eyes cy≈126
 * at cx 98/142, brows y≈106, nose ~y140, mouth ~y165) so every hood + quiver +
 * expression lines up. The face carries the full avataaars-grade expression set
 * (vomit, scream, tongue-out, grimace…) plus an archer "aiming" one-eye-squint.
 * Add entries to any array for more variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('archer');
const S = '#241a10';
const W = 4;

// Diverse human skin tones.
const SKIN = ['#ffdbb4', '#f8d3b0', '#f1c27d', '#eab188', '#e0ac69', '#d29b68', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21', '#4a2e1c'];
// Ranger hair — black, browns, auburn, ash, flaxen, weathered grey.
const HAIRC = ['#2b2b2b', '#3a2a1a', '#4a3222', '#6f4e37', '#7a4a24', '#8a5a2b', '#a85a2a', '#b34a3a', '#caa14a', '#5c4a32', '#9a8a6a', '#e8e8e8'];
// Forest, moss, dusk, autumn, misty vale.
const BG = ['#1c3324', '#26402c', '#2e4a2e', '#3a5a34', '#4a6a3a', '#c9772e', '#e0953a', '#8aa89a', '#a9c0b2', '#3a3a5e', '#5a4a6e', '#6a5a3c', '#d9c48a'];
// Hood / cap greens, browns and greys (the hat rule — one wide silhouette).
const HOODC = ['#2e4a2e', '#3a5a34', '#33502f', '#5c4326', '#6b4a2a', '#4a3a24', '#54463a', '#5a5a52', '#6f6a5c'];
// Leather jerkin / cloak tones.
const JERKINC = ['#5c4326', '#6b4a2a', '#4a3a24', '#3a5a34', '#54463a', '#7a5a3c', '#4a6a3a'];

const WOOD = '#7a5330';
const FLETCH1 = '#c0392b';
const FLETCH2 = '#e8e8e8';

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

// A quill feather (caps, headbands). Rooted at (x,y), rotated, colour c.
const feather = (x, y, rot, c) =>
  `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0 4 C-5 -14 -3 -34 1 -50 C6 -34 8 -14 3 4 Z" fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M1 -44 L1 0" stroke="${S}" stroke-width="1.4"/></g>`;
// A 3-vane fletching at the nock end of a quiver arrow.
const fletch = (x, y, c) =>
  `<g stroke="${S}" stroke-width="1.4" stroke-linejoin="round" fill="${c}"><path d="M${x} ${y} l-8 -11 l8 4 Z"/><path d="M${x} ${y} l8 -11 l-8 4 Z"/><path d="M${x} ${y} l0 -15 l3 4 Z"/></g>`;
// A wood limb (dark outline under a wood-coloured line) for bows.
const woodLimb = (d, w = 7) =>
  `<path d="${d}" fill="none" stroke="${S}" stroke-width="${w + 3}" stroke-linecap="round"/>` +
  `<path d="${d}" fill="none" stroke="${WOOD}" stroke-width="${w}" stroke-linecap="round"/>`;

// SIGNATURE bow — a single limb curving beside the head (drawn behind it). Some none.
const BOW = [
  () => '',
  () => '',
  // left longbow with a string and a leather grip
  () => woodLimb('M42 30 C16 92 16 150 42 212') +
    `<path d="M42 30 L42 212" stroke="#d8c8a8" stroke-width="2"/><path d="M36 116 L48 124" stroke="#4a3218" stroke-width="6" stroke-linecap="round"/>`,
  // right longbow
  () => woodLimb('M198 30 C224 92 224 150 198 212') +
    `<path d="M198 30 L198 212" stroke="#d8c8a8" stroke-width="2"/><path d="M192 116 L204 124" stroke="#4a3218" stroke-width="6" stroke-linecap="round"/>`,
  // left recurve bow (double curve at the tips)
  () => woodLimb('M46 26 C26 50 26 92 34 120 C26 148 26 190 46 216') +
    `<path d="M46 26 L36 120 L46 216" fill="none" stroke="#d8c8a8" stroke-width="2"/>`,
];

// SIGNATURE quiver over the shoulder — arrows poking up beside the head. Some none.
const quiverBody = (x) =>
  `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">` +
  `<path d="M${x - 15} 240 L${x - 11} 200 Q${x} 194 ${x + 11} 200 L${x + 15} 240 Z" fill="#6b4a2a"/>` +
  `<ellipse cx="${x}" cy="199" rx="15" ry="5" fill="#4a3218"/>` +
  `<path d="M${x - 12} 218 L${x + 12} 218" stroke="#4a3218" stroke-width="3"/></g>`;
const qArrow = (x, topY, c) =>
  `<path d="M${x} 200 L${x - 4} ${topY}" stroke="${WOOD}" stroke-width="4" stroke-linecap="round"/>` + fletch(x - 4, topY, c);
const QUIVER = [
  () => '',
  () => '',
  // right shoulder, three arrows
  () => qArrow(194, 120, FLETCH1) + qArrow(203, 104, FLETCH2) + qArrow(212, 122, FLETCH1) + quiverBody(196),
  // right shoulder, four arrows (fuller)
  () => qArrow(190, 122, FLETCH2) + qArrow(198, 108, FLETCH1) + qArrow(206, 100, FLETCH2) + qArrow(214, 118, FLETCH1) + quiverBody(198),
  // left shoulder, three arrows
  () => qArrow(46, 120, FLETCH1) + qArrow(37, 104, FLETCH2) + qArrow(28, 122, FLETCH1) + quiverBody(44),
];

// --- SIGNATURE headwear (HAT RULE: one wide silhouette over the head dome) ---
// A hood: outer cloak silhouette + an inner face frame, open across the bottom.
const hood = (c, innerTop, lx, rx) =>
  `<path d="M44 240 C22 152 40 46 120 30 C200 46 218 152 196 240 L${rx} 240 C${rx + 6} 150 ${rx - 4} ${innerTop + 16} 120 ${innerTop} C${lx + 4} ${innerTop + 16} ${lx - 6} 150 ${lx} 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<path d="M${rx} 240 C${rx + 6} 150 ${rx - 4} ${innerTop + 16} 120 ${innerTop} C${lx + 4} ${innerTop + 16} ${lx - 6} 150 ${lx} 240" fill="none" stroke="#00000022" stroke-width="5"/>`;
// Robin-Hood-style soft cap with a forward peak and a turned-up brim.
const capBody = (c) =>
  `<path d="M56 96 C52 58 84 40 120 42 C124 30 137 30 141 44 C167 50 186 66 184 94 C160 84 88 84 56 96 Z" fill="${c}"/>` +
  `<path d="M48 94 C92 82 148 82 192 94 L188 106 C148 96 92 96 52 106 Z" fill="${c}"/>`;
const HAT = [
  () => '',
  () => '',
  () => '',
  // standard hood
  (c) => hood(c, 68, 72, 168),
  // deep hood (pulled low over the brow)
  (c) => hood(c, 84, 70, 170),
  // pushed-back cowl with a rolled rim
  (c) => hood(c, 56, 74, 166) +
    `<path d="M74 92 Q120 74 166 92" fill="none" stroke="${S}" stroke-width="12"/><path d="M74 92 Q120 74 166 92" fill="none" stroke="${c}" stroke-width="8"/>`,
  // feathered cap, red plume
  (c) => gw(capBody(c)) + feather(172, 86, 38, FLETCH1),
  // feathered cap, white plume
  (c) => gw(capBody(c)) + feather(68, 86, -38, FLETCH2),
];

// A headband / cloth wrap that sits ON the hair (only when bare-headed). Some none.
const BAND = [
  () => '',
  () => '',
  () => '',
  // leather headband
  () => `<path d="M56 96 C84 84 156 84 184 96 L182 106 C156 96 84 96 58 106 Z" fill="#6b4a2a" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M60 99 q60 -8 120 0" fill="none" stroke="#00000022" stroke-width="3"/>`,
  // headband with a feather at the side
  () => `<path d="M56 96 C84 84 156 84 184 96 L182 106 C156 96 84 96 58 106 Z" fill="#5c4326" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` + feather(176, 100, 44, FLETCH1),
  // cloth wrap with a side knot
  () => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M54 94 C84 82 156 82 186 94 L184 106 C156 94 84 94 56 106 Z" fill="#7a5a3c"/><path d="M184 98 l18 -5 l-5 13 l12 4 l-15 5 Z" fill="#7a5a3c"/></g>`,
];

// RANGER hair — practical, tied-back, braided (shown only when bare-headed). Takes (c).
const crownCap = (c) => `<path d="M54 116 C54 68 84 44 120 44 C156 44 186 68 186 116 C186 96 168 84 150 86 C150 68 90 68 90 86 C72 84 54 96 54 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;
const HAIR = [
  // short tousled crop
  (c) => `<path d="M56 116 C54 70 86 44 120 44 C154 44 186 70 184 116 C178 104 168 100 158 102 C156 88 150 82 140 84 C136 74 128 72 120 76 C112 72 104 74 100 84 C90 82 84 88 82 102 C72 100 62 104 56 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // side-swept
  (c) => `<path d="M54 116 C54 68 84 44 120 44 C160 44 186 70 186 112 C186 94 170 80 150 84 C150 66 116 62 106 74 C102 66 78 70 72 92 C60 96 54 104 54 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // low ranger ponytail (a tail down the back-right)
  (c) => crownCap(c) + `<path d="M168 100 C192 116 196 160 182 198 C178 184 174 152 158 122 C160 112 164 104 168 100 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // warrior topknot
  (c) => crownCap(c) + `<circle cx="120" cy="40" r="14" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 40 L120 58" stroke="${S}" stroke-width="${W}"/>`,
  // long straight, centre-parted
  (c) => `<path d="M52 120 C52 66 86 44 120 44 C154 44 188 66 188 120 C188 152 184 180 178 200 L164 200 C172 172 170 142 168 118 C166 100 144 92 124 86 L120 92 L116 86 C96 92 74 100 72 118 C70 142 68 172 76 200 L62 200 C56 180 52 152 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // a braid over the shoulder
  (c) => crownCap(c) + `<path d="M74 110 C58 140 60 176 70 206 C82 176 80 140 88 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M70 130 q10 4 16 0 M68 150 q11 4 17 0 M68 172 q10 4 16 0 M70 192 q8 3 13 0" fill="none" stroke="${S}" stroke-width="2"/>`,
  // shoulder-length
  (c) => `<path d="M50 122 C50 66 84 42 120 42 C156 42 190 66 190 122 C190 150 186 168 182 184 L168 184 C172 162 172 140 168 116 C168 98 152 88 150 88 C150 70 90 70 90 88 C88 88 72 98 72 116 C68 140 68 162 74 184 L60 184 C56 168 50 150 50 122 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // shaggy layered
  (c) => `<path d="M50 120 L64 76 L82 104 L96 62 L116 100 L126 58 L146 102 L162 70 L178 108 L190 120 C190 78 160 44 120 44 C80 44 50 78 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // undercut (volume on top, tapered sides)
  (c) => `<path d="M60 112 C58 66 88 44 120 44 C152 44 184 66 182 112 C176 100 166 96 158 98 C154 84 132 78 118 80 C104 82 96 90 92 100 C84 96 70 100 60 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

// Earthy brows (≥5).
const BROWS = [
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // worried, uneven
  () => `<path d="M86 104 q12 6 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 106 q12 -4 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // angled / determined
  () => `<path d="M88 103 l22 4" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 107 l22 -4" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // raised / surprised
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thick and bold
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

// EYES — avataaars-grade set (hearts, dizzy, crying, wink, squint, wide, closed,
// side-glance) plus the archer "aiming" one-eye-squint theme.
const EYES = [
  // round open
  () => eyeO(98) + eyeO(142),
  // hearts
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X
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
  // aiming — left eye squinted to focus, right eye sharp and open (theme)
  () => `<path d="M87 127 Q98 122 109 127" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M89 131 q9 2 18 0" fill="none" stroke="${S}" stroke-width="2" stroke-linecap="round" opacity="0.5"/>` +
    `<circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="4" fill="${S}"/><circle cx="139" cy="123" r="1.6" fill="#fff"/>`,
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
  // vomit — cartoonish green stream over the chin (index 5)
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
  // determined — firm pressed line with dimpled corners (theme)
  () => `<path d="M104 168 Q120 163 136 168" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M104 168 l-3 4 M136 168 l3 4" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
];

// Face marks — cheek smudge, war paint, a scar. Mostly none.
const FACEMARK = [
  () => '',
  () => '',
  () => '',
  // dirt smudge on one cheek
  () => `<g fill="#4a3524" opacity="0.5"><ellipse cx="150" cy="150" rx="13" ry="8" transform="rotate(-14 150 150)"/><circle cx="136" cy="144" r="2"/><circle cx="164" cy="156" r="2"/></g>`,
  // horizontal war-paint stripe across the cheeks
  () => `<path d="M66 148 L174 148" stroke="#7a8a3a" stroke-width="11" stroke-linecap="round" opacity="0.85"/>`,
  // dual under-eye stripes
  () => pair(`<path d="M92 138 L88 150" stroke="#8a3a2a" stroke-width="5" stroke-linecap="round"/><path d="M102 138 L98 150" stroke="#8a3a2a" stroke-width="5" stroke-linecap="round"/>`),
  // a scar down one cheek
  () => `<path d="M150 112 L158 152" stroke="#b56a5a" stroke-width="3.5" stroke-linecap="round"/><path d="M148 122 l8 -3 M148 134 l8 -3 M149 144 l8 -3" stroke="#b56a5a" stroke-width="2" stroke-linecap="round"/>`,
  // three-claw paint down one cheek
  () => `<g stroke="#3a5a34" stroke-width="5" stroke-linecap="round" opacity="0.85"><path d="M138 134 L134 158 M150 132 L148 158 M162 134 L162 158"/></g>`,
];

// COLLAR — leather jerkin / cloak-clasp. Takes (jerkin colour). A couple none.
const shoulders = (c) => `<path d="M50 240 L54 206 C84 224 156 224 186 206 L190 240 Z" fill="${c}"/>`;
const COLLAR = [
  () => '',
  () => '',
  // laced leather jerkin with a V-collar
  (c) => gw(shoulders(c) + `<path d="M104 208 L120 226 L136 208 L132 240 L108 240 Z" fill="#3a2a1a"/>`) +
    `<path d="M112 214 L128 220 M112 222 L128 228 M112 230 L128 236" stroke="#caa14a" stroke-width="2"/>`,
  // cloak with a round metal clasp at the throat
  (c) => gw(shoulders(c) + `<path d="M100 206 Q120 222 140 206 L134 226 Q120 232 106 226 Z" fill="${c}"/>`) +
    `<circle cx="120" cy="212" r="6" fill="#caa14a" stroke="${S}" stroke-width="2.5"/><circle cx="120" cy="212" r="2.4" fill="#8a6a2a"/>`,
  // fur-lined collar (scalloped top edge)
  (c) => gw(shoulders(c)) + `<path d="M70 214 Q80 204 92 212 Q104 204 116 212 Q128 204 140 212 Q152 204 164 212 L168 226 Q120 216 72 226 Z" fill="#c9b892" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // studded leather pauldron over one shoulder
  (c) => gw(shoulders(c) + `<path d="M150 208 C182 206 196 224 194 240 L150 240 Z" fill="#5c4326"/>`) +
    `<g fill="#caa14a" stroke="${S}" stroke-width="1.5"><circle cx="164" cy="220" r="2.6"/><circle cx="178" cy="222" r="2.6"/><circle cx="170" cy="232" r="2.6"/></g>`,
];

// Accessories — a drawn arrow, a hawk friend, a leaf, a target apple. Mostly none.
const leafShape = (x, y, rot, c) => `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0 -9 C6 -3 6 6 0 11 C-6 6 -6 -3 0 -9 Z" fill="${c}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/><path d="M0 -6 L0 7" stroke="${S}" stroke-width="1.2"/></g>`;
const ACCESSORY = [
  () => '',
  () => '',
  () => '',
  // a nocked arrow drawn horizontally past the cheek
  () => `<g transform="rotate(-7 120 150)"><path d="M58 150 L206 150" stroke="${WOOD}" stroke-width="4.5" stroke-linecap="round"/>` +
    `<path d="M58 150 L74 142 L74 158 Z" fill="#b8b8b8" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<g fill="${FLETCH1}" stroke="${S}" stroke-width="1.4" stroke-linejoin="round"><path d="M196 150 l16 -8 l-2 8 Z"/><path d="M196 150 l16 8 l-2 -8 Z"/><path d="M204 150 l14 -7 l-1 7 Z"/></g>` +
    `<path d="M206 150 l8 0" stroke="${S}" stroke-width="2" stroke-linecap="round"/></g>`,
  // a hawk friend perched on the shoulder
  () => `<g transform="translate(180 188)"><path d="M0 0 C-14 -6 -20 6 -10 16 C-2 22 12 16 14 4 C15 -6 8 -10 0 -4 Z" fill="#8a5a34" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<circle cx="6" cy="-8" r="9" fill="#a5673f" stroke="${S}" stroke-width="3"/>` +
    `<path d="M14 -8 L26 -6 L15 -1 Z" fill="#e0a000" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>` +
    `<circle cx="8" cy="-9" r="2" fill="${S}"/>` +
    `<path d="M-6 4 L-16 -2 M-6 10 L-18 8" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>` +
    `<path d="M-2 16 L-4 24 M6 17 L5 25" stroke="#e0a000" stroke-width="2.5" stroke-linecap="round"/></g>`,
  // leaves drifting past
  () => leafShape(50, 66, 20, '#6ea83e') + leafShape(38, 104, -26, '#c9772e') + leafShape(58, 142, 46, '#8aa03a'),
  // a target apple by the shoulder, pierced by a small arrow
  () => `<g transform="translate(58 198)"><path d="M0 -8 C-12 -12 -18 0 -14 10 C-10 20 -2 22 0 16 C2 22 10 20 14 10 C18 0 12 -12 0 -8 Z" fill="#c0392b" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M0 -8 C0 -14 4 -18 8 -18" fill="none" stroke="#5c4326" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M2 -12 C8 -16 16 -14 16 -8 C10 -8 4 -10 2 -12 Z" fill="#5a8a3c" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>` +
    `<ellipse cx="-5" cy="2" rx="3" ry="4" fill="#fff" opacity="0.3"/>` +
    `<path d="M-20 -2 L20 10" stroke="${WOOD}" stroke-width="2.5" stroke-linecap="round"/><path d="M20 10 l-9 0 l3 -6 Z" fill="#b8b8b8" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/><path d="M-20 -2 l-6 -3 l2 5 Z" fill="${FLETCH1}" stroke="${S}" stroke-width="1.2" stroke-linejoin="round"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, hoodColor: HOODC, jerkinColor: JERKINC, bow: BOW, quiver: QUIVER, collar: COLLAR, faceMark: FACEMARK, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, hair: HAIR, band: BAND, hat: HAT, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const hoodc = p('hoodColor');
  const jerkin = p('jerkinColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // The hood / cap is one wide silhouette that suppresses the crown hair (and the
  // thin headband, which only rides on bare hair).
  const hatFrag = p('hat')(hoodc);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('bow')(),
    p('quiver')(),
    neck(skin),
    ears(skin),
    head(skin),
    p('collar')(jerkin),
    p('faceMark')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    hatFrag ? '' : p('hair')(hairc),
    hatFrag ? '' : p('band')(),
    hatFrag,
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
