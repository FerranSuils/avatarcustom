/*!
 * "panda" — seed-composed 2D avatar. An adorable, front-facing panda.
 * SIGNATURE: white/cream face + the iconic black EYE-PATCHES (a category of
 * variants) + round black EARS + a black nose. Includes a RED-PANDA sub-mode
 * (russet fur, tear-track markings, pointed ringed ears). Every part is authored
 * on the shared template (viewBox 0 0 240 240, face cx=120, eyes cy124 at
 * cx98/142, nose ~y146, mouth ~y162) so any combination lines up. Expression
 * rich (avataaars-grade): munching bamboo, sleepy, hearts, vomit, scream…
 * Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('panda');
const S = '#241f1c';   // outline
const INK = '#2b2b2b'; // panda black (patches, ears, nose)
const W = 4;

const GREEN = '#5ea832';  // bamboo
const GREEND = '#3f7d20';
const RUSSET = '#b8592a'; // red-panda markings

// Face fur — mostly white/cream (+ soft grey, russet red-panda, brown) tones.
const FUR = ['#ffffff', '#fbf6ec', '#f5efe1', '#efe6d5', '#f3ece0', '#e9edf0', '#dbe1e6', '#c8692f', '#b7571f', '#d98a4e', '#a9784e', '#8f6b4a'];
// Themed backdrops: bamboo green, mint, cream/butter, sky, blossom pink, lavender.
const BG = ['#dcfce7', '#c7f2d6', '#d1fae5', '#e9fbf0', '#fef6e4', '#fdf1d4', '#fff7ed', '#dbeafe', '#e0f2fe', '#cfeafe', '#fce7f3', '#fbd6e6', '#ffe0ec', '#f3e8ff', '#e6e9f2'];

const head = (fur) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${fur}" stroke="${S}" stroke-width="${W}"/>`;

// EARS — round black ears are the signature; red-panda pointed variants too.
const EARS = [
  // classic round black
  () => `<circle cx="60" cy="48" r="22" fill="${INK}" stroke="${S}" stroke-width="${W}"/><circle cx="180" cy="48" r="22" fill="${INK}" stroke="${S}" stroke-width="${W}"/>`,
  // round black with grey inner
  () => `<circle cx="60" cy="48" r="22" fill="${INK}" stroke="${S}" stroke-width="${W}"/><circle cx="180" cy="48" r="22" fill="${INK}" stroke="${S}" stroke-width="${W}"/><circle cx="60" cy="50" r="10" fill="#5a5250"/><circle cx="180" cy="50" r="10" fill="#5a5250"/>`,
  // small tucked round black
  () => `<circle cx="66" cy="52" r="17" fill="${INK}" stroke="${S}" stroke-width="${W}"/><circle cx="174" cy="52" r="17" fill="${INK}" stroke="${S}" stroke-width="${W}"/>`,
  // big fluffy black with cream inner
  () => `<circle cx="58" cy="46" r="25" fill="${INK}" stroke="${S}" stroke-width="${W}"/><circle cx="182" cy="46" r="25" fill="${INK}" stroke="${S}" stroke-width="${W}"/><circle cx="58" cy="48" r="12" fill="#efe6d5"/><circle cx="182" cy="48" r="12" fill="#efe6d5"/>`,
  // tall rounded black
  () => `<ellipse cx="60" cy="40" rx="17" ry="24" fill="${INK}" stroke="${S}" stroke-width="${W}"/><ellipse cx="180" cy="40" rx="17" ry="24" fill="${INK}" stroke="${S}" stroke-width="${W}"/>`,
  // tufted black (little fur wisps)
  () => `<circle cx="60" cy="50" r="20" fill="${INK}" stroke="${S}" stroke-width="${W}"/><circle cx="180" cy="50" r="20" fill="${INK}" stroke="${S}" stroke-width="${W}"/><path d="M50 34 l-6 -12 l12 6 M70 30 l2 -12 l8 10" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M190 34 l6 -12 l-12 6 M170 30 l-2 -12 l-8 10" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // red-panda pointed (fur-colored, white inner, russet tips)
  (fur) => `<path d="M44 66 L58 18 L96 58 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M196 66 L182 18 L144 58 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M58 20 L54 42 L72 40 Z" fill="${RUSSET}"/><path d="M182 20 L186 42 L168 40 Z" fill="${RUSSET}"/><path d="M62 50 L66 34 L80 50 Z" fill="#fff" opacity="0.8"/><path d="M178 50 L174 34 L160 50 Z" fill="#fff" opacity="0.8"/>`,
  // red-panda ringed/striped (russet with white rings + dark tips)
  () => `<path d="M46 64 L58 18 L98 58 Z" fill="${RUSSET}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M194 64 L182 18 L142 58 Z" fill="${RUSSET}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M56 30 l24 12 M52 44 l30 8" stroke="#fff" stroke-width="3" opacity="0.75" stroke-linecap="round"/><path d="M184 30 l-24 12 M188 44 l-30 8" stroke="#fff" stroke-width="3" opacity="0.75" stroke-linecap="round"/><path d="M58 22 L55 38 L70 36 Z" fill="${INK}"/><path d="M182 22 L185 38 L170 36 Z" fill="${INK}"/>`,
];

// point-down teardrop centered (cx,cy), rotated `rot`deg — for slanted patches.
const teardrop = (cx, cy, rx, ry, rot, fill, sw = 2.5) =>
  `<path d="M${cx} ${cy + ry} C${cx - rx} ${cy + ry * 0.15} ${cx - rx} ${cy - ry} ${cx} ${cy - ry} C${cx + rx} ${cy - ry} ${cx + rx} ${cy + ry * 0.15} ${cx} ${cy + ry} Z" fill="${fill}" stroke="${S}" stroke-width="${sw}" stroke-linejoin="round" transform="rotate(${rot} ${cx} ${cy})"/>`;

// EYE-PATCHES — the panda signature. Drawn behind the eyes.
const PATCH = [
  // classic slanted teardrops (iconic)
  () => teardrop(96, 120, 17, 23, 24, INK) + teardrop(144, 120, 17, 23, -24, INK),
  // round patches
  () => `<circle cx="98" cy="122" r="20" fill="${INK}" stroke="${S}" stroke-width="2.5"/><circle cx="142" cy="122" r="20" fill="${INK}" stroke="${S}" stroke-width="2.5"/>`,
  // small round patches
  () => `<circle cx="98" cy="123" r="15" fill="${INK}" stroke="${S}" stroke-width="2.5"/><circle cx="142" cy="123" r="15" fill="${INK}" stroke="${S}" stroke-width="2.5"/>`,
  // tired big droopy patches (down the cheeks)
  () => teardrop(94, 118, 20, 30, 18, INK) + teardrop(146, 118, 20, 30, -18, INK),
  // brown-panda (soft brown teardrops)
  () => teardrop(96, 120, 17, 23, 22, '#6f4a33') + teardrop(144, 120, 17, 23, -22, '#6f4a33'),
  // angular geometric patches
  () => `<path d="M80 108 L116 112 L110 140 L82 136 Z" fill="${INK}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M160 108 L124 112 L130 140 L158 136 Z" fill="${INK}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // teardrops slanting the other way (up-and-out tails)
  () => teardrop(96, 122, 16, 22, -28, INK) + teardrop(144, 122, 16, 22, 28, INK),
  // red-panda: white cheek patches + russet tear-tracks + forehead stripe
  () => `<ellipse cx="96" cy="120" rx="20" ry="22" fill="#fff" stroke="${S}" stroke-width="2"/><ellipse cx="144" cy="120" rx="20" ry="22" fill="#fff" stroke="${S}" stroke-width="2"/>` +
    `<path d="M100 132 C98 150 102 168 110 182 C114 178 116 170 114 158 C112 146 108 138 106 132 Z" fill="${RUSSET}"/>` +
    `<path d="M140 132 C142 150 138 168 130 182 C126 178 124 170 126 158 C128 146 132 138 134 132 Z" fill="${RUSSET}"/>` +
    `<path d="M116 96 Q120 80 124 96 Q120 108 116 96 Z" fill="${RUSSET}"/>`,
];

// Expression building blocks (shared eye anchors: cy124, cx98/142). A white
// halo behind stroke-based eyes keeps them readable on the black patches.
const eyeW = (cx, r = 9) => `<circle cx="${cx}" cy="124" r="${r}" fill="#fff" stroke="${S}" stroke-width="2.5"/>`;
const pup = (cx, dx = 0, dy = 1, r = 5) => `<circle cx="${cx + dx}" cy="${124 + dy}" r="${r}" fill="${S}"/><circle cx="${cx + dx - 2}" cy="${124 + dy - 3}" r="1.7" fill="#fff"/>`;
const halo = (d) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="7.5" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`;
const heartEye = (cx, cy = 123) => `<path d="M${cx} ${cy + 9} C${cx - 11} ${cy + 1} ${cx - 10} ${cy - 9} ${cx - 4.5} ${cy - 9} C${cx - 2} ${cy - 9} ${cx - 0.5} ${cy - 7} ${cx} ${cy - 4.5} C${cx + 0.5} ${cy - 7} ${cx + 2} ${cy - 9} ${cx + 4.5} ${cy - 9} C${cx + 10} ${cy - 9} ${cx + 11} ${cy + 1} ${cx} ${cy + 9} Z" fill="#ff4d6d" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="${cx - 4}" cy="${cy - 3}" r="1.7" fill="#fff" opacity="0.9"/>`;
const ptear = (cx) => `<path d="M${cx} 134 C${cx - 5} 145 ${cx - 5} 152 ${cx} 154 C${cx + 5} 152 ${cx + 5} 145 ${cx} 134 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`;

// EYES — avataaars-grade set (hearts, dizzy, crying, wink, sleepy…).
const EYES = [
  // round open
  () => eyeW(98) + pup(98) + eyeW(142) + pup(142),
  // hearts
  () => heartEye(98) + heartEye(142),
  // dizzy X-X (on white backing)
  () => eyeW(98, 8) + eyeW(142, 8) + `<path d="M92 118 L104 130 M104 118 L92 130" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M136 118 L148 130 M148 118 L136 130" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // crying
  () => eyeW(98) + pup(98) + eyeW(142) + pup(142) + ptear(90) + ptear(150),
  // wink (left closed)
  () => halo('M87 126 q11 8 22 0') + eyeW(142) + pup(142),
  // squint-happy
  () => halo('M87 128 Q98 117 109 128') + halo('M131 128 Q142 117 153 128'),
  // surprised wide
  () => eyeW(98, 12) + pup(98, 0, 0, 4) + eyeW(142, 12) + pup(142, 0, 0, 4),
  // closed content
  () => halo('M88 122 Q98 131 108 122') + halo('M132 122 Q142 131 152 122'),
  // side glance
  () => eyeW(98) + pup(98, 4) + eyeW(142) + pup(142, 4),
  // sleepy half-lidded (panda theme)
  () => halo('M86 123 q12 7 24 0') + halo('M130 123 q12 7 24 0') + `<path d="M90 130 q8 3 16 0" fill="none" stroke="${S}" stroke-width="2" stroke-linecap="round" opacity="0.7"/><path d="M134 130 q8 3 16 0" fill="none" stroke="${S}" stroke-width="2" stroke-linecap="round" opacity="0.7"/>`,
];

// NOSE + muzzle — black nose, high (~y146). A soft muzzle patch reads as white
// on russet fur and blends on a white face.
const muzzlePatch = `<ellipse cx="120" cy="158" rx="24" ry="18" fill="#fffdf9" stroke="#0000001c" stroke-width="2"/>`;
const NOSE = [
  // oval nose + patch
  () => muzzlePatch + `<ellipse cx="120" cy="146" rx="11" ry="8" fill="${INK}"/><path d="M120 152 v10" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
  // heart nose + patch
  () => muzzlePatch + `<path d="M120 155 C109 146 109 137 115 137 C119 137 120 141 120 142 C120 141 121 137 125 137 C131 137 131 146 120 155 Z" fill="${INK}"/><path d="M120 154 v8" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
  // round button nose (no patch)
  () => `<circle cx="120" cy="147" r="8" fill="${INK}"/><path d="M120 153 v9" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
  // wide oval nose + patch
  () => muzzlePatch + `<ellipse cx="120" cy="145" rx="12" ry="7" fill="${INK}"/><path d="M120 150 v11" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
];

// MOUTH — the full avataaars-grade set. On the white face (dark reads cleanly).
const MOUTH = [
  // smile
  () => `<path d="M104 164 Q120 178 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big laugh (open + tongue)
  () => `<path d="M102 162 Q120 168 138 162 Q136 188 120 190 Q104 188 102 162 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 180 Q120 172 132 180 Q120 190 108 180 Z" fill="#e5738a"/>`,
  // tongue out (blep)
  () => `<path d="M104 162 Q120 174 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // grimace (teeth grid)
  () => `<rect x="98" y="158" width="44" height="18" rx="7" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M110 158 v18 M120 158 v18 M130 158 v18" stroke="${S}" stroke-width="2"/><path d="M98 167 h44" stroke="${S}" stroke-width="2"/>`,
  // eating bamboo (theme) — munching + a leafy bamboo shoot
  () => `<path d="M106 166 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` +
    `<path d="M138 158 L182 210" stroke="${GREEN}" stroke-width="9" stroke-linecap="round"/><path d="M150 176 h20 M162 190 h20" stroke="${GREEND}" stroke-width="2.5"/>` +
    `<path d="M150 172 C166 160 182 162 190 156 C180 172 166 176 152 178 Z" fill="${GREEN}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M164 192 C180 182 196 186 204 180 C194 196 178 198 166 198 Z" fill="${GREEN}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // vomit (green stream + drips)
  () => `<path d="M103 158 Q120 150 137 158 Q137 172 120 176 Q103 172 103 158 Z" fill="#7a2233" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M109 165 C106 178 105 190 108 199 Q120 207 132 199 C135 190 134 178 131 165 Q120 172 109 165 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="186" rx="2.6" ry="3.4" fill="#7cc94e"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#7cc94e"/>` +
    `<circle cx="107" cy="205" r="3" fill="#a8e05f" stroke="${S}" stroke-width="2"/><circle cx="133" cy="203" r="2.6" fill="#a8e05f" stroke="${S}" stroke-width="2"/>`,
  // scream (huge dark open)
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 174 132 184 Q120 190 108 184 Z" fill="#e5738a"/>`,
  // sad frown
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat
  () => `<path d="M104 168 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy
  () => `<path d="M102 168 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // content :3 (theme)
  () => `<path d="M106 164 q7 8 14 0 q7 8 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
  // surprised o
  () => `<ellipse cx="120" cy="170" rx="8" ry="10" fill="#a5283b" stroke="${S}" stroke-width="4"/>`,
];

const BLUSH = [
  () => '',
  () => `<ellipse cx="80" cy="152" rx="10" ry="6" fill="#ff9aa2" opacity="0.55"/><ellipse cx="160" cy="152" rx="10" ry="6" fill="#ff9aa2" opacity="0.55"/>`,
  () => `<circle cx="80" cy="153" r="8" fill="#ff8fa3" opacity="0.5"/><circle cx="160" cy="153" r="8" fill="#ff8fa3" opacity="0.5"/><circle cx="77" cy="150" r="2.4" fill="#fff" opacity="0.6"/><circle cx="157" cy="150" r="2.4" fill="#fff" opacity="0.6"/>`,
];

// HEADWEAR — themed toppers. A hat is a single wide silhouette (never a narrow
// crown with a skullcap behind it). Mostly none.
const HEADWEAR = [
  () => '',
  () => '',
  // bamboo-leaf crown (a ring of leaves)
  () => `<path d="M70 40 Q120 24 170 40" fill="none" stroke="${GREEND}" stroke-width="3"/>` +
    `<g stroke="${S}" stroke-width="2.5" stroke-linejoin="round" fill="${GREEN}"><path d="M120 30 C112 20 100 20 96 28 C104 34 114 34 120 30 Z"/><path d="M120 30 C128 20 140 20 144 28 C136 34 126 34 120 30 Z"/><path d="M96 34 C84 28 72 32 70 40 C80 44 90 42 98 38 Z"/><path d="M144 34 C156 28 168 32 170 40 C160 44 150 42 142 38 Z"/></g>`,
  // bow (top-left)
  () => `<g transform="translate(74 40)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M0 0 L-20 -11 L-20 11 Z" fill="#ff6fa5"/><path d="M0 0 L20 -11 L20 11 Z" fill="#ff6fa5"/><circle cx="0" cy="0" r="6" fill="#ff4f8f"/></g>`,
  // party hat (single wide cone) — the hat rule
  () => `<path d="M120 4 L94 50 L146 50 Z" fill="#ffd166" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M120 4 L108 26 L131 26 Z" fill="#ff6fa5"/><path d="M101 40 L139 40" stroke="#ff6fa5" stroke-width="5"/><circle cx="120" cy="4" r="5" fill="#7ac8ff" stroke="${S}" stroke-width="2.5"/>`,
  // little bird perched on the left ear
  () => `<g transform="translate(56 30)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><ellipse cx="0" cy="0" rx="11" ry="9" fill="#7ac8ff"/><circle cx="6" cy="-3" r="6" fill="#7ac8ff"/><path d="M11 -3 L18 -1 L11 2 Z" fill="#f5a623"/><path d="M-9 2 Q-16 4 -12 8 Z" fill="#7ac8ff"/><circle cx="7" cy="-4" r="1.4" fill="${S}"/></g>`,
];

// PROP — bamboo & snacks by the shoulder. Drawn behind the head (edges show).
const PROP = [
  () => '',
  () => '',
  // bamboo stalk rising at the left
  () => `<path d="M38 212 L38 118" stroke="${GREEN}" stroke-width="12" stroke-linecap="round"/><path d="M31 150 h14 M31 178 h14" stroke="${GREEND}" stroke-width="3"/>` +
    `<g stroke="${S}" stroke-width="2.5" stroke-linejoin="round" fill="${GREEN}"><path d="M38 150 C24 140 12 142 6 136 C16 152 28 154 40 152 Z"/><path d="M38 128 C30 116 30 104 34 98 C42 108 44 120 42 128 Z"/></g>`,
  // rice ball (onigiri) bottom-left
  () => `<g transform="translate(52 196)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M-18 16 Q0 -20 18 16 Z" fill="#fbfbf7"/><rect x="-10" y="4" width="20" height="14" rx="2" fill="#2f3b2a"/></g>`,
  // bamboo-leaf sprig bottom-right
  () => `<g transform="translate(196 200) rotate(20)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round" fill="${GREEN}"><path d="M0 20 L0 -24" stroke="${GREEND}" stroke-width="3"/><path d="M0 -6 C-14 -12 -22 -6 -26 0 C-16 2 -6 0 0 -2 Z"/><path d="M0 -20 C14 -26 22 -20 26 -14 C16 -12 6 -14 0 -16 Z"/></g>`,
];

const CATS = { bg: BG, fur: FUR, ears: EARS, patch: PATCH, nose: NOSE, eyes: EYES, mouth: MOUTH, blush: BLUSH, headwear: HEADWEAR, prop: PROP };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const fur = p('fur');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('prop')(),
    p('ears')(fur),
    head(fur),
    p('patch')(),
    p('blush')(),
    p('nose')(),
    p('eyes')(),
    p('mouth')(),
    p('headwear')(),
  ];
  return svgDoc(options.size, layers);
}
