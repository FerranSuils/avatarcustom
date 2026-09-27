/*!
 * "minotaur" — seed-composed 2D avatar style. The bull-headed labyrinth beast.
 * All parts authored on one template (viewBox 0 0 240 240, face at cx=120) so
 * every combination fits: big curved bone HORNS (always present) rise over a
 * shaggy MANE, bull EARS splay to the sides, and a broad light MUZZLE carries a
 * big NOSE RING plus avataaars-grade expression mouths (bull snort + battle
 * scream). The muzzle patch is a lighter tone so the mouth reads on any hide.
 * Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('minotaur');
const S = '#241a12';
const W = 4;

const BONE = '#e8dcc6';
const BRONZE = '#b5793a';
const BRONZED = '#8a5a28';
const GOLDR = '#e0a83a';
const EARIN = '#c98a7a';    // dusty-pink inner ear

// Brown, black, tan, grey, red-brown, cream hides — varied in lightness.
const FUR = ['#7a4a24', '#5c3a1e', '#8d5a2e', '#3a2f26', '#2e2620', '#9a9a9a', '#7d7d7d', '#b58a5a', '#a5502f', '#c9b48a', '#e8dcc0', '#6a4030'];
// Labyrinth stone, ember, blood red, dusk, bronze.
const BG = ['#6b6f76', '#7d8188', '#4a4e56', '#d2691e', '#b5471f', '#8a1f1f', '#a02828', '#3a2a4a', '#4a3a5e', '#8a5a2a', '#a5762f', '#2e2a26'];

// Tonal shade helper (lighten f>1 / darken f<1) — keeps muzzle/mane/horn in-family.
const clamp = (x) => Math.max(0, Math.min(255, Math.round(x)));
const shade = (hex, f) => {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  if (f <= 1) { r *= f; g *= f; b *= f; }
  else { const t = f - 1; r += (255 - r) * t; g += (255 - g) * t; b += (255 - b) * t; }
  return `#${((1 << 24) | (clamp(r) << 16) | (clamp(g) << 8) | clamp(b)).toString(16).slice(1)}`;
};
// Mirror a left-side fragment across x=120 so pairs stay perfectly symmetric.
const pair = (m) => `${m}<g transform="translate(240 0) scale(-1 1)">${m}</g>`;

const head = (c) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;
const shoulders = (c) =>
  `<path d="M40 240 L42 210 C74 224 166 224 198 210 L200 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;
const neck = (c) =>
  `<path d="M96 192 h48 v14 q0 10 -24 10 q-24 0 -24 -10 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;
// Broad bull muzzle (a lighter patch) with two big nostrils ~y156.
const muzzle = (m) =>
  `<path d="M84 150 Q84 132 120 132 Q156 132 156 150 Q160 178 138 190 Q120 196 102 190 Q80 178 84 150 Z" fill="${m}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<ellipse cx="104" cy="156" rx="6" ry="8" fill="${S}"/><ellipse cx="136" cy="156" rx="6" ry="8" fill="${S}"/>`;

// Small expression building blocks (shared eye anchors: cy126, cx 98 / 142).
const eyeO = (cx, r = 10) =>
  `<circle cx="${cx}" cy="126" r="${r}" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx + 1}" cy="127" r="5" fill="${S}"/><circle cx="${cx - 2}" cy="123" r="1.7" fill="#fff"/>`;
const heart = (cx) =>
  `<path d="M${cx} 132 C${cx - 9} 124 ${cx - 9} 115 ${cx - 4} 115 C${cx - 1.5} 115 ${cx} 117 ${cx} 119 ` +
  `C${cx} 117 ${cx + 1.5} 115 ${cx + 4} 115 C${cx + 9} 115 ${cx + 9} 124 ${cx} 132 Z" fill="#e8476b" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;
const xeye = (cx) =>
  `<path d="M${cx - 8} 118 L${cx + 8} 134 M${cx + 8} 118 L${cx - 8} 134" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`;
const tear = (cx) =>
  `<path d="M${cx} 137 C${cx - 4} 147 ${cx - 4} 153 ${cx} 155 C${cx + 4} 153 ${cx + 4} 147 ${cx} 137 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`;

// EARS — bull ears splayed to the sides, always present (drawn behind the head).
const EARS = [
  // relaxed sideways
  (f, m) => pair(`<path d="M62 116 C36 110 18 118 12 132 C18 148 46 148 66 132 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M56 120 C40 118 28 124 26 131 C34 138 48 136 58 128 Z" fill="${m}" opacity="0.6"/>`),
  // alert, angled up
  (f, m) => pair(`<path d="M64 110 C40 100 20 102 12 114 C18 130 46 128 66 118 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M58 114 C42 111 30 116 28 124 C36 131 50 128 60 120 Z" fill="${m}" opacity="0.6"/>`),
  // one ear flopped (left up, right down)
  (f, m) => `<path d="M176 116 C204 110 222 118 228 132 C222 148 194 148 174 132 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M184 120 C200 118 212 124 214 131 C206 138 192 136 182 128 Z" fill="${m}" opacity="0.6"/>` +
    `<path d="M64 122 C40 124 22 140 20 158 C30 166 52 158 66 138 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M58 128 C42 132 32 144 32 154 C42 158 52 150 58 138 Z" fill="${m}" opacity="0.6"/>`,
  // small rounded
  (f, m) => pair(`<path d="M60 118 C42 114 30 120 28 130 C34 140 50 138 62 130 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M54 122 C42 120 34 124 33 130 C39 135 48 133 55 127 Z" fill="${m}" opacity="0.6"/>`),
];

// MANE — shaggy hair between the horns (drawn over the crown, under the horns).
const MANE = [
  () => '',
  // topknot tuft
  (c) => `<path d="M104 46 C100 24 112 14 120 14 C128 14 140 24 136 46 C130 36 110 36 104 46 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // shaggy fringe across the forehead
  (c) => `<path d="M78 60 Q84 40 96 52 Q100 36 112 50 Q120 34 128 50 Q140 36 144 52 Q156 40 162 60 Q120 50 78 60 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // wild spiky tuft
  (c) => `<path d="M98 48 L92 20 L108 40 L120 12 L132 40 L148 20 L142 48 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // mohawk crest
  (c) => `<path d="M110 50 C104 30 108 12 120 8 C132 12 136 30 130 50 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M120 12 v36" stroke="${S}" stroke-width="1.5" opacity="0.4"/>`,
];

// Fierce brows (~y106).
const BROWS = [
  // heavy angry V
  () => `<path d="M84 100 L112 112 M156 100 L128 112" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // thick low straight
  () => `<path d="M84 108 h28 M128 108 h28" stroke="${S}" stroke-width="6.5" stroke-linecap="round"/>`,
  // furrowed with a crease
  () => `<path d="M86 104 l26 6 M154 104 l-26 6" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M116 99 h8" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // heavy arched, glowering
  () => `<path d="M84 106 q14 -6 28 2 M156 106 q-14 -6 -28 2" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // bushy slab
  () => `<path d="M82 106 h30 M128 106 h30" stroke="${S}" stroke-width="8" stroke-linecap="round"/>`,
];

// EYES — avataaars-grade set, all equally weighted, incl. a fierce bull glare.
const EYES = [
  // fierce glare (theme)
  () => `<path d="M84 122 L112 118 Q114 130 100 132 Q88 132 84 122 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="126" r="5" fill="${S}"/>` +
    `<path d="M156 122 L128 118 Q126 130 140 132 Q152 132 156 122 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="140" cy="126" r="5" fill="${S}"/>`,
  // round open
  () => eyeO(98) + eyeO(142),
  // hearts
  () => heart(98) + heart(142),
  // dizzy X-X
  () => xeye(98) + xeye(142),
  // crying
  () => eyeO(98) + eyeO(142) + tear(92) + tear(148),
  // wink (left closed)
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142),
  // squint-happy
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  () => eyeO(98, 14) + eyeO(142, 14),
  // closed content
  () => `<path d="M88 123 Q98 132 108 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 123 Q142 132 152 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side glance
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="5" fill="${S}"/>`,
];

// MOUTH — full avataaars-grade set on the light muzzle (dark ink reads on it).
// Takes the muzzle colour for the puffed-cheek eating variant. 5 vomit, 6 scream.
const MOUTH = [
  // smile
  () => `<path d="M100 168 Q120 182 140 168" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`,
  // big laugh
  () => `<path d="M98 166 Q120 172 142 166 Q138 188 120 190 Q102 188 98 166 Z" fill="#7a1f2a" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M102 168 q18 4 36 0 l-2 7 q-16 3 -32 0 Z" fill="#fff"/>`,
  // grimace — teeth grid (big blunt bull teeth)
  () => `<rect x="96" y="164" width="48" height="20" rx="6" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 164 v20 M120 164 v20 M132 164 v20" stroke="${S}" stroke-width="2"/><path d="M96 174 h48" stroke="${S}" stroke-width="2"/>`,
  // tongue out
  () => `<path d="M102 166 Q120 178 138 166" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><path d="M112 172 Q111 186 120 186 Q129 186 128 172 Q120 177 112 172 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // eating / chewing — puffed muzzle (takes muzzle colour)
  (c) => `<circle cx="96" cy="166" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="144" cy="166" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 170 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`,
  // vomit — green stream over the chin to ~y205 (index 5)
  () => `<path d="M102 162 Q120 154 138 162 Q137 176 120 180 Q103 176 102 162 Z" fill="#6a1a26" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M108 169 C105 182 104 194 107 203 Q120 210 133 203 C136 194 135 182 132 169 Q120 175 108 169 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="113" cy="190" rx="2.6" ry="3.4" fill="#7cc94e"/><ellipse cx="126" cy="196" rx="2.4" ry="3" fill="#7cc94e"/>` +
    `<circle cx="106" cy="207" r="3" fill="#a8e05f" stroke="${S}" stroke-width="1.5"/><circle cx="134" cy="205" r="2.6" fill="#a8e05f" stroke="${S}" stroke-width="1.5"/>`,
  // battle scream — huge dark open maw (index 6)
  () => `<path d="M100 158 Q120 150 140 158 Q146 182 120 196 Q94 182 100 158 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 154 l4 6 5 -6 5 6 5 -6 4 6" fill="#fff"/><path d="M108 186 Q120 178 132 186 Q120 192 108 186 Z" fill="#e5738a"/>`,
  // sad frown
  () => `<path d="M100 180 Q120 164 140 180" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M102 172 h36" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`,
  // disbelief wavy line
  () => `<path d="M100 172 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`,
  // bull snort (theme) — set jaw with two lower tusks jutting up
  () => `<path d="M102 170 q18 6 36 0" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><path d="M112 172 L107 182 L117 174 Z" fill="#fff" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/><path d="M128 172 L133 182 L123 174 Z" fill="#fff" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`,
  // snarl (theme) — bared teeth with upward tusks
  () => `<path d="M100 166 q20 -6 40 0" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><path d="M110 166 v8 M120 166 v9 M130 166 v8" stroke="${S}" stroke-width="2"/><path d="M112 168 L107 159 M128 168 L133 159" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
];

// NOSE RING — a big ring through the septum, encircling the mouth (drawn on top).
const NOSERING = [
  () => '',
  // classic heavy bronze ring
  () => `<circle cx="120" cy="171" r="12" fill="none" stroke="${BRONZE}" stroke-width="4"/><circle cx="120" cy="160" r="2.6" fill="${BRONZED}"/>`,
  // thick gold ring
  () => `<circle cx="120" cy="173" r="14" fill="none" stroke="${GOLDR}" stroke-width="5"/><circle cx="120" cy="160" r="3" fill="${GOLDR}"/>`,
  // smaller ring
  () => `<circle cx="120" cy="169" r="8" fill="none" stroke="${BRONZE}" stroke-width="3.5"/><circle cx="120" cy="161" r="2" fill="${BRONZED}"/>`,
  // twin septum rings
  () => `<circle cx="110" cy="169" r="7" fill="none" stroke="${BRONZE}" stroke-width="3"/><circle cx="130" cy="169" r="7" fill="none" stroke="${BRONZE}" stroke-width="3"/>`,
];

// BREATH — steam snorted from the nostrils (several none).
const BREATH = [
  () => '',
  () => '',
  () => `<g fill="#e8e8ea" opacity="0.8"><circle cx="150" cy="150" r="6"/><circle cx="160" cy="143" r="4.5"/><circle cx="90" cy="150" r="6"/><circle cx="80" cy="143" r="4.5"/></g>`,
  () => `<g fill="#dcdce0" opacity="0.85"><circle cx="152" cy="152" r="7"/><circle cx="163" cy="145" r="5"/><circle cx="171" cy="139" r="3.5"/><circle cx="88" cy="152" r="7"/><circle cx="77" cy="145" r="5"/><circle cx="69" cy="139" r="3.5"/></g>`,
];

// HORNS — big curved bone horns, ALWAYS present, drawn last above everything.
const HORNS = [
  // wide upward-curving
  (c) => pair(`<path d="M74 76 C54 60 30 54 16 60 C28 60 48 68 68 88 C72 84 74 80 74 76 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`),
  // forward-pointing
  (c) => pair(`<path d="M72 72 C60 84 40 92 22 88 C30 78 42 76 66 84 C70 78 72 74 72 72 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`),
  // ram-curl
  (c) => pair(`<path d="M74 74 C50 66 30 76 30 96 C30 110 44 114 52 102 C44 106 38 98 44 90 C52 82 66 84 72 90 C74 84 74 78 74 74 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`),
  // broken (left snapped, right full)
  (c) => `<path d="M72 74 C58 68 46 68 40 76 L50 88 C56 82 66 82 70 88 C72 82 72 78 72 74 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M44 72 l-7 -6 M46 78 l-9 -3" stroke="${S}" stroke-width="2" stroke-linecap="round"/>` +
    `<g transform="translate(240 0) scale(-1 1)"><path d="M74 76 C54 60 30 54 16 60 C28 60 48 68 68 88 C72 84 74 80 74 76 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/></g>`,
  // tall upright
  (c) => pair(`<path d="M74 72 C66 44 62 22 68 8 C78 20 82 44 80 72 C78 74 76 74 74 72 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`),
  // short stubby
  (c) => pair(`<path d="M74 74 C66 66 54 64 46 70 C54 74 64 78 70 86 C74 82 74 78 74 74 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`),
];

// COLLAR — over the shoulders (several).
const COLLAR = [
  () => '',
  // fur ruff
  (f) => `<path d="M64 206 Q120 226 176 206 Q180 220 168 232 Q120 244 72 232 Q60 220 64 206 Z" fill="${shade(f, 0.78)}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><g stroke="${S}" stroke-width="1.5" opacity="0.5" fill="none"><path d="M84 214 l-4 12 M104 220 l-2 13 M120 222 v13 M136 220 l2 13 M156 214 l4 12"/></g>`,
  // bronze breastplate
  () => `<path d="M70 208 Q120 224 170 208 L176 240 L64 240 Z" fill="${BRONZE}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><circle cx="120" cy="224" r="6" fill="${GOLDR}" stroke="${S}" stroke-width="2"/><path d="M92 216 v22 M148 216 v22" stroke="${BRONZED}" stroke-width="3"/>`,
  // rope with a bone charm
  () => `<path d="M72 206 Q120 222 168 206" fill="none" stroke="#b58a5a" stroke-width="6" stroke-linecap="round"/><path d="M72 206 Q120 222 168 206" fill="none" stroke="${S}" stroke-width="1" stroke-dasharray="4 3"/><g stroke="${S}" stroke-width="1.5" stroke-linejoin="round"><rect x="113" y="216" width="14" height="5" rx="2" fill="${BONE}"/><circle cx="113" cy="218" r="3.5" fill="${BONE}"/><circle cx="127" cy="218" r="3.5" fill="${BONE}"/></g>`,
  // studded leather
  () => `<path d="M66 208 Q120 224 174 208 L178 226 Q120 240 62 226 Z" fill="#5a3a24" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><g fill="${BRONZED}" stroke="${S}" stroke-width="1">${[74, 92, 110, 128, 146, 164].map((x) => `<circle cx="${x}" cy="218" r="2.6"/>`).join('')}</g>`,
];

// ACCESSORY — labyrinth props (drawn on top). Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  // battle-axe over the shoulder
  () => `<g transform="translate(192 150) rotate(18)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><rect x="-3" y="-30" width="6" height="98" rx="2" fill="#7a5230"/><path d="M3 -28 q28 4 30 26 q-20 -10 -30 -6 Z" fill="#9aa0a8"/><path d="M-3 -28 q-28 4 -30 26 q20 -10 30 -6 Z" fill="#c4cad2"/></g>`,
  // maze tablet held at the shoulder
  () => `<g transform="translate(52 206)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><rect x="-16" y="-16" width="32" height="36" rx="3" fill="#c9b48a"/><path d="M-10 -10 h14 v6 h-8 v6 h12" fill="none" stroke="${S}" stroke-width="2"/></g>`,
  // torn war banner on a pole
  () => `<g transform="translate(182 42)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><rect x="-2" y="-22" width="4" height="72" fill="#7a5230"/><path d="M2 -20 L34 -16 L28 -8 L34 0 L2 4 Z" fill="#a02828"/><path d="M2 -8 L20 -6" stroke="#6a1a1a" stroke-width="1.5"/></g>`,
  // bone skull charm at the shoulder
  () => `<g transform="translate(58 208)" stroke="${S}" stroke-width="2" stroke-linejoin="round"><circle cx="0" cy="0" r="9" fill="${BONE}"/><circle cx="-3" cy="-1" r="2" fill="${S}"/><circle cx="3" cy="-1" r="2" fill="${S}"/><path d="M-4 5 h8 M-2 5 v4 M1 5 v4" stroke="${S}" stroke-width="1.5"/></g>`,
];

const CATS = { bg: BG, fur: FUR, ears: EARS, mane: MANE, brows: BROWS, eyes: EYES, mouth: MOUTH, nosering: NOSERING, breath: BREATH, horns: HORNS, collar: COLLAR, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const fur = p('fur');
  const bg = normColor(options.backgroundColor) || p('bg');
  const muzC = shade(fur, 1.5);
  const maneC = shade(fur, 0.7);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    shoulders(fur),
    neck(fur),
    p('ears')(fur, EARIN),
    head(fur),
    p('mane')(maneC),
    muzzle(muzC),
    p('brows')(),
    p('eyes')(),
    p('mouth')(muzC),
    p('nosering')(),
    p('breath')(),
    p('horns')(BONE),
    p('collar')(fur),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
