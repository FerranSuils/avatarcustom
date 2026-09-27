/*!
 * "dog" — seed-composed 2D avatar style. Flat, bold-outline CUTE DOGS,
 * front-facing. All parts authored on the shared template (viewBox 0 0 240 240,
 * face at cx=120) so every combo lines up: eyes cy≈124 (cx 98/142), big round
 * NOSE ~y148, mouth ~y162, floppy/perky EARS. The signature variety is fur color
 * + ear shape + fur PATTERN (patch over one eye!) + a happy panting TONGUE, plus
 * avataaars-grade expressions (panting, hearts, guilty puppy-eyes). Add entries
 * to any array for more.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('dog');
const S = '#2b2320';
const W = 4;
const INNER = '#e8a9a2'; // pink inner-ear

// 13 fur colors (golden, tan, brown, chocolate, black, white, husky grey, rust…).
const FUR = ['#e6a44c', '#d6a35f', '#b07a4a', '#8a5a3c', '#6b4630', '#3b3a3c', '#f6f3ec', '#efdcb6', '#98a1aa', '#b3603a', '#8b939c', '#e8b579', '#55534f'];
// Dark/warm accents for patches, spots, saddles, masks.
const MARK = ['#5c3a21', '#2e2b2a', '#7a5330', '#4a4744', '#8a5a3c', '#6a5140', '#3a3a3c', '#b3603a'];
// 13 backgrounds — grass green, sky, warm tan, coral, blue…
const BG = ['#dcfce7', '#dbeafe', '#ffedd5', '#fee2e2', '#e0f2fe', '#d1fae5', '#fef3c7', '#f3e8ff', '#ffe4c8', '#e2e8f0', '#fce7f3', '#ccfbf1', '#eafcd6'];

// Shared head oval (fur-colored face). Ears layer on top.
const head = (fur) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${fur}" stroke="${S}" stroke-width="${W}"/>`;

// --- expression building blocks (shared eye anchors: cy 124, cx 98 / 142) ---
const eye = (cx, r = 11) =>
  `<circle cx="${cx}" cy="124" r="${r}" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx}" cy="125.5" r="5.5" fill="${S}"/><circle cx="${cx - 3}" cy="120.5" r="2" fill="#fff"/>`;
// big pleading puppy eyes (guilty), pupils high
const puppy = (cx) =>
  `<circle cx="${cx}" cy="125" r="15" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx}" cy="122" r="8.5" fill="${S}"/><circle cx="${cx - 4}" cy="118" r="3.5" fill="#fff"/><circle cx="${cx + 3}" cy="124" r="1.7" fill="#fff"/>`;
const heart = (cx, cy) =>
  `<path d="M${cx} ${cy + 9} C${cx - 11} ${cy + 1} ${cx - 10} ${cy - 9} ${cx - 4.5} ${cy - 9} ` +
  `C${cx - 2} ${cy - 9} ${cx - 0.5} ${cy - 7} ${cx} ${cy - 4.5} C${cx + 0.5} ${cy - 7} ${cx + 2} ${cy - 9} ${cx + 4.5} ${cy - 9} ` +
  `C${cx + 10} ${cy - 9} ${cx + 11} ${cy + 1} ${cx} ${cy + 9} Z" fill="#e8476b" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const xeye = (cx, cy) =>
  `<path d="M${cx - 8} ${cy - 8} L${cx + 8} ${cy + 8} M${cx + 8} ${cy - 8} L${cx - 8} ${cy + 8}" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`;
const tear = (cx) =>
  `<path d="M${cx} 138 C${cx - 4} 148 ${cx - 4} 155 ${cx} 157 C${cx + 4} 155 ${cx + 4} 148 ${cx} 138 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;

// EYES — avataaars-grade set incl. guilty puppy-eyes (theme), hearts, dizzy,
// crying, wink, squint-happy, surprised, closed-content, side-glance.
const EYES = [
  () => eye(98) + eye(142),
  () => puppy(98) + puppy(142),
  () => heart(98, 124) + heart(142, 124),
  () => xeye(98, 124) + xeye(142, 124),
  () => eye(98) + eye(142) + tear(92) + tear(150),
  () => `<path d="M87 124 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eye(142),
  () => `<path d="M87 127 Q98 117 109 127" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 127 Q142 117 153 127" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<circle cx="97" cy="124" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="97" cy="126" r="5" fill="${S}"/><circle cx="143" cy="124" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="126" r="5" fill="${S}"/>`,
  () => `<path d="M88 121 Q98 131 108 121" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 121 Q142 131 152 121" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<circle cx="98" cy="124" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="102" cy="126" r="5.5" fill="${S}"/><circle cx="142" cy="124" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="146" cy="126" r="5.5" fill="${S}"/>`,
];

// EARS — floppy / perky / hound / one-up-one-down / pointy. Takes (fur, inner).
const EARS = [
  // floppy — hanging down the sides
  (f, i) => `<path d="M74 56 C42 58 32 108 44 138 C50 152 74 152 80 130 C84 108 90 68 74 56 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M166 56 C198 58 208 108 196 138 C190 152 166 152 160 130 C156 108 150 68 166 56 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M70 74 C56 86 56 114 64 130 C69 138 74 128 73 112 C72 96 76 80 70 74 Z" fill="${i}" opacity="0.55"/><path d="M170 74 C184 86 184 114 176 130 C171 138 166 128 167 112 C168 96 164 80 170 74 Z" fill="${i}" opacity="0.55"/>`,
  // perky — upright triangles with soft tips
  (f, i) => `<path d="M58 78 L74 22 L108 60 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M182 78 L166 22 L132 60 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M70 66 L78 38 L94 56 Z" fill="${i}" opacity="0.6"/><path d="M170 66 L162 38 L146 56 Z" fill="${i}" opacity="0.6"/>`,
  // long hound — very long floppy ears
  (f, i) => `<path d="M76 58 C40 62 30 128 40 176 C44 194 70 194 76 172 C82 140 92 76 76 58 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M164 58 C200 62 210 128 200 176 C196 194 170 194 164 172 C158 140 148 76 164 58 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // one up, one floppy down
  (f, i) => `<path d="M58 78 L74 22 L108 60 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M70 66 L78 38 L94 56 Z" fill="${i}" opacity="0.6"/><path d="M166 56 C198 58 208 108 196 138 C190 152 166 152 160 130 C156 108 150 68 166 56 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M170 74 C184 86 184 114 176 130 C171 138 166 128 167 112 C168 96 164 80 170 74 Z" fill="${i}" opacity="0.55"/>`,
  // pointy — tall upright (shepherd/husky)
  (f, i) => `<path d="M60 74 L66 16 L102 58 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M180 74 L174 16 L138 58 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M68 62 L72 34 L90 54 Z" fill="${i}" opacity="0.6"/><path d="M172 62 L168 34 L150 54 Z" fill="${i}" opacity="0.6"/>`,
  // short folded — little folded flaps
  (f, i) => `<path d="M62 66 C50 60 40 74 46 92 C52 108 74 108 78 90 C80 78 74 70 62 66 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M178 66 C190 60 200 74 194 92 C188 108 166 108 162 90 C160 78 166 70 178 66 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // big round floppy — wide bear-ish flops
  (f, i) => `<path d="M72 54 C36 60 30 104 46 130 C56 146 82 142 84 118 C86 92 90 62 72 54 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M168 54 C204 60 210 104 194 130 C184 146 158 142 156 118 C154 92 150 62 168 54 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M68 72 C52 84 52 110 62 126 C68 132 74 122 72 106 C70 90 74 78 68 72 Z" fill="${i}" opacity="0.5"/><path d="M172 72 C188 84 188 110 178 126 C172 132 166 122 168 106 C170 90 166 78 172 72 Z" fill="${i}" opacity="0.5"/>`,
  // setter feathered — wavy floppy ears
  (f, i) => `<path d="M74 56 C44 60 34 108 42 140 C46 158 68 156 76 138 C74 148 82 150 80 132 C86 104 90 66 74 56 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M166 56 C196 60 206 108 198 140 C194 158 172 156 164 138 C166 148 158 150 160 132 C154 104 150 66 166 56 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // perky rounded — small alert rounded ears
  (f, i) => `<path d="M60 76 C58 44 66 28 78 30 C92 36 102 50 106 60 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M180 76 C182 44 174 28 162 30 C148 36 138 50 134 60 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M72 62 C71 44 76 36 84 38 C92 42 96 50 98 56 Z" fill="${i}" opacity="0.6"/><path d="M168 62 C169 44 164 36 156 38 C148 42 144 50 142 56 Z" fill="${i}" opacity="0.6"/>`,
];

// PATTERN — fur markings. Takes (mark). Drawn under the features.
const PATTERN = [
  // solid
  () => '',
  // patch over one eye (signature!)
  (m) => `<path d="M124 104 C140 98 166 100 172 118 C176 134 168 148 150 148 C132 148 120 134 122 120 C122 112 122 108 124 104 Z" fill="${m}" opacity="0.55"/>`,
  // dalmatian-style spots
  (m) => `<g fill="${m}" opacity="0.6"><circle cx="78" cy="86" r="7"/><circle cx="162" cy="92" r="6"/><circle cx="68" cy="126" r="6"/><circle cx="172" cy="130" r="7"/><circle cx="96" cy="168" r="6"/><circle cx="150" cy="172" r="5.5"/><circle cx="120" cy="188" r="6"/><circle cx="120" cy="70" r="5"/></g>`,
  // saddle — darker fur over the top of the head
  (m) => `<path d="M62 96 C62 66 90 48 120 48 C150 48 178 66 178 96 C150 84 90 84 62 96 Z" fill="${m}" opacity="0.4"/>`,
  // mask — dark muzzle + around the eyes
  (m) => `<g fill="${m}" opacity="0.38"><ellipse cx="120" cy="164" rx="34" ry="26"/><ellipse cx="98" cy="124" rx="20" ry="17"/><ellipse cx="142" cy="124" rx="20" ry="17"/></g>`,
  // white blaze down the face + chest
  () => `<path d="M120 48 C112 80 112 118 116 150 L124 150 C128 118 128 80 120 48 Z" fill="#f8f5ef" opacity="0.92" stroke="${S}" stroke-width="2"/><path d="M120 178 C106 178 100 190 104 200 L136 200 C140 190 134 178 120 178 Z" fill="#f8f5ef" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // white muzzle + chest bib
  () => `<path d="M120 148 C102 148 96 166 100 182 C97 192 104 200 112 202 L128 202 C136 200 143 192 140 182 C144 166 138 148 120 148 Z" fill="#f8f5ef" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // ticking / freckle spots on the muzzle
  (m) => `<g fill="${m}" opacity="0.5"><circle cx="98" cy="158" r="2.2"/><circle cx="108" cy="164" r="2.2"/><circle cx="90" cy="166" r="2.2"/><circle cx="142" cy="158" r="2.2"/><circle cx="132" cy="164" r="2.2"/><circle cx="150" cy="166" r="2.2"/><circle cx="120" cy="170" r="2.2"/></g>`,
];

// NOSE — big round dog nose, with variants. Philtrum drops to the mouth.
const NOSE = [
  () => `<ellipse cx="120" cy="148" rx="13" ry="9.5" fill="${S}"/><ellipse cx="115" cy="145" rx="3.5" ry="2.2" fill="#fff" opacity="0.35"/><path d="M120 157 v6" fill="none" stroke="${S}" stroke-width="2.5"/>`,
  () => `<path d="M104 144 C104 138 136 138 136 144 C136 154 128 160 120 160 C112 160 104 154 104 144 Z" fill="${S}"/><ellipse cx="114" cy="146" rx="3" ry="2" fill="#fff" opacity="0.35"/><path d="M120 160 v5" fill="none" stroke="${S}" stroke-width="2.5"/>`,
  () => `<ellipse cx="120" cy="148" rx="11" ry="8" fill="${S}"/><path d="M120 156 v7" fill="none" stroke="${S}" stroke-width="2.5"/>`,
  () => `<path d="M120 145 C114 139 106 141 106 148 C106 153 114 157 120 161 C126 157 134 153 134 148 C134 141 126 139 120 145 Z" fill="${S}"/><path d="M120 161 v5" fill="none" stroke="${S}" stroke-width="2.5"/>`,
];

// BROWS — expressive doggy eyebrow dots / arcs. Mostly none.
const BROWS = [
  () => '',
  () => `<circle cx="96" cy="106" r="4" fill="#00000033"/><circle cx="144" cy="106" r="4" fill="#00000033"/>`,
  () => `<path d="M88 108 q10 -6 20 -1" fill="none" stroke="#00000030" stroke-width="5" stroke-linecap="round"/><path d="M132 108 q10 -6 20 -1" fill="none" stroke="#00000030" stroke-width="5" stroke-linecap="round"/>`,
];

// MOUTH — avataaars-grade set. Takes (fur) for the puffed-cheek eating variant.
// The big panting tongue is the signature dog look.
const MOUTH = [
  // big panting tongue (theme)
  () => `<path d="M100 160 Q120 172 140 160" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M111 166 C109 192 131 192 129 166 Q120 172 111 166 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M120 168 v20" stroke="${S}" stroke-width="2"/>`,
  // happy wide smile
  () => `<path d="M100 162 Q120 178 140 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M120 162 v6" stroke="${S}" stroke-width="3"/>`,
  // open pant — mouth open with tongue
  () => `<path d="M102 160 Q120 166 138 160 Q136 184 120 186 Q104 184 102 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M110 176 Q120 170 130 176 L128 190 Q120 194 112 190 Z" fill="#e5738a" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // blep — small tongue tip out
  () => `<path d="M104 161 Q120 172 136 161" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M113 166 C112 181 128 181 127 166 Q120 171 113 166 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // grimace — teeth grid
  () => `<rect x="98" y="157" width="44" height="18" rx="7" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M110 157 v18 M120 157 v18 M130 157 v18" stroke="${S}" stroke-width="2"/><path d="M98 166 h44" stroke="${S}" stroke-width="2"/>`,
  // eating / chewing — puffed cheeks (takes fur)
  (f) => `<circle cx="94" cy="161" r="13" fill="${f}" stroke="${S}" stroke-width="3.5"/><circle cx="146" cy="161" r="13" fill="${f}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sad frown
  () => `<path d="M104 173 Q120 159 136 173" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M106 166 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy line
  () => `<path d="M102 166 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // vomit — green stream over the chin
  () => `<path d="M104 158 Q120 150 136 158 Q136 172 120 176 Q104 172 104 158 Z" fill="#7a2233" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M110 165 C107 178 106 190 109 199 Q120 207 131 199 C134 190 133 178 130 165 Q120 172 110 165 Z" fill="#8fce4a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="115" cy="186" rx="2.6" ry="3.4" fill="#6fae37"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#6fae37"/><circle cx="108" cy="205" r="3" fill="#8fce4a" stroke="${S}" stroke-width="2"/>`,
  // bark / scream — big open mouth
  () => `<path d="M100 156 Q120 146 140 156 Q146 180 120 194 Q94 180 100 156 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 176 132 184 Q120 192 108 184 Z" fill="#e5738a"/>`,
];

const BLUSH = [
  () => '',
  () => '',
  () => `<ellipse cx="80" cy="152" rx="10" ry="5.5" fill="#ff9aa2" opacity="0.55"/><ellipse cx="160" cy="152" rx="10" ry="5.5" fill="#ff9aa2" opacity="0.55"/>`,
];

// COLLAR — around the neck (~y196). SINGLE silhouette (hat rule).
const COLLAR = [
  () => '',
  () => '',
  // collar with a bone-shaped tag
  () => `<path d="M74 196 Q120 214 166 196" fill="none" stroke="#3d7dd8" stroke-width="9" stroke-linecap="round"/><g transform="translate(120 212)" stroke="${S}" stroke-width="1.8" stroke-linejoin="round" fill="#f2c14e"><circle cx="-7" cy="-3" r="3.2"/><circle cx="-7" cy="3" r="3.2"/><circle cx="7" cy="-3" r="3.2"/><circle cx="7" cy="3" r="3.2"/><rect x="-7" y="-3.2" width="14" height="6.4"/></g>`,
  // bandana knotted at the neck
  () => `<path d="M80 195 Q120 210 160 195 L140 214 L120 224 L100 214 Z" fill="#d64545" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><g fill="#fff" opacity="0.65"><circle cx="110" cy="204" r="2.5"/><circle cx="122" cy="209" r="2.5"/><circle cx="132" cy="204" r="2.5"/></g>`,
  // plain buckle collar
  () => `<path d="M72 197 Q120 214 168 197" fill="none" stroke="#8a5a3c" stroke-width="9" stroke-linecap="round"/><rect x="114" y="203" width="12" height="10" rx="2" fill="#d9c27a" stroke="${S}" stroke-width="2"/>`,
];

// TOPPER — party hat on top / props by the corner (bone, ball, stick). Mostly none.
const TOPPER = [
  () => '',
  () => '',
  // party hat (single cone, hat rule)
  () => `<path d="M120 4 L103 46 L137 46 Z" fill="#3d7dd8" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="120" cy="4" r="4.5" fill="#f2c14e" stroke="${S}" stroke-width="2"/><g fill="#f2c14e"><circle cx="112" cy="30" r="2.6"/><circle cx="124" cy="22" r="2.6"/><circle cx="128" cy="38" r="2.6"/></g>`,
  // a bone by the corner
  () => `<g transform="translate(192 196) rotate(34)" stroke="${S}" stroke-width="3" stroke-linejoin="round" fill="#f0e6d2"><circle cx="-16" cy="-6" r="7"/><circle cx="-16" cy="6" r="7"/><circle cx="16" cy="-6" r="7"/><circle cx="16" cy="6" r="7"/><rect x="-16" y="-6" width="32" height="12"/></g>`,
  // a tennis ball by the corner
  () => `<g transform="translate(48 200)" stroke="${S}" stroke-width="2.5"><circle cx="0" cy="0" r="15" fill="#c8e05a"/><path d="M-14 -6 Q0 6 14 -6 M-14 6 Q0 -6 14 6" fill="none" stroke="#ffffff" stroke-width="2"/></g>`,
  // a stick to fetch, by the corner
  () => `<g transform="translate(192 200) rotate(48)" stroke="${S}" stroke-width="3" stroke-linejoin="round" fill="#a86e3c"><rect x="-6" y="-30" width="12" height="60" rx="6"/><path d="M-6 -14 l-8 -6 M6 6 l9 -4" fill="none" stroke-width="3"/></g>`,
];

const CATS = { bg: BG, fur: FUR, patternColor: MARK, ears: EARS, pattern: PATTERN, eyes: EYES, nose: NOSE, brows: BROWS, mouth: MOUTH, blush: BLUSH, collar: COLLAR, topper: TOPPER };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const fur = p('fur');
  const mark = p('patternColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    head(fur),
    p('pattern')(mark),
    p('blush')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(fur),
    p('collar')(),
    p('ears')(fur, INNER),
    p('topper')(),
  ];
  return svgDoc(options.size, layers);
}
