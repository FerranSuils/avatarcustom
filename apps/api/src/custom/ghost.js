/*!
 * "ghost" — seed-composed 2D avatar style. Cute floating cartoon ghosts.
 * The "base" is a rounded ghost sheet with a wavy bottom edge, authored on
 * one template (viewBox 0 0 240 240, face at cx=120) so every combination
 * fits. Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('ghost');
const S = '#3b3b4d';
const W = 3;
const GOLD = '#f4c14e';

// Semi-transparent sheet — white plus soft pastels read well on darker/pastel bg.
const BODYC = ['#ffffff', '#f4f6fb', '#e8eefc', '#eafcf3', '#fdeaf3', '#f3eafd', '#fff6e6', '#eafaff', '#fde8ea', '#eef0f6'];
const BG = ['#3a3a5c', '#2c2c44', '#4a4a6a', '#5b4b8a', '#26355e', '#3e2c4a', '#a3b8e8', '#f6c6d8', '#c6e8d8', '#e8d8f6', '#2b2b3d', '#546a7b'];

// Little stubby arms — drawn behind the sheet so only the tips poke out.
const ARMS = [
  () => '',
  () => '',
  // held out to the sides
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round" opacity="0.92"><path d="M62 150 Q38 146 36 162 Q50 162 66 158 Z"/><path d="M178 150 Q202 146 204 162 Q190 162 174 158 Z"/></g>`,
  // raised up (boo!)
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round" opacity="0.92"><path d="M64 122 Q44 108 46 92 Q58 98 70 118 Z"/><path d="M176 122 Q196 108 194 92 Q182 98 170 118 Z"/></g>`,
  // one waving, one out
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round" opacity="0.92"><path d="M64 120 Q46 104 50 88 Q60 96 70 116 Z"/><path d="M178 152 Q202 150 204 164 Q190 164 174 160 Z"/></g>`,
];

// Rounded dome + wavy bottom hem. `c` is the sheet color; opacity gives the
// spooky semi-transparent look.
const BODY = [
  (c) => `<path d="M56 118 C56 72 84 46 120 46 C156 46 184 72 184 118 L184 194 C184 204 176 206 170 198 C164 190 156 190 150 198 C144 206 136 206 130 198 C124 190 116 190 110 198 C104 206 96 206 90 198 C84 190 76 190 70 198 C64 206 56 204 56 194 Z" fill="${c}" opacity="0.92" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // taller, smaller ripples
  (c) => `<path d="M62 116 C62 66 88 44 120 44 C152 44 178 66 178 116 L178 196 Q172 204 166 196 Q160 188 154 196 Q148 204 142 196 Q136 188 130 196 Q124 204 118 196 Q112 188 106 196 Q100 204 94 196 Q88 188 82 196 Q76 204 70 196 Q66 192 62 198 Z" fill="${c}" opacity="0.92" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // wide, big rounded waves
  (c) => `<path d="M48 122 C48 76 82 48 120 48 C158 48 192 76 192 122 L192 190 C192 206 178 208 168 194 C158 182 148 182 138 194 C128 206 112 206 102 194 C92 182 82 182 72 194 C62 208 48 206 48 190 Z" fill="${c}" opacity="0.92" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // rounder blob, uneven hem
  (c) => `<path d="M54 126 C54 78 82 44 120 44 C158 44 186 78 186 126 L186 192 C186 202 179 204 173 197 C167 190 159 202 151 199 C144 196 141 190 133 195 C127 199 119 199 113 194 C107 189 100 202 92 199 C85 196 82 190 76 196 C70 202 54 202 54 190 Z" fill="${c}" opacity="0.92" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // three fat teardrop tails
  (c) => `<path d="M58 120 C58 72 86 46 120 46 C154 46 182 72 182 120 L182 188 C182 206 156 206 148 190 C142 180 130 180 124 192 C120 200 118 200 114 192 C108 180 96 180 90 190 C82 206 58 206 58 188 Z" fill="${c}" opacity="0.92" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
];

const EYES = [
  // big oval eyes with a highlight
  () => `<ellipse cx="98" cy="124" rx="8" ry="11" fill="${S}"/><circle cx="95" cy="120" r="3" fill="#fff"/><ellipse cx="142" cy="124" rx="8" ry="11" fill="${S}"/><circle cx="139" cy="120" r="3" fill="#fff"/>`,
  // simple dots
  () => `<circle cx="98" cy="126" r="6" fill="${S}"/><circle cx="142" cy="126" r="6" fill="${S}"/>`,
  // sparkly
  () => `<circle cx="98" cy="126" r="9" fill="${S}"/><circle cx="94" cy="122" r="3" fill="#fff"/><circle cx="101" cy="129" r="1.5" fill="#fff"/><circle cx="142" cy="126" r="9" fill="${S}"/><circle cx="138" cy="122" r="3" fill="#fff"/><circle cx="145" cy="129" r="1.5" fill="#fff"/>`,
  // happy closed ^ ^
  () => `<path d="M90 128 Q98 119 106 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M134 128 Q142 119 150 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // wide surprised
  () => `<circle cx="98" cy="126" r="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="3.5" fill="${S}"/><circle cx="142" cy="126" r="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="3.5" fill="${S}"/>`,
  // winking
  () => `<path d="M90 126 Q98 133 106 126" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="142" cy="125" rx="7" ry="10" fill="${S}"/><circle cx="139" cy="121" r="2.5" fill="#fff"/>`,
  // excited > <
  () => `<path d="M92 120 L104 126 L92 132" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M148 120 L136 126 L148 132" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
  // sleepy lines
  () => `<path d="M90 126 q8 4 16 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M134 126 q8 4 16 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

const MOUTH = [
  // small open o
  () => `<ellipse cx="120" cy="166" rx="6" ry="8" fill="${S}"/>`,
  // wide smile
  () => `<path d="M104 160 Q120 176 136 160" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // little smile
  () => `<path d="M112 164 Q120 170 128 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // cat :3
  () => `<path d="M112 163 q4 5 8 0 q4 5 8 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big grin
  () => `<path d="M104 160 Q120 180 136 160 Z" fill="${S}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // wavy uwu
  () => `<path d="M108 165 q6 -6 12 0 q6 6 12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // tiny line
  () => `<path d="M114 166 h12" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // spooky open oval
  () => `<ellipse cx="120" cy="168" rx="9" ry="12" fill="${S}"/>`,
];

const TOPPER = [
  () => '',
  () => '',
  // witch hat
  () => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><ellipse cx="120" cy="48" rx="40" ry="9" fill="#4a3a6a"/><path d="M120 8 L140 46 L100 46 Z" fill="#4a3a6a"/><rect x="100" y="40" width="40" height="8" fill="#2a1e3d"/><rect x="114" y="40" width="12" height="8" fill="${GOLD}"/></g>`,
  // bow
  () => `<g stroke="${S}" stroke-width="2.5" stroke-linejoin="round" fill="#f06fa0"><path d="M120 38 L100 26 L100 50 Z"/><path d="M120 38 L140 26 L140 50 Z"/><circle cx="120" cy="38" r="6"/></g>`,
  // party hat
  () => `<g stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M120 6 L138 46 L102 46 Z" fill="#f4c14e"/><circle cx="120" cy="6" r="5" fill="#f06fa0"/><path d="M110 28 h20 M106 38 h28" stroke="#fff" stroke-width="2" fill="none"/></g>`,
  // tiny top hat
  () => `<g stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><ellipse cx="120" cy="46" rx="34" ry="7" fill="#22222e"/><rect x="99" y="16" width="42" height="30" rx="2" fill="#22222e"/><rect x="99" y="37" width="42" height="7" fill="#c0392b"/></g>`,
  // flower
  () => `<g stroke="${S}" stroke-width="2"><g fill="#f6a5c0">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="120" cy="26" rx="6" ry="10" transform="rotate(${a} 120 36)"/>`).join('')}</g><circle cx="120" cy="36" r="5" fill="${GOLD}"/></g>`,
];

const BLUSH = [
  () => '',
  () => '',
  () => `<ellipse cx="80" cy="140" rx="8" ry="5" fill="#ff9ec4" opacity="0.55"/><ellipse cx="160" cy="140" rx="8" ry="5" fill="#ff9ec4" opacity="0.55"/>`,
];

const CATS = { bg: BG, bodyColor: BODYC, arms: ARMS, body: BODY, blush: BLUSH, eyes: EYES, mouth: MOUTH, topper: TOPPER };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const bodyc = p('bodyColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('arms')(bodyc),
    p('body')(bodyc),
    p('blush')(),
    p('eyes')(),
    p('mouth')(),
    p('topper')(),
  ];
  return svgDoc(options.size, layers);
}
