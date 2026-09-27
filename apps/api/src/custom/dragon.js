/*!
 * "dragon" — seed-composed 2D avatar style. Cute-fierce scaly dragon faces.
 * All parts authored on one template (viewBox 0 0 240 240, face at cx=120).
 * Signature: reptilian snout/muzzle (nostrils ~y150, fangs ~y168) with two
 * slit-pupil eyes at cx=98/142 and curved horns up top. Add entries for variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('dragon');
const S = '#20180f';
const W = 4;

// Scaly dragon skins + moody backgrounds (cavern, ember, forest, twilight, hoard, storm).
const SKIN = ['#4e9b46', '#c0392b', '#8e5bd0', '#3f7fd0', '#d1a63a', '#454b59', '#2fa898', '#e0863c', '#6cae3e', '#a83a6a', '#4f6fb0', '#b5793a'];
const BG = ['#1a2330', '#3a1518', '#12301f', '#241238', '#3a2e0e', '#1c2430', '#2a1020', '#0f2436', '#331a0a', '#20142e', '#102a2a', '#2b2410'];
// Glowing slit-pupil eye tints.
const EYEC = ['#f5c542', '#e8583a', '#5ad2f0', '#8cf05a', '#c77dff', '#ff8a3c', '#5af0c0', '#ff5a8a'];

// Tonal accents (horns=bone lighter, frills=membrane darker) stay in-family.
const clamp = (x) => Math.max(0, Math.min(255, Math.round(x)));
const shade = (hex, f) => {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  if (f <= 1) { r *= f; g *= f; b *= f; }
  else { const t = f - 1; r += (255 - r) * t; g += (255 - g) * t; b += (255 - b) * t; }
  return `#${((1 << 24) | (clamp(r) << 16) | (clamp(g) << 8) | clamp(b)).toString(16).slice(1)}`;
};

// Mirror a left-side fragment across x=120 so pairs stay perfectly symmetric.
const pair = (m) => `${m}<g transform="translate(240 0) scale(-1 1)">${m}</g>`;

const head = (c) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;

// Little wing tips peeking behind the shoulders (back layer, several none).
const WINGS = [
  () => '',
  () => '',
  (c) => `<g fill="${shade(c, 0.82)}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M54 198 C30 190 22 168 26 148 C34 166 46 172 60 178 C52 184 52 192 58 198 Z"/><path d="M186 198 C210 190 218 168 214 148 C206 166 194 172 180 178 C188 184 188 192 182 198 Z"/></g>`,
  (c) => `<g fill="${shade(c, 0.8)}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M56 200 C34 194 20 176 22 154 C30 168 40 176 44 158 C50 172 56 176 62 180 C55 186 54 194 60 200 Z"/><path d="M184 200 C206 194 220 176 218 154 C210 168 200 176 196 158 C190 172 184 176 178 180 C185 186 186 194 180 200 Z"/></g>`,
  (c) => `<g fill="${shade(c, 0.84)}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M58 196 C40 190 30 176 32 160 C40 172 50 176 62 180 Z"/><path d="M182 196 C200 190 210 176 208 160 C200 172 190 176 178 180 Z"/></g>`,
];

// Belly-scale collar at the neck (several none).
const COLLAR = [
  () => '',
  () => '',
  (c) => `<path d="M80 202 Q120 214 160 202 L164 210 Q120 224 76 210 Z" fill="${shade(c, 1.18)}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><g fill="none" stroke="${S}" stroke-width="1.5"><path d="M96 206 l6 8 6 -8"/><path d="M118 208 l6 8 6 -8"/><path d="M140 206 l6 8 6 -8"/></g>`,
  (c) => `<g fill="${shade(c, 1.12)}" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M92 202 L98 214 L104 202 Z"/><path d="M114 204 L120 216 L126 204 Z"/><path d="M136 202 L142 214 L148 202 Z"/></g>`,
];

// Scale-texture accents on the cheeks (tonal, several none).
const SCALES = [
  () => '',
  () => '',
  (c) => `<g fill="none" stroke="${shade(c, 0.78)}" stroke-width="2.5" stroke-linecap="round"><path d="M62 128 q8 6 0 12"/><path d="M62 142 q8 6 0 12"/><path d="M178 128 q-8 6 0 12"/><path d="M178 142 q-8 6 0 12"/></g>`,
  (c) => `<g fill="${shade(c, 0.82)}"><circle cx="70" cy="132" r="3"/><circle cx="78" cy="142" r="3"/><circle cx="66" cy="150" r="2.5"/><circle cx="170" cy="132" r="3"/><circle cx="162" cy="142" r="3"/><circle cx="174" cy="150" r="2.5"/></g>`,
  (c) => `<g fill="none" stroke="${shade(c, 0.8)}" stroke-width="2.5" stroke-linecap="round"><path d="M60 120 q10 5 20 2"/><path d="M60 134 q10 5 20 2"/><path d="M180 120 q-10 5 -20 2"/><path d="M180 134 q-10 5 -20 2"/></g>`,
];

// SIGNATURE snout/muzzle: raised patch (lighter) with two nostrils ~y150.
const SNOUT = [
  (c) => `<path d="M90 148 Q120 136 150 148 Q158 168 150 186 Q120 198 90 186 Q82 168 90 148 Z" fill="${shade(c, 1.14)}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><ellipse cx="106" cy="152" rx="3.5" ry="5" fill="${S}"/><ellipse cx="134" cy="152" rx="3.5" ry="5" fill="${S}"/>`,
  (c) => `<path d="M84 152 Q120 140 156 152 Q160 170 150 184 Q120 194 90 184 Q80 170 84 152 Z" fill="${shade(c, 1.12)}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M120 150 L120 178" fill="none" stroke="${shade(c, 0.85)}" stroke-width="2"/><ellipse cx="104" cy="153" rx="4" ry="5" fill="${S}"/><ellipse cx="136" cy="153" rx="4" ry="5" fill="${S}"/>`,
  (c) => `<path d="M96 146 Q120 138 144 146 Q152 166 144 184 Q120 194 96 184 Q88 166 96 146 Z" fill="${shade(c, 1.16)}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><ellipse cx="110" cy="151" rx="3" ry="4.5" fill="${S}"/><ellipse cx="130" cy="151" rx="3" ry="4.5" fill="${S}"/>`,
  (c) => `<path d="M88 150 Q120 138 152 150 Q158 168 150 186 Q120 198 90 186 Q82 168 88 150 Z" fill="${shade(c, 1.14)}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><g fill="none" stroke="${shade(c, 0.85)}" stroke-width="1.5"><path d="M96 162 q8 4 0 8"/><path d="M144 162 q-8 4 0 8"/></g><ellipse cx="106" cy="152" rx="3.5" ry="5" fill="${S}"/><ellipse cx="134" cy="152" rx="3.5" ry="5" fill="${S}"/>`,
];

// Ridged brow over the eyes (~y106, several styles + none).
const BROW = [
  () => '',
  // heavy angled ridge (fierce)
  () => `<path d="M78 108 L114 100 M162 108 L126 100" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // bony plates
  (c) => `<path d="M78 110 Q98 98 116 106 L114 113 Q98 104 80 115 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M162 110 Q142 98 124 106 L126 113 Q142 104 160 115 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // spiky brow scales
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="2" stroke-linejoin="round"><path d="M82 108 l6 -11 6 11 Z"/><path d="M96 108 l6 -11 6 11 Z"/><path d="M132 108 l6 -11 6 11 Z"/><path d="M146 108 l6 -11 6 11 Z"/></g>`,
  // flat stern line
  () => `<path d="M80 106 h32 M128 106 h32" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // worried raised
  () => `<path d="M80 104 q18 -6 34 2 M126 106 q18 -8 34 -2" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
];

// Slit-pupil glowing eyes at cx=98/142 cy=126 (colour = glow tint).
const EYES = [
  // classic slit almond
  (c) => pair(`<ellipse cx="98" cy="126" rx="16" ry="11" fill="${c}" stroke="${S}" stroke-width="3"/><ellipse cx="98" cy="126" rx="4" ry="9" fill="#111"/><circle cx="93" cy="121" r="2.5" fill="#fff" opacity="0.85"/>`),
  // angry down-slant
  (c) => pair(`<path d="M82 120 Q100 116 114 126 Q100 134 84 132 Z" fill="${c}" stroke="${S}" stroke-width="3"/><ellipse cx="99" cy="126" rx="4" ry="8" fill="#111"/>`),
  // round glowing orb
  (c) => pair(`<circle cx="98" cy="126" r="13" fill="${c}" stroke="${S}" stroke-width="3"/><ellipse cx="98" cy="126" rx="4" ry="11" fill="#111"/><circle cx="93" cy="121" r="2.5" fill="#fff"/>`),
  // narrow fierce slit
  (c) => pair(`<path d="M82 124 q16 -6 32 0 q-16 8 -32 0 Z" fill="${c}" stroke="${S}" stroke-width="3"/><ellipse cx="98" cy="125" rx="3" ry="6" fill="#111"/>`),
  // wide surprised
  (c) => pair(`<circle cx="98" cy="126" r="15" fill="${c}" stroke="${S}" stroke-width="3"/><ellipse cx="98" cy="126" rx="3.5" ry="12" fill="#111"/><circle cx="92" cy="120" r="3" fill="#fff" opacity="0.85"/>`),
  // sleepy half-lidded
  (c) => pair(`<path d="M84 122 Q98 116 114 124 Q100 132 86 130 Z" fill="${c}" stroke="${S}" stroke-width="3"/><ellipse cx="99" cy="125" rx="3.5" ry="6" fill="#111"/><path d="M84 122 Q98 116 114 124" fill="none" stroke="${S}" stroke-width="3"/>`),
  // upturned cunning
  (c) => pair(`<path d="M82 128 Q100 132 116 122 Q100 118 84 122 Z" fill="${c}" stroke="${S}" stroke-width="3"/><ellipse cx="99" cy="125" rx="3.5" ry="7" fill="#111"/>`),
  // glowing double-glint
  (c) => pair(`<ellipse cx="98" cy="126" rx="15" ry="12" fill="${c}" stroke="${S}" stroke-width="3"/><ellipse cx="98" cy="126" rx="3.5" ry="10" fill="#111"/><circle cx="92" cy="121" r="2.5" fill="#fff"/><circle cx="103" cy="130" r="1.5" fill="#fff" opacity="0.7"/>`),
];

// Fanged mouths across the lower muzzle (~y168-186).
const MOUTH = [
  // fanged grin
  () => `<path d="M96 168 Q120 190 144 168 Q120 180 96 168 Z" fill="#5a1a1a" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M104 170 L108 182 L112 170 Z" fill="#fff"/><path d="M128 170 L132 182 L136 170 Z" fill="#fff"/>`,
  // snarl (jagged teeth)
  () => `<path d="M96 166 Q120 186 144 166 Z" fill="#5a1a1a" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M100 167 l5 9 5 -9 5 9 5 -9 5 9 5 -9 5 9" fill="#fff" stroke="${S}" stroke-width="1"/>`,
  // toothy closed row
  () => `<path d="M96 172 h48" fill="none" stroke="${S}" stroke-width="${W}" stroke-linecap="round"/><path d="M100 172 l4 7 4 -7 4 7 4 -7 4 7 4 -7 4 7 4 -7 4 7 4 -7" fill="#fff" stroke="${S}" stroke-width="1"/>`,
  // smirk (one fang)
  () => `<path d="M100 172 q22 10 42 -3" fill="none" stroke="${S}" stroke-width="${W}" stroke-linecap="round"/><path d="M132 176 L136 185 L140 175 Z" fill="#fff" stroke="${S}" stroke-width="1" stroke-linejoin="round"/>`,
  // open roar
  () => `<ellipse cx="120" cy="176" rx="17" ry="13" fill="#5a1a1a" stroke="${S}" stroke-width="${W}"/><path d="M106 172 l4 6 5 -6 5 6 5 -6 5 6 4 -6" fill="#fff"/><path d="M110 182 q10 8 20 0" fill="#c0392b"/>`,
  // gritted fierce
  () => `<rect x="100" y="170" width="40" height="10" rx="2" fill="#fff" stroke="${S}" stroke-width="2"/><path d="M110 170 v10 M120 170 v10 M130 170 v10" fill="none" stroke="${S}" stroke-width="1.5"/>`,
  // upper snarl with twin fangs
  () => `<path d="M98 170 q22 -8 44 0" fill="none" stroke="${S}" stroke-width="${W}" stroke-linecap="round"/><path d="M108 170 L112 178 L116 170 Z" fill="#fff" stroke="${S}" stroke-width="1"/><path d="M124 170 L128 178 L132 170 Z" fill="#fff" stroke="${S}" stroke-width="1"/>`,
];

// Smoke / ember puff snorted from the nostrils (several none).
const BREATH = [
  () => '',
  () => '',
  () => '',
  () => `<g fill="#b8c0c8" opacity="0.75"><circle cx="150" cy="158" r="5"/><circle cx="159" cy="151" r="4"/><circle cx="90" cy="158" r="5"/><circle cx="81" cy="151" r="4"/></g>`,
  () => `<g fill="#ff8a3c"><circle cx="150" cy="158" r="3"/><circle cx="159" cy="150" r="2"/><circle cx="90" cy="156" r="3"/><circle cx="81" cy="150" r="2"/></g><g fill="#ffd166"><circle cx="154" cy="153" r="1.5"/><circle cx="85" cy="153" r="1.5"/></g>`,
];

// Eastern-dragon chin whiskers (several none).
const WHISKERS = [
  () => '',
  () => '',
  () => '',
  () => `<g fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"><path d="M92 154 C70 158 58 170 48 188"/><path d="M148 154 C170 158 182 170 192 188"/></g>`,
  () => `<g fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"><path d="M92 156 C74 160 64 172 66 190 C68 178 76 174 84 174"/><path d="M148 156 C166 160 176 172 174 190 C172 178 164 174 156 174"/></g>`,
];

// Spiky ear-frills at the sides (membrane colour, several + none).
const EARFRILL = [
  () => '',
  (c) => pair(`<path d="M56 108 L36 96 L40 112 L30 118 L42 124 L38 138 L56 128 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`),
  (c) => pair(`<path d="M54 110 L34 104 L40 122 L36 138 L56 130 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`),
  (c) => pair(`<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M54 110 L36 102 L52 118 Z"/><path d="M54 124 L34 122 L52 132 Z"/></g>`),
  (c) => pair(`<path d="M54 112 C40 106 30 112 28 126 C40 122 48 126 56 130 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`),
];

// Spinal frill crest running over the crown (membrane colour, several none).
const CREST = [
  () => '',
  () => '',
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M120 46 L112 30 L128 30 Z"/><path d="M120 34 L114 20 L126 20 Z"/></g>`,
  (c) => `<path d="M104 48 L100 32 L112 42 L120 26 L128 42 L140 32 L136 48 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  (c) => `<path d="M108 48 Q120 14 132 48 Q120 36 108 48 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
];

// Curved horns up top (bone colour). Drawn last, above everything.
const HORNS = [
  // back-swept pair
  (c) => pair(`<path d="M84 52 C70 30 58 20 48 20 C62 26 70 40 96 50 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`),
  // ram curl
  (c) => pair(`<path d="M88 52 C72 48 62 34 70 24 C72 34 82 38 98 46 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`),
  // straight spikes
  (c) => pair(`<path d="M84 54 L72 16 L98 48 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`),
  // antler-like branches
  () => `<g fill="none" stroke="${S}" stroke-width="${W}" stroke-linecap="round"><path d="M92 50 L80 22 M80 32 L66 26 M82 26 L94 18"/><path d="M148 50 L160 22 M160 32 L174 26 M158 26 L146 18"/></g>`,
  // crown of spikes
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M72 52 L68 30 L86 48 Z"/><path d="M96 48 L96 22 L112 44 Z"/><path d="M128 44 L144 22 L144 48 Z"/><path d="M154 48 L172 30 L168 52 Z"/></g>`,
  // thick classic curve
  (c) => pair(`<path d="M84 52 C78 34 82 22 96 20 C90 30 92 42 98 50 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`),
  // long swept-back
  (c) => pair(`<path d="M82 50 C64 34 52 26 40 26 C52 28 62 38 94 48 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`),
];

const CATS = { bg: BG, skin: SKIN, eyeColor: EYEC, wings: WINGS, collar: COLLAR, scales: SCALES, snout: SNOUT, brow: BROW, eyes: EYES, mouth: MOUTH, breath: BREATH, whiskers: WHISKERS, earfrill: EARFRILL, crest: CREST, horns: HORNS };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const eyec = p('eyeColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const hornc = shade(skin, 1.25);
  const ridgec = shade(skin, 1.12);
  const frillc = shade(skin, 0.82);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('wings')(skin),
    head(skin),
    p('collar')(skin),
    p('scales')(skin),
    p('snout')(skin),
    p('brow')(ridgec),
    p('eyes')(eyec),
    p('mouth')(),
    p('breath')(),
    p('whiskers')(),
    p('earfrill')(frillc),
    p('crest')(frillc),
    p('horns')(hornc),
  ];
  return svgDoc(options.size, layers);
}
