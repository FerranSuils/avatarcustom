/*!
 * "pilot" — seed-composed 2D avatar style. Aviators: vintage leather flying
 * caps with fur trim + goggles, or a modern captain's peaked cap with a gold
 * wings badge, flowing white scarves, bomber fur collars and uniform jackets.
 * Every part is authored on the shared template (viewBox 0 0 240 240, face at
 * cx=120) so any cap + goggles + collar lines up. A cap hides the crown hair;
 * goggles worn over the eyes suppress the eye render. Add entries to any array
 * to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('pilot');
const S = '#22262b';
const W = 4;
const GOLD = '#d4af37';

// Diverse complexions.
const SKIN = ['#ffdbb4', '#f8d3b0', '#eab188', '#e8b98c', '#dca877', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21'];
// Natural hair tones (shown when no cap).
const HAIRC = ['#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#caa14a', '#8a8f98', '#b0b0b0', '#e8e8e8', '#3a2a20'];
// Mustache tones.
const MUSTC = ['#3a2a20', '#6f4e37', '#8d5524', '#2b2b2b', '#a85a2a', '#b7b7b7', '#7c7c7c'];
// Leather tones for aviator caps + goggle rims.
const LEATHER = ['#6b4a2b', '#7a5230', '#5a3d24', '#8a5e38'];
// Skies: sky blue, cloud white, sunset, hangar grey, navy, dawn.
const BG = ['#bfe3f5', '#dbeff8', '#f6d9b0', '#f4c98a', '#e9a97c', '#c9d3da', '#9fb2c2', '#2f4a6b', '#6b8cae', '#f3e0c8', '#cfe6ef', '#f7b98a'];

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const neck = (skin) =>
  `<path d="M105 192 h30 v24 h-30 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const shoulders = (col) =>
  `<path d="M26 240 C28 214 56 205 96 204 L112 220 Q120 224 128 220 L144 204 C184 205 212 214 214 240 Z" fill="${col}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;

// A small gold winged emblem (badge / pin).
const wings = (cx, cy) =>
  `<g transform="translate(${cx} ${cy})" stroke="${S}" stroke-width="1">` +
  `<path d="M-3 0 C-12 -5 -22 -4 -30 -1 C-22 3 -12 3 -3 1 Z" fill="${GOLD}"/>` +
  `<path d="M3 0 C12 -5 22 -4 30 -1 C22 3 12 3 3 1 Z" fill="${GOLD}"/>` +
  `<circle cx="0" cy="-1" r="4" fill="${GOLD}"/>` +
  `</g>`;

// A row of fuzzy fur puffs (cap trim / collar).
const furRow = (xs, y, r, col) =>
  `<g fill="${col}" stroke="${S}" stroke-width="1.5">${xs.map((x) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;

// Vintage leather flying cap: dome + ear flaps + a fur brow trim. Hides hair.
const aviatorCap = (c, fur) =>
  `<path d="M50 104 C48 58 82 40 120 40 C158 40 192 58 190 104 C190 104 170 98 120 98 C70 98 50 104 50 104 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<path d="M52 96 C40 100 40 132 54 152 C68 160 80 150 78 132 C66 128 58 112 60 100 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<path d="M188 96 C200 100 200 132 186 152 C172 160 160 150 162 132 C174 128 182 112 180 100 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<path d="M120 42 V96" stroke="${S}" stroke-width="1.5" opacity="0.3"/>` +
  `<path d="M50 96 C70 90 170 90 190 96 L190 106 C170 100 70 100 50 106 Z" fill="${fur}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
  furRow([56, 70, 84, 98, 112, 126, 140, 154, 168, 182], 98, 5, fur) +
  `<path d="M60 150 q6 12 2 22" stroke="${c}" stroke-width="4" fill="none" stroke-linecap="round"/>`;

// Modern captain's peaked cap: black peak, colored crown, dark band, gold wings.
const peakedCap = (col) =>
  `<path d="M44 100 Q120 90 196 100 Q190 112 120 112 Q50 112 44 100 Z" fill="#20242b" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<path d="M58 92 C58 56 86 44 120 44 C154 44 182 56 182 92 C150 82 90 82 58 92 Z" fill="${col}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<rect x="60" y="80" width="120" height="14" fill="#161a20"/>` +
  `<rect x="60" y="80" width="120" height="14" fill="none" stroke="${S}" stroke-width="1.5" opacity="0.5"/>` +
  wings(120, 87);

// Headwear. `c` is the leather tone for aviator variants (peaked caps ignore it).
const CAP = [
  () => '',
  () => '',
  (c) => aviatorCap(c, '#d9cbb0'),
  (c) => aviatorCap(c, '#b9ab90'),
  () => peakedCap('#26324a'),
  () => peakedCap('#20242b'),
  (c) => aviatorCap(c, '#cfc3a6'),
];
const CAP_TYPE = ['none', 'none', 'aviator', 'aviator', 'peaked', 'peaked', 'aviator'];

// Round aviator goggles worn over the eyes (suppresses eyes). `rim` leather.
const gogglesOver = (rim, tint) =>
  `<g stroke="${S}" stroke-width="3">` +
  `<path d="M62 122 C56 120 52 122 48 128" fill="none" stroke="${rim}" stroke-width="5"/>` +
  `<path d="M178 122 C184 120 188 122 192 128" fill="none" stroke="${rim}" stroke-width="5"/>` +
  `<circle cx="98" cy="126" r="15" fill="${tint}" stroke="${rim}" stroke-width="4"/>` +
  `<circle cx="142" cy="126" r="15" fill="${tint}" stroke="${rim}" stroke-width="4"/>` +
  `<circle cx="98" cy="126" r="15" fill="none" stroke="${S}" stroke-width="2"/>` +
  `<circle cx="142" cy="126" r="15" fill="none" stroke="${S}" stroke-width="2"/>` +
  `<path d="M113 126 h14" stroke="${rim}" stroke-width="5"/>` +
  `<path d="M90 120 q6 -3 10 0 M134 120 q6 -3 10 0" stroke="#ffffff" stroke-width="2.5" fill="none" opacity="0.6"/>` +
  `</g>`;

// Goggles pushed up onto the brow / cap (eyes stay visible). `rim` leather.
const gogglesUp = (rim) =>
  `<g stroke="${S}" stroke-width="2">` +
  `<path d="M58 92 h124" stroke="${rim}" stroke-width="6" stroke-linecap="round"/>` +
  `<circle cx="100" cy="92" r="13" fill="#a9d4e6" stroke="${rim}" stroke-width="4"/>` +
  `<circle cx="140" cy="92" r="13" fill="#a9d4e6" stroke="${rim}" stroke-width="4"/>` +
  `<circle cx="100" cy="92" r="13" fill="none" stroke="${S}" stroke-width="1.8"/>` +
  `<circle cx="140" cy="92" r="13" fill="none" stroke="${S}" stroke-width="1.8"/>` +
  `<path d="M113 92 h14" stroke="${rim}" stroke-width="4"/>` +
  `</g>`;

// Aviator teardrop sunglasses over the eyes (suppresses eyes).
const sunglasses = () =>
  `<g stroke="${S}" stroke-width="2.5">` +
  `<path d="M78 116 h84" stroke="#2b2f36" stroke-width="3" stroke-linecap="round"/>` +
  `<path d="M80 117 Q80 141 100 141 Q119 141 117 119 Z" fill="#2a2f36" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
  `<path d="M160 117 Q160 141 140 141 Q121 141 123 119 Z" fill="#2a2f36" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
  `<path d="M117 121 q3 -3 6 0" fill="none" stroke="#2b2f36" stroke-width="2.5"/>` +
  `<path d="M80 119 l-12 -3 M160 119 l12 -3" stroke="#2b2f36" stroke-width="3" stroke-linecap="round"/>` +
  `<path d="M86 126 q5 6 11 5" stroke="#6b7c88" stroke-width="2" fill="none" opacity="0.6"/>` +
  `</g>`;

// Eyewear. Indices 2, 3 and 5 sit over the eyes (they suppress the eye render);
// index 4 is pushed up on the brow. `c` is the leather rim tone.
const EYEWEAR = [
  () => '',
  () => '',
  (c) => gogglesOver(c, '#a9d4e6'),
  (c) => gogglesOver(c, '#3a4a52'),
  (c) => gogglesUp(c),
  () => sunglasses(),
];
const EYEWEAR_OVER = [false, false, true, true, false, true];

// Neck garments: white scarves, bomber fur collars, uniform jackets.
const COLLAR = [
  // knotted white silk scarf over a tan flight suit
  () =>
    shoulders('#8a7a5c') +
    `<path d="M92 202 C90 220 100 234 120 234 C140 234 150 220 148 202 C144 214 134 220 120 220 C106 220 96 214 92 202 Z" fill="#f4f4f4" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M120 220 L110 240 L126 240 L134 224 Z" fill="#eaeaea" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M104 210 q16 8 32 0" fill="none" stroke="${S}" stroke-width="1.5" opacity="0.3"/>`,
  // white scarf flowing to one side
  () =>
    shoulders('#7c6c50') +
    `<path d="M94 202 C92 220 102 232 120 232 C138 232 148 220 146 202 C142 213 132 218 120 218 C108 218 98 213 94 202 Z" fill="#f4f4f4" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M100 214 C80 222 58 228 40 240 L64 240 C90 232 108 226 116 220 Z" fill="#efefef" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // brown bomber jacket with a cream fur collar
  () =>
    shoulders('#6e4a2c') +
    `<path d="M84 206 C84 226 100 238 120 238 C140 238 156 226 156 206 C150 216 138 222 120 222 C102 222 90 216 84 206 Z" fill="#d9c9a6" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    furRow([90, 102, 114, 126, 138, 150], 214, 6, '#d9c9a6') +
    `<path d="M120 222 V240" stroke="#3a2a20" stroke-width="3"/>`,
  // dark bomber fur collar with a white scarf peeking out
  () =>
    shoulders('#4a3526') +
    `<path d="M84 206 C84 226 100 238 120 238 C140 238 156 226 156 206 C150 216 138 222 120 222 C102 222 90 216 84 206 Z" fill="#b7a482" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    furRow([90, 102, 114, 126, 138, 150], 214, 6, '#b7a482') +
    `<path d="M108 220 L120 236 L132 220 Z" fill="#f4f4f4" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // navy uniform jacket, gold epaulettes + wings pin
  () =>
    shoulders('#26324a') +
    `<path d="M98 206 L120 240 L142 206 Z" fill="#1c2740" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<g fill="${GOLD}" stroke="${S}" stroke-width="1"><circle cx="112" cy="226" r="2.6"/><circle cx="128" cy="226" r="2.6"/><circle cx="114" cy="236" r="2.6"/><circle cx="126" cy="236" r="2.6"/></g>` +
    `<g fill="${GOLD}" stroke="${S}" stroke-width="2"><rect x="34" y="212" width="26" height="12" rx="3"/><rect x="180" y="212" width="26" height="12" rx="3"/></g>` +
    `<path d="M40 216 h14 M186 216 h14" stroke="#8a6d1e" stroke-width="1.5"/>` +
    wings(150, 214),
  // navy uniform with shirt, tie + wings badge
  () =>
    shoulders('#2b3550') +
    `<path d="M104 205 L120 232 L136 205 Z" fill="#ffffff" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<path d="M120 210 l-5 6 l5 22 l5 -22 Z" fill="#3a2a20" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    wings(150, 214),
];

// Tidy hair (shown when no cap). `c` is hair color.
const HAIR = [
  () => '',
  (c) => `<path d="M52 116 C52 72 84 46 120 46 C156 46 188 72 188 116 C188 100 172 90 150 92 C150 78 90 78 90 92 C68 90 52 100 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  (c) => `<path d="M52 120 C52 70 82 42 120 42 C160 42 188 70 188 116 C188 96 172 80 150 84 C150 64 118 62 108 74 C104 66 78 70 72 92 C60 96 52 106 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  (c) => `<path d="M52 118 C52 66 82 40 120 40 C158 40 188 66 188 118 C188 96 170 78 150 82 C150 62 96 62 90 82 C70 78 52 96 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  (c) => `<path d="M56 118 C56 72 84 46 120 46 C156 46 184 72 184 118 C184 104 172 92 150 92 C150 80 90 80 90 92 C68 92 56 104 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" opacity="0.95"/>`,
  (c) => `<path d="M52 116 C52 72 84 48 120 48 C156 48 188 72 188 116 C188 98 172 88 152 90 L128 92 L120 104 L112 92 L88 90 C68 88 52 98 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  (c) => `<path d="M50 120 C50 70 84 44 120 44 C156 44 190 70 190 120 C190 96 172 84 150 88 C150 70 90 70 90 88 C68 84 50 96 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M186 112 C204 122 204 152 190 172 L176 152 C186 140 184 124 176 114 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

const BROWS = [
  () => `<path d="M84 106 h26" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M130 106 h26" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  () => `<path d="M84 104 l26 5" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M156 104 l-26 5" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  () => `<path d="M84 108 q13 -7 26 -1" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M130 107 q13 -6 26 1" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  () => `<path d="M86 106 q12 -6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 106 q12 -6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M84 102 q13 -4 26 2" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M130 104 q13 -2 26 -2" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="7" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="7" stroke-linecap="round"/>`,
];

// Confident eyes.
const EYES = [
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="4.6" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="4.6" fill="${S}"/>`,
  () => `<path d="M88 126 q10 -5 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="126" r="3.6" fill="${S}"/><path d="M132 126 q10 -5 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="126" r="3.6" fill="${S}"/>`,
  () => `<ellipse cx="98" cy="126" rx="11" ry="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="101" cy="126" r="4.5" fill="${S}"/><ellipse cx="142" cy="126" rx="11" ry="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="145" cy="126" r="4.5" fill="${S}"/>`,
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="126" r="5" fill="${S}"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="126" r="5" fill="${S}"/>`,
  () => `<path d="M86 124 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="130" r="3" fill="${S}"/><path d="M130 124 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="130" r="3" fill="${S}"/>`,
  () => `<path d="M85 121 q13 -3 26 2" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><circle cx="98" cy="128" r="4" fill="${S}"/><path d="M129 121 q13 -3 26 2" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><circle cx="142" cy="128" r="4" fill="${S}"/>`,
  () => `<circle cx="98" cy="126" r="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="100" cy="126" r="4" fill="${S}"/><circle cx="142" cy="126" r="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="144" cy="126" r="4" fill="${S}"/>`,
];

const NOSE = [
  () => '',
  () => `<path d="M120 130 q-7 12 -4 17 q4 3 8 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<path d="M120 131 L120 145 q-5 3 -9 1" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<path d="M112 143 q8 6 16 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="120" cy="146" r="1.5" fill="${S}"/>`,
];

// Mustaches. `c` is the mustache color.
const MUSTACHE = [
  () => '',
  (c) => `<path d="M120 160 C108 152 96 154 90 165 C100 169 111 165 120 162 C129 165 140 169 150 165 C144 154 132 152 120 160 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  (c) => `<path d="M120 158 C104 148 86 150 82 164 C82 172 92 174 104 170 C110 168 116 165 120 164 C124 165 130 168 136 170 C148 174 158 172 158 164 C154 150 136 148 120 158 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  (c) => `<path d="M120 160 q-16 -6 -30 -2 q14 6 30 4 q16 2 30 -4 q-14 -4 -30 2 Z" fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  (c) => `<path d="M120 158 C110 154 98 156 92 162 C86 160 80 162 78 158 C82 168 92 168 100 166 C108 164 116 163 120 163 C124 163 132 164 140 166 C148 168 158 168 162 158 C160 162 154 160 148 162 C142 156 130 154 120 158 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  (c) => `<path d="M120 156 L92 166 Q88 168 92 170 Q106 168 120 163 Q134 168 148 170 Q152 168 148 166 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
];

const MOUTH = [
  () => `<path d="M104 165 Q120 176 136 165" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M106 167 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M104 164 Q120 162 136 164 Q132 178 120 178 Q108 178 104 164 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M114 163 v14 M126 163 v14" stroke="${S}" stroke-width="1.6"/>`,
  () => `<path d="M106 166 q14 6 28 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M104 166 Q120 172 136 166" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M108 164 Q120 158 132 164 Q120 172 108 164 Z" fill="#b0324a" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>`,
];

// Distant sky motifs behind the aviator (several none).
const BACK = [
  () => '',
  () => '',
  () => '',
  // drifting clouds
  () => `<g fill="#ffffff" opacity="0.7"><ellipse cx="44" cy="58" rx="22" ry="12"/><ellipse cx="66" cy="64" rx="16" ry="9"/><ellipse cx="198" cy="50" rx="20" ry="11"/><ellipse cx="178" cy="56" rx="14" ry="8"/></g>`,
  // low sun with rays
  () => `<circle cx="200" cy="42" r="24" fill="#ffd98a" opacity="0.55"/><g stroke="#ffd98a" stroke-width="3" stroke-linecap="round" opacity="0.45"><path d="M200 6 v10 M228 14 l-6 8 M236 42 h-10 M170 14 l6 8"/></g>`,
  // distant airplane with a contrail
  () => `<g opacity="0.5"><path d="M20 40 q40 -6 80 -2" stroke="#ffffff" stroke-width="3" fill="none" stroke-dasharray="2 6" stroke-linecap="round"/><path d="M96 34 l14 4 l-14 4 l4 -4 Z" fill="#5f6b74" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/></g>`,
  // birds on the horizon
  () => `<g fill="none" stroke="#5f6b74" stroke-width="3" stroke-linecap="round" opacity="0.55"><path d="M28 44 q9 -9 18 0 q9 -9 18 0"/><path d="M64 30 q6 -6 12 0 q6 -6 12 0"/><path d="M186 40 q7 -7 14 0 q7 -7 14 0"/></g>`,
];

const ACCESSORY = [
  () => '',
  () => '',
  // flight headset with a boom mic
  () =>
    `<path d="M50 130 C50 82 86 56 120 56 C154 56 190 82 190 130" fill="none" stroke="${S}" stroke-width="${W}"/>` +
    `<rect x="40" y="120" width="20" height="34" rx="8" fill="#2b2f36" stroke="${S}" stroke-width="${W}"/>` +
    `<rect x="180" y="120" width="20" height="34" rx="8" fill="#2b2f36" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M50 152 C58 178 92 188 110 182" fill="none" stroke="#2b2f36" stroke-width="4"/>` +
    `<ellipse cx="110" cy="182" rx="7" ry="5" fill="#3a3f45" stroke="${S}" stroke-width="2"/>`,
  // lanyard ID card
  () =>
    `<path d="M108 196 L118 220 M132 196 L122 220" stroke="#20303a" stroke-width="2.5" fill="none"/>` +
    `<rect x="112" y="220" width="18" height="20" rx="2" fill="#e9edf0" stroke="${S}" stroke-width="2.5"/>` +
    `<rect x="115" y="223" width="12" height="7" rx="1" fill="#7fa8c9"/>` +
    `<path d="M115 234 h12 M115 238 h9" stroke="#9aa4ac" stroke-width="1.5"/>`,
  // pocket compass
  () =>
    `<g transform="translate(210 210)">` +
    `<circle cx="0" cy="0" r="16" fill="#e9edf0" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="0" cy="0" r="16" fill="none" stroke="#c0392b" stroke-width="1" opacity="0.4"/>` +
    `<path d="M0 -9 L4 0 L0 9 L-4 0 Z" fill="#c0392b" stroke="${S}" stroke-width="1"/>` +
    `<circle cx="0" cy="0" r="2" fill="${S}"/>` +
    `</g>`,
  // small propeller accent
  () =>
    `<g transform="translate(206 206)" fill="#3a3f45" stroke="${S}" stroke-width="2">` +
    `<ellipse cx="0" cy="0" rx="4" ry="18" transform="rotate(25)"/>` +
    `<ellipse cx="0" cy="0" rx="4" ry="18" transform="rotate(-25)"/>` +
    `<circle cx="0" cy="0" r="4" fill="${GOLD}"/>` +
    `</g>`,
  // gold rank bars on the chest
  () =>
    `<g fill="${GOLD}" stroke="${S}" stroke-width="1"><rect x="150" y="214" width="22" height="4" rx="1"/><rect x="150" y="221" width="22" height="4" rx="1"/><rect x="150" y="228" width="22" height="4" rx="1"/></g>`,
];

const CATS = {
  bg: BG,
  skin: SKIN,
  hairColor: HAIRC,
  mustColor: MUSTC,
  capColor: LEATHER,
  backAccent: BACK,
  collar: COLLAR,
  cap: CAP,
  hair: HAIR,
  brows: BROWS,
  eyes: EYES,
  nose: NOSE,
  mustache: MUSTACHE,
  mouth: MOUTH,
  eyewear: EYEWEAR,
  accessory: ACCESSORY,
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
  const mustC = p('mustColor');
  const capC = p('capColor');
  const bg = normColor(options.backgroundColor) || p('bg');

  const ci = idx(seed, 'cap', CAP.length);
  const ei = idx(seed, 'eyewear', EYEWEAR.length);
  const capHidesHair = CAP_TYPE[ci] !== 'none';
  const eyeCovered = EYEWEAR_OVER[ei];

  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('backAccent')(),
    neck(skin),
    p('collar')(),
    ears(skin),
    head(skin),
    p('brows')(),
    eyeCovered ? '' : p('eyes')(),
    p('nose')(),
    p('mustache')(mustC),
    p('mouth')(),
    capHidesHair ? '' : p('hair')(hairc),
    CAP[ci](capC),
    EYEWEAR[ei](capC),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
