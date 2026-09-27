/*!
 * "barista" — seed-composed 2D avatar style. Third-wave coffee-shop baristas:
 * flat caps, beanies and short-brim visor caps (each a single wide silhouette
 * that tucks the whole head dome underneath), trendy hair (undercut, buns,
 * curls, fringe, dyed tips…), and a denim or canvas apron over a soft shirt.
 * Expression-rich (avataaars-grade mouths and eyes) — this barista drank the
 * whole batch of cold brew. Authored on the shared template (viewBox
 * 0 0 240 240, face at cx=120) so every combination fits. Add entries to any
 * array for variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('barista');
const S = '#2b241d';
const W = 4;

const SKIN = ['#ffdbb4', '#f8d3b0', '#f1c27d', '#eab188', '#e0ac69', '#d29b68', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21', '#4a2e1c'];
const HAIRC = ['#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#b34a3a', '#caa14a', '#e6c878', '#e8e8e8', '#d76fb0', '#5b6cc4', '#3aa0a0', '#9b59b6'];
// Café backdrops — coffee cream, latte foam, espresso brown, mint, terracotta, warm grey.
const BG = ['#f3e9dc', '#ead7c3', '#e5d3b8', '#6f4e37', '#5a4632', '#d1e7dd', '#bfe3d0', '#e2725b', '#d98268', '#cfc8bf', '#bdb7ae', '#f5efe6', '#e9dccb'];
const HATC = ['#3a3a3a', '#6f4e37', '#c0392b', '#2e6f5e', '#39558c', '#8d6e63', '#d98032', '#4a4e69'];
// Accents — cap stripes, pom-poms, dyed hair tips, apron trims, the pocket pen.
const ACCENTC = ['#d64545', '#2e86de', '#e0a000', '#2ecc71', '#8e44ad', '#e8476b', '#e67e22'];
// Denim and canvas aprons.
const APRONC = ['#3b5b82', '#4a6fa5', '#2f4a72', '#c8a06a', '#8d6e63', '#4a4a4a', '#556b2f', '#7a4a24'];
const SHIRTC = ['#f5efe4', '#dfe8f0', '#f7d9c4', '#e3efe3', '#efe0ee', '#fdf1d7'];

// Facial hair keeps natural tones even when the hair is a bold dye — a
// teal-haired barista still gets a brown mustache.
const NATURAL = ['#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#b34a3a', '#caa14a', '#e6c878', '#e8e8e8'];
const beardColor = (c) => NATURAL.includes(c) ? c : '#3a2a20';

const neck = (skin) =>
  `<path d="M104 194 L104 214 Q120 222 136 214 L136 194 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const gw = (inner) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${inner}</g>`;

// Small expression building blocks (shared eye anchors: cy 126, cx 98 / 142).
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
const steam = (x, y) =>
  `<g fill="none" stroke="#b8b2a8" stroke-width="3" stroke-linecap="round" opacity="0.85">` +
  `<path d="M${x} ${y} q-4 -8 0 -15"/><path d="M${x + 11} ${y} q4 -8 0 -15"/></g>`;

// HAT rule: one wide dome that meets the head at full width (x54..186 near
// y94) so no skin ever pokes out above a brim — never a narrow crown with a
// separate skullcap behind it. A few none entries let the hair show.
const capDome = (c) =>
  `<path d="M54 96 C54 58 88 40 120 40 C152 40 186 58 186 96 C150 84 90 84 54 96 Z" fill="${c}"/>`;

// HAT — flat caps, beanies and short-brim visor caps. Takes (c, a).
const HAT = [
  () => '',
  () => '',
  () => '',
  // flat cap with a stubby front brim and a top button
  (c) => gw(capDome(c) + `<path d="M40 98 C64 88 96 86 120 86 L120 98 C96 98 66 100 46 108 Z" fill="${c}"/>`) +
    `<path d="M84 54 Q120 62 156 54" fill="none" stroke="${S}" stroke-width="2.5" opacity="0.35"/><circle cx="120" cy="48" r="3" fill="${S}" opacity="0.55"/>`,
  // cuffed beanie with knit ribs
  (c) => gw(`<path d="M54 102 C54 62 88 46 120 46 C152 46 186 62 186 102 Z" fill="${c}"/>` +
    `<rect x="52" y="90" width="136" height="16" rx="8" fill="${c}"/>`) +
    `<g stroke="${S}" stroke-width="2" opacity="0.3" fill="none"><path d="M80 60 L76 90 M100 52 L98 90 M120 50 L120 90 M140 52 L142 90 M160 60 L164 90"/></g>`,
  // slouchy beanie with an accent pom
  (c, a) => gw(`<path d="M56 100 C56 60 88 42 120 42 C152 42 184 60 184 100 Z" fill="${c}"/>` +
    `<rect x="52" y="88" width="136" height="16" rx="8" fill="${c}"/>` +
    `<circle cx="120" cy="32" r="11" fill="${a}"/>`),
  // short-brim visor cap with an accent brim and front patch
  (c, a) => gw(capDome(c) + `<path d="M44 98 C66 90 96 88 120 88 L120 98 C98 98 70 100 50 106 Z" fill="${a}"/>`) +
    `<path d="M104 42 L100 86 M136 42 L140 86" stroke="${S}" stroke-width="2" opacity="0.3" fill="none"/><path d="M112 44 h16 l-2 10 h-12 Z" fill="${a}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // backwards cap (brim to the rear)
  (c) => gw(capDome(c) + `<path d="M200 98 C176 88 144 86 120 86 L120 98 C144 98 174 100 194 108 Z" fill="${c}"/>`) +
    `<path d="M100 46 Q120 40 140 46" fill="none" stroke="${S}" stroke-width="2.5" opacity="0.35"/>`,
];

// HAIR — trendy cuts, shown only when there is no hat. Takes (c, d); the dye
// color d is used by the dyed-tips lob.
const HAIR = [
  // undercut (volume on top, tapered sides)
  (c) => `<path d="M60 112 C58 66 88 44 120 44 C152 44 184 66 182 112 C176 100 166 96 158 98 C154 84 132 78 118 80 C104 82 96 90 92 100 C84 96 70 100 60 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // top-knot bun
  (c) => `<circle cx="120" cy="30" r="15" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 30 L120 60" stroke="${S}" stroke-width="${W}"/><path d="M58 116 C58 74 86 46 120 46 C154 46 182 74 182 116 C182 98 168 86 150 88 C150 72 90 72 90 88 C72 86 58 98 58 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // curly mop
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="72" cy="78" r="24"/><circle cx="104" cy="60" r="26"/><circle cx="140" cy="60" r="26"/><circle cx="170" cy="80" r="22"/><path d="M56 110 C56 74 84 48 120 48 C156 48 186 74 186 110 C186 94 170 84 150 86 C150 70 90 70 90 86 C70 84 56 94 56 110 Z"/></g>`,
  // scalloped fringe
  (c) => `<path d="M52 116 C52 66 84 42 120 42 C156 42 188 66 188 116 C188 116 180 118 172 112 C170 118 160 120 156 112 C154 118 144 120 140 112 C138 118 128 120 124 112 C122 118 112 120 108 112 C106 118 96 120 92 112 C90 118 80 120 76 112 C72 118 60 118 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // lob with dyed tips (takes the accent dye color)
  (c, d) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M50 116 C50 66 84 40 120 40 C156 40 190 66 190 116 C186 92 176 88 166 92 C162 66 120 62 120 90 C120 62 78 66 74 92 C64 88 54 92 50 116 Z" fill="${c}"/><path d="M50 110 C46 146 48 172 54 190 L72 186 C66 166 64 140 66 112 Z" fill="${c}"/><path d="M190 110 C194 146 192 172 186 190 L168 186 C174 166 176 140 174 112 Z" fill="${c}"/><path d="M52 164 C50 174 51 182 54 190 L72 186 C70 179 68 171 67 162 C62 165 57 166 52 164 Z" fill="${d}"/><path d="M188 164 C190 174 189 182 186 190 L168 186 C170 179 172 171 173 162 C178 165 183 166 188 164 Z" fill="${d}"/></g>`,
  // space buns
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="70" cy="42" r="17"/><circle cx="170" cy="42" r="17"/><path d="M56 116 C56 70 84 44 120 44 C156 44 184 70 184 116 C184 96 168 82 150 84 C150 68 90 68 90 84 C72 82 56 96 56 116 Z"/></g>`,
  // side-swept quiff
  (c) => `<path d="M52 120 C52 70 82 42 120 42 C160 42 188 70 188 116 C188 96 172 80 150 84 C150 64 118 62 108 74 C104 66 78 70 72 92 C60 96 52 106 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // buzz cut
  (c) => `<path d="M56 118 C56 72 84 46 120 46 C156 46 184 72 184 118 C184 104 172 92 150 92 C150 80 90 80 90 92 C68 92 56 104 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" opacity="0.9"/>`,
  // long wavy with side locks
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M48 120 C48 70 82 42 120 42 C158 42 192 70 192 120 C192 98 174 82 152 86 C152 66 88 66 88 86 C66 82 48 98 48 120 Z"/><path d="M50 108 C44 150 46 180 52 200 C60 190 62 176 66 158 C60 140 56 122 58 110 Z"/><path d="M190 108 C196 150 194 180 188 200 C180 190 178 176 174 158 C180 140 184 122 182 110 Z"/></g>`,
];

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

// EYES — avataaars-grade expression set (hearts, dizzy, crying, wink…).
const EYES = [
  // round open
  () => eyeO(98) + eyeO(142),
  // hearts — someone ordered the heart latte-art flat white
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X — the quad-shot was a mistake
  () => xeye(98, 126) + xeye(142, 126),
  // crying — the last croissant just sold out
  () => eyeO(98) + eyeO(142) + tear(92) + tear(148),
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142),
  // squint-happy closed
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="97" cy="128" r="4.5" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="128" r="4.5" fill="${S}"/>`,
  // closed content — first sip of the morning
  () => `<path d="M88 123 Q98 132 108 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 123 Q142 132 152 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side glance — eyeing the tip jar
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="5" fill="${S}"/>`,
  // jittery pinprick pupils — the whole cold-brew batch (theme)
  () => `<circle cx="98" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="127" r="2.6" fill="${S}"/><circle cx="142" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="127" r="2.6" fill="${S}"/><path d="M78 116 l-7 -4 M78 134 l-7 4 M162 116 l7 -4 M162 134 l7 4" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
];

const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M114 144 q6 5 12 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="114" cy="143" r="1.6" fill="${S}"/><circle cx="126" cy="143" r="1.6" fill="${S}"/>`,
];

// MOUTH — the full avataaars-grade set plus café-specific extras. Takes
// (skin) for the puffed-cheek chewing variant; the rest ignore it.
const MOUTH = [
  // warm smile
  () => `<path d="M104 163 Q120 179 136 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big toothy grin
  () => `<path d="M100 162 Q120 184 140 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 162 h40" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M112 163 v8 M120 163 v10 M128 163 v8" stroke="${S}" stroke-width="1.5"/>`,
  // open laugh
  () => `<path d="M100 160 Q120 166 140 160 Q138 186 120 188 Q102 186 100 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#fff"/>`,
  // grimace — wide rectangle with a teeth grid
  () => `<rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // vomit — one espresso too many (cartoonish light-green stream + drips)
  () => `<path d="M103 158 Q120 150 137 158 Q137 172 120 176 Q103 172 103 158 Z" fill="#7a2233" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M109 165 C106 178 105 190 108 199 Q120 207 132 199 C135 190 134 178 131 165 Q120 172 109 165 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="186" rx="2.6" ry="3.4" fill="#7cc94e"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#7cc94e"/>` +
    `<circle cx="107" cy="205" r="3" fill="#a8e05f" stroke="${S}" stroke-width="2"/><circle cx="133" cy="203" r="2.6" fill="#a8e05f" stroke="${S}" stroke-width="2"/>`,
  // scream — the grinder jammed mid-rush
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 174 132 184 Q120 190 108 184 Z" fill="#e5738a"/>`,
  // munching a biscotti — puffed cheeks (takes skin)
  (c) => `<circle cx="95" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="145" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="90" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/><ellipse cx="140" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/>`,
  // sad frown — decaf-only day
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M104 167 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy — an extra-hot oat-milk decaf with foam?
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // blowing on a too-hot pour (theme)
  () => `<ellipse cx="121" cy="167" rx="6.5" ry="8.5" fill="#7a2233" stroke="${S}" stroke-width="3.5"/><g fill="none" stroke="#b8b2a8" stroke-width="3" stroke-linecap="round" opacity="0.9"><path d="M108 162 q-9 -3 -16 1"/><path d="M107 170 q-10 3 -15 9"/></g>`,
  // milk-foam mustache grin (theme)
  () => `<path d="M104 166 Q120 180 136 166" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M103 159 Q111 150 120 155 Q129 150 137 159 Q130 164 120 163 Q110 164 103 159 Z" fill="#fdf6ec" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
];

// FACIAL — optional small mustache / facial hair. Mostly none. Takes (c).
const FACIAL = [
  () => '',
  () => '',
  () => '',
  // small mustache on the upper lip
  (c) => `<path d="M120 158 C108 150 96 152 92 163 C101 167 111 163 120 160 C129 163 139 167 148 163 C144 152 132 150 120 158 Z" fill="${c}" stroke="${S}" stroke-width="3"/>`,
  // five-o'clock stubble
  () => `<path d="M70 150 C78 196 96 208 120 208 C144 208 162 196 170 150 C170 176 150 192 120 192 C90 192 70 176 70 150 Z" fill="#00000022"/>`,
  // small chin puff
  (c) => `<path d="M112 178 q8 5 16 0 q3 11 -8 19 q-11 -8 -8 -19 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
];

const BLUSH = [
  () => '',
  () => '',
  () => `<ellipse cx="82" cy="150" rx="9" ry="5" fill="#ff9aa2" opacity="0.6"/><ellipse cx="158" cy="150" rx="9" ry="5" fill="#ff9aa2" opacity="0.6"/>`,
  () => `<circle cx="80" cy="152" r="8" fill="#ff8fa3" opacity="0.55"/><circle cx="160" cy="152" r="8" fill="#ff8fa3" opacity="0.55"/><circle cx="77" cy="149" r="2.5" fill="#fff" opacity="0.6"/><circle cx="157" cy="149" r="2.5" fill="#fff" opacity="0.6"/>`,
];

// COLLAR — a denim/canvas apron over a shirt, with strap variants. Takes
// (apron, shirt, accent).
const shoulders = (c) => `<path d="M54 240 L56 206 C84 222 156 222 184 206 L186 240 Z" fill="${c}"/>`;
const bib = (a) => `<path d="M90 240 L90 220 Q120 230 150 220 L150 240 Z" fill="${a}"/>`;
const COLLAR = [
  // classic bib apron with crossed shoulder straps
  (a, sh) => gw(shoulders(sh) +
    `<path d="M96 226 L68 210 L74 202 L102 218 Z" fill="${a}"/><path d="M144 226 L172 210 L166 202 L138 218 Z" fill="${a}"/>` + bib(a)) +
    `<path d="M96 224 h48" stroke="#00000026" stroke-width="3"/>`,
  // denim bib with contrast stitching, a chest pocket and a pen
  (a, sh, ac) => gw(shoulders(sh) + bib(a)) +
    `<path d="M94 224 Q120 233 146 224" fill="none" stroke="#f4e7c1" stroke-width="2" opacity="0.8" stroke-dasharray="4 3"/>` +
    `<rect x="108" y="228" width="24" height="12" rx="3" fill="#00000022"/><rect x="112" y="222" width="5" height="10" rx="2" fill="${ac}" stroke="${S}" stroke-width="1.5"/>`,
  // half apron low at the waist — buttoned shirt with rolled cuffs
  (a, sh) => gw(shoulders(sh) + `<rect x="54" y="228" width="26" height="12" rx="5" fill="${sh}"/><rect x="160" y="228" width="26" height="12" rx="5" fill="${sh}"/><path d="M74 240 L76 226 Q120 236 164 226 L166 240 Z" fill="${a}"/>`) +
    `<path d="M120 210 v14" stroke="${S}" stroke-width="2.5"/><circle cx="120" cy="214" r="2.8" fill="#fff" stroke="${S}" stroke-width="1.8"/>`,
  // neck-loop bib apron
  (a, sh) => gw(shoulders(sh) + `<path d="M102 222 L102 208 L110 208 L110 224 Z" fill="${a}"/><path d="M138 222 L138 208 L130 208 L130 224 Z" fill="${a}"/>` + bib(a)) +
    `<path d="M100 226 Q120 234 140 226" fill="none" stroke="#00000026" stroke-width="3"/>`,
  // tee with an accent-trimmed apron and a snap button
  (a, sh, ac) => gw(shoulders(sh) + bib(a)) +
    `<path d="M90 222 Q120 232 150 222" fill="none" stroke="${ac}" stroke-width="3.5"/><circle cx="120" cy="234" r="4" fill="${ac}" stroke="${S}" stroke-width="2"/>`,
];

// ACCESSORY — café props by the shoulders (and a name tag). Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  // takeaway cup with a heart doodle and steam
  () => `<g transform="translate(193 206)">` +
    gw(`<path d="M-13 -16 L13 -16 L9 20 L-9 20 Z" fill="#fdf6ec"/><rect x="-15" y="-24" width="30" height="9" rx="3.5" fill="#8d6e63"/>`) +
    `<path d="M0 8 C-6 3 -5 -3 -1.6 -3 C-0.6 -3 0 -2.2 0 -1.6 C0 -2.2 0.6 -3 1.6 -3 C5 -3 6 3 0 8 Z" fill="#d64545"/>` +
    steam(-6, -30) + `</g>`,
  // latte-art heart cup on a saucer
  () => `<g transform="translate(45 208)">` +
    gw(`<ellipse cx="0" cy="17" rx="21" ry="6" fill="#e8e2d8"/><path d="M-15 -4 L15 -4 L11 14 L-11 14 Z" fill="#c96f4a"/><path d="M15 0 q9 1 6 9 q-2 5 -8 4" fill="none"/><ellipse cx="0" cy="-4" rx="15" ry="6" fill="#fdf6ec"/>`) +
    `<path d="M0 -1 C-3.6 -3.8 -3 -7.6 -0.9 -7.6 C-0.3 -7.6 0 -7 0 -6.6 C0 -7 0.3 -7.6 0.9 -7.6 C3 -7.6 3.6 -3.8 0 -1 Z" fill="#a86e3c"/>` +
    steam(-5, -12) + `</g>`,
  // steaming portafilter pulling two espresso streams
  () => `<g transform="translate(194 204)">` +
    gw(`<rect x="-17" y="-10" width="34" height="13" rx="6" fill="#9aa0a6"/><path d="M-4 3 L4 3 L5 24 Q0 28 -5 24 Z" fill="#3f3f3f"/>`) +
    `<path d="M-10 3 l-2 9 M10 3 l2 9" stroke="#6f4e37" stroke-width="3.5" stroke-linecap="round"/>` +
    steam(-8, -16) + `</g>`,
  // milk pitcher
  () => `<g transform="translate(46 208)">` +
    gw(`<path d="M-11 -12 L-19 -19 L-8 -17 Z" fill="#c9ced6"/><path d="M-11 -12 L11 -12 L8 14 Q0 18 -8 14 Z" fill="#c9ced6"/><path d="M11 -8 q9 3 5 12 q-2 5 -7 4" fill="none"/>`) +
    `<path d="M-5 -7 q-2 8 0 16" stroke="#ffffff" stroke-width="2.5" opacity="0.6" fill="none"/></g>`,
  // coffee-bean sprig
  () => `<g transform="translate(197 194)"><g stroke="${S}" stroke-width="2.5" stroke-linejoin="round">` +
    `<path d="M-2 26 Q-6 6 3 -12" fill="none" stroke-width="3"/>` +
    `<path d="M2 -10 Q-11 -12 -14 -24 Q-1 -22 2 -10 Z" fill="#5f8f4e"/>` +
    `<path d="M3 -12 Q14 -20 24 -14 Q16 -4 3 -12 Z" fill="#6da55b"/>` +
    `<ellipse cx="-6" cy="10" rx="5" ry="7" transform="rotate(-16 -6 10)" fill="#7a4a24"/>` +
    `<ellipse cx="5" cy="18" rx="5" ry="7" transform="rotate(18 5 18)" fill="#7a4a24"/>` +
    `</g><path d="M-7 4 q2 6 0 12 M4 12 q2 6 1 12" stroke="#4a2e1c" stroke-width="2" fill="none"/></g>`,
  // name tag pinned to the strap
  () => `<g transform="translate(92 225)"><rect x="-16" y="-8" width="32" height="16" rx="3" fill="#fdf6ec" stroke="${S}" stroke-width="2.5"/><path d="M-10 -2 h20 M-10 3 h13" stroke="#8d6e63" stroke-width="2" stroke-linecap="round"/><circle cx="0" cy="-8" r="2.2" fill="#9aa0a6" stroke="${S}" stroke-width="1.5"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, hatColor: HATC, accentColor: ACCENTC, apronColor: APRONC, shirtColor: SHIRTC, hat: HAT, hair: HAIR, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, facial: FACIAL, blush: BLUSH, collar: COLLAR, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const hatC = p('hatColor');
  const accentC = p('accentColor');
  const apronC = p('apronColor');
  const shirtC = p('shirtColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // Headwear hides the crown hair so buns and quiffs don't poke through it.
  const hatFrag = p('hat')(hatC, accentC);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    neck(skin),
    ears(skin),
    head(skin),
    p('collar')(apronC, shirtC, accentC),
    p('blush')(),
    p('facial')(beardColor(hairc)),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    hatFrag ? '' : p('hair')(hairc, accentC),
    hatFrag,
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
