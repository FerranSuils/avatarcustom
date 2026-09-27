/*!
 * "cyberpunk" — seed-composed 2D avatar style. Neon-augmented humans:
 * vivid neon hair, AR visors / cybernetic eye implants, glowing circuit
 * face-decals, piercings and tech gear. A human face (distinct from the
 * mechanical "cyborg" style), authored on the shared template
 * (viewBox 0 0 240 240, face at cx=120) so every combination fits.
 * A full visor over the eyes suppresses the eye render.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('cyberpunk');
const S = '#14101c'; // near-black outline (neon-noir)
const W = 4;

// Dark neon-city backgrounds, diverse skin (a few neon-undertone), neon hair,
// a cohesive neon accent, and metallic tech tones.
const BG = ['#1a0f2e', '#0f1836', '#2a0f2a', '#0f2630', '#0a0a12', '#2e0f24', '#160c2c', '#101028', '#1c1030', '#0c1c2a', '#241026', '#12061e', '#0e1430', '#20122e'];
const SKIN = ['#ffdbb4', '#f1c27d', '#e0ac69', '#c68642', '#8d5524', '#5c3a21', '#f8d3b0', '#a86b3c', '#7a4a2b', '#d9b8c4', '#b8d8d0', '#e8c0d8'];
const HAIRC = ['#ff2d95', '#00e5ff', '#a24bff', '#9dff3c', '#2b6bff', '#ff3bd0', '#ff6b1a', '#e8e8f0', '#00ffa3', '#ff1f4f'];
const NEON = ['#00e5ff', '#ff2d95', '#9dff3c', '#a24bff', '#ffd21a', '#00ffa3', '#ff6b1a', '#2b6bff'];
const METAL = ['#cfd6de', '#9aa4b3', '#7a8494', '#b0b8c4', '#e6ebf2'];

const HEADPATH = 'M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z';
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="14" ry="19" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="14" ry="19" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) => `<path d="${HEADPATH}" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// BGFX — subtle neon city glow behind the head. Mostly optional. Takes neon.
const BGFX = [
  () => '',
  () => '',
  // glow orbs
  (g) => `<g opacity="0.22"><circle cx="40" cy="60" r="46" fill="${g}"/><circle cx="205" cy="180" r="52" fill="${g}"/></g>`,
  // skyline silhouette + horizon line
  (g) => `<g fill="#000000" opacity="0.3"><rect x="0" y="196" width="26" height="44"/><rect x="30" y="176" width="18" height="64"/><rect x="52" y="204" width="20" height="36"/><rect x="170" y="184" width="18" height="56"/><rect x="192" y="200" width="22" height="40"/><rect x="218" y="172" width="22" height="68"/></g><path d="M0 196 H240" stroke="${g}" stroke-width="2" opacity="0.4"/>`,
];

// HAIR — the signature vivid neon hair. Takes the neon hair colour.
const HAIR = [
  // undercut (volume on top, tapered sides)
  (c) => `<path d="M60 112 C58 66 88 44 120 44 C152 44 184 66 182 112 C176 100 166 96 158 98 C154 84 132 78 118 80 C104 82 96 90 92 100 C84 96 70 100 60 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // mohawk fade
  (c) => `<path d="M104 44 C108 20 132 20 136 44 L134 96 C134 104 106 104 106 96 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M64 104 C62 84 74 78 88 82 L88 96 C78 94 70 98 66 106 Z" fill="${c}" opacity="0.5"/><path d="M176 104 C178 84 166 78 152 82 L152 96 C162 94 170 98 174 106 Z" fill="${c}" opacity="0.5"/>`,
  // slicked back
  (c) => `<path d="M56 116 C56 70 86 44 120 44 C154 44 184 70 184 116 C184 100 176 92 164 92 C168 78 150 72 120 72 C90 72 72 78 76 92 C64 92 56 100 56 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><g stroke="${S}" stroke-width="1.5" opacity="0.35" fill="none">${[74, 92, 110, 128, 146, 164].map((x) => `<path d="M${x} 74 C${x - 4} 90 ${x - 4} 100 ${x - 6} 110"/>`).join('')}</g>`,
  // spiky
  (c) => `<path d="M50 120 L64 70 L82 100 L96 56 L116 96 L126 52 L146 98 L162 64 L178 104 L190 120 C190 78 160 40 120 40 C80 40 50 78 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // long neon (crown + long side locks)
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M48 120 C48 70 82 42 120 42 C158 42 192 70 192 120 C192 98 174 82 152 86 C152 66 88 66 88 86 C66 82 48 98 48 120 Z"/><path d="M50 108 C42 152 46 186 54 206 C62 194 64 178 68 158 C60 140 56 122 58 110 Z"/><path d="M190 108 C198 152 194 186 186 206 C178 194 176 178 172 158 C180 140 184 122 182 110 Z"/></g>`,
  // half-shaved (swept to one side, stubble on the other)
  (c) => `<path d="M120 44 C158 44 186 68 184 116 C178 98 166 90 150 92 C152 72 130 66 120 72 C120 62 120 50 120 44 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><g fill="${c}" opacity="0.5">${[[74, 96], [84, 104], [70, 112], [92, 98], [80, 116], [100, 106]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2"/>`).join('')}</g>`,
  // neon buzz
  (c) => `<path d="M56 118 C56 72 84 46 120 46 C156 46 184 72 184 118 C184 104 172 92 150 92 C150 80 90 80 90 92 C68 92 56 104 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" opacity="0.9"/>`,
  // pompadour / quiff
  (c) => `<path d="M60 112 C56 70 86 42 122 42 C150 42 178 58 184 92 C186 104 182 112 182 112 C176 98 164 92 150 94 C150 78 96 74 92 100 C84 96 68 100 60 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 42 C136 40 150 46 156 58 C142 50 128 50 118 56 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // space buns
  (c) => `<circle cx="74" cy="52" r="18" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="166" cy="52" r="18" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M58 112 C56 74 86 50 120 50 C154 50 184 74 182 112 C176 98 166 92 150 94 C150 78 90 78 90 94 C74 92 64 98 58 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // chin-length bob
  (c) => `<path d="M52 140 C48 84 84 44 120 44 C156 44 192 84 188 140 C188 116 178 96 168 96 C168 74 72 74 72 96 C62 96 52 116 52 140 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

// BROW — sharp, angular. y≈104-111.
const BROW = [
  () => `<path d="M84 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M84 104 l24 6" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 110 l24 -6" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M84 110 l24 -6" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 104 l24 6" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 106 q11 -4 22 -1" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M132 105 q11 -3 22 1" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  () => `<path d="M84 107 h24" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M132 107 h24" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // shaved slit brow
  () => `<path d="M84 108 h10 M100 108 h8" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 108 h8 M146 108 h10" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

// EYES — bold, with neon liner / glow. Takes the neon accent colour.
const EYES = [
  // bold lined
  (g) => `<path d="M84 122 q14 -6 28 2" fill="none" stroke="${g}" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="98" cy="127" rx="11" ry="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="127" r="4.5" fill="${S}"/><path d="M128 124 q14 -8 28 -2" fill="none" stroke="${g}" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="142" cy="127" rx="11" ry="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="127" r="4.5" fill="${S}"/>`,
  // winged cat-eye
  (g) => `<path d="M84 126 q14 -8 26 -4 l6 -4" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M86 126 q12 8 24 2" fill="none" stroke="${g}" stroke-width="2.5" stroke-linecap="round"/><circle cx="98" cy="126" r="4" fill="${S}"/><path d="M130 122 q14 -4 26 4 l6 4" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M130 124 q12 8 24 2" fill="none" stroke="${g}" stroke-width="2.5" stroke-linecap="round"/><circle cx="142" cy="126" r="4" fill="${S}"/>`,
  // glowing neon iris
  (g) => `<circle cx="98" cy="126" r="11" fill="#0c0c14" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="6" fill="${g}"/><circle cx="98" cy="126" r="2.5" fill="#fff"/><circle cx="142" cy="126" r="11" fill="#0c0c14" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="6" fill="${g}"/><circle cx="142" cy="126" r="2.5" fill="#fff"/>`,
  // half-lidded cool
  (g) => `<path d="M86 124 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M89 130 q9 3 17 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><path d="M130 124 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M133 130 q9 3 17 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  // wide intense
  (g) => `<circle cx="98" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="6" fill="${S}"/><circle cx="142" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="6" fill="${S}"/><path d="M84 118 q14 -5 28 0 M128 118 q14 -5 28 0" fill="none" stroke="${g}" stroke-width="2" stroke-linecap="round" opacity="0.8"/>`,
  // neon underline
  (g) => `<ellipse cx="98" cy="125" rx="11" ry="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="125" r="4.5" fill="${S}"/><path d="M88 134 h20" stroke="${g}" stroke-width="2.5" stroke-linecap="round"/><ellipse cx="142" cy="125" rx="11" ry="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="125" r="4.5" fill="${S}"/><path d="M132 134 h20" stroke="${g}" stroke-width="2.5" stroke-linecap="round"/>`,
  // dual-tone cybernetic (one neon eye)
  (g) => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="5" fill="${S}"/><circle cx="142" cy="126" r="11" fill="${g}" opacity="0.85" stroke="${S}" stroke-width="3"/><path d="M142 118 V134 M134 126 H150" stroke="${S}" stroke-width="1.5"/><circle cx="142" cy="126" r="2.5" fill="#fff"/>`,
];

// VISOR — AR glasses / visors / eye implants. Takes (neon, metal).
// Indices in VISOR_COVERS fully hide the eyes (the eye render is suppressed).
const VISOR = [
  () => '',
  () => '',
  // AR glasses (eyes visible through)
  (g, m) => `<g fill="none" stroke="${m}" stroke-width="3"><rect x="80" y="114" width="34" height="24" rx="6"/><rect x="126" y="114" width="34" height="24" rx="6"/><path d="M114 122 h12"/><path d="M80 120 l-14 -4"/><path d="M160 120 l14 -4"/></g><path d="M84 118 h26 M130 118 h26" stroke="${g}" stroke-width="2" stroke-linecap="round" opacity="0.8"/>`,
  // full visor band (covers eyes)
  (g, m) => `<rect x="60" y="116" width="120" height="22" rx="11" fill="#0a0a12" stroke="${S}" stroke-width="${W}"/><path d="M66 127 H174" stroke="${g}" stroke-width="3" stroke-linecap="round"/><circle cx="150" cy="127" r="3" fill="${g}"/><path d="M60 122 l-8 -3 M180 122 l8 -3" stroke="${m}" stroke-width="3" stroke-linecap="round"/>`,
  // wraparound angular visor (covers eyes)
  (g, m) => `<path d="M58 118 L182 112 L180 134 L60 138 Z" fill="#0c0c16" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M64 128 L176 122" stroke="${g}" stroke-width="2.5" stroke-linecap="round"/><path d="M120 116 V136" stroke="${m}" stroke-width="2" opacity="0.5"/>`,
  // single cybernetic eye implant, right
  (g, m) => `<circle cx="142" cy="126" r="15" fill="#0a0a12" stroke="${m}" stroke-width="3"/><circle cx="142" cy="126" r="8" fill="${g}" opacity="0.35"/><circle cx="142" cy="126" r="4" fill="${g}"/><path d="M142 111 V117 M142 135 V141 M127 126 H133 M151 126 H157" stroke="${g}" stroke-width="2" stroke-linecap="round"/><circle cx="158" cy="112" r="2" fill="${g}"/>`,
  // single cybernetic eye implant, left
  (g, m) => `<circle cx="98" cy="126" r="15" fill="#0a0a12" stroke="${m}" stroke-width="3"/><circle cx="98" cy="126" r="8" fill="${g}" opacity="0.35"/><circle cx="98" cy="126" r="4" fill="${g}"/><path d="M98 111 V117 M98 135 V141 M83 126 H89 M107 126 H113" stroke="${g}" stroke-width="2" stroke-linecap="round"/><circle cx="82" cy="112" r="2" fill="${g}"/>`,
  // targeting monocle, right
  (g, m) => `<circle cx="142" cy="126" r="16" fill="${g}" opacity="0.12"/><circle cx="142" cy="126" r="16" fill="none" stroke="${m}" stroke-width="3"/><path d="M142 110 V118 M142 134 V142 M126 126 H134 M150 126 H158" stroke="${g}" stroke-width="1.5" stroke-linecap="round"/><path d="M156 112 l12 -6" stroke="${m}" stroke-width="3" stroke-linecap="round"/>`,
  // neon shutter shades (covers eyes)
  (g, m) => `<rect x="70" y="116" width="100" height="24" rx="4" fill="#0a0a12" stroke="${S}" stroke-width="${W}"/><g stroke="${g}" stroke-width="2.5">${[121, 127, 133].map((y) => `<path d="M74 ${y} H166"/>`).join('')}</g>`,
];
const VISOR_COVERS = new Set([3, 4, 8]);

// FACETATTOO — neon circuit decals on cheek / temple. Takes neon.
const FACETATTOO = [
  () => '',
  () => '',
  // cheek circuit line
  (g) => `<g fill="none" stroke="${g}" stroke-width="2" stroke-linecap="round" opacity="0.9"><path d="M150 150 h16 v-10 h8"/></g><circle cx="150" cy="150" r="2.5" fill="${g}"/><circle cx="174" cy="140" r="2.5" fill="${g}"/>`,
  // temple bars both sides
  (g) => `<g stroke="${g}" stroke-width="2.5" stroke-linecap="round" opacity="0.9"><path d="M64 116 h10 M64 124 h7 M166 116 h10 M169 124 h7"/></g>`,
  // under-eye triangles
  (g) => `<g fill="${g}" opacity="0.85"><path d="M92 138 L104 138 L98 146 Z"/><path d="M136 138 L148 138 L142 146 Z"/></g>`,
  // cheek barcode
  (g) => `<g stroke="${g}" stroke-width="2" opacity="0.9">${[68, 72, 76, 82, 86].map((x) => `<path d="M${x} 148 v12"/>`).join('')}</g>`,
  // dotted circuit + node
  (g) => `<path d="M72 140 V152 M72 146 H80" stroke="${g}" stroke-width="1.5" opacity="0.7"/><g fill="${g}" opacity="0.9"><circle cx="72" cy="140" r="2.5"/><circle cx="72" cy="152" r="2"/><circle cx="80" cy="146" r="2"/></g>`,
  // twin tear-lines under one eye
  (g) => `<g fill="${g}" opacity="0.9"><path d="M136 140 l3 8 l3 -8 Z"/><path d="M144 140 l3 8 l3 -8 Z"/></g>`,
];

// PIERCINGS — varied metal / neon studs and rings. Takes (metal, neon).
const PIERCINGS = [
  () => '',
  () => '',
  // septum ring
  (m, g) => `<path d="M112 150 a8 6 0 0 0 16 0" fill="none" stroke="${m}" stroke-width="2.5"/><circle cx="112" cy="150" r="2" fill="${m}"/><circle cx="128" cy="150" r="2" fill="${m}"/>`,
  // nose stud
  (m, g) => `<circle cx="130" cy="146" r="2.5" fill="${g}" stroke="${m}" stroke-width="1"/>`,
  // brow bar
  (m, g) => `<path d="M104 100 V118" stroke="${m}" stroke-width="2"/><circle cx="104" cy="100" r="2.5" fill="${m}"/><circle cx="104" cy="118" r="2.5" fill="${m}"/>`,
  // ear studs both sides
  (m, g) => `<circle cx="55" cy="126" r="2.6" fill="${g}"/><circle cx="55" cy="140" r="2.6" fill="${m}"/><circle cx="185" cy="126" r="2.6" fill="${g}"/><circle cx="185" cy="140" r="2.6" fill="${m}"/>`,
  // lip ring
  (m, g) => `<circle cx="120" cy="178" r="5" fill="none" stroke="${m}" stroke-width="2.5"/>`,
  // septum + ear combo
  (m, g) => `<path d="M112 150 a8 6 0 0 0 16 0" fill="none" stroke="${m}" stroke-width="2.5"/><circle cx="185" cy="128" r="2.6" fill="${g}"/><circle cx="55" cy="128" r="2.6" fill="${g}"/>`,
];

// NOSE — subtle. Around y146.
const NOSE = [
  () => '',
  () => `<path d="M120 134 q-5 10 -2 14 q2 2 4 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<path d="M116 148 l4 3 l4 -3" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
  () => `<circle cx="120" cy="147" r="2.5" fill="${S}"/>`,
];

// MOUTH — cool and understated. Takes neon (for the neon-lip variant). y≈160-180.
const MOUTH = [
  // smirk
  (g) => `<path d="M106 168 q16 6 30 -4" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // neutral
  (g) => `<path d="M106 168 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // slight grin
  (g) => `<path d="M104 164 Q120 176 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // confident smile
  (g) => `<path d="M102 164 Q120 178 138 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M108 168 Q120 174 132 168" fill="#fff"/>`,
  // neon lips
  (g) => `<path d="M106 166 Q120 160 134 166 Q120 176 106 166 Z" fill="${g}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round" opacity="0.9"/>`,
  // smug closed
  (g) => `<path d="M108 168 q12 -2 24 -6" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // open grin with teeth
  (g) => `<path d="M104 162 Q120 180 136 162 Z" fill="#2a0a12" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><path d="M104 162 H136" stroke="#fff" stroke-width="4"/>`,
  // flat serious
  (g) => `<path d="M108 170 q12 -3 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

// MASK — optional breathing half-mask over the mouth. Takes (neon, metal).
const MASK = [
  () => '',
  () => '',
  () => '',
  // half-mask
  (g, m) => `<path d="M92 150 Q120 146 148 150 L150 178 Q120 194 90 178 Z" fill="${m}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><g stroke="${S}" stroke-width="2" opacity="0.6" fill="none"><path d="M100 166 h40 M100 172 h40"/></g><circle cx="120" cy="184" r="4" fill="${g}"/>`,
  // respirator with canisters
  (g, m) => `<path d="M96 152 Q120 148 144 152 L146 176 Q120 190 94 176 Z" fill="${m}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><circle cx="108" cy="170" r="5" fill="#0a0a12" stroke="${S}" stroke-width="2"/><circle cx="132" cy="170" r="5" fill="#0a0a12" stroke="${S}" stroke-width="2"/><path d="M96 160 h48" stroke="${g}" stroke-width="2" opacity="0.7"/>`,
  // sleek neon breath line
  (g, m) => `<path d="M98 158 Q120 154 142 158 L142 174 Q120 186 98 174 Z" fill="#12121c" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M104 166 h32" stroke="${g}" stroke-width="2.5" stroke-linecap="round"/><path d="M110 172 h20" stroke="${g}" stroke-width="1.5" opacity="0.6"/>`,
];

// GEAR — optional ear-piece / headset / neck implant / holo earring. Takes (neon, metal).
const GEAR = [
  () => '',
  () => '',
  // LED ear-piece, right
  (g, m) => `<rect x="176" y="122" width="16" height="22" rx="4" fill="#12121c" stroke="${S}" stroke-width="3"/><circle cx="184" cy="128" r="2.2" fill="${g}"/><path d="M184 144 q6 8 2 18" fill="none" stroke="${m}" stroke-width="2.5"/>`,
  // headset band + mic
  (g, m) => `<path d="M60 120 C60 78 92 56 120 56 C148 56 180 78 180 120" fill="none" stroke="${m}" stroke-width="4"/><rect x="176" y="120" width="14" height="24" rx="4" fill="#12121c" stroke="${S}" stroke-width="3"/><path d="M176 138 Q150 150 140 166" fill="none" stroke="${m}" stroke-width="2.5"/><circle cx="140" cy="166" r="3" fill="${g}"/>`,
  // neck implant
  (g, m) => `<rect x="104" y="206" width="32" height="14" rx="3" fill="${m}" stroke="${S}" stroke-width="2.5"/><g fill="${g}">${[110, 118, 126, 134].map((x) => `<circle cx="${x}" cy="213" r="2"/>`).join('')}</g>`,
  // holo earring
  (g, m) => `<circle cx="55" cy="150" r="3" fill="${m}"/><path d="M55 153 L49 168 L61 168 Z" fill="${g}" opacity="0.35" stroke="${g}" stroke-width="1.5" stroke-linejoin="round"/>`,
  // ear-piece + antenna, right
  (g, m) => `<rect x="177" y="120" width="14" height="22" rx="4" fill="#12121c" stroke="${S}" stroke-width="3"/><path d="M191 122 L200 104" stroke="${m}" stroke-width="3" stroke-linecap="round"/><circle cx="200" cy="101" r="3" fill="${g}"/>`,
];

const CATS = {
  bg: BG, skin: SKIN, hairColor: HAIRC, neon: NEON, metal: METAL, bgFx: BGFX,
  hair: HAIR, brow: BROW, eyes: EYES, visor: VISOR, faceTattoo: FACETATTOO,
  piercings: PIERCINGS, nose: NOSE, mouth: MOUTH, mask: MASK, gear: GEAR,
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
  const g = p('neon');
  const m = p('metal');
  const bg = normColor(options.backgroundColor) || p('bg');
  const visorI = idx(seed, 'visor', VISOR.length);
  const coversEyes = VISOR_COVERS.has(visorI);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('bgFx')(g),
    ears(skin),
    head(skin),
    p('hair')(hairc),
    p('faceTattoo')(g),
    p('brow')(),
    coversEyes ? '' : p('eyes')(g),
    p('nose')(),
    p('mouth')(g),
    p('mask')(g, m),
    VISOR[visorI](g, m),
    p('piercings')(m, g),
    p('gear')(g, m),
  ];
  return svgDoc(options.size, layers);
}
