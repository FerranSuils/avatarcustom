/*!
 * "doodle" — seed-composed 2D avatar style. Loose, hand-drawn faces in wobbly
 * monoline black ink on paper-ish backgrounds (croodles-like). Minimal fills.
 * All parts authored on one template (viewBox 0 0 240 240, face at cx=120)
 * so every combination fits. Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('doodle');
const S = '#2b2b2b';
const W = 2.5;
const PAPER = '#fdfbf5';
const INK = `fill="none" stroke="${S}" stroke-width="${W}" stroke-linecap="round" stroke-linejoin="round"`;
const inkf = (f) => `fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linecap="round" stroke-linejoin="round"`;

const BG = ['#faf7f0', '#fffdf7', '#f4f1ea', '#eef2f5', '#f7f3ee', '#ffffff', '#eaf4f4', '#fdeef0', '#eef4ea', '#f3eefa', '#fbf3e6', '#eaf0f6', '#f0eefc', '#eafbf0', '#fff4e8'];
const ACCENT = ['#f6a5b0', '#f6b93b', '#7ec8e3', '#a3d9a5', '#c8a2d8', '#f5a679', '#e78fb3', '#88c9bf', '#9ad0c2', '#e8a0a8', '#b7a4e0'];

const ears = () =>
  `<path d="M55 118 c-11 -3 -14 12 -3 17 c5 2 9 0 11 -4" ${inkf(PAPER)}/>` +
  `<path d="M185 118 c11 -3 14 12 3 17 c-5 2 -9 0 -11 -4" ${inkf(PAPER)}/>`;
// Wobbly, imperfect head outline — the hand-drawn "paper" face field.
const head = () =>
  `<path d="M120 45 C144 44 161 52 172 68 C185 86 188 108 185 126 C182 150 170 176 148 189 C132 198 108 199 92 191 C70 180 56 158 54 132 C51 108 55 84 70 66 C84 50 102 46 120 45 Z" ${inkf(PAPER)}/>`;

const HAIR = [
  () => '',
  // sprouting tufts
  () => `<g ${INK}><path d="M78 66 q4 -16 10 -6"/><path d="M92 58 q4 -18 10 -6"/><path d="M108 54 q4 -18 10 -6"/><path d="M124 54 q4 -18 10 -6"/><path d="M140 58 q4 -16 10 -6"/><path d="M154 66 q4 -14 8 -4"/></g>`,
  // loose scribble crown
  () => `<path d="M66 80 c-6 -18 16 -24 20 -8 c0 -16 22 -20 26 -4 c4 -16 24 -14 24 2 c10 -12 26 -2 20 12" ${INK}/>`,
  // side swept
  () => `<path d="M58 100 C56 62 92 44 128 50 C150 54 166 68 170 84 C160 74 150 70 138 72 C150 58 96 52 82 78 C74 84 64 90 58 100 Z" ${inkf(PAPER)}/>`,
  // little bob
  () => `<path d="M54 122 C50 76 84 46 120 46 C156 46 190 76 186 122 C186 100 178 92 176 92 C176 70 64 70 64 92 C62 92 54 100 54 122 Z" ${inkf(PAPER)}/>`,
  // single curl
  () => `<path d="M120 46 q-6 -16 8 -18 q12 -1 9 10" ${INK}/>`,
  // two buns
  () => `<g ${inkf(PAPER)}><circle cx="60" cy="94" r="13"/><circle cx="180" cy="94" r="13"/></g><path d="M70 92 q50 -34 100 0" ${INK}/>`,
  // scalloped fringe
  () => `<path d="M58 108 C56 72 90 48 120 48 C150 48 184 72 182 108 C176 98 168 96 162 100 C156 104 150 96 144 100 C138 104 132 96 126 100 C120 104 114 96 108 100 C102 104 96 96 90 100 C84 104 76 98 70 100 C64 102 60 104 58 108 Z" ${inkf(PAPER)}/>`,
  // short spikes
  () => `<g ${INK}><path d="M70 78 l6 -16 l6 12"/><path d="M92 66 l6 -16 l6 14"/><path d="M114 60 l6 -16 l6 16"/><path d="M138 62 l6 -16 l6 16"/><path d="M160 70 l6 -14 l6 14"/></g>`,
  // center-parted curtains
  () => `<path d="M54 120 C52 74 86 46 120 46 C154 46 188 74 186 120 C182 100 172 94 164 96 C160 74 124 66 120 92 C116 66 80 74 76 96 C68 94 58 100 54 120 Z" ${inkf(PAPER)}/>`,
  // bob with long strands
  () => `<path d="M58 110 C56 70 88 48 120 48 C152 48 184 70 182 110 C178 96 168 90 160 92 C158 74 82 74 80 92 C72 90 62 96 58 110 Z" ${inkf(PAPER)}/><path d="M62 108 q-6 26 2 44 M178 108 q6 26 -2 44" ${INK}/>`,
];

const EYES = [
  // dots
  () => `<circle cx="98" cy="126" r="4" fill="${S}"/><circle cx="142" cy="126" r="4" fill="${S}"/>`,
  // open circles with pupils
  () => `<circle cx="98" cy="126" r="7" ${INK}/><circle cx="98" cy="127" r="2.5" fill="${S}"/><circle cx="142" cy="126" r="7" ${INK}/><circle cx="142" cy="127" r="2.5" fill="${S}"/>`,
  // happy upward arcs
  () => `<path d="M91 128 q7 -9 14 0" ${INK}/><path d="M135 128 q7 -9 14 0" ${INK}/>`,
  // content downward arcs
  () => `<path d="M91 125 q7 7 14 0" ${INK}/><path d="M135 125 q7 7 14 0" ${INK}/>`,
  // little ovals
  () => `<ellipse cx="98" cy="126" rx="5" ry="7" ${INK}/><circle cx="98" cy="127" r="2.5" fill="${S}"/><ellipse cx="142" cy="126" rx="5" ry="7" ${INK}/><circle cx="142" cy="127" r="2.5" fill="${S}"/>`,
  // wink
  () => `<path d="M91 126 q7 6 14 0" ${INK}/><circle cx="142" cy="126" r="4" fill="${S}"/>`,
  // x sparkle eyes
  () => `<path d="M94 122 l8 8 M102 122 l-8 8" ${INK}/><path d="M138 122 l8 8 M146 122 l-8 8" ${INK}/>`,
  // big round with glint
  () => `<circle cx="98" cy="126" r="8" fill="${S}"/><circle cx="95" cy="123" r="2.5" fill="#fff"/><circle cx="142" cy="126" r="8" fill="${S}"/><circle cx="139" cy="123" r="2.5" fill="#fff"/>`,
  // sleepy lines
  () => `<path d="M90 126 h16" ${INK}/><path d="M134 126 h16" ${INK}/>`,
  // wide surprised
  () => `<circle cx="98" cy="126" r="9" ${INK}/><circle cx="98" cy="127" r="3" fill="${S}"/><circle cx="142" cy="126" r="9" ${INK}/><circle cx="142" cy="127" r="3" fill="${S}"/>`,
  // side-glance dots
  () => `<circle cx="102" cy="126" r="4" fill="${S}"/><circle cx="146" cy="126" r="4" fill="${S}"/>`,
];

const BROWS = [
  () => '',
  () => '',
  () => `<path d="M90 110 q8 -3 16 -1" ${INK}/><path d="M134 110 q8 -3 16 -1" ${INK}/>`,
  () => `<path d="M90 104 q8 -2 16 0" ${INK}/><path d="M134 104 q8 -2 16 0" ${INK}/>`,
  () => `<path d="M90 108 h16" ${INK}/><path d="M134 108 h16" ${INK}/>`,
  () => `<path d="M90 106 q8 4 16 0" ${INK}/><path d="M134 106 q8 4 16 0" ${INK}/>`,
  () => `<path d="M90 106 l16 -3" ${INK}/><path d="M134 103 l16 3" ${INK}/>`,
  () => `<path d="M92 108 q6 -6 12 0" ${INK}/><path d="M136 108 q6 -6 12 0" ${INK}/>`,
];

const NOSE = [
  () => '',
  () => `<path d="M120 138 q-4 7 -1 10 q3 2 5 0" ${INK}/>`,
  () => `<circle cx="120" cy="145" r="2.5" fill="${S}"/>`,
  () => `<path d="M114 142 l6 6 l6 -6" ${INK}/>`,
  () => `<path d="M118 138 q-3 8 2 10" ${INK}/>`,
  () => `<path d="M120 138 v8" ${INK}/>`,
];

const MOUTH = [
  // smile
  () => `<path d="M104 160 q16 14 32 0" ${INK}/>`,
  // small o
  () => `<circle cx="120" cy="166" r="6" ${INK}/>`,
  // neutral squiggle
  () => `<path d="M106 165 q7 4 14 0 q7 -4 14 0" ${INK}/>`,
  // open grin
  () => `<path d="M102 160 q18 20 36 0 q-18 8 -36 0 Z" ${INK}/>`,
  // cat mouth
  () => `<path d="M110 162 q5 6 10 0 q5 6 10 0" ${INK}/>`,
  // surprised oval
  () => `<ellipse cx="120" cy="167" rx="5" ry="7" ${INK}/>`,
  // unsure wave
  () => `<path d="M104 165 q8 -4 16 0 q8 4 16 0" ${INK}/>`,
  // tongue out
  () => `<path d="M104 162 q16 12 32 0" ${INK}/><path d="M117 169 q3 8 7 0 Z" ${inkf('#f6c2c9')}/>`,
  // slight smile
  () => `<path d="M104 162 q16 8 32 0" ${INK}/>`,
  // small frown
  () => `<path d="M108 162 q12 -8 24 0" ${INK}/>`,
  // filled open grin
  () => `<path d="M106 160 q14 16 28 0 q-14 4 -28 0 Z" ${inkf('#f6c2c9')}/>`,
];

// Optional cheek blush (minimal accent color).
const CHEEKS = [
  () => '',
  () => '',
  (c) => `<ellipse cx="82" cy="150" rx="7" ry="4" fill="${c}" opacity="0.55"/><ellipse cx="158" cy="150" rx="7" ry="4" fill="${c}" opacity="0.55"/>`,
  (c) => `<g stroke="${c}" stroke-width="2" stroke-linecap="round"><path d="M78 149 l6 5"/><path d="M84 147 l6 5"/><path d="M152 149 l6 5"/><path d="M158 147 l6 5"/></g>`,
  (c) => `<circle cx="82" cy="150" r="5" fill="none" stroke="${c}" stroke-width="2"/><circle cx="158" cy="150" r="5" fill="none" stroke="${c}" stroke-width="2"/>`,
  (c) => `<circle cx="82" cy="150" r="6" fill="${c}" opacity="0.45"/><circle cx="158" cy="150" r="6" fill="${c}" opacity="0.45"/>`,
  (c) => `<g fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"><path d="M76 150 q6 4 12 0"/><path d="M152 150 q6 4 12 0"/></g>`,
];

const GLASSES = [
  () => '',
  () => '',
  () => `<g ${INK}><circle cx="98" cy="126" r="13"/><circle cx="142" cy="126" r="13"/><path d="M111 126 h18"/><path d="M85 122 l-10 -3"/><path d="M155 122 l10 -3"/></g>`,
  () => `<g ${INK}><rect x="84" y="114" width="28" height="24" rx="4"/><rect x="128" y="114" width="28" height="24" rx="4"/><path d="M112 126 h16"/></g>`,
  // round wire pair
  () => `<g ${INK}><path d="M84 126 q14 -10 28 0 M128 126 q14 -10 28 0"/><path d="M112 122 h16"/><path d="M84 124 l-10 -2 M156 124 l10 -2"/></g>`,
  // half-moon readers
  () => `<g ${INK}><path d="M84 126 a14 10 0 0 0 28 0"/><path d="M128 126 a14 10 0 0 0 28 0"/><path d="M112 124 h16"/></g>`,
  // filled shades
  () => `<g ${inkf(S)}><rect x="84" y="116" width="28" height="20" rx="3"/><rect x="128" y="116" width="28" height="20" rx="3"/></g><path d="M112 122 h16" ${INK}/>`,
];

const FRECKLES = [
  () => '',
  () => '',
  () => `<g fill="${S}">${[[100, 150], [108, 153], [92, 153], [140, 150], [132, 153], [148, 153]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.5"/>`).join('')}</g>`,
  () => `<g fill="${S}">${[[96, 148], [104, 150], [112, 149], [128, 149], [136, 150], [144, 148]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.5"/>`).join('')}</g>`,
  () => `<g ${INK}><path d="M98 150 l3 3 M106 148 l3 3 M134 148 l3 3 M142 150 l3 3"/></g>`,
];

// Optional shirt / neckline (minimal accent color), drawn behind the head.
const COLLAR = [
  () => '',
  () => '',
  () => `<path d="M80 206 q40 20 80 0" ${INK}/>`,
  (c) => `<path d="M72 240 L80 214 q40 18 80 0 L168 240 Z" ${inkf(c)}/>`,
  (c) => `<path d="M112 205 l8 7 l8 -7 l-3 14 l-5 -4 l-5 4 Z" ${inkf(c)}/>`,
  () => `<path d="M84 206 q36 16 72 0" ${INK}/><path d="M100 214 v14 M140 214 v14" ${INK}/>`,
  (c) => `<path d="M70 240 L82 210 q38 20 76 0 L170 240 Z" ${inkf(c)}/><path d="M120 214 v26" ${INK}/>`,
  (c) => `<path d="M120 206 l-12 10 l12 8 l12 -8 Z" ${inkf(c)}/><path d="M108 216 l-8 8 M132 216 l8 8" ${INK}/>`,
];

const ACCESSORY = [
  () => '',
  () => '',
  () => '',
  // party hat
  (c) => `<path d="M104 58 L120 22 L136 58 Z" ${inkf(c)}/><circle cx="120" cy="22" r="4" ${inkf(PAPER)}/>`,
  // bow
  (c) => `<path d="M120 52 l-16 -9 l0 18 Z" ${inkf(c)}/><path d="M120 52 l16 -9 l0 18 Z" ${inkf(c)}/><circle cx="120" cy="52" r="4" ${inkf(c)}/>`,
  // antenna boop
  () => `<path d="M120 45 q3 -18 13 -22" ${INK}/><circle cx="134" cy="21" r="4" ${INK}/>`,
  // little flower by the ear
  (c) => `<g transform="translate(168 92)"><g ${inkf(c)}>${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-7" rx="4" ry="7" transform="rotate(${a})"/>`).join('')}</g><circle cx="0" cy="0" r="3" fill="${S}"/></g>`,
  // beanie cap
  (c) => `<path d="M74 74 q46 -44 92 0 q-46 -14 -92 0 Z" ${inkf(c)}/><path d="M74 74 q46 -12 92 0" ${INK}/><circle cx="120" cy="30" r="5" ${inkf(PAPER)}/>`,
  // little crown
  (c) => `<path d="M96 54 L100 40 L110 50 L120 36 L130 50 L140 40 L144 54 Z" ${inkf(c)}/>`,
  // headphones
  () => `<path d="M70 104 q0 -52 50 -52 q50 0 50 52" ${INK}/><rect x="60" y="102" width="14" height="26" rx="5" ${inkf(PAPER)}/><rect x="166" y="102" width="14" height="26" rx="5" ${inkf(PAPER)}/>`,
];

// Optional doodled facial hair around the mouth / chin.
const FACIAL = [
  () => '',
  () => '',
  // mustache
  () => `<path d="M120 158 q-10 8 -20 4 M120 158 q10 8 20 4" ${INK}/>`,
  // short beard
  () => `<path d="M96 170 q24 24 48 0 q-4 20 -24 22 q-20 -2 -24 -22 Z" ${inkf(PAPER)}/>`,
  // stubble dots
  () => `<g fill="${S}">${[[104, 178], [112, 182], [120, 184], [128, 182], [136, 178], [100, 186], [120, 190], [140, 186]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.4"/>`).join('')}</g>`,
  // goatee
  () => `<path d="M112 176 q8 10 16 0 q-2 14 -8 16 q-6 -2 -8 -16 Z" ${inkf(PAPER)}/><path d="M120 158 q-8 6 -16 3 M120 158 q8 6 16 3" ${INK}/>`,
];

// Optional floating doodle sparkles near the head (minimal accent color).
const SPARKLE = [
  () => '',
  () => '',
  // twinkle plus-marks
  (c) => `<g stroke="${c}" stroke-width="2.5" stroke-linecap="round" fill="none"><path d="M188 70 v10 M183 75 h10"/><path d="M52 90 v8 M48 94 h8"/><path d="M180 150 v8 M176 154 h8"/></g>`,
  // little hearts
  (c) => `<g ${inkf(c)}><path d="M186 74 q4 -6 8 -2 q4 -4 6 2 q0 6 -8 12 q-8 -6 -6 -12 Z"/><path d="M48 150 q3 -5 6 -1 q3 -3 5 1 q0 5 -6 9 q-6 -4 -5 -9 Z"/></g>`,
  // orbiting dots
  (c) => `<g fill="${c}">${[[190, 80], [184, 66], [56, 78], [50, 150], [186, 158]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5"/>`).join('')}</g>`,
];

const CATS = { bg: BG, accent: ACCENT, hair: HAIR, brows: BROWS, eyes: EYES, glasses: GLASSES, nose: NOSE, cheeks: CHEEKS, freckles: FRECKLES, mouth: MOUTH, facial: FACIAL, collar: COLLAR, accessory: ACCESSORY, sparkle: SPARKLE };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const acc = p('accent');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('collar')(acc),
    ears(),
    head(),
    p('hair')(),
    p('brows')(),
    p('eyes')(),
    p('glasses')(),
    p('nose')(),
    p('cheeks')(acc),
    p('freckles')(),
    p('mouth')(),
    p('facial')(),
    p('accessory')(acc),
    p('sparkle')(acc),
  ];
  return svgDoc(options.size, layers);
}
