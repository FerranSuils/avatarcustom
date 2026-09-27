/*!
 * "farmer" — seed-composed 2D avatar style. Sun-kissed countryside farmers
 * in wide straw hats and denim overalls, wheat stalk at the mouth corner.
 * Every part is authored on the shared template (viewBox 0 0 240 240, face
 * at cx=120) so any hat + overalls + expression lines up. Expression-rich
 * (avataaars-grade mouths and eyes). Add entries to any array for variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('farmer');
const S = '#2b241c';
const W = 4;

const SKIN = ['#ffdbb4', '#f8d3b0', '#f1c27d', '#eab188', '#e0ac69', '#d29b68', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21', '#4a2e1c'];
const HAIRC = ['#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#b34a3a', '#caa14a', '#e6c878', '#8a8a8a', '#e8e8e8'];
// Countryside backdrops — field green, hay gold, sky blue, sunset orange, barn red.
const BG = ['#cdeab0', '#b8e094', '#dff0c8', '#fde68a', '#f5d76e', '#dbeafe', '#bfe0f8', '#ffd9a8', '#fdba8c', '#f6c4b4', '#f0b7a4', '#fef3c7', '#e6f4d5'];
const STRAWC = ['#e8c56a', '#dfb752', '#f0d27e', '#d9a94a', '#e6bd5c'];
const CAPC = ['#c0392b', '#2e86de', '#2e7d4f', '#e67e22', '#4a4a4a', '#8e44ad'];
const BANDC = ['#a33327', '#7a4a24', '#2e5f8a', '#356e46', '#8a3a62'];
// Plaid shirt colors as [base, darker-check] pairs.
const PLAIDC = [['#c0392b', '#7c231a'], ['#2e7d4f', '#1b5233'], ['#e67e22', '#9c5211'], ['#2e86de', '#1c5a9e'], ['#8e44ad', '#5e2c74'], ['#b7950b', '#7d6608']];
const DENIMC = ['#4a6fa5', '#3b5e8c', '#5878a8', '#33526e'];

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

// A little sunflower, reused on the hatband and as a cheek accessory.
const sunflower = (cx, cy, s) =>
  `<g transform="translate(${cx} ${cy}) scale(${s})">` +
  `<g fill="#f5c542" stroke="${S}" stroke-width="2">${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<ellipse cx="0" cy="-10" rx="4.5" ry="10" transform="rotate(${a})"/>`).join('')}</g>` +
  `<circle cx="0" cy="0" r="6" fill="#6b4a2b" stroke="${S}" stroke-width="2"/></g>`;

// Straw-hat building blocks — a SINGLE wide silhouette (leprechaun pattern):
// a tapered crown whose base meets the huge sun brim, which tucks the whole
// head dome underneath. Never a narrow crown with a skullcap behind it.
const strawBrim = (c) => `<ellipse cx="120" cy="80" rx="90" ry="13" fill="${c}"/>`;
const strawCrown = (c) => `<path d="M68 82 L76 40 Q78 30 92 30 L148 30 Q162 30 164 40 L172 82 Z" fill="${c}"/>`;
const strawBand = (c) => `<rect x="72" y="60" width="96" height="14" fill="${c}"/>`;
const strawStitch =
  `<path d="M44 76 Q120 62 196 76" fill="none" stroke="#000000" stroke-width="2" opacity="0.18"/>` +
  `<path d="M52 84 Q120 72 188 84" fill="none" stroke="#000000" stroke-width="2" opacity="0.18"/>`;

// HAT — wide straw sun hats plus a front-brim cap and a bucket hat.
// Takes (straw, band, cap). A couple of none entries let the hair show.
const HAT = [
  () => '',
  () => '',
  // classic wide straw sun hat with a ribbon band
  (c, b) => gw(strawBrim(c) + strawCrown(c) + strawBand(b)) + strawStitch,
  // extra-wide floppy straw with a rounded crown
  (c, b) => gw(`<ellipse cx="120" cy="82" rx="98" ry="17" fill="${c}"/>` + `<path d="M70 84 Q74 36 120 34 Q166 36 170 84 Z" fill="${c}"/>` + strawBand(b)) + strawStitch,
  // sunflower tucked in the band
  (c, b) => gw(strawBrim(c) + strawCrown(c) + strawBand(b)) + strawStitch + sunflower(152, 66, 0.9),
  // jauntily tilted straw
  (c, b) => `<g transform="rotate(-6 120 80)">${gw(strawBrim(c) + strawCrown(c) + strawBand(b)) + strawStitch}</g>`,
  // frayed old field hat
  (c, b) => gw(strawBrim(c) + strawCrown(c) + strawBand(b)) + strawStitch +
    `<g stroke="#000000" stroke-width="2" stroke-linecap="round" opacity="0.3"><path d="M34 82 l-6 4 M206 82 l6 4 M58 91 l-4 6 M182 91 l4 6 M96 94 l-2 6 M144 94 l2 6"/></g>`,
  // front-brim farm cap (seed cap)
  (c, b, cp) => gw(`<path d="M54 96 C54 60 88 42 120 42 C152 42 186 60 186 96 C150 84 90 84 54 96 Z" fill="${cp}"/><path d="M40 98 C64 88 96 86 120 86 L120 98 C96 98 66 100 46 108 Z" fill="${cp}"/>`) +
    `<circle cx="120" cy="46" r="4" fill="${cp}" stroke="${S}" stroke-width="2.5"/>`,
  // bucket hat with a flared brim
  (c, b, cp) => gw(`<path d="M72 84 L78 40 Q80 32 92 32 L148 32 Q160 32 162 40 L168 84 Z" fill="${cp}"/><path d="M58 80 Q120 94 182 80 L190 94 Q120 110 50 94 Z" fill="${cp}"/>`) +
    `<path d="M80 56 Q120 64 160 56" fill="none" stroke="#000000" stroke-width="2" opacity="0.2"/>`,
];

// HAIR — shown only when there is no hat. Takes (c).
const HAIR = [
  // crown swoop
  (c) => `<path d="M52 118 C52 66 82 40 120 40 C158 40 188 66 188 118 C188 96 170 78 150 82 C150 62 96 62 90 82 C70 78 52 96 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // shaggy haystack
  (c) => `<path d="M50 120 L64 70 L82 100 L96 56 L116 96 L126 52 L146 98 L162 64 L178 104 L190 120 C190 78 160 40 120 40 C80 40 50 78 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // curly mop
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="72" cy="78" r="24"/><circle cx="104" cy="60" r="26"/><circle cx="140" cy="60" r="26"/><circle cx="170" cy="80" r="22"/><path d="M56 110 C56 74 84 48 120 48 C156 48 186 74 186 110 C186 94 170 84 150 86 C150 70 90 70 90 86 C70 84 56 94 56 110 Z"/></g>`,
  // buzz cut
  (c) => `<path d="M56 118 C56 72 84 46 120 46 C156 46 184 72 184 118 C184 104 172 92 150 92 C150 80 90 80 90 92 C68 92 56 104 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" opacity="0.9"/>`,
  // side-swept
  (c) => `<path d="M52 120 C52 70 82 42 120 42 C160 42 188 70 188 116 C188 96 172 80 150 84 C150 64 118 62 108 74 C104 66 78 70 72 92 C60 96 52 106 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // long wavy with side locks
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M48 120 C48 70 82 42 120 42 C158 42 192 70 192 120 C192 98 174 82 152 86 C152 66 88 66 88 86 C66 82 48 98 48 120 Z"/><path d="M50 108 C44 150 46 180 52 200 C60 190 62 176 66 158 C60 140 56 122 58 110 Z"/><path d="M190 108 C196 150 194 180 188 200 C180 190 178 176 174 158 C180 140 184 122 182 110 Z"/></g>`,
  // braided pigtails
  (c) => `<circle cx="52" cy="128" r="22" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="188" cy="128" r="22" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M56 116 C56 70 84 44 120 44 C156 44 184 70 184 116 C184 96 168 82 150 84 C150 68 90 68 90 84 C72 82 56 96 56 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // balding with side tufts and a few strands
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M54 118 C54 92 62 72 76 60 C74 88 78 104 86 116 Z"/><path d="M186 118 C186 92 178 72 164 60 C166 88 162 104 154 116 Z"/></g><g fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"><path d="M104 52 q8 -8 14 -2"/><path d="M120 48 q9 -6 15 0"/></g>`,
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
  // hearts — in love with the harvest
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X — too long in the sun
  () => xeye(98, 126) + xeye(142, 126),
  // crying — round eyes with blue tears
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
  // sun-squint — narrowed against the noon glare (theme)
  () => `<path d="M86 127 q12 -5 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 127 q12 -5 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="131" r="3" fill="${S}"/><circle cx="142" cy="131" r="3" fill="${S}"/>`,
];

const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // round ruddy button
  () => `<ellipse cx="120" cy="144" rx="6" ry="5" fill="#e8927c" stroke="${S}" stroke-width="2.5"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 144 q6 5 12 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="114" cy="143" r="1.6" fill="${S}"/><circle cx="126" cy="143" r="1.6" fill="${S}"/>`,
];

// MOUTH — the full avataaars-grade set. Takes (skin) for the puffed-cheek
// eating variant; the rest ignore it. Index 5 is vomit and 6 is scream —
// the wheat stalk is suppressed for those two (see render).
const MOUTH = [
  // smile
  () => `<path d="M104 163 Q120 179 136 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big toothy grin
  () => `<path d="M100 162 Q120 184 140 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 162 h40" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M112 163 v8 M120 163 v10 M128 163 v8" stroke="${S}" stroke-width="1.5"/>`,
  // open laugh
  () => `<path d="M100 160 Q120 166 140 160 Q138 186 120 188 Q102 186 100 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#fff"/>`,
  // grimace — wide rectangle with a teeth grid
  () => `<rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // vomit — cartoonish green stream over the chin (index 5)
  () => `<path d="M103 158 Q120 150 137 158 Q137 172 120 176 Q103 172 103 158 Z" fill="#7a2233" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M109 165 C106 178 105 190 108 199 Q120 207 132 199 C135 190 134 178 131 165 Q120 172 109 165 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="186" rx="2.6" ry="3.4" fill="#7cc94e"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#7cc94e"/>` +
    `<circle cx="107" cy="205" r="3" fill="#a8e05f" stroke="${S}" stroke-width="2"/><circle cx="133" cy="203" r="2.6" fill="#a8e05f" stroke="${S}" stroke-width="2"/>`,
  // scream — huge dark open mouth (index 6)
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 174 132 184 Q120 190 108 184 Z" fill="#e5738a"/>`,
  // eating / chewing — puffed cheeks and a wavy closed mouth (takes skin)
  (c) => `<circle cx="95" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="145" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="90" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/><ellipse cx="140" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/>`,
  // sad frown
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M104 167 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy line
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // hollerin' lopsided grin with a proud front tooth (theme)
  () => `<path d="M102 160 Q126 184 142 158 Q124 170 102 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M128 162 l9 -3 l2 6 l-9 2 Z" fill="#fff" stroke="${S}" stroke-width="1.5"/>`,
];

// WHEAT — a straw chewed at the mouth corner. Mostly none; suppressed for
// the vomit / scream mouths in render().
const grain = (x, y, r) =>
  `<ellipse cx="${x}" cy="${y}" rx="3.1" ry="5.6" transform="rotate(${r} ${x} ${y})" fill="#e6c46a" stroke="${S}" stroke-width="1.6"/>`;
const WHEAT = [
  () => '',
  () => '',
  // right corner
  () => `<path d="M137 166 C150 170 162 178 172 189" fill="none" stroke="#c9a24b" stroke-width="3.5" stroke-linecap="round"/>` +
    `<path d="M176 193 l11 8 M170 186 l11 7 M164 179 l10 6" stroke="#c9a24b" stroke-width="1.8" stroke-linecap="round"/>` +
    grain(165, 180, -48) + grain(171, 186, -48) + grain(177, 192, -48) + grain(170, 177, -18) + grain(176, 183, -18) + grain(182, 189, -18),
  // left corner
  () => `<path d="M103 166 C90 170 78 178 68 189" fill="none" stroke="#c9a24b" stroke-width="3.5" stroke-linecap="round"/>` +
    `<path d="M64 193 l-11 8 M70 186 l-11 7 M76 179 l-10 6" stroke="#c9a24b" stroke-width="1.8" stroke-linecap="round"/>` +
    grain(75, 180, 48) + grain(69, 186, 48) + grain(63, 192, 48) + grain(70, 177, 18) + grain(64, 183, 18) + grain(58, 189, 18),
  // long stalk with a leaf
  () => `<path d="M137 166 C154 168 170 176 184 190" fill="none" stroke="#c9a24b" stroke-width="3.5" stroke-linecap="round"/>` +
    `<path d="M158 176 q10 -12 22 -10 q-6 12 -22 10 Z" fill="#8db94e" stroke="${S}" stroke-width="2"/>` +
    grain(178, 182, -42) + grain(184, 188, -42) + grain(190, 194, -42) + grain(184, 178, -14) + grain(190, 184, -14),
];

// TAN — sun-tanned cheeks, freckles and sunburn. Mostly none.
const TAN = [
  () => '',
  () => '',
  // tanned cheeks
  () => `<ellipse cx="82" cy="151" rx="12" ry="7" fill="#c96a3f" opacity="0.35"/><ellipse cx="158" cy="151" rx="12" ry="7" fill="#c96a3f" opacity="0.35"/>`,
  // freckles
  () => `<g fill="#8d5524" opacity="0.55">${[[98, 150], [106, 154], [90, 154], [142, 150], [134, 154], [150, 154], [102, 146], [138, 146]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2"/>`).join('')}</g>`,
  // sunburn band across the nose
  () => `<path d="M96 138 Q120 130 144 138 Q144 148 120 146 Q96 148 96 138 Z" fill="#d1603a" opacity="0.3"/><ellipse cx="84" cy="150" rx="10" ry="6" fill="#d1603a" opacity="0.3"/><ellipse cx="156" cy="150" rx="10" ry="6" fill="#d1603a" opacity="0.3"/>`,
  // tan and freckles together
  () => `<ellipse cx="82" cy="151" rx="12" ry="7" fill="#c96a3f" opacity="0.3"/><ellipse cx="158" cy="151" rx="12" ry="7" fill="#c96a3f" opacity="0.3"/><g fill="#8d5524" opacity="0.55">${[[98, 150], [90, 155], [142, 150], [150, 155], [120, 152]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2"/>`).join('')}</g>`,
];

// COLLAR — denim overalls over a plaid shirt. Takes (denim, plaid, plaidDark, band).
const plaidShirt = (pl, pld) =>
  `<path d="M54 240 L56 206 C84 222 156 222 184 206 L186 240 Z" fill="${pl}"/>` +
  `<g stroke="${pld}" stroke-width="4" opacity="0.55" fill="none"><path d="M74 216 L74 240 M104 222 L104 240 M136 222 L136 240 M166 216 L166 240"/><path d="M60 222 Q120 234 180 222"/><path d="M58 232 Q120 244 182 232"/></g>`;
const bib = (d) => `<path d="M94 240 L94 218 Q120 227 146 218 L146 240 Z" fill="${d}"/>`;
const strapL = (d) => `<path d="M97 225 L71 209 L77 201 L103 217 Z" fill="${d}"/>`;
const strapR = (d) => `<path d="M143 225 L169 209 L163 201 L137 217 Z" fill="${d}"/>`;
const bibButtons =
  `<circle cx="99" cy="220" r="3.5" fill="#f5d76e" stroke="${S}" stroke-width="2"/>` +
  `<circle cx="141" cy="220" r="3.5" fill="#f5d76e" stroke="${S}" stroke-width="2"/>`;
const COLLAR = [
  // classic overalls, both straps buttoned
  (d, pl, pld) => gw(plaidShirt(pl, pld) + strapL(d) + strapR(d) + bib(d)) + bibButtons +
    `<path d="M108 232 h24" stroke="#00000035" stroke-width="2.5"/>`,
  // one strap hanging loose
  (d, pl, pld) => gw(plaidShirt(pl, pld) + strapL(d) + bib(d) +
    `<path d="M146 222 C158 220 166 228 163 238 L155 240 C157 231 149 227 143 229 Z" fill="${d}"/>`) +
    `<circle cx="99" cy="220" r="3.5" fill="#f5d76e" stroke="${S}" stroke-width="2"/>` +
    `<rect x="153" y="232" width="10" height="7" rx="1.5" fill="#f5d76e" stroke="${S}" stroke-width="2"/>`,
  // overalls with a patched bib pocket
  (d, pl, pld) => gw(plaidShirt(pl, pld) + strapL(d) + strapR(d) + bib(d)) + bibButtons +
    `<rect x="110" y="226" width="20" height="13" rx="2" fill="#7d97bd" stroke="${S}" stroke-width="2"/><path d="M112 229 h16" stroke="#00000035" stroke-width="1.5"/>`,
  // plaid shirt only, with collar flaps
  (d, pl, pld) => gw(plaidShirt(pl, pld) + `<path d="M104 206 L120 222 L136 206 L128 202 L120 210 L112 202 Z" fill="${pl}"/>`),
  // plaid shirt with a knotted kerchief
  (d, pl, pld, bc) => gw(plaidShirt(pl, pld) + `<path d="M96 206 Q120 220 144 206 L130 232 Q120 238 110 232 Z" fill="${bc}"/>`),
];

// ACCESSORY — countryside extras. Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  // a sunflower by the cheek
  () => sunflower(184, 154, 1.25),
  // a red bandana knotted at the neck
  () => `<g stroke="${S}" stroke-width="3.5" stroke-linejoin="round"><path d="M90 208 Q120 220 150 208 L126 236 Q120 240 114 236 Z" fill="#c0392b"/></g><g fill="#ffffff" opacity="0.85"><circle cx="112" cy="216" r="2"/><circle cx="126" cy="218" r="2"/><circle cx="119" cy="226" r="2"/></g>`,
  // pitchfork tines by the shoulder
  () => `<g stroke="#9aa2ad" stroke-width="5" stroke-linecap="round"><path d="M181 214 L181 196 M195 214 L195 190 M209 214 L209 196"/></g><path d="M177 212 h36" stroke="#9aa2ad" stroke-width="6" stroke-linecap="round"/><rect x="190" y="214" width="10" height="26" rx="4" fill="#8a5a2b" stroke="${S}" stroke-width="2.5"/>`,
  // a little chick perched on the shoulder
  () => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><circle cx="46" cy="212" r="14" fill="#ffd94a"/><circle cx="56" cy="198" r="10" fill="#ffd94a"/><path d="M64 196 l9 3 l-9 3 Z" fill="#e67e22"/></g><path d="M38 214 q6 5 12 3" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><circle cx="58" cy="196" r="2" fill="${S}"/><path d="M42 226 v6 M50 226 v6" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, strawColor: STRAWC, capColor: CAPC, bandColor: BANDC, plaidColor: PLAIDC, denimColor: DENIMC, hat: HAT, hair: HAIR, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, wheat: WHEAT, tan: TAN, collar: COLLAR, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const straw = p('strawColor');
  const capC = p('capColor');
  const bandC = p('bandColor');
  const [plaidBase, plaidDark] = p('plaidColor');
  const denim = p('denimColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // The hat hides the crown hair so tall styles don't poke through it.
  const hatFrag = p('hat')(straw, bandC, capC);
  // The wheat straw sticks from the mouth corner, so it steps aside for the
  // vomit (5) and scream (6) mouths where it would read wrong.
  const mouthIdx = idx(seed, 'mouth', CATS.mouth.length);
  const wheatFrag = mouthIdx === 5 || mouthIdx === 6 ? '' : p('wheat')();
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    neck(skin),
    ears(skin),
    head(skin),
    p('collar')(denim, plaidBase, plaidDark, bandC),
    p('tan')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    wheatFrag,
    hatFrag ? '' : p('hair')(hairc),
    hatFrag,
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
