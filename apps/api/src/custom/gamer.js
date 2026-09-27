/*!
 * "gamer" — seed-composed 2D avatar style. Video gamers with a signature
 * glowing gaming headset (band arcs OVER the hair, big earcups at the ears,
 * optional mic boom), snapback-backwards caps, esports jerseys / hoodies,
 * and props (controller, energy drink, pizza, GG bubble, +1UP). Authored on
 * the shared template (viewBox 0 0 240 240, face at cx=120) so every
 * combination fits. Expression-rich (avataaars-grade mouths and eyes) —
 * rage-quits, defeat tears and victory hearts included.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('gamer');
const S = '#1a1626';
const W = 4;

const SKIN = ['#ffdbb4', '#f8d3b0', '#f1c27d', '#eab188', '#e0ac69', '#d29b68', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21', '#4a2e1c'];
const HAIRC = ['#1c1c1c', '#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#caa14a', '#e6c878', '#b34a3a', '#5b6cc4', '#3aa0a0', '#d76fb0', '#8a3ad0'];
// Dark-room / neon battle-station backdrops: RGB purple, neon blue, green glow, magenta…
const BG = ['#1b1030', '#241447', '#2e1258', '#170f26', '#101c3a', '#0f2740', '#0d3040', '#0f2e1c', '#123822', '#3a0f33', '#471244', '#14121c', '#251038', '#0d1530'];
// Headset shells + RGB accent glows.
const HSC = ['#26262e', '#3a3a44', '#e23b3b', '#2f6be0', '#f0f0f0', '#8a2fe0', '#1c1c1c', '#2fb0a8'];
const ACCENT = ['#ff2d78', '#39ff14', '#00e5ff', '#b026ff', '#ffe600', '#ff5e00', '#00ffa8'];
const CAPC = ['#1c1c1c', '#e23b3b', '#2f6be0', '#2fb0a8', '#8a2fe0', '#f0f0f0', '#e0982f', '#6b1f1f'];
const CLOTH = ['#26262e', '#3a3a44', '#e23b3b', '#2f6be0', '#2fb0a8', '#8a2fe0', '#e0982f', '#1c1c1c', '#4a4e69'];

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const gw = (inner) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${inner}</g>`;

// Expression building blocks (shared anchors: eyes cy 126, cx 98 / 142).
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

// Blocky 8-bit heart, used on the tee print and as a floating pickup.
const pixelHeart = (x, y, u, c) => {
  const cells = [[1, 0], [2, 0], [4, 0], [5, 0], [0, 1], [1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [6, 1], [0, 2], [1, 2], [2, 2], [3, 2], [4, 2], [5, 2], [6, 2], [1, 3], [2, 3], [3, 3], [4, 3], [5, 3], [2, 4], [3, 4], [4, 4], [3, 5]];
  return `<g fill="${c}">${cells.map(([cx, cy]) => `<rect x="${x + cx * u}" y="${y + cy * u}" width="${u}" height="${u}"/>`).join('')}</g>`;
};

// HAIR — shown only when no cap. Takes (c).
const HAIR = [
  // buzz / fade
  (c) => `<path d="M56 118 C56 74 84 48 120 48 C156 48 184 74 184 118 C184 104 172 92 150 92 C150 80 90 80 90 92 C68 92 56 104 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" opacity="0.95"/>`,
  // messy bedhead spikes
  (c) => `<path d="M50 120 L64 70 L82 100 L96 56 L116 96 L126 52 L146 98 L162 64 L178 104 L190 120 C190 78 160 40 120 40 C80 40 50 78 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // crown swoop
  (c) => `<path d="M52 118 C52 66 82 40 120 40 C158 40 188 66 188 118 C188 96 170 78 150 82 C150 62 96 62 90 82 C70 78 52 96 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // curly mop
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="72" cy="78" r="24"/><circle cx="104" cy="60" r="26"/><circle cx="140" cy="60" r="26"/><circle cx="170" cy="80" r="22"/><path d="M56 110 C56 74 84 48 120 48 C156 48 186 74 186 110 C186 94 170 84 150 86 C150 70 90 70 90 86 C70 84 56 94 56 110 Z"/></g>`,
  // afro
  (c) => `<circle cx="120" cy="72" r="58" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M62 118 C62 118 62 96 74 90 C110 86 130 86 166 90 C178 96 178 118 178 118 Z" fill="${c}"/>`,
  // long with side locks
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M48 120 C48 70 82 42 120 42 C158 42 192 70 192 120 C192 98 174 82 152 86 C152 66 88 66 88 86 C66 82 48 98 48 120 Z"/><path d="M50 108 C44 150 46 180 52 200 C60 190 62 176 66 158 C60 140 56 122 58 110 Z"/><path d="M190 108 C196 150 194 180 188 200 C180 190 178 176 174 158 C180 140 184 122 182 110 Z"/></g>`,
  // top-knot bun
  (c) => `<circle cx="120" cy="32" r="14" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 32 L120 60" stroke="${S}" stroke-width="${W}"/><path d="M58 116 C58 74 86 46 120 46 C154 46 182 74 182 116 C182 98 168 86 150 88 C150 72 90 72 90 88 C72 86 58 98 58 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // side part
  (c) => `<path d="M52 120 C52 70 82 42 120 42 C160 42 188 70 188 116 C188 96 172 80 150 84 C150 64 118 62 108 74 C104 66 78 70 72 92 C60 96 52 106 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // scalloped fringe
  (c) => `<path d="M52 116 C52 66 84 42 120 42 C156 42 188 66 188 116 C188 116 180 118 172 112 C170 118 160 120 156 112 C154 118 144 120 140 112 C138 118 128 120 124 112 C122 118 112 120 108 112 C106 118 96 120 92 112 C90 118 80 120 76 112 C72 118 60 118 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

// CAP — hat-rule-compliant wide silhouettes (hide the crown hair). Mostly none
// so the headset-over-hair look dominates. Takes (c).
const CAP = [
  () => '',
  () => '',
  () => '',
  // snapback worn backwards (little strap tab over the forehead)
  (c) => `<path d="M56 96 C56 58 88 44 122 44 C156 44 186 60 186 92 C186 96 184 98 180 98 C160 90 96 90 60 100 C58 100 56 98 56 96 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><rect x="50" y="92" width="16" height="12" rx="3" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M56 96 h6" stroke="#ffffff" stroke-width="2" opacity="0.4"/>`,
  // beanie with a pixel-heart badge
  (c) => `<path d="M54 100 C54 62 88 46 120 46 C152 46 186 62 186 100 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><rect x="52" y="96" width="136" height="16" rx="8" fill="${c}" stroke="${S}" stroke-width="${W}"/>` + pixelHeart(112, 58, 2.4, '#ffffff'),
];

// HEADSET — the signature. Thin band arcs over the crown ON TOP of the hair
// (accessory, allowed over hats too), big glowing earcups at the ears.
// Takes (c = shell, a = RGB accent). A couple of none.
const HEADSET = [
  () => '',
  () => '',
  // rounded cups with glowing LED rings
  (c, a) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M50 130 C50 74 88 50 120 50 C152 50 190 74 190 130" fill="none" stroke-width="7"/><path d="M50 130 C50 74 88 50 120 50 C152 50 190 74 190 130" fill="none" stroke="${c}" stroke-width="3"/><rect x="36" y="110" width="28" height="44" rx="13" fill="${c}"/><rect x="176" y="110" width="28" height="44" rx="13" fill="${c}"/></g><circle cx="50" cy="132" r="8" fill="none" stroke="${a}" stroke-width="3.5"/><circle cx="190" cy="132" r="8" fill="none" stroke="${a}" stroke-width="3.5"/><circle cx="50" cy="132" r="3" fill="${a}"/><circle cx="190" cy="132" r="3" fill="${a}"/>`,
  // boxy RGB cups with a mic boom to the mouth
  (c, a) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M52 128 C52 72 90 48 120 48 C150 48 188 72 188 128" fill="none" stroke-width="8"/><path d="M52 128 C52 72 90 48 120 48 C150 48 188 72 188 128" fill="none" stroke="${c}" stroke-width="3"/><rect x="36" y="108" width="30" height="48" rx="9" fill="${c}"/><rect x="174" y="108" width="30" height="48" rx="9" fill="${c}"/></g><rect x="42" y="116" width="18" height="32" rx="5" fill="${a}" opacity="0.85"/><rect x="180" y="116" width="18" height="32" rx="5" fill="${a}" opacity="0.85"/><g stroke="${S}" stroke-width="3.5" stroke-linejoin="round"><path d="M60 152 Q78 186 102 182" fill="none"/><ellipse cx="106" cy="182" rx="7" ry="5" fill="#26262e"/></g><circle cx="104" cy="182" r="1.6" fill="${a}"/>`,
  // slim band with a padded top and accent stripe
  (c, a) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M54 126 C54 76 90 52 120 52 C150 52 186 76 186 126" fill="none" stroke-width="6"/><path d="M86 44 C100 40 140 40 154 44 L150 56 C136 52 104 52 90 56 Z" fill="${c}"/><rect x="40" y="114" width="24" height="38" rx="11" fill="${c}"/><rect x="176" y="114" width="24" height="38" rx="11" fill="${c}"/></g><path d="M92 50 C104 47 136 47 148 50" fill="none" stroke="${a}" stroke-width="3"/><circle cx="52" cy="133" r="6" fill="${a}"/><circle cx="188" cy="133" r="6" fill="${a}"/>`,
  // white esports set, glow ring + mic with a pop filter
  (c, a) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M50 130 C50 74 88 50 120 50 C152 50 190 74 190 130" fill="none" stroke-width="7"/><path d="M50 130 C50 74 88 50 120 50 C152 50 190 74 190 130" fill="none" stroke="#f0f0f0" stroke-width="3"/><rect x="37" y="110" width="27" height="44" rx="12" fill="#f0f0f0"/><rect x="176" y="110" width="27" height="44" rx="12" fill="#f0f0f0"/></g><ellipse cx="50" cy="132" rx="7" ry="12" fill="${a}" opacity="0.8"/><ellipse cx="190" cy="132" rx="7" ry="12" fill="${a}" opacity="0.8"/><g stroke="${S}" stroke-width="3.5"><path d="M62 150 Q82 184 104 180" fill="none"/><circle cx="108" cy="180" r="6" fill="#f0f0f0"/></g>`,
  // chunky cans, hex-glow earcups
  (c, a) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M50 132 C50 74 88 48 120 48 C152 48 190 74 190 132" fill="none" stroke-width="9"/><path d="M50 132 C50 74 88 48 120 48 C152 48 190 74 190 132" fill="none" stroke="${c}" stroke-width="4"/><path d="M50 106 L64 114 L64 150 L50 158 L36 150 L36 114 Z" fill="${c}"/><path d="M190 106 L204 114 L204 150 L190 158 L176 150 L176 114 Z" fill="${c}"/></g><path d="M50 116 L57 120 L57 144 L50 148 L43 144 L43 120 Z" fill="${a}" opacity="0.85"/><path d="M190 116 L197 120 L197 144 L190 148 L183 144 L183 120 Z" fill="${a}" opacity="0.85"/>`,
];

const BROWS = [
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // worried, uneven
  () => `<path d="M86 104 q12 6 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 106 q12 -4 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // angry angled (tilted rage)
  () => `<path d="M88 103 l22 4" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 107 l22 -4" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // raised / surprised
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thick and bold
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

// EYES — avataaars-grade set + gamer signature laser-focus glow.
const EYES = [
  // round open
  () => eyeO(98) + eyeO(142),
  // hearts — victory royale
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X — 47th death in a row
  () => xeye(98, 126) + xeye(142, 126),
  // crying — lost the ranked match
  () => eyeO(98) + eyeO(142) + tear(92) + tear(148),
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142),
  // squint-happy closed
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide — jumpscare
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="97" cy="128" r="4.5" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="128" r="4.5" fill="${S}"/>`,
  // closed content arcs
  () => `<path d="M88 123 Q98 132 108 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 123 Q142 132 152 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side glance — checking the minimap
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="5" fill="${S}"/>`,
  // red laser-focus glow — clutch round
  () => `<circle cx="98" cy="126" r="12" fill="#ff2d3a" opacity="0.35"/><circle cx="142" cy="126" r="12" fill="#ff2d3a" opacity="0.35"/><circle cx="98" cy="126" r="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="4.5" fill="#d91a2a"/><circle cx="142" cy="126" r="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="4.5" fill="#d91a2a"/><path d="M84 114 l8 4 M156 114 l-8 4" stroke="#ff2d3a" stroke-width="3" stroke-linecap="round"/>`,
];

const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M114 144 q6 5 12 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="114" cy="143" r="1.6" fill="${S}"/><circle cx="126" cy="143" r="1.6" fill="${S}"/>`,
];

// MOUTH — full avataaars-grade set. Takes (skin) for the snack-chewing
// variant; the rest ignore it. Index 5 is vomit, 6 is the rage-quit scream.
const MOUTH = [
  // smile
  () => `<path d="M104 163 Q120 179 136 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big toothy grin
  () => `<path d="M100 162 Q120 184 140 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 162 h40" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M112 163 v8 M120 163 v10 M128 163 v8" stroke="${S}" stroke-width="1.5"/>`,
  // open laugh — GG EZ
  () => `<path d="M100 160 Q120 166 140 160 Q138 186 120 188 Q102 186 100 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#fff"/>`,
  // grimace — teeth grid, watching a teammate whiff
  () => `<rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // vomit — too many energy drinks (index 5)
  () => `<path d="M103 158 Q120 150 137 158 Q137 172 120 176 Q103 172 103 158 Z" fill="#7a2233" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M109 165 C106 178 105 190 108 199 Q120 207 132 199 C135 190 134 178 131 165 Q120 172 109 165 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="186" rx="2.6" ry="3.4" fill="#7cc94e"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#7cc94e"/>` +
    `<circle cx="107" cy="205" r="3" fill="#a8e05f" stroke="${S}" stroke-width="2"/><circle cx="133" cy="203" r="2.6" fill="#a8e05f" stroke="${S}" stroke-width="2"/>`,
  // rage-quit scream — huge dark open mouth (index 6)
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 174 132 184 Q120 190 108 184 Z" fill="#e5738a"/>`,
  // eating — puffed cheeks mid-snack, crumbs flying (takes skin)
  (c) => `<circle cx="95" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="145" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="88" cy="178" r="1.8" fill="#e0a45c"/><circle cx="150" cy="180" r="1.8" fill="#e0a45c"/><circle cx="142" cy="188" r="1.5" fill="#e0a45c"/>`,
  // sad frown — defeat screen
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line — sweaty focus
  () => `<path d="M104 167 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy — lag spike
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // trash-talk smirk with a mic-drop corner (theme)
  () => `<path d="M104 168 q16 8 30 -4" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M134 160 l6 -4" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
];

// SCREENGLOW — optional monitor-light reflection tint on the face. Mostly none.
const SCREENGLOW = [
  () => '',
  () => '',
  () => '',
  // cool blue monitor wash
  () => `<path d="M62 100 C80 84 160 84 178 100 C178 130 168 150 120 150 C72 150 62 130 62 100 Z" fill="#4aa8ff" opacity="0.14"/><path d="M78 96 q42 -10 84 0" stroke="#bfe0ff" stroke-width="4" opacity="0.25" fill="none"/>`,
  // toxic green glow
  () => `<path d="M62 100 C80 84 160 84 178 100 C178 130 168 150 120 150 C72 150 62 130 62 100 Z" fill="#39ff14" opacity="0.12"/><path d="M78 96 q42 -10 84 0" stroke="#c8ffb8" stroke-width="4" opacity="0.22" fill="none"/>`,
  // magenta RGB wash
  () => `<path d="M62 100 C80 84 160 84 178 100 C178 130 168 150 120 150 C72 150 62 130 62 100 Z" fill="#ff2d78" opacity="0.12"/>`,
];

// COLLAR — esports fits. Takes (c = cloth, a = accent).
const COLLAR = [
  // esports jersey: team-color shoulder blocks + a chest stripe
  (c, a) => gw(`<path d="M54 240 L56 206 C84 222 156 222 184 206 L186 240 Z" fill="${c}"/><path d="M54 240 L56 206 C64 211 74 215 86 217 L84 240 Z" fill="${a}"/><path d="M186 240 L184 206 C176 211 166 215 154 217 L156 240 Z" fill="${a}"/>`) +
    `<path d="M96 224 h48" stroke="${a}" stroke-width="4" opacity="0.9"/><path d="M100 218 C110 228 130 228 140 218" fill="none" stroke="${S}" stroke-width="3"/>`,
  // hoodie with drawstrings
  (c) => gw(`<path d="M50 240 L58 210 C74 200 92 198 120 198 C148 198 166 200 182 210 L190 240 Z" fill="${c}"/><path d="M78 202 C92 196 148 196 162 202 C156 214 140 220 120 220 C100 220 84 214 78 202 Z" fill="${c}"/>`) +
    `<path d="M112 210 v22 M128 210 v22" stroke="${S}" stroke-width="3"/>`,
  // tee with an 8-bit heart print
  (c, a) => gw(`<path d="M52 240 L64 214 C84 226 156 226 176 214 L188 240 Z" fill="${c}"/>`) +
    `<path d="M100 218 C110 228 130 228 140 218" fill="none" stroke="${S}" stroke-width="3"/>` + pixelHeart(109, 224, 3.2, a),
  // zip track jacket with accent stripes
  (c, a) => gw(`<path d="M50 240 L60 210 C78 200 96 198 120 198 C144 198 162 200 180 210 L190 240 Z" fill="${c}"/>`) +
    `<path d="M120 200 V240" stroke="${S}" stroke-width="3"/><path d="M84 206 L92 240 M156 206 L148 240" stroke="${a}" stroke-width="4" opacity="0.8" fill="none"/>`,
  // jersey with a big player number 1
  (c, a) => gw(`<path d="M54 240 L56 206 C84 222 156 222 184 206 L186 240 Z" fill="${c}"/>`) +
    `<path d="M100 218 C110 228 130 228 140 218" fill="none" stroke="${S}" stroke-width="3"/><path d="M116 226 l6 -5 v19 M112 240 h20" stroke="${a}" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,
  // plain crew sweat
  (c) => gw(`<path d="M52 240 L64 214 C84 226 156 226 176 214 L188 240 Z" fill="${c}"/>`) +
    `<path d="M100 218 C110 228 130 228 140 218" fill="none" stroke="${S}" stroke-width="3"/>`,
];

// ACCESSORY — gamer props. Takes (a = accent). Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  // game controller by the shoulder (body takes the accent color)
  (a) => `<g transform="translate(196 208) rotate(-14)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M-30 -6 C-30 -16 -20 -18 -12 -16 C-4 -20 4 -20 12 -16 C20 -18 30 -16 30 -6 C34 4 34 14 26 16 C18 18 14 8 10 6 C4 8 -4 8 -10 6 C-14 8 -18 18 -26 16 C-34 14 -34 4 -30 -6 Z" fill="${a}"/><path d="M-20 -8 v10 M-25 -3 h10" stroke-width="3.5" fill="none"/><circle cx="16" cy="-8" r="3" fill="#fff"/><circle cx="24" cy="-2" r="3" fill="#fff"/><circle cx="16" cy="4" r="3" fill="#fff"/><circle cx="8" cy="-2" r="3" fill="#fff"/></g>`,
  // energy drink can with a lightning bolt
  () => `<g transform="translate(44 204) rotate(8)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-11" y="-22" width="22" height="44" rx="6" fill="#2fb0a8"/><rect x="-11" y="-22" width="22" height="8" rx="4" fill="#c0c0c0"/><path d="M2 -12 L-6 2 L0 2 L-2 12 L8 -2 L1 -2 Z" fill="#ffe600" stroke-width="2"/></g>`,
  // floating 8-bit heart pickup
  (a) => pixelHeart(24, 40, 4, '#e8476b') + `<g fill="#e8476b" opacity="0.6"><rect x="18" y="76" width="4" height="4"/><rect x="52" y="34" width="4" height="4"/></g>`,
  // +1UP popup
  () => `<g font-family="'Courier New',monospace" font-weight="bold" font-size="17" fill="#39ff14" stroke="${S}" stroke-width="0.8"><text x="176" y="52">+1UP</text></g><path d="M196 58 v8 M192 62 h8" stroke="#39ff14" stroke-width="2.5" opacity="0.7"/>`,
  // pizza slice by the shoulder
  () => `<g transform="translate(46 206) rotate(-24)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M-16 -20 L16 -20 L0 24 Z" fill="#f2c14e"/><path d="M-18 -24 C-8 -30 8 -30 18 -24 L16 -16 C8 -21 -8 -21 -16 -16 Z" fill="#e2903a"/><circle cx="-4" cy="-10" r="3.5" fill="#d64545"/><circle cx="6" cy="-4" r="3.5" fill="#d64545"/><circle cx="-1" cy="6" r="3" fill="#d64545"/></g>`,
  // "GG" chat bubble
  () => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M160 34 h52 a8 8 0 0 1 8 8 v22 a8 8 0 0 1 -8 8 h-30 l-10 12 l-2 -12 h-10 a8 8 0 0 1 -8 -8 v-22 a8 8 0 0 1 8 -8 Z" fill="#fff"/></g><g font-family="'Courier New',monospace" font-weight="bold" font-size="20" fill="${S}"><text x="172" y="61">GG</text></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, hsColor: HSC, accentColor: ACCENT, capColor: CAPC, cloth: CLOTH, hair: HAIR, cap: CAP, headset: HEADSET, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, screenglow: SCREENGLOW, collar: COLLAR, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const hsc = p('hsColor');
  const accent = p('accentColor');
  const capc = p('capColor');
  const cloth = p('cloth');
  const bg = normColor(options.backgroundColor) || p('bg');
  // A cap hides the crown hair (hat rule); the headset band always arcs over
  // whatever is on the head — it's a thin accessory, so it may sit on top.
  const capFrag = p('cap')(capc);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('collar')(cloth, accent),
    ears(skin),
    head(skin),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    p('screenglow')(),
    capFrag ? '' : p('hair')(hairc),
    capFrag,
    p('headset')(hsc, accent),
    p('accessory')(accent),
  ];
  return svgDoc(options.size, layers);
}
