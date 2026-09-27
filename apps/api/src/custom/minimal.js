/*!
 * "minimal" — seed-composed 2D avatar style. Flat geometric, modern flat-design.
 * Simple shapes, flat color blocks, no head/hair outlines; thin ink features only.
 * All parts authored on one template (viewBox 0 0 240 240, face at cx=120)
 * so every combination fits. Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('minimal');
const INK = '#33343b';

const SKIN = ['#fbe3cf', '#f7d7bd', '#efc19c', '#e0a878', '#c88a5c', '#9c6a45', '#8a5a38', '#6f472e'];
const HAIRC = ['#2c2b30', '#4a3728', '#6d4c33', '#9c6b43', '#caa05e', '#b0563f', '#a03d54', '#4b6584', '#8d8f99', '#e4ded6'];
const BG = ['#eceff3', '#dfe7ef', '#e9e4f2', '#e3efe7', '#f4e8ea', '#f4ecdd', '#e0eef1', '#efe8e0', '#fbe4d8', '#dde9e6', '#e8e9ef'];
// Flat fabric palette for hats — kept off the hair palette so a hat never blends
// into the (hidden) hair underneath it.
const HATC = ['#e07a5f', '#3d5a80', '#81b29a', '#33343b', '#d9b44a', '#9a8cbf'];

// Simple round ears; drawn behind the head so only a soft bump peeks at each side.
const EARS = [
  () => '',
  () => '',
  (skin) => `<circle cx="52" cy="132" r="15" fill="${skin}"/><circle cx="188" cy="132" r="15" fill="${skin}"/>`,
];

// Two geometric head silhouettes (squircle / circle); both keep the shared anchors.
const HEAD = [
  (skin) => `<rect x="46" y="48" width="148" height="152" rx="44" fill="${skin}"/>`,
  (skin) => `<circle cx="120" cy="124" r="76" fill="${skin}"/>`,
];

const BROWS = [
  () => '',
  () => `<path d="M90 108 h15" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><path d="M135 108 h15" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`,
  () => `<path d="M90 109 q7.5 -5 15 0" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><path d="M135 109 q7.5 -5 15 0" fill="none" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`,
  // angled / determined
  () => `<path d="M90 108 L105 104" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/><path d="M135 104 L150 108" stroke="${INK}" stroke-width="3.5" stroke-linecap="round"/>`,
  // high / surprised
  () => `<path d="M89 105 q8 -4 16 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="M135 105 q8 -4 16 0" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
];

const EYES = [
  () => `<circle cx="98" cy="126" r="6.5" fill="${INK}"/><circle cx="142" cy="126" r="6.5" fill="${INK}"/>`,
  () => `<ellipse cx="98" cy="126" rx="5.5" ry="7.5" fill="${INK}"/><ellipse cx="142" cy="126" rx="5.5" ry="7.5" fill="${INK}"/>`,
  () => `<path d="M90 129 Q98 121 106 129" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><path d="M134 129 Q142 121 150 129" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M91 126 h14" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/><path d="M135 126 h14" stroke="${INK}" stroke-width="4.5" stroke-linecap="round"/>`,
  () => `<circle cx="98" cy="126" r="7" fill="${INK}"/><circle cx="95.5" cy="123.5" r="2.2" fill="#fff"/><circle cx="142" cy="126" r="7" fill="${INK}"/><circle cx="139.5" cy="123.5" r="2.2" fill="#fff"/>`,
  // wink (one eye closed)
  () => `<path d="M91 127 Q98 133 105 127" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="126" r="6.5" fill="${INK}"/>`,
  // wide / surprised
  () => `<circle cx="98" cy="126" r="8" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="98" cy="126" r="3.8" fill="${INK}"/><circle cx="142" cy="126" r="8" fill="#fff" stroke="${INK}" stroke-width="3"/><circle cx="142" cy="126" r="3.8" fill="${INK}"/>`,
  // side glance
  () => `<circle cx="98" cy="126" r="7" fill="#fff" stroke="${INK}" stroke-width="2.5"/><circle cx="100.5" cy="126" r="3.6" fill="${INK}"/><circle cx="142" cy="126" r="7" fill="#fff" stroke="${INK}" stroke-width="2.5"/><circle cx="144.5" cy="126" r="3.6" fill="${INK}"/>`,
];

const NOSE = [
  () => '',
  () => `<path d="M120 140 q-4 6 1 8" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
];

const MOUTH = [
  () => `<path d="M106 162 Q120 174 134 162" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M108 166 h24" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="166" r="5.5" fill="none" stroke="${INK}" stroke-width="3.5"/>`,
  () => `<path d="M102 161 Q120 180 138 161" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M108 167 Q122 168 132 160" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`,
  // slight frown
  () => `<path d="M106 168 Q120 158 134 168" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`,
  // soft open mouth
  () => `<ellipse cx="120" cy="165" rx="7" ry="8.5" fill="${INK}" fill-opacity="0.8"/>`,
  // wavy / unsure
  () => `<path d="M106 165 q7 -5 14 0 t14 0" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`,
  // open smile
  () => `<path d="M107 160 Q120 177 133 160 Z" fill="#fff" stroke="${INK}" stroke-width="3" stroke-linejoin="round"/>`,
];

const HAIR = [
  () => '',
  // short crop
  (c) => `<path d="M46 116 C46 72 80 44 120 44 C160 44 194 72 194 116 C194 98 176 88 152 90 C150 76 90 76 88 90 C64 88 46 98 46 116 Z" fill="${c}"/>`,
  // side-swept
  (c) => `<path d="M46 118 C46 72 80 44 120 44 C160 44 194 72 194 114 C194 94 168 84 148 90 C148 70 96 68 76 90 C64 96 50 106 46 118 Z" fill="${c}"/>`,
  // straight fringe / bangs
  (c) => `<path d="M46 116 C46 72 80 44 120 44 C160 44 194 72 194 116 L194 98 C194 94 190 92 186 92 L54 92 C50 92 46 94 46 98 Z" fill="${c}"/>`,
  // middle part
  (c) => `<path d="M46 116 C46 72 80 44 120 44 C160 44 194 72 194 116 C194 96 172 86 152 92 C150 74 128 68 120 88 C112 68 90 74 88 92 C68 86 46 96 46 116 Z" fill="${c}"/>`,
  // bob (frames the face)
  (c) => `<path d="M44 152 C44 84 80 46 120 46 C160 46 196 84 196 152 C196 128 184 96 150 94 C150 80 90 80 90 94 C56 96 44 128 44 152 Z" fill="${c}"/>`,
  // top knot
  (c) => `<circle cx="120" cy="34" r="14" fill="${c}"/><path d="M50 112 C50 72 84 48 120 48 C156 48 190 72 190 112 C190 100 176 92 158 94 C158 82 82 82 82 94 C64 92 50 100 50 112 Z" fill="${c}"/>`,
  // round volume / afro
  (c) => `<path d="M48 104 C48 56 80 24 120 24 C160 24 192 56 192 104 C192 90 176 84 158 86 C158 74 82 74 82 86 C64 84 48 90 48 104 Z" fill="${c}"/>`,
  // buzz / very short cap
  (c) => `<path d="M50 112 C50 76 82 50 120 50 C158 50 190 76 190 112 C190 100 176 92 156 94 C156 86 84 86 84 94 C64 92 50 100 50 112 Z" fill="${c}"/>`,
  // long straight (curtains to the shoulders)
  (c) => `<path d="M46 184 C42 96 78 46 120 46 C162 46 198 96 194 184 L176 184 C182 122 172 96 150 94 C150 80 90 80 90 94 C68 96 58 122 64 184 Z" fill="${c}"/>`,
  // space buns
  (c) => `<circle cx="66" cy="50" r="17" fill="${c}"/><circle cx="174" cy="50" r="17" fill="${c}"/><path d="M50 114 C50 74 82 48 120 48 C158 48 190 74 190 114 C190 98 176 90 156 92 C156 80 84 80 84 92 C64 90 50 98 50 114 Z" fill="${c}"/>`,
  // long bob / lob
  (c) => `<path d="M44 168 C44 90 80 48 120 48 C160 48 196 90 196 168 C196 138 182 104 150 98 C150 84 90 84 90 98 C58 104 44 138 44 168 Z" fill="${c}"/>`,
  // sleek high ponytail (tail to one side)
  (c) => `<path d="M50 108 C50 72 82 46 120 46 C158 46 190 70 190 106 C190 92 176 86 158 88 C158 78 84 78 84 90 C64 88 50 96 50 108 Z" fill="${c}"/><path d="M182 92 C208 100 214 142 194 174 C190 154 182 150 174 152 C188 130 182 104 172 96 Z" fill="${c}"/>`,
];

// Soft, flat facial hair — mustache uses the hair color; stubble is a light ink wash.
const FACIAL = [
  () => '',
  () => '',
  () => '',
  // soft mustache (sits on the upper lip)
  (c) => `<path d="M120 156 C114 151 105 151 99 157 C105 161 113 159 120 157 C127 159 135 161 141 157 C135 151 126 151 120 156 Z" fill="${c}"/>`,
  // light stubble / beard (flat ink wash along the jaw)
  () => `<path d="M60 140 C64 178 88 198 120 198 C152 198 176 178 180 140 C172 164 150 174 120 174 C90 174 68 164 60 140 Z" fill="${INK}" fill-opacity="0.13"/>`,
];

// Minimal specs — thin ink strokes, centered on the eye anchors.
const GLASSES = [
  () => '',
  () => '',
  // thin round
  () => `<g fill="none" stroke="${INK}" stroke-width="3"><circle cx="98" cy="126" r="15"/><circle cx="142" cy="126" r="15"/><path d="M113 126 h14"/><path d="M83 122 l-14 -3"/><path d="M157 122 l14 -3"/></g>`,
  // thin rectangle
  () => `<g fill="none" stroke="${INK}" stroke-width="3"><rect x="82" y="114" width="30" height="24" rx="6"/><rect x="128" y="114" width="30" height="24" rx="6"/><path d="M112 126 h16"/><path d="M82 120 l-13 -3"/><path d="M158 120 l13 -3"/></g>`,
  // simple sunglasses (soft tinted lenses)
  () => `<g stroke="${INK}" stroke-width="3"><rect x="82" y="116" width="30" height="21" rx="9" fill="${INK}" fill-opacity="0.82"/><rect x="128" y="116" width="30" height="21" rx="9" fill="${INK}" fill-opacity="0.82"/><path d="M112 122 h16" fill="none"/><path d="M82 120 l-13 -3" fill="none"/><path d="M158 120 l13 -3" fill="none"/></g>`,
];

// Tiny studs / hoops at the earlobes.
const EARRING = [
  () => '',
  () => '',
  () => '',
  // studs
  () => `<circle cx="52" cy="150" r="3.6" fill="${INK}"/><circle cx="188" cy="150" r="3.6" fill="${INK}"/>`,
  // small hoops
  () => `<circle cx="52" cy="153" r="6" fill="none" stroke="${INK}" stroke-width="2.5"/><circle cx="188" cy="153" r="6" fill="none" stroke="${INK}" stroke-width="2.5"/>`,
];

// Simple flat headwear; the render hides hair beneath a hat.
const HAT = [
  () => '',
  () => '',
  () => '',
  // beanie (dome + folded brim)
  (c) => `<path d="M52 106 C52 66 84 48 120 48 C156 48 188 66 188 106 Z" fill="${c}"/><rect x="50" y="99" width="140" height="16" rx="8" fill="${c}"/><rect x="50" y="99" width="140" height="16" rx="8" fill="${INK}" fill-opacity="0.1"/>`,
  // cap (dome + visor + button)
  (c) => `<path d="M54 100 C54 62 86 46 120 46 C154 46 186 62 186 100 C150 90 90 90 54 100 Z" fill="${c}"/><path d="M40 100 C66 91 96 89 120 89 L120 101 C96 101 66 103 44 111 Z" fill="${c}"/><circle cx="120" cy="47" r="4.5" fill="${c}"/>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, ears: EARS, head: HEAD, facialHair: FACIAL, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, glasses: GLASSES, earring: EARRING, hair: HAIR, hat: HAT };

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
  // Hats carry their own fabric color and hide the hair so tall styles don't poke through.
  const hatc = HATC[idx(seed, 'hatColor', HATC.length)];
  const hatFrag = p('hat')(hatc);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('ears')(skin),
    p('head')(skin),
    p('earring')(),
    p('facialHair')(hairc),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(),
    p('glasses')(),
    hatFrag ? '' : p('hair')(hairc),
    hatFrag,
  ];
  return svgDoc(options.size, layers);
}
