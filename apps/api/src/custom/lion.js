/*!
 * "lion" — seed-composed 2D avatar style. Flat, bold-outline CUTE LIONS,
 * front-facing. Authored on the shared template (viewBox 0 0 240 240, face at
 * cx=120) so every combo lines up: eyes cy≈124 (cx 98/142), cream MUZZLE with a
 * small nose ~y146 and whisker dots, mouth ~y162, rounded EARS on top. The
 * signature is a big MANE framing the whole head — full, fluffy, spiky, shaggy,
 * a young cub tuft, and a MANELESS lioness sub-mode. Plus a regal little CROWN
 * and avataaars-grade expressions (roar, hearts, majestic). Add entries to any
 * array for more variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('lion');
const S = '#3a2c1c';
const W = 4;
const INNER = '#e7a884'; // warm inner ear

// 10 lion coat tones (golden, tan, sandy, deep gold, cream, white-lion…).
const FUR = ['#f0c46a', '#e8b455', '#e6c179', '#dcae5a', '#f2d79a', '#d9a24a', '#efe0b8', '#f5ecd6', '#e0b36a', '#caa057'];
// 10 mane tones (gold, tawny, chestnut, dark-maned, near-black…).
const MANEC = ['#b5761f', '#8a5418', '#6b4012', '#caa14a', '#a86a20', '#7a4a24', '#8a6a2a', '#4a3320', '#5c3a12', '#d1a24a'];
// 13 backdrops — savanna gold, sunset, acacia green, dusk, sky…
const BG = ['#f7e2a8', '#f6d78c', '#f8c98a', '#f6b57a', '#e7d9a0', '#d8e8b0', '#cfe3a8', '#e9c9e0', '#d7c6ef', '#cfe4f5', '#dbeafe', '#f3d9c0', '#ecdcc0'];

const mCos = Math.cos, mSin = Math.sin, PI2 = Math.PI * 2;
// A scalloped disc behind the head: the fluffy mane. Oscillates rIn..rOut.
const fluffMane = (mc, lobes, rOut, rIn, cy, ys) => {
  const cx = 120; let d = '';
  for (let k = 0; k < lobes; k++) {
    const a0 = (k / lobes) * PI2, a1 = ((k + 1) / lobes) * PI2, am = ((k + 0.5) / lobes) * PI2;
    const x0 = (cx + rIn * mCos(a0)).toFixed(1), y0 = (cy + rIn * ys * mSin(a0)).toFixed(1);
    const xm = (cx + rOut * mCos(am)).toFixed(1), ym = (cy + rOut * ys * mSin(am)).toFixed(1);
    const x1 = (cx + rIn * mCos(a1)).toFixed(1), y1 = (cy + rIn * ys * mSin(a1)).toFixed(1);
    d += (k === 0 ? `M${x0} ${y0}` : '') + ` Q${xm} ${ym} ${x1} ${y1}`;
  }
  return `<path d="${d} Z" fill="${mc}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
};
// A spiky star disc behind the head: the spiky mane.
const spikyMane = (mc, spikes, rOut, rIn, cy, ys) => {
  const cx = 120; let d = '';
  for (let k = 0; k < spikes; k++) {
    const a0 = (k / spikes) * PI2, am = ((k + 0.5) / spikes) * PI2;
    const x0 = (cx + rIn * mCos(a0)).toFixed(1), y0 = (cy + rIn * ys * mSin(a0)).toFixed(1);
    const xm = (cx + rOut * mCos(am)).toFixed(1), ym = (cy + rOut * ys * mSin(am)).toFixed(1);
    d += (k === 0 ? `M${x0} ${y0}` : `L${x0} ${y0}`) + ` L${xm} ${ym}`;
  }
  return `<path d="${d} Z" fill="${mc}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
};
// Long side locks that hang past the cheeks on the majestic mane.
const sideLocks = (mc) =>
  `<path d="M40 150 C30 178 34 200 46 210 C54 196 54 176 58 158 Z" fill="${mc}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<path d="M200 150 C210 178 206 200 194 210 C186 196 186 176 182 158 Z" fill="${mc}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
// A cub's little crest — a tiny mane just on top.
const cubTuft = (mc) =>
  `<path d="M96 46 L104 24 L112 44 L120 20 L128 44 L136 24 L144 46 Z" fill="${mc}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;

// MANE — the signature. Index 0 is the MANELESS lioness. Takes (maneColor).
const MANE = [
  () => '',
  (mc) => fluffMane(mc, 14, 96, 74, 126, 1),
  (mc) => fluffMane(mc, 20, 100, 80, 128, 1.03),
  (mc) => spikyMane(mc, 18, 103, 72, 126, 1),
  (mc) => fluffMane(mc, 13, 97, 72, 133, 1.14),
  (mc) => fluffMane(mc, 16, 99, 76, 128, 1) + sideLocks(mc),
  (mc) => cubTuft(mc),
  (mc) => fluffMane(mc, 11, 94, 74, 127, 1.02),
  (mc) => fluffMane(mc, 26, 88, 76, 126, 1),
];

const head = (fur) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${fur}" stroke="${S}" stroke-width="${W}"/>`;
const muzzle = () =>
  `<ellipse cx="120" cy="157" rx="33" ry="24" fill="#f7ecd6" stroke="${S}" stroke-width="3.5"/>`;

// --- shared expression blocks (eye anchors: cy 124, cx 98 / 142) ---
const eye = (cx, r = 10) =>
  `<circle cx="${cx}" cy="124" r="${r}" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx}" cy="125.5" r="5" fill="${S}"/><circle cx="${cx - 3}" cy="120.5" r="1.9" fill="#fff"/>`;
const heart = (cx, cy) =>
  `<path d="M${cx} ${cy + 9} C${cx - 11} ${cy + 1} ${cx - 10} ${cy - 9} ${cx - 4.5} ${cy - 9} ` +
  `C${cx - 2} ${cy - 9} ${cx - 0.5} ${cy - 7} ${cx} ${cy - 4.5} C${cx + 0.5} ${cy - 7} ${cx + 2} ${cy - 9} ${cx + 4.5} ${cy - 9} ` +
  `C${cx + 10} ${cy - 9} ${cx + 11} ${cy + 1} ${cx} ${cy + 9} Z" fill="#e8476b" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const xeye = (cx, cy) =>
  `<path d="M${cx - 8} ${cy - 8} L${cx + 8} ${cy + 8} M${cx + 8} ${cy - 8} L${cx - 8} ${cy + 8}" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`;
const tear = (cx) =>
  `<path d="M${cx} 138 C${cx - 4} 148 ${cx - 4} 155 ${cx} 157 C${cx + 4} 155 ${cx + 4} 148 ${cx} 138 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;

// EYES — avataaars-grade set: open, hearts, dizzy X-X, crying, wink,
// squint-happy, surprised, closed-content, side-glance, regal (theme).
const EYES = [
  () => eye(98) + eye(142),
  () => heart(98, 124) + heart(142, 124),
  () => xeye(98, 124) + xeye(142, 124),
  () => eye(98) + eye(142) + tear(92) + tear(150),
  () => `<path d="M87 124 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eye(142),
  () => `<path d="M87 127 Q98 117 109 127" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 127 Q142 117 153 127" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<circle cx="97" cy="124" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="97" cy="126" r="5" fill="${S}"/><circle cx="143" cy="124" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="126" r="5" fill="${S}"/>`,
  () => `<path d="M88 121 Q98 131 108 121" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 121 Q142 131 152 121" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<circle cx="98" cy="124" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="102" cy="125" r="5" fill="${S}"/><circle cx="142" cy="124" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="146" cy="125" r="5" fill="${S}"/>`,
  // regal narrowed (theme) — upper lid line with a small confident pupil
  () => `<path d="M86 120 h24 M130 120 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="127" r="4" fill="${S}"/><circle cx="142" cy="127" r="4" fill="${S}"/>`,
];

// EARS — rounded lion ears, peeking from the mane. Takes (fur, inner).
const EARS = [
  // rounded classic
  (f, i) => `<circle cx="82" cy="56" r="15" fill="${f}" stroke="${S}" stroke-width="${W}"/><circle cx="158" cy="56" r="15" fill="${f}" stroke="${S}" stroke-width="${W}"/><circle cx="82" cy="57" r="7" fill="${i}"/><circle cx="158" cy="57" r="7" fill="${i}"/>`,
  // dark-backed
  (f, i) => `<circle cx="82" cy="54" r="15" fill="${f}" stroke="${S}" stroke-width="${W}"/><circle cx="158" cy="54" r="15" fill="${f}" stroke="${S}" stroke-width="${W}"/><path d="M67 54 A15 15 0 0 1 97 54 Z" fill="#4a3320" opacity="0.5"/><path d="M143 54 A15 15 0 0 1 173 54 Z" fill="#4a3320" opacity="0.5"/><circle cx="82" cy="56" r="7" fill="${i}"/><circle cx="158" cy="56" r="7" fill="${i}"/>`,
  // wide rounded
  (f, i) => `<ellipse cx="80" cy="56" rx="17" ry="13" fill="${f}" stroke="${S}" stroke-width="${W}"/><ellipse cx="160" cy="56" rx="17" ry="13" fill="${f}" stroke="${S}" stroke-width="${W}"/><ellipse cx="80" cy="57" rx="8" ry="6" fill="${i}"/><ellipse cx="160" cy="57" rx="8" ry="6" fill="${i}"/>`,
  // perky high
  (f, i) => `<circle cx="84" cy="48" r="14" fill="${f}" stroke="${S}" stroke-width="${W}"/><circle cx="156" cy="48" r="14" fill="${f}" stroke="${S}" stroke-width="${W}"/><circle cx="84" cy="49" r="7" fill="${i}"/><circle cx="156" cy="49" r="7" fill="${i}"/>`,
  // tufted
  (f, i) => `<circle cx="82" cy="56" r="15" fill="${f}" stroke="${S}" stroke-width="${W}"/><circle cx="158" cy="56" r="15" fill="${f}" stroke="${S}" stroke-width="${W}"/><circle cx="82" cy="57" r="7" fill="${i}"/><circle cx="158" cy="57" r="7" fill="${i}"/><g stroke="${S}" stroke-width="2.5" stroke-linecap="round"><path d="M76 42 l-3 -7 M82 41 v-8 M88 42 l3 -7 M152 42 l-3 -7 M158 41 v-8 M164 42 l3 -7"/></g>`,
  // low-set
  (f, i) => `<circle cx="72" cy="64" r="14" fill="${f}" stroke="${S}" stroke-width="${W}"/><circle cx="168" cy="64" r="14" fill="${f}" stroke="${S}" stroke-width="${W}"/><circle cx="72" cy="65" r="7" fill="${i}"/><circle cx="168" cy="65" r="7" fill="${i}"/>`,
];

// PATTERN — subtle face markings (cub spots, blaze, freckles). Fixed tones.
const PATTERN = [
  // solid
  () => '',
  // faint cub rosette spots
  () => `<g fill="#a9772e" opacity="0.35"><circle cx="80" cy="150" r="4"/><circle cx="92" cy="162" r="3.5"/><circle cx="160" cy="150" r="4"/><circle cx="148" cy="162" r="3.5"/><circle cx="86" cy="120" r="3.5"/><circle cx="154" cy="120" r="3.5"/></g>`,
  // lighter blaze up the forehead
  () => `<path d="M120 62 C114 84 114 104 118 116 L122 116 C126 104 126 84 120 62 Z" fill="#f7ecd6" opacity="0.7"/>`,
  // snout freckles
  () => `<g fill="#8a5a2c" opacity="0.4"><circle cx="112" cy="150" r="1.6"/><circle cx="128" cy="150" r="1.6"/><circle cx="120" cy="156" r="1.6"/></g>`,
];

// NOSE — small lion nose atop the muzzle, with a philtrum to the mouth.
const NOSE = [
  () => `<path d="M112 143 L128 143 L120 152 Z" fill="#3a2c26" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M120 152 v8" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  () => `<path d="M113 144 Q120 140 127 144 Q124 152 120 154 Q116 152 113 144 Z" fill="#c46b6b" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M120 154 v7" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  () => `<path d="M110 143 L130 143 L120 153 Z" fill="#3a2c26" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M120 153 v8" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  () => `<ellipse cx="120" cy="146" rx="9" ry="6" fill="#3a2c26" stroke="${S}" stroke-width="2.5"/><path d="M120 152 v8" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
];

// WHISKERS — whisker-pad dots, optionally with fine whisker lines.
const WHISKERS = [
  () => '',
  () => `<g fill="${S}"><circle cx="100" cy="158" r="1.6"/><circle cx="96" cy="164" r="1.6"/><circle cx="104" cy="164" r="1.6"/><circle cx="140" cy="158" r="1.6"/><circle cx="144" cy="164" r="1.6"/><circle cx="136" cy="164" r="1.6"/></g>`,
  () => `<g fill="${S}"><circle cx="100" cy="158" r="1.6"/><circle cx="96" cy="164" r="1.6"/><circle cx="140" cy="158" r="1.6"/><circle cx="144" cy="164" r="1.6"/></g><g stroke="${S}" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.7"><path d="M92 160 L64 155"/><path d="M92 166 L64 172"/><path d="M148 160 L176 155"/><path d="M148 166 L176 172"/></g>`,
];

// MOUTH — avataaars-grade set. Takes (fur) for the puffed-cheek meat-eating
// variant. Includes vomit, ROAR/scream, tongue-out, grimace, meat-eating,
// sad, serious, smile, big laugh, disbelief wavy + a majestic smirk theme.
const MOUTH = [
  // snout smile
  () => `<path d="M120 160 Q110 170 100 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M120 160 Q130 170 140 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big laugh
  () => `<path d="M100 161 Q120 169 140 161 Q138 185 120 187 Q102 185 100 161 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M109 180 Q120 174 131 180 Q120 187 109 180 Z" fill="#e5738a"/>`,
  // eating meat — puffed cheeks + a little bone (takes fur)
  (f) => `<circle cx="94" cy="161" r="12" fill="${f}" stroke="${S}" stroke-width="3.5"/><circle cx="146" cy="161" r="12" fill="${f}" stroke="${S}" stroke-width="3.5"/><path d="M108 166 q6 6 12 0 q6 6 12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><g transform="translate(151 150) rotate(28)" stroke="${S}" stroke-width="2" stroke-linejoin="round" fill="#efe0c8"><rect x="-3" y="-8" width="6" height="16" rx="3"/><circle cx="0" cy="-9" r="4"/><circle cx="0" cy="9" r="4"/></g>`,
  // tongue-out blep
  () => `<path d="M104 160 Q120 171 136 160" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M113 165 C112 181 128 181 127 165 Q120 170 113 165 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // grimace — teeth grid
  () => `<rect x="98" y="156" width="44" height="18" rx="7" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M110 156 v18 M120 156 v18 M130 156 v18" stroke="${S}" stroke-width="2"/><path d="M98 165 h44" stroke="${S}" stroke-width="2"/>`,
  // vomit — green stream
  () => `<path d="M104 157 Q120 149 136 157 Q136 171 120 175 Q104 171 104 157 Z" fill="#7a2233" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><path d="M110 164 C107 177 106 189 109 198 Q120 206 131 198 C134 189 133 177 130 164 Q120 171 110 164 Z" fill="#8fce4a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><ellipse cx="115" cy="185" rx="2.6" ry="3.4" fill="#6fae37"/><ellipse cx="125" cy="191" rx="2.4" ry="3" fill="#6fae37"/>`,
  // ROAR — huge open mouth with fangs and tongue (the king's roar)
  () => `<path d="M98 152 Q120 142 142 152 Q150 180 120 196 Q90 180 98 152 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 153 L110 165 L116 154 Z" fill="#fff"/><path d="M136 153 L130 165 L124 154 Z" fill="#fff"/><path d="M108 187 Q120 178 132 187 Q120 194 108 187 Z" fill="#e5738a"/>`,
  // sad frown
  () => `<path d="M104 173 Q120 159 136 173" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M106 166 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy line
  () => `<path d="M102 166 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // majestic smirk (theme) — a proud, confident one-sided smile
  () => `<path d="M102 164 Q118 172 138 161" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // content soft "o"
  () => `<ellipse cx="120" cy="167" rx="7" ry="8" fill="#a5283b" stroke="${S}" stroke-width="3.5"/>`,
];

const BLUSH = [
  () => '',
  () => '',
  () => `<ellipse cx="82" cy="150" rx="10" ry="5.5" fill="#ff9aa2" opacity="0.55"/><ellipse cx="158" cy="150" rx="10" ry="5.5" fill="#ff9aa2" opacity="0.55"/>`,
];

// CROWN — headwear perched on the crown of the head (~y16..50). Each is a
// SINGLE silhouette (hat rule). King of the jungle. Mostly none.
const CROWN = [
  () => '',
  () => '',
  // regal gold crown
  () => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M92 44 L92 22 L104 34 L120 16 L136 34 L148 22 L148 44 Z" fill="#f2c14e"/><rect x="90" y="42" width="60" height="8" rx="3" fill="#e0a92e"/><circle cx="120" cy="16" r="3.2" fill="#e0507a"/><circle cx="92" cy="22" r="2.6" fill="#5ab0e8"/><circle cx="148" cy="22" r="2.6" fill="#5ab0e8"/></g>`,
  // laurel wreath
  () => `<g fill="none" stroke="#5a9e5a" stroke-width="4" stroke-linecap="round"><path d="M96 40 Q78 30 84 14"/><path d="M144 40 Q162 30 156 14"/></g><g fill="#6aae5a">${[0, 1, 2, 3].map((k) => `<ellipse cx="${86 + k * 3}" cy="${34 - k * 7}" rx="4" ry="2.4" transform="rotate(-50 ${86 + k * 3} ${34 - k * 7})"/>`).join('')}${[0, 1, 2, 3].map((k) => `<ellipse cx="${154 - k * 3}" cy="${34 - k * 7}" rx="4" ry="2.4" transform="rotate(50 ${154 - k * 3} ${34 - k * 7})"/>`).join('')}</g>`,
  // party cone
  () => `<path d="M120 6 L104 42 L136 42 Z" fill="#e0507a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="120" cy="6" r="4.5" fill="#f2c14e" stroke="${S}" stroke-width="2"/>`,
  // little bow
  () => `<g transform="translate(120 40)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M0 0 L-15 -8 L-15 8 Z" fill="#e0507a"/><path d="M0 0 L15 -8 L15 8 Z" fill="#e0507a"/><circle cx="0" cy="0" r="3.6" fill="#c53f66"/></g>`,
];

// FLOWER — a bloom tucked into the mane (or by the cheek on a lioness).
const flower = (x, y, col) =>
  `<g transform="translate(${x} ${y})" stroke="${S}" stroke-width="2"><g fill="${col}">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-7" rx="4.5" ry="7" transform="rotate(${a})"/>`).join('')}</g><circle cx="0" cy="0" r="3.6" fill="#f7d24a"/></g>`;
const FLOWER = [
  () => '',
  () => '',
  () => flower(64, 78, '#ef7aa0'),
  () => flower(176, 78, '#e0507a'),
  () => flower(58, 96, '#f2a03a') + flower(74, 118, '#ef7aa0'),
];

// PROP — savanna props in the corners: grass, a cub friend, a bone, a bird.
const PROP = [
  () => '',
  () => '',
  // savanna grass blades (bottom-left)
  () => `<g fill="#7aa84a" stroke="${S}" stroke-width="2" stroke-linejoin="round"><path d="M20 240 C18 218 26 206 34 200 C30 214 30 228 34 240 Z"/><path d="M34 240 C34 214 44 202 54 196 C46 212 44 226 46 240 Z"/><path d="M8 240 C10 224 16 214 22 210 C18 222 16 232 18 240 Z"/></g>`,
  // tiny cub friend peeking (bottom-right)
  () => `<g transform="translate(206 214)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><circle cx="0" cy="0" r="20" fill="#e8b455"/><circle cx="-13" cy="-15" r="7" fill="#e8b455"/><circle cx="13" cy="-15" r="7" fill="#e8b455"/><circle cx="-7" cy="-2" r="2.2" fill="${S}"/><circle cx="7" cy="-2" r="2.2" fill="${S}"/><path d="M-5 8 Q0 12 5 8" fill="none" stroke="${S}" stroke-width="2" stroke-linecap="round"/><path d="M-3 4 L3 4 L0 8 Z" fill="#c46b6b"/></g>`,
  // a bone (bottom-left)
  () => `<g transform="translate(40 216) rotate(-18)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round" fill="#efe6d4"><rect x="-16" y="-5" width="32" height="10" rx="4"/><circle cx="-16" cy="-6" r="5"/><circle cx="-16" cy="6" r="5"/><circle cx="16" cy="-6" r="5"/><circle cx="16" cy="6" r="5"/></g>`,
  // a little bird on the shoulder (right)
  () => `<g transform="translate(196 150)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><ellipse cx="0" cy="0" rx="12" ry="9" fill="#8fc7e8"/><circle cx="-8" cy="-4" r="6" fill="#8fc7e8"/><path d="M-13 -4 L-20 -2 L-13 1 Z" fill="#f2a03a"/><circle cx="-9" cy="-5" r="1.5" fill="${S}"/><path d="M6 -2 L16 -6 L12 2 Z" fill="#6fb0d8"/></g>`,
];

const CATS = { bg: BG, fur: FUR, maneColor: MANEC, mane: MANE, pattern: PATTERN, ears: EARS, eyes: EYES, nose: NOSE, whiskers: WHISKERS, mouth: MOUTH, blush: BLUSH, crown: CROWN, flower: FLOWER, prop: PROP };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const fur = p('fur');
  const manec = p('maneColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('mane')(manec),
    head(fur),
    p('pattern')(),
    muzzle(),
    p('ears')(fur, INNER),
    p('blush')(),
    p('whiskers')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(fur),
    p('flower')(),
    p('crown')(),
    p('prop')(),
  ];
  return svgDoc(options.size, layers);
}
