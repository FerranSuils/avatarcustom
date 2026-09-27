/*!
 * "graduate" — seed-composed 2D avatar style. Graduation day: a mortarboard
 * cap with a tassel to one side, neat hair peeking out beneath, a gown collar
 * with a V-neck honor stole, and proud, happy faces. Authored on the shared
 * template (viewBox 0 0 240 240, face at cx=120) so every combination fits.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('graduate');
const S = '#111';
const W = 4;
const GOLD = '#e6c34a';

// Full range of skin tones.
const SKIN = ['#ffe0bd', '#ffd0a8', '#f1c27d', '#eab188', '#e0ac69', '#c68642', '#a56a3a', '#8d5524', '#6b4226', '#5c3a21', '#4a2f1e'];
// Neat hair, varied colours.
const HAIRC = ['#2b2b2b', '#3a2a20', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#c9a24a', '#8a8f98', '#e0e0e0'];
// Mortarboard mostly black, plus a few deep colours.
const CAPC = ['#1a1a1a', '#1a1a1a', '#22252b', '#1f2a44', '#3a1f2a', '#243b2a'];
// Tassel colours.
const TASSELC = ['#e6c34a', '#c0392b', '#2e6fdb', '#2e9e5b', '#7d3ac1', '#f0f0f0'];
// Honor-stole colours.
const STOLEC = ['#c0392b', '#1f4fa8', '#2e7d46', '#7d3ac1', '#e6b800', '#8a1538', '#e67e22', '#0f6e6e'];
// Gown colours.
const GOWNC = ['#1a1a1a', '#1f2a44', '#3a1220', '#22252b'];
// School-colour and celebratory backgrounds.
const BG = ['#22406b', '#7a1f2b', '#1f5f3a', '#2e5fbf', '#d4a017', '#f5efd8', '#dbe6f4', '#fce8b8', '#e2d6f0', '#d8ead8', '#f0dcdc', '#e3e7ee', '#243b6b'];

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const neck = (skin) =>
  `<path d="M104 188 L102 218 Q120 228 138 218 L136 188 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const shoulders = (skin) =>
  `<path d="M28 240 C32 214 58 206 120 206 C182 206 208 214 212 240 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// Graduation gown with a V-neck opening down the chest.
const gown = (c) =>
  `<path d="M18 240 L28 214 C34 208 46 206 58 208 L98 216 L120 240 L142 216 L182 208 C194 206 206 208 212 214 L222 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<path d="M98 216 L120 240 L142 216" fill="none" stroke="#ffffff" stroke-width="2" opacity="0.22"/>`;

// Neat hair; the cap covers the crown, so styles keep a low profile and let the
// sides and fringe show below the cap band (~y88+).
const HAIR = [
  // short neat
  (c) => `<path d="M58 116 C56 70 88 52 120 52 C152 52 184 70 182 116 C178 100 168 92 158 94 C158 80 82 80 82 94 C72 92 62 100 58 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // buzz
  (c) => `<path d="M60 108 C60 74 88 56 120 56 C152 56 180 74 180 108 C176 98 168 92 158 94 C158 84 82 84 82 94 C72 92 64 98 60 108 Z" fill="${c}" stroke="${S}" stroke-width="${W}" opacity="0.95"/>`,
  // bob to the jaw
  (c) => `<path d="M52 150 C50 90 60 60 120 50 C180 60 190 90 188 150 L170 150 C176 110 176 96 160 94 C160 80 80 80 80 94 C64 96 64 110 70 150 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // long side curtains
  (c) => `<path d="M50 200 C46 100 52 60 120 48 C188 60 194 100 190 200 L170 200 C180 120 178 100 160 94 C160 80 80 80 80 94 C62 100 60 120 70 200 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // curls at the sides
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M54 116 C52 72 88 54 120 54 C152 54 188 72 186 116 C182 102 172 96 162 96 C162 82 78 82 78 96 C68 96 58 102 54 116 Z"/><circle cx="60" cy="112" r="10"/><circle cx="180" cy="112" r="10"/><circle cx="70" cy="122" r="9"/><circle cx="170" cy="122" r="9"/></g>`,
  // side ponytails
  (c) => `<path d="M56 112 C54 70 88 54 120 54 C152 54 186 70 184 112 C180 98 170 92 160 94 C160 80 80 80 80 94 C70 92 60 98 56 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M52 108 C40 120 40 150 50 170 L64 150 C58 130 58 118 64 106 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M188 108 C200 120 200 150 190 170 L176 150 C182 130 182 118 176 106 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // curly side volume
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="58" cy="104" r="18"/><circle cx="182" cy="104" r="18"/><circle cx="66" cy="86" r="16"/><circle cx="174" cy="86" r="16"/><path d="M58 110 C56 76 88 60 120 60 C152 60 184 76 182 110 Z"/></g>`,
  // neat scalloped fringe
  (c) => `<path d="M56 112 C54 70 88 54 120 54 C152 54 186 70 184 112 C184 112 176 96 168 96 L164 100 L156 94 L148 100 L140 94 L132 100 L124 94 L116 100 L108 94 L100 100 L92 94 L84 100 L76 96 C68 96 58 100 56 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // side-part sleek
  (c) => `<path d="M56 112 C54 70 88 54 120 54 C152 54 186 70 184 112 C180 98 170 92 160 94 C160 78 120 74 104 86 C100 80 84 84 80 96 C70 94 60 100 56 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

// Neat brows in ink.
const BROWS = [
  // neutral soft
  () => `<path d="M86 106 q12 -5 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -4 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // flat
  () => `<path d="M86 107 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 107 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // raised, proud
  () => `<path d="M86 102 q12 -8 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 101 q12 -7 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // gentle curve
  () => `<path d="M86 104 q12 3 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 104 q12 3 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thin
  () => `<path d="M87 106 q11 -5 23 -1" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M130 105 q11 -4 23 1" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
];

const EYES = [
  // bright round with highlight
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="5" fill="${S}"/><circle cx="95" cy="123" r="1.8" fill="#fff"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="5" fill="${S}"/><circle cx="139" cy="123" r="1.8" fill="#fff"/>`,
  // wide
  () => `<circle cx="97" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="127" r="6" fill="${S}"/><circle cx="143" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="145" cy="127" r="6" fill="${S}"/>`,
  // happy closed (upward arcs)
  () => `<path d="M88 128 q10 -9 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 128 q10 -9 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // soft oval
  () => `<ellipse cx="98" cy="126" rx="11" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="4.5" fill="${S}"/><ellipse cx="142" cy="126" rx="11" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="4.5" fill="${S}"/>`,
  // sparkling (star highlight)
  () => `<circle cx="98" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="6" fill="${S}"/><circle cx="95" cy="123" r="2" fill="#fff"/><circle cx="142" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="6" fill="${S}"/><circle cx="139" cy="123" r="2" fill="#fff"/>`,
  // gentle small
  () => `<circle cx="98" cy="126" r="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="3.5" fill="${S}"/><circle cx="142" cy="126" r="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="3.5" fill="${S}"/>`,
  // happy wink
  () => `<path d="M88 127 q10 -9 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="5" fill="${S}"/>`,
];

const NOSE = [
  () => '',
  // soft line
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // dot
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  // small triangle
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // little curve
  () => `<path d="M114 140 q6 6 12 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // soft nostrils
  () => `<circle cx="114" cy="142" r="1.8" fill="${S}"/><circle cx="126" cy="142" r="1.8" fill="${S}"/>`,
];

const MOUTH = [
  // big proud smile
  () => `<path d="M100 162 Q120 184 140 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // open cheer
  () => `<path d="M102 160 Q120 154 138 160 Q134 182 120 186 Q106 182 102 160 Z" fill="#a03a44" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 161 Q120 158 136 161 L134 168 Q120 165 106 168 Z" fill="#fff"/>`,
  // toothy grin
  () => `<path d="M102 162 Q120 158 138 162 Q132 180 120 180 Q108 180 102 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M102 162 Q120 166 138 162" fill="none" stroke="${S}" stroke-width="2"/>`,
  // gentle smile
  () => `<path d="M106 164 Q120 174 134 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // wide laugh
  () => `<path d="M98 158 Q120 154 142 158 Q140 186 120 190 Q100 186 98 158 Z" fill="#a03a44" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 160 Q120 157 140 160 L138 167 Q120 164 102 167 Z" fill="#fff"/>`,
  // sweet with dimples
  () => `<path d="M104 166 Q120 178 136 166" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="102" cy="166" r="2" fill="${S}"/><circle cx="138" cy="166" r="2" fill="${S}"/>`,
  // joyful little o
  () => `<ellipse cx="120" cy="168" rx="7" ry="8" fill="#a03a44" stroke="${S}" stroke-width="4"/>`,
];

const GLASSES = [
  () => '',
  () => '',
  // round wire
  () => `<g fill="none" stroke="${S}" stroke-width="4"><circle cx="98" cy="126" r="16"/><circle cx="142" cy="126" r="16"/><path d="M114 126 h12"/><path d="M82 122 l-14 -3"/><path d="M158 122 l14 -3"/></g>`,
  // square
  () => `<g fill="none" stroke="${S}" stroke-width="4"><rect x="80" y="112" width="34" height="28" rx="5"/><rect x="126" y="112" width="34" height="28" rx="5"/><path d="M114 126 h12"/><path d="M80 120 l-14 -3"/><path d="M160 120 l14 -3"/></g>`,
  // thin modern
  () => `<g fill="none" stroke="${S}" stroke-width="3"><rect x="82" y="116" width="30" height="20" rx="9"/><rect x="128" y="116" width="30" height="20" rx="9"/><path d="M112 124 h16"/><path d="M82 120 l-14 -3"/><path d="M158 120 l14 -3"/></g>`,
];

const BLUSH = [
  () => '',
  () => '',
  () => `<ellipse cx="82" cy="150" rx="9" ry="5" fill="#ff9aa2" opacity="0.6"/><ellipse cx="158" cy="150" rx="9" ry="5" fill="#ff9aa2" opacity="0.6"/>`,
];

// V-neck honor stole: two front bands flanking the gown opening, joined by a
// yoke behind the neck.
const bandL = 'M96 206 L84 240 L98 240 L110 210 Z';
const bandR = 'M144 206 L156 240 L142 240 L130 210 Z';
const yoke = 'M96 206 Q120 216 144 206 L140 214 Q120 224 100 214 Z';
const stolePlain = (c) =>
  `<path d="${yoke}" fill="${c}" stroke="${S}" stroke-width="2.5"/><path d="${bandL}" fill="${c}" stroke="${S}" stroke-width="2.5"/><path d="${bandR}" fill="${c}" stroke="${S}" stroke-width="2.5"/>`;

const STOLE = [
  () => '',
  // plain
  (c) => stolePlain(c),
  // gold-trimmed
  (c) => stolePlain(c) + `<path d="M108 212 L98 240 M132 212 L142 240" stroke="${GOLD}" stroke-width="2"/>`,
  // with a medallion
  (c) => stolePlain(c) + `<circle cx="120" cy="222" r="7" fill="${GOLD}" stroke="${S}" stroke-width="2"/><circle cx="120" cy="222" r="3" fill="${S}"/>`,
  // wide hood collar
  (c) => stolePlain(c) + `<path d="M88 206 Q120 194 152 206 L152 214 Q120 204 88 214 Z" fill="${c}" stroke="${S}" stroke-width="2.5"/>`,
  // diagonal sash
  (c) => `<path d="M92 204 L150 240 L166 240 L108 200 Z" fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // dotted
  (c) => stolePlain(c) + `<g fill="#fff"><circle cx="102" cy="220" r="2"/><circle cx="98" cy="230" r="2"/><circle cx="138" cy="220" r="2"/><circle cx="142" cy="230" r="2"/></g>`,
  // fringed hem
  (c) => stolePlain(c) + `<g stroke="${GOLD}" stroke-width="2"><path d="M86 238 v6 M92 238 v6 M98 238 v6 M142 238 v6 M148 238 v6 M154 238 v6"/></g>`,
];

// Mortarboard pieces.
const capDome = (c) =>
  `<path d="M64 90 C64 60 90 50 120 50 C150 50 176 60 176 90 C150 82 90 82 64 90 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;
const capBoard = (c, d) =>
  `<path d="${d || 'M120 32 L202 58 L120 84 L38 58 Z'}" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const capButton = (c) =>
  `<circle cx="120" cy="58" r="4" fill="${c}" stroke="${S}" stroke-width="1.5"/>`;
const cordR = (tc) => `<path d="M120 58 L200 58 L199 108" fill="none" stroke="${tc}" stroke-width="3"/>`;
const tuftR = (tc) => `<circle cx="199" cy="108" r="4" fill="${tc}"/><path d="M194 109 v16 M199 110 v16 M204 109 v16" stroke="${tc}" stroke-width="3" stroke-linecap="round"/>`;
const cordL = (tc) => `<path d="M120 58 L40 58 L41 108" fill="none" stroke="${tc}" stroke-width="3"/>`;
const tuftL = (tc) => `<circle cx="41" cy="108" r="4" fill="${tc}"/><path d="M36 109 v16 M41 110 v16 M46 109 v16" stroke="${tc}" stroke-width="3" stroke-linecap="round"/>`;

const CAP = [
  // classic, tassel right
  (capc, tc) => capDome(capc) + capBoard(capc) + capButton(tc) + cordR(tc) + tuftR(tc),
  // classic, tassel left
  (capc, tc) => capDome(capc) + capBoard(capc) + capButton(tc) + cordL(tc) + tuftL(tc),
  // tilted
  (capc, tc) => capDome(capc) + `<g transform="rotate(-9 120 58)">` + capBoard(capc) + capButton(tc) + cordR(tc) + tuftR(tc) + `</g>`,
  // with a year button
  (capc, tc) => capDome(capc) + capBoard(capc) + `<circle cx="120" cy="58" r="5.5" fill="${GOLD}" stroke="${S}" stroke-width="1.5"/><circle cx="120" cy="58" r="2" fill="${S}"/>` + cordR(tc) + tuftR(tc),
  // colored top (board takes the tassel colour, cap stays dark)
  (capc, tc) => capDome(capc) + capBoard(tc) + capButton('#1a1a1a') + cordR('#1a1a1a') + tuftR('#1a1a1a'),
  // tassel draped forward
  (capc, tc) => capDome(capc) + capBoard(capc) + capButton(tc) + `<path d="M120 58 L120 108" fill="none" stroke="${tc}" stroke-width="3"/><circle cx="120" cy="110" r="4" fill="${tc}"/><path d="M115 111 v14 M120 112 v14 M125 111 v14" stroke="${tc}" stroke-width="3" stroke-linecap="round"/>`,
  // wide board
  (capc, tc) => capDome(capc) + capBoard(capc, 'M120 30 L214 58 L120 86 L26 58 Z') + capButton(tc) + cordR(tc) + tuftR(tc),
  // small board, tassel left
  (capc, tc) => capDome(capc) + capBoard(capc, 'M120 38 L190 58 L120 78 L50 58 Z') + capButton(tc) + cordL(tc) + tuftL(tc),
];

// Celebratory extras.
const ACCESSORY = [
  () => '',
  () => '',
  // diploma scroll at the shoulder
  () => `<g transform="translate(196 196) rotate(18)"><rect x="-6" y="-22" width="12" height="44" rx="6" fill="#f4ecd8" stroke="${S}" stroke-width="3"/><rect x="-9" y="-24" width="18" height="6" rx="3" fill="#f4ecd8" stroke="${S}" stroke-width="2"/><rect x="-9" y="18" width="18" height="6" rx="3" fill="#f4ecd8" stroke="${S}" stroke-width="2"/><path d="M-6 0 h12" stroke="#c0392b" stroke-width="4"/></g>`,
  // floating confetti dots
  () => `<g><circle cx="40" cy="40" r="4" fill="#c0392b"/><circle cx="70" cy="26" r="3" fill="#2e6fdb"/><circle cx="196" cy="36" r="4" fill="#2e9e5b"/><circle cx="212" cy="66" r="3" fill="#e6b800"/><circle cx="28" cy="78" r="3" fill="#7d3ac1"/><circle cx="206" cy="120" r="3" fill="#c0392b"/><circle cx="34" cy="120" r="3" fill="#2e6fdb"/><circle cx="52" cy="24" r="3" fill="#e6b800"/></g>`,
  // honor cords at the neck
  () => `<path d="M104 206 Q120 214 136 206" fill="none" stroke="${GOLD}" stroke-width="3"/><path d="M106 210 L100 240 M110 212 L106 240" stroke="${GOLD}" stroke-width="3" stroke-linecap="round"/><path d="M134 210 L140 240 M130 212 L134 240" stroke="${GOLD}" stroke-width="3" stroke-linecap="round"/>`,
  // confetti with stars
  () => `<g fill="#e6b800"><path d="M46 40 l2.5 6 l-5 0 Z M46 40 l-2.5 6 l5 0 Z"/><path d="M198 44 l2.5 6 l-5 0 Z M198 44 l-2.5 6 l5 0 Z"/></g><g><circle cx="66" cy="28" r="3" fill="#c0392b"/><circle cx="210" cy="78" r="3" fill="#2e6fdb"/><circle cx="30" cy="86" r="3" fill="#2e9e5b"/><circle cx="216" cy="120" r="3" fill="#7d3ac1"/></g>`,
];

const CATS = {
  bg: BG, skin: SKIN, hairColor: HAIRC, capColor: CAPC, tasselColor: TASSELC,
  stoleColor: STOLEC, gownColor: GOWNC,
  stole: STOLE, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH,
  glasses: GLASSES, blush: BLUSH, hair: HAIR, cap: CAP, accessory: ACCESSORY,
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
  const capc = p('capColor');
  const tasselc = p('tasselColor');
  const stolec = p('stoleColor');
  const gownc = p('gownColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // back-to-front: body, gown & stole, face, hair, then the cap and extras.
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    shoulders(skin),
    neck(skin),
    head(skin),
    ears(skin),
    gown(gownc),
    p('stole')(stolec),
    p('blush')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(),
    p('hair')(hairc),
    p('glasses')(),
    p('cap')(capc, tasselc),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
