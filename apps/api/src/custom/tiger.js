/*!
 * "tiger" — seed-composed 2D avatar style. Flat, bold-outline CUTE TIGERS,
 * front-facing. Authored on the shared template (viewBox 0 0 240 240, face at
 * cx=120) so every combo lines up: eyes cy≈124 (cx 98/142), pink nose ~y148 on a
 * white muzzle, mouth ~y164, rounded EARS with white back-spots on top. The
 * SIGNATURE is bold black STRIPE patterns across forehead + cheeks, plus a white
 * muzzle, fierce slit-pupil option, whiskers, amber eyes (blue on white tigers),
 * and avataaars-grade expressions (roar w/ fangs, hearts, blep, dizzy, vomit…).
 * Add entries to any array for more variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('tiger');
const S = '#2b2320';
const W = 4;
const INNER = '#f4b3ad'; // pink inner-ear
const NOSEC = '#c9736b'; // brick-pink nose

// 12 fur tones — classic orange, deep, burnt, golden tabby, amber, white tiger
// (blue eyes), snow, dark/melanistic, reddish, pale gold.
const FUR = ['#f4923a', '#ee8129', '#e2742a', '#f6a84c', '#efb45e', '#e8a13a', '#f6f3ec', '#efeae0', '#8a6a52', '#6f5642', '#f7c07a', '#df6a2b'];
// Stripe/marking tones — always dark so they read on any fur (incl. white tiger).
const MARK = ['#241f1c', '#2e2620', '#3a2a20', '#2b2b2d', '#4a3527', '#211d1a'];
// White-tiger furs get icy-blue eyes; everyone else gets amber-gold.
const BLUE_EYED = ['#f6f3ec', '#efeae0'];
// 13 backgrounds — jungle green, sunset orange, bamboo, dusk, snow, sky, gold…
const BG = ['#dcefe0', '#ffe0c2', '#f0ead2', '#e7d8f0', '#e9f3fb', '#dbeafe', '#fef3c7', '#ffe1d6', '#d1fae5', '#e2e8f0', '#f3e8ff', '#ffedd5', '#c9e8d4'];

// Shared head oval (fur-colored face). Ears layer on top.
const head = (fur) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${fur}" stroke="${S}" stroke-width="${W}"/>`;
// Iconic white muzzle around the nose + mouth (fixed).
const muzzle = () =>
  `<path d="M120 134 C99 134 90 150 92 165 C94 182 106 192 120 192 C134 192 146 182 148 165 C150 150 141 134 120 134 Z" fill="#faf7f0" stroke="${S}" stroke-width="2.5"/>`;

// --- expression building blocks (shared eye anchors: cy 124, cx 98 / 142) ---
const eye = (cx, ec) =>
  `<circle cx="${cx}" cy="124" r="11" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx}" cy="124" r="7" fill="${ec}"/>` +
  `<circle cx="${cx}" cy="125" r="4.2" fill="${S}"/><circle cx="${cx - 3}" cy="120.5" r="2" fill="#fff"/>`;
const eyeBig = (cx, ec) =>
  `<circle cx="${cx}" cy="124" r="14" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx}" cy="124" r="8.5" fill="${ec}"/>` +
  `<circle cx="${cx}" cy="125" r="5" fill="${S}"/><circle cx="${cx - 3}" cy="120" r="2.2" fill="#fff"/>`;
const slitEye = (cx, ec) =>
  `<path d="M${cx - 11} 124 Q${cx} 112 ${cx + 11} 124 Q${cx} 134 ${cx - 11} 124 Z" fill="${ec}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
  `<ellipse cx="${cx}" cy="124" rx="2.6" ry="8.5" fill="${S}"/><circle cx="${cx - 3}" cy="120" r="1.5" fill="#fff"/>`;
const heart = (cx, cy) =>
  `<path d="M${cx} ${cy + 9} C${cx - 11} ${cy + 1} ${cx - 10} ${cy - 9} ${cx - 4.5} ${cy - 9} ` +
  `C${cx - 2} ${cy - 9} ${cx - 0.5} ${cy - 7} ${cx} ${cy - 4.5} C${cx + 0.5} ${cy - 7} ${cx + 2} ${cy - 9} ${cx + 4.5} ${cy - 9} ` +
  `C${cx + 10} ${cy - 9} ${cx + 11} ${cy + 1} ${cx} ${cy + 9} Z" fill="#e8476b" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const xeye = (cx, cy) =>
  `<path d="M${cx - 8} ${cy - 8} L${cx + 8} ${cy + 8} M${cx + 8} ${cy - 8} L${cx - 8} ${cy + 8}" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`;
const tear = (cx) =>
  `<path d="M${cx} 138 C${cx - 4} 148 ${cx - 4} 155 ${cx} 157 C${cx + 4} 155 ${cx + 4} 148 ${cx} 138 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;
const fang = (x, y, w = 5, h = 7) =>
  `<path d="M${x} ${y} L${x + w} ${y} L${x + w / 2} ${y + h} Z" fill="#fff" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`;

// EYES — avataaars-grade set incl. fierce slit-pupils (theme), hearts, dizzy,
// crying, wink, squint-happy, surprised, closed-content, side-glance.
// Takes (ec) = iris color (amber, or icy blue for white tigers).
const EYES = [
  // round open, colored iris
  (ec) => eye(98, ec) + eye(142, ec),
  // fierce slit-pupils + angry brows (theme)
  (ec) => slitEye(98, ec) + slitEye(142, ec) +
    `<path d="M83 110 L110 119" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M157 110 L130 119" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // hearts — smitten
  () => heart(98, 124) + heart(142, 124),
  // dizzy X-X
  () => xeye(98, 124) + xeye(142, 124),
  // crying
  (ec) => eye(98, ec) + eye(142, ec) + tear(92) + tear(150),
  // wink (left closed)
  (ec) => `<path d="M87 124 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eye(142, ec),
  // squint-happy (upward arcs)
  () => `<path d="M87 127 Q98 117 109 127" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 127 Q142 117 153 127" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  (ec) => eyeBig(97, ec) + eyeBig(143, ec),
  // closed content (downward arcs)
  () => `<path d="M88 121 Q98 131 108 121" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 121 Q142 131 152 121" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side glance
  (ec) => `<circle cx="98" cy="124" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="102" cy="124" r="6.5" fill="${ec}"/><circle cx="103" cy="125" r="4" fill="${S}"/><circle cx="142" cy="124" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="146" cy="124" r="6.5" fill="${ec}"/><circle cx="147" cy="125" r="4" fill="${S}"/>`,
];

// PATTERN — the SIGNATURE bold black stripes (forehead + cheeks). Takes (m).
// Kept above y135 / outboard so they never cross the white muzzle. Drawn under
// the features. Every variant has stripes — that's the tiger.
const PATTERN = [
  // classic — center + two flanking forehead, two cheek stripes each side
  (m) => `<g fill="none" stroke="${m}" stroke-width="7" stroke-linecap="round"><path d="M120 50 V90"/><path d="M104 54 Q101 72 106 90"/><path d="M136 54 Q139 72 134 90"/><path d="M84 118 Q77 133 82 152"/><path d="M71 126 Q64 140 70 158"/><path d="M156 118 Q163 133 158 152"/><path d="M169 126 Q176 140 170 158"/></g>`,
  // bold few — thick forehead pair + one thick cheek stripe each side
  (m) => `<g fill="none" stroke="${m}" stroke-width="10" stroke-linecap="round"><path d="M108 52 Q106 72 110 92"/><path d="M132 52 Q134 72 130 92"/><path d="M78 122 Q70 138 76 156"/><path d="M162 122 Q170 138 164 156"/></g>`,
  // many thin — dense forehead comb + triple cheek
  (m) => `<g fill="none" stroke="${m}" stroke-width="4.5" stroke-linecap="round"><path d="M120 50 V88"/><path d="M110 52 V86"/><path d="M130 52 V86"/><path d="M100 56 Q98 72 102 86"/><path d="M140 56 Q142 72 138 86"/><path d="M84 116 Q78 130 82 148"/><path d="M74 122 Q68 136 72 154"/><path d="M64 130 Q59 142 64 158"/><path d="M156 116 Q162 130 158 148"/><path d="M166 122 Q172 136 168 154"/><path d="M176 130 Q181 142 176 158"/></g>`,
  // swept — curved sweeping brows + hooked cheeks
  (m) => `<g fill="none" stroke="${m}" stroke-width="7" stroke-linecap="round"><path d="M96 60 Q120 48 144 60"/><path d="M100 76 Q120 66 140 76"/><path d="M120 58 V88"/><path d="M82 120 Q70 132 74 154"/><path d="M158 120 Q170 132 166 154"/></g>`,
  // arrow / M forehead + cheeks
  (m) => `<g fill="none" stroke="${m}" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"><path d="M92 92 L104 56 L120 82 L136 56 L148 92"/><path d="M80 124 Q74 140 80 156"/><path d="M160 124 Q166 140 160 156"/></g>`,
  // cheek-heavy — light forehead, three bold cheek stripes each side
  (m) => `<g fill="none" stroke="${m}" stroke-width="7" stroke-linecap="round"><path d="M120 54 V86"/><path d="M108 58 Q106 72 110 86"/><path d="M132 58 Q134 72 130 86"/><path d="M86 116 Q80 132 84 154"/><path d="M74 122 Q67 138 72 160"/><path d="M62 130 Q56 144 62 162"/><path d="M154 116 Q160 132 156 154"/><path d="M166 122 Q173 138 168 160"/><path d="M178 130 Q184 144 178 162"/></g>`,
  // minimal — two forehead + one cheek each side
  (m) => `<g fill="none" stroke="${m}" stroke-width="7" stroke-linecap="round"><path d="M112 54 Q110 72 114 90"/><path d="M128 54 Q130 72 126 90"/><path d="M80 124 Q73 138 78 156"/><path d="M160 124 Q167 138 162 156"/></g>`,
  // wild dense — big flame forehead + heavy cheeks
  (m) => `<g fill="none" stroke="${m}" stroke-width="6" stroke-linecap="round"><path d="M120 48 V90"/><path d="M108 50 Q104 70 108 90"/><path d="M132 50 Q136 70 132 90"/><path d="M96 56 Q90 72 96 90"/><path d="M144 56 Q150 72 144 90"/><path d="M86 114 Q80 130 84 150"/><path d="M74 120 Q67 136 72 156"/><path d="M63 128 Q57 142 63 158"/><path d="M154 114 Q160 130 156 150"/><path d="M166 120 Q173 136 168 156"/><path d="M177 128 Q183 142 177 158"/></g>`,
];

// NOSE — brick-pink nose on the white muzzle, with a philtrum to the mouth.
const NOSE = [
  // classic rounded
  () => `<path d="M108 143 Q120 138 132 143 Q128 153 120 157 Q112 153 108 143 Z" fill="${NOSEC}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M120 157 v7" fill="none" stroke="${S}" stroke-width="3"/>`,
  // heart-shaped
  () => `<path d="M120 158 C112 150 105 149 105 144 C105 140 112 139 120 145 C128 139 135 140 135 144 C135 149 128 150 120 158 Z" fill="${NOSEC}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // small button
  () => `<ellipse cx="120" cy="147" rx="9" ry="7" fill="${NOSEC}" stroke="${S}" stroke-width="3"/><path d="M120 154 v8" fill="none" stroke="${S}" stroke-width="3"/>`,
  // wide with nostrils
  () => `<path d="M106 145 Q120 137 134 145 Q128 155 120 156 Q112 155 106 145 Z" fill="${NOSEC}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="113" cy="147" r="1.4" fill="${S}"/><circle cx="127" cy="147" r="1.4" fill="${S}"/><path d="M120 156 v7" fill="none" stroke="${S}" stroke-width="3"/>`,
];

// WHISKERS on the muzzle.
const WHISKERS = [
  () => '',
  () => `<g stroke="${S}" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.8"><path d="M96 152 L60 146"/><path d="M96 159 L58 160"/><path d="M96 166 L60 172"/><path d="M144 152 L180 146"/><path d="M144 159 L182 160"/><path d="M144 166 L180 172"/></g>`,
  () => `<g fill="${S}"><circle cx="102" cy="150" r="1.5"/><circle cx="98" cy="156" r="1.5"/><circle cx="106" cy="156" r="1.5"/><circle cx="138" cy="150" r="1.5"/><circle cx="142" cy="156" r="1.5"/><circle cx="134" cy="156" r="1.5"/></g><g stroke="${S}" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.75"><path d="M98 153 L66 149"/><path d="M98 161 L66 166"/><path d="M142 153 L174 149"/><path d="M142 161 L174 166"/></g>`,
];

// MOUTH — avataaars-grade set. Takes (fur) for the puffed-cheek eating variant.
// Includes fang-smile & roar (theme), blep, grimace, vomit, scream-grade roar.
const MOUTH = [
  // gentle smile
  () => `<path d="M104 164 Q120 175 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // fang smile (theme) — smile with two little fangs
  () => `<path d="M104 163 Q120 174 136 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + fang(108, 164) + fang(127, 164),
  // big open laugh (with fangs + tongue)
  () => `<path d="M104 160 Q120 168 136 160 Q134 183 120 185 Q106 183 104 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 179 Q120 173 132 179 Q120 185 108 179 Z" fill="#e5738a"/>` + fang(107, 161) + fang(128, 161),
  // ROAR (theme) — huge open mouth, upper teeth + fangs + tongue
  () => `<path d="M100 155 Q120 147 140 155 Q147 181 120 195 Q93 181 100 155 Z" fill="#7a1f2b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/>` +
    `<path d="M100 155 Q120 150 140 155 L137 164 Q120 158 103 164 Z" fill="#fff"/>` +
    fang(105, 162, 7, 10) + fang(128, 162, 7, 10) +
    `<path d="M109 183 Q120 175 131 183 Q127 193 120 193 Q113 193 109 183 Z" fill="#e5738a"/>`,
  // grimace — teeth grid
  () => `<rect x="98" y="158" width="44" height="18" rx="7" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M110 158 v18 M120 158 v18 M130 158 v18" stroke="${S}" stroke-width="2"/><path d="M98 167 h44" stroke="${S}" stroke-width="2"/>`,
  // blep — tongue out
  () => `<path d="M104 162 Q120 173 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M113 167 C112 183 128 183 127 167 Q120 172 113 167 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // eating / chewing — puffed cheeks (takes fur)
  (f) => `<circle cx="94" cy="162" r="13" fill="${f}" stroke="${S}" stroke-width="3.5"/><circle cx="146" cy="162" r="13" fill="${f}" stroke="${S}" stroke-width="3.5"/><path d="M106 168 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sad frown
  () => `<path d="M104 174 Q120 160 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M106 167 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy line
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // vomit — green stream over the chin
  () => `<path d="M104 158 Q120 150 136 158 Q136 172 120 176 Q104 172 104 158 Z" fill="#7a2233" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M110 165 C107 178 106 190 109 199 Q120 207 131 199 C134 190 133 178 130 165 Q120 172 110 165 Z" fill="#8fce4a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="115" cy="186" rx="2.6" ry="3.4" fill="#6fae37"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#6fae37"/>`,
  // content :3 with a peeking fang (theme)
  () => `<path d="M104 163 Q113 172 120 163 Q127 172 136 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>` + fang(117, 164, 6, 6),
];

const BLUSH = [
  () => '',
  () => '',
  () => `<ellipse cx="78" cy="150" rx="10" ry="5.5" fill="#ff9aa2" opacity="0.55"/><ellipse cx="162" cy="150" rx="10" ry="5.5" fill="#ff9aa2" opacity="0.55"/>`,
];

// SCARF — around the lower head (~y198). SINGLE silhouette. Mostly none.
const SCARF = [
  () => '',
  () => '',
  // cozy knit scarf with a hanging end
  () => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M78 197 Q120 216 162 197 L167 208 Q120 228 73 208 Z" fill="#d9704a"/><path d="M150 210 L162 240 L182 240 L168 206 Z" fill="#d9704a"/></g><g stroke="#00000022" stroke-width="2"><path d="M88 205 h64 M160 214 v22"/></g>`,
  // striped scarf
  () => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M76 198 Q120 217 164 198 L168 210 Q120 229 72 210 Z" fill="#4f9dd8"/></g><g stroke="#ffffff" stroke-width="4" opacity="0.8"><path d="M92 202 L88 214 M116 208 L114 221 M144 206 L148 218"/></g>`,
  // bandana knotted at the side
  () => `<path d="M80 200 Q120 214 160 200 L150 220 L120 228 L100 220 Z" fill="#e0507a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><g fill="#fff" opacity="0.7"><circle cx="108" cy="210" r="2.4"/><circle cx="122" cy="214" r="2.4"/><circle cx="134" cy="210" r="2.4"/></g>`,
];

// TOPPER — hats/crowns on top (between the ears). SINGLE silhouette (hat rule).
const TOPPER = [
  () => '',
  () => '',
  // tiny crown
  () => `<g transform="translate(120 44)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M-20 8 L-20 -8 L-10 0 L0 -13 L10 0 L20 -8 L20 8 Z" fill="#f2c14e"/><circle cx="0" cy="-13" r="2.6" fill="#e0507a"/><circle cx="-20" cy="-8" r="2.2" fill="#e0507a"/><circle cx="20" cy="-8" r="2.2" fill="#e0507a"/></g>`,
  // party hat (single cone, hat rule)
  () => `<path d="M120 2 L102 46 L138 46 Z" fill="#5aa9e6" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="120" cy="2" r="4.5" fill="#f2c14e" stroke="${S}" stroke-width="2"/><g fill="#fff"><circle cx="112" cy="30" r="2.6"/><circle cx="126" cy="22" r="2.6"/><circle cx="128" cy="38" r="2.6"/></g>`,
  // bamboo leaf sprig tucked by the ear
  () => `<g transform="translate(150 46) rotate(24)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M0 0 L2 -34" fill="none"/><path d="M1 -10 Q16 -14 22 -26 Q8 -26 1 -14 Z" fill="#5fae5a"/><path d="M1 -20 Q-14 -24 -20 -36 Q-6 -36 1 -24 Z" fill="#6fc06a"/><path d="M2 -30 Q16 -34 22 -46 Q8 -46 2 -34 Z" fill="#5fae5a"/></g>`,
  // little flower
  () => `<g transform="translate(150 48)" stroke="${S}" stroke-width="2"><g fill="#f6a6c4">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-8" rx="4.5" ry="7" transform="rotate(${a})"/>`).join('')}</g><circle cx="0" cy="0" r="3.5" fill="#f2c14e"/></g>`,
];

// ACCESSORY — face/corner props. Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  // butterfly perched on the nose
  () => `<g transform="translate(120 147) scale(0.8)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M0 0 C-16 -12 -20 -2 -12 6 C-18 12 -8 16 0 6 Z" fill="#8f7de0"/><path d="M0 0 C16 -12 20 -2 12 6 C18 12 8 16 0 6 Z" fill="#8f7de0"/><circle cx="-9" cy="-2" r="1.8" fill="#fff"/><circle cx="9" cy="-2" r="1.8" fill="#fff"/><path d="M0 -3 L-4 -13 M0 -3 L4 -13" fill="none" stroke-linecap="round"/></g>`,
  // bamboo stalk in the corner
  () => `<g transform="translate(196 196) rotate(12)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-8" y="-42" width="16" height="80" rx="7" fill="#9ccf6a"/><path d="M-8 -20 h16 M-8 4 h16" stroke-width="2.5"/><path d="M8 -30 Q26 -34 32 -46 Q16 -44 8 -34 Z" fill="#6fc06a"/></g>`,
  // grass blade held in the mouth corner
  () => `<path d="M138 168 Q168 158 186 132" fill="none" stroke="#6fbf5a" stroke-width="4" stroke-linecap="round"/><path d="M186 132 Q182 124 176 122 Q182 132 178 138 Z" fill="#6fbf5a" stroke="${S}" stroke-width="1.5"/>`,
];

// EARS — rounded tiger ears with a white back-spot (the ear marking). On top.
const earSpot = (cx, cy) => `<circle cx="${cx}" cy="${cy}" r="6.5" fill="#2b2320"/><circle cx="${cx}" cy="${cy}" r="3.2" fill="#faf7f0"/>`;
const EARS = [
  // classic rounded
  (f, i) => `<ellipse cx="72" cy="58" rx="23" ry="27" fill="${f}" stroke="${S}" stroke-width="${W}"/><ellipse cx="72" cy="66" rx="12" ry="15" fill="${i}"/>${earSpot(70, 44)}` +
    `<ellipse cx="168" cy="58" rx="23" ry="27" fill="${f}" stroke="${S}" stroke-width="${W}"/><ellipse cx="168" cy="66" rx="12" ry="15" fill="${i}"/>${earSpot(170, 44)}`,
  // tall rounded
  (f, i) => `<ellipse cx="70" cy="52" rx="21" ry="30" fill="${f}" stroke="${S}" stroke-width="${W}"/><ellipse cx="70" cy="60" rx="11" ry="17" fill="${i}"/>${earSpot(68, 36)}` +
    `<ellipse cx="170" cy="52" rx="21" ry="30" fill="${f}" stroke="${S}" stroke-width="${W}"/><ellipse cx="170" cy="60" rx="11" ry="17" fill="${i}"/>${earSpot(172, 36)}`,
  // wide low rounded
  (f, i) => `<ellipse cx="66" cy="66" rx="27" ry="23" fill="${f}" stroke="${S}" stroke-width="${W}"/><ellipse cx="66" cy="70" rx="15" ry="12" fill="${i}"/>${earSpot(58, 54)}` +
    `<ellipse cx="174" cy="66" rx="27" ry="23" fill="${f}" stroke="${S}" stroke-width="${W}"/><ellipse cx="174" cy="70" rx="15" ry="12" fill="${i}"/>${earSpot(182, 54)}`,
  // small perky
  (f, i) => `<ellipse cx="76" cy="56" rx="18" ry="21" fill="${f}" stroke="${S}" stroke-width="${W}"/><ellipse cx="76" cy="62" rx="9" ry="11" fill="${i}"/>${earSpot(74, 46)}` +
    `<ellipse cx="164" cy="56" rx="18" ry="21" fill="${f}" stroke="${S}" stroke-width="${W}"/><ellipse cx="164" cy="62" rx="9" ry="11" fill="${i}"/>${earSpot(166, 46)}`,
  // big round
  (f, i) => `<ellipse cx="68" cy="58" rx="27" ry="29" fill="${f}" stroke="${S}" stroke-width="${W}"/><ellipse cx="68" cy="66" rx="14" ry="16" fill="${i}"/>${earSpot(64, 44)}` +
    `<ellipse cx="172" cy="58" rx="27" ry="29" fill="${f}" stroke="${S}" stroke-width="${W}"/><ellipse cx="172" cy="66" rx="14" ry="16" fill="${i}"/>${earSpot(176, 44)}`,
  // outward-tilted
  (f, i) => `<g transform="rotate(-16 72 58)"><ellipse cx="72" cy="58" rx="21" ry="27" fill="${f}" stroke="${S}" stroke-width="${W}"/><ellipse cx="72" cy="66" rx="11" ry="15" fill="${i}"/></g>${earSpot(60, 46)}` +
    `<g transform="rotate(16 168 58)"><ellipse cx="168" cy="58" rx="21" ry="27" fill="${f}" stroke="${S}" stroke-width="${W}"/><ellipse cx="168" cy="66" rx="11" ry="15" fill="${i}"/></g>${earSpot(180, 46)}`,
  // one up, one flopped
  (f, i) => `<ellipse cx="72" cy="56" rx="22" ry="28" fill="${f}" stroke="${S}" stroke-width="${W}"/><ellipse cx="72" cy="64" rx="11" ry="15" fill="${i}"/>${earSpot(70, 42)}` +
    `<g transform="rotate(38 168 62)"><ellipse cx="168" cy="62" rx="22" ry="26" fill="${f}" stroke="${S}" stroke-width="${W}"/><ellipse cx="168" cy="70" rx="11" ry="14" fill="${i}"/></g>${earSpot(178, 50)}`,
  // fluffy-tufted rounded
  (f, i) => `<ellipse cx="72" cy="58" rx="23" ry="27" fill="${f}" stroke="${S}" stroke-width="${W}"/><ellipse cx="72" cy="66" rx="12" ry="15" fill="${i}"/>${earSpot(70, 44)}` +
    `<ellipse cx="168" cy="58" rx="23" ry="27" fill="${f}" stroke="${S}" stroke-width="${W}"/><ellipse cx="168" cy="66" rx="12" ry="15" fill="${i}"/>${earSpot(170, 44)}` +
    `<g stroke="${S}" stroke-width="3" stroke-linecap="round"><path d="M60 40 l-6 -9 M72 33 l0 -10 M84 40 l6 -9 M156 40 l-6 -9 M168 33 l0 -10 M180 40 l6 -9"/></g>`,
];

const CATS = { bg: BG, fur: FUR, patternColor: MARK, pattern: PATTERN, whiskers: WHISKERS, eyes: EYES, nose: NOSE, mouth: MOUTH, blush: BLUSH, scarf: SCARF, ears: EARS, topper: TOPPER, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const fur = p('fur');
  const mark = p('patternColor');
  const eyeColor = BLUE_EYED.includes(fur) ? '#5aa9e6' : '#f0a830';
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    head(fur),
    muzzle(),
    p('pattern')(mark),
    p('blush')(),
    p('whiskers')(),
    p('eyes')(eyeColor),
    p('nose')(),
    p('mouth')(fur),
    p('scarf')(),
    p('ears')(fur, INNER),
    p('topper')(),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
