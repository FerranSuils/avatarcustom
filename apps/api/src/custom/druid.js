/*!
 * "druid" — seed-composed 2D avatar style. Nature druids: a human face
 * (shared head from suils.js) crowned with ANTLERS rising from the hairline,
 * a leafy laurel/vine circlet and wild moss-streaked hair. DISTINCT from the
 * wizard/shaman: no pointed hat, no long sage beard — this is antlers, leaves
 * and bark. All parts sit on the shared template (viewBox 0 0 240 240, head
 * cx=120, eyes cy≈126 at cx 98/142, brows y≈106, mouth ~y150..175, toppers
 * y14..90) and the beak-less human face carries the full avataaars-grade
 * expression set (screech→wail, vomit, tongue-out…). Antlers coexist with the
 * hair — they rise from the hairline as a single branching silhouette.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('druid');
const S = '#2a2016';
const W = 4;

// Diverse human skin tones.
const SKIN = ['#ffdbb4', '#f8d3b0', '#f1c27d', '#eab188', '#e0ac69', '#d29b68', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21', '#4a2e1c'];
// Earthy hair: black, browns, auburn, ash, flaxen, dusty — the moss-streaked
// hair variant overlays green regardless of the base tone.
const HAIRC = ['#2b2b2b', '#3a2a1a', '#4a3222', '#6f4e37', '#7a4a24', '#8a5a2b', '#a85a2a', '#b34a3a', '#5c4a32', '#7a6a4a', '#9a8a6a', '#c9b892'];
// Deep forest, moss, autumn amber, misty grove, twilight, forest floor, dawn.
const BG = ['#1c3324', '#26402c', '#3a5a34', '#2e4a2e', '#c9772e', '#e0953a', '#8aa89a', '#a9c0b2', '#3a3a5e', '#2a2a48', '#4a3a24', '#6a5a3c', '#d9c48a'];
// Cloak / collar earth tones.
const CLOAKC = ['#4a3a24', '#5c4326', '#3a5a34', '#6b4a2a', '#7a5a3c', '#54463a', '#8a6a3c'];

const MOSS = '#5a7a3c';
const LEAFC = ['#5a8a3c', '#6ea83e', '#4f7a30', '#7aa050'];
const ANTLERC = '#cbb892';

// Mirror a left-side fragment across x=120 so pairs stay perfectly symmetric.
const pair = (m) => `${m}<g transform="translate(240 0) scale(-1 1)">${m}</g>`;
// Two-pass stroke: dark underlay beneath a coloured line = a clean outlined branch.
const branch = (d, c, w = 5) =>
  `<path d="${d}" fill="none" stroke="${S}" stroke-width="${w + 3.5}" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
// A pointed leaf with a midrib, centred at (x,y), rotated.
const leaf = (x, y, rot, c, rx = 5, ry = 8) =>
  `<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0 ${-ry} C${rx} ${-ry * 0.3} ${rx} ${ry * 0.5} 0 ${ry} C${-rx} ${ry * 0.5} ${-rx} ${-ry * 0.3} 0 ${-ry} Z" fill="${c}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/><path d="M0 ${-ry * 0.6} L0 ${ry * 0.6}" stroke="${S}" stroke-width="1.2"/></g>`;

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

// SIGNATURE antlers — a single branching silhouette rising from the hairline
// (young nubs → grand elk), some wrapped in vines/leaves, one moss-covered,
// plus a couple with none. Rooted at the crown so they read as growing from
// the hair. Mirrored for symmetry.
const ANTLERS = [
  () => '',
  () => '',
  // young velvet nubs
  (c) => pair(branch('M107 70 C103 60 104 51 111 48', c, 6)),
  // single-fork youngster
  (c) => pair(branch('M106 70 C99 54 95 42 89 30 M97 46 L85 41', c)),
  // mature two-tine
  (c) => pair(branch('M106 72 C98 52 94 38 86 22 M97 48 L83 43 M92 34 L82 28', c)),
  // grand elk — tall multi-tine
  (c) => pair(branch('M108 74 C101 52 97 34 90 14 M100 50 L84 44 M96 36 L82 30 M92 24 L82 16 M102 60 L114 52', c)),
  // vine-wrapped rack (leaves tangled along the beam)
  (c) => pair(branch('M106 72 C98 52 94 38 86 22 M97 48 L83 43 M92 34 L82 28', c) +
    leaf(96, 56, -50, LEAFC[0], 4, 6) + leaf(89, 44, -70, LEAFC[2], 4, 6) + leaf(101, 62, -30, LEAFC[1], 4, 6)),
  // moss-covered rack (soft green fuzz on the tines)
  (c) => pair(branch('M108 74 C101 52 97 34 90 14 M100 50 L84 44 M96 36 L82 30 M92 24 L82 16', c) +
    `<g fill="${MOSS}" opacity="0.85"><circle cx="99" cy="52" r="4"/><circle cx="94" cy="40" r="4"/><circle cx="90" cy="26" r="4"/><circle cx="85" cy="43" r="3"/><circle cx="105" cy="64" r="3.5"/></g>`),
];

// SIGNATURE leafy circlet — laurel/vine crown around the hairline (a couple none).
const circletBand = (c) => `<path d="M56 96 C72 82 96 78 120 78 C144 78 168 82 184 96" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`;
const CROWN = [
  () => '',
  () => '',
  // laurel — paired leaves sweeping up from the sides
  () => circletBand('#6b4a2a') + pair(leaf(70, 84, -30, LEAFC[0]) + leaf(84, 80, -20, LEAFC[2]) + leaf(99, 78, -8, LEAFC[1])) + leaf(120, 76, 0, LEAFC[0]),
  // twisted vine with little sprigs
  () => circletBand('#5a7a3c') + pair(`<g fill="${MOSS}"><circle cx="74" cy="84" r="3"/><circle cx="92" cy="80" r="3"/></g>` + leaf(82, 76, -35, LEAFC[1], 4, 6) + leaf(104, 74, -12, LEAFC[2], 4, 6)),
  // flower crown — leaves with bloom dots
  () => circletBand('#6b4a2a') + pair(leaf(78, 82, -26, LEAFC[2]) + leaf(100, 78, -8, LEAFC[0])) +
    `<g stroke="${S}" stroke-width="1.5"><circle cx="88" cy="78" r="4" fill="#e8c14a"/><circle cx="152" cy="78" r="4" fill="#e07aa8"/><circle cx="120" cy="73" r="4.5" fill="#e8c14a"/></g>`,
  // berry vine
  () => circletBand('#7a4a24') + pair(leaf(76, 82, -30, LEAFC[3]) + leaf(98, 78, -10, LEAFC[1]) + `<g fill="#b03a4a" stroke="${S}" stroke-width="1"><circle cx="88" cy="80" r="2.6"/><circle cx="93" cy="83" r="2.6"/></g>`),
  // oak-leaf coronet
  () => circletBand('#5c4326') + pair(leaf(72, 84, -34, LEAFC[2], 6, 9) + leaf(96, 79, -12, LEAFC[0], 6, 9)) + leaf(120, 75, 0, LEAFC[2], 6, 9),
];

// Wild nature hair — earthy, tangled with leaves/feathers, moss-streaked (8+).
// Takes (c). Drawn over the crown of the head; the circlet + antlers sit on top.
const HAIR = [
  // long flowing with a leaf tangled in
  (c) => `<path d="M50 122 C50 66 84 42 120 42 C156 42 190 66 190 122 C190 152 186 178 180 200 L166 200 C172 172 170 142 168 118 C168 98 152 86 150 86 C150 68 90 68 90 86 C88 86 72 98 72 118 C70 142 68 172 74 200 L60 200 C54 178 50 152 50 122 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    leaf(64, 168, 20, LEAFC[0]) + leaf(176, 150, -30, LEAFC[2], 4, 6),
  // wild frizzy mane
  (c) => `<path d="M48 120 C44 92 46 60 64 66 C60 48 74 40 86 50 C92 36 108 36 112 50 C120 38 134 40 136 54 C148 44 162 52 158 68 C176 60 182 92 176 120 C176 100 160 88 150 90 C150 70 90 70 90 90 C64 88 48 100 48 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // twin braids with a feather each
  (c) => `<path d="M54 116 C54 68 84 44 120 44 C156 44 186 68 186 116 C186 96 168 84 150 86 C150 68 90 68 90 86 C72 84 54 96 54 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    pair(`<path d="M60 112 C50 140 52 176 62 202 C72 176 70 140 74 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M58 128 q10 4 16 0 M58 146 q10 4 16 0 M58 164 q10 4 16 0 M58 182 q9 4 14 0" fill="none" stroke="${S}" stroke-width="2"/>`) +
    pair(`<path d="M60 204 L52 226 L66 214 Z" fill="#b6603a" stroke="${S}" stroke-width="2" stroke-linejoin="round"/><path d="M59 208 L61 220" stroke="${S}" stroke-width="1.2"/>`),
  // moss-streaked long
  (c) => `<path d="M50 122 C50 66 84 42 120 42 C156 42 190 66 190 122 C190 152 186 180 180 202 L166 202 C172 174 170 142 168 118 C168 98 152 86 150 86 C150 68 90 68 90 86 C88 86 72 98 72 118 C70 142 68 174 74 202 L60 202 C54 180 50 152 50 122 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<g fill="none" stroke="${MOSS}" stroke-width="4" stroke-linecap="round" opacity="0.9"><path d="M66 96 C62 130 62 170 70 196"/><path d="M176 100 C180 132 180 168 172 194"/><path d="M120 60 C116 74 116 88 120 100"/></g>`,
  // topknot bound with a twig
  (c) => `<path d="M56 116 C56 72 86 48 120 48 C154 48 184 72 184 116 C184 98 168 88 150 90 C150 72 90 72 90 90 C72 88 56 98 56 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="120" cy="40" r="14" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    branch('M104 40 L136 40', '#8a6a42', 3),
  // short tousled crop
  (c) => `<path d="M56 116 C54 70 86 44 120 44 C154 44 186 70 184 116 C178 104 168 100 158 102 C156 88 150 82 140 84 C136 74 128 72 120 76 C112 72 104 74 100 84 C90 82 84 88 82 102 C72 100 62 104 56 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // long side-swept with a wrapped lock
  (c) => `<path d="M48 116 C46 78 64 50 96 52 C80 44 70 34 84 34 C92 26 112 30 116 44 C130 34 156 40 168 58 C182 52 190 84 184 118 C184 156 180 184 174 202 L160 202 C168 176 166 144 166 118 C166 98 150 90 150 90 C150 72 90 72 90 92 C68 90 50 98 48 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<g stroke="${S}" stroke-width="2.5"><path d="M162 150 h14 M162 160 h14 M162 170 h14" stroke="#8a6a42"/></g>`,
  // dreadlocks with leaf-tied ends
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M54 116 C54 68 84 44 120 44 C156 44 186 68 186 116 C186 96 168 84 150 86 C150 68 90 68 90 86 C72 84 54 96 54 116 Z"/><rect x="44" y="110" width="12" height="80" rx="6"/><rect x="60" y="122" width="12" height="86" rx="6"/><rect x="168" y="122" width="12" height="86" rx="6"/><rect x="184" y="110" width="12" height="80" rx="6"/></g>` +
    leaf(50, 196, 10, LEAFC[2], 4, 6) + leaf(190, 196, -10, LEAFC[0], 4, 6),
  // centre-parted long
  (c) => `<path d="M52 120 C52 66 86 44 120 44 C154 44 188 66 188 120 C188 152 184 180 178 200 L164 200 C172 172 170 142 168 118 C166 100 144 92 124 86 L120 92 L116 86 C96 92 74 100 72 118 C70 142 68 172 76 200 L62 200 C56 180 52 152 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

// Earthy brows (≥5), dark strokes.
const BROWS = [
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // worried, uneven
  () => `<path d="M86 104 q12 6 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 106 q12 -4 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // angled cross
  () => `<path d="M88 103 l22 4" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 107 l22 -4" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // raised / surprised
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thick and bold
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

// EYES — avataaars-grade set (hearts, dizzy, crying, wink, squint, wide, closed, side-glance…).
const EYES = [
  // round open
  () => eyeO(98) + eyeO(142),
  // hearts — enchanted by the grove
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X — spun by faerie magic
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
  // glowing verdant (theme)
  () => `<ellipse cx="98" cy="126" rx="10" ry="8" fill="#d8f0c0" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="4.5" fill="#4f9a3c"/><ellipse cx="142" cy="126" rx="10" ry="8" fill="#d8f0c0" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="4.5" fill="#4f9a3c"/>`,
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
  // chewing a leaf sprig (theme)
  () => `<path d="M104 166 Q120 176 136 166" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + leaf(140, 168, -40, LEAFC[0], 4, 7) + `<path d="M132 168 l6 -2" stroke="${S}" stroke-width="2" stroke-linecap="round"/>`,
];

// Optional earth-tone face paint (spirals, dots, forehead stripe). Mostly none.
const FACEPAINT = [
  () => '',
  () => '',
  () => '',
  // cheek spirals
  () => pair(`<path d="M78 150 a6 6 0 1 1 -6 -6 a4 4 0 1 1 4 4" fill="none" stroke="#b5673a" stroke-width="3" stroke-linecap="round"/>`),
  // dotted cheeks + brow dot
  () => `<g fill="#a8502a"><circle cx="78" cy="148" r="2.6"/><circle cx="86" cy="154" r="2.6"/><circle cx="72" cy="156" r="2.2"/><circle cx="162" cy="148" r="2.6"/><circle cx="154" cy="154" r="2.6"/><circle cx="168" cy="156" r="2.2"/><circle cx="120" cy="112" r="3" fill="#5a7a3c"/></g>`,
  // vertical forehead + chin stripe
  () => `<g stroke="#8a4a28" stroke-width="4" stroke-linecap="round"><path d="M120 96 v16"/></g><g stroke="#5a7a3c" stroke-width="3" stroke-linecap="round"><path d="M110 100 v10 M130 100 v10"/></g>`,
  // under-eye war stripes
  () => pair(`<path d="M86 136 l18 4" stroke="#a8502a" stroke-width="4" stroke-linecap="round"/>`),
];

// Optional short druid beard — none-heavy, earthy, distinct from the wizard's
// long sage beard. Takes (c).
const BEARD = [
  () => '',
  () => '',
  () => '',
  // short cropped
  (c) => `<path d="M74 152 C80 190 98 200 120 200 C142 200 160 190 166 152 C166 176 150 186 120 186 C90 186 74 176 74 152 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // braided with a leaf tie
  (c) => `<path d="M78 156 C84 188 100 196 120 196 C140 196 156 188 162 156 C162 178 148 186 120 186 C92 186 78 178 78 156 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M108 194 q-4 18 12 30 q16 -12 12 -30 Z" fill="${c}" stroke="${S}" stroke-width="3"/><path d="M110 200 q10 4 20 0 M111 210 q9 4 18 0" fill="none" stroke="${S}" stroke-width="2"/>` + leaf(120, 228, 0, LEAFC[2], 4, 6),
];

// Bark-texture / leaf-clasp / fur cloak across the shoulders. Takes (cloak).
const shoulders = (c) => `<path d="M50 240 L54 206 C84 224 156 224 186 206 L190 240 Z" fill="${c}"/>`;
const COLLAR = [
  () => '',
  // leaf-clasp cloak (a bright leaf brooch at the throat)
  (c) => gw(shoulders(c) + `<path d="M104 210 Q120 220 136 210 L132 228 Q120 234 108 228 Z" fill="${c}"/>`) +
    leaf(120, 214, 0, LEAFC[0], 6, 10) + `<circle cx="120" cy="214" r="2.4" fill="#e8c14a" stroke="${S}" stroke-width="1"/>`,
  // bark-texture collar (vertical grooves)
  (c) => gw(shoulders(c)) + `<g fill="none" stroke="${S}" stroke-width="2" opacity="0.5"><path d="M74 214 C72 224 74 232 72 240 M92 220 C90 228 92 234 90 240 M148 220 C150 228 148 234 150 240 M166 214 C168 224 166 232 168 240"/></g>`,
  // fur wrap (fluffy scalloped top edge)
  (c) => gw(`<path d="M46 240 L52 208 C64 200 74 210 84 204 C96 198 104 210 120 206 C136 210 144 198 156 204 C166 210 176 200 188 208 L194 240 Z" fill="${c}"/>`) +
    `<g fill="none" stroke="${S}" stroke-width="2" opacity="0.5"><path d="M70 214 v20 M90 216 v20 M120 214 v22 M150 216 v20 M170 214 v20"/></g>`,
  // layered leaf mantle
  (c) => gw(shoulders(c)) + `<g stroke="${S}" stroke-width="2.5" stroke-linejoin="round">` +
    [[70, 216], [96, 222], [120, 224], [144, 222], [170, 216]].map(([x, y], i) => `<path d="M${x} ${y} C${x - 10} ${y + 6} ${x - 10} ${y + 18} ${x} ${y + 22} C${x + 10} ${y + 18} ${x + 10} ${y + 6} ${x} ${y} Z" fill="${LEAFC[i % LEAFC.length]}"/>`).join('') + `</g>`,
];

// Accessories — grove companions and tokens (mostly none).
const ACCESSORY = [
  () => '',
  () => '',
  () => '',
  // gnarled staff tip with a glowing seed
  () => branch('M30 240 C24 210 30 176 26 150 C24 138 30 128 34 122', '#6b4a2a', 5) +
    `<circle cx="33" cy="118" r="8" fill="#bff06a"/><circle cx="33" cy="118" r="8" fill="none" stroke="${S}" stroke-width="2.5"/><circle cx="33" cy="118" r="13" fill="#bff06a" opacity="0.3"/><g stroke="#8ad04a" stroke-width="1.5" stroke-linecap="round"><path d="M33 103 v-6 M20 112 l-5 -3 M46 112 l5 -3"/></g>`,
  // a butterfly perched up on an antler
  () => `<g transform="translate(150 40)"><path d="M0 0 C-14 -12 -22 -6 -18 4 C-14 12 -4 8 0 2 Z" fill="#e08a3a" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M0 0 C14 -12 22 -6 18 4 C14 12 4 8 0 2 Z" fill="#e08a3a" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="-11" cy="-2" r="2" fill="#fff"/><circle cx="11" cy="-2" r="2" fill="#fff"/><path d="M0 -3 L0 6" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><path d="M0 -3 q-4 -6 -8 -7 M0 -3 q4 -6 8 -7" fill="none" stroke="${S}" stroke-width="1.5" stroke-linecap="round"/></g>`,
  // a little bird perched by the antler
  () => `<g transform="translate(154 44)"><path d="M0 0 C-10 -4 -14 4 -8 10 C-2 14 8 10 10 2 C11 -4 6 -8 0 -6 Z" fill="#c05a3a" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M10 2 L20 -1 L12 5 Z" fill="#c05a3a" stroke="${S}" stroke-width="2" stroke-linejoin="round"/><circle cx="2" cy="-1" r="1.8" fill="${S}"/><path d="M-2 3 l-8 2" stroke="#e8b23a" stroke-width="2.5" stroke-linecap="round"/><path d="M-4 10 v6 M2 11 v6" stroke="${S}" stroke-width="2" stroke-linecap="round"/></g>`,
  // fireflies drifting around
  () => `<g><circle cx="40" cy="150" r="9" fill="#f2e06a" opacity="0.25"/><circle cx="40" cy="150" r="3" fill="#fff6a0"/><circle cx="196" cy="120" r="8" fill="#f2e06a" opacity="0.25"/><circle cx="196" cy="120" r="2.6" fill="#fff6a0"/><circle cx="54" cy="96" r="7" fill="#f2e06a" opacity="0.25"/><circle cx="54" cy="96" r="2.4" fill="#fff6a0"/><circle cx="182" cy="176" r="7" fill="#f2e06a" opacity="0.25"/><circle cx="182" cy="176" r="2.4" fill="#fff6a0"/></g>`,
  // a mushroom sprouting on the shoulder
  () => `<g transform="translate(58 206)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><rect x="-4" y="0" width="9" height="18" rx="4" fill="#efe6d2"/><path d="M-15 2 C-15 -12 15 -12 15 2 C6 8 -6 8 -15 2 Z" fill="#c0392b"/><g fill="#fff" stroke="none"><circle cx="-7" cy="-4" r="2.2"/><circle cx="4" cy="-6" r="2.2"/><circle cx="9" cy="-1" r="1.8"/></g></g>`,
  // a crescent-moon pendant at the throat
  () => `<path d="M120 196 v8" stroke="#caa14a" stroke-width="2.5"/><path d="M120 204 a9 9 0 1 0 0 18 a6.5 6.5 0 1 1 0 -18 Z" fill="#e8dfa0" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, cloakColor: CLOAKC, collar: COLLAR, facePaint: FACEPAINT, beard: BEARD, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, hair: HAIR, crown: CROWN, antlers: ANTLERS, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const cloak = p('cloakColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    neck(skin),
    ears(skin),
    head(skin),
    p('collar')(cloak),
    p('beard')(hairc),
    p('facePaint')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    p('hair')(hairc),
    p('crown')(),
    p('antlers')(ANTLERC),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
