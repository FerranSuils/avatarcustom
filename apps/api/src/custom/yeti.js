/*!
 * "yeti" — seed-composed 2D avatar style. Big, friendly abominable snowmen.
 * A shaggy icy-fur face framed by a signature fluffy fur mane, with little
 * horns / ear-tufts, a blue nose and cold-rosy cheeks. All parts authored on
 * the shared template (viewBox 0 0 240 240, face at cx=120) so every
 * combination fits. Add entries to any array to add more variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('yeti');
const S = '#37485c'; // soft slate outline (reads on white/icy fur)
const W = 4;

// Icy fur tints (face + mane), cozy scarf colours, wintry backgrounds.
const FUR = ['#ffffff', '#eaf4ff', '#f5efe0', '#dfe4ea', '#cfe8f5', '#e6ddf0', '#d7efe9', '#c7d4e0', '#f0f6ff', '#dce9f2'];
const SCARFC = ['#c0392b', '#2e86ab', '#e0a80d', '#7d5ba6', '#2a9d8f', '#d1495b'];
const BG = ['#dbeefc', '#eef2f5', '#cdece7', '#e7ecf7', '#c9d8ec', '#d8e9f0', '#b9d4e8', '#e9e4f2', '#c3cfe2', '#d3ead9', '#bfe0e4', '#e4eef6', '#cddbe9', '#aeb9d4'];

const HORN = '#e8ddc7'; // bone
const ICE = '#bfe4f5'; // crystal / frost accent
const FLK = '#8fbfe0'; // snowflake blue
const EYE = '#2b3440'; // dark slate pupils

const head = (fur) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${fur}" stroke="${S}" stroke-width="${W}"/>`;

// A cluster of overlapping fur circles — [x, y, r] triples.
const fluff = (c, pts) =>
  `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${pts.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;

// Snowflake glyph at (x,y) scaled by s.
const flake = (x, y, s) =>
  `<g transform="translate(${x} ${y}) scale(${s})" stroke="${FLK}" stroke-width="1.6" stroke-linecap="round" fill="none"><path d="M0 -6 V6 M-6 0 H6 M-4.2 -4.2 L4.2 4.2 M-4.2 4.2 L4.2 -4.2"/></g>`;

// MANE — the signature fluffy fur frame behind the face. Always present.
const MANE = [
  // round cloud
  (c) => fluff(c, [[200, 125, 22], [189, 172, 22], [160, 206, 24], [120, 219, 26], [80, 206, 24], [51, 172, 22], [40, 125, 22], [51, 78, 22], [80, 44, 24], [120, 31, 26], [160, 44, 24], [189, 78, 22]]),
  // big bushy
  (c) => fluff(c, [[196, 120, 30], [168, 190, 30], [120, 214, 32], [72, 190, 30], [44, 120, 30], [72, 58, 30], [120, 34, 32], [168, 58, 30]]),
  // shaggy uneven
  (c) => fluff(c, [[198, 110, 20], [192, 150, 22], [172, 192, 24], [140, 214, 22], [104, 216, 22], [70, 196, 24], [48, 156, 22], [42, 112, 20], [58, 74, 24], [92, 46, 24], [130, 42, 22], [168, 60, 24]]),
  // tufted sides
  (c) => fluff(c, [[44, 110, 30], [46, 152, 28], [196, 110, 30], [194, 152, 28], [80, 44, 24], [120, 34, 26], [160, 44, 24], [80, 200, 24], [120, 210, 26], [160, 200, 24]]),
  // neat rounded
  (c) => fluff(c, [[188, 118, 20], [172, 170, 20], [130, 204, 22], [90, 204, 22], [52, 170, 20], [36, 118, 20], [52, 72, 20], [90, 40, 22], [130, 40, 22], [172, 72, 20]]),
  // wild asymmetric
  (c) => fluff(c, [[202, 116, 26], [184, 178, 28], [128, 220, 30], [70, 206, 26], [38, 150, 26], [40, 104, 24], [64, 52, 28], [118, 30, 30], [172, 50, 26], [200, 88, 22]]),
  // icicle fringe — rounded top with hanging points
  (c) => fluff(c, [[120, 32, 28], [80, 44, 24], [160, 44, 24], [48, 100, 24], [192, 100, 24], [44, 140, 24], [196, 140, 24], [70, 182, 22], [170, 182, 22]]) +
    `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${[64, 90, 116, 142, 168, 194].map((x) => `<path d="M${x - 11} 196 L${x + 11} 196 L${x} 220 Z"/>`).join('')}</g>`,
];

// HORNS / ear-tufts on top of the head. Takes the fur colour for furry variants.
const HORNS = [
  () => '',
  // small rounded bone nubs
  (fur) => `<g fill="${HORN}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M84 56 C78 36 88 26 96 30 C99 40 96 50 94 58 Z"/><path d="M156 56 C162 36 152 26 144 30 C141 40 144 50 146 58 Z"/></g>`,
  // curved little horns
  (fur) => `<g fill="${HORN}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M86 56 C72 40 74 22 90 18 C86 26 88 40 98 52 Z"/><path d="M154 56 C168 40 166 22 150 18 C154 26 152 40 142 52 Z"/></g>`,
  // pointy fur ear-tufts
  (fur) => `<g fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M74 58 L84 18 L102 54 Z"/><path d="M166 58 L156 18 L138 54 Z"/></g>`,
  // round fuzzy ear-puffs
  (fur) => `<g fill="${fur}" stroke="${S}" stroke-width="${W}"><circle cx="72" cy="52" r="17"/><circle cx="168" cy="52" r="17"/></g>`,
  // icy crystal horns
  (fur) => `<g fill="${ICE}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round" opacity="0.95"><path d="M82 56 L92 20 L100 54 Z"/><path d="M158 56 L148 20 L140 54 Z"/></g><g fill="#ffffff" opacity="0.6"><path d="M90 40 L96 26 L100 42 Z"/><path d="M150 40 L144 26 L140 42 Z"/></g>`,
  // big fluffy double tufts
  (fur) => `<g fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M66 60 L72 22 L86 46 L96 20 L104 56 Z"/><path d="M174 60 L168 22 L154 46 L144 20 L136 56 Z"/></g>`,
];

// BROW — heavy furry brow, dark for readability. y≈100-111.
const BROW = [
  () => `<path d="M84 108 q13 -7 26 0" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M130 108 q13 -7 26 0" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  () => `<path d="M84 102 q13 -9 26 -2" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M130 100 q13 -9 26 2" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  () => `<path d="M84 104 l26 7" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M130 111 l26 -7" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  () => `<path d="M84 110 l26 -6" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M130 104 l26 6" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  () => `<path d="M84 107 h26" stroke="${S}" stroke-width="7" stroke-linecap="round"/><path d="M130 107 h26" stroke="${S}" stroke-width="7" stroke-linecap="round"/>`,
  // bushy fur tufts
  () => `<g fill="${S}"><path d="M82 110 q6 -10 14 -6 q8 -3 14 3 q-6 3 -13 1 q-8 3 -15 2 Z"/><path d="M130 108 q6 -6 14 -3 q8 -4 15 4 q-7 2 -14 0 q-8 2 -15 -1 Z"/></g>`,
];

// EYES — big and friendly. cy≈126, cx≈98 / 142.
const EYES = [
  // friendly round
  () => `<circle cx="98" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="127" r="7" fill="${EYE}"/><circle cx="95" cy="123" r="2.5" fill="#fff"/><circle cx="142" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="127" r="7" fill="${EYE}"/><circle cx="139" cy="123" r="2.5" fill="#fff"/>`,
  // sleepy half-lidded
  () => `<path d="M86 124 q12 7 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 124 q12 7 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  () => `<circle cx="98" cy="126" r="15" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="5" fill="${EYE}"/><circle cx="142" cy="126" r="15" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="5" fill="${EYE}"/>`,
  // sparkly
  () => `<circle cx="98" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="7" fill="${EYE}"/><circle cx="94" cy="122" r="3" fill="#fff"/><circle cx="101" cy="129" r="1.6" fill="#fff"/><circle cx="142" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="7" fill="${EYE}"/><circle cx="138" cy="122" r="3" fill="#fff"/><circle cx="145" cy="129" r="1.6" fill="#fff"/>`,
  // wide happy tall ovals
  () => `<ellipse cx="98" cy="126" rx="11" ry="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="128" r="6" fill="${EYE}"/><ellipse cx="142" cy="126" rx="11" ry="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="128" r="6" fill="${EYE}"/>`,
  // content closed (happy ^_^)
  () => `<path d="M86 128 Q98 116 110 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 128 Q142 116 154 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // simple cute dots
  () => `<circle cx="98" cy="126" r="7" fill="${EYE}"/><circle cx="95" cy="123" r="2.2" fill="#fff"/><circle cx="142" cy="126" r="7" fill="${EYE}"/><circle cx="139" cy="123" r="2.2" fill="#fff"/>`,
  // side glance
  () => `<circle cx="98" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="6" fill="${EYE}"/><circle cx="142" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="6" fill="${EYE}"/>`,
];

// NOSE — blue-tinted. Around y146.
const NOSE = [
  // soft blue oval
  () => `<ellipse cx="120" cy="146" rx="11" ry="8" fill="#9cc3de" stroke="${S}" stroke-width="3"/><ellipse cx="116" cy="144" rx="3" ry="2" fill="#ffffff" opacity="0.6"/>`,
  // round blue button
  () => `<circle cx="120" cy="146" r="9" fill="#a9cbe4" stroke="${S}" stroke-width="3"/><circle cx="117" cy="143" r="2.5" fill="#ffffff" opacity="0.6"/>`,
  // wide blue with nostrils
  () => `<path d="M104 142 Q120 156 136 142 Q120 152 104 142 Z" fill="#93bcd8" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="112" cy="146" r="1.8" fill="${S}"/><circle cx="128" cy="146" r="1.8" fill="${S}"/>`,
  // small triangle blue
  () => `<path d="M112 140 L128 140 L120 152 Z" fill="#9cc3de" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // big rounded snout nose
  () => `<ellipse cx="120" cy="147" rx="14" ry="10" fill="#8fb8d6" stroke="${S}" stroke-width="3"/><ellipse cx="114" cy="147" rx="2.2" ry="3" fill="${S}"/><ellipse cx="126" cy="147" rx="2.2" ry="3" fill="${S}"/>`,
];

// MOUTH — wide and expressive. y≈160-190.
const MOUTH = [
  // goofy grin
  () => `<path d="M96 164 Q120 184 144 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big open smile
  () => `<path d="M100 162 Q120 188 140 162 Z" fill="#7a3b4a" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M106 165 Q120 174 134 165" fill="#e78b9c"/>`,
  // gasp O
  () => `<ellipse cx="120" cy="170" rx="12" ry="15" fill="#7a3b4a" stroke="${S}" stroke-width="4"/>`,
  // tusky underbite
  () => `<path d="M100 166 Q120 176 140 166" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M108 168 L112 156 L117 168 Z" fill="#fff" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M132 168 L128 156 L123 168 Z" fill="#fff" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // tongue out
  () => `<path d="M100 162 Q120 176 140 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M112 168 C110 184 130 184 128 168 Z" fill="#e78b9c" stroke="${S}" stroke-width="2.5"/>`,
  // content small smile
  () => `<path d="M108 166 Q120 174 132 166" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // toothy grin
  () => `<path d="M100 162 Q120 182 140 162 Z" fill="#fff" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><path d="M100 162 H140" stroke="${S}" stroke-width="3"/><path d="M112 162 V176 M120 162 V180 M128 162 V176" stroke="${S}" stroke-width="1.8"/>`,
  // big laugh
  () => `<path d="M98 160 Q120 190 142 160 Z" fill="#7a3b4a" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M110 178 Q120 186 130 178 Z" fill="#e78b9c"/><path d="M98 160 H142" stroke="${S}" stroke-width="3" opacity="0.6"/>`,
];

// CHEEKS — cold rosy blush. Mostly optional.
const CHEEKS = [
  () => '',
  () => '',
  () => `<ellipse cx="78" cy="158" rx="12" ry="7" fill="#f4a6b4" opacity="0.65"/><ellipse cx="162" cy="158" rx="12" ry="7" fill="#f4a6b4" opacity="0.65"/>`,
  () => `<ellipse cx="78" cy="158" rx="13" ry="8" fill="#ef8ea0" opacity="0.7"/><ellipse cx="162" cy="158" rx="13" ry="8" fill="#ef8ea0" opacity="0.7"/><circle cx="74" cy="155" r="1.6" fill="#fff" opacity="0.8"/><circle cx="166" cy="155" r="1.6" fill="#fff" opacity="0.8"/>`,
];

// FROST — snow / ice caught in the fur. Mostly optional.
const FROST = [
  () => '',
  () => '',
  // snowflakes caught in the fur
  () => flake(70, 60, 1) + flake(172, 66, 0.9) + flake(120, 40, 1.1) + flake(52, 120, 0.8),
  // icicles hanging from the top
  () => `<g fill="${ICE}" stroke="${S}" stroke-width="1.5" stroke-linejoin="round">${[[92, 44], [120, 40], [150, 44]].map(([x, y]) => `<path d="M${x - 4} ${y} L${x + 4} ${y} L${x} ${y + 16} Z"/>`).join('')}</g>`,
  // snow dusting on the crown
  () => `<g fill="#ffffff" opacity="0.85">${[[92, 50], [104, 44], [118, 42], [132, 44], [146, 50], [110, 48], [128, 48]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g>`,
];

// TUFT — a little cowlick on the crown. Mostly optional. Takes fur colour.
const TUFT = [
  () => '',
  () => '',
  // curl
  (fur) => `<path d="M120 36 C118 22 132 18 132 28 C132 34 124 34 124 30" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // strands
  (fur) => `<g fill="${fur}" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M112 42 L116 20 L122 40 Z"/><path d="M122 40 L130 22 L132 42 Z"/></g>`,
];

// SCARF — a cosy knitted scarf at the neck. Mostly optional. Takes scarf colour.
const SCARF = [
  () => '',
  () => '',
  // knitted with a hanging tail
  (sc) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M74 198 Q120 214 166 198 L170 214 Q120 232 70 214 Z" fill="${sc}"/><path d="M150 210 L172 216 L166 236 L146 228 Z" fill="${sc}"/></g><g stroke="${S}" stroke-width="1.5" opacity="0.4">${[80, 96, 112, 128, 144, 160].map((x) => `<path d="M${x} 202 L${x - 4} 216"/>`).join('')}</g>`,
  // chunky ribbed
  (sc) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M70 196 Q120 216 170 196 L172 220 Q120 238 68 220 Z" fill="${sc}"/></g><g stroke="#ffffff" stroke-width="2" opacity="0.35">${[78, 100, 122, 144, 164].map((x) => `<path d="M${x} 200 L${x} 224"/>`).join('')}</g>`,
  // striped
  (sc) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M74 199 Q120 215 166 199 L169 216 Q120 232 71 216 Z" fill="${sc}"/><path d="M146 210 L168 216 L163 234 L143 227 Z" fill="${sc}"/></g><g stroke="#ffffff" stroke-width="3" opacity="0.5">${[86, 110, 134, 158].map((x) => `<path d="M${x} 203 L${x - 3} 214"/>`).join('')}</g>`,
];

// BGSNOW — falling snow specks behind everything. Mostly optional.
const BGSNOW = [
  () => '',
  () => '',
  () => `<g fill="#ffffff" opacity="0.7">${[[30, 40], [210, 60], [50, 200], [200, 190], [24, 120], [216, 140], [120, 20], [40, 90], [190, 30]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g>`,
  () => `<g fill="#ffffff" opacity="0.55">${[[28, 50, 4], [206, 44, 3], [36, 168, 3], [210, 176, 4], [20, 110, 2.5], [220, 120, 3], [52, 26, 2.5], [186, 210, 3], [110, 16, 3]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`,
];

const CATS = {
  bg: BG, fur: FUR, scarfColor: SCARFC, bgSnow: BGSNOW, mane: MANE, cheeks: CHEEKS,
  brow: BROW, eyes: EYES, nose: NOSE, mouth: MOUTH, horns: HORNS, tuft: TUFT,
  frost: FROST, scarf: SCARF,
};

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const fur = p('fur');
  const sc = p('scarfColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('bgSnow')(),
    p('mane')(fur),
    head(fur),
    p('cheeks')(),
    p('brow')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(),
    p('horns')(fur),
    p('tuft')(fur),
    p('frost')(),
    p('scarf')(sc),
  ];
  return svgDoc(options.size, layers);
}
