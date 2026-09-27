/*!
 * "florist" — seed-composed 2D avatar style. Flower-shop florists with blooms
 * everywhere: a flower tucked at the ear or a little flower crown in soft hair,
 * a bouquet cradled at the shoulder (roses, sunflowers, tulips, wildflowers,
 * a kraft-paper cone), a linen apron or knotted blouse, drifting petals, snips,
 * a ribbon spool and a bee buddy. Every part is authored on the shared template
 * (viewBox 0 0 240 240, face at cx=120) so any hair + bloom + apron +
 * expression combination lines up. Expression-rich (avataaars-grade mouths and
 * eyes) — hay fever season is rough. Add entries to any array for variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('florist');
const S = '#2d2418';
const W = 4;

const SKIN = ['#ffdbb4', '#f8d3b0', '#f1c27d', '#eab188', '#e0ac69', '#d29b68', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21', '#4a2e1c'];
const HAIRC = ['#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#b34a3a', '#caa14a', '#e6c878', '#e8e8e8', '#d76fb0', '#c98fd6', '#d9967a'];
// Blush pink, sage, cream, lilac, butter — soft flower-shop backdrops.
const BG = ['#fbe3ea', '#f6d9e2', '#dfe9dc', '#cfe0cd', '#fdf6e9', '#f4ecdc', '#eadff5', '#ddd0f0', '#fdeeb8', '#f9e6c8', '#e6f2e4', '#fbeee6', '#f0e6f7'];
// Bloom colours shared by the tucked flower, crown, petals and bouquet.
const FLOWERC = ['#e8637c', '#ffd23e', '#c77dff', '#ff8c5a', '#f5f0e6', '#7ec8ff', '#f56ca0', '#ffb3c6'];
// Linen apron tones.
const APRONC = ['#e8dcc8', '#d9cbb0', '#c9d8c5', '#e6c8d2', '#b8c4d8', '#d9b88a', '#efe6d8'];
const SHIRTC = ['#f5e9da', '#e3efe3', '#f0e0ee', '#dfe8f0', '#fdf1dd', '#f7d9c4'];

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

// Bloom building blocks.
const flower = (x, y, r, petal, center) =>
  `<g transform="translate(${x} ${y})"><g fill="${petal}" stroke="${S}" stroke-width="2">` +
  [0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="${-r}" rx="${(r * 0.62).toFixed(1)}" ry="${r}" transform="rotate(${a})"/>`).join('') +
  `</g><circle r="${(r * 0.55).toFixed(1)}" fill="${center}" stroke="${S}" stroke-width="1.5"/></g>`;
const rose = (x, y, r, c) =>
  `<g transform="translate(${x} ${y})"><circle r="${r}" fill="${c}" stroke="${S}" stroke-width="2.5"/>` +
  `<path d="M${(r * 0.5).toFixed(1)} 0 A${(r * 0.5).toFixed(1)} ${(r * 0.5).toFixed(1)} 0 1 0 0 ${(r * 0.5).toFixed(1)} A${(r * 0.25).toFixed(1)} ${(r * 0.25).toFixed(1)} 0 1 1 ${(r * 0.25).toFixed(1)} 0" fill="none" stroke="${S}" stroke-width="1.6" opacity="0.5"/></g>`;
const tulip = (x, y, c) =>
  `<g transform="translate(${x} ${y})"><path d="M-8 -2 C-9 -10 -5 -15 -3 -9 C-1 -16 1 -16 3 -9 C5 -15 9 -10 8 -2 C8 5 -8 5 -8 -2 Z" fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/></g>`;
const sunflower = (x, y, r) =>
  `<g transform="translate(${x} ${y})"><g fill="#ffd23e" stroke="${S}" stroke-width="2">` +
  [0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<ellipse cx="0" cy="${-r}" rx="${(r * 0.42).toFixed(1)}" ry="${(r * 0.85).toFixed(1)}" transform="rotate(${a})"/>`).join('') +
  `</g><circle r="${(r * 0.6).toFixed(1)}" fill="#7a4a21" stroke="${S}" stroke-width="2"/></g>`;
const leaf = (x, y, rot) =>
  `<ellipse cx="${x}" cy="${y}" rx="4.5" ry="9" fill="#6faf5a" stroke="${S}" stroke-width="2" transform="rotate(${rot} ${x} ${y})"/>`;
const petalAt = (x, y, rot, c) =>
  `<path d="M${x} ${y - 6} C${x + 4} ${y - 3} ${x + 4} ${y + 3} ${x} ${y + 6} C${x - 4} ${y + 3} ${x - 4} ${y - 3} ${x} ${y - 6} Z" fill="${c}" stroke="${S}" stroke-width="1.4" opacity="0.85" transform="rotate(${rot} ${x} ${y})"/>`;
const stems =
  `<g stroke="#4e8f3f" stroke-width="3.5" stroke-linecap="round"><path d="M177 212 L182 192"/><path d="M189 212 L189 188"/><path d="M201 212 L197 192"/></g>`;
const cone = (p) =>
  `<path d="M165 240 L188 202 L218 240 Z" fill="${p}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<path d="M174 226 L205 226" stroke="#00000030" stroke-width="2.5"/>`;

// HAIR — soft styles: waves, braid over the shoulder, bun with a stem stuck in,
// short crop, curls, fringe, pigtails, long flowing locks. Takes (c).
const HAIR = [
  // soft crown waves
  (c) => `<path d="M52 118 C52 66 82 40 120 40 C158 40 188 66 188 118 C188 96 170 78 150 82 C150 62 96 62 90 82 C70 78 52 96 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // long wavy with side locks
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M48 120 C48 70 82 42 120 42 C158 42 192 70 192 120 C192 98 174 82 152 86 C152 66 88 66 88 86 C66 82 48 98 48 120 Z"/><path d="M50 108 C44 150 46 180 52 200 C60 190 62 176 66 158 C60 140 56 122 58 110 Z"/><path d="M190 108 C196 150 194 180 188 200 C180 190 178 176 174 158 C180 140 184 122 182 110 Z"/></g>`,
  // side braid over one shoulder
  (c) => `<path d="M54 118 C54 68 84 42 120 42 C156 42 186 68 186 118 C186 98 170 84 150 86 C150 66 90 66 90 86 C70 84 54 98 54 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M176 110 C192 132 192 160 184 190 C174 190 168 160 166 136 Z"/></g><g fill="none" stroke="${S}" stroke-width="2" opacity="0.4"><path d="M170 130 q11 6 14 0"/><path d="M169 146 q13 6 16 0"/><path d="M170 162 q11 6 14 0"/></g>`,
  // bun with a green stem stuck through it
  (c) => `<circle cx="120" cy="31" r="16" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M127 22 C134 12 142 8 152 8" fill="none" stroke="#5a9e4a" stroke-width="3.5" stroke-linecap="round"/><ellipse cx="154" cy="8" rx="7" ry="4" fill="#7bbf59" stroke="${S}" stroke-width="1.8" transform="rotate(18 154 8)"/><path d="M58 116 C58 74 86 46 120 46 C154 46 182 74 182 116 C182 98 168 86 150 88 C150 72 90 72 90 88 C72 86 58 98 58 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // short crop / pixie waves
  (c) => `<path d="M54 116 C54 70 84 44 120 44 C156 44 186 70 186 116 C180 104 170 98 160 102 C158 90 150 84 140 88 C136 78 126 76 118 82 C112 76 100 78 98 88 C88 84 78 90 78 100 C68 98 58 104 54 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // curly mop
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="72" cy="78" r="24"/><circle cx="104" cy="60" r="26"/><circle cx="140" cy="60" r="26"/><circle cx="170" cy="80" r="22"/><path d="M56 110 C56 74 84 48 120 48 C156 48 186 74 186 110 C186 94 170 84 150 86 C150 70 90 70 90 86 C70 84 56 94 56 110 Z"/></g>`,
  // scalloped fringe
  (c) => `<path d="M52 116 C52 66 84 42 120 42 C156 42 188 66 188 116 C188 116 180 118 172 112 C170 118 160 120 156 112 C154 118 144 120 140 112 C138 118 128 120 124 112 C122 118 112 120 108 112 C106 118 96 120 92 112 C90 118 80 120 76 112 C72 118 60 118 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // pigtails
  (c) => `<circle cx="52" cy="128" r="22" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="188" cy="128" r="22" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M56 116 C56 70 84 44 120 44 C156 44 184 70 184 116 C184 96 168 82 150 84 C150 68 90 68 90 84 C72 82 56 96 56 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // very long flowing locks to the shoulders
  (c) => `<path d="M48 122 C48 68 82 40 120 40 C158 40 192 68 192 122 C192 100 176 84 152 88 C152 66 88 66 88 88 C64 84 48 100 48 122 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M50 112 C40 150 44 190 50 210 C58 208 62 190 64 168 C58 150 54 130 56 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M190 112 C200 150 196 190 190 210 C182 208 178 190 176 168 C182 150 186 130 184 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

// HAIRFLOWER — the signature flower tucked in the hair / small flower crown.
// Sits ON the hair (accessory), takes the bloom colour (c).
const HAIRFLOWER = [
  () => '',
  () => '',
  // bloom tucked at the left ear
  (c) => flower(63, 110, 8, c, '#ffd166') + leaf(72, 100, -28),
  // bloom tucked at the right ear
  (c) => flower(177, 110, 8, c, '#fff3d6') + leaf(168, 100, 28),
  // little three-bloom crown on the hairline
  (c) => flower(90, 80, 7, c, '#fff3d6') + flower(120, 69, 8.5, '#fff3d6', '#ffd166') + flower(150, 80, 7, c, '#ffd166'),
  // daisy chain across the crown
  (c) => `<path d="M64 96 Q120 62 176 96" fill="none" stroke="#6fb04a" stroke-width="3"/>` +
    [[70, 91], [95, 76], [120, 70], [145, 76], [170, 91]].map(([x, y]) => flower(x, y, 6, c, '#fff3cf')).join(''),
  // double bloom stacked at the left temple
  (c) => flower(58, 112, 9, c, '#ffd166') + flower(73, 96, 7, '#fff3d6', '#ffd166') + leaf(50, 122, -20),
];

// PETALS — petals drifting down around the face. Takes the bloom colour (c).
const PETALS = [
  () => '',
  () => '',
  // a few drifting petals
  (c) => petalAt(40, 70, -24, c) + petalAt(200, 88, 30, c) + petalAt(52, 170, 12, c) + petalAt(196, 152, -18, c),
  // full petal shower
  (c) => petalAt(34, 64, -20, c) + petalAt(206, 58, 25, c) + petalAt(24, 122, 10, c) + petalAt(216, 122, -12, c) + petalAt(44, 190, 32, c) + petalAt(198, 184, -30, c) + petalAt(100, 26, 18, c) + petalAt(150, 30, -22, c),
  // petals with drifting pollen dots
  (c) => petalAt(38, 80, -18, c) + petalAt(202, 72, 24, c) + petalAt(210, 160, -14, c) +
    `<g fill="#ffd166" opacity="0.85"><circle cx="52" cy="56" r="2.4"/><circle cx="30" cy="102" r="2"/><circle cx="212" cy="96" r="2.4"/><circle cx="190" cy="52" r="2"/><circle cx="222" cy="140" r="2"/></g>`,
];

// BOUQUET — cradled at the right shoulder: roses, sunflowers, tulips,
// wildflowers, or a tall kraft-paper cone. Takes the bloom colour (c).
const BOUQUET = [
  () => '',
  () => '',
  // roses
  (c) => stems + leaf(170, 198, -35) + leaf(207, 197, 35) +
    rose(173, 188, 9, '#f5f0e6') + rose(206, 191, 8.5, '#ffb3c6') + rose(189, 177, 11, c) + cone('#d9b88a'),
  // sunflowers
  () => stems + leaf(168, 199, -30) + sunflower(177, 187, 11) + sunflower(203, 195, 9) + cone('#c9d8c5'),
  // tulips
  (c) => stems + leaf(206, 199, 30) + tulip(172, 190, c) + tulip(189, 178, '#ffd166') + tulip(206, 190, '#ff8c5a') + cone('#e6c8d2'),
  // wildflower mix with baby's breath
  (c) => stems +
    `<g fill="#ffffff"><circle cx="179" cy="171" r="2.2"/><circle cx="199" cy="174" r="2"/><circle cx="211" cy="183" r="2.2"/><circle cx="167" cy="180" r="2"/></g>` +
    flower(171, 192, 7, c, '#ffd166') + flower(188, 180, 8, '#c77dff', '#fff3d6') + flower(205, 192, 7, '#fff3d6', '#ffd166') + cone('#d9b88a'),
  // tall wrapped kraft-paper cone, mixed blooms
  (c) => `<g stroke="#4e8f3f" stroke-width="3" stroke-linecap="round"><path d="M172 210 L178 190"/><path d="M198 210 L196 188"/></g>` +
    leaf(206, 190, 38) + rose(170, 184, 8, c) + tulip(188, 174, '#ffd166') + flower(205, 186, 7, '#7ec8ff', '#fff3d6') +
    `<path d="M158 240 L187 194 L222 240 Z" fill="#d9b88a" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M170 222 L207 222" stroke="#00000030" stroke-width="2.5"/><path d="M166 228 L212 228" stroke="#b34a3a" stroke-width="3"/>`,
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

// EYES — avataaars-grade expression set (hearts, dizzy, crying, wink…) plus a
// hay-fever special. All entries share the cy 126 / cx 98 & 142 anchors.
const EYES = [
  // round open
  () => eyeO(98) + eyeO(142),
  // hearts — in love with the peonies
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X — too long in the pollen cloud
  () => xeye(98, 126) + xeye(142, 126),
  // crying — happy tears over a wedding order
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
  // itchy watery hay-fever squint with welling tears (theme)
  () => `<path d="M86 123 q12 8 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 123 q12 8 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` +
    tear(92) + tear(148) +
    `<g stroke="#e88a9a" stroke-width="2" stroke-linecap="round" opacity="0.8"><path d="M88 133 q10 3 20 0"/><path d="M132 133 q10 3 20 0"/></g>`,
];

const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M114 144 q6 5 12 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="114" cy="143" r="1.6" fill="${S}"/><circle cx="126" cy="143" r="1.6" fill="${S}"/>`,
];

// MOUTH — full avataaars-grade set. Takes (skin) for the puffed-cheek eating
// variant; the rest ignore it. Index 5 is vomit, 6 is scream, 11 is the sneeze.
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
  // vomit — cartoonish light-green stream over the chin (index 5)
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
  // mid-sneeze "ah-CHOO" — tilted open mouth, spray and a flying petal (theme)
  () => `<ellipse cx="121" cy="169" rx="11" ry="8" transform="rotate(-8 121 169)" fill="#7a2233" stroke="${S}" stroke-width="3.5"/>` +
    `<g stroke="#9ad0f0" stroke-width="2.5" stroke-linecap="round"><path d="M140 163 l10 -4"/><path d="M142 171 l11 1"/><path d="M140 178 l10 5"/></g>` +
    petalAt(160, 154, 24, '#ffb3c6'),
];

const BLUSH = [
  () => '',
  () => '',
  () => `<ellipse cx="82" cy="150" rx="9" ry="5" fill="#ff9aa2" opacity="0.6"/><ellipse cx="158" cy="150" rx="9" ry="5" fill="#ff9aa2" opacity="0.6"/>`,
  () => `<circle cx="80" cy="152" r="8" fill="#ff8fa3" opacity="0.55"/><circle cx="160" cy="152" r="8" fill="#ff8fa3" opacity="0.55"/><circle cx="77" cy="149" r="2.5" fill="#fff" opacity="0.6"/><circle cx="157" cy="149" r="2.5" fill="#fff" opacity="0.6"/>`,
];

const FRECKLES = [
  () => '',
  () => '',
  () => `<g fill="#8d5524" opacity="0.5">${[[100, 150], [108, 154], [92, 154], [140, 150], [132, 154], [148, 154]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2"/>`).join('')}</g>`,
];

// COLLAR — linen aprons and knotted blouses. Takes (apron, shirt).
const shoulders = (c) => `<path d="M54 240 L56 206 C84 222 156 222 184 206 L186 240 Z" fill="${c}"/>`;
const COLLAR = [
  // linen apron bib with shoulder straps and a crossed tie
  (a, sh) => gw(shoulders(sh) +
    `<path d="M96 226 L68 210 L74 202 L102 218 Z" fill="${a}"/><path d="M144 226 L172 210 L166 202 L138 218 Z" fill="${a}"/>` +
    `<path d="M90 240 L90 220 Q120 230 150 220 L150 240 Z" fill="${a}"/>`) +
    `<path d="M100 234 h40" stroke="#00000022" stroke-width="2.5"/>`,
  // apron with a big pocket and a bloom tucked in it
  (a, sh) => gw(shoulders(sh) + `<path d="M88 240 L88 216 Q120 226 152 216 L152 240 Z" fill="${a}"/>`) +
    `<rect x="102" y="228" width="36" height="12" rx="3" fill="#00000018"/>` +
    `<path d="M128 231 L124 239" stroke="#4e8f3f" stroke-width="2.5"/>` + flower(132, 224, 6, '#e8637c', '#ffd166'),
  // knotted blouse collar with hanging tails
  (a, sh) => gw(shoulders(sh) + `<path d="M100 204 L120 226 L140 204" fill="none"/>`) +
    `<g fill="${sh}" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M112 222 q8 -7 16 0 q-1 9 -8 9 q-7 0 -8 -9 Z"/><path d="M112 226 q-7 6 -8 12 q7 -2 12 -7 Z"/><path d="M128 226 q7 6 8 12 q-7 -2 -12 -7 Z"/></g>`,
  // ruffle-top apron
  (a, sh) => gw(shoulders(sh) +
    `<path d="M88 240 L88 218 Q96 210 104 218 Q112 210 120 218 Q128 210 136 218 Q144 210 152 218 L152 240 Z" fill="${a}"/>`) +
    `<path d="M120 220 V240" stroke="#00000018" stroke-width="2"/>`,
  // gardener's overalls with brass buttons
  (a, sh) => gw(shoulders(sh) +
    `<path d="M72 208 L92 236 L102 230 L84 204 Z" fill="${a}"/><path d="M168 208 L148 236 L138 230 L156 204 Z" fill="${a}"/>` +
    `<path d="M94 240 L94 226 L146 226 L146 240 Z" fill="${a}"/>`) +
    `<circle cx="98" cy="230" r="3" fill="#e0b32a" stroke="${S}" stroke-width="1.5"/><circle cx="142" cy="230" r="3" fill="#e0b32a" stroke="${S}" stroke-width="1.5"/>`,
];

// ACCESSORY — shop props: pruning snips, a ribbon spool, a bee buddy, a ladybug.
const ACCESSORY = [
  () => '',
  () => '',
  // pruning snips by the left shoulder
  () => `<g transform="translate(50 208) rotate(-16)"><g fill="#c9ccd1" stroke="${S}" stroke-width="2.4" stroke-linejoin="round"><path d="M-4 -22 C-11 -14 -9 -3 -2 2 L2 -2 C-3 -8 -2 -16 2 -19 Z"/><path d="M4 -22 C11 -14 9 -3 2 2 L-2 -2 C3 -8 2 -16 -2 -19 Z"/></g><circle cx="0" cy="0" r="2.6" fill="#e0b32a" stroke="${S}" stroke-width="1.4"/><g fill="#d64545" stroke="${S}" stroke-width="2.4" stroke-linejoin="round"><path d="M-3 3 C-10 9 -10 17 -5 21 C-2 16 -1 9 1 5 Z"/><path d="M3 3 C10 9 10 17 5 21 C2 16 1 9 -1 5 Z"/></g></g>`,
  // ribbon spool with a trailing ribbon
  () => `<g transform="translate(46 210)"><path d="M11 0 C22 4 18 14 30 17" fill="none" stroke="#e8637c" stroke-width="4"/><rect x="-9" y="-10" width="18" height="20" rx="2" fill="#e8637c" stroke="${S}" stroke-width="2.5"/><path d="M-9 -3 h18 M-9 4 h18" stroke="#00000026" stroke-width="1.6"/><rect x="-13" y="-12" width="5" height="24" rx="2" fill="#b98a5a" stroke="${S}" stroke-width="2"/><rect x="8" y="-12" width="5" height="24" rx="2" fill="#b98a5a" stroke="${S}" stroke-width="2"/></g>`,
  // bee buddy on a dotted flight path
  () => `<g transform="translate(30 66)"><path d="M-8 12 q-10 8 -6 18" fill="none" stroke="${S}" stroke-width="1.6" stroke-dasharray="3 3" opacity="0.5"/><circle cx="-4" cy="-8" r="4" fill="#ffffff" opacity="0.9" stroke="${S}" stroke-width="1.5"/><circle cx="4" cy="-8" r="4" fill="#ffffff" opacity="0.9" stroke="${S}" stroke-width="1.5"/><ellipse cx="0" cy="0" rx="7.5" ry="6" fill="#ffd23e" stroke="${S}" stroke-width="2.4"/><path d="M-2.5 -5.5 V5.5 M2.5 -5 V5" stroke="${S}" stroke-width="2"/><circle cx="5.5" cy="-1.5" r="1" fill="${S}"/></g>`,
  // ladybug resting on the cheek
  () => `<g transform="translate(160 140)"><ellipse cx="0" cy="0" rx="7" ry="8" fill="#e0483f" stroke="${S}" stroke-width="2"/><path d="M0 -8 V8" stroke="${S}" stroke-width="1.8"/><path d="M-7 -5 a7 5 0 0 1 14 0 Z" fill="#2a2030"/><g fill="#2a2030"><circle cx="-3.5" cy="1.5" r="1.4"/><circle cx="3.5" cy="1.5" r="1.4"/><circle cx="-2.6" cy="5.5" r="1.2"/><circle cx="2.6" cy="5.5" r="1.2"/></g></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, flowerColor: FLOWERC, apronColor: APRONC, shirtColor: SHIRTC, hair: HAIR, hairFlower: HAIRFLOWER, petals: PETALS, bouquet: BOUQUET, collar: COLLAR, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, blush: BLUSH, freckles: FRECKLES, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const flowerc = p('flowerColor');
  const apronC = p('apronColor');
  const shirtC = p('shirtColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    neck(skin),
    ears(skin),
    head(skin),
    p('collar')(apronC, shirtC),
    p('blush')(),
    p('freckles')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    p('hair')(hairc),
    // The tucked bloom / flower crown sits on the hair, in front of it.
    p('hairFlower')(flowerc),
    p('bouquet')(flowerc),
    p('accessory')(),
    p('petals')(flowerc),
  ];
  return svgDoc(options.size, layers);
}
