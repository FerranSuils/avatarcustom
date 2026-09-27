/*!
 * "chef" — seed-composed 2D avatar style. Cheerful cooks in tall toques.
 * Every part is authored on the shared template (viewBox 0 0 240 240,
 * face at cx=120) so any toque + mustache + neckerchief lines up.
 * Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('chef');
const S = '#2a2018';
const W = 4;

const SKIN = ['#ffe0bd', '#ffd0a1', '#f1c27d', '#e0ac69', '#c68642', '#a5673f', '#8d5524', '#fce0c8', '#deb18c'];
const TOQUE = ['#ffffff', '#fbfbf7', '#f6f4ee', '#fdfcf6', '#eef1f4'];
const NECK = ['#d64545', '#2e86de', '#e0a000', '#2ecc71', '#8e44ad', '#e67e22', '#16a085', '#c0392b', '#34495e', '#d81b60'];
const MUST = ['#3a2a20', '#6f4e37', '#8d5524', '#2b2b2b', '#a85a2a', '#b7b7b7', '#7c7c7c', '#caa14a'];
const BG = ['#fff4e6', '#ffe8cc', '#fde2c8', '#eef4ee', '#e6f4ea', '#fdeff2', '#eef2ff', '#fff7d6', '#e8f0fe', '#f1f5f9'];

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// Tall white chef's toque: a pleated band on the forehead with a puffy
// crown above it. Variants differ mostly in crown height. The band bottom
// stays above the brows (~y104) so the face reads clearly.
const TOQUE_SHAPES = [
  // medium classic
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M64 86 C46 86 42 62 60 56 C54 36 84 30 94 46 C100 30 140 30 146 46 C156 34 184 44 178 66 C194 72 188 90 168 86 Z"/><rect x="58" y="76" width="124" height="26" rx="7"/><path d="M90 78 v22 M120 78 v22 M150 78 v22" stroke="${S}" stroke-width="2" opacity="0.35"/></g>`,
  // short
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M66 90 C52 90 48 72 62 66 C58 50 82 44 92 58 C98 46 138 46 146 58 C154 46 180 52 174 70 C188 76 182 92 166 90 Z"/><rect x="60" y="82" width="120" height="20" rx="7"/></g>`,
  // tall
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M60 84 C40 84 38 56 58 50 C48 26 82 18 92 40 C98 18 140 18 148 40 C158 24 190 34 180 60 C198 66 192 88 168 84 Z"/><rect x="56" y="74" width="128" height="28" rx="7"/><path d="M88 76 v24 M120 76 v24 M152 76 v24" stroke="${S}" stroke-width="2" opacity="0.35"/></g>`,
  // extra-tall domed
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M62 84 C44 84 40 58 58 52 C48 30 76 20 90 36 C94 14 108 8 120 8 C132 8 146 14 150 36 C164 24 192 34 180 58 C196 64 190 86 168 84 Z"/><rect x="58" y="74" width="124" height="28" rx="7"/><path d="M88 76 v24 M120 76 v24 M152 76 v24" stroke="${S}" stroke-width="2" opacity="0.35"/></g>`,
  // wide pleated
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M56 86 C40 86 36 64 50 56 C42 38 68 30 80 44 C82 24 104 18 120 24 C136 18 158 24 160 44 C172 32 198 40 190 62 C204 70 198 90 172 86 Z"/><rect x="54" y="76" width="132" height="26" rx="8"/><path d="M84 78 v22 M120 78 v22 M156 78 v22" stroke="${S}" stroke-width="2" opacity="0.35"/></g>`,
];

const CHEEKS = [
  () => '',
  () => `<ellipse cx="80" cy="152" rx="11" ry="6" fill="#ff9aa2" opacity="0.65"/><ellipse cx="160" cy="152" rx="11" ry="6" fill="#ff9aa2" opacity="0.65"/>`,
  () => `<circle cx="80" cy="152" r="8" fill="#ff8fa3" opacity="0.6"/><circle cx="160" cy="152" r="8" fill="#ff8fa3" opacity="0.6"/><circle cx="77" cy="149" r="2.5" fill="#fff" opacity="0.6"/><circle cx="157" cy="149" r="2.5" fill="#fff" opacity="0.6"/>`,
  () => `<g stroke="#e8879a" stroke-width="2.5" fill="none" opacity="0.6" stroke-linecap="round"><path d="M72 150 q8 -4 16 0"/><path d="M152 150 q8 -4 16 0"/><path d="M74 156 q6 -3 12 0"/><path d="M154 156 q6 -3 12 0"/></g>`,
];

const BROWS = [
  () => `<path d="M84 107 q14 -6 28 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M128 107 q14 -6 28 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M84 107 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M128 107 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M84 106 q14 7 28 2" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M128 108 q14 -5 28 -2" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  () => `<path d="M86 107 q12 -5 26 1" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M128 108 q14 -6 26 -1" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

const EYES = [
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="127" r="5" fill="${S}"/><circle cx="96" cy="123" r="1.8" fill="#fff"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="127" r="5" fill="${S}"/><circle cx="140" cy="123" r="1.8" fill="#fff"/>`,
  () => `<path d="M88 128 Q98 118 108 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 128 Q142 118 152 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<ellipse cx="98" cy="126" rx="11" ry="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="4.5" fill="${S}"/><ellipse cx="142" cy="126" rx="11" ry="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="4.5" fill="${S}"/>`,
  () => `<circle cx="98" cy="126" r="6" fill="${S}"/><circle cx="142" cy="126" r="6" fill="${S}"/>`,
  () => `<path d="M88 126 Q98 116 108 126" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="127" r="5" fill="${S}"/>`,
  () => `<circle cx="98" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="124" r="6" fill="${S}"/><circle cx="142" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="124" r="6" fill="${S}"/>`,
];

const NOSE = [
  () => '',
  () => `<circle cx="120" cy="142" r="4" fill="${S}" opacity="0.7"/>`,
  () => `<path d="M120 132 q-5 10 -2 14 q3 2 5 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<path d="M112 142 q8 6 16 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
];

const MOUTH = [
  () => `<path d="M100 162 Q120 184 140 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 162 h40" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M102 164 Q120 182 138 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M104 164 Q120 178 136 164 Q120 172 104 164 Z" fill="#c0392b" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<circle cx="120" cy="168" r="6" fill="#7a2233" stroke="${S}" stroke-width="3"/>`,
  () => `<ellipse cx="120" cy="168" rx="6" ry="8" fill="#a83246" stroke="${S}" stroke-width="3"/>`,
  () => `<path d="M100 164 Q120 186 140 164 Z" fill="#a83246" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 176 q12 6 24 0" fill="#e5738a" stroke="none"/>`,
];

// Mustache color arrives as a parameter so it can track a chosen tone.
const MUSTACHE = [
  () => '',
  (c) => `<path d="M120 160 C108 152 96 154 90 165 C100 169 111 165 120 162 C129 165 140 169 150 165 C144 154 132 152 120 160 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  (c) => `<path d="M120 158 C104 148 86 150 82 164 C82 172 92 174 104 170 C110 168 116 165 120 164 C124 165 130 168 136 170 C148 174 158 172 158 164 C154 150 136 148 120 158 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  (c) => `<path d="M120 160 q-16 -6 -30 -2 q14 6 30 4 q16 2 30 -4 q-14 -4 -30 2 Z" fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  (c) => `<path d="M120 160 C110 154 98 156 92 162 C86 160 80 162 78 158 C82 168 92 168 100 166 C108 164 116 163 120 163 C124 163 132 164 140 166 C148 168 158 168 162 158 C160 162 154 160 148 162 C142 156 130 154 120 160 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  (c) => `<path d="M120 156 L92 166 Q88 168 92 170 Q106 168 120 163 Q134 168 148 170 Q152 168 148 166 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
];

// Neckerchief / collar tied at the base of the neck. Color is a parameter.
const COLLAR = [
  () => '',
  (c) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M58 240 L60 208 C84 220 156 220 180 208 L182 240 Z" fill="${c}"/><path d="M108 214 L120 210 L132 214 L128 234 L112 234 Z" fill="${c}"/></g>`,
  (c) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M58 240 L60 208 C84 220 156 220 180 208 L182 240 Z" fill="${c}"/><path d="M108 214 L120 210 L132 214 L128 234 L112 234 Z" fill="${c}"/></g><g fill="#ffffff" opacity="0.85">${[[86, 224], [104, 232], [136, 232], [154, 224], [120, 226]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g>`,
  (c) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M52 240 L56 204 C56 204 88 214 120 214 C152 214 184 204 184 204 L188 240 Z" fill="${c}"/><path d="M100 214 L120 208 L140 214 L120 224 Z" fill="${c}"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, toqueColor: TOQUE, neckColor: NECK, mustColor: MUST, collar: COLLAR, cheeks: CHEEKS, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, mustache: MUSTACHE, toque: TOQUE_SHAPES };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const toqueC = p('toqueColor');
  const neckC = p('neckColor');
  const mustC = p('mustColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    ears(skin),
    head(skin),
    p('collar')(neckC),
    p('cheeks')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(),
    p('mustache')(mustC),
    p('toque')(toqueC),
  ];
  return svgDoc(options.size, layers);
}
