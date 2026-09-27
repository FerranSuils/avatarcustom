/*!
 * "monkey" — seed-composed 2D avatar style. Flat, bold-outline CUTE MONKEYS,
 * front-facing. Authored on the shared template (viewBox 0 0 240 240, face at
 * cx=120): eyes cy124 (cx 98/142), muzzle nostrils ~y150, mouth ~y165, round
 * EARS at the sides (cx≈46/194). Signature variety is fur + round-ear shape +
 * heart/peanut pale FACE-MASK + muzzle + species markings (capuchin cap,
 * golden-lion-tamarin mane, tamarin mustache), plus avataaars-grade expressions
 * (banana-eating, ooh-ooh open grin, cheeky wink, hearts). Add array entries for
 * more variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('monkey');
const S = '#3a2a1e';
const W = 4;

// 10 fur tones — brown, golden-brown, gold, dark brown, grey, red-brown, deep
// brown, warm gold, taupe, sienna (capuchin/tamarin/white-faced come via markings).
const FUR = ['#8a5a3a', '#a9733f', '#c8913f', '#6f4a34', '#9a9a9a', '#b0724a', '#7a4a2b', '#caa14a', '#5c4636', '#b5651d'];
// 9 pale face-mask / inner-ear tones (warm creams and tans).
const FACEC = ['#f2d7bd', '#f6dcc4', '#ecceb0', '#f0d0b0', '#e8c9a8', '#f5e5d4', '#e9d0bd', '#f3d9c2', '#efe6d8'];
// 13 backgrounds — jungle greens, banana yellow, canopy, sky, dusk.
const BG = ['#bff0cf', '#a7e6bd', '#7fd8a4', '#d3f0c4', '#fdf0a8', '#fde68a', '#fff3c4', '#bfe9ff', '#a6dcf5', '#e7c8f0', '#f6c9a8', '#cdeacc', '#e2f7d8'];
// Bright accents for hats / flowers.
const ACCENT = ['#e0507a', '#c0392b', '#2e86de', '#e67e22', '#8e44ad', '#16a085', '#e0a000'];

// --- expression building blocks (shared eye anchors: cy 124, cx 98 / 142) ---
const eye = (cx, r = 11) =>
  `<circle cx="${cx}" cy="124" r="${r}" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx}" cy="125.5" r="5.5" fill="${S}"/><circle cx="${cx - 3}" cy="120.5" r="2" fill="#fff"/>`;
const heart = (cx, cy) =>
  `<path d="M${cx} ${cy + 9} C${cx - 11} ${cy + 1} ${cx - 10} ${cy - 9} ${cx - 4.5} ${cy - 9} ` +
  `C${cx - 2} ${cy - 9} ${cx - 0.5} ${cy - 7} ${cx} ${cy - 4.5} C${cx + 0.5} ${cy - 7} ${cx + 2} ${cy - 9} ${cx + 4.5} ${cy - 9} ` +
  `C${cx + 10} ${cy - 9} ${cx + 11} ${cy + 1} ${cx} ${cy + 9} Z" fill="#e8476b" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const xeye = (cx, cy) =>
  `<path d="M${cx - 8} ${cy - 8} L${cx + 8} ${cy + 8} M${cx + 8} ${cy - 8} L${cx - 8} ${cy + 8}" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`;
const tear = (cx) =>
  `<path d="M${cx} 138 C${cx - 4} 148 ${cx - 4} 155 ${cx} 157 C${cx + 4} 155 ${cx + 4} 148 ${cx} 138 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;

// Shared head oval (fur-colored). Ears sit behind it at the sides.
const head = (f) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${f}" stroke="${S}" stroke-width="${W}"/>`;

// Golden-lion-tamarin style mane — fluffy ring drawn BEHIND the head so only the
// outer tufts show around the face.
const maneRing = (c) =>
  `<g fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round">` +
  [[120, 32, 16], [150, 40, 15], [174, 60, 15], [188, 90, 15], [190, 122, 14], [184, 152, 14],
   [90, 40, 15], [66, 60, 15], [52, 90, 15], [50, 122, 14], [56, 152, 14]]
    .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('') + `</g>`;
const MANE = [
  () => '',
  () => '',
  () => maneRing('#e08a2c'), // golden lion tamarin
  () => maneRing('#8a5a30'), // brown ruff
];

// EARS — round monkey ears at the sides, the signature variety. (fur, innerPale)
const EARS = [
  // classic round
  (f, i) => `<circle cx="46" cy="120" r="21" fill="${f}" stroke="${S}" stroke-width="${W}"/><circle cx="46" cy="121" r="11" fill="${i}"/>` +
            `<circle cx="194" cy="120" r="21" fill="${f}" stroke="${S}" stroke-width="${W}"/><circle cx="194" cy="121" r="11" fill="${i}"/>`,
  // big round
  (f, i) => `<circle cx="42" cy="120" r="26" fill="${f}" stroke="${S}" stroke-width="${W}"/><circle cx="44" cy="121" r="14" fill="${i}"/>` +
            `<circle cx="198" cy="120" r="26" fill="${f}" stroke="${S}" stroke-width="${W}"/><circle cx="196" cy="121" r="14" fill="${i}"/>`,
  // small round, higher
  (f, i) => `<circle cx="54" cy="106" r="17" fill="${f}" stroke="${S}" stroke-width="${W}"/><circle cx="55" cy="107" r="9" fill="${i}"/>` +
            `<circle cx="186" cy="106" r="17" fill="${f}" stroke="${S}" stroke-width="${W}"/><circle cx="185" cy="107" r="9" fill="${i}"/>`,
  // oval ears
  (f, i) => `<ellipse cx="46" cy="122" rx="18" ry="23" fill="${f}" stroke="${S}" stroke-width="${W}"/><ellipse cx="47" cy="122" rx="9" ry="13" fill="${i}"/>` +
            `<ellipse cx="194" cy="122" rx="18" ry="23" fill="${f}" stroke="${S}" stroke-width="${W}"/><ellipse cx="193" cy="122" rx="9" ry="13" fill="${i}"/>`,
  // low, wide-set round
  (f, i) => `<circle cx="44" cy="134" r="20" fill="${f}" stroke="${S}" stroke-width="${W}"/><circle cx="45" cy="134" r="10" fill="${i}"/>` +
            `<circle cx="196" cy="134" r="20" fill="${f}" stroke="${S}" stroke-width="${W}"/><circle cx="195" cy="134" r="10" fill="${i}"/>`,
];

// CAP — species crown markings drawn on top of the head crown.
const CAP = [
  () => '',
  () => '',
  // capuchin dark cap with a soft peak
  () => `<path d="M62 94 C66 60 90 44 120 44 C150 44 174 60 178 94 C168 86 150 82 120 84 C90 82 72 86 62 94 Z" fill="#3a2a1e" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M120 84 L120 96" stroke="${S}" stroke-width="3"/>`,
  // silver saddle cap
  () => `<path d="M64 92 C68 58 92 44 120 44 C148 44 172 58 176 92 C160 84 80 84 64 92 Z" fill="#c4c4c4" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
];

// FACE — the pale heart/peanut FACE-MASK, each self-contained incl. the muzzle.
const FACE = [
  // heart
  (c) => `<path d="M120 108 C112 98 96 96 86 104 C74 112 72 126 78 140 C72 150 72 166 80 178 C88 194 104 200 120 200 C136 200 152 194 160 178 C168 166 168 150 162 140 C168 126 166 112 154 104 C144 96 128 98 120 108 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // peanut
  (c) => `<path d="M120 100 C94 100 76 114 76 130 C76 142 86 149 98 151 C86 154 80 166 80 176 C80 194 98 202 120 202 C142 202 160 194 160 176 C160 166 154 154 142 151 C154 149 164 142 164 130 C164 114 146 100 120 100 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // round wide
  (c) => `<path d="M120 100 C86 100 68 122 68 150 C68 180 90 202 120 202 C150 202 172 180 172 150 C172 122 154 100 120 100 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // protruding muzzle
  (c) => `<path d="M120 102 C90 102 72 120 74 140 C76 154 88 158 100 158 C92 164 90 178 96 188 C104 200 136 200 144 188 C150 178 148 164 140 158 C152 158 164 154 166 140 C168 120 150 102 120 102 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
];

const BROWS = [
  () => `<path d="M84 106 q13 -7 26 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q13 -6 26 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M84 107 h26" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 107 h26" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // worried
  () => `<path d="M84 103 q13 6 26 3" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 106 q13 -3 26 -3" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // angry angled
  () => `<path d="M86 102 l24 6" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 l24 -6" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised high arch
  () => `<path d="M84 99 q13 -9 26 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 97 q13 -7 26 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thick bold
  () => `<path d="M83 105 h28" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 105 h28" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

// EYES — avataaars-grade set incl. hearts, dizzy, crying, wink, squint-happy,
// surprised, closed-content, side-glance + a cheeky monkey theme.
const EYES = [
  () => eye(98) + eye(142),
  () => heart(98, 124) + heart(142, 124),
  () => xeye(98, 124) + xeye(142, 124),
  () => eye(98) + eye(142) + tear(92) + tear(150),
  () => `<path d="M87 124 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eye(142),
  () => `<path d="M87 127 Q98 117 109 127" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 127 Q142 117 153 127" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<circle cx="98" cy="124" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="125" r="5" fill="${S}"/><circle cx="142" cy="124" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="125" r="5" fill="${S}"/>`,
  () => `<path d="M88 121 Q98 131 108 121" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 121 Q142 131 152 121" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<circle cx="98" cy="124" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="102" cy="125" r="5.5" fill="${S}"/><circle cx="142" cy="124" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="146" cy="125" r="5.5" fill="${S}"/>`,
  // cheeky — sly lowered lids with peeking pupils (theme)
  () => `<g stroke="${S}" stroke-width="4" stroke-linecap="round" fill="none"><path d="M86 120 q12 -4 24 0"/><path d="M130 120 q12 -4 24 0"/></g><circle cx="99" cy="126" r="4" fill="${S}"/><circle cx="141" cy="126" r="4" fill="${S}"/>`,
];

// NOSE — muzzle nostrils around y150.
const NOSE = [
  () => `<ellipse cx="112" cy="150" rx="3" ry="4" fill="${S}"/><ellipse cx="128" cy="150" rx="3" ry="4" fill="${S}"/>`,
  () => `<path d="M110 150 q4 4 0 6" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M130 150 q-4 4 0 6" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<path d="M108 148 Q120 156 132 148" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="112" cy="150" r="2.4" fill="${S}"/><circle cx="128" cy="150" r="2.4" fill="${S}"/>`,
  () => `<path d="M113 146 Q120 142 127 146 Q126 154 120 156 Q114 154 113 146 Z" fill="#5c3a2a" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
];

// MOUTH — full avataaars-grade set. Takes (pale) for puffed cheeks in the
// banana-eating variant. Includes vomit, scream, tongue-out, grimace, banana
// eating, sad, serious, smile, ooh-ooh open grin, disbelief wavy + cheeky.
const MOUTH = [
  // ooh-ooh-aah open grin (theme, big laugh)
  () => `<path d="M96 158 Q120 170 144 158 Q142 192 120 194 Q98 192 96 158 Z" fill="#7a3326" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 160 Q120 166 140 160 L137 170 Q120 175 103 170 Z" fill="#fff"/><path d="M108 182 Q120 176 132 182 Q120 188 108 182 Z" fill="#e5738a"/>`,
  // gentle smile
  () => `<path d="M104 164 Q120 176 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // banana eating (theme) — a banana across the muzzle with a chomp
  (mc) => `<circle cx="97" cy="164" r="12" fill="${mc}" stroke="${S}" stroke-width="3.5"/><circle cx="143" cy="164" r="12" fill="${mc}" stroke="${S}" stroke-width="3.5"/>` +
          `<path d="M92 168 q28 8 56 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` +
          `<g transform="rotate(-8 120 158)"><path d="M96 156 C104 150 140 150 150 156 C150 162 138 166 120 166 C104 166 96 162 96 156 Z" fill="#f4c430" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M150 156 l6 -2" stroke="${S}" stroke-width="3" stroke-linecap="round"/></g>`,
  // tongue out
  () => `<path d="M104 162 Q120 174 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M113 167 C112 182 128 182 127 167 Q120 172 113 167 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // grimace — teeth grid
  () => `<rect x="98" y="158" width="44" height="18" rx="7" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M110 158 v18 M120 158 v18 M130 158 v18" stroke="${S}" stroke-width="2"/><path d="M98 167 h44" stroke="${S}" stroke-width="2"/>`,
  // vomit
  () => `<path d="M104 158 Q120 150 136 158 Q136 172 120 176 Q104 172 104 158 Z" fill="#6a2a20" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
        `<path d="M110 165 C107 178 106 190 109 199 Q120 207 131 199 C134 190 133 178 130 165 Q120 172 110 165 Z" fill="#8fce4a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
        `<ellipse cx="115" cy="186" rx="2.6" ry="3.4" fill="#6fae37"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#6fae37"/>` +
        `<circle cx="107" cy="205" r="3" fill="#8fce4a" stroke="${S}" stroke-width="2"/><circle cx="133" cy="203" r="2.6" fill="#8fce4a" stroke="${S}" stroke-width="2"/>`,
  // scream
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 194 Q94 178 100 156 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 176 132 184 Q120 190 108 184 Z" fill="#e5738a"/>`,
  // sad frown
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M106 167 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy line
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // cheeky lopsided grin (theme)
  () => `<path d="M103 165 q17 10 34 -3" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised little "o"
  () => `<ellipse cx="120" cy="168" rx="8" ry="10" fill="#7a3326" stroke="${S}" stroke-width="4"/>`,
];

// MUSTACHE — the emperor-tamarin white mustache signature. Mostly none.
const MUSTACHE = [
  () => '',
  () => '',
  () => '',
  // long white droopy tamarin mustache
  () => `<g fill="#f2ede2" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M114 153 C106 161 94 178 86 192 C96 184 108 174 118 162 Z"/><path d="M126 153 C134 161 146 178 154 192 C144 184 132 174 122 162 Z"/></g>`,
  // short white mustache
  () => `<path d="M96 157 C106 151 114 153 120 159 C126 153 134 151 144 157 C136 165 126 162 120 160 C114 162 104 165 96 157 Z" fill="#f2ede2" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
];

const BLUSH = [
  () => '',
  () => '',
  () => `<ellipse cx="80" cy="150" rx="10" ry="5.5" fill="#ff9aa2" opacity="0.55"/><ellipse cx="160" cy="150" rx="10" ry="5.5" fill="#ff9aa2" opacity="0.55"/>`,
];

// HAT — SINGLE wide silhouette perched on the furry crown (hat rule). Takes accent.
const HAT = [
  () => '',
  () => '',
  // fez
  () => `<path d="M86 72 L92 44 L148 44 L154 72 Z" fill="#c0392b" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M86 72 Q120 80 154 72" fill="#c0392b" stroke="${S}" stroke-width="${W}"/><circle cx="120" cy="44" r="4" fill="#f2c14e" stroke="${S}" stroke-width="2"/><path d="M120 44 C132 50 134 60 130 70" fill="none" stroke="#f2c14e" stroke-width="3"/>`,
  // party hat
  (a) => `<path d="M120 24 L100 74 L140 74 Z" fill="${a}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><circle cx="120" cy="24" r="5" fill="#f2c14e" stroke="${S}" stroke-width="2"/><g fill="#fff" opacity="0.8"><circle cx="116" cy="54" r="2.6"/><circle cx="126" cy="46" r="2.6"/><circle cx="122" cy="64" r="2.6"/></g>`,
];

// ACCESSORY — themed jungle props. Takes accent. Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  // banana held up beside the face
  () => `<g transform="translate(198 138) rotate(28)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M-6 -34 C-14 -10 -14 16 4 30 C-2 14 -2 -8 6 -32 Z" fill="#f4c430"/><path d="M-6 -34 l-2 -6 l6 2 Z" fill="#7a5a2a"/><path d="M4 30 l4 3" fill="none" stroke-width="3"/></g>`,
  // vine curling by the head
  () => `<g fill="none" stroke="#3a8a3f" stroke-width="4" stroke-linecap="round"><path d="M30 40 C50 30 40 70 60 64 C44 74 62 92 44 100"/></g><path d="M28 38 Q18 30 22 44 Q34 44 28 38 Z" fill="#4caf50" stroke="${S}" stroke-width="2"/><path d="M60 62 Q70 56 66 68 Q56 68 60 62 Z" fill="#4caf50" stroke="${S}" stroke-width="2"/>`,
  // coconut with a straw
  (a) => `<g transform="translate(48 202)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><circle cx="0" cy="0" r="17" fill="#7a4a2b"/><g fill="#4a2c18"><circle cx="-6" cy="-4" r="2.4"/><circle cx="5" cy="-6" r="2.4"/><circle cx="0" cy="3" r="2.4"/></g><path d="M6 -14 L20 -34" stroke="${a}" stroke-width="4" stroke-linecap="round"/></g>`,
  // tropical flower by the ear
  (a) => `<g transform="translate(54 150)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><g fill="${a}">${[0, 72, 144, 216, 288].map((ang) => `<ellipse cx="0" cy="-10" rx="6.5" ry="10" transform="rotate(${ang})"/>`).join('')}</g><circle cx="0" cy="0" r="4" fill="#f2c14e"/></g>`,
];

const CATS = { bg: BG, fur: FUR, faceColor: FACEC, accent: ACCENT, mane: MANE, ears: EARS, cap: CAP, face: FACE, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, mustache: MUSTACHE, blush: BLUSH, hat: HAT, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const fur = p('fur');
  const fc = p('faceColor');
  const accent = p('accent');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('mane')(fur),
    p('ears')(fur, fc),
    head(fur),
    p('cap')(),
    p('face')(fc),
    p('blush')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(fc),
    p('mustache')(),
    p('hat')(accent),
    p('accessory')(accent),
  ];
  return svgDoc(options.size, layers);
}
