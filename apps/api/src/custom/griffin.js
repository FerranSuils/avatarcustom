/*!
 * "griffin" — seed-composed 2D avatar style. Majestic griffins: a feathered
 * eagle head with a hooked golden beak, ear-tufts, a forehead crest and a
 * feather ruff that turns to lion fur at the shoulders. All parts sit on the
 * shared template (viewBox 0 0 240 240, head cx=120, eyes cy≈126 at cx 98/142,
 * beak ~y150..183, toppers y14..70) so every combination lines up. The beak
 * carries the whole avataaars-grade expression set (eagle screech!, vomit,
 * tongue-out…). Add entries to any array for variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('griffin');
const S = '#241a10';
const W = 4;

// Designed plumage combos [head feathers, lion fur at the shoulders] so the
// eagle half and lion half always read as one beast (gold/brown/white/slate).
const PLUMAGE = [
  ['#d9a441', '#8a5a2b'], // golden eagle / brown lion
  ['#f2ead8', '#b9883e'], // white head / golden fur (royal)
  ['#6b7686', '#464f5d'], // slate / storm
  ['#9c6b35', '#6e4a22'], // brown / dark brown
  ['#e3c983', '#a3702e'], // pale gold / tawny
  ['#f5f0e4', '#7a5230'], // snow head / umber fur
  ['#8a9aa8', '#c9b48a'], // silver / sand
  ['#b5793a', '#8a5a2b'], // tawny / brown
  ['#514637', '#8a6a3c'], // dark umber / gold fur
  ['#c9552e', '#8a3f22'], // russet / burnt russet
];
// The beak stays golden — three royal golds.
const BEAKC = ['#e8b23a', '#f0c050', '#d9992a'];
// Fierce raptor irises.
const EYEC = ['#f2b53c', '#e8912c', '#ffd166', '#cf7b1e', '#d4b02e'];
// Castle stone, sky gold, mountain dusk, royal blue, cloud white, dawn, storm…
const BG = ['#b8b2a4', '#8a857a', '#f2d492', '#e8b45a', '#6e5a96', '#4a3f70', '#2e4a8e', '#24325e', '#eef2f6', '#c8d4e0', '#f2c9a0', '#39414e', '#2e4a3a'];

// Tonal accents (ruff lighter, wings darker) stay inside each plumage family.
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
// Two-pass stroke: a dark underlay below a coloured line = outlined branch.
const branch = (d, c, w = 4) =>
  `<path d="${d}" fill="none" stroke="${S}" stroke-width="${w + 3.5}" stroke-linecap="round"/>` +
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round"/>`;

const head = (c) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;

// --- Expression building blocks (shared eye anchors: cy 126 at cx 98/142) ---
const eyeO = (cx, ir, r = 11, pr = 4.5) =>
  `<circle cx="${cx}" cy="126" r="${r}" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx}" cy="126" r="${Math.round(r * 0.58)}" fill="${ir}"/>` +
  `<circle cx="${cx + 1}" cy="127" r="${pr}" fill="${S}"/><circle cx="${cx - 3}" cy="122" r="1.8" fill="#fff"/>`;
const heart = (cx, cy) =>
  `<path d="M${cx} ${cy + 9} C${cx - 11} ${cy + 1} ${cx - 10} ${cy - 9} ${cx - 4.5} ${cy - 9} ` +
  `C${cx - 2} ${cy - 9} ${cx - 0.5} ${cy - 7} ${cx} ${cy - 4.5} C${cx + 0.5} ${cy - 7} ${cx + 2} ${cy - 9} ${cx + 4.5} ${cy - 9} ` +
  `C${cx + 10} ${cy - 9} ${cx + 11} ${cy + 1} ${cx} ${cy + 9} Z" fill="#e8476b" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const xeye = (cx, cy) =>
  `<path d="M${cx - 8} ${cy - 8} L${cx + 8} ${cy + 8} M${cx + 8} ${cy - 8} L${cx - 8} ${cy + 8}" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`;
const tear = (cx) =>
  `<path d="M${cx} 140 C${cx - 4} 150 ${cx - 4} 156 ${cx} 158 C${cx + 4} 156 ${cx + 4} 150 ${cx} 140 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;

// --- Beak building blocks (bridge ~y130 between the eyes, hook tip ~y183) ---
const cere = `<ellipse cx="112" cy="140" rx="1.7" ry="3" fill="${S}"/><ellipse cx="128" cy="140" rx="1.7" ry="3" fill="${S}"/>`;
const beakBase = (bk) =>
  `<path d="M104 136 C109 126 131 126 136 136 C141 150 133 165 127 172 C124 178 121 182 120 183 C119 182 116 178 113 172 C107 165 99 150 104 136 Z" fill="${bk}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const beakOpenTop = (bk) =>
  `<path d="M103 133 C108 124 132 124 137 133 C140 143 134 152 127 156 L113 156 C106 152 100 143 103 133 Z" fill="${bk}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const seam = (d) => `<path d="${d}" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`;

// Little wing tips peeking behind the shoulders (back layer, several none).
const WINGS = [
  () => '',
  () => '',
  // fanned pinion points
  (c) => pair(`<path d="M60 200 C40 194 26 178 22 154 L40 170 L34 142 L52 164 L52 132 L68 162 L70 200 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`),
  // rounded folded wing
  (c) => pair(`<path d="M62 202 C42 198 30 184 28 164 C38 174 46 176 54 176 C48 168 46 158 50 148 C58 158 66 168 70 182 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`),
  // tall slender tips
  (c) => pair(`<path d="M58 198 C46 184 42 162 48 138 C54 156 62 172 70 184 L72 198 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`),
];

// Plumage markings on the face (tonal, drawn under the eyes; several none).
const MARKING = [
  () => '',
  () => '',
  // osprey eye-stripe (dark band through the eye line)
  (c) => pair(`<path d="M60 117 C80 111 98 114 112 121 L112 132 C98 125 82 124 62 131 Z" fill="${shade(c, 0.68)}" opacity="0.9"/>`),
  // pale owl-ish face discs
  (c) => `<circle cx="98" cy="126" r="19" fill="${shade(c, 1.22)}"/><circle cx="142" cy="126" r="19" fill="${shade(c, 1.22)}"/>`,
  // light forehead V blaze
  (c) => `<path d="M106 78 L120 102 L134 78 L134 90 L120 114 L106 90 Z" fill="${shade(c, 1.24)}"/>`,
  // dark cheek flecks
  (c) => `<g fill="${shade(c, 0.7)}"><circle cx="72" cy="148" r="2.4"/><circle cx="80" cy="156" r="2.2"/><circle cx="66" cy="158" r="2"/><circle cx="168" cy="148" r="2.4"/><circle cx="160" cy="156" r="2.2"/><circle cx="174" cy="158" r="2"/></g>`,
];

// Feather-texture accents on the head (tonal, several none).
const FEATHERS = [
  () => '',
  () => '',
  // cheek feather strokes
  (c) => `<g fill="none" stroke="${shade(c, 0.82)}" stroke-width="2.5" stroke-linecap="round"><path d="M64 130 q8 8 2 16"/><path d="M70 148 q8 8 2 16"/><path d="M176 130 q-8 8 -2 16"/><path d="M170 148 q-8 8 -2 16"/></g>`,
  // scalloped feather rows
  (c) => `<g fill="none" stroke="${shade(c, 0.84)}" stroke-width="2.5" stroke-linecap="round"><path d="M62 134 q7 6 14 0"/><path d="M68 146 q7 6 14 0"/><path d="M164 134 q7 6 14 0"/><path d="M158 146 q7 6 14 0"/></g>`,
  // forehead V flecks
  (c) => `<g fill="none" stroke="${shade(c, 0.82)}" stroke-width="2.5" stroke-linecap="round"><path d="M100 82 l5 7 5 -7"/><path d="M130 82 l5 7 5 -7"/><path d="M115 70 l5 7 5 -7"/></g>`,
];

// SIGNATURE feather ruff collar → lion fur at the shoulders (always present).
const furBase = (f) =>
  `<path d="M44 240 C48 216 62 202 88 196 L152 196 C178 202 192 216 196 240 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const RUFF = [
  // classic spiked ruff
  (pl, f) => furBase(f) +
    `<path d="M56 216 L68 186 L80 212 L94 182 L107 210 L120 180 L133 210 L146 182 L160 212 L172 186 L184 216 L178 232 L62 232 Z" fill="${pl}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // soft scalloped ruff
  (pl, f) => furBase(f) +
    `<path d="M58 214 C60 200 70 194 78 200 C76 188 90 182 98 190 C98 178 114 174 120 184 C126 174 142 178 142 190 C150 182 164 188 162 200 C170 194 180 200 182 214 C182 226 170 232 120 232 C70 232 58 226 58 214 Z" fill="${pl}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // layered double ruff
  (pl, f) => furBase(f) +
    `<path d="M54 218 L68 180 L82 212 L96 176 L108 208 L120 174 L132 208 L144 176 L158 212 L172 180 L186 218 L180 234 L60 234 Z" fill="${pl}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M74 220 L86 196 L98 216 L110 194 L120 214 L130 194 L142 216 L154 196 L166 220 L162 230 L78 230 Z" fill="${shade(pl, 0.88)}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // windswept ruff with shoulder fur tufts
  (pl, f) => furBase(f) +
    `<g fill="${shade(f, 0.8)}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M52 228 L60 214 L66 228 Z"/><path d="M188 228 L180 214 L174 228 Z"/></g>` +
    `<path d="M58 214 L74 190 L82 212 L100 184 L106 210 L126 180 L130 210 L150 184 L156 212 L174 190 L182 214 L178 232 L62 232 Z" fill="${pl}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M92 224 q6 6 0 10 M148 224 q-6 6 0 10" fill="none" stroke="${shade(pl, 0.8)}" stroke-width="2.5" stroke-linecap="round"/>`,
];

// SIGNATURE ear-tufts at the top corners of the head (always present, mirrored).
const EARTUFTS = [
  // twin sharp points
  (c) => pair(`<path d="M68 68 L46 20 L70 42 L84 22 L92 60 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`),
  // single long swept tuft
  (c) => pair(`<path d="M66 66 C54 48 48 30 52 12 C62 28 76 40 90 52 C84 58 74 62 66 66 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`),
  // short rounded owl tuft
  (c) => pair(`<path d="M68 66 C58 52 58 38 68 30 C78 34 86 46 92 58 C84 62 76 64 68 66 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`),
  // triple fan
  (c) => pair(`<path d="M64 68 L44 40 L64 50 L58 22 L76 44 L82 16 L92 56 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`),
  // downy lobed tuft
  (c) => pair(`<path d="M66 66 C52 60 46 46 52 36 C58 40 62 36 60 28 C68 32 72 26 72 18 C80 30 86 44 92 58 C84 64 74 66 66 66 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`),
];

// Small forehead crest feathers (signature, one none).
const CREST = [
  () => '',
  // three-feather fan
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M110 52 C100 40 98 26 106 16 C112 26 114 38 118 50 Z"/><path d="M116 50 C114 32 118 16 124 8 C128 18 128 34 124 50 Z"/><path d="M126 50 C130 36 136 24 144 20 C140 32 134 44 130 52 Z"/></g>`,
  // single quill with a plume
  (c) => branch('M120 52 C118 36 120 22 126 12', c, 4) +
    `<ellipse cx="127" cy="13" rx="6" ry="10" fill="${c}" stroke="${S}" stroke-width="2.5" transform="rotate(16 127 13)"/>`,
  // little mohawk row
  (c) => `<path d="M100 52 L108 32 L114 48 L121 26 L128 46 L136 32 L140 52 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // curled plume
  (c) => `<path d="M116 50 C112 30 122 14 136 16 C128 20 124 28 128 34 C122 34 120 42 122 50 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // twin sprigs
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M112 50 L106 32 L120 46 Z"/><path d="M124 46 L132 28 L134 50 Z"/></g>`,
];

// Fierce ridged brows at y≈106. The tuft variant takes a dark plumage tone.
const BROWS = [
  // fierce inward slant
  () => `<path d="M82 100 L112 110" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M158 100 L128 110" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // flat stern
  () => `<path d="M82 106 h30" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M128 106 h30" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // raised high (surprised)
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // worried, uneven
  () => `<path d="M86 104 q12 6 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 106 q12 -4 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thick bold bars
  () => `<path d="M84 106 h28" stroke="${S}" stroke-width="7" stroke-linecap="round"/><path d="M128 106 h28" stroke="${S}" stroke-width="7" stroke-linecap="round"/>`,
  // feathered brow tufts
  (c) => `<path d="M82 108 q10 -12 30 -6 l-2 6 q-14 -4 -26 4 Z" fill="${c}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/><path d="M158 108 q-10 -12 -30 -6 l2 6 q14 -4 26 4 Z" fill="${c}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
];

// EYES — avataaars-grade raptor set (amber iris where open).
const EYES = [
  // round open amber
  (c) => eyeO(98, c) + eyeO(142, c),
  // raptor stare — surprised-wide with pin pupils
  (c) => eyeO(98, c, 15, 2.6) + eyeO(142, c, 15, 2.6),
  // fierce slit glare (theme)
  (c) => `<path d="M86 124 q12 6 24 2 q-12 4 -24 -2 Z" fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M84 119 L112 125" stroke="${S}" stroke-width="5" stroke-linecap="round"/><circle cx="98" cy="126" r="2.4" fill="${S}"/>` +
    `<path d="M154 124 q-12 6 -24 2 q12 4 24 -2 Z" fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M156 119 L128 125" stroke="${S}" stroke-width="5" stroke-linecap="round"/><circle cx="142" cy="126" r="2.4" fill="${S}"/>`,
  // hearts — smitten
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X
  () => xeye(98, 126) + xeye(142, 126),
  // crying — open eyes with tears
  (c) => eyeO(98, c) + eyeO(142, c) + tear(92) + tear(148),
  // wink
  (c) => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142, c),
  // squint-happy
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // closed content
  () => `<path d="M88 123 Q98 132 108 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 123 Q142 132 152 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side glance
  (c) => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="5" fill="${c}"/><circle cx="104" cy="127" r="2.6" fill="${S}"/>` +
    `<circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="5" fill="${c}"/><circle cx="148" cy="127" r="2.6" fill="${S}"/>`,
];

// BEAK — the hooked golden beak carries the full expression set.
// Takes (bk, bkd): gold + darker lower-mandible tone.
const BEAK = [
  // smile
  (bk) => beakBase(bk) + cere + seam('M105 155 Q120 167 135 155'),
  // serious line
  (bk) => beakBase(bk) + cere + seam('M105 157 L135 157'),
  // sad frown — downturned seam
  (bk) => beakBase(bk) + cere + seam('M106 161 Q120 151 134 161'),
  // disbelief wavy
  (bk) => beakBase(bk) + cere + seam('M104 157 q5 -5 10 0 t10 0 t10 0'),
  // smirk
  (bk) => beakBase(bk) + cere + seam('M106 157 Q124 166 136 152'),
  // grimace — clenched zigzag seam
  (bk) => beakBase(bk) + cere + seam('M104 155 l5 6 5 -6 5 6 5 -6 5 6 4 -5') +
    `<path d="M98 148 l-7 -3 M142 148 l7 -3" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  // tongue-out
  (bk) => beakBase(bk) + cere + seam('M105 156 Q120 167 135 156') +
    `<path d="M124 172 C132 176 134 184 128 189 C122 192 116 188 118 180 Q121 176 124 172 Z" fill="#e5738a" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M123 178 q3 4 3 7" fill="none" stroke="${S}" stroke-width="1.5"/>`,
  // eating — a fresh-caught fish tail poking out
  (bk) => beakBase(bk) + cere + seam('M108 157 L132 157') +
    `<g transform="rotate(-10 96 156)"><path d="M104 156 L86 146 L91 156 L86 166 Z" fill="#9ab8c8" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/></g><circle cx="88" cy="170" r="2" fill="#5ab0e8"/>`,
  // big laugh — open beak with a happy tongue
  (bk, bkd) => beakOpenTop(bk) +
    `<path d="M108 156 L132 156 C133 167 127 175 120 176 C113 175 107 167 108 156 Z" fill="#4a1420" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M114 170 Q120 164 126 170 Q120 176 114 170 Z" fill="#e5738a"/>` +
    `<path d="M109 172 C109 184 115 189 120 189 C125 189 131 184 131 172 C127 179 113 179 109 172 Z" fill="${bkd}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` + cere,
  // SCREECH! — the eagle scream, beak thrown wide
  (bk, bkd) => `<g stroke="${S}" stroke-width="3" stroke-linecap="round"><path d="M84 130 l-13 -8"/><path d="M86 148 l-15 1"/><path d="M156 130 l13 -8"/><path d="M154 148 l15 1"/></g>` +
    `<path d="M101 128 C104 116 136 116 139 128 C142 138 136 147 128 151 L112 151 C104 147 98 138 101 128 Z" fill="${bk}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M106 151 L134 151 C138 170 131 185 120 188 C109 185 102 170 106 151 Z" fill="#4a1420" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M112 176 Q120 167 128 176 Q124 182 120 182 Q116 182 112 176 Z" fill="#e5738a"/>` +
    `<path d="M108 184 C108 196 114 201 120 201 C126 201 132 196 132 184 C128 191 112 191 108 184 Z" fill="${bkd}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="111" cy="134" rx="1.6" ry="2.8" fill="${S}"/><ellipse cx="129" cy="134" rx="1.6" ry="2.8" fill="${S}"/>`,
  // vomit — cartoonish light-green stream with drips
  (bk) => beakOpenTop(bk) +
    `<path d="M108 156 L132 156 C133 164 128 169 120 170 C112 169 107 164 108 156 Z" fill="#4a1420" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M109 164 C105 178 104 190 107 199 Q120 208 133 199 C136 190 135 178 131 164 Q120 172 109 164 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="184" rx="2.6" ry="3.4" fill="#7cc94e"/><ellipse cx="125" cy="191" rx="2.4" ry="3" fill="#7cc94e"/>` +
    `<circle cx="105" cy="204" r="3" fill="#a8e05f" stroke="${S}" stroke-width="2"/><circle cx="135" cy="202" r="2.6" fill="#a8e05f" stroke="${S}" stroke-width="2"/>` + cere,
  // whistling a birdsong (theme)
  (bk) => beakBase(bk) + cere +
    `<circle cx="120" cy="162" r="5.5" fill="#4a1420" stroke="${S}" stroke-width="2.5"/>` +
    `<path d="M152 138 v13" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="149.5" cy="152" rx="3.2" ry="2.4" fill="${S}"/><path d="M152 138 q6 3 7 8" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
];

// Royal props by the shoulders (mostly none). Takes the lion-fur tone.
const ACCESSORY = [
  () => '',
  () => '',
  () => '',
  // royal collar clasp with a gem
  () => `<path d="M104 212 Q120 220 136 212" fill="none" stroke="#e8b23a" stroke-width="3.5"/><circle cx="120" cy="220" r="9" fill="#e8b23a" stroke="${S}" stroke-width="3"/><circle cx="120" cy="220" r="3.5" fill="#c0392b" stroke="${S}" stroke-width="1.5"/>`,
  // lion tail tip curling by the shoulder
  (f) => `<path d="M194 240 C206 224 212 204 204 188 C201 181 193 182 192 189 C197 192 199 198 197 206 C199 218 194 230 186 240 Z" fill="${f}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M204 190 C202 178 210 170 220 172 C215 176 214 181 216 186 C212 191 207 192 204 190 Z" fill="${shade(f, 0.7)}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // a shed feather floating past
  () => `<g transform="translate(36 76) rotate(-28)"><path d="M0 -16 C8 -9 8 8 0 16 C-8 8 -8 -9 0 -16 Z" fill="#f2ead8" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M0 -13 L0 13" stroke="${S}" stroke-width="1.5"/></g>` +
    `<path d="M50 58 q8 6 4 14" fill="none" stroke="${S}" stroke-width="2" opacity="0.4"/>`,
  // a nest twig tucked by the shoulder
  () => branch('M34 226 C48 216 62 212 76 214', '#8a6a42', 4) +
    `<ellipse cx="52" cy="212" rx="6" ry="3" fill="#5a8a3c" stroke="${S}" stroke-width="2" transform="rotate(-24 52 212)"/><ellipse cx="66" cy="208" rx="6" ry="3" fill="#7aa050" stroke="${S}" stroke-width="2" transform="rotate(-12 66 208)"/>`,
];

const CATS = { bg: BG, plumage: PLUMAGE, beakColor: BEAKC, eyeColor: EYEC, wings: WINGS, marking: MARKING, feathers: FEATHERS, ruff: RUFF, eartufts: EARTUFTS, crest: CREST, brows: BROWS, eyes: EYES, beak: BEAK, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const [plum, fur] = p('plumage');
  const bk = p('beakColor');
  const eyec = p('eyeColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('wings')(shade(plum, 0.78)),
    head(plum),
    p('marking')(plum),
    p('feathers')(plum),
    p('ruff')(shade(plum, 1.15), fur),
    p('eartufts')(plum),
    p('brows')(shade(plum, 0.6)),
    p('eyes')(eyec),
    p('beak')(bk, shade(bk, 0.72)),
    p('crest')(shade(plum, 1.18)),
    p('accessory')(fur),
  ];
  return svgDoc(options.size, layers);
}
