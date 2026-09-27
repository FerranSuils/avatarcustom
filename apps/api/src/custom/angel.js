/*!
 * "angel" — seed-composed 2D avatar style. Serene celestial angels.
 * Authored on the shared 240×240 template (face at cx=120, same anchors as
 * suils.js) so every combination composes: feathered wing tips peek behind the
 * shoulders (back layer), a glowing halo hovers above the crown, soft wavy hair
 * frames a gentle face. Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('angel');
const S = '#111';
const W = 4;
const E = '#c8c2b6'; // soft feather edge — gentler than the crisp face outline

// Diverse, soft complexions.
const SKIN = ['#ffe3c9', '#f8d3b0', '#f0c6a0', '#e8b98c', '#d99a6c', '#c68642', '#a86a3c', '#8d5524', '#6d4326', '#fceadb', '#e5a984'];
// Blonde, golden, light brown, auburn, white, silver, and gentle pastels.
const HAIRC = ['#f2e2b0', '#e7c884', '#d8a866', '#b5794a', '#9c4a2e', '#f6f1e7', '#e6ddd2', '#f5c7d6', '#bcd7f0', '#d9c2ec'];
// Soft skies, creams, dawn pinks, pale golds, gentle pastels.
const BG = ['#eaf4fb', '#fdf6e3', '#fce9ef', '#fdf3d8', '#f0eafb', '#e6f7f0', '#fbeee6', '#eef1fb', '#f9f2fb', '#e9f6fb', '#fdeef0', '#f4f8ea', '#fef8ee'];
// Halo hues: warm gold, bright gold, amber, silver, deep silver, rose — all
// saturated enough to read against the pale backgrounds.
const HALOC = ['#f4cf5e', '#ffcf33', '#f0b429', '#cfd4de', '#b0b7c6', '#e6a6bd'];
// Wing hues: whites and creams, a few faintly tinted.
const WINGC = ['#ffffff', '#fbf6ee', '#f4efe6', '#eef4fb', '#fbeef4', '#f1ecfb'];

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// Mirror a left-side fragment across the vertical centre line x=120.
const mirror = (inner) => `${inner}<g transform="translate(240 0) scale(-1 1)">${inner}</g>`;

// A wing = a fan of elongated feather ellipses; drawn on the left, mirrored right.
const feathers = (c, arr) =>
  mirror(`<g fill="${c}" stroke="${E}" stroke-width="2">` +
    arr.map(([x, y, rx, ry, r]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${r} ${x} ${y})"/>`).join('') +
    `</g>`);

// Feathered wing tips peeking behind both shoulders (back layer).
const WINGS = [
  () => '',
  // soft folded tips
  (c) => feathers(c, [[62, 152, 9, 22, -30], [50, 168, 9, 24, -18], [40, 184, 9, 24, -6], [34, 200, 8, 20, 4]]),
  // spread
  (c) => feathers(c, [[64, 128, 9, 24, -46], [50, 144, 10, 28, -34], [38, 162, 10, 30, -20], [28, 182, 9, 28, -8], [26, 200, 8, 22, 2]]),
  // upswept
  (c) => feathers(c, [[66, 150, 9, 22, -52], [54, 134, 9, 26, -60], [42, 120, 9, 26, -70], [32, 110, 8, 22, -80]]),
  // drooped long
  (c) => feathers(c, [[68, 148, 8, 22, -16], [58, 166, 8, 26, -10], [50, 184, 8, 28, -4], [44, 202, 7, 24, 2]]),
  // layered, two rows
  (c) => feathers(c, [[64, 130, 8, 20, -44], [52, 144, 9, 24, -32], [40, 160, 9, 26, -20], [30, 178, 8, 26, -8], [28, 196, 7, 20, 2], [58, 152, 7, 16, -28], [46, 168, 7, 18, -16]]),
];

// A ring drawn as: soft colour glow (widest) + dark keyline (so it reads on any
// pale background) + the bright colour on top.
const haloRing = (c, rx, ry, sw) =>
  `<ellipse cx="120" cy="30" rx="${rx}" ry="${ry}" fill="none" stroke="${c}" stroke-width="${sw + 4}" opacity="0.25"/>` +
  `<ellipse cx="120" cy="30" rx="${rx}" ry="${ry}" fill="none" stroke="#5a4410" stroke-width="${sw + 1.6}" opacity="0.35"/>` +
  `<ellipse cx="120" cy="30" rx="${rx}" ry="${ry}" fill="none" stroke="${c}" stroke-width="${sw}"/>`;

// A glowing halo hovering just above the crown (cx120, ~y30). Present most of
// the time (two 'none').
const HALO = [
  () => '',
  () => '',
  // solid glowing ring
  (c) => haloRing(c, 36, 11, 5),
  // double ring
  (c) => haloRing(c, 38, 12, 4) + haloRing(c, 27, 8, 3),
  // glowing dotted
  (c) => `<ellipse cx="120" cy="30" rx="36" ry="11" fill="none" stroke="${c}" stroke-width="9" opacity="0.2"/><g fill="${c}" stroke="#5a4410" stroke-width="0.8">` +
    Array.from({ length: 14 }, (_, i) => {
      const a = (i / 14) * Math.PI * 2;
      const x = (120 + 36 * Math.cos(a)).toFixed(1);
      const y = (30 + 11 * Math.sin(a)).toFixed(1);
      return `<circle cx="${x}" cy="${y}" r="2.6"/>`;
    }).join('') + `</g>`,
  // tilted ring
  (c) => `<g transform="rotate(-13 120 30)">${haloRing(c, 37, 10, 5)}</g>`,
  // thin bright ring with soft fill-glow and a highlight
  (c) => `<ellipse cx="120" cy="30" rx="34" ry="10" fill="${c}" opacity="0.16"/>${haloRing(c, 34, 10, 4)}<ellipse cx="112" cy="26" rx="9" ry="2.6" fill="#ffffff" opacity="0.6"/>`,
  // soft rainbow (dotted)
  () => `<ellipse cx="120" cy="30" rx="37" ry="11" fill="none" stroke="#e8c86a" stroke-width="8" opacity="0.18"/><g stroke="#5a4410" stroke-width="0.7">` +
    Array.from({ length: 12 }, (_, i) => {
      const cols = ['#f19cb0', '#f6bd7e', '#f2df7e', '#a6dca6', '#93c2ec', '#c9a6e4'];
      const a = (i / 12) * Math.PI * 2;
      const x = (120 + 37 * Math.cos(a)).toFixed(1);
      const y = (30 + 11 * Math.sin(a)).toFixed(1);
      return `<circle cx="${x}" cy="${y}" r="3.2" fill="${cols[i % cols.length]}"/>`;
    }).join('') + `</g>`,
];

// Soft wavy / curly hair.
const HAIR = [
  // soft wavy bob
  (c) => `<path d="M50 120 C50 66 82 40 120 40 C158 40 190 66 190 120 C190 98 172 82 150 86 C150 66 90 66 90 86 C68 82 50 98 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M50 116 C46 142 50 166 60 184 C62 172 60 158 62 146 C56 138 50 128 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M190 116 C194 142 190 166 180 184 C178 172 180 158 178 146 C184 138 190 128 188 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // loose curls framing the face
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="70" cy="80" r="20"/><circle cx="100" cy="62" r="22"/><circle cx="140" cy="62" r="22"/><circle cx="170" cy="80" r="20"/><circle cx="60" cy="112" r="16"/><circle cx="180" cy="112" r="16"/><path d="M58 112 C58 78 86 52 120 52 C154 52 182 78 182 112 C182 96 168 86 150 88 C150 72 90 72 90 88 C72 86 58 96 58 112 Z"/></g>`,
  // long wavy with side locks
  (c) => `<path d="M48 122 C48 68 82 40 120 40 C158 40 192 68 192 122 C192 100 176 84 152 88 C152 66 88 66 88 88 C64 84 48 100 48 122 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M50 110 C42 150 46 184 56 202 C64 194 66 178 70 158 C62 140 56 124 58 110 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M190 110 C198 150 194 184 184 202 C176 194 174 178 170 158 C178 140 184 124 182 110 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // short pixie waves
  (c) => `<path d="M54 116 C54 70 84 44 120 44 C156 44 186 70 186 116 C180 104 170 98 160 102 C158 90 150 84 140 88 C136 78 126 76 118 82 C112 76 100 78 98 88 C88 84 78 90 78 100 C68 98 58 104 54 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // centre-part gentle waves
  (c) => `<path d="M50 120 C50 66 82 40 120 40 C158 40 190 66 190 120 C190 100 176 86 156 88 L124 92 L120 100 L116 92 L84 88 C64 86 50 100 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 46 v44" fill="none" stroke="${S}" stroke-width="2.5" opacity="0.35"/><path d="M52 118 C48 140 50 160 58 176 C60 164 58 150 62 140 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M188 118 C192 140 190 160 182 176 C180 164 182 150 178 140 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // ringlet curls down the sides
  (c) => `<path d="M54 116 C54 68 84 42 120 42 C156 42 186 68 186 116 C186 98 170 86 150 88 C150 70 90 70 90 88 C70 86 54 98 54 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="56" cy="132" r="12"/><circle cx="52" cy="152" r="11"/><circle cx="58" cy="170" r="10"/><circle cx="184" cy="132" r="12"/><circle cx="188" cy="152" r="11"/><circle cx="182" cy="170" r="10"/></g>`,
  // voluminous curly crown
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="120" cy="66" r="30"/><circle cx="82" cy="80" r="24"/><circle cx="158" cy="80" r="24"/><circle cx="66" cy="104" r="18"/><circle cx="174" cy="104" r="18"/><path d="M60 116 C60 84 86 62 120 62 C154 62 180 84 180 116 C180 100 166 90 150 92 C150 76 90 76 90 92 C74 90 60 100 60 116 Z"/></g>`,
  // wavy with flipped ends
  (c) => `<path d="M50 120 C50 66 82 40 120 40 C158 40 190 66 190 120 C190 98 172 84 150 88 C150 66 90 66 90 88 C68 84 50 98 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M52 116 C46 146 48 176 40 196 C54 194 62 178 66 160 C60 146 56 130 58 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M188 116 C194 146 192 176 200 196 C186 194 178 178 174 160 C180 146 184 130 182 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

// Gentle eyes.
const EYES = [
  // content, closed (soft down-curve)
  () => `<path d="M86 124 q12 8 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 124 q12 8 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // soft-open with a sparkle
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="127" r="5" fill="${S}"/><circle cx="95" cy="123" r="2" fill="#fff"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="127" r="5" fill="${S}"/><circle cx="139" cy="123" r="2" fill="#fff"/>`,
  // downcast, serene
  () => `<path d="M86 123 q12 -5 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="130" r="3.2" fill="${S}"/><path d="M130 123 q12 -5 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="130" r="3.2" fill="${S}"/>`,
  // starry (four-point sparkle pupils)
  () => `<circle cx="98" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><path d="M98 119 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 Z" fill="${S}"/><circle cx="142" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><path d="M142 119 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 Z" fill="${S}"/>`,
  // soft almond, open
  () => `<ellipse cx="98" cy="126" rx="12" ry="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="4.5" fill="${S}"/><ellipse cx="142" cy="126" rx="12" ry="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="4.5" fill="${S}"/>`,
  // gentle closed, upward (happy)
  () => `<path d="M86 128 q12 -8 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 128 q12 -8 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big doe eyes, double sparkle
  () => `<circle cx="97" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="128" r="6" fill="${S}"/><circle cx="95" cy="123" r="2.4" fill="#fff"/><circle cx="101" cy="131" r="1.4" fill="#fff"/><circle cx="143" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="145" cy="128" r="6" fill="${S}"/><circle cx="141" cy="123" r="2.4" fill="#fff"/><circle cx="147" cy="131" r="1.4" fill="#fff"/>`,
];

// Soft rounded brows.
const BROWS = [
  () => `<path d="M86 106 q12 -6 24 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M130 106 q12 -6 24 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  () => `<path d="M86 104 q12 -8 24 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M130 104 q12 -8 24 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  () => `<path d="M87 107 q11 -3 23 -1" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M130 106 q12 -2 23 1" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<path d="M88 106 h22" stroke="${S}" stroke-width="3" stroke-linecap="round" opacity="0.8"/><path d="M130 106 h22" stroke="${S}" stroke-width="3" stroke-linecap="round" opacity="0.8"/>`,
  // gentle, inner-raised (sweet)
  () => `<path d="M86 108 q12 -4 24 -3" fill="none" stroke="${S}" stroke-width="3.2" stroke-linecap="round"/><path d="M130 105 q12 1 24 3" fill="none" stroke="${S}" stroke-width="3.2" stroke-linecap="round"/>`,
];

// Small, delicate noses.
const NOSE = [
  () => '',
  () => `<circle cx="120" cy="144" r="2.6" fill="${S}"/>`,
  () => `<path d="M120 134 q-4 9 -2 12 q2 2 4 0" fill="none" stroke="${S}" stroke-width="2.6" stroke-linecap="round"/>`,
  () => `<path d="M116 144 q4 3 8 0" fill="none" stroke="${S}" stroke-width="2.6" stroke-linecap="round"/>`,
  () => `<circle cx="116" cy="143" r="1.6" fill="${S}"/><circle cx="124" cy="143" r="1.6" fill="${S}"/>`,
];

// Gentle mouths.
const MOUTH = [
  // serene closed smile
  () => `<path d="M106 164 Q120 176 134 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // soft open smile
  () => `<path d="M108 162 Q120 176 132 162 Q120 170 108 162 Z" fill="#e79aa5" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>`,
  // gentle 'o'
  () => `<ellipse cx="120" cy="167" rx="6" ry="7.5" fill="#e79aa5" stroke="${S}" stroke-width="3.5"/>`,
  // content soft line-smile
  () => `<path d="M108 166 q12 5 24 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  // small rosy lips
  () => `<path d="M110 165 Q120 172 130 165" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M114 162 q6 4 12 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round" opacity="0.6"/>`,
  // peaceful tiny smile
  () => `<path d="M112 165 q8 6 16 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
];

// Optional rosy blush.
const BLUSH = [
  () => '',
  () => '',
  () => `<ellipse cx="82" cy="150" rx="9" ry="5" fill="#ffb3bd" opacity="0.55"/><ellipse cx="158" cy="150" rx="9" ry="5" fill="#ffb3bd" opacity="0.55"/>`,
];

// Optional celestial accessories.
const ACCESSORY = [
  () => '',
  () => '',
  // a tiny floating star
  () => `<path d="M176 60 l3 7 l7 3 l-7 3 l-3 7 l-3 -7 l-7 -3 l7 -3 Z" fill="#f6d24a" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`,
  // a laurel sprig at the temple
  () => `<g stroke="#7fae6a" stroke-width="2.5"><path d="M60 84 C50 96 48 112 54 128" fill="none"/><g fill="#8fc07a"><ellipse cx="52" cy="98" rx="4" ry="7" transform="rotate(-40 52 98)"/><ellipse cx="50" cy="110" rx="4" ry="7" transform="rotate(-20 50 110)"/><ellipse cx="52" cy="122" rx="4" ry="7" transform="rotate(0 52 122)"/></g></g>`,
  // cheek freckles
  () => `<g fill="#b5794a" opacity="0.5">${[[98, 150], [106, 154], [90, 154], [142, 150], [134, 154], [150, 154]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2"/>`).join('')}</g>`,
  // a scattering of sparkles
  () => `<g fill="#fff6cf" stroke="#f0d98a" stroke-width="1"><path d="M60 60 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 Z"/><path d="M182 96 l1.6 4 l4 1.6 l-4 1.6 l-1.6 4 l-1.6 -4 l-4 -1.6 l4 -1.6 Z"/><path d="M64 150 l1.4 3.5 l3.5 1.4 l-3.5 1.4 l-1.4 3.5 l-1.4 -3.5 l-3.5 -1.4 l3.5 -1.4 Z"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, haloColor: HALOC, wingColor: WINGC, wings: WINGS, halo: HALO, hair: HAIR, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, blush: BLUSH, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const haloc = p('haloColor');
  const wingc = p('wingColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('wings')(wingc),
    ears(skin),
    head(skin),
    p('blush')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(),
    p('hair')(hairc),
    // The halo floats in front so the signature stays visible above any hair.
    p('halo')(haloc),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
