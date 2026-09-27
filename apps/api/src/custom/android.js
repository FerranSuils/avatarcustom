/*!
 * "android" — seed-composed 2D avatar style. Sleek humanlike synthetic people
 * (distinct from the clunky robot and the half-machine cyborg). Smooth
 * pale/pearl/matte synthetic skin with subtle face SEAMS and a glowing temple/
 * cheek port, sleek modern hair or a smooth head-shell, glowing artificial iris
 * eyes, LED accents and a high-collar bodysuit with a chest power-core glow.
 * All parts authored on the shared template (viewBox 0 0 240 240, face at
 * cx=120) so every combination lines up. Full avataaars-grade expression sets
 * (loading-spinner eyes, coolant-tear crying). Add entries to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('android');
const S = '#2b2833';    // soft outline
const DARK = '#141019'; // port / screen dark
const WIRE = '#5a6472'; // charging cable grey
const W = 4;

// ---- palettes ----
// Synthetic skin: pale, pearl, matte + a couple metallic (silver / steel / rose-gold).
const SKIN = ['#f4e9e1', '#efe0d6', '#e8d5c8', '#f0e6ee', '#e6e9f0', '#dfe6ea', '#e9c9bc', '#d8c9be', '#cdd2d8', '#c2c8d0', '#e9d6c2', '#f2ded0'];
// Sleek modern hair.
const HAIRC = ['#2b2b2b', '#3a3a44', '#5b6cc4', '#7a4a24', '#caa14a', '#e8e8ec', '#b34a6a', '#3aa0a0', '#6f4e37', '#9b59b6', '#d0d0d8', '#4a5a7a'];
// Sleek dark bodysuit tones.
const SUITC = ['#2b2f3a', '#3a3f4c', '#1f2733', '#4a2f4a', '#2f4a4a', '#5a3a4a', '#33405a', '#40404a', '#5a4a3a', '#2f3a2f'];
// LED / iris glow.
const GLOW = ['#31d6e6', '#3bd1ff', '#5ce0c8', '#7b8cff', '#b46bff', '#ff5db1', '#ff8a3b', '#39e39a', '#ffd24a'];
// Backgrounds: clean white lab, cyan tech, gradient, dark UI, rose-gold.
const BG = ['#f2f5f8', '#e6eef2', '#d8ecf0', '#cfe8f2', '#e9dfe9', '#f0e2e6', '#f5e0d8', '#f7ead9', '#1a2230', '#14202c', '#243040', '#dfe8ee'];

// ---- fixed helpers (humanlike head) ----
const HEADPATH = 'M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z';
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="14" ry="19" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="14" ry="19" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const neck = (skin) => `<path d="M104 194 L104 214 Q120 222 136 214 L136 194 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) => `<path d="${HEADPATH}" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// ---- high-collar bodysuit building blocks ----
const shoulders = (c) => `<path d="M44 240 L52 212 C82 226 158 226 188 212 L196 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const collarStand = (c) => `<path d="M100 214 L96 190 L108 196 L108 214 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M140 214 L144 190 L132 196 L132 214 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const coreDisc = (g) => `<circle cx="120" cy="230" r="8" fill="${g}" opacity="0.3"/><circle cx="120" cy="230" r="5" fill="${g}" stroke="${S}" stroke-width="2"/><circle cx="120" cy="230" r="1.8" fill="#fff" opacity="0.8"/>`;
const coreBar = (g) => `<rect x="115" y="220" width="10" height="18" rx="4" fill="${g}" opacity="0.3"/><rect x="117.5" y="222" width="5" height="14" rx="2.5" fill="${g}"/>`;
const coreRing = (g) => `<circle cx="120" cy="230" r="8" fill="none" stroke="${g}" stroke-width="3"/><circle cx="120" cy="230" r="2.5" fill="${g}"/>`;
const zipSeam = (g) => `<path d="M120 196 V240" stroke="${g}" stroke-width="2" opacity="0.6"/>`;

const COLLAR = [
  (c, g) => shoulders(c) + collarStand(c) + coreDisc(g),
  (c, g) => shoulders(c) + collarStand(c) + coreBar(g),
  (c, g) => shoulders(c) + collarStand(c) + zipSeam(g) + coreRing(g),
  (c, g) => shoulders(c) + collarStand(c) + coreRing(g),
];

// ---- face seams (subtle synthetic panel lines) ----
const SEAM = [
  () => '',
  () => `<g fill="none" stroke="${S}" stroke-width="1.5" opacity="0.35"><path d="M150 98 Q160 128 150 158"/></g>`,
  () => `<g fill="none" stroke="${S}" stroke-width="1.5" opacity="0.35"><path d="M150 98 Q160 128 150 158"/><path d="M90 98 Q80 128 90 158"/></g>`,
  () => `<g fill="none" stroke="${S}" stroke-width="1.5" opacity="0.3"><path d="M120 150 V194"/><path d="M108 176 H132"/></g>`,
  (g) => `<g fill="none" stroke="${g}" stroke-width="1.5" opacity="0.5"><path d="M150 100 Q158 128 150 156"/></g><g fill="none" stroke="${S}" stroke-width="1.5" opacity="0.3"><path d="M90 100 Q82 128 90 156"/></g>`,
];

// ---- glowing temple / cheek port ----
const PORT = [
  () => '',
  () => '',
  (g) => `<rect x="150" y="138" width="18" height="12" rx="3" fill="${DARK}" stroke="${S}" stroke-width="2"/><g fill="${g}"><circle cx="155" cy="144" r="1.8"/><circle cx="161" cy="144" r="1.8"/></g>`,
  (g) => `<g stroke="${S}" stroke-width="2"><rect x="150" y="136" width="20" height="14" rx="3" fill="${DARK}"/></g><g fill="${g}">${[0, 1, 2].map((i) => `<rect x="${154 + i * 5}" y="139" width="3" height="8" rx="1"/>`).join('')}</g>`,
  (g) => `<circle cx="160" cy="140" r="7" fill="${DARK}" stroke="${S}" stroke-width="2"/><circle cx="160" cy="140" r="3" fill="${g}"/>`,
];

// ---- subtle brows ----
const BROW = [
  () => '',
  () => `<path d="M86 108 q12 -5 24 -1" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M130 108 q12 -4 24 1" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  () => `<path d="M88 106 l22 3" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M130 109 l22 -3" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
];

// ---- artificial iris eye building blocks ----
const irisEye = (cx, g) =>
  `<ellipse cx="${cx}" cy="126" rx="12" ry="10" fill="#fff" stroke="${S}" stroke-width="2.5"/>` +
  `<circle cx="${cx}" cy="126" r="6.5" fill="${g}" opacity="0.25"/>` +
  `<circle cx="${cx}" cy="126" r="6.5" fill="none" stroke="${g}" stroke-width="2.5"/>` +
  `<circle cx="${cx}" cy="126" r="2.6" fill="${S}"/>`;
const heartEye = (cx) => `<path d="M${cx} 133 C${cx - 9} 124 ${cx - 6} 116 ${cx} 121 C${cx + 6} 116 ${cx + 9} 124 ${cx} 133 Z" fill="#ff5d7a" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`;
const xeye = (cx) => `<path d="M${cx - 7} 119 L${cx + 7} 133 M${cx + 7} 119 L${cx - 7} 133" stroke="#ff3b57" stroke-width="4" stroke-linecap="round"/>`;
const coolant = (cx) => `<path d="M${cx} 138 C${cx - 4} 148 ${cx - 4} 156 ${cx} 158 C${cx + 4} 156 ${cx + 4} 148 ${cx} 138 Z" fill="#3ad0e6" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`;
const spinner = (cx, g) => `<circle cx="${cx}" cy="126" r="9" fill="none" stroke="${g}" stroke-width="2.5" opacity="0.3"/><path d="M${cx} 117 A9 9 0 0 1 ${cx + 9} 126" fill="none" stroke="${g}" stroke-width="3" stroke-linecap="round"/>`;
const sideIris = (cx, g) =>
  `<ellipse cx="${cx}" cy="126" rx="12" ry="10" fill="#fff" stroke="${S}" stroke-width="2.5"/>` +
  `<circle cx="${cx + 5}" cy="126" r="5.5" fill="${g}" opacity="0.3"/>` +
  `<circle cx="${cx + 5}" cy="126" r="5.5" fill="none" stroke="${g}" stroke-width="2.5"/>` +
  `<circle cx="${cx + 5}" cy="126" r="2.4" fill="${S}"/>`;

// EYES — avataaars-grade set (equally weighted).
const EYES = [
  // glowing iris rings
  (g) => irisEye(98, g) + irisEye(142, g),
  // hearts
  () => heartEye(98) + heartEye(142),
  // dizzy X-X — error
  () => xeye(98) + xeye(142),
  // crying coolant
  (g) => irisEye(98, g) + irisEye(142, g) + coolant(94) + coolant(146),
  // wink
  (g) => `<path d="M87 126 q11 7 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + irisEye(142, g),
  // squint-happy (glowing arcs)
  (g) => `<path d="M86 130 Q98 120 110 130" fill="none" stroke="${g}" stroke-width="4" stroke-linecap="round"/><path d="M130 130 Q142 120 154 130" fill="none" stroke="${g}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised (wide)
  (g) => `<circle cx="98" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="2.5"/><circle cx="98" cy="126" r="5" fill="none" stroke="${g}" stroke-width="2.5"/><circle cx="98" cy="126" r="2" fill="${S}"/><circle cx="142" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="2.5"/><circle cx="142" cy="126" r="5" fill="none" stroke="${g}" stroke-width="2.5"/><circle cx="142" cy="126" r="2" fill="${S}"/>`,
  // closed-content
  () => `<path d="M87 124 Q98 133 109 124" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 124 Q142 133 153 124" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side-glance
  (g) => sideIris(98, g) + sideIris(142, g),
  // loading spinner
  (g) => spinner(98, g) + spinner(142, g),
];

// ---- nose ----
const NOSE = [
  () => '',
  () => `<path d="M120 134 q-5 11 -2 15 q2 2 4 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="148" r="2.4" fill="${S}"/>`,
  () => `<path d="M114 148 q6 4 12 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
];

// MOUTH — avataaars-grade set (index 5 vomit, 2 scream). Takes (glow, skin).
const MOUTH = [
  // smile
  () => `<path d="M104 164 Q120 179 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big laugh (teeth)
  () => `<path d="M102 162 Q120 184 138 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M102 162 h36" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // scream (open dark)
  () => `<path d="M104 158 Q120 150 136 158 Q142 178 120 190 Q98 178 104 158 Z" fill="#3a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M110 182 Q120 176 130 182 Q120 187 110 182 Z" fill="#e5738a"/>`,
  // grimace (teeth grid)
  () => `<rect x="98" y="158" width="44" height="18" rx="6" fill="#fff" stroke="${S}" stroke-width="3.5"/><g stroke="${S}" stroke-width="2"><path d="M98 167 H142"/><path d="M110 158 V176"/><path d="M120 158 V176"/><path d="M130 158 V176"/></g>`,
  // tongue-out (synthetic pink)
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#ff8aa6" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // vomit — glitchy oil / coolant (index 5)
  () => `<path d="M104 158 Q120 152 136 158 Q136 170 120 174 Q104 170 104 158 Z" fill="#2b2833" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M110 166 C108 180 108 192 112 200 Q120 206 128 200 C132 192 132 180 130 166 Q120 172 110 166 Z" fill="#2fb6c9" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<g fill="#1a6f7c"><rect x="112" y="184" width="4" height="4"/><rect x="124" y="190" width="4" height="4"/></g>`,
  // eating (puffed cheeks — takes skin)
  (g, sk) => `<circle cx="96" cy="162" r="12" fill="${sk}" stroke="${S}" stroke-width="3.5"/><circle cx="144" cy="162" r="12" fill="${sk}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sad frown
  () => `<path d="M104 174 Q120 160 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat
  () => `<path d="M104 168 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy
  () => `<path d="M102 168 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // pixel-bar mouth (theme LED)
  (g) => `<rect x="100" y="162" width="40" height="12" rx="3" fill="${DARK}" stroke="${S}" stroke-width="2.5"/><g fill="${g}">${[104, 111, 118, 125, 132].map((x) => `<rect x="${x}" y="165" width="4" height="6" rx="1"/>`).join('')}</g>`,
  // waveform mouth (theme)
  (g) => `<rect x="98" y="160" width="44" height="14" rx="4" fill="${DARK}" stroke="${S}" stroke-width="2.5"/><path d="M102 167 h6 l3 -6 3 12 3 -9 3 5 h11" fill="none" stroke="${g}" stroke-width="2.5" stroke-linejoin="round"/>`,
];

// ---- LED accents (ring around one eye / chin light) ----
const LED = [
  () => '',
  () => '',
  (g) => `<circle cx="142" cy="126" r="16" fill="none" stroke="${g}" stroke-width="2.5" opacity="0.8"/>`,
  (g) => `<circle cx="98" cy="126" r="16" fill="none" stroke="${g}" stroke-width="2.5" stroke-dasharray="3 4" opacity="0.8"/>`,
  (g) => `<circle cx="120" cy="188" r="4" fill="${g}" opacity="0.3"/><circle cx="120" cy="188" r="2.2" fill="${g}"/>`,
  (g) => `<g fill="${g}"><circle cx="82" cy="150" r="2.4" opacity="0.9"/><circle cx="158" cy="150" r="2.4" opacity="0.9"/></g>`,
];

// ---- sleek hair / head-shell (single wide silhouettes). Takes (colour, glow). ----
const HAIR = [
  // sleek side-swept
  (c, g) => `<path d="M52 118 C52 66 82 40 120 40 C158 40 188 66 188 118 C188 96 168 80 148 84 C150 62 96 62 88 84 C68 80 52 96 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // slick-back with glowing streak
  (c, g) => `<path d="M54 116 C54 68 84 44 120 44 C156 44 186 68 186 116 C186 98 172 86 150 88 C150 72 90 72 90 88 C68 86 54 98 54 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 46 C140 48 150 60 150 86" fill="none" stroke="${g}" stroke-width="3" opacity="0.8"/>`,
  // long straight with side locks
  (c, g) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M48 120 C48 68 82 42 120 42 C158 42 192 68 192 120 C192 98 174 84 152 88 C152 66 88 66 88 88 C66 84 48 98 48 120 Z"/><path d="M50 112 C46 150 48 178 54 198 L70 190 C64 168 62 140 64 116 Z"/><path d="M190 112 C194 150 192 178 186 198 L170 190 C176 168 178 140 176 116 Z"/></g>`,
  // pixie / short side part
  (c, g) => `<path d="M54 116 C54 70 84 44 120 44 C156 44 186 70 186 112 C186 96 172 84 150 88 C150 66 118 60 108 74 C104 66 78 70 72 92 C60 96 54 104 54 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // high sleek ponytail with streak
  (c, g) => `<path d="M56 116 C56 70 86 46 120 46 C154 46 184 70 184 116 C184 98 170 86 150 88 C150 72 90 72 90 88 C72 86 56 98 56 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M180 70 C202 64 210 92 200 122 C196 102 186 90 172 92 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M96 60 H150" stroke="${g}" stroke-width="2.5" opacity="0.7"/>`,
  // smooth head-shell (single wide silhouette)
  (c, g) => `<path d="M50 122 C50 66 82 42 120 42 C158 42 190 66 190 122 C190 108 180 98 168 98 L72 98 C60 98 50 108 50 122 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M72 96 H168" stroke="${S}" stroke-width="2" opacity="0.4"/>`,
  // head-shell with dorsal fin + glow line
  (c, g) => `<path d="M50 122 C50 66 82 42 120 42 C158 42 190 66 190 122 C190 108 180 98 168 98 L72 98 C60 98 50 108 50 122 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 42 L120 20 L134 30 L120 44 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M120 52 V96" stroke="${g}" stroke-width="2.5" opacity="0.8"/>`,
  // sleek bob
  (c, g) => `<path d="M50 140 C46 78 82 42 120 42 C158 42 194 78 190 140 C190 116 182 100 168 100 C168 78 72 78 72 100 C58 100 50 116 50 140 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

// ---- accessories ----
const ACCESSORY = [
  () => '',
  () => '',
  // floating UI / hologram panel
  (g) => `<g opacity="0.85"><rect x="176" y="92" width="36" height="28" rx="3" fill="${g}" fill-opacity="0.12" stroke="${g}" stroke-width="1.5"/><g stroke="${g}" stroke-width="1.5" fill="none"><path d="M181 100 h26"/><path d="M181 106 h18"/><path d="M181 112 h22"/></g></g>`,
  // earpiece over the right ear
  (g) => `<g stroke="${S}" stroke-width="3"><path d="M186 118 a10 14 0 0 1 0 28" fill="#3a3f4c"/></g><circle cx="188" cy="132" r="4" fill="${g}"/>`,
  // charging cable plugged into the nape
  (g) => `<path d="M188 150 C212 160 212 202 190 216" fill="none" stroke="${WIRE}" stroke-width="4" stroke-linecap="round"/><rect x="181" y="144" width="10" height="12" rx="2" fill="#3a3f4c" stroke="${S}" stroke-width="2"/>`,
  // scan-line sweep across the face
  (g) => `<rect x="52" y="138" width="136" height="5" fill="${g}" opacity="0.22"/><rect x="52" y="140" width="136" height="1.5" fill="${g}" opacity="0.65"/>`,
  // heart-icon hologram floating
  () => `<g transform="translate(188 104)"><path d="M0 12 C-10 3 -7 -6 0 -1 C7 -6 10 3 0 12 Z" fill="#ff5d7a" opacity="0.85" stroke="#ff9db0" stroke-width="1.5" stroke-linejoin="round"/></g>`,
];

const CATS = {
  bg: BG, skin: SKIN, hairColor: HAIRC, suit: SUITC, glow: GLOW,
  collar: COLLAR, seam: SEAM, port: PORT, brow: BROW,
  eyes: EYES, nose: NOSE, mouth: MOUTH, led: LED, hair: HAIR, accessory: ACCESSORY,
};

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const suit = p('suit');
  const g = p('glow');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    ears(skin),
    neck(skin),
    head(skin),
    p('collar')(suit, g),
    p('seam')(g),
    p('brow')(),
    p('eyes')(g),
    p('nose')(),
    p('mouth')(g, skin),
    p('hair')(hairc, g),
    p('port')(g),
    p('led')(g),
    p('accessory')(g),
  ];
  return svgDoc(options.size, layers);
}
