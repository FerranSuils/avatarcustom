/*!
 * "golem" — seed-composed 2D avatar style. Stone-and-magic golems: a chiseled
 * rock head built from angular facets, a glowing rune carved into the brow,
 * cracks that leak inner light, optional moss and vines, pebble "ears", and
 * eyes that glow with rune-light. Collars are boulder shoulders, carved chests
 * or moss blankets; props include pebbles orbiting the head, a bird nesting up
 * top, crystal shards and an ancient tablet. All parts are authored on the
 * shared template (viewBox 0 0 240 240, face at cx=120) so every combination
 * lines up. Expression-rich (avataaars-grade mouths and eyes) with a
 * cracked-mouth rumble and a crumbling dizzy X-X. Add entries for variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('golem');
const S = '#2a2b2e';
const W = 4;

// Stone "skins": granite, mossy stone, sandstone, obsidian, terracotta, marble…
const STONE = ['#8a8f94', '#6b7076', '#a7adb3', '#7c8a72', '#c9b48a', '#b39c6e', '#3a3f47', '#b5764f', '#e6e4de', '#79848f', '#55595f', '#a5674f'];
// Rune-light / glow colors — eyes, runes and cracks share one per golem.
const GLOW = ['#6ad0ff', '#8affd4', '#c79bff', '#ff9d5c', '#ffe066', '#7cff6a', '#ff6ad0', '#5cf0ff'];
// Cavern, ruins green, dusk purple, lava glow, mist, slate.
const BG = ['#3a3d44', '#2b2e34', '#3c5040', '#48604a', '#3a2f4f', '#2a1f3f', '#5a2a22', '#6e3320', '#aeb4bc', '#c3c9d0', '#4a525c', '#39434f', '#8a7a5c'];

const gw = (inner) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${inner}</g>`;

// Pebble "ears" — rough rocks tucked at the sides (cy≈132).
const ears = (c) =>
  `<path d="M58 116 C40 114 34 138 48 152 C64 162 76 150 73 134 C71 122 68 117 58 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<path d="M182 116 C200 114 206 138 192 152 C176 162 164 150 167 134 C169 122 172 117 182 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const head = (c) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;

// ---- Chiseled facets: translucent highlight/shadow planes + seam lines, so the
// rock reads as carved on any stone color. Always present (signature look). ----
const hi = (d) => `<path d="${d}" fill="#ffffff" opacity="0.13"/>`;
const sh = (d) => `<path d="${d}" fill="#000000" opacity="0.15"/>`;
const seam = (d) => `<path d="${d}" fill="none" stroke="${S}" stroke-width="2" opacity="0.45" stroke-linecap="round" stroke-linejoin="round"/>`;

const FACET = [
  // subtle chisel — temple planes and a jaw plane
  () => hi('M56 98 L80 68 L84 106 Z') + sh('M184 98 L160 68 L156 106 Z') + sh('M100 198 L120 208 L140 198 L130 184 L110 184 Z') + seam('M84 106 L104 132 M156 106 L136 132'),
  // heavy angular — forehead wedge, cheek planes, chin
  () => hi('M120 56 L98 96 L142 96 Z') + sh('M60 100 L92 96 L84 142 L60 132 Z') + hi('M180 100 L148 96 L156 142 L180 132 Z') + sh('M104 186 L120 204 L136 186 Z') + seam('M120 56 L120 96 M92 96 L86 150 M148 96 L154 150'),
  // brow shelf + faceted nose bridge
  () => sh('M86 100 L154 100 L150 112 L90 112 Z') + hi('M115 116 L125 116 L123 152 L117 152 Z') + hi('M58 104 L82 74 L88 104 Z') + seam('M70 150 L92 168 M170 150 L148 168'),
  // big slab facets down the sides
  () => sh('M52 120 L80 110 L78 172 L56 168 Z') + hi('M188 120 L160 110 L162 172 L184 168 Z') + sh('M96 202 L144 202 L138 184 L102 184 Z') + seam('M80 110 L96 152 M160 110 L144 152'),
  // crystalline — many small facets
  () => hi('M62 92 L84 72 L86 100 Z') + sh('M96 84 L84 100 L104 104 Z') + hi('M120 60 L108 92 L132 92 Z') + sh('M156 84 L168 100 L148 104 Z') + hi('M178 92 L156 72 L154 100 Z') + sh('M66 146 L86 138 L82 166 Z') + hi('M174 146 L154 138 L158 166 Z') + seam('M108 92 L120 108 L132 92'),
];

// ---- Rune carved into the brow (glowing). Takes the glow color. ----
const gg = (g, d) => `<path d="${d}" fill="none" stroke="${g}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>`;
const runeGlow = (g, inner) => `<circle cx="120" cy="94" r="16" fill="${g}" opacity="0.18"/>${inner}`;
const RUNE = [
  () => '',
  // arrow / tiwaz
  (g) => runeGlow(g, gg(g, 'M120 84 L120 105') + gg(g, 'M111 93 L120 84 L129 93')),
  // diamond
  (g) => runeGlow(g, gg(g, 'M120 83 L132 94 L120 105 L108 94 Z')),
  // algiz
  (g) => runeGlow(g, gg(g, 'M120 105 L120 84') + gg(g, 'M110 92 L120 84 L130 92') + gg(g, 'M112 100 L120 94 L128 100')),
  // barred H
  (g) => runeGlow(g, gg(g, 'M113 84 L113 105') + gg(g, 'M127 84 L127 105') + gg(g, 'M113 94 L127 94')),
  // circle-dot
  (g) => runeGlow(g, `<circle cx="120" cy="94" r="11" fill="none" stroke="${g}" stroke-width="3.5"/><circle cx="120" cy="94" r="2.6" fill="${g}"/>`),
  // Z sigil
  (g) => runeGlow(g, gg(g, 'M110 84 L130 84 L110 104 L130 104')),
  // starburst
  (g) => runeGlow(g, gg(g, 'M108 94 L132 94 M120 84 L120 104 M112 86 L128 102 M128 86 L112 102')),
];

// ---- Cracks with inner glow. Takes the glow color. ----
const crk = (g, d) => `<path d="${d}" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${g}" stroke-width="1.6" stroke-linecap="round" opacity="0.9"/>`;
const CRACK = [
  () => '',
  // right cheek
  (g) => crk(g, 'M150 118 L156 132 L150 144 L158 158'),
  // forehead
  (g) => crk(g, 'M112 58 L118 74 L110 86 L116 100'),
  // left jaw
  (g) => crk(g, 'M74 150 L82 164 L74 176 L84 190'),
  // several
  (g) => crk(g, 'M150 116 L156 130 L150 142') + crk(g, 'M86 96 L92 108 L84 120') + crk(g, 'M116 182 L122 194 L114 204'),
  // big diagonal
  (g) => crk(g, 'M62 96 L86 120 L78 140 L96 162'),
];

// ---- Moss & vines (optional, mostly none). ----
const mossPatch = (x, y, s = 1) =>
  `<g fill="#5a7a3a">${[[0, 0, 7], [10, -4, 5], [-9, -3, 5], [4, -9, 4], [-4, 7, 4]].map(([dx, dy, r]) => `<circle cx="${x + dx * s}" cy="${y + dy * s}" r="${r * s}"/>`).join('')}</g>` +
  `<g fill="#7a9a4a">${[[2, -3, 3], [-6, 1, 2.4], [7, 2, 2.4]].map(([dx, dy, r]) => `<circle cx="${x + dx * s}" cy="${y + dy * s}" r="${r * s}"/>`).join('')}</g>`;
const MOSS = [
  () => '',
  () => '',
  // patches on the crown
  () => mossPatch(80, 52) + mossPatch(150, 48, 0.9),
  // hanging vine down the right side
  () => `<path d="M150 40 C172 62 170 92 158 122" fill="none" stroke="#46602e" stroke-width="3.5"/>` +
    `<g fill="#5a7a3a">${[[164, 62], [162, 84], [156, 106]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="4" transform="rotate(35 ${x} ${y})"/>`).join('')}</g>` + mossPatch(120, 42, 0.85),
  // moss on the crown and a cheek
  () => mossPatch(112, 44) + mossPatch(70, 150, 0.85),
];

// ---- Brows: carved stone ridges (6). ----
const BROWS = [
  () => `<path d="M84 106 h26" stroke="${S}" stroke-width="7" stroke-linecap="round"/><path d="M130 106 h26" stroke="${S}" stroke-width="7" stroke-linecap="round"/>`,
  () => `<path d="M84 104 L110 111" stroke="${S}" stroke-width="7" stroke-linecap="round"/><path d="M156 104 L130 111" stroke="${S}" stroke-width="7" stroke-linecap="round"/>`,
  () => `<path d="M86 102 q13 -7 26 0" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M128 102 q13 -7 26 0" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  () => `<rect x="84" y="102" width="26" height="7" rx="2" fill="${S}" transform="rotate(6 97 105)"/><rect x="130" y="102" width="26" height="7" rx="2" fill="${S}" transform="rotate(-6 143 105)"/>`,
  // cracked ridge (a chip out of the left brow)
  () => `<path d="M84 106 h12 M100 106 h10" stroke="${S}" stroke-width="7" stroke-linecap="round"/><path d="M130 106 h26" stroke="${S}" stroke-width="7" stroke-linecap="round"/>`,
  // one raised
  () => `<path d="M84 107 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M130 100 q13 -5 26 1" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

// ---- Eyes glow with rune-light. Takes the glow color (10 variants). ----
const socket = (cx) => `<ellipse cx="${cx}" cy="126" rx="13" ry="11" fill="#00000028"/>`;
const orb = (cx, g, r = 7) => `<circle cx="${cx}" cy="126" r="${r + 5}" fill="${g}" opacity="0.28"/><circle cx="${cx}" cy="126" r="${r}" fill="${g}"/><circle cx="${cx - 2}" cy="123" r="2" fill="#ffffff" opacity="0.75"/>`;
const diamondEye = (cx, g) => `<circle cx="${cx}" cy="126" r="11" fill="${g}" opacity="0.25"/><path d="M${cx} 116 L${cx + 8} 126 L${cx} 136 L${cx - 8} 126 Z" fill="${g}"/>`;
const xeyeG = (cx, g) => `<path d="M${cx - 8} 118 L${cx + 8} 134 M${cx + 8} 118 L${cx - 8} 134" stroke="${g}" stroke-width="5" stroke-linecap="round"/>`;
const heartG = (cx, g) => `<circle cx="${cx}" cy="126" r="12" fill="${g}" opacity="0.22"/><path d="M${cx} 134 C${cx - 10} 126 ${cx - 9} 117 ${cx - 4} 117 C${cx - 1.5} 117 ${cx} 119 ${cx} 121 C${cx} 119 ${cx + 1.5} 117 ${cx + 4} 117 C${cx + 9} 117 ${cx + 10} 126 ${cx} 134 Z" fill="${g}"/>`;
const molten = (cx, g) => `<path d="M${cx} 137 C${cx - 3} 148 ${cx - 3} 156 ${cx} 158 C${cx + 3} 156 ${cx + 3} 148 ${cx} 137 Z" fill="${g}" opacity="0.9"/>`;

const EYES = [
  // glowing orbs
  (g) => socket(98) + socket(142) + orb(98, g) + orb(142, g),
  // rune diamonds
  (g) => socket(98) + socket(142) + diamondEye(98, g) + diamondEye(142, g),
  // dizzy X-X — crumbling
  (g) => xeyeG(98, g) + xeyeG(142, g),
  // hearts — dazzled by gems
  (g) => heartG(98, g) + heartG(142, g),
  // crying molten light
  (g) => socket(98) + socket(142) + orb(98, g) + orb(142, g) + molten(92, g) + molten(148, g),
  // wink
  (g) => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${g}" stroke-width="4" stroke-linecap="round"/>` + socket(142) + orb(142, g),
  // squint-happy glow
  (g) => `<path d="M87 128 Q98 118 109 128" fill="none" stroke="${g}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 118 153 128" fill="none" stroke="${g}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  (g) => socket(98) + socket(142) + orb(98, g, 10) + orb(142, g, 10),
  // closed content (dim carved arcs)
  () => `<path d="M88 123 Q98 132 108 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 123 Q142 132 152 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side glance
  (g) => socket(98) + socket(142) + `<circle cx="102" cy="126" r="6" fill="${g}"/><circle cx="146" cy="126" r="6" fill="${g}"/>`,
];

// ---- Chiseled stone nose (5). Strokes carve into the base stone. ----
const NOSE = [
  () => `<path d="M120 130 L111 150 L120 157 L129 150 Z" fill="#00000018" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M114 152 h12" stroke="${S}" stroke-width="2"/>`,
  () => `<path d="M112 132 L112 152 Q120 158 128 152 L128 132" fill="#00000014" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // broken stub with a chip
  () => `<path d="M114 134 L112 150 L120 154 L127 149 L126 138" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/><path d="M120 141 l5 -3" stroke="${S}" stroke-width="2"/>`,
  // angular beak
  () => `<path d="M120 128 L110 152 L124 156 Z" fill="#00000018" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // flat triangle
  () => `<path d="M113 152 L120 134 L127 152 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
];

// ---- Mouth: full avataaars-grade set (12). Takes (stone, glow); index 4 is
// the cracked-mouth rumble, index 5 spews glowing energy over the chin. ----
const MOUTH = [
  // carved smile
  () => `<path d="M104 164 Q120 178 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big laugh — dark cavity with an inner glow
  (c, g) => `<path d="M100 160 Q120 166 140 160 Q138 186 120 190 Q102 186 100 160 Z" fill="#1a1410" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M106 164 q14 4 28 0" fill="none" stroke="${g}" stroke-width="2" opacity="0.8"/>`,
  // grimace — stone teeth grid
  () => `<rect x="96" y="158" width="48" height="20" rx="5" fill="#ffffff" opacity="0.14" stroke="${S}" stroke-width="3.5"/><path d="M108 158 v20 M120 158 v20 M132 158 v20" stroke="${S}" stroke-width="2"/><path d="M96 168 h48" stroke="${S}" stroke-width="2"/>`,
  // serious flat line
  () => `<path d="M104 168 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // cracked-mouth rumble (theme) — jagged glowing maw
  (c, g) => `<path d="M96 162 L108 168 L118 160 L128 168 L140 162 L134 176 L120 184 L106 176 Z" fill="#1a1410" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><path d="M104 168 L118 164 L132 168" fill="none" stroke="${g}" stroke-width="2" opacity="0.9"/><circle cx="120" cy="172" r="14" fill="${g}" opacity="0.15"/>`,
  // vomit — a stream of glowing energy over the chin (index 5)
  (c, g) => `<path d="M104 158 Q120 152 136 158 Q136 170 120 174 Q104 170 104 158 Z" fill="#1a1410" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M108 164 C104 180 103 194 107 204 Q120 212 133 204 C137 194 136 180 132 164 Q120 172 108 164 Z" fill="${g}" opacity="0.85"/>` +
    `<path d="M120 168 C118 182 118 194 120 204" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.7"/>` +
    `<circle cx="106" cy="205" r="3" fill="${g}"/><circle cx="134" cy="203" r="2.6" fill="${g}"/><circle cx="120" cy="210" r="2.4" fill="${g}"/>`,
  // scream — huge dark maw (index 6)
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#140f0c" stroke="${S}" stroke-width="4" stroke-linejoin="round"/>`,
  // eating / chewing — puffed stone cheeks (takes stone)
  (c) => `<circle cx="94" cy="161" r="12" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="146" cy="161" r="12" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sad frown
  () => `<path d="M104 176 Q120 160 136 176" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // tongue out — glowing
  (c, g) => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="${g}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // disbelief wavy
  () => `<path d="M102 168 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // grumbling smirk
  () => `<path d="M106 166 q14 7 28 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

// ---- Collar: boulder shoulders / carved chest / moss blanket. Takes (stone, glow). ----
const shouldersBase = (c) => `<path d="M44 240 L48 210 C82 228 158 228 192 210 L196 240 Z" fill="${c}"/>`;
const COLLAR = [
  // boulder shoulders
  (c) => gw(shouldersBase(c) + `<circle cx="68" cy="224" r="16" fill="${c}"/><circle cx="120" cy="230" r="20" fill="${c}"/><circle cx="172" cy="224" r="16" fill="${c}"/>`),
  // carved stone chest with a glowing rune
  (c, g) => gw(shouldersBase(c) + `<rect x="96" y="212" width="48" height="28" rx="4" fill="${c}"/>`) + `<path d="M62 218 h30 M148 218 h30" stroke="${S}" stroke-width="2" opacity="0.5"/><path d="M120 218 L120 236 M112 227 L128 227" stroke="${g}" stroke-width="2.5" stroke-linecap="round" opacity="0.9"/>`,
  // moss blanket over the shoulders
  (c) => gw(shouldersBase('#5a7a3a')) + `<g fill="#7a9a4a">${[[66, 220], [92, 226], [120, 228], [148, 226], [174, 220]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6"/>`).join('')}</g><g fill="#46602e">${[[80, 224], [120, 220], [160, 224]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g>`,
  // cracked slab shoulders with an inner glow
  (c, g) => gw(shouldersBase(c)) + crk(g, 'M78 214 L92 224 L84 234') + crk(g, 'M162 214 L148 224 L156 234'),
  // rubble pile
  (c) => gw(shouldersBase(c)) + `<g fill="${c}" stroke="${S}" stroke-width="2.5">${[[70, 228, 9], [96, 234, 7], [120, 230, 8], [146, 234, 7], [172, 228, 9]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`,
];

// ---- Accessories: orbiting pebbles, a nesting bird, crystal shards, a tablet.
// Takes (stone, glow). Two none entries. ----
const pebble = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${S}" stroke-width="2.5"/><circle cx="${x - r / 3}" cy="${y - r / 3}" r="${r / 3}" fill="#ffffff" opacity="0.2"/>`;
const ACCESSORY = [
  () => '',
  () => '',
  // pebbles orbiting the head
  (c) => `<g opacity="0.3" stroke="${S}" stroke-width="1.5" fill="none"><path d="M40 96 q-8 30 20 44"/><path d="M200 104 q10 -30 -16 -46"/></g>` + pebble(38, 92, 8, c) + pebble(204, 108, 7, c) + pebble(60, 40, 6, c) + pebble(188, 52, 6, c),
  // a tiny bird nesting on the head
  (c) => `<g stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M100 34 Q120 24 140 34 Q120 40 100 34 Z" fill="#7a5230"/><path d="M104 33 h32 M108 30 h26" stroke="#5c3a1e" fill="none"/><circle cx="120" cy="24" r="9" fill="#e0a04a"/><circle cx="120" cy="18" r="6" fill="#e0a04a"/><path d="M126 18 l6 2 l-6 2 Z" fill="#d46a2a"/></g><circle cx="122" cy="17" r="1.4" fill="${S}"/>`,
  // glowing crystal shards by the shoulder
  (c, g) => `<g transform="translate(48 200)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M-2 16 L-10 -8 L-2 -20 L4 -8 Z" fill="${g}" opacity="0.9"/><path d="M6 16 L2 -2 L10 -12 L14 2 Z" fill="${g}" opacity="0.7"/><circle cx="0" cy="20" r="16" fill="${g}" opacity="0.15" stroke="none"/></g>`,
  // an ancient tablet with rune rows
  (c, g) => `<g transform="translate(196 210) rotate(8)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-16" y="-22" width="30" height="44" rx="4" fill="${c}"/></g><g stroke="${g}" stroke-width="2" stroke-linecap="round" opacity="0.9"><path d="M184 194 h18 M184 202 h18 M184 210 h12"/></g>`,
];

const CATS = { bg: BG, stone: STONE, glow: GLOW, facet: FACET, rune: RUNE, crack: CRACK, moss: MOSS, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, collar: COLLAR, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const stone = p('stone');
  const glow = p('glow');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    ears(stone),
    head(stone),
    p('collar')(stone, glow),
    p('facet')(),
    p('crack')(glow),
    p('brows')(),
    p('eyes')(glow),
    p('nose')(),
    p('mouth')(stone, glow),
    p('rune')(glow),
    p('moss')(),
    p('accessory')(stone, glow),
  ];
  return svgDoc(options.size, layers);
}
