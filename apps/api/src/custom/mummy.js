/*!
 * "mummy" — seed-composed 2D avatar style. Ancient wrapped mummies.
 * All parts authored on one template (viewBox 0 0 240 240, face at cx=120)
 * so every combination fits: a bandage WRAP covers the head, weathered skin
 * shows through the gaps, and hollow/glowing eyes peer out. When a mummy is
 * fully wrapped the nose and mouth are hidden — only the eye gap shows.
 * Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('mummy');
const S = '#3a2f22';
const W = 4;

// Head silhouette shared by the skin and the full linen wrap.
const HEAD_D =
  'M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z';

// Weathered, desiccated, undead-tinged complexions that show through gaps.
const SKIN = [
  '#c9b79c', '#b8a488', '#a89a86', '#9ca295', '#8f9a86',
  '#b0a99a', '#7d7568', '#a3927a', '#8a8478', '#96a08c', '#c2b49a',
];
// Aged linen bandages — ivory, tan, beige, greyed, yellowed.
const BAND = [
  '#efe6d0', '#e6dcc0', '#dccfab', '#d2c4a0', '#c9bd9c',
  '#d8ccae', '#e2d8bd', '#cabf9d', '#bfb492', '#e8dfc6', '#d0c6a4',
];
// Tomb brown, dusty gold, sarcophagus teal, sand, crypt grey…
const BG = [
  '#3b2f24', '#2c231a', '#a3822f', '#8a6d24', '#1f4a4a',
  '#204a48', '#d9c48f', '#cbb676', '#3a3a3a', '#454545',
  '#7a4a30', '#2f4034', '#256a63', '#b58a35', '#5c4a34',
];

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="14" ry="19" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="14" ry="19" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="${HEAD_D}" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const linen = (c) =>
  `<path d="${HEAD_D}" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;

// A short wrapped neck stump behind the chin.
const neck = (skin, c) =>
  `<rect x="101" y="196" width="38" height="30" rx="9" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<path d="M101 208 h38 M101 218 h38" stroke="${c}" stroke-width="6" stroke-linecap="round"/>` +
  `<path d="M101 208 h38 M101 218 h38" stroke="#00000022" stroke-width="2" stroke-linecap="round"/>`;

// A horizontal linen seam (dark valley + faint highlight) spanning ±hx of cx=120.
const seamH = (y, hx) =>
  `<path d="M${120 - hx} ${y} Q120 ${y + 3} ${120 + hx} ${y}" fill="none" stroke="#00000022" stroke-width="2.5"/>` +
  `<path d="M${120 - hx} ${y - 2.5} Q120 ${y + 0.5} ${120 + hx} ${y - 2.5}" fill="none" stroke="#ffffff16" stroke-width="1.5"/>`;
const seamD = (x1, y1, x2, y2) =>
  `<path d="M${x1} ${y1} L${x2} ${y2}" stroke="#00000022" stroke-width="2.5" stroke-linecap="round"/>`;

// The eye slot cut into a full wrap — recessed skin the eyes sit in.
const eyeGap = (skin, y0, h) =>
  `<rect x="66" y="${y0}" width="108" height="${h}" rx="${h / 2}" fill="${skin}" stroke="${S}" stroke-width="3"/>` +
  `<path d="M72 ${y0 + 4} Q120 ${y0 - 1} 168 ${y0 + 4}" fill="none" stroke="#00000030" stroke-width="4"/>`;

// Trailing bandage ends that hang behind the head (drawn before it).
const trailBack = (c) =>
  `<path d="M60 150 Q48 190 56 232 L74 232 Q66 190 74 152 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
  `<path d="M180 150 Q192 190 184 232 L166 232 Q174 190 166 152 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
  `<path d="M60 172 h14 M58 196 h16 M180 172 h-14 M182 196 h-16" stroke="#00000022" stroke-width="2"/>`;

// A crown cap of linen covering the top of the head (partial wraps).
const crownCap = (c) =>
  `<path d="M50 118 C50 66 84 42 120 42 C156 42 190 66 190 118 C190 104 176 96 160 100 C150 92 90 92 80 100 C64 96 50 104 50 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
  seamH(64, 40) + seamH(78, 56) + seamH(92, 60);

// A wrap under the jaw/chin (partial wraps).
const chinWrap = (c) =>
  `<path d="M86 180 Q120 196 154 180 Q158 194 138 202 Q120 208 102 202 Q82 194 86 180 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<path d="M92 186 Q120 198 148 186" fill="none" stroke="#00000022" stroke-width="2"/>`;

// WRAP — each entry declares whether it fully covers the face (hiding
// nose+mouth), an optional behind-head layer, and the on-head fragment.
const WRAP = [
  // 0 fully wrapped, horizontal linen, single eye slot
  {
    full: true,
    front: (skin, c) =>
      linen(c) +
      seamH(58, 30) + seamH(70, 46) + seamH(84, 56) + seamH(98, 60) +
      eyeGap(skin, 112, 26) +
      seamH(150, 60) + seamH(164, 58) + seamH(178, 50) + seamH(192, 34),
  },
  // 1 criss-cross full wrap
  {
    full: true,
    front: (skin, c) =>
      linen(c) +
      seamD(74, 58, 150, 104) + seamD(96, 54, 168, 100) + seamD(64, 82, 118, 108) +
      seamD(166, 58, 90, 104) + seamD(144, 54, 72, 100) + seamD(176, 82, 122, 108) +
      eyeGap(skin, 112, 26) +
      seamD(70, 150, 150, 196) + seamD(96, 146, 170, 190) + seamD(64, 170, 120, 200) +
      seamD(170, 150, 90, 196) + seamD(144, 146, 70, 190) + seamD(176, 170, 120, 200),
  },
  // 2 tight wrap, narrow horizontal eye gap
  {
    full: true,
    front: (skin, c) =>
      linen(c) +
      seamH(56, 26) + seamH(66, 42) + seamH(76, 52) + seamH(86, 58) + seamH(96, 60) + seamH(106, 60) +
      eyeGap(skin, 116, 20) +
      seamH(146, 60) + seamH(156, 60) + seamH(166, 58) + seamH(176, 52) + seamH(186, 42) + seamH(196, 30),
  },
  // 3 diagonal wrap (all strips leaning one way)
  {
    full: true,
    front: (skin, c) =>
      linen(c) +
      seamD(66, 88, 150, 52) + seamD(64, 104, 130, 66) + seamD(90, 108, 168, 70) +
      eyeGap(skin, 112, 26) +
      seamD(64, 156, 168, 200) + seamD(62, 174, 150, 206) + seamD(90, 146, 176, 186) +
      seamD(66, 140, 130, 148),
  },
  // 4 loose trailing ends (full wrap with an unraveled strip)
  {
    full: true,
    back: (c) => trailBack(c),
    front: (skin, c) =>
      linen(c) +
      seamH(60, 32) + seamH(74, 48) + seamH(88, 58) + seamH(100, 60) +
      eyeGap(skin, 112, 26) +
      seamH(150, 60) + seamH(166, 56) + seamH(182, 46) +
      `<path d="M150 188 q18 12 14 34 q-2 10 -12 12 q9 -9 4 -22 q-5 -14 -18 -20 Z" fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
      `<path d="M150 196 q12 8 12 22" fill="none" stroke="#00000022" stroke-width="2"/>`,
  },
  // 5 half-wrapped: crown cap + chin wrap, face open
  {
    full: false,
    front: (skin, c) => crownCap(c) + chinWrap(c),
  },
  // 6 crown cap + a diagonal forehead sash (above the eyes)
  {
    full: false,
    front: (skin, c) =>
      crownCap(c) +
      `<path d="M60 96 L168 60 L174 74 L66 110 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
      `<path d="M64 100 L168 66" fill="none" stroke="#00000022" stroke-width="2"/>` +
      chinWrap(c),
  },
  // 7 loose trailing ends, partial (face open, wraps hang behind)
  {
    full: false,
    back: (c) => trailBack(c),
    front: (skin, c) => crownCap(c) + chinWrap(c),
  },
  // 8 criss-cross forehead binding (X over the brow) + chin wrap
  {
    full: false,
    front: (skin, c) =>
      crownCap(c) +
      `<path d="M66 66 L150 112 L142 118 L58 72 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
      `<path d="M174 66 L90 112 L98 118 L182 72 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
      chinWrap(c),
  },
];

// Faded brows (only shown when the face is not fully wrapped).
const BROWS = [
  () => '',
  () => `<path d="M88 108 q10 -3 20 -1" fill="none" stroke="#5a4a38" stroke-width="3" opacity="0.75" stroke-linecap="round"/><path d="M132 107 q10 -2 20 1" fill="none" stroke="#5a4a38" stroke-width="3" opacity="0.75" stroke-linecap="round"/>`,
  () => `<path d="M88 106 l20 4" stroke="#4a3a28" stroke-width="3.5" stroke-linecap="round"/><path d="M132 110 l20 -4" stroke="#4a3a28" stroke-width="3.5" stroke-linecap="round"/>`,
  () => `<path d="M88 108 h22" stroke="#4a3a28" stroke-width="3.5" stroke-linecap="round"/><path d="M130 108 h22" stroke="#4a3a28" stroke-width="3.5" stroke-linecap="round"/>`,
  () => `<path d="M88 110 q10 -5 20 -2" fill="none" stroke="#4a3a28" stroke-width="3.5" stroke-linecap="round"/><path d="M132 108 q10 3 20 2" fill="none" stroke="#4a3a28" stroke-width="3.5" stroke-linecap="round"/>`,
  () => `<g stroke="#5a4a38" stroke-width="2.5" opacity="0.7" stroke-linecap="round"><path d="M89 108 l7 -1 M99 107 l7 0 M109 108 l0 0"/><path d="M151 108 l-7 -1 M141 107 l-7 0"/></g>`,
];

// Eyes peering from the wrap gap — sunken, hollow, glowing.
const EYES = [
  // sunken hollow
  () => `<ellipse cx="98" cy="126" rx="10" ry="8" fill="#2a2118"/><ellipse cx="142" cy="126" rx="10" ry="8" fill="#2a2118"/><circle cx="99" cy="124" r="2.5" fill="#8a7a5e"/><circle cx="143" cy="124" r="2.5" fill="#8a7a5e"/>`,
  // glowing amber
  () => `<circle cx="98" cy="126" r="10" fill="#5a3a00" opacity="0.5"/><circle cx="98" cy="126" r="6" fill="#f0a92a"/><circle cx="98" cy="126" r="2" fill="#fff3d0"/><circle cx="142" cy="126" r="10" fill="#5a3a00" opacity="0.5"/><circle cx="142" cy="126" r="6" fill="#f0a92a"/><circle cx="142" cy="126" r="2" fill="#fff3d0"/>`,
  // glowing green
  () => `<circle cx="98" cy="126" r="10" fill="#0f3a10" opacity="0.55"/><circle cx="98" cy="126" r="6" fill="#7bd642"/><circle cx="98" cy="126" r="2" fill="#e8ffd0"/><circle cx="142" cy="126" r="10" fill="#0f3a10" opacity="0.55"/><circle cx="142" cy="126" r="6" fill="#7bd642"/><circle cx="142" cy="126" r="2" fill="#e8ffd0"/>`,
  // one-eye peek (left glows, right bound)
  () => `<circle cx="98" cy="126" r="10" fill="#5a3a00" opacity="0.5"/><circle cx="98" cy="126" r="6" fill="#f0a92a"/><circle cx="98" cy="126" r="2" fill="#fff3d0"/><path d="M132 126 h20" stroke="#2a2118" stroke-width="5" stroke-linecap="round"/>`,
  // narrowed slits with a glint
  () => `<path d="M88 126 q10 -3 20 0" fill="none" stroke="#2a2118" stroke-width="5" stroke-linecap="round"/><circle cx="98" cy="126" r="2" fill="#d9b56a"/><path d="M132 126 q10 -3 20 0" fill="none" stroke="#2a2118" stroke-width="5" stroke-linecap="round"/><circle cx="142" cy="126" r="2" fill="#d9b56a"/>`,
  // hollow voids (empty sockets)
  () => `<ellipse cx="98" cy="126" rx="9" ry="10" fill="#100c08" stroke="#3a2f22" stroke-width="2"/><ellipse cx="142" cy="126" rx="9" ry="10" fill="#100c08" stroke="#3a2f22" stroke-width="2"/>`,
  // pinpoint glow in deep sockets
  () => `<circle cx="98" cy="126" r="9" fill="#1a140e"/><circle cx="98" cy="126" r="2" fill="#ffd27a"/><circle cx="142" cy="126" r="9" fill="#1a140e"/><circle cx="142" cy="126" r="2" fill="#ffd27a"/>`,
  // one stitched shut, one narrowed glow
  () => `<path d="M88 126 h20" stroke="#2a2118" stroke-width="3" stroke-linecap="round"/><path d="M92 122 l4 8 M100 122 l4 8 M108 122 l3 8" stroke="#4a3a28" stroke-width="1.5"/><path d="M132 126 q10 -3 20 0" fill="none" stroke="#2a2118" stroke-width="5" stroke-linecap="round"/><circle cx="142" cy="126" r="2" fill="#d9b56a"/>`,
];

// Nose (only shown when the face is not fully wrapped).
const NOSE = [
  () => '',
  () => `<path d="M116 138 q4 4 8 0" fill="none" stroke="#00000030" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M114 140 L120 130 L126 140 Z" fill="#00000022"/>`,
  () => `<circle cx="115" cy="141" r="2" fill="#2a2118"/><circle cx="125" cy="141" r="2" fill="#2a2118"/>`,
  () => `<path d="M120 130 v12" stroke="#00000028" stroke-width="3" stroke-linecap="round"/>`,
];

// Mouth (only shown when the face is not fully wrapped).
const MOUTH = [
  // grim line
  () => `<path d="M104 168 q16 3 32 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // slight frown
  () => `<path d="M104 170 Q120 160 136 170" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // gritted / gnashed
  () => `<path d="M105 163 h30 v9 h-30 Z" fill="#e8dfc6" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M113 163 v9 M121 163 v9 M129 163 v9" stroke="${S}" stroke-width="1.5"/>`,
  // sewn shut
  () => `<path d="M104 166 h32" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M110 161 l4 10 M120 161 l0 10 M130 161 l-4 10" stroke="${S}" stroke-width="2" stroke-linecap="round"/>`,
  // open moan
  () => `<ellipse cx="120" cy="168" rx="9" ry="11" fill="#1a120c" stroke="${S}" stroke-width="3"/>`,
  // gnarled
  () => `<path d="M104 166 q8 7 16 0 q8 7 16 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

// Themed accessories — trailing linen, dust, tomb charms, stitches.
const ACCESSORY = [
  () => '',
  () => '',
  // an unraveling strip hanging loose from the jaw
  () => `<path d="M164 152 q16 22 8 46 q-3 11 -14 12 q11 -9 6 -22 q-5 -16 -16 -32 Z" fill="#e6dcc0" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M162 160 q12 10 10 26" fill="none" stroke="#00000022" stroke-width="2"/>`,
  // drifting dust motes
  () => `<g fill="#d9c48f" opacity="0.55"><circle cx="52" cy="70" r="2.2"/><circle cx="42" cy="104" r="1.6"/><circle cx="60" cy="150" r="2"/><circle cx="188" cy="66" r="2"/><circle cx="198" cy="108" r="1.6"/><circle cx="182" cy="150" r="2.2"/><circle cx="30" cy="140" r="1.4"/><circle cx="210" cy="140" r="1.4"/></g>`,
  // a scarab amulet on the brow
  () => `<g stroke="${S}" stroke-width="2" stroke-linejoin="round"><ellipse cx="120" cy="102" rx="8" ry="10" fill="#2a9d8f"/><path d="M120 92 q-6 -3 -10 2 M120 92 q6 -3 10 2" fill="none" stroke-width="2.5"/><path d="M112 100 l-8 -3 M112 106 l-8 3 M128 100 l8 -3 M128 106 l8 3" stroke-width="2"/><path d="M120 94 v16" stroke-width="1.5"/><circle cx="120" cy="98" r="2" fill="#e9d8a6"/></g>`,
  // an ancient gold trim band
  () => `<path d="M60 96 Q120 88 180 96 L180 106 Q120 98 60 106 Z" fill="#d4a72c" stroke="${S}" stroke-width="2" stroke-linejoin="round"/><path d="M120 92 l4 5 l-4 5 l-4 -5 Z" fill="#2a9d8f" stroke="${S}" stroke-width="1.5"/><g fill="#8a6d18">${[80, 100, 140, 160].map((x) => `<circle cx="${x}" cy="101" r="1.6"/>`).join('')}</g>`,
  // bandaged-jaw stitches
  () => `<g stroke="#4a3a28" stroke-width="2.5" stroke-linecap="round"><path d="M96 186 l5 9 M108 190 l5 9 M120 192 l5 9 M132 190 l5 9 M144 186 l5 9"/></g><path d="M92 190 Q120 202 148 190" fill="none" stroke="#4a3a28" stroke-width="1.5" opacity="0.6"/>`,
  // tomb-gold ear studs
  () => `<circle cx="55" cy="150" r="4" fill="#d4a72c" stroke="${S}" stroke-width="1.5"/><circle cx="185" cy="150" r="4" fill="#d4a72c" stroke="${S}" stroke-width="1.5"/>`,
];

const CATS = { bg: BG, skin: SKIN, bandage: BAND, wrap: WRAP, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = SKIN[idx(seed, 'skin', SKIN.length)];
  const band = BAND[idx(seed, 'bandage', BAND.length)];
  const bg = normColor(options.backgroundColor) || BG[idx(seed, 'bg', BG.length)];
  const wrap = WRAP[idx(seed, 'wrap', WRAP.length)];
  // A full wrap hides the nose and mouth; only the eye gap shows.
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    wrap.back ? wrap.back(band) : '',
    neck(skin, band),
    head(skin),
    ears(skin),
    wrap.front(skin, band),
    wrap.full ? '' : p('brows')(),
    p('eyes')(),
    wrap.full ? '' : p('nose')(),
    wrap.full ? '' : p('mouth')(),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
