/*!
 * "surfer" — seed-composed 2D avatar style. Beach surfer dudes & gals: messy
 * sun-bleached hair, sunglasses worn over the eyes OR pushed up on the forehead,
 * a white zinc sunscreen stripe, puka-shell necklaces and a laid-back grin.
 * Authored on the shared template (viewBox 0 0 240 240, face at cx=120) so every
 * combination fits. Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('surfer');
const S = '#2a2018';
const W = 4;
const STREAK = '#f2e6b8';

const SKIN = ['#ffddb0', '#f6c592', '#eeb27b', '#e2a06a', '#d38c56', '#c07a43', '#a5623a', '#8d5524', '#6b4326', '#5c3a21', '#f3d3a3', '#e8b98c'];
const HAIRC = ['#f0dca0', '#e8cd82', '#dab75f', '#caa14a', '#c68e3a', '#a9722f', '#8a5a2b', '#6f4a28', '#4a3222', '#2b2b2b'];
const BG = ['#2ec4b6', '#1b9aaa', '#3fbfb0', '#66d9d1', '#7fc8f8', '#bfe6ff', '#5fbf77', '#a8e6cf', '#f4d19b', '#ecd9a0', '#ff8c42', '#ff9a76', '#ff6f61', '#40c9c9'];

// shared geometry — identical anchors to suils.js
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const neck = (skin) =>
  `<path d="M102 190 L102 214 Q120 224 138 214 L138 190 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const shoulders = (c) =>
  `<path d="M44 240 Q50 212 92 206 Q120 202 148 206 Q190 212 196 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;

// torso / shoulders — bare tan, wetsuits with zip, rashguards, tank
const COLLAR = [
  (skin) => shoulders(skin),
  (skin) => shoulders('#16213e') + `<path d="M120 208 v32" stroke="${S}" stroke-width="3"/><rect x="115" y="210" width="10" height="12" rx="2" fill="#d7dbe0" stroke="${S}" stroke-width="2"/>`,
  (skin) => shoulders('#1a1a1a') + `<path d="M120 208 v32" stroke="#555" stroke-width="3"/><rect x="115" y="210" width="10" height="12" rx="2" fill="#e0e0e0" stroke="${S}" stroke-width="2"/>`,
  (skin) => shoulders('#e0563b'),
  (skin) => shoulders('#2e86de'),
  (skin) => shoulders('#f4a83a') + `<path d="M96 210 v30 M144 210 v30" stroke="${S}" stroke-width="3" opacity="0.5"/>`,
];

// puka-shell / cord necklaces at the neck
const NECKLACE = [
  () => '',
  () => `<path d="M98 206 Q120 226 142 206" fill="none" stroke="#9c8a63" stroke-width="2"/><g fill="#f3ecd8" stroke="${S}" stroke-width="1.5">${[[100, 212], [108, 218], [116, 222], [124, 222], [132, 218], [140, 212]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4"/>`).join('')}</g>`,
  () => `<path d="M100 206 Q120 224 140 206" fill="none" stroke="#6b4a2a" stroke-width="2.5"/><path d="M114 216 L120 232 L126 216 Z" fill="#f3ecd8" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
  () => `<path d="M96 206 Q120 228 144 206" fill="none" stroke="#7a4a24" stroke-width="2"/><g fill="#a9722f" stroke="${S}" stroke-width="1.5">${[[100, 213], [110, 220], [120, 223], [130, 220], [140, 213]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.2"/>`).join('')}</g>`,
  () => `<path d="M104 206 Q120 220 136 206" fill="none" stroke="#c8b06a" stroke-width="2.5"/><path d="M120 214 q-7 2 -7 9 q7 5 14 0 q0 -7 -7 -9 Z" fill="#f0e6d0" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
  () => `<path d="M96 208 Q120 220 144 208" fill="none" stroke="#8a7a5a" stroke-width="3"/><g fill="#f5efe0" stroke="${S}" stroke-width="1.2">${[[104, 212], [120, 215], [136, 212]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="5" ry="3"/>`).join('')}</g>`,
];

// messy sun-bleached hair — index 0 is none
const HAIR = [
  () => '',
  // surfer shag (jagged layered ends) + streak
  (c) => `<path d="M50 122 C50 68 82 42 120 42 C158 42 190 68 190 122 C186 112 178 110 172 116 C168 106 158 112 154 120 C150 108 140 112 138 120 C132 108 122 112 120 118 C116 108 106 112 102 120 C98 108 88 112 86 120 C82 108 72 110 68 116 C62 110 54 112 50 122 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M92 62 Q120 50 150 64" fill="none" stroke="${STREAK}" stroke-width="5" stroke-linecap="round" opacity="0.55"/>`,
  // wet-swept-back (slicked, comb lines)
  (c) => `<path d="M54 116 C54 68 86 46 120 46 C154 46 186 68 186 116 C186 116 150 98 120 98 C90 98 54 116 54 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><g fill="none" stroke="${S}" stroke-width="2" opacity="0.45"><path d="M78 62 Q120 80 172 76"/><path d="M74 76 Q120 94 176 92"/></g>`,
  // center-part curtains (longer) + streak
  (c) => `<path d="M52 120 C50 70 84 44 120 44 C156 44 190 70 188 120 C182 98 172 92 164 96 C160 72 124 66 120 94 C116 66 80 72 76 96 C68 92 58 98 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 60 Q104 74 96 96" fill="none" stroke="${STREAK}" stroke-width="4" stroke-linecap="round" opacity="0.5"/>`,
  // messy wavy long (crown + long side locks) + streak
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M48 120 C48 70 82 42 120 42 C158 42 192 70 192 120 C192 98 174 84 152 88 C152 68 88 68 88 88 C66 84 48 98 48 120 Z"/><path d="M50 110 C42 150 46 184 54 204 C62 192 64 176 68 158 C60 140 56 122 58 110 Z"/><path d="M190 110 C198 150 194 184 186 204 C178 192 176 176 172 158 C180 140 184 122 182 110 Z"/></g><path d="M92 60 Q120 52 148 62" fill="none" stroke="${STREAK}" stroke-width="5" stroke-linecap="round" opacity="0.5"/>`,
  // buzz / short crop
  (c) => `<path d="M56 118 C56 72 84 46 120 46 C156 46 184 72 184 118 C184 104 172 92 150 92 C150 80 90 80 90 92 C68 92 56 104 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" opacity="0.92"/>`,
  // man-bun (swept back + rear bun)
  (c) => `<circle cx="120" cy="42" r="16" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M112 40 q8 4 16 0" fill="none" stroke="${S}" stroke-width="2" opacity="0.5"/><path d="M56 118 C56 76 86 50 120 50 C154 50 184 76 184 118 C184 102 170 94 150 96 C150 82 90 82 90 96 C70 94 56 102 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // top-knot
  (c) => `<circle cx="120" cy="30" r="13" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 30 L120 58" stroke="${S}" stroke-width="${W}"/><path d="M58 116 C58 74 86 48 120 48 C154 48 182 74 182 116 C182 98 168 88 150 90 C150 74 90 74 90 90 C72 88 58 98 58 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // mop / bowl (rounded front)
  (c) => `<path d="M52 118 C52 66 84 40 120 40 C156 40 188 66 188 118 C188 104 180 100 172 104 C168 92 156 96 150 106 C144 92 130 96 124 106 C118 92 104 96 98 106 C92 92 78 96 74 106 C66 100 56 104 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // long flow (parted, past shoulders) + streak
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M50 118 C50 68 84 42 120 42 C156 42 190 68 190 118 C186 96 176 90 166 94 C162 72 120 66 120 92 C120 66 78 72 74 94 C64 90 54 96 50 118 Z"/><path d="M52 112 C46 156 48 192 56 214 L74 210 C66 186 62 150 66 116 Z"/><path d="M188 112 C194 156 192 192 184 214 L166 210 C174 186 178 150 174 116 Z"/></g><path d="M120 58 Q108 78 100 104" fill="none" stroke="${STREAK}" stroke-width="4" stroke-linecap="round" opacity="0.45"/>`,
];

// relaxed / laid-back eyes
const EYES = [
  () => `<ellipse cx="98" cy="126" rx="11" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="129" r="4.5" fill="${S}"/><ellipse cx="142" cy="126" rx="11" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="129" r="4.5" fill="${S}"/>`,
  () => `<path d="M88 127 q10 -9 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 127 q10 -9 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M87 124 q11 6 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M90 130 q8 3 16 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><path d="M131 124 q11 6 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M134 130 q8 3 16 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  () => `<circle cx="98" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="127" r="5.5" fill="${S}"/><circle cx="142" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="127" r="5.5" fill="${S}"/>`,
  () => `<ellipse cx="98" cy="126" rx="11" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="104" cy="126" r="4.5" fill="${S}"/><ellipse cx="142" cy="126" rx="11" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="148" cy="126" r="4.5" fill="${S}"/>`,
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="5" fill="${S}"/>`,
  () => `<path d="M86 124 q12 -6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 124 q12 -6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="122" r="2.5" fill="${S}"/><circle cx="142" cy="122" r="2.5" fill="${S}"/>`,
  () => `<circle cx="98" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="6" fill="${S}"/><circle cx="95" cy="123" r="2" fill="#fff"/><circle cx="142" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="6" fill="${S}"/><circle cx="139" cy="123" r="2" fill="#fff"/>`,
];

const BROWS = [
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 104 q12 6 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 106 q12 -4 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  () => `<path d="M88 103 l22 4" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 107 l22 -4" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

const NOSE = [
  () => '',
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M120 133 q-5 11 -2 15 q4 3 7 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M118 148 q4 3 8 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
];

// white zinc sunscreen — none, nose stripe, nose + cheeks
const ZINC = [
  () => '',
  () => '',
  () => `<path d="M120 133 v18" stroke="#ffffff" stroke-width="9" stroke-linecap="round"/>`,
  () => `<path d="M120 133 v18" stroke="#ffffff" stroke-width="9" stroke-linecap="round"/><path d="M82 150 h18" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/><path d="M140 150 h18" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/>`,
];

// freckles + light stubble
const FACE = [
  () => '',
  () => '',
  () => `<g fill="#8d5524" opacity="0.5">${[[100, 150], [108, 154], [92, 154], [140, 150], [132, 154], [148, 154]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2"/>`).join('')}</g>`,
  () => `<path d="M70 150 C78 196 96 208 120 208 C144 208 162 196 170 150 C170 176 150 192 120 192 C90 192 70 176 70 150 Z" fill="#00000022"/>`,
  () => `<path d="M70 150 C78 196 96 208 120 208 C144 208 162 196 170 150 C170 176 150 192 120 192 C90 192 70 176 70 150 Z" fill="#00000022"/><g fill="#8d5524" opacity="0.5">${[[100, 150], [92, 154], [148, 154], [140, 150]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2"/>`).join('')}</g>`,
];

const MOUTH = [
  () => `<path d="M100 162 Q120 184 140 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M104 164 Q120 174 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M102 160 Q120 186 138 160 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M102 160 h36" stroke="${S}" stroke-width="4"/>`,
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="122" cy="174" rx="7" ry="8" fill="#e5738a" stroke="${S}" stroke-width="3"/>`,
  () => `<path d="M106 167 q14 4 28 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M106 166 q14 6 28 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M100 160 Q120 180 140 160 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 160 h40" stroke="${S}" stroke-width="4"/><path d="M120 160 v10" stroke="${S}" stroke-width="2"/>`,
  () => `<ellipse cx="120" cy="168" rx="8" ry="10" fill="#a83f4a" stroke="${S}" stroke-width="4"/>`,
];

// sunglasses — indices in GLASSES_OVER sit over the eyes; the rest are pushed up
const GLASSES = [
  () => '',
  () => `<g stroke="${S}" stroke-width="4"><path d="M80 120 q-2 22 20 22 q20 0 18 -22 q-19 -6 -38 0 Z" fill="#22303f" opacity="0.92"/><path d="M122 120 q-2 22 20 22 q20 0 18 -22 q-19 -6 -38 0 Z" fill="#22303f" opacity="0.92"/><path d="M118 122 h4" fill="none"/><path d="M80 118 l-14 -4" fill="none"/><path d="M160 118 l14 -4" fill="none"/></g>`,
  () => `<g stroke="${S}" stroke-width="4"><rect x="78" y="112" width="38" height="28" rx="6" fill="#161616"/><rect x="124" y="112" width="38" height="28" rx="6" fill="#161616"/><path d="M116 120 h8" fill="none"/><path d="M78 116 l-14 -3" fill="none"/><path d="M162 116 l14 -3" fill="none"/></g>`,
  () => `<g stroke="${S}" stroke-width="4"><circle cx="98" cy="126" r="17" fill="#242424"/><circle cx="142" cy="126" r="17" fill="#242424"/><path d="M115 126 h10" fill="none"/><path d="M81 122 l-14 -4" fill="none"/><path d="M159 122 l14 -4" fill="none"/></g>`,
  () => `<path d="M72 116 Q120 104 168 116 L166 132 Q120 144 74 132 Z" fill="#0e8a86" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M84 118 q12 -4 24 -2" fill="none" stroke="#bff3ef" stroke-width="3" stroke-linecap="round" opacity="0.7"/>`,
  () => `<g stroke="${S}" stroke-width="4"><rect x="80" y="68" width="34" height="22" rx="5" fill="#161616"/><rect x="126" y="68" width="34" height="22" rx="5" fill="#161616"/><path d="M114 76 h12" fill="none"/></g>`,
  () => `<g stroke="${S}" stroke-width="4"><path d="M80 74 q-2 18 18 18 q18 0 16 -18 q-17 -5 -34 0 Z" fill="#22303f"/><path d="M124 74 q-2 18 18 18 q18 0 16 -18 q-17 -5 -34 0 Z" fill="#22303f"/><path d="M114 78 h10" fill="none"/></g>`,
  () => `<g stroke="${S}" stroke-width="4"><circle cx="99" cy="80" r="13" fill="#242424"/><circle cx="141" cy="80" r="13" fill="#242424"/><path d="M112 80 h16" fill="none"/></g>`,
];
const GLASSES_OVER = new Set([1, 2, 3, 4]);

// bandana across the forehead over the hairline
const BAND = [
  () => '',
  () => '',
  () => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M52 96 C52 96 84 80 120 80 C156 80 188 96 188 96 L186 110 C186 110 156 94 120 94 C84 94 54 110 54 110 Z" fill="#e0563b"/><path d="M184 98 l22 -6 l-6 15 l15 4 l-17 6 Z" fill="#e0563b"/></g>`,
  () => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M52 96 C52 96 84 80 120 80 C156 80 188 96 188 96 L186 110 C186 110 156 94 120 94 C84 94 54 110 54 110 Z" fill="#2e86de"/></g><g fill="#eaf4ff">${[[74, 98], [96, 94], [120, 93], [144, 94], [166, 98]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4"/>`).join('')}</g>`,
];

// tropical flower tucked by the ear
const FLOWER = [
  () => '',
  () => '',
  () => `<g transform="translate(64 108)"><g fill="#ff5a5f" stroke="${S}" stroke-width="2">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-9" rx="6" ry="9" transform="rotate(${a})"/>`).join('')}</g><circle cx="0" cy="0" r="3.5" fill="#ffd23f"/></g>`,
  () => `<g transform="translate(176 108)"><g fill="#fff6e6" stroke="${S}" stroke-width="2">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-9" rx="6" ry="9" transform="rotate(${a})"/>`).join('')}</g><circle cx="0" cy="0" r="3.5" fill="#ffd23f"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, collar: COLLAR, necklace: NECKLACE, hair: HAIR, brows: BROWS, eyes: EYES, nose: NOSE, zinc: ZINC, face: FACE, mouth: MOUTH, glasses: GLASSES, band: BAND, flower: FLOWER };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // Sunglasses worn over the eyes replace the eye render; pushed-up ones coexist.
  const gi = idx(seed, 'glasses', GLASSES.length);
  const over = GLASSES_OVER.has(gi);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('collar')(skin),
    neck(skin),
    ears(skin),
    head(skin),
    p('necklace')(),
    p('brows')(),
    over ? '' : p('eyes')(),
    p('nose')(),
    p('zinc')(),
    p('face')(),
    p('mouth')(),
    p('hair')(hairc),
    p('band')(),
    GLASSES[gi](),
    p('flower')(),
  ];
  return svgDoc(options.size, layers);
}
