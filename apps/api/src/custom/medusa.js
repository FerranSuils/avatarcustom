/*!
 * "medusa" — seed-composed 2D avatar style. Gorgon Medusa: greenish/stone faces
 * crowned by a writhing mass of snakes instead of hair. Fierce, hypnotic eyes.
 * All parts authored on one template (viewBox 0 0 240 240, face at cx=120)
 * so every combination fits. Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('medusa');
const S = '#161219';
const W = 4;

// Greenish gorgon tones, olives, pale petrified stone, plus a couple human.
const SKIN = ['#8fbf84', '#79b58c', '#93b06a', '#a8b06a', '#6f9f6a', '#cbc7b6', '#d6d2c4', '#b9b4a2', '#e6b98c', '#c68642', '#9c7048'];
// Snake tones: green, teal, olive, brown, viper-tan, dark, deep-green, dark-teal.
const SNAKEC = ['#3f9f57', '#2f9f96', '#7f8a3f', '#6f4a2a', '#c7a765', '#3a4038', '#4f8f45', '#2a6f6a'];
// Moody backdrops: dark green, stormy grey, temple stone, venom purple, night...
const BG = ['#20342b', '#2c3a3e', '#37402f', '#2a2036', '#151a26', '#26403a', '#3a2c3f', '#1f2a33', '#343026', '#232a1e', '#2b3540', '#3a2a2a', '#1c2b26'];

const clamp = (x) => Math.max(0, Math.min(255, Math.round(x)));
const shade = (hex, f) => {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  if (f <= 1) { r *= f; g *= f; b *= f; }
  else { const t = f - 1; r += (255 - r) * t; g += (255 - g) * t; b += (255 - b) * t; }
  return `#${((1 << 24) | (clamp(r) << 16) | (clamp(g) << 8) | clamp(b)).toString(16).slice(1)}`;
};

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const neck = (skin) =>
  `<path d="M100 188 C100 210 98 226 104 240 L136 240 C142 226 140 210 140 188 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// --- snake construction ---------------------------------------------------
// A snake body: dark casing + colored core + darker dashed banding (scales).
const sbody = (d, c) =>
  `<path d="${d}" fill="none" stroke="${S}" stroke-width="15" stroke-linecap="round"/>` +
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="11" stroke-linecap="round"/>` +
  `<path d="${d}" fill="none" stroke="${shade(c, 0.66)}" stroke-width="11" stroke-linecap="round" stroke-dasharray="2 11"/>`;
// A snake head wedge pointing +x, rotated by a; eye near the snout, optional tongue.
const shead = (x, y, a, c, t) =>
  `<g transform="translate(${x} ${y}) rotate(${a})">` +
  `<path d="M-7 -8 Q15 -10 20 0 Q15 10 -7 8 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<circle cx="9" cy="-3" r="2.3" fill="${S}"/>` +
  (t ? `<path d="M18 0 L30 -5 M18 0 L30 5" fill="none" stroke="#d23c3c" stroke-width="2.4" stroke-linecap="round"/>` : '') +
  `</g>`;
const snk = (d, c, x, y, a, t) => sbody(d, c) + shead(x, y, a, c, t);
const mass = (c, arr) => arr.map(([d, x, y, a, t]) => snk(d, c, x, y, a, t)).join('');
const ring = (cx, cy, r) => `M${cx} ${cy - r} A ${r} ${r} 0 1 1 ${cx} ${cy + r} A ${r} ${r} 0 1 1 ${cx} ${cy - r}`;
const coil = (cx, cy, r, c, a, t) => sbody(ring(cx, cy, r), c) + shead(cx, cy - r, a, c, t);
// A scalp cap so no skin shows between the snake roots.
const scalp = (c) =>
  `<path d="M52 116 C52 66 82 40 120 40 C158 40 188 66 188 116 C188 96 170 82 150 84 C150 66 90 66 90 84 C72 82 52 96 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;

const SNAKEHAIR = [
  // crown of many small snakes
  (c) => scalp(c) + mass(c, [
    ['M72 92 C60 82 54 66 55 47', 55, 47, -118, false],
    ['M86 80 C80 66 78 50 78 34', 78, 34, -100, true],
    ['M100 68 C98 54 100 40 101 26', 101, 26, -94, false],
    ['M120 66 C120 50 121 36 122 23', 122, 23, -90, true],
    ['M140 68 C142 54 144 40 144 27', 144, 27, -86, false],
    ['M158 78 C162 64 165 50 166 36', 166, 36, -78, false],
    ['M170 92 C178 80 184 64 185 50', 185, 50, -64, true],
    ['M112 66 C110 54 110 42 110 30', 110, 30, -92, false],
    ['M130 66 C132 54 133 42 133 30', 133, 30, -88, false],
  ]),
  // a few big coiled snakes
  (c) => scalp(c) + coil(80, 74, 21, c, -14, false) + coil(120, 58, 25, shade(c, 0.88), -10, true) + coil(160, 74, 21, c, -166, false),
  // snakes swept to both sides
  (c) => scalp(c) + mass(c, [
    ['M80 70 C56 78 46 100 44 122', 44, 122, 200, false],
    ['M76 84 C50 98 40 126 42 152', 42, 152, 205, true],
    ['M86 96 C58 122 52 152 54 178', 54, 178, 210, false],
    ['M160 70 C184 78 194 100 196 122', 196, 122, -20, false],
    ['M164 84 C190 98 200 126 198 152', 198, 152, -25, true],
    ['M154 96 C182 122 188 152 186 178', 186, 178, -30, false],
    ['M104 62 C104 48 112 40 116 34', 116, 34, -110, false],
    ['M136 62 C136 48 128 40 124 34', 124, 34, -70, false],
  ]),
  // tall reared-up snakes
  (c) => scalp(c) + mass(c, [
    ['M66 82 C58 62 66 48 62 34', 62, 34, -100, true],
    ['M96 82 C88 58 96 38 92 18', 92, 16, -94, true],
    ['M120 84 C114 56 126 36 120 14', 120, 12, -90, true],
    ['M148 82 C156 58 146 38 150 18', 150, 16, -86, true],
    ['M176 82 C184 62 176 48 180 34', 180, 34, -80, true],
  ]),
  // snakes with visible eyes/tongues, fanned forward
  (c) => scalp(c) + mass(c, [
    ['M84 74 C74 66 64 68 58 70', 58, 70, 150, true],
    ['M92 74 C86 60 80 54 78 50', 78, 50, 118, true],
    ['M108 72 C106 56 104 46 104 40', 104, 40, 98, true],
    ['M132 72 C134 56 136 46 136 40', 136, 40, 82, true],
    ['M148 74 C154 60 160 54 162 50', 162, 50, 62, true],
    ['M156 74 C166 66 176 68 182 70', 182, 70, 30, true],
  ]),
  // mixed: a big central coil ringed by small snakes
  (c) => scalp(c) + coil(120, 60, 23, c, -10, true) + mass(c, [
    ['M74 78 C66 62 66 48 62 36', 62, 36, -104, false],
    ['M166 78 C174 62 174 48 178 36', 178, 36, -76, false],
    ['M92 70 C88 56 88 44 88 34', 88, 34, -94, true],
    ['M148 70 C152 56 152 44 152 34', 152, 34, -86, true],
  ]),
  // updo of many small coils
  (c) => scalp(c) + coil(72, 82, 13, c, -16, false) + coil(98, 66, 14, shade(c, 0.9), -12, false) + coil(122, 60, 13, c, -8, true) + coil(146, 66, 14, shade(c, 0.9), -4, false) + coil(170, 82, 13, c, -168, false) + coil(110, 82, 12, c, -14, false) + coil(134, 82, 12, c, -6, false),
  // two big side coils plus a small crown
  (c) => scalp(c) + coil(66, 92, 18, c, 196, true) + coil(174, 92, 18, c, -16, true) + mass(c, [
    ['M98 66 C96 52 98 40 98 30', 98, 30, -92, false],
    ['M120 64 C120 50 121 38 122 28', 122, 28, -90, true],
    ['M142 66 C144 52 142 40 142 30', 142, 30, -88, false],
  ]),
  // wild dense mass
  (c) => scalp(c) + coil(90, 70, 15, shade(c, 0.9), -20, false) + coil(150, 70, 15, shade(c, 0.9), 200, false) + mass(c, [
    ['M72 92 C60 82 54 66 55 47', 55, 47, -118, true],
    ['M100 68 C98 54 100 40 101 26', 101, 26, -94, false],
    ['M120 66 C120 50 121 36 122 22', 122, 22, -90, true],
    ['M140 68 C142 54 144 40 144 27', 144, 27, -86, false],
    ['M170 92 C178 80 184 64 185 50', 185, 50, -64, true],
    ['M110 66 C110 52 110 40 110 30', 110, 30, -92, false],
    ['M132 66 C133 52 133 40 133 30', 133, 30, -88, false],
  ]),
];

const EYES = [
  // reptilian slit (yellow)
  () => `<ellipse cx="98" cy="126" rx="12" ry="9" fill="#f2cf27" stroke="${S}" stroke-width="3"/><ellipse cx="98" cy="126" rx="3.2" ry="8" fill="${S}"/><ellipse cx="142" cy="126" rx="12" ry="9" fill="#f2cf27" stroke="${S}" stroke-width="3"/><ellipse cx="142" cy="126" rx="3.2" ry="8" fill="${S}"/>`,
  // glowing yellow with halo
  () => `<circle cx="98" cy="126" r="15" fill="#f2cf27" opacity="0.25"/><circle cx="142" cy="126" r="15" fill="#f2cf27" opacity="0.25"/><circle cx="98" cy="126" r="10" fill="#f7de55" stroke="${S}" stroke-width="3"/><ellipse cx="98" cy="126" rx="2.6" ry="8" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#f7de55" stroke="${S}" stroke-width="3"/><ellipse cx="142" cy="126" rx="2.6" ry="8" fill="${S}"/>`,
  // piercing green
  () => `<ellipse cx="98" cy="126" rx="11" ry="8.5" fill="#eef7ee" stroke="${S}" stroke-width="3"/><circle cx="99" cy="126" r="6" fill="#3fae5a"/><ellipse cx="99" cy="126" rx="2.4" ry="6" fill="${S}"/><circle cx="95" cy="123" r="1.6" fill="#fff"/><ellipse cx="142" cy="126" rx="11" ry="8.5" fill="#eef7ee" stroke="${S}" stroke-width="3"/><circle cx="141" cy="126" r="6" fill="#3fae5a"/><ellipse cx="141" cy="126" rx="2.4" ry="6" fill="${S}"/><circle cx="138" cy="123" r="1.6" fill="#fff"/>`,
  // half-lidded menace
  () => `<path d="M86 123 q12 4 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="98" cy="129" rx="9" ry="5" fill="#f2cf27" stroke="${S}" stroke-width="2.5"/><ellipse cx="98" cy="129" rx="2.4" ry="5" fill="${S}"/><path d="M130 123 q12 4 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="142" cy="129" rx="9" ry="5" fill="#f2cf27" stroke="${S}" stroke-width="2.5"/><ellipse cx="142" cy="129" rx="2.4" ry="5" fill="${S}"/>`,
  // narrow slit glare (angled)
  () => `<path d="M86 122 L112 128" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><ellipse cx="99" cy="128" rx="8" ry="4.5" fill="#f2cf27" stroke="${S}" stroke-width="2.5"/><ellipse cx="99" cy="128" rx="2.2" ry="4.5" fill="${S}"/><path d="M154 122 L128 128" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><ellipse cx="141" cy="128" rx="8" ry="4.5" fill="#f2cf27" stroke="${S}" stroke-width="2.5"/><ellipse cx="141" cy="128" rx="2.2" ry="4.5" fill="${S}"/>`,
  // hypnotic spiral
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="2.5"/><circle cx="98" cy="126" r="7.5" fill="none" stroke="#7a3fae" stroke-width="2"/><circle cx="98" cy="126" r="4" fill="none" stroke="#7a3fae" stroke-width="2"/><circle cx="98" cy="126" r="1.6" fill="${S}"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="2.5"/><circle cx="142" cy="126" r="7.5" fill="none" stroke="#7a3fae" stroke-width="2"/><circle cx="142" cy="126" r="4" fill="none" stroke="#7a3fae" stroke-width="2"/><circle cx="142" cy="126" r="1.6" fill="${S}"/>`,
  // fierce round slit with glint
  () => `<circle cx="98" cy="126" r="11" fill="#f2cf27" stroke="${S}" stroke-width="3"/><ellipse cx="98" cy="126" rx="3" ry="9" fill="${S}"/><circle cx="94" cy="121" r="1.6" fill="#fff"/><circle cx="142" cy="126" r="11" fill="#f2cf27" stroke="${S}" stroke-width="3"/><ellipse cx="142" cy="126" rx="3" ry="9" fill="${S}"/><circle cx="138" cy="121" r="1.6" fill="#fff"/>`,
];

const BROWS = [
  // angry V
  () => `<path d="M86 100 L110 109" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M154 100 L130 109" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // sharp thin down-in
  () => `<path d="M86 102 L110 107" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M154 102 L130 107" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thick angular peak
  () => `<path d="M85 105 L100 99 L112 106" fill="none" stroke="${S}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/><path d="M155 105 L140 99 L128 106" fill="none" stroke="${S}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>`,
  // high sharp arch
  () => `<path d="M86 106 L98 99 L110 105" fill="none" stroke="${S}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/><path d="M154 106 L142 99 L130 105" fill="none" stroke="${S}" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round"/>`,
  // one raised
  () => `<path d="M86 107 L110 108" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><path d="M130 99 L154 101" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`,
  // flat sharp
  () => `<path d="M86 103 h24" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M130 103 h24" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // furrowed with crease
  () => `<path d="M86 100 L110 108" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M154 100 L130 108" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M120 104 v9" fill="none" stroke="${S}" stroke-width="2" stroke-linecap="round"/>`,
];

const NOSE = [
  () => '',
  () => `<path d="M120 133 q-5 11 -2 15 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // reptilian nostril slits
  () => `<path d="M114 143 q2 3 0 5 M126 143 q-2 3 0 5" fill="none" stroke="${S}" stroke-width="2.6" stroke-linecap="round"/>`,
  () => `<circle cx="114" cy="144" r="2.2" fill="${S}"/><circle cx="126" cy="144" r="2.2" fill="${S}"/>`,
  () => `<path d="M114 144 L120 132 L126 144" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`,
  // flat snake snout
  () => `<path d="M116 140 q4 4 8 0" fill="none" stroke="${S}" stroke-width="2.6" stroke-linecap="round"/><circle cx="116" cy="139" r="1.6" fill="${S}"/><circle cx="124" cy="139" r="1.6" fill="${S}"/>`,
  () => `<path d="M120 132 v12 q0 3 4 2" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
];

const MOUTH = [
  // thin sneer
  () => `<path d="M104 168 q16 -2 30 -8" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // forked-tongue hiss
  () => `<path d="M104 160 Q120 172 136 160 Q120 168 104 160 Z" fill="#5a1020" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><path d="M120 166 q-2 12 -10 20 M120 166 q2 12 10 20" fill="none" stroke="#d23c3c" stroke-width="3" stroke-linecap="round"/>`,
  // fanged smirk
  () => `<path d="M104 164 q16 10 30 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M124 166 l3 9 l3 -9 Z" fill="#fff" stroke="${S}" stroke-width="1.6" stroke-linejoin="round"/>`,
  // snarl with top fangs
  () => `<path d="M100 162 Q120 182 140 162 Z" fill="#5a1020" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M106 163 l4 10 l4 -10 Z" fill="#fff"/><path d="M130 163 l4 10 l4 -10 Z" fill="#fff"/>`,
  // parted
  () => `<ellipse cx="120" cy="167" rx="9" ry="7" fill="#5a1020" stroke="${S}" stroke-width="4"/>`,
  // grim line
  () => `<path d="M104 168 h32" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // wide hiss, fangs + forked tongue
  () => `<path d="M98 160 Q120 186 142 160 Z" fill="#5a1020" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 161 l5 11 l5 -11 Z" fill="#fff"/><path d="M126 161 l5 11 l5 -11 Z" fill="#fff"/><path d="M120 176 q-2 8 -7 12 M120 176 q2 8 7 12" fill="none" stroke="#d23c3c" stroke-width="2.6" stroke-linecap="round"/>`,
  // fanged closed smirk
  () => `<path d="M106 166 q14 6 28 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M116 166 l3 8 l3 -8 Z" fill="#fff" stroke="${S}" stroke-width="1.4" stroke-linejoin="round"/>`,
];

// Scale accents on cheeks / temples (color derived from skin).
const SCALES = [
  () => '',
  () => '',
  (c) => `<g fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round"><path d="M66 132 q4 5 8 0 M74 138 q4 5 8 0 M70 144 q4 5 8 0"/><path d="M166 132 q4 5 8 0 M158 138 q4 5 8 0 M162 144 q4 5 8 0"/></g>`,
  (c) => `<g fill="none" stroke="${c}" stroke-width="2.4" stroke-linecap="round"><path d="M62 110 q4 5 8 0 M60 118 q4 5 8 0 M64 126 q4 5 8 0"/><path d="M170 110 q4 5 8 0 M172 118 q4 5 8 0 M168 126 q4 5 8 0"/></g>`,
];

// Gold serpent circlet / diadem (sits on the hairline, drawn over the snakes).
const CIRCLET = [
  () => '',
  () => '',
  () => `<path d="M62 92 Q120 74 178 92" fill="none" stroke="#d9b44a" stroke-width="6" stroke-linecap="round"/>`,
  () => `<path d="M62 92 Q120 74 178 92" fill="none" stroke="#d9b44a" stroke-width="6" stroke-linecap="round"/><g transform="translate(120 80)"><path d="M-9 -6 Q10 -8 15 0 Q10 8 -9 6 Z" fill="#e6c766" stroke="${S}" stroke-width="2"/><circle cx="7" cy="-2" r="1.6" fill="${S}"/></g>`,
  () => `<path d="M62 92 Q120 74 178 92" fill="none" stroke="#d9b44a" stroke-width="6" stroke-linecap="round"/><path d="M120 72 l7 8 l-7 8 l-7 -8 Z" fill="#5fbf9b" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
];

// Stone-grey petrify tint creeping across one side of the face.
const PETRIFY = [
  () => '',
  () => `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 L120 44 Z" fill="#8b9099" opacity="0.5"/><path d="M120 56 l-7 22 l7 16 l-6 26" fill="none" stroke="#4b4f57" stroke-width="2" opacity="0.5"/>`,
  () => `<path d="M120 44 C64 44 50 92 50 128 C50 178 82 206 120 206 L120 44 Z" fill="#8b9099" opacity="0.5"/><path d="M120 56 l7 22 l-7 16 l6 26" fill="none" stroke="#4b4f57" stroke-width="2" opacity="0.5"/>`,
];

// A serpent curling around the neck (drawn behind the head).
const NECKSNAKE = [
  () => '',
  () => '',
  (c) => sbody('M84 236 C58 226 62 198 94 198 C120 198 148 202 152 214', c) + shead(152, 214, -34, c, true),
  (c) => sbody('M156 236 C182 226 178 198 146 198 C120 198 92 202 88 214', c) + shead(88, 214, 214, c, true),
];

const CATS = { bg: BG, skin: SKIN, snakeColor: SNAKEC, snakeHair: SNAKEHAIR, eyes: EYES, brows: BROWS, nose: NOSE, mouth: MOUTH, scales: SCALES, circlet: CIRCLET, petrify: PETRIFY, neckSnake: NECKSNAKE };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const snakeC = p('snakeColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('neckSnake')(shade(snakeC, 0.92)),
    neck(skin),
    head(skin),
    ears(skin),
    p('scales')(shade(skin, 0.78)),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(),
    p('petrify')(),
    p('snakeHair')(snakeC),
    p('circlet')(),
  ];
  return svgDoc(options.size, layers);
}
