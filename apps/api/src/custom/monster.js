/*!
 * "monster" — seed-composed 2D avatar style. Cute, colorful little monsters.
 * All parts authored on one template (viewBox 0 0 240 240, face at cx=120)
 * so every combination fits. Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('monster');
const S = '#241a34';
const W = 4;

// Bright, playful monster body colors, plus soft candy backgrounds.
const BODY = ['#7ac74f', '#8e6bd4', '#31c6b3', '#f5993d', '#ff7aa2', '#4bb4e6', '#f4c542', '#e2604f', '#a06cd5', '#2fbf9b', '#ffd166', '#5ad2f0', '#c77dff'];
const BG = ['#fef3c7', '#dcfce7', '#e0f2fe', '#fae8ff', '#ffe4e6', '#ede9fe', '#d1fae5', '#fee2e2', '#e0e7ff', '#fef9c3', '#ffe8d6', '#e6fcf5', '#f3e8ff'];

// Tonal accents derived from the body color keep spots/belly/horns in-family
// (a teal monster gets teal-ish spots, an orange one gets orange spots).
const clamp = (x) => Math.max(0, Math.min(255, Math.round(x)));
const shade = (hex, f) => {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  if (f <= 1) { r *= f; g *= f; b *= f; }
  else { const t = f - 1; r += (255 - r) * t; g += (255 - g) * t; b += (255 - b) * t; }
  return `#${((1 << 24) | (clamp(r) << 16) | (clamp(g) << 8) | clamp(b)).toString(16).slice(1)}`;
};

const head = (c) =>
  `<path d="M120 48 C170 48 198 88 198 130 C198 180 162 204 120 204 C78 204 42 180 42 130 C42 88 70 48 120 48 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;

const EARS = [
  () => '',
  () => '',
  (c) => `<ellipse cx="46" cy="118" rx="15" ry="22" fill="${c}" stroke="${S}" stroke-width="${W}"/><ellipse cx="194" cy="118" rx="15" ry="22" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  (c) => `<circle cx="50" cy="104" r="15" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="190" cy="104" r="15" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // tall pointed ears
  (c) => `<path d="M60 96 L40 44 L86 84 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M180 96 L200 44 L154 84 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // floppy down ears
  (c) => `<path d="M56 108 C34 118 30 150 46 168 C58 152 62 130 74 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M184 108 C206 118 210 150 194 168 C182 152 178 130 166 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // tufted ear nubs
  (c) => `<circle cx="58" cy="92" r="12" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="182" cy="92" r="12" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M58 82 v-10 M52 86 l-6 -8 M64 86 l6 -8" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M182 82 v-10 M176 86 l-6 -8 M188 86 l6 -8" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
];

const BELLY = [
  () => '',
  () => '',
  (c) => `<ellipse cx="120" cy="168" rx="40" ry="28" fill="${shade(c, 1.35)}" stroke="${S}" stroke-width="3"/>`,
];

const SPOTS = [
  () => '',
  () => '',
  // polka spots
  (c) => `<g fill="${shade(c, 0.78)}"><circle cx="70" cy="150" r="8"/><circle cx="170" cy="150" r="8"/><circle cx="120" cy="192" r="7"/></g>`,
  // scale ripples
  (c) => `<g fill="none" stroke="${shade(c, 0.75)}" stroke-width="3" stroke-linecap="round"><path d="M92 182 q12 10 24 0"/><path d="M116 182 q12 10 24 0"/><path d="M104 196 q12 10 24 0"/></g>`,
  // cheek stripes
  (c) => `<g stroke="${shade(c, 0.72)}" stroke-width="5" stroke-linecap="round"><path d="M62 100 q12 -6 22 -3"/><path d="M62 118 q12 -4 22 -1"/><path d="M178 100 q-12 -6 -22 -3"/><path d="M178 118 q-12 -4 -22 -1"/></g>`,
  // tummy stripes
  (c) => `<g fill="none" stroke="${shade(c, 0.76)}" stroke-width="6" stroke-linecap="round"><path d="M96 150 q24 12 48 0"/><path d="M92 166 q28 12 56 0"/><path d="M96 182 q24 10 48 0"/></g>`,
  // scattered freckle spots
  (c) => `<g fill="${shade(c, 0.72)}"><circle cx="150" cy="112" r="4"/><circle cx="164" cy="128" r="3"/><circle cx="76" cy="112" r="4"/><circle cx="64" cy="128" r="3"/><circle cx="120" cy="196" r="4"/></g>`,
  // two big blotches
  (c) => `<g fill="${shade(c, 0.8)}"><ellipse cx="72" cy="160" rx="16" ry="13"/><ellipse cx="168" cy="164" rx="14" ry="11"/></g>`,
];

const CHEEKS = [
  () => '',
  () => '',
  () => `<ellipse cx="74" cy="152" rx="12" ry="7" fill="#ff8fa3" opacity="0.5"/><ellipse cx="166" cy="152" rx="12" ry="7" fill="#ff8fa3" opacity="0.5"/>`,
];

const MOUTH = [
  // big smile with two top fangs
  () => `<path d="M92 158 Q120 192 148 158 Z" fill="#b23a5e" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M104 160 L109 172 L114 160 Z" fill="#fff"/><path d="M126 160 L131 172 L136 160 Z" fill="#fff"/>`,
  // toothy grin (row of teeth)
  () => `<path d="M90 156 Q120 188 150 156 Z" fill="#7a2540" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M98 158 h44 v8 h-44 Z" fill="#fff"/><path d="M110 158 v8 M122 158 v8 M134 158 v8" stroke="${S}" stroke-width="2"/>`,
  // open mouth with tongue
  () => `<path d="M96 158 Q120 190 144 158 Z" fill="#7a2540" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M106 174 q14 14 28 0 Z" fill="#e5738a" stroke="${S}" stroke-width="2"/>`,
  // cute smile with one fang
  () => `<path d="M104 162 Q120 178 136 162" fill="none" stroke="${S}" stroke-width="${W}" stroke-linecap="round"/><path d="M123 167 L127 177 L131 167 Z" fill="#fff" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
  // underbite (two bottom fangs)
  () => `<path d="M96 162 Q120 180 144 162" fill="none" stroke="${S}" stroke-width="${W}" stroke-linecap="round"/><path d="M108 170 L112 160 L116 170 Z" fill="#fff" stroke="${S}" stroke-width="2" stroke-linejoin="round"/><path d="M124 170 L128 160 L132 170 Z" fill="#fff" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
  // wavy nervous mouth
  () => `<path d="M96 168 q8 -8 16 0 q8 8 16 0 q8 -8 16 0" fill="none" stroke="${S}" stroke-width="${W}" stroke-linecap="round"/>`,
  // wide shocked O
  () => `<ellipse cx="120" cy="170" rx="18" ry="20" fill="#7a2540" stroke="${S}" stroke-width="${W}"/><path d="M108 182 q12 12 24 0 Z" fill="#e5738a"/>`,
  // small closed smile
  () => `<path d="M104 164 q16 14 32 0" fill="none" stroke="${S}" stroke-width="${W}" stroke-linecap="round"/>`,
  // big open laugh with fangs
  () => `<path d="M88 156 Q120 200 152 156 Z" fill="#7a2540" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M100 158 L106 172 L112 158 Z" fill="#fff"/><path d="M128 158 L134 172 L140 158 Z" fill="#fff"/><path d="M104 186 q16 10 32 0" fill="#e5738a" stroke="${S}" stroke-width="2"/>`,
];

const NOSE = [
  () => '',
  () => '',
  () => `<ellipse cx="120" cy="148" rx="7" ry="4" fill="${S}"/>`,
  () => `<circle cx="112" cy="149" r="3.5" fill="${S}"/><circle cx="128" cy="149" r="3.5" fill="${S}"/>`,
];

const EYES = [
  // two round googly eyes
  () => `<circle cx="98" cy="126" r="18" fill="#fff" stroke="${S}" stroke-width="${W}"/><circle cx="142" cy="126" r="18" fill="#fff" stroke="${S}" stroke-width="${W}"/><circle cx="100" cy="129" r="8" fill="${S}"/><circle cx="144" cy="129" r="8" fill="${S}"/><circle cx="95" cy="122" r="3" fill="#fff"/><circle cx="139" cy="122" r="3" fill="#fff"/>`,
  // two tall buggy ovals
  () => `<ellipse cx="98" cy="124" rx="15" ry="20" fill="#fff" stroke="${S}" stroke-width="${W}"/><ellipse cx="142" cy="124" rx="15" ry="20" fill="#fff" stroke="${S}" stroke-width="${W}"/><circle cx="98" cy="130" r="8" fill="${S}"/><circle cx="142" cy="130" r="8" fill="${S}"/><circle cx="95" cy="125" r="3" fill="#fff"/><circle cx="139" cy="125" r="3" fill="#fff"/>`,
  // one big cyclops eye
  () => `<circle cx="120" cy="126" r="26" fill="#fff" stroke="${S}" stroke-width="${W}"/><circle cx="122" cy="130" r="12" fill="${S}"/><circle cx="116" cy="121" r="4.5" fill="#fff"/>`,
  // three eyes (two low, one high)
  () => `<circle cx="94" cy="134" r="14" fill="#fff" stroke="${S}" stroke-width="${W}"/><circle cx="146" cy="134" r="14" fill="#fff" stroke="${S}" stroke-width="${W}"/><circle cx="120" cy="104" r="14" fill="#fff" stroke="${S}" stroke-width="${W}"/><circle cx="96" cy="136" r="6" fill="${S}"/><circle cx="148" cy="136" r="6" fill="${S}"/><circle cx="120" cy="106" r="6" fill="${S}"/>`,
  // two happy arcs
  () => `<path d="M84 130 Q98 114 112 130" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M128 130 Q142 114 156 130" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // three eyes in a row
  () => `<circle cx="90" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="${W}"/><circle cx="120" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="${W}"/><circle cx="150" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="${W}"/><circle cx="90" cy="128" r="5" fill="${S}"/><circle cx="120" cy="128" r="5" fill="${S}"/><circle cx="150" cy="128" r="5" fill="${S}"/>`,
  // winking (right eye closed)
  () => `<circle cx="98" cy="126" r="18" fill="#fff" stroke="${S}" stroke-width="${W}"/><circle cx="100" cy="129" r="8" fill="${S}"/><circle cx="95" cy="122" r="3" fill="#fff"/><path d="M128 128 q14 8 28 0" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // sleepy half-lidded
  () => `<path d="M80 124 a18 14 0 0 1 36 0 Z" fill="#fff" stroke="${S}" stroke-width="${W}"/><circle cx="98" cy="123" r="6" fill="${S}"/><path d="M124 124 a18 14 0 0 1 36 0 Z" fill="#fff" stroke="${S}" stroke-width="${W}"/><circle cx="142" cy="123" r="6" fill="${S}"/>`,
  // big sparkly anime eyes
  () => `<ellipse cx="98" cy="126" rx="17" ry="21" fill="#fff" stroke="${S}" stroke-width="${W}"/><ellipse cx="142" cy="126" rx="17" ry="21" fill="#fff" stroke="${S}" stroke-width="${W}"/><circle cx="98" cy="128" r="11" fill="${S}"/><circle cx="142" cy="128" r="11" fill="${S}"/><circle cx="94" cy="123" r="4" fill="#fff"/><circle cx="138" cy="123" r="4" fill="#fff"/><circle cx="102" cy="132" r="2.5" fill="#fff" opacity="0.8"/><circle cx="146" cy="132" r="2.5" fill="#fff" opacity="0.8"/>`,
  // angry slanted eyes
  () => `<circle cx="98" cy="128" r="15" fill="#fff" stroke="${S}" stroke-width="${W}"/><circle cx="142" cy="128" r="15" fill="#fff" stroke="${S}" stroke-width="${W}"/><circle cx="102" cy="130" r="7" fill="${S}"/><circle cx="138" cy="130" r="7" fill="${S}"/><path d="M82 112 L112 122" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M158 112 L128 122" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

const BROWS = [
  () => '',
  () => '',
  () => '',
  () => `<path d="M82 104 q16 -9 30 -2" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M128 102 q14 -7 30 2" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  () => `<path d="M84 100 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M130 100 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

const HORNS = [
  () => '',
  // two straight triangle horns
  (c) => `<path d="M76 60 L64 26 L96 52 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M164 60 L176 26 L144 52 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // two curved ram horns
  (c) => `<path d="M80 58 C70 40 76 28 90 30 C84 38 86 48 98 54 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M160 58 C170 40 164 28 150 30 C156 38 154 48 142 54 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // two antennae with round tips
  (c) => `<g stroke="${S}" stroke-width="${W}" stroke-linecap="round" fill="none"><path d="M98 52 C92 34 86 28 84 20"/><path d="M142 52 C148 34 154 28 156 20"/></g><circle cx="83" cy="18" r="9" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="157" cy="18" r="9" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // single unicorn spike
  (c) => `<path d="M106 52 L120 14 L134 52 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M113 40 h14" stroke="${S}" stroke-width="2"/>`,
  // dino spike row
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M90 52 L84 24 L104 48 Z"/><path d="M110 48 L120 16 L130 48 Z"/><path d="M136 48 L156 24 L150 52 Z"/></g>`,
  // two straight antennae with balls
  (c) => `<g stroke="${S}" stroke-width="${W}" stroke-linecap="round"><path d="M100 50 L92 24"/><path d="M140 50 L148 24"/></g><circle cx="90" cy="20" r="7" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="150" cy="20" r="7" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // floppy bunny-ear nubs
  (c) => `<ellipse cx="94" cy="30" rx="12" ry="26" fill="${c}" stroke="${S}" stroke-width="${W}" transform="rotate(-12 94 30)"/><ellipse cx="146" cy="30" rx="12" ry="26" fill="${c}" stroke="${S}" stroke-width="${W}" transform="rotate(12 146 30)"/>`,
  // two stubby curved nubs
  (c) => `<path d="M82 56 C74 42 78 30 90 32 C85 40 88 48 98 52 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M158 56 C166 42 162 30 150 32 C155 40 152 48 142 52 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // tall back-swept pair
  (c) => `<path d="M84 54 C74 30 60 20 52 22 C66 26 74 40 96 50 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M156 54 C166 30 180 20 188 22 C174 26 166 40 144 50 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // little antler branches
  (c) => `<g fill="none" stroke="${S}" stroke-width="${W}" stroke-linecap="round"><path d="M92 52 L84 26 M84 34 L72 28 M86 30 L98 22"/><path d="M148 52 L156 26 M156 34 L168 28 M154 30 L142 22"/></g>`,
  // crown of four spikes
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M74 54 L70 34 L86 50 Z"/><path d="M100 50 L100 24 L114 46 Z"/><path d="M126 46 L140 24 L140 50 Z"/><path d="M154 50 L170 34 L166 54 Z"/></g>`,
  // two bobble antennae on springs
  (c) => `<g stroke="${S}" stroke-width="${W}" fill="none" stroke-linecap="round"><path d="M100 50 q-8 -12 0 -18 q8 -6 0 -14"/><path d="M140 50 q8 -12 0 -18 q-8 -6 0 -14"/></g><circle cx="100" cy="14" r="8" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="140" cy="14" r="8" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

// Optional head tuft / fin (tonal, in-family with the body). Several empty so "none" is common.
const TUFT = [
  () => '',
  () => '',
  () => '',
  // curl cowlick
  (c) => `<path d="M120 50 C118 34 130 30 138 36 C132 38 130 44 120 50 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // three sprout hairs
  (c) => `<g fill="none" stroke="${S}" stroke-width="${W}" stroke-linecap="round"><path d="M120 50 L120 26"/><path d="M108 52 L100 32"/><path d="M132 52 L140 32"/></g>`,
  // mohawk fin
  (c) => `<path d="M104 52 Q120 18 136 52 Q120 40 104 52 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
];

// Optional collar / bow at the neck. Several empty so "none" is common.
const NECK = [
  () => '',
  () => '',
  () => '',
  // bowtie
  () => `<path d="M120 200 L104 192 L104 208 Z" fill="#e2604f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M120 200 L136 192 L136 208 Z" fill="#e2604f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="120" cy="200" r="4" fill="#b23a5e"/>`,
  // bell collar
  () => `<path d="M84 196 Q120 210 156 196" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/><circle cx="120" cy="206" r="6" fill="#f4c542" stroke="${S}" stroke-width="3"/>`,
];

const CATS = { bg: BG, body: BODY, ears: EARS, belly: BELLY, spots: SPOTS, cheeks: CHEEKS, mouth: MOUTH, nose: NOSE, eyes: EYES, brows: BROWS, horns: HORNS, tuft: TUFT, neck: NECK };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const body = p('body');
  const bg = normColor(options.backgroundColor) || p('bg');
  const hornc = shade(body, 1.28);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('ears')(body),
    head(body),
    p('neck')(),
    p('belly')(body),
    p('spots')(body),
    p('cheeks')(),
    p('mouth')(),
    p('nose')(),
    p('eyes')(),
    p('brows')(),
    p('horns')(hornc),
    p('tuft')(hornc),
  ];
  return svgDoc(options.size, layers);
}
