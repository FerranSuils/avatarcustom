/*!
 * "artist" — seed-composed 2D avatar style. Bohemian painters: a tilted beret,
 * colorful paint smudges on the cheek, messy creative hair peeking around the
 * beret, round/thick glasses and studio-worn collars. All parts authored on one
 * template (viewBox 0 0 240 240, face at cx=120) so every combination fits.
 * Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('artist');
const S = '#2a2320';
const W = 4;

const SKIN = ['#ffe0bd', '#f8d3b0', '#eab188', '#d99a6c', '#c68642', '#a86b3c', '#8d5524', '#6b4226', '#5c3a21', '#fcece2', '#e8b98c'];
const HAIRC = ['#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#caa14a', '#b34a3a', '#9b59b6', '#3aa0a0', '#d76fb0', '#e8e8e8'];
// Studio backgrounds: canvas cream, warm studio, terracotta, teal, plum.
const BG = ['#f4ecd8', '#efe6cf', '#e8dcc0', '#f0d9c0', '#e6b89c', '#d98c6a', '#c96f4c', '#4a9d9c', '#3a7d7b', '#6b4a7a', '#8a5a83', '#b5654a', '#d9a066', '#7a9a6d'];
const BERETC = ['#c0392b', '#2e6b8a', '#3a7d5a', '#8a5a83', '#d98c3a', '#2b2b2b', '#b5654a', '#4a5d8a', '#7a3b52'];
// Clothing accents for collars.
const CLOTH = ['#c96f4c', '#4a9d9c', '#6b4a7a', '#d9a066', '#7a9a6d', '#b5654a', '#3a7d7b', '#8a5a83', '#5c6b8a'];

// Vibrant dye colors shouldn't bleed into a natural-looking beard.
const NATURAL = ['#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#caa14a', '#b34a3a', '#e8e8e8'];
const beardColor = (c) => NATURAL.includes(c) ? c : '#3a2a20';

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// Messy creative hair (always drawn; the beret sits on top and hides the crown).
const HAIR = [
  // messy short crop, jagged fringe
  (c) => `<path d="M54 114 C54 74 84 46 120 46 C156 46 186 74 186 114 C182 104 176 98 166 100 C162 90 154 96 146 90 C138 96 132 88 124 94 C116 88 110 96 102 90 C94 96 88 90 80 98 C70 96 60 104 54 114 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // long wavy with two side locks
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M48 120 C48 70 82 42 120 42 C158 42 192 70 192 120 C192 98 174 82 152 86 C152 66 88 66 88 86 C66 82 48 98 48 120 Z"/><path d="M50 110 C44 148 46 176 54 196 C60 186 62 172 66 156 C60 140 56 124 58 112 Z"/><path d="M190 110 C196 148 194 176 186 196 C180 186 178 172 174 156 C180 140 184 124 182 112 Z"/></g>`,
  // big curly / afro puff
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="74" cy="76" r="22"/><circle cx="104" cy="58" r="24"/><circle cx="140" cy="58" r="24"/><circle cx="168" cy="78" r="20"/><path d="M56 108 C56 74 84 50 120 50 C156 50 184 74 184 108 C184 92 168 84 150 86 C150 70 90 70 90 86 C72 84 56 92 56 108 Z"/></g>`,
  // side-swept sweep
  (c) => `<path d="M52 118 C52 68 82 42 120 42 C160 42 190 70 188 116 C188 96 172 80 150 84 C150 64 118 62 108 74 C104 66 78 70 72 92 C60 96 52 106 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // long straight with a centre part
  (c) => `<path d="M50 128 C48 76 84 44 120 44 C156 44 192 76 190 128 C190 150 184 176 176 196 L162 196 C168 170 170 140 166 120 C160 78 80 78 74 120 C70 140 72 170 78 196 L64 196 C56 176 50 150 50 128 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M120 62 C110 78 106 92 108 100 M120 62 C130 78 134 92 132 100" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // curtain fringe
  (c) => `<path d="M52 118 C52 70 84 44 120 44 C156 44 188 70 188 118 C182 100 172 94 164 96 C160 76 124 70 120 96 C116 70 80 76 76 96 C68 94 58 100 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // locs to the shoulders
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M54 114 C54 68 84 44 120 44 C156 44 186 68 186 114 C186 94 168 84 150 86 C150 68 90 68 90 86 C72 84 54 94 54 114 Z"/><rect x="46" y="108" width="11" height="72" rx="5"/><rect x="60" y="120" width="11" height="80" rx="5"/><rect x="169" y="120" width="11" height="80" rx="5"/><rect x="183" y="108" width="11" height="72" rx="5"/></g>`,
  // spiky messy
  (c) => `<path d="M50 118 L62 72 L80 100 L94 60 L114 98 L124 56 L146 98 L162 66 L180 104 L190 118 C190 76 160 44 120 44 C80 44 50 78 50 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // voluminous curls with side loops
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M52 122 C50 72 84 44 120 44 C156 44 190 72 188 122 C188 100 176 90 164 92 C164 72 76 72 76 92 C64 90 54 100 52 122 Z"/><circle cx="58" cy="128" r="14"/><circle cx="62" cy="150" r="13"/><circle cx="182" cy="128" r="14"/><circle cx="178" cy="150" r="13"/></g>`,
];

// Tilted berets (several colors) + a couple of bare-headed options.
const BERET = [
  () => '',
  () => '',
  // tilt right
  (c) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round" fill="${c}"><path d="M52 88 C52 60 82 42 122 42 C170 42 198 56 196 82 C195 96 178 102 160 100 C168 94 164 84 150 84 C116 80 80 84 62 94 C56 94 53 92 52 88 Z"/><circle cx="154" cy="40" r="6"/></g>`,
  // tilt left
  (c) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round" fill="${c}"><path d="M188 88 C188 60 158 42 118 42 C70 42 42 56 44 82 C45 96 62 102 80 100 C72 94 76 84 90 84 C124 80 160 84 178 94 C184 94 187 92 188 88 Z"/><circle cx="86" cy="40" r="6"/></g>`,
  // flat / centred
  (c) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round" fill="${c}"><path d="M50 86 C50 58 82 42 120 42 C158 42 190 58 190 86 C190 98 160 104 120 104 C80 104 50 98 50 86 Z"/><circle cx="120" cy="38" r="6"/></g>`,
  // banded
  (c) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M52 84 C52 56 84 40 120 40 C160 40 194 56 190 84 C186 96 158 100 120 100 C82 100 56 96 52 84 Z" fill="${c}"/><path d="M60 94 C86 100 154 100 180 94" fill="none" stroke="${S}" stroke-width="3"/><circle cx="120" cy="36" r="6" fill="${c}"/></g>`,
  // tall floppy tilt right
  (c) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round" fill="${c}"><path d="M54 90 C48 58 78 38 120 38 C168 38 200 52 198 78 C197 94 176 104 156 104 C150 96 146 88 136 86 C104 82 72 88 58 98 C55 96 54 94 54 90 Z"/><circle cx="150" cy="36" r="7"/></g>`,
];

// Signature colorful paint smudges / streaks on the cheeks.
const PAINT = [
  () => '',
  () => '',
  // two dabs on the right cheek
  () => `<g stroke="${S}" stroke-width="1.5"><ellipse cx="158" cy="150" rx="9" ry="5" fill="#e04a3a" transform="rotate(-20 158 150)"/><ellipse cx="150" cy="160" rx="6" ry="3.5" fill="#3a7de0" transform="rotate(15 150 160)"/></g>`,
  // diagonal streak on the left cheek
  () => `<path d="M70 158 Q84 148 96 140" fill="none" stroke="#4caf6a" stroke-width="7" stroke-linecap="round"/>`,
  // war-paint stripes on both cheeks
  () => `<g stroke-linecap="round" fill="none"><path d="M74 150 h16" stroke="#e04a3a" stroke-width="5"/><path d="M74 160 h14" stroke="#f2c14e" stroke-width="5"/><path d="M150 150 h16" stroke="#3a7de0" stroke-width="5"/><path d="M152 160 h14" stroke="#9b59b6" stroke-width="5"/></g>`,
  // multicolor splatter on the right cheek
  () => `<g>${[[152, 146, 3, '#e04a3a'], [162, 150, 2.5, '#3a7de0'], [157, 158, 2, '#f2c14e'], [166, 142, 2, '#4caf6a'], [148, 154, 2, '#9b59b6']].map(([x, y, r, f]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`).join('')}</g>`,
  // yellow swipe across the cheeks + a pink dab
  () => `<path d="M96 154 Q120 150 144 156" fill="none" stroke="#f2c14e" stroke-width="6" stroke-linecap="round" opacity="0.9"/><circle cx="158" cy="148" r="3" fill="#e878b0"/>`,
  // teal swipe left + orange dab right
  () => `<path d="M72 148 q10 8 18 2" fill="none" stroke="#2fb0a8" stroke-width="6" stroke-linecap="round"/><ellipse cx="160" cy="152" rx="8" ry="5" fill="#e07a3a" transform="rotate(25 160 152)"/>`,
  // rainbow streaks on the right cheek
  () => `<g stroke-linecap="round" fill="none"><path d="M150 146 l14 -4" stroke="#e04a3a" stroke-width="4"/><path d="M150 153 l16 -3" stroke="#f2c14e" stroke-width="4"/><path d="M150 160 l14 -2" stroke="#3a7de0" stroke-width="4"/></g>`,
];

const EYES = [
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="5" fill="${S}"/>`,
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<ellipse cx="98" cy="126" rx="12" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="104" cy="126" r="4.5" fill="${S}"/><ellipse cx="142" cy="126" rx="12" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="148" cy="126" r="4.5" fill="${S}"/>`,
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="127" r="6" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="145" cy="127" r="6" fill="${S}"/>`,
  // starry / inspired
  () => `<circle cx="98" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="6" fill="${S}"/><circle cx="95" cy="123" r="2" fill="#fff"/><circle cx="142" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="6" fill="${S}"/><circle cx="139" cy="123" r="2" fill="#fff"/>`,
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="5" fill="${S}"/>`,
  // dreamy half-lidded
  () => `<path d="M86 124 q12 6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M89 130 q9 3 18 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><path d="M130 124 q12 6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M133 130 q9 3 18 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
];

const BROWS = [
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 104 q12 6 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 106 q12 -4 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M88 103 l22 4" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 107 l22 -4" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // raised / expressive
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thick / bold
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

const NOSE = [
  () => '',
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
];

const MOUTH = [
  () => `<path d="M104 164 Q120 180 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M108 162 Q120 178 132 162 Q120 170 108 162 Z" fill="#b0324a" stroke="${S}" stroke-width="4" stroke-linejoin="round"/>`,
  () => `<path d="M106 166 Q120 158 134 166 Q120 176 106 166 Z" fill="#c0392b" stroke="${S}" stroke-width="3"/>`,
  () => `<path d="M106 168 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<ellipse cx="120" cy="168" rx="8" ry="10" fill="#b0324a" stroke="${S}" stroke-width="4"/>`,
  () => `<path d="M104 172 Q120 158 136 172" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M106 166 q14 6 28 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M104 166 q16 8 32 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

// Artistic facial hair (color follows the natural hair tone).
const FACIAL = [
  () => '',
  () => '',
  // thin artist mustache
  (c) => `<path d="M120 158 C108 150 96 152 92 163 C101 167 111 163 120 160 C129 163 139 167 148 163 C144 152 132 150 120 158 Z" fill="${c}" stroke="${S}" stroke-width="3"/>`,
  // goatee
  (c) => `<path d="M110 172 q10 6 20 0 q5 18 -10 32 q-15 -14 -10 -32 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // soul patch
  (c) => `<ellipse cx="120" cy="184" rx="6" ry="8" fill="${c}" stroke="${S}" stroke-width="3"/>`,
  // stubble
  () => `<path d="M70 150 C78 196 96 208 120 208 C144 208 162 196 170 150 C170 176 150 192 120 192 C90 192 70 176 70 150 Z" fill="#00000022"/>`,
  // full short beard
  (c) => `<path d="M66 148 C74 198 96 210 120 210 C144 210 166 198 174 148 C174 176 168 186 150 190 C150 176 90 176 90 190 C72 186 66 176 66 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

// Round / thick-rim glasses.
const GLASSES = [
  () => '',
  () => '',
  // round wire
  () => `<g fill="none" stroke="${S}" stroke-width="4"><circle cx="98" cy="126" r="16"/><circle cx="142" cy="126" r="16"/><path d="M114 126 h12"/><path d="M82 122 l-14 -4"/><path d="M158 122 l14 -4"/></g>`,
  // thick round rim
  () => `<g fill="none" stroke="${S}" stroke-width="6"><circle cx="98" cy="126" r="15"/><circle cx="142" cy="126" r="15"/><path d="M113 126 h14"/></g>`,
  // thick rectangle
  () => `<g stroke="${S}" stroke-width="5" fill="none"><rect x="80" y="112" width="34" height="28" rx="6"/><rect x="126" y="112" width="34" height="28" rx="6"/><path d="M114 126 h12"/><path d="M80 120 l-14 -3"/><path d="M160 120 l14 -3"/></g>`,
  // round tinted
  () => `<g stroke="${S}" stroke-width="4"><circle cx="98" cy="126" r="15" fill="#8ecae6" fill-opacity="0.5"/><circle cx="142" cy="126" r="15" fill="#8ecae6" fill-opacity="0.5"/><path d="M113 126 h14" fill="none"/></g>`,
];

// Studio collars, drawn behind the head.
const COLLAR = [
  () => '',
  // striped Breton shirt
  () => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M64 240 L74 212 C90 224 150 224 166 212 L176 240 Z" fill="#f4f1ea"/><g stroke="#2b4a7a" stroke-width="4"><path d="M68 224 h104"/><path d="M66 232 h108"/><path d="M64 240 h112"/></g></g>`,
  // paint-splattered smock
  (c) => `<path d="M62 240 L74 212 C92 224 148 224 166 212 L178 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><g>${[[92, 226, 4, '#e04a3a'], [120, 232, 3, '#3a7de0'], [150, 224, 3.5, '#f2c14e'], [108, 236, 2.5, '#4caf6a'], [136, 229, 3, '#9b59b6']].map(([x, y, r, f]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`).join('')}</g>`,
  // turtleneck
  (c) => `<path d="M70 240 L78 214 C96 226 144 226 162 214 L170 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M94 214 C104 226 136 226 146 214 L150 204 C136 214 104 214 90 204 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // neck cravat / scarf
  (c) => `<path d="M66 240 L76 214 C94 224 146 224 164 214 L174 240 Z" fill="#6b4a7a" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M108 212 L120 224 L132 212 L128 240 L112 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // plain tee
  (c) => `<path d="M64 240 L76 214 C94 226 146 226 164 214 L176 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M100 218 C110 228 130 228 140 218" fill="none" stroke="${S}" stroke-width="3"/>`,
];

// Optional bohemian props.
const ACCESSORY = [
  () => '',
  () => '',
  () => '',
  // thumb paint palette by the shoulder
  () => `<g transform="translate(186 196)"><ellipse cx="0" cy="0" rx="20" ry="14" fill="#c8a06a" stroke="${S}" stroke-width="3"/><ellipse cx="7" cy="4" rx="5" ry="3.5" fill="#f4ecd8" stroke="${S}" stroke-width="1.5"/><circle cx="-8" cy="-4" r="3" fill="#e04a3a"/><circle cx="-1" cy="-7" r="3" fill="#3a7de0"/><circle cx="6" cy="-6" r="3" fill="#f2c14e"/><circle cx="-10" cy="3" r="3" fill="#4caf6a"/></g>`,
  // paintbrush tucked behind the ear
  () => `<g transform="rotate(-24 180 96)"><rect x="176" y="60" width="7" height="40" rx="2" fill="#b5834a" stroke="${S}" stroke-width="2"/><rect x="175" y="52" width="9" height="12" rx="2" fill="#9a9a9a" stroke="${S}" stroke-width="2"/><path d="M175 52 l9 0 l-2 -12 l-5 0 Z" fill="#e04a3a" stroke="${S}" stroke-width="2"/></g>`,
  // enamel star pin
  () => `<g transform="translate(92 62)"><circle r="7" fill="#f2c14e" stroke="${S}" stroke-width="2"/><path d="M0 -4 L1.2 -1.2 L4 -1 L2 1 L2.6 4 L0 2.4 L-2.6 4 L-2 1 L-4 -1 L-1.2 -1.2 Z" fill="#e04a3a"/></g>`,
  // ink smudge on the jaw
  () => `<g fill="#3a3a3a" opacity="0.55"><ellipse cx="150" cy="176" rx="7" ry="4" transform="rotate(20 150 176)"/><circle cx="158" cy="172" r="2"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, beretColor: BERETC, cloth: CLOTH, hair: HAIR, beret: BERET, paintSmudge: PAINT, eyes: EYES, brows: BROWS, nose: NOSE, mouth: MOUTH, facial: FACIAL, glasses: GLASSES, collar: COLLAR, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const beretc = p('beretColor');
  const cloth = p('cloth');
  const bg = normColor(options.backgroundColor) || p('bg');
  // The beret is drawn on top of the hair: it hides the crown, side hair shows.
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('collar')(cloth),
    ears(skin),
    head(skin),
    p('facial')(beardColor(hairc)),
    p('paintSmudge')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(),
    p('glasses')(),
    p('hair')(hairc),
    p('beret')(beretc),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
