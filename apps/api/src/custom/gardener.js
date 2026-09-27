/*!
 * "gardener" — seed-composed 2D avatar style. Green-thumbed gardeners among
 * the blooms: a soft wide fabric garden hat with a flower on the band (or a
 * knotted bandana), a canvas half-apron with seed packets and shears, dirt
 * smudges, a rose held at the mouth corner, ladybugs and watering cans. All
 * parts are authored on the shared template (viewBox 0 0 240 240, face at
 * cx=120) so any hat + apron + expression lines up. Expression-rich
 * (avataaars-grade mouths and eyes). Add entries to any array for variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('gardener');
const S = '#33261d';
const W = 4;

const SKIN = ['#ffdbb4', '#f8d3b0', '#f1c27d', '#eab188', '#e0ac69', '#d29b68', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21', '#4a2e1c'];
const HAIRC = ['#2b2b2b', '#4a3222', '#6f4e37', '#a85a2a', '#b34a3a', '#caa14a', '#e6c878', '#8a8f98', '#e8e8e8', '#9b6a9e'];
// Garden backdrops — leaf green, blossom pink, soil brown, sky, lavender.
const BG = ['#c9e4b4', '#b2d89a', '#daedc8', '#f7cfe0', '#f2b8d0', '#fbe3ee', '#d8b892', '#c9a276', '#cfe6f5', '#b8d8ee', '#dcd0ee', '#cbb8e8', '#e6efd8'];
// Soft fabric hat cloth — sage, cream, terracotta, dusty blue, pale sand.
const HATC = ['#9caf88', '#e8dfc8', '#cf7f5a', '#8fa8c8', '#ddc89e'];
const BANDANAC = ['#c0392b', '#8e44ad', '#2e86de', '#356e46', '#d76fb0'];
const FLOWERC = ['#e8476b', '#f5a3c0', '#f5c542', '#9b59b6', '#e07a5f'];
const APRONC = ['#c9b28a', '#b8a078', '#98a888', '#a8927a'];
const SHIRTC = ['#7fb8a8', '#e8a0b8', '#8fa8d8', '#c9d18a', '#e8c878'];
const LEAF = '#5f9e54';
const STEM = '#3f7a3f';

const neck = (skin) =>
  `<path d="M105 192 h30 v24 h-30 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const shoulders = (col) =>
  `<path d="M26 240 C28 214 56 205 96 204 L112 220 Q120 224 128 220 L144 204 C184 205 212 214 214 240 Z" fill="${col}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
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

// A six-petal bloom, reused on the hatband and the smock kerchief style.
const flower = (cx, cy, s, pc) =>
  `<g transform="translate(${cx} ${cy}) scale(${s})">` +
  `<g fill="${pc}" stroke="${S}" stroke-width="2">${[0, 60, 120, 180, 240, 300].map((a) => `<ellipse cx="0" cy="-8" rx="4" ry="8" transform="rotate(${a})"/>`).join('')}</g>` +
  `<circle cx="0" cy="0" r="4.5" fill="#f5c542" stroke="${S}" stroke-width="2"/></g>`;

// Garden motifs behind the character.
const BACK = [
  () => '',
  () => '',
  () => '',
  // drifting blossom petals
  () => `<g fill="#f2a8c4" opacity="0.8"><path d="M28 34 q6 -8 10 0 q-5 6 -10 0 Z"/><path d="M200 24 q6 -8 10 0 q-5 6 -10 0 Z" transform="rotate(30 205 26)"/><path d="M214 88 q6 -8 10 0 q-5 6 -10 0 Z" transform="rotate(-25 219 90)"/><path d="M18 96 q6 -8 10 0 q-5 6 -10 0 Z" transform="rotate(15 23 98)"/><path d="M206 150 q6 -8 10 0 q-5 6 -10 0 Z"/></g>`,
  // a bee on a dotted loop
  () => `<path d="M26 62 q22 -24 46 -12" fill="none" stroke="${S}" stroke-width="2" stroke-dasharray="1 6" opacity="0.5" stroke-linecap="round"/>` +
    `<ellipse cx="77" cy="42" rx="4" ry="6" fill="#ffffff" opacity="0.85" transform="rotate(-24 77 42)"/><ellipse cx="85" cy="42" rx="4" ry="6" fill="#ffffff" opacity="0.85" transform="rotate(24 85 42)"/>` +
    `<ellipse cx="81" cy="50" rx="8" ry="6" fill="#f5c542" stroke="${S}" stroke-width="2"/><path d="M78 45 v10 M84 45 v10" stroke="${S}" stroke-width="2"/><circle cx="87" cy="48" r="1.2" fill="${S}"/>`,
  // seedling sprouts along the bottom
  () => `<g stroke="#4e8a4e" stroke-width="3" stroke-linecap="round" fill="none"><path d="M18 240 v-9 M18 231 q-6 -7 -11 -5 M18 231 q6 -7 11 -5"/><path d="M40 240 v-7 M40 233 q-5 -6 -9 -4 M40 233 q5 -6 9 -4"/><path d="M202 240 v-8 M202 232 q-5 -6 -9 -4 M202 232 q5 -6 9 -4"/><path d="M224 240 v-10 M224 230 q-6 -7 -11 -5 M224 230 q6 -7 11 -5"/></g>`,
  // morning sun
  () => `<circle cx="38" cy="40" r="30" fill="#f5d76e" opacity="0.25"/><circle cx="38" cy="40" r="20" fill="#f5d76e" opacity="0.7"/>`,
];

// Garden-hat building blocks — a SINGLE wide silhouette (leprechaun pattern):
// a soft dome whose base is as wide as the head where they meet (head edge ≈
// x64 at y72) plus a wide floppy brim ellipse that tucks the head dome
// underneath. Never a narrow crown with a skullcap behind it.
const dome = (c) => `<path d="M64 84 C64 44 88 30 120 30 C152 30 176 44 176 84 Z" fill="${c}"/>`;
const floppyBrim = (c) => `<ellipse cx="120" cy="82" rx="92" ry="15" fill="${c}"/>`;
const hatBand = (c) => `<path d="M74 66 C74 57 94 51 120 51 C146 51 166 57 166 66 C146 60 94 60 74 66 Z" fill="${c}"/>`;
const scallop = `<path d="M40 88 Q70 98 100 92 Q120 102 140 92 Q170 98 200 88" fill="none" stroke="#000000" stroke-width="2.5" opacity="0.14"/>`;
// Bandana head-wrap — covers the whole dome, band edge across the forehead.
const wrap = (c) => `<path d="M54 100 C54 60 86 40 120 40 C154 40 186 60 186 100 C160 88 150 96 120 96 C90 96 80 88 54 100 Z" fill="${c}"/>`;
const knotR = (c) => `<path d="M182 92 l19 -6 l-5 13 l13 7 l-18 3 Z" fill="${c}"/>`;
const knotL = (c) => `<path d="M58 92 l-19 -6 l5 13 l-13 7 l18 3 Z" fill="${c}"/>`;
const wrapDots =
  `<g fill="#ffffff" opacity="0.75"><circle cx="100" cy="58" r="2.5"/><circle cx="128" cy="52" r="2.5"/><circle cx="150" cy="68" r="2.5"/><circle cx="88" cy="74" r="2.5"/><circle cx="118" cy="76" r="2.5"/><circle cx="140" cy="80" r="2.5"/></g>`;

// HAT — soft garden hats with a bloom on the band, and knotted bandanas.
// Takes (hat cloth, bandana, flower). A couple of none entries show the hair.
const HAT = [
  () => '',
  () => '',
  // wide floppy garden hat, flower tucked on the right of the band
  (hc, bc, fl) => gw(floppyBrim(hc) + dome(hc) + hatBand(bc)) + scallop + flower(152, 60, 1.05, fl),
  // flower on the left, ribbon tails trailing off the brim
  (hc, bc, fl) => gw(floppyBrim(hc) + dome(hc) + hatBand(bc)) + scallop + flower(88, 60, 1.05, fl) +
    `<path d="M164 90 q8 16 2 30 l9 -5 q5 -13 -1 -25 Z" fill="${bc}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // jauntily tilted
  (hc, bc, fl) => `<g transform="rotate(-5 120 78)">${gw(floppyBrim(hc) + dome(hc) + hatBand(bc)) + scallop}</g>` + flower(150, 62, 1, fl),
  // big bow on the band
  (hc, bc, fl) => gw(floppyBrim(hc) + dome(hc) + hatBand(bc)) + scallop +
    `<g stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M150 60 l-14 -7 q-4 7 0 14 Z" fill="${fl}"/><path d="M150 60 l14 -7 q4 7 0 14 Z" fill="${fl}"/><circle cx="150" cy="60" r="4" fill="${fl}"/></g>`,
  // polka-dot bandana knotted at the right
  (hc, bc) => gw(wrap(bc) + knotR(bc)) + wrapDots,
  // plain bandana, knot on the left, folded edge
  (hc, bc) => gw(wrap(bc) + knotL(bc)) + `<path d="M60 92 C80 82 100 78 120 78 C140 78 160 82 180 92" fill="none" stroke="#00000022" stroke-width="3"/>`,
];

// HAIR — shown only when there is no hat. Takes (c).
const HAIR = [
  // crown swoop
  (c) => `<path d="M52 118 C52 66 82 40 120 40 C158 40 188 66 188 118 C188 96 170 78 150 82 C150 62 96 62 90 82 C70 78 52 96 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // tousled shag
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
  // working top-knot bun
  (c) => `<circle cx="120" cy="30" r="15" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 30 L120 60" stroke="${S}" stroke-width="${W}"/><path d="M58 116 C58 74 86 46 120 46 C154 46 182 74 182 116 C182 98 168 86 150 88 C150 72 90 72 90 88 C72 86 58 98 58 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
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
  // hearts — the roses came in
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X — too long in the midday sun
  () => xeye(98, 126) + xeye(142, 126),
  // crying — aphids on the prize dahlia
  () => eyeO(98) + eyeO(142) + tear(92) + tear(148),
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142),
  // squint-happy closed
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="97" cy="128" r="4.5" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="128" r="4.5" fill="${S}"/>`,
  // closed content arcs
  () => `<path d="M88 123 Q98 132 108 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 123 Q142 132 152 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side glance — did the ladybug move?
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="5" fill="${S}"/>`,
  // starry marvel with little gold sparkles (theme)
  () => eyeO(98, 11) + eyeO(142, 11) +
    `<path d="M80 110 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5 Z" fill="#f5c542"/><path d="M160 110 l1.5 4 4 1.5 -4 1.5 -1.5 4 -1.5 -4 -4 -1.5 4 -1.5 Z" fill="#f5c542"/>`,
];

const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // round sun-warmed button
  () => `<ellipse cx="120" cy="144" rx="6" ry="5" fill="#e8927c" stroke="${S}" stroke-width="2.5"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 144 q6 5 12 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="114" cy="143" r="1.6" fill="${S}"/><circle cx="126" cy="143" r="1.6" fill="${S}"/>`,
];

// MOUTH — the full avataaars-grade set. Takes (skin) for the puffed-cheek
// eating variant; the rest ignore it. Index 5 is vomit and 6 is scream — the
// mouth-corner rose is suppressed for those two (see render).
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
  // blowing dandelion seeds (theme)
  () => `<ellipse cx="120" cy="168" rx="5.5" ry="7" fill="#7a1f1f" stroke="${S}" stroke-width="3.5"/>` +
    `<g stroke="#e8e4d8" stroke-width="1.8" stroke-linecap="round"><path d="M138 160 l7 -3 M141 155 l0 7 M139 156 l5 4"/><path d="M152 166 l7 -3 M155 161 l0 7 M153 162 l5 4"/><path d="M146 176 l7 -3 M149 171 l0 7 M147 172 l5 4"/></g>` +
    `<g fill="#c9c4b4"><circle cx="139" cy="161" r="1.3"/><circle cx="153" cy="167" r="1.3"/><circle cx="147" cy="177" r="1.3"/></g>`,
];

// ROSE — a rose stem held at the mouth corner. Mostly none; suppressed for the
// vomit / scream mouths in render(). The bud red (#d63c5e) is unique to this
// category so the gate is easy to verify.
const ROSE = [
  () => '',
  () => '',
  // right corner
  () => `<path d="M136 167 C150 176 160 188 165 200" fill="none" stroke="${STEM}" stroke-width="3.5" stroke-linecap="round"/>` +
    `<path d="M146 174 l5 -5 M155 183 l6 -4" stroke="${STEM}" stroke-width="2" stroke-linecap="round"/>` +
    `<path d="M147 185 q-11 1 -14 10 q11 1 14 -10 Z" fill="${LEAF}" stroke="${S}" stroke-width="2"/>` +
    `<path d="M160 208 l-5 6 M166 210 l0 7 M172 208 l5 6" stroke="${STEM}" stroke-width="2" stroke-linecap="round"/>` +
    `<circle cx="166" cy="203" r="9" fill="#d63c5e" stroke="${S}" stroke-width="2.5"/>` +
    `<path d="M160 201 q6 -6 12 0 q-6 8 -12 0" fill="none" stroke="#7a1030" stroke-width="2"/>`,
  // left corner
  () => `<path d="M104 167 C90 176 80 188 75 200" fill="none" stroke="${STEM}" stroke-width="3.5" stroke-linecap="round"/>` +
    `<path d="M94 174 l-5 -5 M85 183 l-6 -4" stroke="${STEM}" stroke-width="2" stroke-linecap="round"/>` +
    `<path d="M93 185 q11 1 14 10 q-11 1 -14 -10 Z" fill="${LEAF}" stroke="${S}" stroke-width="2"/>` +
    `<path d="M80 208 l5 6 M74 210 l0 7 M68 208 l-5 6" stroke="${STEM}" stroke-width="2" stroke-linecap="round"/>` +
    `<circle cx="74" cy="203" r="9" fill="#d63c5e" stroke="${S}" stroke-width="2.5"/>` +
    `<path d="M68 201 q6 -6 12 0 q-6 8 -12 0" fill="none" stroke="#7a1030" stroke-width="2"/>`,
];

// DIRT — honest soil smudges from a day of repotting. Mostly none.
const DIRT = [
  () => '',
  () => '',
  // left cheek smudge
  () => `<path d="M74 154 q9 -7 19 -3 q-7 9 -19 3 Z" fill="#6f5138" opacity="0.4"/>`,
  // both cheeks and a dab on the chin
  () => `<path d="M74 154 q9 -7 19 -3 q-7 9 -19 3 Z" fill="#6f5138" opacity="0.4"/><path d="M147 152 q9 -7 19 -3 q-7 9 -19 3 Z" fill="#6f5138" opacity="0.4"/><ellipse cx="126" cy="190" rx="6" ry="3.5" fill="#6f5138" opacity="0.35"/>`,
  // nose dab and a brow streak
  () => `<ellipse cx="126" cy="140" rx="5" ry="3.5" fill="#6f5138" opacity="0.4"/><path d="M96 96 q14 -6 28 0" fill="none" stroke="#6f5138" stroke-width="5" opacity="0.35" stroke-linecap="round"/>`,
];

// BLUSH — rosy garden-air cheeks. Mostly none.
const BLUSH = [
  () => '',
  () => '',
  () => `<ellipse cx="82" cy="150" rx="10" ry="6" fill="#ff9aa2" opacity="0.55"/><ellipse cx="158" cy="150" rx="10" ry="6" fill="#ff9aa2" opacity="0.55"/>`,
  () => `<circle cx="82" cy="150" r="8" fill="#ffb08a" opacity="0.5"/><circle cx="158" cy="150" r="8" fill="#ffb08a" opacity="0.5"/>`,
];

// COLLAR — canvas aprons over rolled-sleeve shirts. Always present.
// Takes (apron, shirt, flower).
const COLLAR = [
  // half-apron with a seed packet and pruning shears in the pocket
  (ap, sh) => shoulders(sh) +
    `<path d="M74 240 L74 216 Q120 229 166 216 L166 240 Z" fill="${ap}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<rect x="106" y="216" width="13" height="14" rx="2" fill="#f3ecd8" stroke="${S}" stroke-width="2"/><path d="M112 226 v-4 m0 0 q-3 -4 -6 -3 m6 3 q3 -4 6 -3" fill="none" stroke="#4e8a4e" stroke-width="1.6"/>` +
    `<circle cx="128" cy="212" r="3.5" fill="#e07a5f" stroke="${S}" stroke-width="2"/><circle cx="136" cy="211" r="3.5" fill="#e07a5f" stroke="${S}" stroke-width="2"/><path d="M128 215 l5 12 M135 214 l-2 13" stroke="#9aa2ad" stroke-width="3" stroke-linecap="round"/>` +
    `<rect x="100" y="226" width="40" height="14" rx="3" fill="${ap}" stroke="${S}" stroke-width="2.5"/><path d="M100 229 h40" stroke="#00000030" stroke-width="1.5"/>` +
    `<path d="M74 219 Q120 232 166 219" fill="none" stroke="${S}" stroke-width="2" opacity="0.35"/>`,
  // canvas bib apron with a trowel in the chest pocket
  (ap, sh) => shoulders(sh) +
    `<path d="M101 214 L90 204 M139 214 L150 204" stroke="${ap}" stroke-width="6"/>` +
    `<path d="M98 240 L98 212 Q120 221 142 212 L142 240 Z" fill="${ap}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<rect x="114" y="216" width="7" height="12" rx="3" fill="#8a5a2b" stroke="${S}" stroke-width="2"/>` +
    `<rect x="104" y="226" width="32" height="13" rx="3" fill="${ap}" stroke="${S}" stroke-width="2.5"/><path d="M104 229 h32" stroke="#00000030" stroke-width="1.5"/>`,
  // rolled-sleeve work shirt
  (ap, sh) => shoulders(sh) +
    `<path d="M104 205 L120 224 L136 205 L128 201 L120 210 L112 201 Z" fill="${sh}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<circle cx="120" cy="228" r="2.5" fill="${S}"/><circle cx="120" cy="237" r="2.5" fill="${S}"/>` +
    `<path d="M32 226 q11 -5 22 0 M186 226 q11 -5 22 0" fill="none" stroke="${S}" stroke-width="2.5" opacity="0.45"/>`,
  // potting smock with a knotted kerchief
  (ap, sh, fl) => shoulders(ap) +
    `<path d="M120 222 V240" stroke="${S}" stroke-width="2.5" opacity="0.5"/>` +
    `<path d="M96 206 Q120 220 144 206 L129 233 Q120 239 111 233 Z" fill="${fl}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<g fill="#ffffff" opacity="0.85"><circle cx="113" cy="216" r="2"/><circle cx="127" cy="218" r="2"/><circle cx="120" cy="226" r="2"/></g>`,
  // two-pocket apron with work gloves tucked in
  (ap, sh) => shoulders(sh) +
    `<path d="M74 240 L74 216 Q120 229 166 216 L166 240 Z" fill="${ap}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M136 227 q3 -9 10 -8 q7 1 6 9" fill="#d8c9a8" stroke="${S}" stroke-width="2.5"/>` +
    `<rect x="90" y="226" width="26" height="14" rx="3" fill="${ap}" stroke="${S}" stroke-width="2.5"/><rect x="126" y="226" width="26" height="14" rx="3" fill="${ap}" stroke="${S}" stroke-width="2.5"/>` +
    `<path d="M90 229 h26 M126 229 h26" stroke="#00000030" stroke-width="1.5"/>`,
];

// ACCESSORY — garden extras. Takes (flower color). Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  // a potted seedling by the shoulder
  () => `<path d="M44 196 q-2 -12 0 -18" fill="none" stroke="${STEM}" stroke-width="3"/>` +
    `<path d="M44 182 q-12 -10 -20 -4 q8 10 20 4 Z" fill="${LEAF}" stroke="${S}" stroke-width="2.5"/><path d="M44 176 q12 -10 20 -4 q-8 10 -20 4 Z" fill="${LEAF}" stroke="${S}" stroke-width="2.5"/>` +
    `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M28 198 h32 l-5 26 h-22 Z" fill="#c9714a"/><rect x="25" y="192" width="38" height="10" rx="3" fill="#c9714a"/></g>`,
  // a watering can mid-pour
  () => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M172 216 L148 202 L152 195 L172 208 Z" fill="#7fa8c8"/><circle cx="150" cy="198" r="6.5" fill="#6a90ac"/><rect x="172" y="206" width="44" height="30" rx="7" fill="#7fa8c8"/><path d="M180 206 q14 -14 28 0" fill="none"/></g>` +
    `<g fill="#5ab0e8"><path d="M142 210 c-2.6 4.4 -2.6 7 0 8 c2.6 -1 2.6 -3.6 0 -8 Z"/><path d="M148 220 c-2.6 4.4 -2.6 7 0 8 c2.6 -1 2.6 -3.6 0 -8 Z"/></g>`,
  // a butterfly perched on the shoulder
  (fl) => `<g transform="translate(56 194)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><ellipse cx="-8" cy="-6" rx="8" ry="10" transform="rotate(22)" fill="${fl}"/><ellipse cx="8" cy="-6" rx="8" ry="10" transform="rotate(-22)" fill="${fl}"/><ellipse cx="-6" cy="7" rx="5" ry="7" transform="rotate(38)" fill="${fl}"/><ellipse cx="6" cy="7" rx="5" ry="7" transform="rotate(-38)" fill="${fl}"/><rect x="-1.8" y="-8" width="3.6" height="18" rx="1.8" fill="#3a2a20"/></g>` +
    `<path d="M54 186 q-4 -6 -8 -8 M58 186 q4 -6 8 -8" fill="none" stroke="${S}" stroke-width="1.6" stroke-linecap="round"/>`,
  // a ladybug wandering the other shoulder
  () => `<g stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><circle cx="186" cy="202" r="9" fill="#d63c3c"/><circle cx="186" cy="191" r="4" fill="#3a2a20"/></g><path d="M186 194 v16" stroke="${S}" stroke-width="1.6"/><g fill="${S}"><circle cx="181" cy="199" r="1.6"/><circle cx="191" cy="200" r="1.6"/><circle cx="184" cy="206" r="1.6"/><circle cx="190" cy="205" r="1.4"/></g><path d="M183 188 q-3 -4 -6 -5 M189 188 q3 -4 6 -5" fill="none" stroke="${S}" stroke-width="1.5" stroke-linecap="round"/>`,
  // a vine curling up beside the shoulder
  () => `<path d="M204 240 C216 214 196 196 208 174 q6 -12 -3 -18" fill="none" stroke="#4e8a4e" stroke-width="4" stroke-linecap="round"/>` +
    `<path d="M206 210 q12 -2 16 -13 q-13 -1 -16 13 Z" fill="${LEAF}" stroke="${S}" stroke-width="2"/><path d="M204 190 q-12 -4 -14 -15 q13 1 14 15 Z" fill="${LEAF}" stroke="${S}" stroke-width="2"/>` +
    `<path d="M205 156 q8 -1 6 -9 q-8 1 -6 9" fill="none" stroke="#4e8a4e" stroke-width="2.5" stroke-linecap="round"/>`,
  // a canvas glove holding a trowel
  () => `<path d="M192 208 L208 208 L202 188 Q200 184 198 188 Z" fill="#9aa2ad" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<rect x="196" y="208" width="8" height="14" rx="3.5" fill="#8a5a2b" stroke="${S}" stroke-width="2.5"/>` +
    `<path d="M178 240 q-2 -14 10 -18 q4 -9 12 -5 q9 -5 13 4 q9 3 7 13 l-3 6 Z" fill="#d8c9a8" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M190 226 q6 -4 12 0" fill="none" stroke="${S}" stroke-width="1.6" opacity="0.5"/>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, hatColor: HATC, bandanaColor: BANDANAC, flowerColor: FLOWERC, apronColor: APRONC, shirtColor: SHIRTC, back: BACK, hat: HAT, hair: HAIR, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, rose: ROSE, dirt: DIRT, blush: BLUSH, collar: COLLAR, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const hatc = p('hatColor');
  const bandc = p('bandanaColor');
  const flc = p('flowerColor');
  const apron = p('apronColor');
  const shirt = p('shirtColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // The hat hides the crown hair so tall styles don't poke through it.
  const hatFrag = p('hat')(hatc, bandc, flc);
  // The rose sits at the mouth corner, so it steps aside for the vomit (5)
  // and scream (6) mouths where it would read wrong.
  const mouthIdx = idx(seed, 'mouth', CATS.mouth.length);
  const roseFrag = mouthIdx === 5 || mouthIdx === 6 ? '' : p('rose')();
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('back')(),
    neck(skin),
    p('collar')(apron, shirt, flc),
    ears(skin),
    head(skin),
    p('dirt')(),
    p('blush')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    roseFrag,
    hatFrag ? '' : p('hair')(hairc),
    hatFrag,
    p('accessory')(flc),
  ];
  return svgDoc(options.size, layers);
}
