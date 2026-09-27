/*!
 * "unicorn" — seed-composed 2D avatar style. Flat, bold-outline magical
 * unicorns. All parts authored on the shared template (viewBox 0 0 240 240,
 * head at cx=120, eyes cy≈126, muzzle ~y150..175, horn/toppers up top) so
 * every combination lines up. Signature: a spiral horn on the forehead, a
 * flowing rainbow/pastel mane framing the head, pointed equine ears and a soft
 * muzzle carrying avataaars-grade expressions (incl. the rainbow-vomit gag).
 * Add entries to any array for variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('unicorn');
const S = '#3a2c46';
const W = 4;

// Coats: soft whites/creams/pastels + a couple of bold magical tones (8+).
const COAT = ['#ffffff', '#fdf2e9', '#ffe0ec', '#efe1ff', '#dcfff0', '#d9f0ff', '#e9d8c8', '#ffd7ba', '#c9b6ff', '#b8f0e0'];
// Base tones for single-colour manes.
const MANEBASE = ['#c9b6ff', '#ffb3c8', '#a0e7ff', '#ffd6a5', '#bdb2ff', '#b8f0e0'];
// Dreamy backdrops: cotton-candy, sky, lavender, mint, starry night…
const BG = ['#ffe0ee', '#dbeeff', '#efe1ff', '#dcf7ec', '#1e1740', '#fff0f6', '#e6f0ff', '#f3e8ff', '#e7fbf2', '#2a1f4d', '#ffe8d6', '#0f1836', '#fde9f4'];
const HORNC = ['#f5c542', '#ffd166', '#f2b6d8', '#bfe6ff', '#e0c3ff'];
const RAINBOW = ['#ff5d73', '#ff9e40', '#ffd23f', '#5ec16e', '#40b8ff', '#9b6cff'];

// Tonal helper for in-family accents (shadows, inner ears…).
const clamp = (x) => Math.max(0, Math.min(255, Math.round(x)));
const shade = (hex, f) => {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  if (f <= 1) { r *= f; g *= f; b *= f; }
  else { const t = f - 1; r += (255 - r) * t; g += (255 - g) * t; b += (255 - b) * t; }
  return `#${((1 << 24) | (clamp(r) << 16) | (clamp(g) << 8) | clamp(b)).toString(16).slice(1)}`;
};
// White/very-pale coats need a visible inner-ear + muzzle line.
const innerFor = (coat) => shade(coat, coat === '#ffffff' ? 0.9 : 0.86);

// Mirror a left-side fragment across x=120 so pairs stay perfectly symmetric.
const pair = (m) => `${m}<g transform="translate(240 0) scale(-1 1)">${m}</g>`;

// Mane colour helpers: pick between full rainbow, a pastel mix, or a single
// tone, keyed off the seed so the same avatar is stable.
const PASTELS = ['#ffb3c8', '#ffd6a5', '#fdffb6', '#caffbf', '#a0e7ff', '#bdb2ff', '#ffc6ff'];
const maneStops = (kind, base) =>
  kind === 0 ? RAINBOW : kind === 1 ? PASTELS : [base, shade(base, 1.14), shade(base, 0.86), base, shade(base, 1.1), shade(base, 0.9)];

// Equine head: muzzle-forward silhouette on the shared anchors, with a softer
// cheek disc so the front-facing face reads cute and rounded.
const head = (coat) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 172 162 196 138 204 Q120 210 102 204 C78 196 50 172 50 128 C50 92 64 44 120 44 Z" fill="${coat}" stroke="${S}" stroke-width="${W}"/>`;

// Pointed equine EARS (behind the head/mane). Takes (coat, inner).
const EARS = [
  (c, i) => pair(`<path d="M74 66 C60 40 58 20 66 12 C82 20 96 40 100 62 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M76 58 C68 42 66 28 70 22 C80 30 88 44 90 58 Z" fill="${i}"/>`),
  (c, i) => pair(`<path d="M78 64 C70 44 70 26 78 18 C90 28 98 46 98 62 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M80 56 C75 44 75 32 79 26 C86 34 90 46 90 56 Z" fill="${i}"/>`),
  // rounder pony ears
  (c, i) => pair(`<path d="M76 66 C64 50 62 30 74 22 C88 30 98 48 98 64 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M80 58 C73 48 74 36 80 30 C87 38 91 48 91 58 Z" fill="${i}"/>`),
];

// SIGNATURE spiral HORN on the forehead. Base sits at ~y58, tip ~y8. Takes
// (horn colour, rainbow flag). Drawn above the mane so it always shows.
const spiralLines = (x1, y1, x2, y2) => {
  // even ridges up the horn
  let d = '';
  for (let k = 1; k <= 5; k++) {
    const t = k / 6;
    const cx = x1 + (x2 - x1) * t;
    const cy = y1 + (y2 - y1) * t;
    const w = 9 * (1 - t) + 1.5;
    d += `<path d="M${(cx - w).toFixed(1)} ${(cy + 3).toFixed(1)} Q${cx.toFixed(1)} ${(cy - 3).toFixed(1)} ${(cx + w).toFixed(1)} ${(cy + 2).toFixed(1)}" fill="none" stroke="${S}" stroke-width="2" stroke-linecap="round"/>`;
  }
  return d;
};
const HORN = [
  // gold spiral
  (h) => `<path d="M110 60 C110 40 116 20 120 6 C124 20 130 40 130 60 Z" fill="${h}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` + spiralLines(110, 58, 120, 12) +
    `<circle cx="120" cy="8" r="2" fill="#fff"/>`,
  // tall slender horn
  (h) => `<path d="M112 58 C114 36 118 18 120 2 C122 18 126 36 128 58 Z" fill="${h}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` + spiralLines(112, 56, 120, 8),
  // short stubby horn
  (h) => `<path d="M110 60 C111 48 116 34 120 24 C124 34 129 48 130 60 Z" fill="${h}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` + spiralLines(110, 58, 120, 30),
  // rainbow-striped horn
  () => `<path d="M110 60 C110 40 116 20 120 6 C124 20 130 40 130 60 Z" fill="${RAINBOW[3]}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    RAINBOW.map((c, k) => {
      const y = 54 - k * 8;
      return `<path d="M${112 + k * 1.4} ${y} Q120 ${y - 5} ${128 - k * 1.4} ${y}" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`;
    }).join(''),
  // crystal horn (faceted, cool tint)
  () => `<path d="M110 60 L120 4 L130 60 Z" fill="#cdecff" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M120 4 L120 60 M110 60 L120 30 L130 60" fill="none" stroke="${S}" stroke-width="2"/><path d="M120 4 L120 30 L112 52 Z" fill="#a9dbff"/><circle cx="122" cy="16" r="1.8" fill="#fff"/>`,
];

// SIGNATURE flowing MANE framing the head — one integrated silhouette per
// side, striped with the chosen palette. Drawn BEHIND the head; a forelock
// tuft is added in front. Takes (stops[]).
const forelock = (stops) =>
  `<path d="M96 58 C92 74 100 84 108 88 C104 78 106 70 112 64 C112 74 118 82 122 86 C120 76 122 68 128 62 C130 72 134 80 140 84 C140 72 138 64 144 56 C132 48 108 48 96 58 Z" fill="${stops[3 % stops.length]}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
  `<path d="M104 60 C102 70 106 78 110 82" fill="none" stroke="${stops[0]}" stroke-width="2.5" stroke-linecap="round"/>` +
  `<path d="M130 60 C132 70 128 78 124 82" fill="none" stroke="${stops[5 % stops.length]}" stroke-width="2.5" stroke-linecap="round"/>`;

const sideMane = (stops, dpaths) =>
  dpaths.map((d, k) => `<path d="${d}" fill="${stops[k % stops.length]}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`).join('');

const MANE = [
  // full flowing curtains down both sides
  (stops) => pair(sideMane(stops, [
    'M58 92 C34 96 24 130 34 168 C40 190 58 196 66 178 C58 160 60 140 72 128 C58 124 52 108 58 92 Z',
    'M62 96 C44 104 40 132 48 160 C54 178 66 180 70 166 C62 150 64 132 74 122 C64 118 58 108 62 96 Z',
  ])) + `<path d="M120 44 C150 44 168 60 176 84 C168 76 150 72 132 74 C150 72 160 60 156 50 C144 44 132 44 120 44 Z" fill="${stops[0]}"/>`,
  // big bouncy curls framing the cheeks
  (stops) => pair(
    `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><circle cx="52" cy="104" r="20" fill="${stops[0]}"/><circle cx="46" cy="140" r="22" fill="${stops[1 % stops.length]}"/><circle cx="58" cy="176" r="19" fill="${stops[2 % stops.length]}"/></g>` +
    `<g fill="none" stroke="${S}" stroke-width="1.5" opacity="0.5"><path d="M46 98 a10 10 0 0 1 12 4"/><path d="M40 136 a11 11 0 0 1 12 4"/></g>`
  ),
  // sleek swept locks, longer on one side
  (stops) => sideMane(stops, [
    'M60 90 C36 98 30 138 44 176 C50 192 66 194 68 178 C58 156 62 132 76 120 C62 116 56 104 60 90 Z',
    'M180 90 C204 98 214 142 198 184 C192 200 174 200 172 182 C182 158 178 132 164 120 C178 116 184 104 180 90 Z',
    'M66 98 C50 108 48 140 56 166 C62 182 72 182 74 168 C66 150 68 130 78 122 Z',
  ]),
  // short tousled mane (peeks around a smaller frame)
  (stops) => pair(sideMane(stops, [
    'M64 96 C46 104 42 132 52 158 C58 172 70 172 72 158 C64 142 66 124 78 116 C66 112 60 104 64 96 Z',
  ])) + `<path d="M96 52 C112 46 128 46 144 52 C136 60 126 62 120 62 C114 62 104 60 96 52 Z" fill="${stops[4 % stops.length]}"/>`,
  // wavy scalloped curtains with visible stripes
  (stops) => pair(
    `<path d="M58 90 C32 98 26 136 38 176 C44 192 62 196 68 180 C58 158 60 138 74 126 C60 120 54 106 58 90 Z" fill="${stops[0]}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M60 100 C46 120 46 150 56 172" fill="none" stroke="${stops[2 % stops.length]}" stroke-width="4" stroke-linecap="round"/>` +
    `<path d="M52 108 C40 128 42 154 50 174" fill="none" stroke="${stops[4 % stops.length]}" stroke-width="3" stroke-linecap="round"/>`
  ),
];

// Small expression building blocks (shared eye anchors: cy 126, cx 98 / 142).
const eyeO = (cx, r = 11) =>
  `<ellipse cx="${cx}" cy="126" rx="${r - 1}" ry="${r}" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx + 1}" cy="128" r="5.5" fill="${S}"/><circle cx="${cx - 2}" cy="122" r="2.2" fill="#fff"/>`;
const lashes = (cx, dir) => `<path d="M${cx - 12 * dir} 118 q${-6 * dir} -4 ${-11 * dir} -3 M${cx - 12 * dir} 122 q${-6 * dir} -2 ${-11 * dir} -1" stroke="${S}" stroke-width="2.5" stroke-linecap="round" fill="none"/>`;
const heart = (cx, cy) =>
  `<path d="M${cx} ${cy + 9} C${cx - 11} ${cy + 1} ${cx - 10} ${cy - 9} ${cx - 4.5} ${cy - 9} ` +
  `C${cx - 2} ${cy - 9} ${cx - 0.5} ${cy - 7} ${cx} ${cy - 4.5} C${cx + 0.5} ${cy - 7} ${cx + 2} ${cy - 9} ${cx + 4.5} ${cy - 9} ` +
  `C${cx + 10} ${cy - 9} ${cx + 11} ${cy + 1} ${cx} ${cy + 9} Z" fill="#ff5d8f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const xeye = (cx, cy) =>
  `<path d="M${cx - 8} ${cy - 8} L${cx + 8} ${cy + 8} M${cx + 8} ${cy - 8} L${cx - 8} ${cy + 8}" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`;
const tear = (cx) =>
  `<path d="M${cx} 140 C${cx - 4} 150 ${cx - 4} 156 ${cx} 158 C${cx + 4} 156 ${cx + 4} 150 ${cx} 140 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;

// EYES — avataaars-grade set with long lashes; plus a sparkle-star theme eye.
const EYES = [
  // round open with lashes
  () => eyeO(98) + eyeO(142) + lashes(98, 1) + lashes(142, -1),
  // hearts
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X
  () => xeye(98, 126) + xeye(142, 126),
  // crying tears
  () => eyeO(98) + eyeO(142) + tear(92) + tear(148),
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142) + lashes(142, -1),
  // squint-happy
  () => `<path d="M87 128 Q98 116 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 116 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  () => `<ellipse cx="97" cy="126" rx="13" ry="15" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="128" r="5" fill="${S}"/><ellipse cx="143" cy="126" rx="13" ry="15" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="128" r="5" fill="${S}"/>`,
  // closed content
  () => `<path d="M88 123 Q98 132 108 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 123 Q142 132 152 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side glance
  () => `<ellipse cx="98" cy="126" rx="10" ry="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="5" fill="${S}"/><ellipse cx="142" cy="126" rx="10" ry="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="5" fill="${S}"/>`,
  // sparkle-star — starry-eyed with magic
  () => pair(`<ellipse cx="98" cy="126" rx="11" ry="12" fill="#fff" stroke="${S}" stroke-width="3"/><path d="M98 118 l2.5 5.5 6 0.6 -4.5 4 1.4 5.9 -5.4 -3.2 -5.4 3.2 1.4 -5.9 -4.5 -4 6 -0.6 Z" fill="#ff5d8f"/>`),
];

// BROWS — light expressive brows (~y104). Several + none.
const BROWS = [
  () => '',
  () => `<path d="M86 106 q12 -6 24 -1" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M130 105 q12 -5 24 1" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  () => `<path d="M86 100 q12 -8 24 -2" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M130 98 q12 -6 24 2" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  () => `<path d="M86 104 q12 6 24 2" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M130 106 q12 -4 24 -2" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
];

// Soft MUZZLE with NOSTRILS carrying the avataaars-grade expression set.
// Takes (coat, inner, rainbow stops for the gag). Muzzle patch ~y150..178.
const muzzlePatch = (c, i) =>
  `<ellipse cx="120" cy="164" rx="30" ry="22" fill="${i}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="108" cy="158" rx="3.2" ry="4.6" fill="${S}"/><ellipse cx="132" cy="158" rx="3.2" ry="4.6" fill="${S}"/>`;
const MOUTH = [
  // smile
  (c, i) => muzzlePatch(c, i) + `<path d="M106 170 Q120 180 134 170" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  // big laugh — open, tongue + teeth
  (c, i) => muzzlePatch(c, i) + `<path d="M104 168 Q120 172 136 168 Q134 186 120 188 Q106 186 104 168 Z" fill="#a5283b" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M104 168 q16 3 32 0 l-1 5 q-15 3 -30 0 Z" fill="#fff"/><path d="M112 184 q8 5 16 0 q-8 6 -16 0 Z" fill="#e5738a"/>`,
  // scream — big oval gape
  (c, i) => muzzlePatch(c, i) + `<ellipse cx="120" cy="172" rx="13" ry="15" fill="#7a2233" stroke="${S}" stroke-width="3.5"/><path d="M110 182 q10 7 20 0 q-10 8 -20 0 Z" fill="#e5738a"/>`,
  // grimace — teeth grid
  (c, i) => muzzlePatch(c, i) + `<rect x="102" y="166" width="36" height="12" rx="4" fill="#fff" stroke="${S}" stroke-width="2.5"/><path d="M110 166 v12 M120 166 v12 M130 166 v12" stroke="${S}" stroke-width="1.5"/>`,
  // tongue out — blep
  (c, i) => muzzlePatch(c, i) + `<path d="M106 168 Q120 176 134 168" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>` +
    `<path d="M114 173 Q113 188 122 188 Q131 188 130 173 Q122 178 114 173 Z" fill="#ff9ab0" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // RAINBOW-VOMIT — the classic meme, a bright rainbow arc pouring out
  (c, i) => muzzlePatch(c, i) + `<path d="M104 166 Q120 176 136 166 Q132 178 120 180 Q108 178 104 166 Z" fill="#7a2233" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    RAINBOW.map((col, k) => `<path d="M${110 + k} 176 C${104 + k * 0.5} 190 ${104 + k} 202 ${112 + k} 214" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round"/>`).join('') +
    `<g fill="none" stroke-width="5" stroke-linecap="round">` +
    RAINBOW.map((col, k) => `<path d="M${118 + k} 178 C${126 - k * 0.3} 192 ${128 + k} 204 ${124 + k} 216" stroke="${col}"/>`).join('') + `</g>` +
    `<circle cx="112" cy="216" r="2.6" fill="${RAINBOW[0]}"/><circle cx="130" cy="214" r="2.4" fill="${RAINBOW[5]}"/>`,
  // eating / chewing — puffed cheeks + wavy seam
  (c, i) => `<circle cx="94" cy="162" r="12" fill="${c}" stroke="${S}" stroke-width="3"/><circle cx="146" cy="162" r="12" fill="${c}" stroke="${S}" stroke-width="3"/>` +
    muzzlePatch(c, i) + `<path d="M106 170 q7 5 14 0 q7 5 14 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  // sad frown
  (c, i) => muzzlePatch(c, i) + `<path d="M106 178 Q120 166 134 178" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  // serious line
  (c, i) => muzzlePatch(c, i) + `<path d="M104 172 h32" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  // disbelief wavy
  (c, i) => muzzlePatch(c, i) + `<path d="M102 172 q6 -6 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  // neigh — open grin baring big flat teeth (theme)
  (c, i) => muzzlePatch(c, i) + `<path d="M104 166 Q120 170 136 166 L136 178 Q120 184 104 178 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M113 167 v15 M120 168 v16 M127 167 v15" stroke="${S}" stroke-width="1.8"/>`,
  // gasp — small round o with a sparkle
  (c, i) => muzzlePatch(c, i) + `<ellipse cx="120" cy="173" rx="6" ry="8" fill="#7a2233" stroke="${S}" stroke-width="3"/><path d="M140 160 l1.5 3 3 1.5 -3 1.5 -1.5 3 -1.5 -3 -3 -1.5 3 -1.5 Z" fill="#ffd23f"/>`,
];

// Cheek BLUSH (mostly present — it's cute). Several + none.
const BLUSH = [
  () => '',
  () => `<ellipse cx="80" cy="150" rx="10" ry="6" fill="#ff9ab8" opacity="0.6"/><ellipse cx="160" cy="150" rx="10" ry="6" fill="#ff9ab8" opacity="0.6"/>`,
  () => `<circle cx="80" cy="152" r="8" fill="#ff8fb0" opacity="0.55"/><circle cx="160" cy="152" r="8" fill="#ff8fb0" opacity="0.55"/><circle cx="77" cy="149" r="2.5" fill="#fff" opacity="0.6"/><circle cx="157" cy="149" r="2.5" fill="#fff" opacity="0.6"/>`,
  () => `<g fill="#ff9ab8" opacity="0.6"><path d="M74 148 l3 6 3 -6 3 6 3 -6" stroke="#ff9ab8" stroke-width="3" stroke-linecap="round" fill="none"/><path d="M152 148 l3 6 3 -6 3 6 3 -6" stroke="#ff9ab8" stroke-width="3" stroke-linecap="round" fill="none"/></g>`,
];

// Sparkles & stars floating around (mostly present — magic!). Several + none.
const star = (x, y, r, c) =>
  `<path d="M${x} ${y - r} L${(x + r * 0.3).toFixed(1)} ${(y - r * 0.3).toFixed(1)} L${x + r} ${y} L${(x + r * 0.3).toFixed(1)} ${(y + r * 0.3).toFixed(1)} L${x} ${y + r} L${(x - r * 0.3).toFixed(1)} ${(y + r * 0.3).toFixed(1)} L${x - r} ${y} L${(x - r * 0.3).toFixed(1)} ${(y - r * 0.3).toFixed(1)} Z" fill="${c}"/>`;
const SPARKLES = [
  () => '',
  () => star(46, 96, 7, '#ffd23f') + star(196, 108, 6, '#ffd23f') + star(58, 60, 4, '#fff') + star(188, 66, 4, '#fff') + star(206, 150, 5, '#ffd23f'),
  () => star(44, 120, 6, '#ff9ec8') + star(198, 92, 6, '#a0e7ff') + star(64, 52, 5, '#bdb2ff') + star(178, 52, 4, '#ffd23f') + `<circle cx="52" cy="150" r="2.5" fill="#fff"/><circle cx="192" cy="140" r="2.5" fill="#fff"/>`,
  () => `<g fill="#ffffff">${[[48, 100], [196, 112], [60, 64], [186, 60], [40, 140], [204, 148]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4"/>`).join('')}</g>` +
    star(48, 100, 5, '#ffd23f') + star(196, 112, 5, '#ff9ec8'),
];

// Rainbow arc behind the head (mostly none).
const RAINBOWARC = [
  () => '',
  () => '',
  () => `<g fill="none" stroke-width="6">${RAINBOW.map((c, k) => `<path d="M${24 + k * 6} 210 A${96 - k * 6} ${96 - k * 6} 0 0 1 ${216 - k * 6} 210" stroke="${c}"/>`).join('')}</g>`,
  () => `<g fill="none" stroke-width="5" opacity="0.9">${RAINBOW.map((c, k) => `<path d="M${30 + k * 5} 214 A${90 - k * 5} ${90 - k * 5} 0 0 1 ${210 - k * 5} 214" stroke="${c}"/>`).join('')}</g><g fill="#fff"><circle cx="30" cy="212" r="8"/><circle cx="210" cy="212" r="8"/></g>`,
];

// Optional TOPPER on/near the horn & mane: flower, bell collar, butterfly.
const TOPPER = [
  () => '',
  () => '',
  // flower tucked by the ear
  () => `<g transform="translate(158 66)"><g fill="#ff8fb0" stroke="${S}" stroke-width="2">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-8" rx="6" ry="8" transform="rotate(${a})"/>`).join('')}</g><circle cx="0" cy="0" r="4.5" fill="#ffd23f" stroke="${S}" stroke-width="1.5"/></g>`,
  // bell collar under the chin
  () => `<path d="M78 200 Q120 218 162 200" fill="none" stroke="#ff6fa5" stroke-width="9" stroke-linecap="round"/><circle cx="120" cy="212" r="7" fill="#ffd23f" stroke="${S}" stroke-width="2.5"/><path d="M120 209 v6" stroke="${S}" stroke-width="1.5"/><circle cx="120" cy="210" r="1.6" fill="${S}"/>`,
  // butterfly perched on the horn
  () => `<g transform="translate(120 14)" stroke="${S}" stroke-width="2" stroke-linejoin="round"><path d="M0 0 C-14 -12 -22 -6 -20 4 C-18 12 -8 12 0 4 Z" fill="#a0e7ff"/><path d="M0 0 C14 -12 22 -6 20 4 C18 12 8 12 0 4 Z" fill="#ffb3e0"/><path d="M0 -4 L0 8" stroke-width="2.5"/><path d="M0 -4 q-4 -6 -8 -7 M0 -4 q4 -6 8 -7" fill="none" stroke-width="1.8"/></g>`,
  // tiny crown between the ears
  () => `<path d="M100 40 L104 22 L112 34 L120 18 L128 34 L136 22 L140 40 Z" fill="#ffd23f" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="120" cy="24" r="2.4" fill="#ff5d8f"/><circle cx="104" cy="26" r="1.8" fill="#ff5d8f"/><circle cx="136" cy="26" r="1.8" fill="#ff5d8f"/>`,
];

const CATS = { bg: BG, coat: COAT, hornColor: HORNC, maneKind: [0, 1, 2, 3], rainbowArc: RAINBOWARC, ears: EARS, mane: MANE, brows: BROWS, eyes: EYES, mouth: MOUTH, blush: BLUSH, horn: HORN, topper: TOPPER, sparkles: SPARKLES };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const coat = p('coat');
  const inner = innerFor(coat);
  const bg = normColor(options.backgroundColor) || p('bg');
  const maneKind = p('maneKind');
  const stops = maneStops(maneKind, MANEBASE[idx(seed, 'maneBase', MANEBASE.length)]);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('rainbowArc')(),
    p('sparkles')(),
    p('ears')(coat, inner),
    p('mane')(stops),
    head(coat),
    forelock(stops),
    p('blush')(),
    p('brows')(),
    p('eyes')(),
    p('mouth')(coat, inner),
    p('horn')(p('hornColor')),
    p('topper')(),
  ];
  return svgDoc(options.size, layers);
}
