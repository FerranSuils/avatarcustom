/*!
 * "gargoyle" — seed-composed 2D avatar style. Cathedral stone grotesques (fun,
 * not scary): a chiseled stone head with a snouted, fanged grimace, a heavy
 * carved brow, bat-like or ram HORNS up top, big pointed bat EARS, moss/lichen
 * patches and glowing cracks, little stone wings peeking behind, all perched on
 * a stone ledge (they're waterspouts!). Eyes are blank weathered stone or glow
 * with rune-light. Every part is authored on the shared template (viewBox
 * 0 0 240 240, face at cx=120) so every combination lines up. Expression-rich
 * (avataaars-grade mouths + eyes) with a stone grimace and a crumbling dizzy
 * X-X. Add entries to any array for variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('gargoyle');
const S = '#2a2b2e';
const W = 4;

// Stone "skins": granite, mossy stone, sandstone, weathered, dark basalt, marble…
const STONE = ['#8a8f94', '#6b7076', '#a7adb3', '#7c8a72', '#c9b48a', '#b39c6e', '#3a3f47', '#b5764f', '#e6e4de', '#79848f', '#55595f', '#a5674f'];
// Rune-light glow — eyes, cracks and some mouths share one per gargoyle.
const GLOW = ['#6ad0ff', '#8affd4', '#c79bff', '#ff9d5c', '#ffe066', '#7cff6a', '#ff6ad0', '#5cf0ff'];
// Cathedral stone, storm grey, gothic night, sunset gargoyle, moss green.
const BG = ['#4a4f57', '#3a3f47', '#2a2e36', '#20222c', '#3c4a3f', '#2f3d33', '#5a4a3a', '#6e5a3a', '#7a5a4a', '#5a3a3a', '#8a8f96', '#6b7076', '#40384a'];

// Tonal accents keep horns/wings/ledge in-family with the stone colour.
const clamp = (x) => Math.max(0, Math.min(255, Math.round(x)));
const shade = (hex, f) => {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  if (f <= 1) { r *= f; g *= f; b *= f; }
  else { const t = f - 1; r += (255 - r) * t; g += (255 - g) * t; b += (255 - b) * t; }
  return `#${((1 << 24) | (clamp(r) << 16) | (clamp(g) << 8) | clamp(b)).toString(16).slice(1)}`;
};
// Mirror a left-side fragment across x=120 so pairs stay symmetric.
const pair = (m) => `${m}<g transform="translate(240 0) scale(-1 1)">${m}</g>`;
const gw = (inner) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${inner}</g>`;

const head = (c) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;

// ---- Big pointed bat EARS at the sides (5). Take stone colour, drawn behind. ----
const EARS = [
  // tall pointed bat ears
  (c) => pair(`<path d="M66 118 L34 74 L48 128 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M58 112 L44 92 L52 118 Z" fill="#00000022"/>`),
  // wide flared bat ears
  (c) => pair(`<path d="M66 122 L28 104 L34 78 L54 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`),
  // ram-curled ears
  (c) => pair(`<path d="M64 120 C40 116 30 96 42 84 C40 100 54 108 68 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`),
  // short chipped stone ears
  (c) => pair(`<path d="M62 116 L46 96 L44 112 L54 122 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`),
  // droopy pointed ears
  (c) => pair(`<path d="M62 118 C44 118 30 132 30 150 C44 142 54 132 66 128 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`),
];

// ---- Chiseled facets (translucent planes + seam lines) so the rock reads as
// carved on any colour. Always present (signature). Reused idea from golem. ----
const hi = (d) => `<path d="${d}" fill="#ffffff" opacity="0.13"/>`;
const sh = (d) => `<path d="${d}" fill="#000000" opacity="0.15"/>`;
const seam = (d) => `<path d="${d}" fill="none" stroke="${S}" stroke-width="2" opacity="0.45" stroke-linecap="round" stroke-linejoin="round"/>`;
const FACET = [
  () => hi('M56 98 L80 68 L84 106 Z') + sh('M184 98 L160 68 L156 106 Z') + sh('M100 198 L120 208 L140 198 L130 184 L110 184 Z') + seam('M84 106 L104 132 M156 106 L136 132'),
  () => hi('M120 56 L98 96 L142 96 Z') + sh('M60 100 L92 96 L84 142 L60 132 Z') + hi('M180 100 L148 96 L156 142 L180 132 Z') + sh('M104 186 L120 204 L136 186 Z') + seam('M120 56 L120 96 M92 96 L86 150 M148 96 L154 150'),
  () => sh('M86 100 L154 100 L150 112 L90 112 Z') + hi('M115 116 L125 116 L123 152 L117 152 Z') + hi('M58 104 L82 74 L88 104 Z') + seam('M70 150 L92 168 M170 150 L148 168'),
  () => sh('M52 120 L80 110 L78 172 L56 168 Z') + hi('M188 120 L160 110 L162 172 L184 168 Z') + sh('M96 202 L144 202 L138 184 L102 184 Z') + seam('M80 110 L96 152 M160 110 L144 152'),
  () => hi('M62 92 L84 72 L86 100 Z') + sh('M96 84 L84 100 L104 104 Z') + hi('M120 60 L108 92 L132 92 Z') + sh('M156 84 L168 100 L148 104 Z') + hi('M178 92 L156 72 L154 100 Z') + seam('M108 92 L120 108 L132 92'),
];

// ---- Cracks with inner glow (6). Take the glow colour. ----
const crk = (g, d) => `<path d="${d}" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${g}" stroke-width="1.6" stroke-linecap="round" opacity="0.9"/>`;
const CRACK = [
  () => '',
  (g) => crk(g, 'M150 118 L156 132 L150 144 L158 158'),
  (g) => crk(g, 'M112 58 L118 74 L110 86 L116 100'),
  (g) => crk(g, 'M74 150 L82 164 L74 176 L84 190'),
  (g) => crk(g, 'M150 116 L156 130 L150 142') + crk(g, 'M86 96 L92 108 L84 120') + crk(g, 'M116 182 L122 194 L114 204'),
  (g) => crk(g, 'M62 96 L86 120 L78 140 L96 162'),
];

// ---- Carved stone brow ridges (6). ----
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

// ---- Eyes: blank weathered stone OR glowing rune-light (10). Take glow. ----
const socket = (cx) => `<ellipse cx="${cx}" cy="126" rx="13" ry="11" fill="#00000028"/>`;
const orb = (cx, g, r = 7) => `<circle cx="${cx}" cy="126" r="${r + 5}" fill="${g}" opacity="0.28"/><circle cx="${cx}" cy="126" r="${r}" fill="${g}"/><circle cx="${cx - 2}" cy="123" r="2" fill="#ffffff" opacity="0.75"/>`;
const blankEye = (cx) => `<ellipse cx="${cx}" cy="126" rx="11" ry="9" fill="#ffffff" opacity="0.5"/><ellipse cx="${cx}" cy="126" rx="11" ry="9" fill="none" stroke="${S}" stroke-width="2.5"/><circle cx="${cx}" cy="126" r="3" fill="#00000030"/>`;
const xeyeG = (cx, g) => `<path d="M${cx - 8} 118 L${cx + 8} 134 M${cx + 8} 118 L${cx - 8} 134" stroke="${g}" stroke-width="5" stroke-linecap="round"/>`;
const heartG = (cx, g) => `<circle cx="${cx}" cy="126" r="12" fill="${g}" opacity="0.22"/><path d="M${cx} 134 C${cx - 10} 126 ${cx - 9} 117 ${cx - 4} 117 C${cx - 1.5} 117 ${cx} 119 ${cx} 121 C${cx} 119 ${cx + 1.5} 117 ${cx + 4} 117 C${cx + 9} 117 ${cx + 10} 126 ${cx} 134 Z" fill="${g}"/>`;
const molten = (cx, g) => `<path d="M${cx} 137 C${cx - 3} 148 ${cx - 3} 156 ${cx} 158 C${cx + 3} 156 ${cx + 3} 148 ${cx} 137 Z" fill="${g}" opacity="0.9"/>`;
const EYES = [
  // glowing orbs
  (g) => socket(98) + socket(142) + orb(98, g) + orb(142, g),
  // blank weathered stone (no glow)
  () => blankEye(98) + blankEye(142),
  // dizzy X-X — crumbling
  (g) => xeyeG(98, g) + xeyeG(142, g),
  // hearts — smitten with a pretty pigeon
  (g) => heartG(98, g) + heartG(142, g),
  // crying molten light
  (g) => socket(98) + socket(142) + orb(98, g) + orb(142, g) + molten(92, g) + molten(148, g),
  // wink
  (g) => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${g}" stroke-width="4" stroke-linecap="round"/>` + socket(142) + orb(142, g),
  // squint-happy glow
  (g) => `<path d="M87 128 Q98 118 109 128" fill="none" stroke="${g}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 118 153 128" fill="none" stroke="${g}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  (g) => socket(98) + socket(142) + orb(98, g, 10) + orb(142, g, 10),
  // closed content (carved arcs, no glow)
  () => `<path d="M88 123 Q98 132 108 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 123 Q142 132 152 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side glance
  (g) => socket(98) + socket(142) + `<circle cx="102" cy="126" r="6" fill="${g}"/><circle cx="146" cy="126" r="6" fill="${g}"/>`,
];

// ---- Snouted stone muzzle (raised patch + nostrils) (5). Take stone. ----
const SNOUT = [
  (c) => `<path d="M102 138 Q120 130 138 138 Q144 152 138 166 Q120 174 102 166 Q96 152 102 138 Z" fill="${shade(c, 1.12)}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><ellipse cx="112" cy="156" rx="3.2" ry="4.5" fill="${S}"/><ellipse cx="128" cy="156" rx="3.2" ry="4.5" fill="${S}"/>`,
  (c) => `<path d="M96 140 Q120 132 144 140 Q150 154 144 166 Q120 172 96 166 Q90 154 96 140 Z" fill="${shade(c, 1.14)}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M120 140 L120 164" stroke="${shade(c, 0.85)}" stroke-width="2"/><ellipse cx="110" cy="156" rx="3.5" ry="4.5" fill="${S}"/><ellipse cx="130" cy="156" rx="3.5" ry="4.5" fill="${S}"/>`,
  // short pig-like snout
  (c) => `<ellipse cx="120" cy="152" rx="20" ry="15" fill="${shade(c, 1.14)}" stroke="${S}" stroke-width="${W}"/><ellipse cx="112" cy="152" rx="3" ry="5" fill="${S}"/><ellipse cx="128" cy="152" rx="3" ry="5" fill="${S}"/>`,
  // chipped angular muzzle
  (c) => `<path d="M104 136 L136 136 L142 158 L128 170 L112 170 L98 158 Z" fill="${shade(c, 1.1)}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><ellipse cx="113" cy="154" rx="3" ry="4.5" fill="${S}"/><ellipse cx="127" cy="154" rx="3" ry="4.5" fill="${S}"/>`,
  // broad flat nose bridge
  (c) => `<path d="M108 134 L132 134 Q140 152 132 168 L108 168 Q100 152 108 134 Z" fill="${shade(c, 1.12)}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M114 158 q6 4 12 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="112" cy="152" rx="2.6" ry="4" fill="${S}"/><ellipse cx="128" cy="152" rx="2.6" ry="4" fill="${S}"/>`,
];

// ---- Mouth: full avataaars-grade set (12). Take (stone, glow). Index 6 scream,
// index 7 eating (uses stone). A gaping spout (index 11) reads as a waterspout. ----
const teeth = '#e6e4de';
const MOUTH = [
  // stone grimace — teeth grid (signature)
  () => `<rect x="96" y="170" width="48" height="20" rx="5" fill="#ffffff" opacity="0.14" stroke="${S}" stroke-width="3.5"/><path d="M108 170 v20 M120 170 v20 M132 170 v20" stroke="${S}" stroke-width="2"/><path d="M96 180 h48" stroke="${S}" stroke-width="2"/>`,
  // big laugh — dark cavity with an inner glow
  (c, g) => `<path d="M100 168 Q120 174 140 168 Q138 192 120 196 Q102 192 100 168 Z" fill="#1a1410" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M106 172 q14 4 28 0" fill="none" stroke="${g}" stroke-width="2" opacity="0.8"/>`,
  // fanged snarl — jagged stone fangs
  () => `<path d="M98 172 Q120 190 142 172 Z" fill="#1a1410" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M103 173 l5 11 5 -11 Z" fill="${teeth}"/><path d="M116 174 l4 9 4 -9 Z" fill="${teeth}"/><path d="M132 173 l5 11 5 -11 Z" fill="${teeth}"/>`,
  // serious flat line
  () => `<path d="M104 176 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // wide toothy grin
  () => `<path d="M100 170 Q120 184 140 170 Z" fill="#1a1410" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 170 h40" stroke="${S}" stroke-width="3"/><path d="M110 170 v9 M120 171 v11 M130 170 v9" stroke="${teeth}" stroke-width="2.5"/>`,
  // tongue out
  (c, g) => `<path d="M104 170 Q120 184 136 170" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 176 Q113 190 122 190 Q131 190 130 176 Q122 181 114 176 Z" fill="#b5764f" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // scream — huge dark maw (index 6)
  () => `<path d="M100 162 Q120 152 140 162 Q146 184 120 198 Q94 184 100 162 Z" fill="#140f0c" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 164 q16 4 32 0" fill="none" stroke="${teeth}" stroke-width="3"/>`,
  // eating / chewing — puffed stone cheeks (takes stone, index 7)
  (c) => `<circle cx="94" cy="169" r="12" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="146" cy="169" r="12" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 175 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sad frown
  () => `<path d="M104 186 Q120 170 136 186" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy
  () => `<path d="M102 176 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // grumbling smirk
  () => `<path d="M106 174 q14 7 28 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // gaping spout — open round mouth (a proper waterspout, index 11)
  () => `<ellipse cx="120" cy="178" rx="12" ry="11" fill="#140f0c" stroke="${S}" stroke-width="4"/><path d="M110 174 q10 -4 20 0" fill="none" stroke="${teeth}" stroke-width="2.5"/>`,
];

// ---- Moss & lichen patches (5, mostly none). ----
const mossPatch = (x, y, s = 1) =>
  `<g fill="#5a7a3a">${[[0, 0, 7], [10, -4, 5], [-9, -3, 5], [4, -9, 4], [-4, 7, 4]].map(([dx, dy, r]) => `<circle cx="${x + dx * s}" cy="${y + dy * s}" r="${r * s}"/>`).join('')}</g>` +
  `<g fill="#7a9a4a">${[[2, -3, 3], [-6, 1, 2.4], [7, 2, 2.4]].map(([dx, dy, r]) => `<circle cx="${x + dx * s}" cy="${y + dy * s}" r="${r * s}"/>`).join('')}</g>`;
const MOSS = [
  () => '',
  () => '',
  () => mossPatch(80, 52) + mossPatch(150, 48, 0.9),
  () => `<path d="M150 40 C172 62 170 92 158 122" fill="none" stroke="#46602e" stroke-width="3.5"/><g fill="#5a7a3a">${[[164, 62], [162, 84], [156, 106]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="4" transform="rotate(35 ${x} ${y})"/>`).join('')}</g>` + mossPatch(118, 44, 0.85),
  () => mossPatch(112, 44) + mossPatch(70, 152, 0.85),
];

// ---- Perched-on-a-ledge stone base + clawed feet gripping the edge (6). ----
const slab = (c) => `<path d="M16 240 L18 222 Q120 212 222 222 L224 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const paw = (x, c) => `<path d="M${x - 15} 218 Q${x} 208 ${x + 15} 218 L${x + 13} 230 L${x - 13} 230 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
  `<g fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round">${[-11, -4, 4, 11].map((dx) => `<path d="M${x + dx - 3} 228 L${x + dx + 3} 228 L${x + dx} 240 Z"/>`).join('')}</g>`;
const LEDGE = [
  // flat cornice + gripping claws
  (c) => slab(shade(c, 0.72)) + paw(70, c) + paw(170, c),
  // crumbling ledge with rubble
  (c) => slab(shade(c, 0.72)) + `<g fill="${shade(c, 0.82)}" stroke="${S}" stroke-width="2.5">${[[40, 232, 7], [200, 232, 7], [120, 236, 6]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>` + paw(70, c) + paw(170, c),
  // mossy ledge
  (c) => slab(shade(c, 0.72)) + `<g fill="#5a7a3a">${[[40, 222], [80, 218], [160, 218], [200, 222]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6"/>`).join('')}</g>` + paw(70, c) + paw(170, c),
  // stepped gothic corbel
  (c) => gw(`<path d="M40 240 L44 232 L60 226 Q120 214 180 226 L196 232 L200 240 Z" fill="${shade(c, 0.72)}"/><rect x="30" y="234" width="180" height="6" fill="${shade(c, 0.64)}"/>`) + paw(70, c) + paw(170, c),
  // plain slab, no claws
  (c) => slab(shade(c, 0.72)),
  // none (a floating grotesque)
  () => '',
];

// ---- Little stone wings peeking behind (5, mostly none). Take stone. ----
const WINGS = [
  () => '',
  () => '',
  (c) => `<g fill="${shade(c, 0.82)}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M54 196 C30 188 22 166 26 146 C34 164 46 170 60 176 C52 182 52 190 58 196 Z"/><path d="M186 196 C210 188 218 166 214 146 C206 164 194 170 180 176 C188 182 188 190 182 196 Z"/></g>`,
  (c) => `<g fill="${shade(c, 0.8)}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M56 200 C34 194 20 176 22 154 C30 168 40 176 44 158 C50 172 56 176 62 180 C55 186 54 194 60 200 Z"/><path d="M184 200 C206 194 220 176 218 154 C210 168 200 176 196 158 C190 172 184 176 178 180 C185 186 186 194 180 200 Z"/></g>`,
  (c) => `<g fill="${shade(c, 0.84)}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M58 196 C40 190 30 176 32 160 C40 172 50 176 62 180 Z"/><path d="M182 196 C200 190 210 176 208 160 C200 172 190 176 178 180 Z"/></g>`,
];

// ---- Horns up top (bat/ram/broken). Take horn (lighter stone). Drawn above. ----
const HORNS = [
  // ram curl
  (c) => pair(`<path d="M88 52 C72 48 62 34 70 24 C72 34 82 38 98 46 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`),
  // bat spikes back-swept
  (c) => pair(`<path d="M84 52 C70 30 58 20 48 20 C62 26 70 40 96 50 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`),
  // straight spikes
  (c) => pair(`<path d="M84 54 L72 16 L98 48 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`),
  // broken pair (right one chipped short)
  (c) => `<path d="M84 52 C78 34 82 22 96 20 C90 30 92 42 98 50 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M156 52 C160 40 158 32 168 30 C164 38 164 46 158 50 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M150 32 l14 -4" stroke="${S}" stroke-width="2" opacity="0.4"/>`,
  // thick classic curve
  (c) => pair(`<path d="M84 52 C78 34 82 22 96 20 C90 30 92 42 98 50 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`),
  // long swept-back
  (c) => pair(`<path d="M82 50 C64 34 52 26 40 26 C52 28 62 38 94 48 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`),
  // crown of spikes
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M72 52 L68 30 L86 48 Z"/><path d="M96 48 L96 22 L112 44 Z"/><path d="M128 44 L144 22 L144 48 Z"/><path d="M154 48 L172 30 L168 52 Z"/></g>`,
];

// ---- Gothic backdrops behind the figure (6, mostly none). ----
const BACKDROP = [
  () => '',
  () => '',
  // pointed-arch (lancet) window with tracery
  () => `<path d="M120 18 Q58 40 58 118 L58 214 L182 214 L182 118 Q182 40 120 18 Z" fill="#00000020" stroke="#00000033" stroke-width="3"/><path d="M120 30 L120 208 M64 120 L176 120" stroke="#00000026" stroke-width="2.5"/>`,
  // rose window
  () => `<g stroke="#00000030" stroke-width="2.5" fill="none"><circle cx="120" cy="96" r="66" fill="#00000018"/><circle cx="120" cy="96" r="30"/>${[0, 45, 90, 135].map((a) => `<path d="M${120 - 66 * Math.cos(a * Math.PI / 180)} ${96 - 66 * Math.sin(a * Math.PI / 180)} L${120 + 66 * Math.cos(a * Math.PI / 180)} ${96 + 66 * Math.sin(a * Math.PI / 180)}"/>`).join('')}</g>`,
  // twin arches
  () => `<g fill="#00000018" stroke="#00000030" stroke-width="2.5"><path d="M52 214 L52 96 Q52 60 84 60 Q116 60 116 96 L116 214 Z"/><path d="M124 214 L124 96 Q124 60 156 60 Q188 60 188 96 L188 214 Z"/></g>`,
  // moon with a wisp of cloud
  () => `<circle cx="186" cy="46" r="26" fill="#e8e6d8" opacity="0.3"/><circle cx="196" cy="38" r="20" fill="#e8e6d8" opacity="0.18"/><g fill="#ffffff" opacity="0.1"><ellipse cx="170" cy="60" rx="46" ry="10"/></g>`,
];

// ---- Front props: pigeon on a horn, ivy, a waterspout drip, a tiny friend. ----
const PROP = [
  () => '',
  () => '',
  // a pigeon perched up on a horn
  () => `<g transform="translate(150 32)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><ellipse cx="0" cy="0" rx="12" ry="8" fill="#9aa3ac"/><circle cx="10" cy="-6" r="6" fill="#9aa3ac"/><path d="M15 -7 l7 1 l-6 4 Z" fill="#e0883a"/><circle cx="11" cy="-7" r="1.4" fill="${S}"/><path d="M-11 1 q-6 4 -1 8" fill="none" stroke="#c0c6cc" stroke-width="2"/><path d="M2 7 l-1 8 M7 7 l1 8" stroke="#e0883a" stroke-width="2.5"/></g>`,
  // hanging ivy vines down the left
  () => `<path d="M40 22 C30 68 44 118 40 168" fill="none" stroke="#46602e" stroke-width="4"/><g fill="#5a7a3a">${[[36, 50], [45, 84], [36, 118], [43, 150]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="7" ry="5" transform="rotate(30 ${x} ${y})"/>`).join('')}</g>`,
  // a waterspout drip from the mouth (they ARE waterspouts)
  () => `<path d="M120 192 Q132 212 152 224" fill="none" stroke="#7fc6e0" stroke-width="5" stroke-linecap="round" opacity="0.9"/><g fill="#7fc6e0"><circle cx="154" cy="228" r="4.5"/><circle cx="146" cy="216" r="2.6"/><circle cx="160" cy="234" r="3"/></g><path d="M118 190 q4 8 0 14" fill="none" stroke="#7fc6e0" stroke-width="3" stroke-linecap="round" opacity="0.7"/>`,
  // a tiny stone friend perched at the corner
  () => `<g transform="translate(40 214)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M-16 24 C-16 6 -8 -2 0 -2 C8 -2 16 6 16 24 Z" fill="#79848f"/><path d="M-10 -2 L-16 -14 L-4 -6 Z" fill="#79848f"/><path d="M10 -2 L16 -14 L4 -6 Z" fill="#79848f"/></g><circle cx="34" cy="224" r="2.6" fill="#ffe066"/><circle cx="46" cy="224" r="2.6" fill="#ffe066"/><path d="M34 232 q6 4 12 0" fill="none" stroke="${S}" stroke-width="2"/>`,
];

const CATS = {
  bg: BG,
  stone: STONE,
  glow: GLOW,
  backdrop: BACKDROP,
  wings: WINGS,
  ears: EARS,
  facet: FACET,
  crack: CRACK,
  brows: BROWS,
  eyes: EYES,
  snout: SNOUT,
  mouth: MOUTH,
  moss: MOSS,
  ledge: LEDGE,
  horns: HORNS,
  prop: PROP,
};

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
  const hornc = shade(stone, 1.3);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('backdrop')(),
    p('wings')(stone),
    p('ears')(stone),
    head(stone),
    p('facet')(),
    p('crack')(glow),
    p('brows')(),
    p('eyes')(glow),
    p('snout')(stone),
    p('mouth')(stone, glow),
    p('moss')(),
    p('ledge')(stone),
    p('horns')(hornc),
    p('prop')(),
  ];
  return svgDoc(options.size, layers);
}
