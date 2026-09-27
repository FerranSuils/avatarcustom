/*!
 * "gladiator" — seed-composed 2D avatar style. Roman gladiators and legionaries:
 * a bronze galea helmet with a coloured transverse crest, cheek guards framing
 * the face and a riveted brow band, fierce set expressions, battle scars and
 * war-paint, and leather-lorica / red-cloak armour. Bareheaded seeds wear a
 * laurel wreath instead. All parts authored on one template (viewBox 0 0 240
 * 240, face at cx=120) so every combination fits. Add entries to any array to
 * add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('gladiator');
const S = '#111';
const W = 4;
const GOLD = '#d4af37';
const SILVER = '#cdd3d8';
const OLIVE = '#7a8a4a';
const SCARC = '#9c6b52';

// Bronze / tan / olive Mediterranean complexions.
const SKIN = ['#e8b98c', '#dca877', '#d1975a', '#caa17a', '#c68642', '#bf8f5a', '#b87a4b', '#a9744f', '#9c6b3f', '#8d5524', '#7a4a2b', '#6b4423'];
// Hair / beard tones — dark Mediterranean with some grey.
const HAIRC = ['#2b2b2b', '#1a1a1a', '#3a2a1a', '#4a3222', '#5b3a1e', '#6f4e37', '#7a4a24', '#503018', '#2a2018', '#3a2a20', '#8a8f98', '#b0b0b0'];
// Backgrounds: colosseum sand, terracotta, imperial red, bronze, stone, olive.
const BG = ['#e8d5a8', '#dcc38a', '#c9a24b', '#b5651d', '#c97f4a', '#a8432a', '#8b2f22', '#7d4b2a', '#6b6b63', '#8a8a80', '#9aa06a', '#6f7a45', '#b08d57'];
// Helmet dome metals.
const METAL = ['#c9863f', '#b0793a', '#a8895f', '#8f9aa2', '#c9a24b'];
// Crest / plume colours — red, gold, black, blue, white.
const CREST = ['#a8322a', '#c0392b', '#c9a24b', '#d4af37', '#1a1a1a', '#2e5c86', '#e8e8e8'];

// Every gladiator hair colour is a natural tone, so a beard inherits it; the
// guard keeps things safe if an off-palette colour is ever added.
const NATURAL = HAIRC;
const beardColor = (c) => (NATURAL.includes(c) ? c : '#3a2a20');

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const neck = (skin) =>
  `<path d="M105 192 h30 v24 h-30 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const shoulders = (col) =>
  `<path d="M26 240 C28 214 56 205 96 204 L112 220 Q120 224 128 220 L144 204 C184 205 212 214 214 240 Z" fill="${col}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;

// Faint arena motifs behind the character (mostly hidden by head/shoulders).
const BACK = [
  () => '',
  () => '',
  () => '',
  // stone columns flanking the frame
  () => `<g fill="#00000018"><rect x="8" y="52" width="18" height="170" rx="3"/><rect x="214" y="52" width="18" height="170" rx="3"/><rect x="4" y="48" width="26" height="8"/><rect x="210" y="48" width="26" height="8"/></g>`,
  // a row of arena arches
  () => `<g fill="none" stroke="#00000018" stroke-width="4">${[10, 58, 106, 154, 202].map((x) => `<path d="M${x} 60 v-16 a14 14 0 0 1 28 0 v16"/>`).join('')}</g>`,
  // crossed gladius blades
  () => `<g stroke="#0000001c" stroke-width="5" stroke-linecap="round"><path d="M44 40 L118 150 M196 40 L122 150"/></g>`,
  // a laurel sprig in the corner
  () => `<g fill="#00000016">${[0, 1, 2, 3].map((i) => `<ellipse cx="${30 + i * 12}" cy="${44 - i * 6}" rx="7" ry="3" transform="rotate(${-40 - i * 6} ${30 + i * 12} ${44 - i * 6})"/>`).join('')}</g>`,
];

const HAIR = [
  () => '',
  // short Roman crop
  (c) => `<path d="M52 116 C52 72 84 46 120 46 C156 46 188 72 188 116 C188 100 172 90 150 92 C150 78 90 78 90 92 C68 90 52 100 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // curled short crop with a fringe
  (c) => `<path d="M52 116 C52 66 84 42 120 42 C156 42 188 66 188 116 C188 116 180 118 172 112 C170 118 160 120 156 112 C154 118 144 120 140 112 C138 118 128 120 124 112 C122 118 112 120 108 112 C106 118 96 120 92 112 C90 118 80 120 76 112 C72 118 60 118 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // cropped with a widow's peak
  (c) => `<path d="M52 116 C52 72 84 48 120 48 C156 48 188 72 188 116 C188 98 172 88 152 90 L128 92 L120 104 L112 92 L88 90 C68 88 52 98 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // tousled waves
  (c) => `<path d="M50 120 L64 78 L82 104 L96 70 L116 100 L126 66 L146 102 L162 76 L178 106 L190 120 C190 82 160 44 120 44 C80 44 50 82 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // buzz
  (c) => `<path d="M56 118 C56 72 84 46 120 46 C156 46 184 72 184 118 C184 104 172 92 150 92 C150 80 90 80 90 92 C68 92 56 104 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" opacity="0.9"/>`,
];

const BROWS = [
  // angry V, inner ends driven low
  () => `<path d="M86 102 L110 110" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M154 102 L130 110" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // heavy flat bushy
  () => `<path d="M84 106 h28" stroke="${S}" stroke-width="7" stroke-linecap="round"/><path d="M128 106 h28" stroke="${S}" stroke-width="7" stroke-linecap="round"/>`,
  // furrowed scowl
  () => `<path d="M86 103 Q98 104 110 109" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M154 103 Q142 104 130 109" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // thick straight, set low
  () => `<path d="M85 108 h27" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M128 108 h27" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // one raised, defiant
  () => `<path d="M86 104 h24" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M130 98 q12 -4 24 0" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // angled, sharp
  () => `<path d="M84 104 l26 5" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M156 104 l-26 5" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

const EYES = [
  // intense, heavy upper lid
  () => `<path d="M84 122 q14 -6 28 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="127" r="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="4.5" fill="${S}"/><path d="M128 122 q14 -6 28 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="127" r="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="4.5" fill="${S}"/>`,
  // narrowed glare
  () => `<path d="M86 124 Q98 118 110 124 Q98 132 86 124 Z" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="125" r="4" fill="${S}"/><path d="M130 124 Q142 118 154 124 Q142 132 130 124 Z" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="141" cy="125" r="4" fill="${S}"/>`,
  // angry slits
  () => `<path d="M86 126 L110 122" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="127" r="3.5" fill="${S}"/><path d="M154 126 L130 122" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="140" cy="127" r="3.5" fill="${S}"/>`,
  // wide battle-glare
  () => `<circle cx="98" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="123" r="5" fill="${S}"/><circle cx="142" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="123" r="5" fill="${S}"/>`,
  // deep-set, shadowed
  () => `<path d="M85 121 q13 -3 26 2" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><circle cx="98" cy="128" r="4" fill="${S}"/><path d="M129 121 q13 -3 26 2" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><circle cx="142" cy="128" r="4" fill="${S}"/>`,
  // steady, unblinking
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="4.5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="4.5" fill="${S}"/>`,
  // one-eyed scowl
  () => `<path d="M86 126 q12 -3 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="127" r="3.5" fill="${S}"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="5" fill="${S}"/>`,
];

const NOSE = [
  () => '',
  // broad bridge
  () => `<path d="M120 132 q-7 12 -4 17 q4 4 8 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // crooked, once-broken
  () => `<path d="M118 130 l-6 10 l5 4 l-4 6 q6 4 12 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
  // wide with flared nostrils
  () => `<path d="M112 146 q8 6 16 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="113" cy="145" r="1.6" fill="${S}"/><circle cx="127" cy="145" r="1.6" fill="${S}"/>`,
  // straight aquiline
  () => `<path d="M120 128 L120 144 q-5 3 -9 1" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // hooked
  () => `<path d="M118 130 q9 8 6 16 q-2 5 -9 4" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
];

const MOUTH = [
  // grim, set line
  () => `<path d="M104 168 q16 4 32 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // hard scowl
  () => `<path d="M104 172 Q120 160 136 172" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // battle roar, teeth bared
  () => `<path d="M104 160 Q120 156 136 160 Q132 182 120 184 Q108 182 104 160 Z" fill="#7a2233" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M106 162 h28" stroke="#fff" stroke-width="4"/>`,
  // snarl with bared teeth
  () => `<path d="M106 166 Q120 170 134 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M112 165 v5 M122 166 v5" stroke="${S}" stroke-width="2"/>`,
  // faint grim smile
  () => `<path d="M106 166 Q120 176 134 166" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // pressed neutral
  () => `<path d="M106 168 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // clenched shout
  () => `<path d="M104 160 Q120 156 136 160 Q138 180 120 184 Q102 180 104 160 Z" fill="#5a1622" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M106 162 Q120 160 134 162 L132 168 Q120 166 108 168 Z" fill="#fff"/>`,
];

const BEARD = [
  () => '',
  () => '',
  // stubble
  () => `<path d="M70 150 C78 196 96 208 120 208 C144 208 162 196 170 150 C170 176 150 192 120 192 C90 192 70 176 70 150 Z" fill="#00000026"/>`,
  // short full beard
  (c) => `<path d="M66 148 C72 194 96 206 120 206 C144 206 168 194 174 148 C174 174 166 184 150 188 C150 174 90 174 90 188 C74 184 66 174 66 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // chin curtain along the jaw
  (c) => `<path d="M68 148 C72 190 92 204 120 204 C148 204 168 190 172 148 C172 162 164 170 152 172 C152 162 88 162 88 172 C76 170 68 162 68 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // mustache only (clears the mouth at y>=164)
  (c) => `<path d="M120 158 C108 150 96 152 92 163 C101 167 111 163 120 160 C129 163 139 167 148 163 C144 152 132 150 120 158 Z" fill="${c}" stroke="${S}" stroke-width="3"/>`,
  // goatee + mustache
  (c) => `<path d="M120 158 C110 152 100 154 96 162 C104 165 112 162 120 160 C128 162 136 165 144 162 C140 154 130 152 120 158 Z" fill="${c}" stroke="${S}" stroke-width="2.5"/><path d="M108 174 q12 5 24 0 q4 16 -12 30 q-16 -14 -12 -30 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

// War-paint and battle marks under the eyes / down the face.
const WARPAINT = [
  () => '',
  () => '',
  () => '',
  // red vertical stripes on the cheeks
  () => `<g fill="#8e2420" opacity="0.8"><rect x="86" y="140" width="6" height="30" rx="3"/><rect x="98" y="142" width="6" height="28" rx="3"/><rect x="136" y="142" width="6" height="28" rx="3"/><rect x="148" y="140" width="6" height="30" rx="3"/></g>`,
  // a black band across the eyes
  () => `<rect x="70" y="116" width="100" height="20" fill="#1c1c1c" opacity="0.7"/>`,
  // red slashes under the eyes
  () => `<g fill="#8e2420" opacity="0.8"><path d="M84 138 h28 l-4 8 h-20 Z"/><path d="M156 138 h-28 l4 8 h20 Z"/></g>`,
  // a single white stripe down the face
  () => `<rect x="116" y="98" width="8" height="70" rx="3" fill="#e8e8e8" opacity="0.75"/>`,
];

const SCAR = [
  () => '',
  () => '',
  () => '',
  // slash across the right cheek
  () => `<path d="M140 138 L156 168" stroke="${SCARC}" stroke-width="3" stroke-linecap="round"/><path d="M142 146 l6 -3 M147 156 l6 -3" stroke="${SCARC}" stroke-width="1.6" stroke-linecap="round"/>`,
  // scar over the left eye
  () => `<path d="M96 106 L100 148" stroke="${SCARC}" stroke-width="3" stroke-linecap="round"/><path d="M94 118 h12 M93 130 h14 M95 140 h11" stroke="${SCARC}" stroke-width="1.6"/>`,
  // cross-scar over the nose
  () => `<path d="M112 130 l16 10 M128 130 l-16 10" stroke="${SCARC}" stroke-width="2.5" stroke-linecap="round"/>`,
  // brow gash
  () => `<path d="M128 100 L132 122" stroke="${SCARC}" stroke-width="3" stroke-linecap="round"/>`,
];

// Laurel wreath — only worn by bareheaded seeds. Gold / silver / olive.
const leaf = (x, y, r, col) =>
  `<ellipse cx="${x}" cy="${y}" rx="7" ry="3.2" fill="${col}" stroke="${S}" stroke-width="1.2" transform="rotate(${r} ${x} ${y})"/>`;
const wreath = (col) => {
  const L = [[62, 116, 62], [66, 104, 56], [72, 92, 48], [80, 80, 38], [92, 70, 26], [106, 62, 14]];
  const R = [[178, 116, -62], [174, 104, -56], [168, 92, -48], [160, 80, -38], [148, 70, -26], [134, 62, -14]];
  let s = '';
  for (const [x, y, r] of L) s += leaf(x, y, r, col);
  for (const [x, y, r] of R) s += leaf(x, y, r, col);
  s += `<circle cx="120" cy="59" r="3" fill="${col}" stroke="${S}" stroke-width="1.2"/>`;
  return s;
};
const LAUREL = [
  () => '',
  () => wreath(GOLD),
  () => wreath(SILVER),
  () => wreath(OLIVE),
  () => wreath(GOLD),
];

// Helmet building blocks -------------------------------------------------------
const galeaBase = (m) =>
  `<path d="M56 96 C56 52 84 34 120 34 C156 34 184 52 184 96 C150 82 90 82 56 96 Z" fill="${m}" stroke="${S}" stroke-width="${W}"/>` +
  `<rect x="54" y="88" width="132" height="14" rx="3" fill="${m}" stroke="${S}" stroke-width="${W}"/>` +
  `<g fill="${S}"><circle cx="66" cy="95" r="2"/><circle cx="120" cy="95" r="2"/><circle cx="174" cy="95" r="2"/></g>` +
  `<path d="M56 100 C50 118 50 150 62 166 C74 158 74 120 70 102 Z" fill="${m}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<path d="M184 100 C190 118 190 150 178 166 C166 158 166 120 170 102 Z" fill="${m}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const crestBristles =
  `<g stroke="${S}" stroke-width="1.4" opacity="0.35" fill="none"><path d="M80 56 V42 M90 52 V36 M100 50 V32 M110 48 V30 M120 47 V28 M130 48 V30 M140 50 V32 M150 52 V36 M160 56 V42"/></g>`;
const crestTransverse = (c) =>
  `<path d="M72 60 Q120 14 168 60 Q120 46 72 60 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  crestBristles +
  `<rect x="112" y="52" width="16" height="10" rx="2" fill="${S}"/>`;
const plumeTall = (c) =>
  `<path d="M120 44 C112 44 110 28 114 14 C116 6 124 6 126 14 C130 28 128 44 120 44 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<rect x="114" y="40" width="12" height="8" rx="2" fill="${S}"/>` +
  `<path d="M120 42 V16" stroke="${S}" stroke-width="1.2" opacity="0.4"/>`;
const crestFin = (c) =>
  `<path d="M110 48 C96 24 106 8 124 8 C138 10 138 28 132 48 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<g stroke="${S}" stroke-width="1.4" opacity="0.35" fill="none"><path d="M116 44 C108 28 112 16 122 14"/><path d="M124 44 C120 28 124 16 130 16"/></g>`;
const thracian = (m, c) =>
  `<path d="M120 24 C152 28 174 58 178 98 C140 84 100 84 62 98 C66 58 88 28 120 24 Z" fill="${m}" stroke="${S}" stroke-width="${W}"/>` +
  `<rect x="54" y="90" width="132" height="14" rx="3" fill="${m}" stroke="${S}" stroke-width="${W}"/>` +
  `<path d="M58 100 C52 118 52 150 64 166 C76 158 76 120 72 102 Z" fill="${m}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<path d="M182 100 C188 118 188 150 176 166 C164 158 164 120 168 102 Z" fill="${m}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<path d="M120 26 C116 12 126 4 138 8 C150 12 148 30 134 34 C142 24 134 16 128 20 C124 22 122 24 122 28 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;

const HELMET = [
  () => '',
  () => '',
  // crested galea with a transverse crest — signature
  (m, c) => galeaBase(m) + crestTransverse(c),
  // tall-plumed galea
  (m, c) => galeaBase(m) + plumeTall(c),
  // plain legionary galea, crestless
  (m) => galeaBase(m) + `<path d="M120 34 V28" stroke="${S}" stroke-width="3"/><circle cx="120" cy="26" r="3" fill="${m}" stroke="${S}" stroke-width="2"/>`,
  // Murmillo curved fin-crest
  (m, c) => galeaBase(m) + crestFin(c),
  // Thracian pointed helm with a forward crest
  (m, c) => thracian(m, c),
  // Attic officer helm: transverse crest + nose guard
  (m, c) => galeaBase(m) + `<path d="M114 100 L114 142 Q120 148 126 142 L126 100 Z" fill="${m}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` + crestTransverse(c),
];

// Neck / shoulder armour.
const ARMOR = [
  // leather lorica segmentata with pauldron plates
  (sk) =>
    shoulders('#7a4a24') +
    `<g fill="none" stroke="${S}" stroke-width="2" opacity="0.5"><path d="M34 218 Q120 210 206 218"/><path d="M32 228 Q120 222 208 228"/></g>` +
    `<g fill="#5c3a21" stroke="${S}" stroke-width="1.5"><rect x="38" y="210" width="34" height="9" rx="3"/><rect x="168" y="210" width="34" height="9" rx="3"/></g>` +
    `<g fill="${GOLD}"><circle cx="46" cy="214" r="2"/><circle cx="64" cy="214" r="2"/><circle cx="176" cy="214" r="2"/><circle cx="194" cy="214" r="2"/></g>`,
  // red cloak with a round gold clasp at the throat
  (sk) =>
    shoulders('#a8322a') +
    `<path d="M110 214 C104 226 100 236 96 240 M130 214 C136 226 140 236 144 240" stroke="#8b2f22" stroke-width="2.5" fill="none"/>` +
    `<circle cx="120" cy="214" r="9" fill="${GOLD}" stroke="${S}" stroke-width="${W}"/>` +
    `<circle cx="120" cy="214" r="3" fill="#8b2f22"/>`,
  // muscled bronze cuirass
  (sk) =>
    shoulders('#b0793a') +
    `<g fill="none" stroke="${S}" stroke-width="2" opacity="0.5"><path d="M120 210 V240"/><path d="M100 216 Q110 226 100 240"/><path d="M140 216 Q130 226 140 240"/></g>` +
    `<g fill="${GOLD}" stroke="${S}" stroke-width="1"><circle cx="86" cy="214" r="3"/><circle cx="154" cy="214" r="3"/></g>`,
  // scale armour (lorica squamata)
  (sk) => {
    let scal = '';
    for (let y = 214; y <= 236; y += 8) {
      for (let x = 56; x <= 184; x += 12) scal += `<path d="M${x} ${y} a6 6 0 0 1 12 0"/>`;
    }
    return shoulders('#8f9aa2') + `<g fill="none" stroke="${S}" stroke-width="1.2" opacity="0.5">${scal}</g>`;
  },
  // bare shoulders crossed by a leather baldric
  (sk) =>
    shoulders(sk) +
    `<path d="M60 205 L176 240" stroke="#5c3a21" stroke-width="13" stroke-linecap="round"/>` +
    `<path d="M60 205 L176 240" stroke="#3a2a20" stroke-width="2" opacity="0.5"/>` +
    `<g fill="${GOLD}" stroke="${S}" stroke-width="1"><circle cx="96" cy="216" r="2.5"/><circle cx="130" cy="226" r="2.5"/></g>`,
  // dark tunic with big bronze pauldrons
  (sk) =>
    shoulders('#6b4423') +
    `<g fill="#b0793a" stroke="${S}" stroke-width="${W}"><path d="M26 240 C26 214 52 204 80 206 C86 220 84 234 82 240 Z"/><path d="M214 240 C214 214 188 204 160 206 C154 220 156 234 158 240 Z"/></g>` +
    `<g fill="${S}" opacity="0.4"><path d="M40 220 q18 -4 34 0" stroke="${S}" stroke-width="1.5" fill="none"/><path d="M166 220 q18 -4 34 0" stroke="${S}" stroke-width="1.5" fill="none"/></g>`,
];

const CATS = {
  bg: BG,
  skin: SKIN,
  hairColor: HAIRC,
  metal: METAL,
  crestColor: CREST,
  backAccent: BACK,
  armor: ARMOR,
  helmet: HELMET,
  hair: HAIR,
  laurel: LAUREL,
  warpaint: WARPAINT,
  beard: BEARD,
  brows: BROWS,
  eyes: EYES,
  nose: NOSE,
  mouth: MOUTH,
  scar: SCAR,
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
  const metal = p('metal');
  const crest = p('crestColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // A helmet hides the crown hair and the laurel; bareheaded seeds show both.
  const helmetFrag = p('helmet')(metal, crest);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('backAccent')(),
    neck(skin),
    p('armor')(skin),
    ears(skin),
    head(skin),
    p('warpaint')(),
    p('beard')(beardColor(hairc)),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(),
    p('scar')(),
    helmetFrag ? '' : p('hair')(hairc),
    helmetFrag ? '' : p('laurel')(),
    helmetFrag,
  ];
  return svgDoc(options.size, layers);
}
