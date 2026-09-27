/*!
 * "ninja" — seed-composed 2D avatar style. Hooded shinobi faces: a cloth mask
 * covers the whole head and only the eyes show through a horizontal slit.
 * All parts authored on one template (viewBox 0 0 240 240, face at cx=120)
 * so every combination fits. Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('ninja');
const S = '#111';
const W = 4;

// Only skin visible is the strip around the eyes, so a small tonal range reads.
const SKIN = ['#ffdbb4', '#f1c9a5', '#eab188', '#c68642', '#8d5524', '#5c3a21', '#e8b98c', '#7a4a2b', '#d8a878', '#9c6b3f'];
// Cloth mask colors — muted, tactical, "cool and iconic".
const MASKC = ['#22252b', '#2f3542', '#1f2a44', '#3a1f1f', '#1f3a2a', '#4b5563', '#2b2b2b', '#3b2f2f', '#31304a', '#2a2a33', '#0f1b2d', '#3a2a1a'];
// Headband / hachimaki colors.
const BANDC = ['#c0392b', '#111827', '#1f3a5f', '#e5e7eb', '#1f6f4a', '#d4a017', '#8b1a1a', '#2e5fa3', '#6d28d9', '#0f766e'];
const BG = ['#e2e8f0', '#dbeafe', '#e0e7ff', '#ede9fe', '#f1f5f9', '#dcfce7', '#fee2e2', '#fef3c7', '#e0f2fe', '#f5f3ff', '#d1d5db', '#cbd5e1', '#e2e0f0', '#dde7ef'];

// The hood/mask silhouette. Used, filled with the mask color, as the head base.
const HEAD = 'M120 40 C170 40 188 82 188 126 C188 180 156 208 120 208 C84 208 52 180 52 126 C52 82 70 40 120 40 Z';
const maskBase = (c) => `<path d="${HEAD}" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;
// The eye slit: a skin-colored window drawn over the cloth, then framed.
const slit = (skin) =>
  `<rect x="60" y="100" width="120" height="46" rx="22" fill="${skin}"/>` +
  `<rect x="60" y="100" width="120" height="46" rx="22" fill="none" stroke="${S}" stroke-width="${W}"/>`;

const MASK = [
  // plain hood
  (c) => maskBase(c),
  // center forehead seam + chin fold
  (c) => maskBase(c) + `<path d="M120 40 L120 96" stroke="${S}" stroke-width="2.5" opacity="0.5"/><path d="M96 176 Q120 188 144 176" fill="none" stroke="${S}" stroke-width="2.5" opacity="0.5"/>`,
  // wrapped cheek folds
  (c) => maskBase(c) + `<path d="M64 150 Q90 168 120 170 Q150 168 176 150" fill="none" stroke="${S}" stroke-width="2.5" opacity="0.45"/><path d="M70 164 Q100 180 120 182 Q140 180 170 164" fill="none" stroke="${S}" stroke-width="2.5" opacity="0.4"/>`,
  // top-knot tie
  (c) => `<circle cx="120" cy="34" r="10" fill="${c}" stroke="${S}" stroke-width="${W}"/>` + maskBase(c) + `<path d="M112 46 Q120 56 128 46" fill="none" stroke="${S}" stroke-width="2.5" opacity="0.5"/>`,
  // side cloth tail
  (c) => maskBase(c) + `<path d="M54 120 Q40 142 46 170 L60 150 Q55 134 62 122 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // forehead wrap line
  (c) => maskBase(c) + `<path d="M60 92 Q120 84 180 92" fill="none" stroke="${S}" stroke-width="2.5" opacity="0.5"/>`,
  // double vertical crown seams
  (c) => maskBase(c) + `<path d="M104 44 L104 96 M136 44 L136 96" stroke="${S}" stroke-width="2" opacity="0.4"/>`,
  // twin side cloth tails
  (c) => maskBase(c) + `<path d="M54 120 Q40 142 46 170 L60 150 Q55 134 62 122 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M186 120 Q200 142 194 170 L180 150 Q185 134 178 122 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // pointed hood peak
  (c) => `<path d="M120 26 L107 46 L133 46 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` + maskBase(c) + `<path d="M62 96 Q120 88 178 96" fill="none" stroke="${S}" stroke-width="2.5" opacity="0.45"/>`,
  // stitched chin seam with a knot
  (c) => maskBase(c) + `<path d="M120 150 L120 204" stroke="${S}" stroke-width="2.5" opacity="0.4" stroke-dasharray="4 4"/><circle cx="120" cy="196" r="5" fill="${c}" stroke="${S}" stroke-width="3"/>`,
  // low cheek cross-wraps
  (c) => maskBase(c) + `<path d="M70 152 Q120 172 170 152" fill="none" stroke="${S}" stroke-width="2.5" opacity="0.4"/><path d="M78 166 Q120 184 162 166" fill="none" stroke="${S}" stroke-width="2.5" opacity="0.35"/>`,
];

const EYES = [
  // sharp determined almonds, forward stare
  () => `<path d="M83 127 Q98 116 113 127 Q98 132 83 127 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="126" r="4.5" fill="${S}"/><path d="M127 127 Q142 116 157 127 Q142 132 127 127 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="140" cy="126" r="4.5" fill="${S}"/>`,
  // narrow focused slits
  () => `<path d="M84 126 q14 -4 28 0" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><circle cx="98" cy="125" r="3.5" fill="${S}"/><path d="M128 126 q14 -4 28 0" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><circle cx="142" cy="125" r="3.5" fill="${S}"/>`,
  // angry, lids angled toward the nose
  () => `<path d="M84 121 L113 130 Q100 135 88 133 Q83 129 84 121 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="103" cy="129" r="4" fill="${S}"/><path d="M156 121 L127 130 Q140 135 152 133 Q157 129 156 121 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="137" cy="129" r="4" fill="${S}"/>`,
  // round intense
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="5.5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="5.5" fill="${S}"/>`,
  // side glance
  () => `<ellipse cx="98" cy="126" rx="11" ry="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="92" cy="126" r="4.5" fill="${S}"/><ellipse cx="142" cy="126" rx="11" ry="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="136" cy="126" r="4.5" fill="${S}"/>`,
  // glowing crimson iris
  () => `<path d="M83 127 Q98 117 113 127 Q98 133 83 127 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="99" cy="126" r="5" fill="#c0392b"/><circle cx="99" cy="126" r="2" fill="${S}"/><path d="M127 127 Q142 117 157 127 Q142 133 127 127 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="141" cy="126" r="5" fill="#c0392b"/><circle cx="141" cy="126" r="2" fill="${S}"/>`,
  // aiming, one eye closed
  () => `<path d="M84 127 q14 6 28 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M127 127 Q142 116 157 127 Q142 132 127 127 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="141" cy="126" r="4.5" fill="${S}"/>`,
  // wide alert
  () => `<ellipse cx="98" cy="126" rx="10" ry="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="4.5" fill="${S}"/><ellipse cx="142" cy="126" rx="10" ry="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="4.5" fill="${S}"/>`,
  // calm half-lidded
  () => `<path d="M84 124 q14 5 28 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="128" r="3.5" fill="${S}"/><path d="M128 124 q14 5 28 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="128" r="3.5" fill="${S}"/>`,
  // fierce upturned almonds
  () => `<path d="M84 130 Q99 119 114 125 Q100 131 84 130 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="102" cy="126" r="4.5" fill="${S}"/><path d="M156 130 Q141 119 126 125 Q140 131 156 130 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="138" cy="126" r="4.5" fill="${S}"/>`,
  // golden hawk stare
  () => `<path d="M83 127 Q98 117 113 127 Q98 133 83 127 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="99" cy="126" r="5" fill="#d4a017"/><circle cx="99" cy="126" r="2" fill="${S}"/><path d="M127 127 Q142 117 157 127 Q142 133 127 127 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="141" cy="126" r="5" fill="#d4a017"/><circle cx="141" cy="126" r="2" fill="${S}"/>`,
  // eyes closed, meditating
  () => `<path d="M84 126 q14 7 28 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M128 126 q14 7 28 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M92 134 l-3 5 M120 136 l0 5 M148 134 l3 5" stroke="${S}" stroke-width="1.5" opacity="0.4" stroke-linecap="round"/>`,
  // wide surprised
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="4.5" fill="${S}"/><circle cx="95" cy="123" r="1.6" fill="#fff"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="4.5" fill="${S}"/><circle cx="139" cy="123" r="1.6" fill="#fff"/>`,
];

const BROWS = [
  () => '',
  () => '',
  // angled / determined
  () => `<path d="M84 105 L110 111" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><path d="M156 105 L130 111" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`,
  // flat serious
  () => `<path d="M84 108 h26" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><path d="M130 108 h26" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`,
  // thick bushy
  () => `<path d="M83 108 h28" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 108 h28" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // raised
  () => `<path d="M84 110 q13 -6 26 0" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><path d="M130 110 q13 -6 26 0" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`,
  // sharp angular
  () => `<path d="M84 104 L98 110 L110 106" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M156 104 L142 110 L130 106" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`,
  // thin high arch
  () => `<path d="M85 107 q12 -6 25 -2" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M130 105 q13 -4 25 2" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
];

const EYEACCENT = [
  () => '',
  () => '',
  // crimson war-paint under the eyes
  () => `<path d="M86 138 h22" stroke="#c0392b" stroke-width="4" stroke-linecap="round" opacity="0.85"/><path d="M132 138 h22" stroke="#c0392b" stroke-width="4" stroke-linecap="round" opacity="0.85"/>`,
  // subtle nose-bridge shadow
  () => `<path d="M120 117 L120 135" stroke="${S}" stroke-width="3" stroke-linecap="round" opacity="0.35"/>`,
  // blue war-paint stripes
  () => `<path d="M86 138 h22" stroke="#2e5fa3" stroke-width="4" stroke-linecap="round" opacity="0.8"/><path d="M132 138 h22" stroke="#2e5fa3" stroke-width="4" stroke-linecap="round" opacity="0.8"/>`,
  // scar over the right eye
  () => `<path d="M140 110 L146 150" stroke="#a2673f" stroke-width="3" stroke-linecap="round"/>`,
];

// Headband pieces: a curved strip, side knots, and an optional metal plate.
const bandStrip = (c) => `<path d="M54 90 Q120 78 186 90 L186 100 Q120 88 54 100 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;
const knotL = (c) => `<path d="M56 94 L34 84 L44 96 L30 106 L50 102 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const knotR = (c) => `<path d="M184 94 L206 84 L196 96 L210 106 L190 102 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const plate =
  `<rect x="102" y="76" width="36" height="20" rx="3" fill="#cfd3d8" stroke="${S}" stroke-width="3"/>` +
  `<path d="M108 86 h24" stroke="#8a9099" stroke-width="2"/>` +
  `<circle cx="106" cy="80" r="1.6" fill="#8a9099"/><circle cx="134" cy="80" r="1.6" fill="#8a9099"/><circle cx="106" cy="92" r="1.6" fill="#8a9099"/><circle cx="134" cy="92" r="1.6" fill="#8a9099"/>`;

const HEADBAND = [
  (c) => bandStrip(c) + knotL(c),
  (c) => bandStrip(c) + knotR(c),
  // knot with a long flowing tail
  (c) => bandStrip(c) + knotL(c) + `<path d="M38 100 Q28 122 34 146" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`,
  // forehead protector (metal plate)
  (c) => bandStrip(c) + plate + knotL(c),
  (c) => bandStrip(c) + plate + knotR(c),
  // stitched band
  (c) => bandStrip(c) + `<path d="M60 89 Q120 80 180 89" fill="none" stroke="${S}" stroke-width="2" opacity="0.4"/>` + knotL(c),
  // knots on both sides
  (c) => bandStrip(c) + knotL(c) + knotR(c),
  // metal plate with a flowing tail
  (c) => bandStrip(c) + plate + knotL(c) + `<path d="M38 100 Q28 122 34 146" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`,
  // double-wrapped band with a center jewel
  (c) => bandStrip(c) + `<path d="M56 100 Q120 90 184 100 L184 107 Q120 97 56 107 Z" fill="${c}" stroke="${S}" stroke-width="3"/>` + knotR(c) + `<circle cx="120" cy="94" r="4.5" fill="#d4a017" stroke="${S}" stroke-width="2"/>`,
];

const SCARF = [
  () => '',
  () => '',
  // red neck wrap with a hanging tail
  () => `<path d="M66 196 Q120 212 174 196 L182 222 Q120 238 58 222 Z" fill="#8b1a1a" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M150 214 L176 236 L150 230 Z" fill="#8b1a1a" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // dark wrap
  () => `<path d="M66 196 Q120 212 174 196 L182 222 Q120 238 58 222 Z" fill="#2f3542" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // tattered wrap
  () => `<path d="M64 198 Q120 214 176 198 L184 224 Q120 240 56 224 Z" fill="#31304a" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M92 226 l-4 12 M120 230 l0 12 M148 226 l4 12" stroke="${S}" stroke-width="2" opacity="0.4"/>`,
  // deep-green wrap
  () => `<path d="M66 196 Q120 212 174 196 L182 222 Q120 238 58 222 Z" fill="#1f6f4a" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // pale wrap with folds
  () => `<path d="M66 196 Q120 212 174 196 L182 222 Q120 238 58 222 Z" fill="#e5e7eb" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M80 214 q40 10 80 0" fill="none" stroke="${S}" stroke-width="1.5" opacity="0.4"/>`,
  // dark wrap with two hanging tails
  () => `<path d="M66 196 Q120 212 174 196 L182 222 Q120 238 58 222 Z" fill="#3b2f2f" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M150 214 L176 236 L150 230 Z M90 214 L64 236 L90 230 Z" fill="#3b2f2f" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
];

const BACKDROP = [
  () => '',
  () => '',
  () => '',
  // soft moon behind the shoulder
  () => `<circle cx="46" cy="50" r="22" fill="#00000010"/>`,
  // faint crimson sun disc
  () => `<circle cx="120" cy="118" r="94" fill="#c0392b" opacity="0.1"/>`,
  // scattered shuriken silhouettes
  () => `<g fill="#00000014"><path d="M204 40 l6 13 l13 6 l-13 6 l-6 13 l-6 -13 l-13 -6 l13 -6 Z"/><path d="M28 194 l5 11 l11 5 l-11 5 l-5 11 l-5 -11 l-11 -5 l11 -5 Z"/></g>`,
];

const EMBLEM = [
  () => '',
  () => '',
  () => '',
  // ring seal on the lower mask
  () => `<circle cx="120" cy="182" r="9" fill="none" stroke="#e5e7eb" stroke-width="2.5" opacity="0.65"/><path d="M120 175 v14 M113 182 h14" stroke="#e5e7eb" stroke-width="2" opacity="0.6"/>`,
  // triangle-trio crest
  () => `<path d="M120 172 l6 11 l-12 0 Z M107 187 l5 9 l-10 0 Z M133 187 l5 9 l-10 0 Z" fill="#c0392b" opacity="0.7"/>`,
  // gold diamond mon
  () => `<path d="M120 172 l8 11 l-8 11 l-8 -11 Z" fill="none" stroke="#d4a017" stroke-width="2.5" opacity="0.8"/>`,
];

const CATS = { bg: BG, skin: SKIN, maskColor: MASKC, bandColor: BANDC, backdrop: BACKDROP, mask: MASK, emblem: EMBLEM, brows: BROWS, eyes: EYES, eyeAccent: EYEACCENT, headband: HEADBAND, scarf: SCARF };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const maskc = p('maskColor');
  const bandc = p('bandColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // back-to-front: cloth head, then the skin slit, then eyes, then the band/scarf.
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('backdrop')(),
    p('mask')(maskc),
    p('emblem')(),
    slit(skin),
    p('brows')(),
    p('eyes')(),
    p('eyeAccent')(),
    p('headband')(bandc),
    p('scarf')(),
  ];
  return svgDoc(options.size, layers);
}
