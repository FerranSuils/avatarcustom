/*!
 * "snowman" — seed-composed 2D avatar style. Cheerful snowballs.
 * All parts authored on one template (viewBox 0 0 240 240, face at cx=120)
 * so every combination fits: coal eyes, a carrot nose, a dotted coal grin,
 * a warm hat and a knitted scarf. Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('snowman');
const OUT = '#3b4a5a'; // soft slate outline for snow
const W = 4;
const COAL = '#20242c';
const ORANGE = '#f28c28';
const ORANGE2 = '#d9741a';
const ACCENT = '#f7f2e7'; // knit / trim off-white

// Snowball tints: pure white, icy blue-white, cream, snow-grey.
const SKIN = ['#ffffff', '#eef6fd', '#fbf4e6', '#eef1f5'];
// Winter blues, snowy greys, twilight, festive red, pine, icy teal, sky.
const BG = ['#bfe3f2', '#dff1fb', '#e8eef3', '#c9d6e5', '#3a4a6b', '#25324f', '#b23a48', '#d9536a', '#2f6b4f', '#3f8f7a', '#9ad9e0', '#e6d5f0', '#f2e2c4', '#7fb2d9'];
const HATC = ['#c0392b', '#2f7d4f', '#3b6fb0', '#7d4f9c', '#d9a441', '#2a9d8f', '#8d3b4a', '#374151'];
const SCARFC = ['#c0392b', '#2f7d4f', '#3b6fb0', '#b0447d', '#d98c2b', '#2a9d8f', '#6d5ac0', '#455a74'];

const coal = (x, y, r) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${COAL}"/><circle cx="${x - 2}" cy="${y - 2}" r="${(r * 0.3).toFixed(1)}" fill="#ffffff" opacity="0.35"/>`;
const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="3" fill="${COAL}"/>`;
const snowSpecks = (pts) =>
  `<g fill="#ffffff" opacity="0.9">${pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g>`;

const head = (skin) =>
  `<circle cx="120" cy="124" r="82" fill="${skin}" stroke="${OUT}" stroke-width="${W}"/>`;

// Falling snow specks in the sky (only the ones clear of the head show).
const SNOW = [
  () => '',
  () => '',
  () => snowSpecks([[22, 30], [38, 66], [26, 150], [210, 40], [200, 96], [214, 150], [120, 18], [64, 20], [176, 16], [30, 196]]),
  () => snowSpecks([[22, 30], [38, 66], [26, 110], [24, 168], [40, 200], [210, 26], [204, 72], [216, 120], [208, 168], [200, 206], [120, 18], [60, 18], [176, 14], [100, 208], [150, 210]]),
];

const CHEEKS = [
  () => '',
  () => '',
  () => `<ellipse cx="90" cy="140" rx="10" ry="6" fill="#f4a7ad" opacity="0.55"/><ellipse cx="150" cy="140" rx="10" ry="6" fill="#f4a7ad" opacity="0.55"/>`,
];

// Optional twig eyebrows.
const BROWS = [
  () => '',
  () => '',
  () => `<path d="M90 103 l18 -3 M96 99 l-4 4 M102 98 l-3 4" stroke="#6a4a2a" stroke-width="2.5" stroke-linecap="round" fill="none"/><path d="M132 100 l18 3 M138 99 l-3 4 M144 100 l-3 4" stroke="#6a4a2a" stroke-width="2.5" stroke-linecap="round" fill="none"/>`,
];

const EYES = [
  // two coal dots
  () => coal(100, 116, 7) + coal(140, 116, 7),
  // big coal
  () => coal(100, 115, 9.5) + coal(140, 115, 9.5),
  // surprised wide
  () => `<circle cx="100" cy="116" r="10" fill="#fff" stroke="${OUT}" stroke-width="3"/><circle cx="100" cy="116" r="5" fill="${COAL}"/><circle cx="140" cy="116" r="10" fill="#fff" stroke="${OUT}" stroke-width="3"/><circle cx="140" cy="116" r="5" fill="${COAL}"/>`,
  // happy-closed arcs
  () => `<path d="M92 119 Q100 110 108 119" fill="none" stroke="${COAL}" stroke-width="4.5" stroke-linecap="round"/><path d="M132 119 Q140 110 148 119" fill="none" stroke="${COAL}" stroke-width="4.5" stroke-linecap="round"/>`,
  // one-wink (left closed, right coal)
  () => `<path d="M92 118 Q100 110 108 118" fill="none" stroke="${COAL}" stroke-width="4.5" stroke-linecap="round"/>` + coal(140, 116, 7),
  // sleepy half-lidded
  () => `<path d="M91 115 q9 5 18 0" fill="none" stroke="${COAL}" stroke-width="4" stroke-linecap="round"/><path d="M131 115 q9 5 18 0" fill="none" stroke="${COAL}" stroke-width="4" stroke-linecap="round"/>`,
  // side-glance
  () => `<ellipse cx="100" cy="116" rx="7" ry="8" fill="#fff" stroke="${OUT}" stroke-width="3"/><circle cx="103" cy="116" r="4" fill="${COAL}"/><ellipse cx="140" cy="116" rx="7" ry="8" fill="#fff" stroke="${OUT}" stroke-width="3"/><circle cx="143" cy="116" r="4" fill="${COAL}"/>`,
];

const NOSE = [
  // classic pointy
  () => `<path d="M111 128 L129 128 L120 151 Z" fill="${ORANGE}" stroke="${ORANGE2}" stroke-width="3" stroke-linejoin="round"/><path d="M114 135 h12 M117 143 h6" stroke="${ORANGE2}" stroke-width="2" opacity="0.7"/>`,
  // long
  () => `<path d="M112 128 L128 128 L120 162 Z" fill="${ORANGE}" stroke="${ORANGE2}" stroke-width="3" stroke-linejoin="round"/><path d="M115 137 h10 M117 147 h6 M118 154 h4" stroke="${ORANGE2}" stroke-width="2" opacity="0.7"/>`,
  // short stubby
  () => `<path d="M112 129 L128 129 L120 142 Z" fill="${ORANGE}" stroke="${ORANGE2}" stroke-width="3" stroke-linejoin="round"/><path d="M115 134 h10" stroke="${ORANGE2}" stroke-width="2" opacity="0.7"/>`,
  // chunky (wide base)
  () => `<path d="M106 127 L134 127 L120 151 Z" fill="${ORANGE}" stroke="${ORANGE2}" stroke-width="3" stroke-linejoin="round"/><path d="M112 134 h16 M116 142 h8" stroke="${ORANGE2}" stroke-width="2" opacity="0.7"/>`,
  // tilted-up
  () => `<path d="M116 122 L119 139 L145 116 Z" fill="${ORANGE}" stroke="${ORANGE2}" stroke-width="3" stroke-linejoin="round"/><path d="M122 126 l10 -4 M126 131 l8 -3" stroke="${ORANGE2}" stroke-width="2" opacity="0.7"/>`,
  // tilted down-left
  () => `<path d="M121 127 L131 130 L102 151 Z" fill="${ORANGE}" stroke="${ORANGE2}" stroke-width="3" stroke-linejoin="round"/><path d="M116 136 l9 2 M110 143 l7 2" stroke="${ORANGE2}" stroke-width="2" opacity="0.7"/>`,
];

const MOUTH = [
  // dotted smile
  () => dot(104, 166) + dot(112, 171) + dot(120, 173) + dot(128, 171) + dot(136, 166),
  // big dotted grin
  () => dot(98, 163) + dot(107, 169) + dot(116, 172) + dot(124, 172) + dot(133, 169) + dot(142, 163),
  // open 'o'
  () => `<ellipse cx="120" cy="170" rx="8" ry="9" fill="${COAL}"/>`,
  // small frown
  () => dot(106, 171) + dot(113, 167) + dot(120, 165) + dot(127, 167) + dot(134, 171),
  // wide happy
  () => dot(97, 161) + dot(106, 168) + dot(114, 172) + dot(120, 173) + dot(126, 172) + dot(134, 168) + dot(143, 161),
  // neutral line
  () => dot(104, 169) + dot(112, 169) + dot(120, 169) + dot(128, 169) + dot(136, 169),
  // surprised small o
  () => `<ellipse cx="120" cy="169" rx="5.5" ry="7" fill="${COAL}"/>`,
];

const HAT = [
  // bare
  () => '',
  // classic black top hat (red band)
  () => `<rect x="84" y="28" width="72" height="54" rx="4" fill="#2a2b30" stroke="${OUT}" stroke-width="${W}"/><rect x="84" y="64" width="72" height="12" fill="#b5384a"/><ellipse cx="120" cy="82" rx="60" ry="12" fill="#2a2b30" stroke="${OUT}" stroke-width="${W}"/>`,
  // colored top hat
  (c) => `<rect x="84" y="28" width="72" height="54" rx="4" fill="${c}" stroke="${OUT}" stroke-width="${W}"/><rect x="84" y="64" width="72" height="12" fill="${ACCENT}"/><ellipse cx="120" cy="82" rx="60" ry="12" fill="${c}" stroke="${OUT}" stroke-width="${W}"/>`,
  // top hat with holly + ribbon
  () => `<rect x="84" y="28" width="72" height="54" rx="4" fill="#2a2b30" stroke="${OUT}" stroke-width="${W}"/><rect x="84" y="64" width="72" height="12" fill="#2f7d4f"/><ellipse cx="120" cy="82" rx="60" ry="12" fill="#2a2b30" stroke="${OUT}" stroke-width="${W}"/><path d="M126 70 q10 -10 20 -4 q-3 11 -16 11 q-6 -2 -4 -7 Z" fill="#3a9c62" stroke="${OUT}" stroke-width="2" stroke-linejoin="round"/><path d="M126 70 q-10 -6 -20 -1 q4 10 16 8 q6 -3 4 -7 Z" fill="#2f7d4f" stroke="${OUT}" stroke-width="2" stroke-linejoin="round"/><circle cx="122" cy="72" r="3" fill="#d23b3b"/><circle cx="128" cy="76" r="3" fill="#d23b3b"/><circle cx="116" cy="76" r="3" fill="#d23b3b"/>`,
  // knit beanie with pom
  (c) => `<path d="M62 86 C62 50 88 34 120 34 C152 34 178 50 178 86 Z" fill="${c}" stroke="${OUT}" stroke-width="${W}"/><rect x="58" y="80" width="124" height="16" rx="8" fill="${c}" stroke="${OUT}" stroke-width="${W}"/><circle cx="120" cy="30" r="9" fill="${ACCENT}" stroke="${OUT}" stroke-width="${W}"/>`,
  // earflap cap
  (c) => `<path d="M60 92 C60 54 88 38 120 38 C152 38 180 54 180 92 Z" fill="${c}" stroke="${OUT}" stroke-width="${W}"/><path d="M62 90 q-8 24 4 42 q12 -3 12 -16 l-4 -24 Z" fill="${c}" stroke="${OUT}" stroke-width="${W}" stroke-linejoin="round"/><path d="M178 90 q8 24 -4 42 q-12 -3 -12 -16 l4 -24 Z" fill="${c}" stroke="${OUT}" stroke-width="${W}" stroke-linejoin="round"/><rect x="56" y="86" width="128" height="12" rx="6" fill="${c}" stroke="${OUT}" stroke-width="${W}"/>`,
  // striped knit beanie
  (c) => `<path d="M62 88 C62 50 88 34 120 34 C152 34 178 50 178 88 Z" fill="${c}" stroke="${OUT}" stroke-width="${W}"/><path d="M70 62 q50 -16 100 0" fill="none" stroke="${ACCENT}" stroke-width="5" opacity="0.8"/><path d="M64 76 q56 -14 112 0" fill="none" stroke="${ACCENT}" stroke-width="5" opacity="0.8"/><rect x="58" y="82" width="124" height="16" rx="8" fill="${ACCENT}" stroke="${OUT}" stroke-width="${W}"/><circle cx="120" cy="30" r="8" fill="${c}" stroke="${OUT}" stroke-width="${W}"/>`,
  // earmuffs
  (c) => `<path d="M64 118 C64 66 100 44 120 44 C140 44 176 66 176 118" fill="none" stroke="${OUT}" stroke-width="9" stroke-linecap="round"/><path d="M64 118 C64 66 100 44 120 44 C140 44 176 66 176 118" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/><circle cx="60" cy="120" r="16" fill="${c}" stroke="${OUT}" stroke-width="${W}"/><circle cx="180" cy="120" r="16" fill="${c}" stroke="${OUT}" stroke-width="${W}"/>`,
];

const scarfBase = (c) =>
  `<path d="M70 196 Q120 214 170 196 L172 212 Q120 232 68 212 Z" fill="${c}" stroke="${OUT}" stroke-width="${W}" stroke-linejoin="round"/>`;
const scarfTail = (c) =>
  `<path d="M146 208 h24 l6 30 h-28 Z" fill="${c}" stroke="${OUT}" stroke-width="${W}" stroke-linejoin="round"/><path d="M150 238 v-4 M158 238 v-4 M166 238 v-4 M173 238 v-4" stroke="${OUT}" stroke-width="2"/>`;

const SCARF = [
  // plain
  (c) => scarfBase(c) + scarfTail(c),
  // striped
  (c) => scarfBase(c) + `<path d="M74 202 Q120 218 166 202" fill="none" stroke="${ACCENT}" stroke-width="4" opacity="0.85"/><path d="M70 210 Q120 226 170 210" fill="none" stroke="${ACCENT}" stroke-width="4" opacity="0.85"/>` + scarfTail(c) + `<path d="M150 216 h22 M152 226 h22" stroke="${ACCENT}" stroke-width="3" opacity="0.85"/>`,
  // ribbed knit
  (c) => scarfBase(c) + `<path d="M84 200 v18 M98 202 v20 M112 203 v20 M128 203 v20 M142 202 v20 M156 200 v18" stroke="${OUT}" stroke-width="2" opacity="0.35"/>` + scarfTail(c),
  // polka dot
  (c) => scarfBase(c) + `<g fill="${ACCENT}" opacity="0.9"><circle cx="88" cy="206" r="3"/><circle cx="106" cy="210" r="3"/><circle cx="124" cy="211" r="3"/><circle cx="142" cy="209" r="3"/><circle cx="158" cy="205" r="3"/></g>` + scarfTail(c) + `<circle cx="158" cy="218" r="3" fill="${ACCENT}"/><circle cx="166" cy="230" r="3" fill="${ACCENT}"/>`,
  // chevron
  (c) => scarfBase(c) + `<path d="M76 210 l10 -8 l12 8 l12 -8 l12 8 l12 -8 l12 8" fill="none" stroke="${ACCENT}" stroke-width="3.5" opacity="0.85" stroke-linejoin="round"/>` + scarfTail(c),
  // two-tone tail with tassels
  (c) => scarfBase(c) + `<path d="M146 208 h24 l6 30 h-28 Z" fill="#455a74" stroke="${OUT}" stroke-width="${W}" stroke-linejoin="round"/><path d="M150 238 v5 M158 238 v5 M166 238 v5 M173 238 v5" stroke="#455a74" stroke-width="3"/>`,
  // double tail (both sides)
  (c) => scarfBase(c) + scarfTail(c) + `<path d="M64 208 h24 l-6 28 h-24 Z" fill="${c}" stroke="${OUT}" stroke-width="${W}" stroke-linejoin="round"/>`,
];

const ACCESSORY = [
  () => '',
  () => '',
  // two coal buttons
  () => coal(120, 182, 4.5) + coal(120, 195, 4.5),
  // little bird perched at the shoulder
  () => `<g transform="translate(190 182)"><ellipse cx="0" cy="0" rx="12" ry="10" fill="#d0553f" stroke="${OUT}" stroke-width="2.5"/><circle cx="-9" cy="-6" r="6" fill="#d0553f" stroke="${OUT}" stroke-width="2.5"/><path d="M-14 -6 l-7 2 l6 3 Z" fill="${ORANGE}" stroke="${OUT}" stroke-width="1.5" stroke-linejoin="round"/><circle cx="-10" cy="-7" r="1.6" fill="${COAL}"/><path d="M10 2 q8 2 12 -2 q-8 -2 -12 -2 Z" fill="#b84a36" stroke="${OUT}" stroke-width="1.5" stroke-linejoin="round"/></g>`,
  // holly sprig, top-left corner
  () => `<g transform="translate(40 44)"><path d="M0 0 q14 -8 24 2 q-10 10 -24 4 q-4 -4 0 -6 Z" fill="#2f7d4f" stroke="${OUT}" stroke-width="2" stroke-linejoin="round"/><path d="M2 6 q10 6 22 2 q-8 12 -22 6 q-4 -6 0 -8 Z" fill="#3a9c62" stroke="${OUT}" stroke-width="2" stroke-linejoin="round"/><circle cx="6" cy="6" r="3.5" fill="#d23b3b"/><circle cx="14" cy="10" r="3.5" fill="#d23b3b"/><circle cx="9" cy="13" r="3.5" fill="#d23b3b"/></g>`,
  // twig arms
  () => `<path d="M40 150 q-14 -4 -22 -14 M24 142 l-6 -1 M22 138 l-2 -6" stroke="#6a4a2a" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M200 150 q14 -4 22 -14 M216 142 l6 -1 M218 138 l2 -6" stroke="#6a4a2a" stroke-width="3" stroke-linecap="round" fill="none"/>`,
];

const CATS = { bg: BG, skin: SKIN, hatColor: HATC, scarfColor: SCARFC, snow: SNOW, cheeks: CHEEKS, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, scarf: SCARF, hat: HAT, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hatc = p('hatColor');
  const scarfc = p('scarfColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('snow')(),
    head(skin),
    p('cheeks')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(),
    p('scarf')(scarfc),
    p('hat')(hatc),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
