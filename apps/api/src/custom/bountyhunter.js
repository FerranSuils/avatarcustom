/*!
 * "bountyhunter" — seed-composed 2D avatar style. Sci-fi armored mercs in
 * T-visor combat helmets (generic Mandalorian/Boba energy — no copyrighted
 * designs). Most helmets are open-face, framing an expressive face; a minority
 * seal shut behind a glowing T-slit that suppresses the face. A couple of
 * bare-headed variants show scarred merc hair or a ridged alien crown. Every
 * part is authored on the shared template (viewBox 0 0 240 240, face at cx=120)
 * so any helmet + collar + expression lines up. Add entries to any array for
 * more variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('bountyhunter');
const S = '#191c21';
const W = 4;

// ~12 complexions: human tones plus a few alien tints (green, teal, blue, lilac).
const SKIN = ['#ffdbb4', '#f0c9a0', '#eab188', '#d29b68', '#c68642', '#a5673f', '#8d5524', '#5c3a21', '#9fbf8f', '#8fb0a0', '#a7b8d0', '#c2a7d0'];
// Scarred-merc hair tones (shown only bare-headed).
const HAIRC = ['#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#8a8f98', '#b0b0b0', '#e8e8e8', '#3a2a20', '#b34a3a'];
// Battle-worn armor plate: steel, gunmetal, beskar, olive drab, crimson, navy,
// bronze, rust, matte black, silver, slate, plum.
const ARMORC = ['#6b7079', '#4a4f57', '#8a9099', '#3a4a3a', '#7a2f2f', '#2f4a6b', '#c9a24a', '#5a3a2a', '#20242a', '#9aa3ac', '#4a5a6a', '#6a4a7a'];
// Neon glow for sealed T-visors, cyber eyes and antenna tips.
const GLOWC = ['#7fe3ff', '#5ad1e0', '#ff6a3d', '#ff4d4d', '#8aff6a', '#c07dff', '#ffd34d'];
// Cloak / cape / pauldron drape tones.
const CLOAKC = ['#7a2f2f', '#3a4a3a', '#2f3a4a', '#5a3a2a', '#4a3a5a', '#6b5a3a', '#3a3f47'];
// Targeting-optic colours (rangefinder / reticle).
const TARGETC = ['#ff4d4d', '#4dff8a', '#ffd34d', '#7fe3ff', '#ff6a3d'];
// 14 backdrops: desert tan/dune, gunmetal, deep space, sunset, cantina brown.
const BG = ['#c9a36a', '#e0b878', '#d98a4b', '#b5651d', '#7a4a2b', '#2b2f36', '#3a3f47', '#20242a', '#1a1030', '#2a1a3a', '#0e1526', '#3b2f4a', '#5a3a2a', '#8a6d3b'];

const gw = (inner, sw = W) => `<g stroke="${S}" stroke-width="${sw}" stroke-linejoin="round">${inner}</g>`;
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// ---- expression building blocks (shared anchors: cy 126, cx 98 / 142) ----
const eyeO = (cx, r = 10) =>
  `<circle cx="${cx}" cy="126" r="${r}" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx + 1}" cy="127" r="5" fill="${S}"/><circle cx="${cx - 2}" cy="123" r="1.7" fill="#fff"/>`;
const heart = (cx, cy) =>
  `<path d="M${cx} ${cy + 9} C${cx - 11} ${cy + 1} ${cx - 10} ${cy - 9} ${cx - 4.5} ${cy - 9} ` +
  `C${cx - 2} ${cy - 9} ${cx - 0.5} ${cy - 7} ${cx} ${cy - 4.5} C${cx + 0.5} ${cy - 7} ${cx + 2} ${cy - 9} ${cx + 4.5} ${cy - 9} ` +
  `C${cx + 10} ${cy - 9} ${cx + 11} ${cy + 1} ${cx} ${cy + 9} Z" fill="#e8476b" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const xeye = (cx, cy) =>
  `<path d="M${cx - 8} ${cy - 8} L${cx + 8} ${cy + 8} M${cx + 8} ${cy - 8} L${cx - 8} ${cy + 8}" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`;
const tear = (cx) =>
  `<path d="M${cx} 140 C${cx - 4} 150 ${cx - 4} 156 ${cx} 158 C${cx + 4} 156 ${cx + 4} 150 ${cx} 140 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;

// EYES — avataaars-grade set + a glowing cyber-optic theme. Takes (glow).
const EYES = [
  // round open
  () => eyeO(98) + eyeO(142),
  // hearts
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X
  () => xeye(98, 126) + xeye(142, 126),
  // crying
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
  // cyber targeting optic — right eye glows behind a reticle (theme, takes glow)
  (g) => eyeO(98) +
    `<circle cx="142" cy="126" r="11" fill="${g}" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="4" fill="${S}"/>` +
    `<path d="M142 113 v6 M142 133 v6 M129 126 h6 M149 126 h6" stroke="${S}" stroke-width="2" stroke-linecap="round"/>`,
];

const BROWS = [
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // furrowed, uneven
  () => `<path d="M86 104 q12 6 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 106 q12 -4 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // angled scowl
  () => `<path d="M88 103 l22 6" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 109 l22 -6" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // raised / surprised
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thick and bold
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

const NOSE = [
  () => '',
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
];

// MOUTH — avataaars-grade set + a clenched metal grin theme. Takes (skin) for
// the puffed eating variant; the rest ignore it. Index 5 vomit, 6 scream.
const MOUTH = [
  // smile
  () => `<path d="M104 163 Q120 179 136 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big toothy grin (laugh)
  () => `<path d="M100 162 Q120 184 140 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 162 h40" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M112 163 v8 M120 163 v10 M128 163 v8" stroke="${S}" stroke-width="1.5"/>`,
  // open laugh
  () => `<path d="M100 160 Q120 166 140 160 Q138 186 120 188 Q102 186 100 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#fff"/>`,
  // grimace — wide rectangle with a teeth grid
  () => `<rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // vomit (index 5)
  () => `<path d="M103 158 Q120 150 137 158 Q137 172 120 176 Q103 172 103 158 Z" fill="#7a2233" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M109 165 C106 178 105 190 108 199 Q120 207 132 199 C135 190 134 178 131 165 Q120 172 109 165 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="186" rx="2.6" ry="3.4" fill="#7cc94e"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#7cc94e"/>` +
    `<circle cx="107" cy="205" r="3" fill="#a8e05f" stroke="${S}" stroke-width="2"/><circle cx="133" cy="203" r="2.6" fill="#a8e05f" stroke="${S}" stroke-width="2"/>`,
  // scream (index 6)
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 174 132 184 Q120 190 108 184 Z" fill="#e5738a"/>`,
  // eating / chewing — puffed cheeks (takes skin)
  (c) => `<circle cx="95" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="145" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sad frown
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M104 167 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy line
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // clenched metal grin (theme) — chromed teeth
  () => `<path d="M102 162 Q120 178 138 162 Z" fill="#c9ccd4" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M102 162 h36" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M111 163 v10 M120 163 v13 M129 163 v10" stroke="${S}" stroke-width="1.6"/>`,
];

// HAIR — bare-headed merc looks (shown only when there is no helmet). Takes (c).
const HAIR = [
  () => '',
  // short crop
  (c) => `<path d="M52 116 C52 72 84 46 120 46 C156 46 188 72 188 116 C188 100 172 90 150 92 C150 78 90 78 90 92 C68 90 52 100 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // topknot
  (c) => `<path d="M54 112 C54 74 84 50 120 50 C156 50 186 74 186 112 C186 98 172 90 150 92 C150 80 90 80 90 92 C68 90 54 98 54 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="120" cy="44" r="12" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // mohawk strip
  (c) => `<path d="M108 34 C112 60 112 82 110 96 L130 96 C128 82 128 60 132 34 C124 26 116 26 108 34 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // long, tied back with a side lock
  (c) => `<path d="M50 120 C50 70 84 44 120 44 C156 44 190 70 190 120 C190 96 172 84 150 88 C150 70 90 70 90 88 C68 84 50 96 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M186 112 C204 122 204 152 190 172 L176 152 C186 140 184 124 176 114 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // dreadlocks
  (c) => `<path d="M50 118 C50 68 84 44 120 44 C156 44 190 68 190 118 C190 98 172 86 150 90 C150 70 90 70 90 90 C68 86 50 98 50 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><g fill="${c}" stroke="${S}" stroke-width="3"><path d="M52 110 l-6 72 l14 0 l-2 -68 Z"/><path d="M70 118 l-3 76 l14 0 l-4 -74 Z"/><path d="M188 110 l6 72 l-14 0 l2 -68 Z"/><path d="M170 118 l3 76 l-14 0 l4 -74 Z"/></g>`,
  // ridged alien crown (crest of bony ridges)
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M120 28 C134 40 140 66 138 96 L102 96 C100 66 106 40 120 28 Z"/></g><path d="M120 34 V94 M104 58 Q120 52 136 58 M104 78 Q120 72 136 78" stroke="${S}" stroke-width="2.5" fill="none" opacity="0.5"/>`,
  // cybernetic scalp plate (metallic, ignores c)
  () => `<path d="M54 112 C54 68 84 44 120 44 C156 44 186 68 186 112 C186 96 172 88 150 90 C150 74 90 74 90 90 C68 88 54 96 54 112 Z" fill="#3a3f47" stroke="${S}" stroke-width="${W}"/><path d="M120 46 V90 M96 54 Q120 62 144 54" stroke="#20242a" stroke-width="3" fill="none"/><circle cx="120" cy="60" r="3" fill="#7fe3ff"/>`,
];

// ---- helmet construction ----
// Open-face shell: a wide crown dome hugging the head (HAT RULE — as wide as the
// head at the meet line) plus two cheek guards framing an open face.
const openFrame = (c) => gw(
  `<path d="M44 98 C44 52 80 32 120 32 C160 32 196 52 196 98 C160 90 80 90 44 98 Z" fill="${c}"/>` +
  `<path d="M46 94 C40 128 46 160 64 178 L82 168 C68 154 62 130 66 100 Z" fill="${c}"/>` +
  `<path d="M194 94 C200 128 194 160 176 178 L158 168 C172 154 178 130 174 100 Z" fill="${c}"/>`
);
const browSeam = `<path d="M54 92 Q120 82 186 92" fill="none" stroke="#00000055" stroke-width="5"/>`;
const centerRidge = `<path d="M120 34 V90" stroke="#00000044" stroke-width="4"/>`;
const cheekVent = `<g stroke="#00000055" stroke-width="2" stroke-linecap="round"><path d="M62 120 h10 M62 128 h10 M168 120 h10 M168 128 h10"/></g>`;
const scratches = `<g stroke="#ffffff" stroke-width="2" opacity="0.22" stroke-linecap="round"><path d="M70 50 l14 6 M150 44 l-12 8 M60 70 l10 3"/></g><path d="M150 60 q8 4 4 12" fill="none" stroke="#00000044" stroke-width="3"/>`;
const browTBar = `<path d="M68 92 L172 92 Q176 92 176 98 L176 102 L64 102 L64 98 Q64 92 68 92 Z" fill="#20242a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const commPods = `<g stroke="${S}" stroke-width="${W}"><rect x="34" y="112" width="16" height="30" rx="5" fill="#2b2f36"/><rect x="190" y="112" width="16" height="30" rx="5" fill="#2b2f36"/></g><g stroke="#00000055" stroke-width="2"><path d="M38 120 h8 M38 128 h8 M194 120 h8 M194 128 h8"/></g>`;
const finCrest = (c) => `<path d="M100 32 C104 12 116 6 120 6 C124 6 136 12 140 32 Q120 24 100 32 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M120 8 V28" stroke="#00000044" stroke-width="3"/>`;
const mohawkFin = `<g fill="#20242a" stroke="${S}" stroke-width="2" stroke-linejoin="round"><path d="M96 34 L100 10 L108 32 Z"/><path d="M112 32 L120 6 L128 32 Z"/><path d="M132 32 L140 10 L144 34 Z"/></g>`;
const antenna = (g) => `<ellipse cx="176" cy="72" rx="6" ry="10" fill="#2b2f36" stroke="${S}" stroke-width="2.5"/><path d="M180 62 L206 20" stroke="#20242a" stroke-width="4" stroke-linecap="round"/><circle cx="207" cy="17" r="5" fill="${g}" stroke="${S}" stroke-width="2"/>`;

// Sealed helmet: a full shell with a glowing T-visor that hides the face.
const closedHelm = (c, glow) =>
  gw(`<path d="M50 118 C50 58 84 32 120 32 C156 32 190 58 190 118 C190 172 164 200 120 204 C76 200 50 172 50 118 Z" fill="${c}"/>`) +
  `<path d="M58 104 Q120 92 182 104" fill="none" stroke="#00000055" stroke-width="5"/>` +
  `<path d="M66 150 Q120 168 174 150" fill="none" stroke="#00000044" stroke-width="3"/>` +
  `<path d="M72 114 L168 114 Q174 114 174 120 L174 126 Q174 132 168 132 L134 132 L134 178 Q134 186 126 186 L114 186 Q106 186 106 178 L106 132 L72 132 Q66 132 66 126 L66 120 Q66 114 72 114 Z" fill="${glow}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
  `<path d="M78 122 H162 M120 128 V180" stroke="#ffffff" stroke-width="2" opacity="0.55" stroke-linecap="round"/>`;

// HELMET — mostly open-face; a couple sealed T-visors (minority); two bare.
const HELMET = [
  () => '',
  () => '',
  // classic combat, brow seam + centre ridge + cheek vents
  (c) => openFrame(c) + browSeam + centerRidge + cheekVent,
  // crested
  (c) => openFrame(c) + browSeam + finCrest(c),
  // battle-worn, scratched and dented
  (c) => openFrame(c) + browSeam + scratches,
  // visored brow bar + top nub
  (c) => openFrame(c) + browTBar + `<circle cx="120" cy="30" r="4" fill="#20242a" stroke="${S}" stroke-width="2"/>`,
  // rangefinder-antenna helm
  (c, g) => openFrame(c) + browSeam + antenna(g),
  // side comm-pods
  (c) => openFrame(c) + browSeam + commPods,
  // spiked mohawk fin
  (c) => openFrame(c) + browSeam + mohawkFin,
  // sealed T-visor (glow from palette)
  (c, g) => closedHelm(c, g),
  // sealed T-visor (contrasting orange glow)
  (c) => closedHelm(c, '#ff6a3d'),
];
const HELMET_TYPE = ['none', 'none', 'open', 'open', 'open', 'open', 'open', 'open', 'open', 'closed', 'closed'];

// RANGEFINDER — optic flipped over one eye (shown only on visible faces).
// Heavily biased to none. Takes the targeting colour.
const RANGEFINDER = [
  () => '',
  () => '',
  () => '',
  // scope on a stalk over the right eye
  (t) => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M178 100 L152 110" stroke="#20242a" stroke-width="5" stroke-linecap="round"/><rect x="130" y="104" width="28" height="16" rx="3" fill="#2b2f36"/><circle cx="145" cy="112" r="4" fill="${t}"/><circle cx="145" cy="112" r="1.6" fill="#fff"/></g>`,
  // reticle monocle over the right eye
  (t) => `<g stroke="${t}" stroke-width="2.5" fill="none"><circle cx="142" cy="126" r="16"/><path d="M142 108 v6 M142 138 v6 M124 126 h6 M154 126 h6"/></g><path d="M158 120 L180 106" stroke="#20242a" stroke-width="4" stroke-linecap="round"/>`,
  // scope over the left eye
  (t) => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M62 100 L88 110" stroke="#20242a" stroke-width="5" stroke-linecap="round"/><rect x="82" y="104" width="28" height="16" rx="3" fill="#2b2f36"/><circle cx="95" cy="112" r="4" fill="${t}"/><circle cx="95" cy="112" r="1.6" fill="#fff"/></g>`,
];

// ---- collar / pauldron / cloak (behind the head) ----
const shoulders = (c) => `<path d="M18 240 L18 230 C18 206 54 190 120 190 C186 190 222 206 222 230 L222 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const pauldron = (cx, c) =>
  `<path d="M${cx - 30} 214 C${cx - 32} 196 ${cx - 18} 186 ${cx} 186 C${cx + 18} 186 ${cx + 32} 196 ${cx + 30} 214 Q${cx} 224 ${cx - 30} 214 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<path d="M${cx - 22} 200 Q${cx} 208 ${cx + 22} 200" fill="none" stroke="#00000055" stroke-width="2"/>`;
const COLLAR = [
  // riveted gorget
  (cl, ar) => shoulders(ar) + `<path d="M104 200 Q120 210 136 200 L140 240 L100 240 Z" fill="#00000044"/><g stroke="${S}" stroke-width="2" fill="#c9ccd4"><circle cx="70" cy="214" r="3"/><circle cx="170" cy="214" r="3"/></g>`,
  // big left pauldron
  (cl, ar) => shoulders(ar) + pauldron(46, ar) + `<path d="M120 214 V240" stroke="#00000055" stroke-width="3"/>`,
  // draped cloak with a clasp
  (cl, ar) => shoulders(cl) + `<path d="M96 196 L84 240 M144 196 L156 240" stroke="#00000044" stroke-width="3" fill="none"/><circle cx="120" cy="200" r="6" fill="${ar}" stroke="${S}" stroke-width="3"/>`,
  // ammo bandolier
  (cl, ar) => shoulders(ar) + `<path d="M70 194 L172 234" stroke="#3a2a20" stroke-width="12" stroke-linecap="round"/><path d="M70 194 L172 234" stroke="${S}" stroke-width="13" fill="none" opacity="0.25"/><g fill="#c9a24a" stroke="${S}" stroke-width="1.5">${[0, 1, 2, 3].map((i) => `<rect x="${92 + i * 22}" y="${200 + i * 9}" width="9" height="12" rx="2"/>`).join('')}</g>`,
  // right pauldron over a cloak
  (cl, ar) => shoulders(cl) + pauldron(194, ar),
  // high riveted collar
  (cl, ar) => shoulders(ar) + `<path d="M92 194 Q120 206 148 194 L150 210 Q120 220 90 210 Z" fill="#00000044"/><g fill="#c9ccd4" stroke="${S}" stroke-width="1.5"><circle cx="100" cy="204" r="2.5"/><circle cx="120" cy="208" r="2.5"/><circle cx="140" cy="204" r="2.5"/></g>`,
];

// ---- distant scenery (behind the merc; several none) ----
const star = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`;
const BACKDROP = [
  () => '',
  () => '',
  // starfield
  () => `<g opacity="0.85">${[[30, 40, 2], [210, 54, 1.6], [52, 20, 1.4], [196, 26, 2], [20, 120, 1.6], [222, 150, 1.8], [36, 210, 1.6], [206, 206, 2], [120, 16, 1.4]].map(([x, y, r]) => star(x, y, r)).join('')}</g>`,
  // twin suns over a dune horizon
  () => `<circle cx="196" cy="52" r="18" fill="#ffb15a" opacity="0.8"/><circle cx="168" cy="66" r="11" fill="#ff8a5a" opacity="0.7"/><path d="M0 176 Q120 150 240 176 L240 240 L0 240 Z" fill="#00000022"/>`,
  // gunmetal panel grid
  () => `<g stroke="#ffffff" stroke-width="2" opacity="0.06"><path d="M0 60 H240 M0 120 H240 M0 180 H240 M80 0 V240 M160 0 V240"/></g>`,
  // distant gunship silhouette
  () => `<g fill="#00000026"><path d="M18 44 L54 40 L64 48 L54 56 L18 52 Z"/><path d="M40 40 L48 28 L52 40 Z"/></g>`,
  // nebula wash
  () => `<g opacity="0.26"><circle cx="54" cy="70" r="30" fill="#7b2cbf"/><circle cx="86" cy="88" r="22" fill="#3a6ea5"/><circle cx="40" cy="98" r="18" fill="#c0392b"/></g>`,
];

// ---- shoulder props (mostly none). Takes (armor, glow). ----
const ACCESSORY = [
  () => '',
  () => '',
  // holstered blaster raised by the shoulder
  (ar, g) => `<g transform="translate(198 152) rotate(12)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-8" y="-40" width="16" height="46" rx="4" fill="#2b2f36"/><rect x="-10" y="-44" width="20" height="10" rx="3" fill="#3a3f47"/><rect x="-6" y="6" width="12" height="20" rx="3" fill="#20242a"/><circle cx="0" cy="-40" r="3" fill="${g}"/></g>`,
  // jetpack thruster flame at the shoulder
  () => `<g transform="translate(40 168)"><path d="M0 -22 C10 -8 10 6 0 22 C-10 6 -10 -8 0 -22 Z" fill="#ff8a3d"/><path d="M0 -12 C6 -4 6 6 0 16 C-6 6 -6 -4 0 -12 Z" fill="#ffd34d"/><path d="M0 -4 C3 0 3 6 0 12 C-3 6 -3 0 0 -4 Z" fill="#fff3c0"/></g>`,
  // carbonite slab hint in the corner
  () => `<g transform="translate(30 208)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><rect x="-18" y="-30" width="36" height="52" rx="3" fill="#5a5f66"/><path d="M-6 -18 q6 -4 12 0 M-8 -6 h16 M-6 6 q6 4 12 0" stroke="#3a3f47" stroke-width="3" fill="none"/><path d="M-14 -26 v44 M14 -26 v44" stroke="#7a7f86" stroke-width="2"/></g>`,
  // wanted poster in the corner
  () => `<g transform="translate(208 208) rotate(-6)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><rect x="-20" y="-26" width="40" height="52" rx="2" fill="#e6d2a8"/><circle cx="0" cy="-4" r="9" fill="#b79a6a"/><path d="M-14 -22 h28" stroke="#7a5a2a" stroke-width="3"/><path d="M-14 14 h28 M-12 20 h24" stroke="#7a5a2a" stroke-width="2"/></g>`,
  // targeting reticle floating by the shoulder
  (ar, g) => `<g transform="translate(198 158)" stroke="${g}" stroke-width="3" fill="none"><circle cx="0" cy="0" r="16"/><path d="M0 -22 V-8 M0 8 V22 M-22 0 H-8 M8 0 H22"/></g><circle cx="198" cy="158" r="3" fill="${g}"/>`,
  // little alien companion peeking at the shoulder
  () => `<g transform="translate(44 188)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><ellipse cx="0" cy="0" rx="16" ry="18" fill="#9fbf8f"/><ellipse cx="-6" cy="-2" rx="4" ry="6" fill="#111"/><ellipse cx="7" cy="-2" rx="4" ry="6" fill="#111"/><path d="M-4 10 q4 3 8 0" fill="none" stroke="${S}" stroke-width="2"/></g>`,
];

const CATS = {
  bg: BG,
  skin: SKIN,
  hairColor: HAIRC,
  armorColor: ARMORC,
  glowColor: GLOWC,
  cloakColor: CLOAKC,
  targetColor: TARGETC,
  backdrop: BACKDROP,
  collar: COLLAR,
  brows: BROWS,
  eyes: EYES,
  nose: NOSE,
  mouth: MOUTH,
  hair: HAIR,
  helmet: HELMET,
  rangefinder: RANGEFINDER,
  accessory: ACCESSORY,
};

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const armor = p('armorColor');
  const glow = p('glowColor');
  const cloak = p('cloakColor');
  const target = p('targetColor');
  const bg = normColor(options.backgroundColor) || p('bg');

  const hi = idx(seed, 'helmet', HELMET.length);
  const type = HELMET_TYPE[hi];
  const closed = type === 'closed';
  const hidesHair = type !== 'none';

  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('backdrop')(),
    p('collar')(cloak, armor),
    closed ? '' : ears(skin),
    head(skin),
    closed ? '' : p('brows')(),
    closed ? '' : p('eyes')(glow),
    closed ? '' : p('nose')(),
    closed ? '' : p('mouth')(skin),
    hidesHair ? '' : p('hair')(hairc),
    HELMET[hi](armor, glow),
    closed ? '' : p('rangefinder')(target),
    p('accessory')(armor, glow),
  ];
  return svgDoc(options.size, layers);
}
