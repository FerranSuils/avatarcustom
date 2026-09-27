/*!
 * "hologram" — seed-composed 2D avatar style. A holographic projection of a
 * sleek AI / person: a translucent glowing head cast up from a projector
 * emitter disc, wrapped in horizontal scan lines, an outer glow and glitch
 * slivers. Everything renders in one hologram hue (cyan / pink / purple /
 * green / amber / blue). The expressive face stays centered on the shared
 * anchors (cx=120, eyes cy≈120 at cx 98/142, mouth ~y150) so every
 * combination lines up inside the projection. Add entries to any array.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('hologram');

// Hologram hues (bright core colours) and dark projection backdrops.
const HUE = ['#35e6ff', '#ff5ad0', '#b06cff', '#4dffb0', '#ffc24a', '#4aa8ff', '#2ff0c8', '#ff7a5a'];
const BG = ['#050912', '#07101f', '#0a0a16', '#08131a', '#0c0820', '#04101c', '#0a0e18', '#100a1c', '#020a14', '#0d1220', '#06121e', '#0a0616', '#081018', '#020408'];
const METAL = '#2a3040';
const MEDGE = '#454d61';

// Lighten a hex toward white (for glowing highlights / glints).
const clamp = (x) => Math.max(0, Math.min(255, Math.round(x)));
const lighten = (hex, t) => {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  r += (255 - r) * t; g += (255 - g) * t; b += (255 - b) * t;
  return `#${((1 << 24) | (clamp(r) << 16) | (clamp(g) << 8) | clamp(b)).toString(16).slice(1)}`;
};

// Translucent glowing bust base + neck (shared; the cranium shape varies).
const shoulders = (c) =>
  `<path d="M42 212 Q46 190 74 186 Q98 200 120 200 Q142 200 166 186 Q194 190 198 212 Z" fill="${c}" fill-opacity="0.10" stroke="${c}" stroke-width="3.5" stroke-linejoin="round"/>`;
const neck = (c) =>
  `<path d="M104 186 L104 202 Q120 210 136 202 L136 186 Z" fill="${c}" fill-opacity="0.14" stroke="${c}" stroke-width="3"/>`;

// HEAD — the projected AI / person cranium (signature figure). Takes the hue.
const HEAD = [
  // sleek oval
  (c) => `<path d="M120 50 C160 50 182 82 182 116 C182 156 154 188 120 188 C86 188 58 156 58 116 C58 82 80 50 120 50 Z" fill="${c}" fill-opacity="0.12" stroke="${c}" stroke-width="4"/>`,
  // rounded android capsule
  (c) => `<rect x="60" y="56" width="120" height="134" rx="46" fill="${c}" fill-opacity="0.12" stroke="${c}" stroke-width="4"/>`,
  // faceted angular head
  (c) => `<path d="M120 48 L166 70 L182 120 L162 176 L120 190 L78 176 L58 120 L74 70 Z" fill="${c}" fill-opacity="0.12" stroke="${c}" stroke-width="4" stroke-linejoin="round"/>`,
  // tall AI head
  (c) => `<path d="M120 46 C154 46 174 78 174 116 C174 160 150 190 120 190 C90 190 66 160 66 116 C66 78 86 46 120 46 Z" fill="${c}" fill-opacity="0.12" stroke="${c}" stroke-width="4"/>`,
  // classic person head
  (c) => `<path d="M120 50 C172 50 186 96 186 128 C186 172 156 190 120 190 C84 190 54 172 54 128 C54 96 68 50 120 50 Z" fill="${c}" fill-opacity="0.12" stroke="${c}" stroke-width="4"/>`,
  // diamond android
  (c) => `<path d="M120 46 Q176 96 178 118 Q176 150 120 190 Q64 150 62 118 Q64 96 120 46 Z" fill="${c}" fill-opacity="0.12" stroke="${c}" stroke-width="4" stroke-linejoin="round"/>`,
  // wide friendly head
  (c) => `<ellipse cx="120" cy="120" rx="76" ry="72" fill="${c}" fill-opacity="0.12" stroke="${c}" stroke-width="4"/>`,
  // crested android head (top fin)
  (c) => `<path d="M120 52 C156 52 178 82 178 116 C178 158 152 190 120 190 C88 190 62 158 62 116 C62 82 84 52 120 52 Z" fill="${c}" fill-opacity="0.12" stroke="${c}" stroke-width="4"/><path d="M120 52 Q120 30 134 22 Q126 40 130 54 Z" fill="${c}" fill-opacity="0.22" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`,
];

// Small glowing expression builders — all in the hue. cy 120, cx 98 / 142.
const hEye = (cx, c, hi) =>
  `<ellipse cx="${cx}" cy="120" rx="12" ry="9" fill="${c}" fill-opacity="0.28" stroke="${c}" stroke-width="3"/><circle cx="${cx}" cy="121" r="4.2" fill="${hi}"/>`;
const hHeart = (cx, cy, c, hi) =>
  `<path d="M${cx} ${cy + 9} C${cx - 11} ${cy + 1} ${cx - 10} ${cy - 9} ${cx - 4.5} ${cy - 9} ` +
  `C${cx - 2} ${cy - 9} ${cx - 0.5} ${cy - 7} ${cx} ${cy - 4.5} C${cx + 0.5} ${cy - 7} ${cx + 2} ${cy - 9} ${cx + 4.5} ${cy - 9} ` +
  `C${cx + 10} ${cy - 9} ${cx + 11} ${cy + 1} ${cx} ${cy + 9} Z" fill="${c}" fill-opacity="0.4" stroke="${hi}" stroke-width="3" stroke-linejoin="round"/>`;
// dizzy X-X rendered as an RGB-split glitch (fixed chroma channels)
const glitchX = (cx, cy) =>
  `<path d="M${cx - 8} ${cy - 8} L${cx + 8} ${cy + 8} M${cx + 8} ${cy - 8} L${cx - 8} ${cy + 8}" stroke="#ff3b6b" stroke-width="4" stroke-linecap="round" opacity="0.85" transform="translate(-2 0)"/>` +
  `<path d="M${cx - 8} ${cy - 8} L${cx + 8} ${cy + 8} M${cx + 8} ${cy - 8} L${cx - 8} ${cy + 8}" stroke="#35e6ff" stroke-width="4" stroke-linecap="round" opacity="0.85" transform="translate(2 0)"/>`;
// tears rendered as dripping pixels
const pixelDrip = (cx, c) =>
  `<g fill="${c}" opacity="0.8"><rect x="${cx - 2.5}" y="132" width="5" height="5"/><rect x="${cx - 2.5}" y="140" width="5" height="5" opacity="0.7"/><rect x="${cx - 2.5}" y="148" width="5" height="5" opacity="0.5"/></g>`;

// EYES — glowing avataaars-grade set (dizzy = glitch, tears = pixel drips).
const EYES = [
  // steady glow
  (c, hi) => hEye(98, c, hi) + hEye(142, c, hi),
  // hearts
  (c, hi) => hHeart(98, 120, c, hi) + hHeart(142, 120, c, hi),
  // dizzy X-X glitch
  (c, hi) => glitchX(98, 120) + glitchX(142, 120),
  // crying — pixel drips
  (c, hi) => hEye(98, c, hi) + hEye(142, c, hi) + pixelDrip(92, c) + pixelDrip(150, c),
  // wink
  (c, hi) => `<path d="M84 122 q14 9 28 0" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>` + hEye(142, c, hi),
  // squint-happy closed
  (c, hi) => `<path d="M84 124 Q98 112 112 124" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/><path d="M128 124 Q142 112 156 124" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  (c, hi) => `<circle cx="98" cy="120" r="13" fill="${c}" fill-opacity="0.25" stroke="${c}" stroke-width="3"/><circle cx="98" cy="121" r="5" fill="${hi}"/><circle cx="142" cy="120" r="13" fill="${c}" fill-opacity="0.25" stroke="${c}" stroke-width="3"/><circle cx="142" cy="121" r="5" fill="${hi}"/>`,
  // closed-content arcs
  (c, hi) => `<path d="M84 116 Q98 126 112 116" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/><path d="M128 116 Q142 126 156 116" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
  // side-glance
  (c, hi) => `<ellipse cx="98" cy="120" rx="12" ry="9" fill="${c}" fill-opacity="0.25" stroke="${c}" stroke-width="3"/><circle cx="104" cy="121" r="4.2" fill="${hi}"/><ellipse cx="142" cy="120" rx="12" ry="9" fill="${c}" fill-opacity="0.25" stroke="${c}" stroke-width="3"/><circle cx="148" cy="121" r="4.2" fill="${hi}"/>`,
  // scanning bars (theme) — glowing visor slits
  (c, hi) => `<rect x="84" y="116" width="28" height="8" rx="4" fill="${c}" fill-opacity="0.3" stroke="${c}" stroke-width="2.5"/><rect x="128" y="116" width="28" height="8" rx="4" fill="${c}" fill-opacity="0.3" stroke="${c}" stroke-width="2.5"/><path d="M88 120 h20 M132 120 h20" stroke="${hi}" stroke-width="2" stroke-linecap="round"/>`,
];

// BROWS — glowing, optional. Several none.
const BROWS = [
  (c) => '',
  (c) => '',
  (c) => `<path d="M82 102 q16 -6 32 -1" fill="none" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/><path d="M126 101 q16 -5 32 1" fill="none" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/>`,
  (c) => `<path d="M84 100 l28 7" stroke="${c}" stroke-width="4" stroke-linecap="round"/><path d="M128 107 l28 -7" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
  (c) => `<path d="M84 102 h26" stroke="${c}" stroke-width="4.5" stroke-linecap="round"/><path d="M130 102 h26" stroke="${c}" stroke-width="4.5" stroke-linecap="round"/>`,
];

const NOSE = [
  (c) => '',
  (c) => `<path d="M120 132 q-5 12 -2 16 q2 2 4 0" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`,
  (c) => `<path d="M114 148 l6 4 l6 -4" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
  (c) => `<circle cx="120" cy="148" r="2.5" fill="${c}"/>`,
];

// MOUTH — glowing avataaars-grade set (y≈146..184). Takes (hue, highlight).
const MOUTH = [
  // smile
  (c) => `<path d="M104 156 Q120 172 136 156" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
  // big toothy laugh
  (c) => `<path d="M100 154 Q120 178 140 154 Z" fill="${c}" fill-opacity="0.3" stroke="${c}" stroke-width="4" stroke-linejoin="round"/><path d="M100 154 H140" stroke="${c}" stroke-width="4"/><path d="M111 155 v6 M120 155 v7 M129 155 v6" stroke="${c}" stroke-width="1.5" opacity="0.7"/>`,
  // open laugh
  (c) => `<path d="M102 153 Q120 158 138 153 Q136 178 120 180 Q104 178 102 153 Z" fill="${c}" fill-opacity="0.35" stroke="${c}" stroke-width="4" stroke-linejoin="round"/>`,
  // grimace — teeth grid
  (c) => `<rect x="98" y="150" width="44" height="18" rx="7" fill="${c}" fill-opacity="0.2" stroke="${c}" stroke-width="3.5"/><path d="M110 150 v18 M120 150 v18 M130 150 v18 M98 159 h44" stroke="${c}" stroke-width="2"/>`,
  // tongue out
  (c, hi) => `<path d="M104 154 Q120 168 136 154" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/><path d="M114 160 Q113 174 122 174 Q131 174 130 160 Q122 165 114 160 Z" fill="${hi}" fill-opacity="0.5" stroke="${c}" stroke-width="3" stroke-linejoin="round"/>`,
  // vomit — data-stream spill (index 5)
  (c) => `<path d="M105 150 Q120 143 135 150 Q135 163 120 166 Q105 163 105 150 Z" fill="${c}" fill-opacity="0.3" stroke="${c}" stroke-width="3.5" stroke-linejoin="round"/><g fill="${c}" opacity="0.7"><rect x="112" y="166" width="6" height="6"/><rect x="122" y="170" width="6" height="6"/><rect x="116" y="176" width="6" height="6"/><rect x="110" y="182" width="5" height="5"/><rect x="126" y="182" width="5" height="5"/></g>`,
  // scream — big open (index 6)
  (c) => `<path d="M102 148 Q120 140 138 148 Q142 170 120 182 Q98 170 102 148 Z" fill="${c}" fill-opacity="0.35" stroke="${c}" stroke-width="4" stroke-linejoin="round"/>`,
  // eating — pixel bite
  (c) => `<path d="M104 156 Q120 168 136 156" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/><g fill="${c}" opacity="0.7"><rect x="98" y="150" width="6" height="6"/><rect x="136" y="150" width="6" height="6"/></g>`,
  // sad frown
  (c) => `<path d="M104 168 Q120 152 136 168" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line
  (c) => `<path d="M104 160 h32" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy line
  (c) => `<path d="M102 160 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
  // synth grid mouth (theme)
  (c) => `<rect x="102" y="152" width="36" height="14" rx="3" fill="${c}" fill-opacity="0.22" stroke="${c}" stroke-width="3"/><g stroke="${c}" stroke-width="1.4" opacity="0.7"><path d="M114 152 v14 M126 152 v14 M102 159 h36"/></g>`,
];

// WIRE — optional wireframe / mesh grid over the face. Several none. Takes hue.
const WIRE = [
  (c) => '',
  (c) => '',
  (c) => '',
  // triangulated mesh
  (c) => `<g stroke="${c}" stroke-width="1" opacity="0.3" fill="none"><path d="M120 60 L86 110 L120 140 L154 110 Z"/><path d="M86 110 L74 150 L120 140 M154 110 L166 150 L120 140 M74 150 L120 178 L166 150"/></g>`,
  // vertical contour grid
  (c) => `<g stroke="${c}" stroke-width="1" opacity="0.28" fill="none"><path d="M90 60 Q84 120 96 182 M120 56 V186 M150 60 Q156 120 144 182"/><path d="M64 100 Q120 92 176 100 M60 140 Q120 150 180 140"/></g>`,
  // hex node net
  (c) => `<g stroke="${c}" stroke-width="1" opacity="0.3" fill="none"><path d="M98 90 L142 90 L156 118 L142 146 L98 146 L84 118 Z"/></g><g fill="${c}" opacity="0.6"><circle cx="98" cy="90" r="1.6"/><circle cx="142" cy="90" r="1.6"/><circle cx="156" cy="118" r="1.6"/><circle cx="142" cy="146" r="1.6"/><circle cx="98" cy="146" r="1.6"/><circle cx="84" cy="118" r="1.6"/></g>`,
];

// SCAN LINES — always rendered across the projection, plus bright flicker slivers.
const scan = (c) =>
  `<g stroke="${c}" stroke-width="1.1" opacity="0.16">${Array.from({ length: 25 }, (_, i) => `<path d="M46 ${52 + i * 6} H194"/>`).join('')}</g>` +
  `<g stroke="${c}" stroke-width="2.5" opacity="0.28"><path d="M46 96 H194"/><path d="M46 150 H194"/></g>`;

// Outer glow halo behind the head.
const glowHalo = (c) => `<ellipse cx="120" cy="120" rx="92" ry="98" fill="${c}" opacity="0.06"/>`;

// PROJECTOR BASE — the emitter disc at the bottom casting the beam up. Takes (hue).
const BASE = [
  // simple lit disc
  (c) => `<ellipse cx="120" cy="224" rx="54" ry="11" fill="${METAL}" stroke="${MEDGE}" stroke-width="3"/><ellipse cx="120" cy="219" rx="40" ry="7" fill="${c}" fill-opacity="0.5" stroke="${c}" stroke-width="2"/>`,
  // tiered emitter
  (c) => `<ellipse cx="120" cy="228" rx="58" ry="11" fill="${METAL}" stroke="${MEDGE}" stroke-width="3"/><ellipse cx="120" cy="220" rx="42" ry="9" fill="${METAL}" stroke="${MEDGE}" stroke-width="3"/><ellipse cx="120" cy="216" rx="30" ry="5" fill="${c}" fill-opacity="0.6" stroke="${c}" stroke-width="2"/>`,
  // ring emitter (torus)
  (c) => `<ellipse cx="120" cy="222" rx="56" ry="12" fill="none" stroke="${METAL}" stroke-width="8"/><ellipse cx="120" cy="222" rx="56" ry="12" fill="none" stroke="${c}" stroke-width="2.5" opacity="0.8"/><ellipse cx="120" cy="222" rx="34" ry="6" fill="${c}" fill-opacity="0.4"/>`,
  // tech box with lens
  (c) => `<rect x="76" y="214" width="88" height="20" rx="4" fill="${METAL}" stroke="${MEDGE}" stroke-width="3"/><ellipse cx="120" cy="214" rx="26" ry="5" fill="${c}" fill-opacity="0.6" stroke="${c}" stroke-width="2"/><g fill="${c}"><circle cx="86" cy="224" r="2"/><circle cx="154" cy="224" r="2"/></g>`,
  // tripod projector
  (c) => `<path d="M96 224 L82 238 M144 224 L158 238 M120 226 V238" stroke="${MEDGE}" stroke-width="4" stroke-linecap="round"/><ellipse cx="120" cy="222" rx="44" ry="9" fill="${METAL}" stroke="${MEDGE}" stroke-width="3"/><ellipse cx="120" cy="218" rx="30" ry="5" fill="${c}" fill-opacity="0.6" stroke="${c}" stroke-width="2"/>`,
  // floating pad with corner lights
  (c) => `<rect x="72" y="216" width="96" height="16" rx="8" fill="${METAL}" stroke="${MEDGE}" stroke-width="3"/><g fill="${c}"><circle cx="82" cy="224" r="2.5"/><circle cx="158" cy="224" r="2.5"/></g><ellipse cx="120" cy="216" rx="34" ry="5" fill="${c}" fill-opacity="0.5"/>`,
];

// BEAM — the projection cone rising from the emitter (widening upward).
const BEAM = [
  // soft cone
  (c) => `<path d="M96 216 L58 54 L182 54 L144 216 Z" fill="${c}" opacity="0.05"/>`,
  // bright-edged cone
  (c) => `<path d="M96 216 L58 54 L182 54 L144 216 Z" fill="${c}" opacity="0.06"/><path d="M96 216 L58 54 M144 216 L182 54" stroke="${c}" stroke-width="2" opacity="0.25"/>`,
  // rising particle cone
  (c) => `<path d="M98 216 L64 54 L176 54 L142 216 Z" fill="${c}" opacity="0.05"/><g fill="${c}" opacity="0.5"><circle cx="104" cy="180" r="2"/><circle cx="136" cy="150" r="2"/><circle cx="96" cy="120" r="2"/><circle cx="146" cy="96" r="2"/><circle cx="120" cy="70" r="2"/></g>`,
  // stepped cone
  (c) => `<path d="M98 216 L62 54 L178 54 L142 216 Z" fill="${c}" opacity="0.05"/><g stroke="${c}" stroke-width="1.5" opacity="0.2"><path d="M74 130 H166"/><path d="M66 90 H174"/><path d="M84 176 H156"/></g>`,
];

// UI — floating interface ring / data bits around the head. Takes (hue, highlight).
const UI = [
  (c) => '',
  (c) => '',
  // thin orbit ring
  (c) => `<ellipse cx="120" cy="122" rx="94" ry="96" fill="none" stroke="${c}" stroke-width="1.5" opacity="0.4"/><circle cx="120" cy="26" r="3" fill="${c}"/>`,
  // targeting corner brackets
  (c) => `<g stroke="${c}" stroke-width="2.5" opacity="0.6" fill="none"><path d="M40 44 h16 M40 44 v16 M200 44 h-16 M200 44 v16 M40 200 h16 M40 200 v-16 M200 200 h-16 M200 200 v-16"/></g>`,
  // floating data bits
  (c) => `<g stroke="${c}" stroke-width="2" opacity="0.55"><path d="M30 90 h10 M30 100 h6 M204 120 h-10 M204 130 h-6 M34 150 h8"/></g><g fill="${c}" opacity="0.7"><rect x="28" y="70" width="4" height="4"/><rect x="206" y="150" width="4" height="4"/></g>`,
  // arc segments
  (c) => `<g fill="none" stroke="${c}" stroke-width="2.5" opacity="0.5"><path d="M120 20 A100 100 0 0 1 210 80"/><path d="M120 224 A100 100 0 0 1 30 164"/></g>`,
  // rotating dashed ring
  (c) => `<circle cx="120" cy="122" r="98" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="6 10" opacity="0.45"/>`,
];

// GLITCH — flicker fragments / displacement slivers. Several none. Takes hue.
const GLITCH = [
  (c) => '',
  (c) => '',
  // displaced horizontal slivers
  (c) => `<g opacity="0.5"><rect x="70" y="108" width="60" height="4" fill="${c}" transform="translate(6 0)"/><rect x="96" y="162" width="70" height="3" fill="${c}" transform="translate(-8 0)"/></g>`,
  // RGB-split edge
  (c) => `<g opacity="0.4"><path d="M58 116 C58 82 80 52 120 52" fill="none" stroke="#ff3b6b" stroke-width="2" transform="translate(-3 0)"/><path d="M58 116 C58 82 80 52 120 52" fill="none" stroke="#35e6ff" stroke-width="2" transform="translate(3 0)"/></g>`,
  // block noise
  (c) => `<g fill="${c}" opacity="0.35">${[[66, 92], [160, 128], [80, 170], [150, 76]].map(([x, y]) => `<rect x="${x}" y="${y}" width="10" height="4"/>`).join('')}</g>`,
  // tear line
  (c) => `<rect x="44" y="134" width="152" height="7" fill="${c}" opacity="0.22"/><path d="M44 134 H196" stroke="${c}" stroke-width="1.5" opacity="0.6"/>`,
];

// ACCESSORY — orbiting particles, loading ring, REC dot, star, glitch bars…
const ACCESSORY = [
  (c) => '',
  (c) => '',
  // orbiting data particles
  (c) => `<ellipse cx="120" cy="120" rx="100" ry="60" fill="none" stroke="${c}" stroke-width="1" opacity="0.25" transform="rotate(-18 120 120)"/><g fill="${c}"><circle cx="216" cy="104" r="3.5"/><circle cx="30" cy="150" r="3"/><circle cx="188" cy="188" r="2.5" opacity="0.7"/></g>`,
  // loading ring
  (c, hi) => `<g transform="translate(196 48)"><circle r="12" fill="none" stroke="${c}" stroke-width="3" opacity="0.3"/><path d="M0 -12 A12 12 0 0 1 12 0" fill="none" stroke="${hi}" stroke-width="3" stroke-linecap="round"/></g>`,
  // REC dot
  (c) => `<g transform="translate(40 40)"><circle r="6" fill="#ff3b4b"/><rect x="12" y="-5" width="4" height="10" fill="${c}"/><rect x="19" y="-5" width="4" height="10" fill="${c}"/><rect x="26" y="-5" width="4" height="10" fill="${c}"/></g>`,
  // floating star
  (c) => `<g transform="translate(200 60)" fill="${c}"><path d="M0 -11 L2.6 -3.4 L10.5 -3.4 L4 1.3 L6.5 9 L0 4.2 L-6.5 9 L-4 1.3 L-10.5 -3.4 L-2.6 -3.4 Z"/></g>`,
  // glitch bars
  (c) => `<g fill="${c}" opacity="0.5"><rect x="24" y="96" width="8" height="26"/><rect x="208" y="130" width="8" height="30"/></g>`,
  // audio waveform
  (c) => `<g stroke="${c}" stroke-width="3" stroke-linecap="round" opacity="0.7"><path d="M32 120 v-14 M40 120 v-24 M48 120 v-8 M192 120 v-18 M200 120 v-28 M208 120 v-10"/></g>`,
];

// SCENE — themed dark backdrops (server room, deep blue, black grid, neon
// night, void…) drawn over the sky. Kept decorative so an override colour reads.
const SCENE = [
  // server room — racks either side + status LEDs
  (c) => `<g fill="#0c1420" stroke="#182236" stroke-width="2"><rect x="0" y="30" width="34" height="200"/><rect x="206" y="30" width="34" height="200"/></g><g fill="${c}" opacity="0.6">${[46, 66, 86, 106, 126, 146, 166, 186].flatMap((y) => [`<rect x="8" y="${y}" width="6" height="3"/>`, `<rect x="20" y="${y}" width="6" height="3"/>`, `<rect x="214" y="${y}" width="6" height="3"/>`, `<rect x="226" y="${y}" width="6" height="3"/>`]).join('')}</g>`,
  // deep blue gradient wash + faint stars
  (c) => `<rect width="240" height="240" fill="#0a1c3a" opacity="0.4"/><g fill="#cfe0ff" opacity="0.4">${[[40, 40], [200, 50], [60, 200], [190, 190], [120, 24]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.2"/>`).join('')}</g>`,
  // black grid floor
  (c) => `<g stroke="${c}" stroke-width="1" opacity="0.18">${[0, 40, 80, 120, 160, 200, 240].map((x) => `<path d="M${x} 130 L${(x - 120) * 2 + 120} 240"/>`).join('')}${[140, 160, 185, 215].map((y) => `<path d="M0 ${y} H240"/>`).join('')}</g>`,
  // neon night — city glow orbs
  (c) => `<g opacity="0.16"><circle cx="36" cy="60" r="44" fill="${c}"/><circle cx="206" cy="176" r="50" fill="#ff5ad0"/></g>`,
  // void — near black, sparse motes
  (c) => `<g fill="${c}" opacity="0.3">${[[50, 70], [186, 90], [70, 180], [176, 176]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.4"/>`).join('')}</g>`,
  // scan-field backdrop — faint global scan lines
  (c) => `<g stroke="${c}" stroke-width="1" opacity="0.06">${Array.from({ length: 20 }, (_, i) => `<path d="M0 ${12 + i * 12} H240"/>`).join('')}</g>`,
  // data rain
  (c) => `<g fill="${c}" opacity="0.28">${[[24, 40, 30], [216, 20, 40], [12, 120, 24], [228, 150, 34]].map(([x, y, h]) => `<rect x="${x}" y="${y}" width="3" height="${h}"/>`).join('')}</g>`,
  // hex grid corners
  (c) => `<g stroke="${c}" stroke-width="1" opacity="0.14" fill="none"><path d="M-6 30 L14 20 L34 30 L34 52 L14 62 L-6 52 Z"/><path d="M206 188 L226 178 L246 188 L246 210 L226 220 L206 210 Z"/></g>`,
  // horizon glow line
  (c) => `<path d="M0 150 H240" stroke="${c}" stroke-width="2" opacity="0.3"/><rect x="0" y="150" width="240" height="90" fill="${c}" opacity="0.04"/>`,
  // orbit rings backdrop
  (c) => `<g fill="none" stroke="${c}" stroke-width="1" opacity="0.12"><circle cx="120" cy="120" r="70"/><circle cx="120" cy="120" r="104"/></g>`,
  // twin sweep arcs
  (c) => `<g fill="none" stroke="${c}" stroke-width="1.5" opacity="0.16"><path d="M10 40 Q120 10 230 40"/><path d="M10 210 Q120 236 230 210"/></g>`,
  // console readout ticks
  (c) => `<g stroke="${c}" stroke-width="2" opacity="0.2">${[30, 50, 70, 90].map((y) => `<path d="M14 ${y} h12"/>`).join('')}${[160, 180, 200, 220].map((y) => `<path d="M214 ${y} h12"/>`).join('')}</g>`,
  // deep space motes
  (c) => `<g fill="#ffffff" opacity="0.25">${[[44, 48], [198, 66], [64, 188], [188, 182], [118, 30], [30, 130]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.2"/>`).join('')}</g>`,
];

const CATS = {
  bg: BG, hue: HUE, scene: SCENE, base: BASE, beam: BEAM, head: HEAD,
  brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, wire: WIRE, ui: UI,
  glitch: GLITCH, accessory: ACCESSORY,
};

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const hue = p('hue');
  const hi = lighten(hue, 0.55);
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('scene')(hue),
    glowHalo(hue),
    p('base')(hue),
    p('beam')(hue),
    shoulders(hue),
    neck(hue),
    p('head')(hue),
    p('brows')(hue),
    p('eyes')(hue, hi),
    p('nose')(hue),
    p('mouth')(hue, hi),
    p('wire')(hue),
    scan(hue),
    p('ui')(hue, hi),
    p('glitch')(hue),
    p('accessory')(hue, hi),
  ];
  return svgDoc(options.size, layers);
}
