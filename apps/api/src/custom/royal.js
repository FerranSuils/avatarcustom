/*!
 * "royal" — seed-composed 2D avatar style. Regal faces crowned with jewels.
 * All parts authored on one template (viewBox 0 0 240 240, face at cx=120)
 * so every combination fits. Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('royal');
const S = '#2a1e3d';
const W = 4;

// Jewel + metal accents reused across crowns, earrings and necklaces.
const GOLD = '#f2c14e';
const GOLDD = '#c99a2e';
const RUBY = '#c0392b';
const SAPPH = '#2e5cc9';
const EMER = '#27ae60';
const AMETH = '#9b59b6';
const PEARL = '#f5f2ea';
const LIP = '#bd4a5e';
const FUR = '#f4f1ea';

const SKIN = ['#ffdbb4', '#f8d3b0', '#eab188', '#c68642', '#8d5524', '#5c3a21', '#fcece2', '#e8b98c', '#7a4a2b'];
const HAIRC = ['#2b2b2b', '#4a3222', '#6f4e37', '#a85a2a', '#caa14a', '#e6c878', '#e8e8e8', '#8d6a9f', '#3a3a4a', '#b34a3a'];
const BG = ['#4b2e83', '#3b2a6d', '#2c3e8c', '#1f3a93', '#6a2c8f', '#7b3fa0', '#283593', '#4a2c6a', '#8a6d1b', '#5c3a2e', '#2e4a7a', '#5a2a4a'];
const METAL = [GOLD, '#d8dbe6', GOLD, '#e8c86a'];

const ears = (skin) =>
  `<ellipse cx="55" cy="134" rx="13" ry="18" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="134" rx="13" ry="18" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C174 44 188 90 188 128 C188 176 156 206 120 206 C84 206 52 176 52 128 C52 90 66 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// Fur-trimmed royal collar. `robe` sets the mantle color; `spots` adds ermine.
const collarBase = (robe, spots) =>
  `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">` +
  `<path d="M28 240 L28 210 C28 194 74 186 120 186 C166 186 212 194 212 210 L212 240 Z" fill="${robe}"/>` +
  `<path d="M120 186 C152 186 178 192 192 202 C176 210 150 214 120 214 C90 214 64 210 48 202 C62 192 88 186 120 186 Z" fill="${FUR}"/>` +
  `<path d="M120 214 L111 232 L120 240 L129 232 Z" fill="${FUR}"/>` +
  `<g stroke="${S}" stroke-width="1.5" stroke-linecap="round">` +
  [72, 96, 120, 144, 168].map((x) => `<path d="M${x} 197 v9"/>`).join('') +
  `</g>` +
  (spots
    ? `<g fill="${S}">${[[80, 201], [104, 198], [136, 198], [160, 201]].map(([x, y]) => `<path d="M${x} ${y} l3 -6 l3 6 l-3 3 Z"/>`).join('')}</g>`
    : '') +
  `</g>`;

const COLLAR = [
  () => '',
  () => collarBase('#5b2a8c', false),
  () => collarBase('#26418f', true),
  () => collarBase('#8e1b2e', true),
  () => collarBase('#1f7a4d', false),
];

const HAIR = [
  () => '',
  // swept elegant
  (c) => `<path d="M52 118 C52 68 84 42 120 42 C158 42 190 70 188 118 C186 96 168 82 150 86 C150 66 92 66 88 88 C68 84 52 98 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // long flowing (side locks to the shoulders)
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M48 120 C48 66 84 40 120 40 C156 40 192 66 192 120 C192 98 174 84 152 88 C152 66 88 66 88 88 C66 84 48 98 48 120 Z"/><path d="M50 110 C42 150 44 184 54 206 C62 196 64 180 66 160 C60 142 54 126 58 112 Z"/><path d="M190 110 C198 150 196 184 186 206 C178 196 176 180 174 160 C180 142 186 126 182 112 Z"/></g>`,
  // updo with high bun
  (c) => `<circle cx="120" cy="34" r="16" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M56 116 C56 70 86 46 120 46 C154 46 184 70 184 116 C184 98 168 86 150 88 C150 72 90 72 90 88 C72 86 56 98 56 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // short refined
  (c) => `<path d="M56 116 C56 70 86 46 120 46 C154 46 184 70 184 116 C178 104 168 98 158 100 C154 86 132 80 120 82 C108 80 90 86 84 100 C74 98 62 104 56 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // wavy shoulder length
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M50 120 C50 68 84 42 120 42 C156 42 190 68 190 120 C190 98 172 84 152 88 C152 66 88 66 88 88 C68 84 50 98 50 120 Z"/><path d="M52 116 C48 150 54 178 62 196 C66 186 64 172 70 158 C64 144 58 128 60 116 Z"/><path d="M188 116 C192 150 186 178 178 196 C174 186 176 172 170 158 C176 144 182 128 180 116 Z"/></g>`,
];

const BROWS = [
  () => `<path d="M86 106 q12 -6 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -5 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 107 q12 -4 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 107 q12 -4 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // high regal arch
  () => `<path d="M86 104 q12 -9 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 103 q12 -8 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // angled noble
  () => `<path d="M88 103 l22 4" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 107 l22 -4" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // soft thin
  () => `<path d="M87 107 q11 -3 22 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M131 107 q11 -3 22 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
];

const EYES = [
  // refined almond
  () => `<path d="M86 126 Q98 116 110 126 Q98 133 86 126 Z" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="4.5" fill="${S}"/><path d="M130 126 Q142 116 154 126 Q142 133 130 126 Z" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="4.5" fill="${S}"/>`,
  // serene calm
  () => `<path d="M88 125 Q98 131 108 125" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 125 Q142 131 152 125" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // confident with liner flick
  () => `<g fill="#fff" stroke="${S}" stroke-width="3"><ellipse cx="98" cy="126" rx="12" ry="8"/><ellipse cx="142" cy="126" rx="12" ry="8"/></g><circle cx="98" cy="126" r="4" fill="${S}"/><circle cx="142" cy="126" r="4" fill="${S}"/><path d="M86 123 l-6 -3" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M154 123 l6 -3" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // bright sapphire
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="5" fill="${SAPPH}"/><circle cx="95" cy="123" r="2" fill="#fff"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="5" fill="${SAPPH}"/><circle cx="139" cy="123" r="2" fill="#fff"/>`,
  // serene with soft lashes
  () => `<path d="M86 126 q12 6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 126 q12 6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M88 121 q10 -4 20 0" fill="none" stroke="${S}" stroke-width="2" stroke-linecap="round"/><path d="M132 121 q10 -4 20 0" fill="none" stroke="${S}" stroke-width="2" stroke-linecap="round"/>`,
  // upturned amethyst
  () => `<ellipse cx="98" cy="126" rx="9" ry="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="5" fill="${AMETH}"/><ellipse cx="142" cy="126" rx="9" ry="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="5" fill="${AMETH}"/>`,
];

const NOSE = [
  () => '',
  () => `<path d="M120 134 q-4 10 -2 14 q2 2 5 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // subtle
  () => `<path d="M116 146 q4 3 8 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // refined bridge
  () => `<path d="M120 134 L124 146 L116 146 Z" fill="none" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
];

const MOUTH = [
  // serene smile
  () => `<path d="M106 164 Q120 174 134 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // neutral refined
  () => `<path d="M108 166 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // full lips
  () => `<path d="M108 163 Q120 158 132 163 Q120 172 108 163 Z" fill="${LIP}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // confident smirk
  () => `<path d="M108 165 q14 5 26 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // gentle closed smile
  () => `<path d="M106 164 Q120 172 134 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M110 165 q10 4 20 0" fill="none" stroke="${S}" stroke-width="2" stroke-linecap="round"/>`,
  // small o
  () => `<ellipse cx="120" cy="166" rx="6" ry="7" fill="${LIP}" stroke="${S}" stroke-width="3"/>`,
];

const CROWN = [
  () => '',
  // king crown (five points, gemmed)
  (m) => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M70 92 L70 58 L94 78 L120 46 L146 78 L170 58 L170 92 Z" fill="${m}"/><rect x="68" y="88" width="104" height="13" rx="3" fill="${m}"/><circle cx="120" cy="46" r="6" fill="${RUBY}" stroke="${S}" stroke-width="2"/><circle cx="70" cy="58" r="5" fill="${SAPPH}" stroke="${S}" stroke-width="2"/><circle cx="170" cy="58" r="5" fill="${SAPPH}" stroke="${S}" stroke-width="2"/><circle cx="96" cy="94" r="3.5" fill="${EMER}"/><circle cx="120" cy="94" r="3.5" fill="${RUBY}"/><circle cx="144" cy="94" r="3.5" fill="${EMER}"/></g>`,
  // queen tiara (delicate hairline)
  (m) => `<g stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M84 84 C84 84 98 70 120 70 C142 70 156 84 156 84" fill="none" stroke="${m}" stroke-width="5"/><path d="M120 54 L127 70 L113 70 Z" fill="${m}"/><circle cx="120" cy="50" r="5" fill="${AMETH}" stroke="${S}" stroke-width="1.5"/><circle cx="98" cy="72" r="3" fill="${m}"/><circle cx="142" cy="72" r="3" fill="${m}"/><circle cx="88" cy="79" r="2.5" fill="${SAPPH}"/><circle cx="152" cy="79" r="2.5" fill="${SAPPH}"/></g>`,
  // jeweled crown (dense gems)
  (m) => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M66 94 L72 62 L92 82 L106 56 L120 82 L134 56 L148 82 L168 62 L174 94 Z" fill="${m}"/><rect x="64" y="90" width="112" height="13" rx="3" fill="${m}"/><circle cx="106" cy="56" r="4" fill="${RUBY}" stroke="${S}" stroke-width="1.5"/><circle cx="134" cy="56" r="4" fill="${RUBY}" stroke="${S}" stroke-width="1.5"/><circle cx="82" cy="96" r="3.5" fill="${SAPPH}"/><circle cx="120" cy="96" r="4" fill="${EMER}"/><circle cx="158" cy="96" r="3.5" fill="${SAPPH}"/></g>`,
  // laurel wreath
  (m) => `<g stroke="${S}" stroke-width="2" fill="${m}"><ellipse cx="80" cy="92" rx="11" ry="5" transform="rotate(-40 80 92)"/><ellipse cx="90" cy="76" rx="11" ry="5" transform="rotate(-22 90 76)"/><ellipse cx="104" cy="64" rx="11" ry="5" transform="rotate(-8 104 64)"/><ellipse cx="160" cy="92" rx="11" ry="5" transform="rotate(40 160 92)"/><ellipse cx="150" cy="76" rx="11" ry="5" transform="rotate(22 150 76)"/><ellipse cx="136" cy="64" rx="11" ry="5" transform="rotate(8 136 64)"/><circle cx="120" cy="60" r="4" fill="${RUBY}"/></g>`,
  // fleur-de-lis crown
  (m) => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round" fill="${m}"><rect x="68" y="84" width="104" height="14" rx="3"/><path d="M120 52 C114 60 114 72 120 84 C126 72 126 60 120 52 Z"/><path d="M104 60 C100 72 108 82 120 84 C118 74 112 66 104 60 Z"/><path d="M136 60 C140 72 132 82 120 84 C122 74 128 66 136 60 Z"/><circle cx="88" cy="84" r="4" fill="${SAPPH}"/><circle cx="152" cy="84" r="4" fill="${SAPPH}"/></g>`,
  // circlet with a single gem
  (m) => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M78 84 C78 84 96 74 120 74 C144 74 162 84 162 84" fill="none" stroke="${m}" stroke-width="6" stroke-linecap="round"/><path d="M120 64 l9 11 l-9 9 l-9 -9 Z" fill="${AMETH}" stroke="${S}" stroke-width="2"/></g>`,
];

const EARRING = [
  () => '',
  // pearl drop
  (m) => `<g stroke="${S}" stroke-width="1.5"><line x1="55" y1="150" x2="55" y2="156" stroke="${m}"/><circle cx="55" cy="161" r="5" fill="${PEARL}"/><line x1="185" y1="150" x2="185" y2="156" stroke="${m}"/><circle cx="185" cy="161" r="5" fill="${PEARL}"/></g>`,
  // jeweled drop
  (m) => `<g stroke="${S}" stroke-width="1.5"><line x1="55" y1="150" x2="55" y2="156" stroke="${m}"/><path d="M55 158 l5 6 l-5 6 l-5 -6 Z" fill="${SAPPH}"/><line x1="185" y1="150" x2="185" y2="156" stroke="${m}"/><path d="M185 158 l5 6 l-5 6 l-5 -6 Z" fill="${SAPPH}"/></g>`,
  // gold hoop
  (m) => `<circle cx="55" cy="158" r="7" fill="none" stroke="${m}" stroke-width="3"/><circle cx="185" cy="158" r="7" fill="none" stroke="${m}" stroke-width="3"/>`,
  // ruby stud
  (m) => `<circle cx="55" cy="153" r="3.5" fill="${RUBY}" stroke="${S}" stroke-width="1"/><circle cx="185" cy="153" r="3.5" fill="${RUBY}" stroke="${S}" stroke-width="1"/>`,
];

const NECKLACE = [
  () => '',
  () => '',
  // pearl strand
  (m) => `<g stroke="${S}" stroke-width="1.5">${Array.from({ length: 9 }, (_, i) => { const t = i / 8; const x = Math.round(88 + t * 64); const y = Math.round(178 + Math.sin(t * Math.PI) * 12); return `<circle cx="${x}" cy="${y}" r="3.5" fill="${PEARL}"/>`; }).join('')}</g>`,
  // jeweled pendant
  (m) => `<g stroke="${S}" stroke-width="2"><path d="M96 178 Q120 196 144 178" fill="none" stroke="${m}" stroke-width="3"/><path d="M120 188 l7 9 l-7 9 l-7 -9 Z" fill="${AMETH}"/></g>`,
  // gold chain
  (m) => `<path d="M98 178 Q120 198 142 178" fill="none" stroke="${m}" stroke-width="4" stroke-linecap="round"/>`,
];

const BLUSH = [
  () => '',
  () => '',
  () => `<ellipse cx="82" cy="150" rx="9" ry="5" fill="#e8879b" opacity="0.5"/><ellipse cx="158" cy="150" rx="9" ry="5" fill="#e8879b" opacity="0.5"/>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, metal: METAL, collar: COLLAR, hair: HAIR, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, crown: CROWN, earring: EARRING, necklace: NECKLACE, blush: BLUSH };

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
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('earring')(metal),
    ears(skin),
    head(skin),
    p('collar')(),
    p('necklace')(metal),
    p('blush')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(),
    p('hair')(hairc),
    p('crown')(metal),
  ];
  return svgDoc(options.size, layers);
}
