/*!
 * "pixel" — seed-composed 8-bit avatar style. Everything reads as blocky
 * pixels: no smooth curves, only axis-aligned rects and stepped paths, on the
 * shared template (viewBox 0 0 240 240, face at cx=120). Retro-game palette.
 * Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('pixel');
const DK = '#1a1a2e'; // dark pixel outline

// px(x, y, w, h, color) — one pixel block. Everything is built from these.
const px = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;

const SKIN = ['#ffccaa', '#f0b088', '#d99a6c', '#b87a50', '#8a5a3c', '#5c3a24', '#e8b890', '#ffd9b3', '#a0663c', '#4a2f1c', '#ffe8cc'];
const HAIRC = ['#3a2a1a', '#5a3a20', '#8a5a2a', '#c8a030', '#e0c060', '#d03030', '#3050c0', '#30a060', '#a040c0', '#e0e0e0', '#202020', '#e08030', '#ff6ec7', '#20c0c0', '#8040e0'];
const BG = ['#5b6ee1', '#37946e', '#d95763', '#f4b41b', '#8f563b', '#3f3f74', '#639bff', '#222034', '#76428a', '#df7126', '#5fcde4'];

// Blocky head: a stepped rounded rectangle (cut corners) so it reads as pixels.
const HEADPATH = 'M68 44 H172 V56 H184 V192 H172 V204 H68 V192 H56 V56 H68 Z';
const head = (skin) =>
  `<path d="${HEADPATH}" fill="${skin}" stroke="${DK}" stroke-width="4" stroke-linejoin="miter" shape-rendering="crispEdges"/>` +
  px(164, 64, 16, 124, '#00000018') + // right-side pixel shading
  px(60, 60, 10, 120, '#ffffff22'); // left-side pixel highlight
const ears = (skin) =>
  px(44, 120, 14, 26, skin) + `<rect x="44" y="120" width="14" height="26" fill="none" stroke="${DK}" stroke-width="3"/>` +
  px(182, 120, 14, 26, skin) + `<rect x="182" y="120" width="14" height="26" fill="none" stroke="${DK}" stroke-width="3"/>`;

const HAIR = [
  () => '',
  // helmet / bowl cut
  (c) => px(60, 40, 120, 14, c) + px(56, 52, 128, 14, c) + px(56, 66, 8, 22, c) + px(176, 66, 8, 22, c),
  // flat buzz cut
  (c) => px(60, 44, 120, 12, c),
  // spiky
  (c) => px(56, 52, 128, 10, c) + px(64, 30, 14, 24, c) + px(82, 24, 14, 30, c) + px(100, 30, 14, 24, c) + px(118, 24, 14, 30, c) + px(136, 30, 14, 24, c) + px(154, 24, 14, 30, c),
  // mohawk
  (c) => px(56, 54, 128, 8, c) + px(112, 20, 16, 40, c) + px(104, 34, 8, 26, c) + px(128, 34, 8, 26, c),
  // long side curtains
  (c) => px(60, 40, 120, 16, c) + px(52, 48, 10, 110, c) + px(178, 48, 10, 110, c) + px(56, 56, 8, 40, c) + px(176, 56, 8, 40, c),
  // afro blob (stepped)
  (c) => px(76, 20, 88, 14, c) + px(64, 32, 112, 14, c) + px(56, 46, 128, 18, c),
  // top bun / ponytail
  (c) => px(56, 46, 128, 14, c) + px(104, 24, 32, 22, c) + px(112, 16, 16, 10, c),
  // side part
  (c) => px(56, 42, 128, 16, c) + px(56, 42, 60, 8, c) + px(56, 58, 8, 26, c),
  // pompadour (tall blocky front)
  (c) => px(56, 48, 128, 10, c) + px(62, 30, 96, 20, c) + px(66, 22, 44, 10, c),
  // twin side tails / pigtails
  (c) => px(58, 44, 124, 14, c) + px(44, 58, 16, 44, c) + px(180, 58, 16, 44, c) + px(40, 92, 12, 22, c) + px(188, 92, 12, 22, c),
  // bumpy curl hairline
  (c) => px(56, 48, 128, 12, c) + px(60, 38, 16, 12, c) + px(84, 34, 16, 14, c) + px(108, 38, 16, 12, c) + px(132, 34, 16, 14, c) + px(156, 38, 16, 12, c),
  // shoulder-length bob with flips
  (c) => px(56, 42, 128, 16, c) + px(50, 54, 12, 104, c) + px(178, 54, 12, 104, c) + px(44, 150, 18, 12, c) + px(178, 150, 18, 12, c),
  // wavy fringe swept across
  (c) => px(56, 44, 128, 14, c) + px(60, 56, 100, 8, c) + px(84, 56, 8, 14, c) + px(120, 56, 8, 14, c),
];

const EYES = [
  // centered pupils
  () => px(90, 118, 18, 18, '#fff') + px(96, 124, 8, 8, DK) + px(134, 118, 18, 18, '#fff') + px(140, 124, 8, 8, DK),
  // looking left
  () => px(90, 118, 18, 18, '#fff') + px(92, 124, 7, 8, DK) + px(134, 118, 18, 18, '#fff') + px(136, 124, 7, 8, DK),
  // wide / surprised
  () => px(88, 116, 22, 22, '#fff') + px(96, 124, 7, 7, DK) + px(132, 116, 22, 22, '#fff') + px(140, 124, 7, 7, DK),
  // happy chevrons (^ ^)
  () => px(90, 128, 6, 4, DK) + px(96, 124, 6, 4, DK) + px(102, 128, 6, 4, DK) + px(134, 128, 6, 4, DK) + px(140, 124, 6, 4, DK) + px(146, 128, 6, 4, DK),
  // angry (dark lids stepping toward centre)
  () => px(90, 120, 18, 16, '#fff') + px(96, 126, 8, 8, DK) + px(90, 116, 8, 4, DK) + px(98, 120, 10, 4, DK) + px(134, 120, 18, 16, '#fff') + px(138, 126, 8, 8, DK) + px(134, 120, 10, 4, DK) + px(144, 116, 8, 4, DK),
  // glowing green terminal
  () => px(90, 118, 18, 18, DK) + px(96, 124, 8, 8, '#6cff6c') + px(134, 118, 18, 18, DK) + px(140, 124, 8, 8, '#6cff6c'),
  // winking (right eye closed)
  () => px(90, 118, 18, 18, '#fff') + px(96, 124, 8, 8, DK) + px(132, 128, 22, 5, DK) + px(132, 122, 6, 4, DK) + px(148, 122, 6, 4, DK),
  // sleepy half-lidded
  () => px(90, 118, 18, 18, '#fff') + px(96, 128, 8, 6, DK) + px(90, 118, 18, 6, DK) + px(134, 118, 18, 18, '#fff') + px(140, 128, 8, 6, DK) + px(134, 118, 18, 6, DK),
  // knocked-out crosses (x x)
  () => px(92, 120, 4, 4, DK) + px(98, 126, 4, 4, DK) + px(104, 132, 4, 4, DK) + px(104, 120, 4, 4, DK) + px(92, 132, 4, 4, DK) + px(136, 120, 4, 4, DK) + px(142, 126, 4, 4, DK) + px(148, 132, 4, 4, DK) + px(148, 120, 4, 4, DK) + px(136, 132, 4, 4, DK),
  // glowing red sensors
  () => px(90, 118, 18, 18, DK) + px(96, 124, 8, 8, '#ff5a5a') + px(134, 118, 18, 18, DK) + px(140, 124, 8, 8, '#ff5a5a'),
];

const BROWS = [
  () => px(88, 104, 20, 5, DK) + px(132, 104, 20, 5, DK),
  // angled down toward centre (angry)
  () => px(88, 102, 10, 5, DK) + px(98, 106, 10, 5, DK) + px(132, 106, 10, 5, DK) + px(142, 102, 10, 5, DK),
  // raised toward centre (worried)
  () => px(88, 106, 10, 5, DK) + px(98, 102, 10, 5, DK) + px(132, 102, 10, 5, DK) + px(142, 106, 10, 5, DK),
  () => '',
  () => '',
];

const NOSE = [
  () => '',
  () => '',
  () => px(116, 140, 8, 8, '#00000022'),
  () => px(114, 138, 4, 10, '#00000022') + px(122, 138, 4, 10, '#00000022'),
];

const MOUTH = [
  // smile (corners up)
  () => px(100, 162, 8, 6, DK) + px(108, 168, 24, 6, DK) + px(132, 162, 8, 6, DK),
  // neutral bar
  () => px(102, 168, 36, 6, DK),
  // open O
  () => px(106, 160, 28, 22, DK) + px(112, 166, 16, 12, '#7a2a2a'),
  // frown (corners down)
  () => px(100, 170, 8, 6, DK) + px(108, 164, 24, 6, DK) + px(132, 170, 8, 6, DK),
  // grin with teeth
  () => px(100, 160, 40, 5, DK) + px(100, 165, 40, 10, '#fff') + px(112, 165, 2, 10, DK) + px(120, 165, 2, 10, DK) + px(128, 165, 2, 10, DK) + px(100, 174, 40, 2, DK),
  // small surprised o
  () => px(112, 162, 16, 18, DK) + px(116, 166, 8, 10, '#7a2a2a'),
  // tongue out
  () => px(102, 162, 36, 6, DK) + px(110, 168, 20, 10, '#e5738a') + px(118, 168, 2, 10, '#c04a60'),
  // smirk (one corner up)
  () => px(104, 168, 26, 6, DK) + px(128, 162, 8, 6, DK),
  // cat / w mouth
  () => px(104, 166, 6, 5, DK) + px(110, 170, 10, 5, DK) + px(120, 170, 10, 5, DK) + px(130, 166, 6, 5, DK),
];

const GLASSES = [
  () => '',
  () => '',
  () => '',
  // pixel sunglasses
  () => px(84, 118, 34, 16, DK) + px(122, 118, 34, 16, DK) + px(116, 122, 8, 4, DK),
  // visor
  () => px(80, 116, 80, 18, DK) + px(84, 120, 72, 10, '#38bdf8'),
  // 3D glasses
  () => px(84, 118, 32, 16, '#e03030') + px(120, 118, 32, 16, '#3050e0') + px(116, 120, 8, 4, DK),
  // round pixel specs
  () => px(84, 116, 4, 20, DK) + px(108, 116, 4, 20, DK) + px(84, 116, 28, 4, DK) + px(84, 132, 28, 4, DK) + px(132, 116, 4, 20, DK) + px(156, 116, 4, 20, DK) + px(132, 116, 28, 4, DK) + px(132, 132, 28, 4, DK) + px(112, 122, 20, 4, DK),
  // monocle with chain
  () => px(132, 116, 4, 20, DK) + px(156, 116, 4, 20, DK) + px(132, 116, 28, 4, DK) + px(132, 132, 28, 4, DK) + px(142, 136, 4, 24, '#c8a030'),
  // low reading glasses
  () => px(86, 128, 24, 12, DK) + px(90, 131, 16, 6, '#bfe6ff') + px(130, 128, 24, 12, DK) + px(134, 131, 16, 6, '#bfe6ff') + px(110, 130, 20, 4, DK),
];

const HAT = [
  () => '',
  () => '',
  () => '',
  () => '',
  // beanie
  (c) => px(58, 32, 124, 22, c) + px(54, 50, 132, 10, '#2b2b2b'),
  // cap with brim
  (c) => px(60, 34, 120, 20, c) + px(118, 52, 72, 8, c),
  // top hat
  (c) => px(78, 18, 84, 32, DK) + px(78, 42, 84, 8, '#7a2a2a') + px(60, 50, 120, 8, DK),
  // crown
  (c) => px(66, 36, 108, 18, '#f4c542') + px(66, 24, 14, 14, '#f4c542') + px(113, 20, 14, 18, '#f4c542') + px(160, 24, 14, 14, '#f4c542') + px(92, 42, 8, 8, '#e0402a') + px(132, 42, 8, 8, '#3050e0'),
  // party cone hat
  (c) => px(100, 40, 40, 14, c) + px(108, 26, 24, 16, c) + px(114, 14, 12, 14, c) + px(110, 8, 20, 8, '#fff'),
  // headband
  (c) => px(56, 44, 128, 12, c) + px(56, 46, 128, 3, '#ffffff44') + px(176, 42, 14, 8, c) + px(184, 38, 10, 8, c),
];

const BLUSH = [
  () => '',
  () => '',
  () => `<rect x="74" y="146" width="14" height="8" fill="#ff8a8a" opacity="0.7"/><rect x="152" y="146" width="14" height="8" fill="#ff8a8a" opacity="0.7"/>`,
];

const ACCESSORY = [
  () => '',
  () => '',
  () => '',
  // pixel headphones
  () => px(48, 116, 12, 30, DK) + px(180, 116, 12, 30, DK) + px(56, 50, 128, 8, DK) + px(56, 50, 10, 14, DK) + px(174, 50, 10, 14, DK),
  // floating coin
  () => px(150, 44, 20, 20, '#f4c542') + px(154, 48, 12, 12, '#e0a020') + px(158, 50, 4, 8, '#f4c542'),
  // stud earrings
  () => px(48, 142, 8, 8, '#f4c542') + px(184, 142, 8, 8, '#f4c542'),
  // pixel sparkles
  () => px(58, 40, 4, 4, '#fff') + px(54, 44, 4, 4, '#fff') + px(62, 44, 4, 4, '#fff') + px(58, 48, 4, 4, '#fff') + px(176, 60, 4, 4, '#fff') + px(172, 64, 4, 4, '#fff') + px(180, 64, 4, 4, '#fff') + px(176, 68, 4, 4, '#fff'),
  // cheek plaster
  () => px(146, 146, 20, 8, '#ffe0b3') + px(150, 148, 2, 4, '#c9a06a') + px(156, 148, 2, 4, '#c9a06a') + px(162, 148, 2, 4, '#c9a06a'),
];

// Optional facial hair (uses the hair colour). Several empty so "none" is common.
const FACIAL = [
  () => '',
  () => '',
  () => '',
  // pixel mustache
  (c) => px(100, 150, 16, 6, c) + px(124, 150, 16, 6, c) + px(96, 154, 8, 4, c) + px(136, 154, 8, 4, c),
  // chin goatee
  (c) => px(110, 176, 20, 22, c) + px(106, 178, 6, 12, c) + px(128, 178, 6, 12, c),
  // stubble beard
  (c) => px(64, 152, 12, 44, c) + px(164, 152, 12, 44, c) + px(76, 184, 88, 14, c) + px(64, 152, 112, 8, c),
];

// Optional cosmetic skin marks. Several empty so "none" is common.
const MARK = [
  () => '',
  () => '',
  () => '',
  () => '',
  // cheek freckles
  () => px(80, 146, 3, 3, '#00000026') + px(86, 150, 3, 3, '#00000026') + px(92, 146, 3, 3, '#00000026') + px(150, 146, 3, 3, '#00000026') + px(156, 150, 3, 3, '#00000026') + px(162, 146, 3, 3, '#00000026'),
  // cheek scar
  () => px(150, 118, 3, 18, '#00000030') + px(146, 124, 10, 3, '#00000030'),
  // beauty mole
  () => px(134, 152, 4, 4, DK),
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, hat: HAT, hair: HAIR, eyes: EYES, brows: BROWS, nose: NOSE, mouth: MOUTH, facial: FACIAL, mark: MARK, glasses: GLASSES, blush: BLUSH, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // A hat hides the hair so tall styles (mohawk, bun…) don't poke through it.
  const hatFrag = p('hat')(hairc === '#202020' ? '#d03030' : hairc);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    ears(skin),
    head(skin),
    p('blush')(),
    p('mark')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(),
    p('facial')(hairc),
    p('glasses')(),
    hatFrag ? '' : p('hair')(hairc),
    hatFrag,
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
