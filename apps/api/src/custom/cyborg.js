/*!
 * "cyborg" — seed-composed 2D avatar style. Half-human, half-machine faces.
 * One side is skin with a human eye; the other side is a metal plate with a
 * glowing robotic eye, seams, bolts and wires. All parts authored on one
 * template (viewBox 0 0 240 240, face at cx=120) so every combination fits.
 * The mechanical side (left/right) and glow colour are seed-chosen.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('cyborg');
const S = '#0d1420';
const W = 4;
const WIRE = '#4a5568'; // dull cable grey

// ---- palettes ----
const BG = ['#0e141c', '#101820', '#0a0f16', '#141a24', '#1a1420', '#0c1a1a', '#181c22', '#111014', '#0d1826', '#201018', '#12202a', '#1c1c24', '#1a1218', '#0a1620', '#161a14'];
const SIDE = ['L', 'R']; // which half is mechanical
const GLOW = ['#28e0e0', '#ff3b3b', '#39e639', '#ffb020', '#b46bff', '#3b7bff', '#ff5db1', '#00ffc8', '#ff7a00'];
const SKIN = ['#ffdbb4', '#f8d3b0', '#eab188', '#c68642', '#8d5524', '#5c3a21', '#fcece2', '#e8b98c', '#7a4a2b', '#d99a6c', '#a86b3c', '#f0c9a0'];
const METAL = ['#b8c0cc', '#8a94a3', '#6f7883', '#c9a06a', '#9aa7b3', '#a7b0bd', '#7a8fa6', '#b0a0b8', '#c0703a'];
const HAIRC = ['#2b2b2b', '#4a3222', '#7a4a24', '#a85a2a', '#caa14a', '#e6c878', '#b34a3a', '#5b6cc4', '#e8e8e8', '#6f4e37', '#3a5a8c', '#8a3a6a', '#d0d0d8'];

// ---- fixed helpers ----
const HEADPATH = 'M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z';
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="14" ry="19" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="14" ry="19" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) => `<path d="${HEADPATH}" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const clipDef = (uid) => `<defs><clipPath id="${uid}"><path d="${HEADPATH}"/></clipPath></defs>`;

// Optional hair on the human half only. Takes (colour, side).
const HAIR = [
  () => '',
  (c, side) => (side === 'L'
    ? `<path d="M120 44 C150 42 186 60 186 108 C186 92 172 82 156 84 C156 70 130 66 120 74 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`
    : `<path d="M120 44 C90 42 54 60 54 108 C54 92 68 82 84 84 C84 70 110 66 120 74 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`),
  (c, side) => (side === 'L'
    ? `<path d="M118 40 C150 40 188 62 184 112 C182 96 168 86 154 90 C150 72 122 66 118 40 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M150 60 L168 40 L172 66 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`
    : `<path d="M122 40 C90 40 52 62 56 112 C58 96 72 86 86 90 C90 72 118 66 122 40 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M90 60 L72 40 L68 66 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`),
  (c, side) => (side === 'L'
    ? `<path d="M120 46 C148 44 182 60 182 96 C168 84 140 82 120 86 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`
    : `<path d="M120 46 C92 44 58 60 58 96 C72 84 100 82 120 86 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`),
  (c, side) => (side === 'L'
    ? `<path d="M118 42 C154 42 190 62 188 116 C184 98 168 86 152 90 C154 66 130 58 118 42 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`
    : `<path d="M122 42 C86 42 50 62 52 116 C56 98 72 86 88 90 C86 66 110 58 122 42 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`),
  (c, side) => (side === 'L'
    ? `<path d="M120 44 L128 66 L140 50 L150 70 L164 56 L172 76 L186 70 C188 92 186 104 186 104 C186 72 158 46 120 44 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`
    : `<path d="M120 44 L112 66 L100 50 L90 70 L76 56 L68 76 L54 70 C52 92 54 104 54 104 C54 72 82 46 120 44 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`),
  (c, side) => (side === 'L'
    ? `<path d="M120 46 C150 44 186 60 184 110 C180 92 166 84 150 88 C152 70 128 62 120 76 C120 62 120 52 120 46 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M182 108 q10 18 2 34" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`
    : `<path d="M120 46 C90 44 54 60 56 110 C60 92 74 84 90 88 C88 70 112 62 120 76 C120 62 120 52 120 46 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M58 108 q-10 18 -2 34" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`),
];

// Metal plate covering the mechanical half (clipped to the head). Takes (side, metal, uid).
const PLATE = [
  (side, m, uid) => {
    const L = side === 'L';
    const x0 = L ? 46 : 120;
    const px = L ? 86 : 154;
    const hx = L ? 46 : 176;
    return `<g clip-path="url(#${uid})"><rect x="${x0}" y="40" width="74" height="172" fill="${m}"/>` +
      `<rect x="${hx}" y="40" width="18" height="172" fill="#ffffff26"/>` +
      `<path d="M${px} 58 V198" fill="none" stroke="${S}" stroke-width="2.5" opacity="0.55"/>` +
      `<path d="M${L ? 60 : 132} 150 H${L ? 108 : 180}" stroke="${S}" stroke-width="2.5" opacity="0.55"/></g>`;
  },
  (side, m, uid) => {
    const L = side === 'L';
    const x0 = L ? 46 : 120;
    return `<g clip-path="url(#${uid})"><rect x="${x0}" y="40" width="74" height="172" fill="${m}"/>` +
      `<path d="M${L ? 58 : 126} 90 H${L ? 114 : 182}" stroke="${S}" stroke-width="2.5" opacity="0.5"/>` +
      `<path d="M${L ? 58 : 126} 150 H${L ? 114 : 182}" stroke="${S}" stroke-width="2.5" opacity="0.5"/>` +
      `<rect x="${L ? 48 : 178}" y="40" width="14" height="172" fill="#00000022"/></g>`;
  },
  (side, m, uid) => {
    const L = side === 'L';
    const x0 = L ? 46 : 120;
    const diag = L
      ? `<path d="M120 40 L120 206 L96 206 L120 150 L96 80 Z" fill="#00000018"/>`
      : `<path d="M120 40 L120 206 L144 206 L120 150 L144 80 Z" fill="#00000018"/>`;
    return `<g clip-path="url(#${uid})"><rect x="${x0}" y="40" width="74" height="172" fill="${m}"/>${diag}` +
      `<path d="M${L ? 70 : 126} 70 L${L ? 100 : 140} 120 L${L ? 70 : 126} 170" fill="none" stroke="${S}" stroke-width="2.5" opacity="0.5"/></g>`;
  },
  (side, m, uid) => {
    const L = side === 'L';
    const x0 = L ? 46 : 120;
    const cx = L ? 78 : 162;
    return `<g clip-path="url(#${uid})"><rect x="${x0}" y="40" width="74" height="172" fill="${m}"/>` +
      `<circle cx="${cx}" cy="158" r="10" fill="#00000022" stroke="${S}" stroke-width="2.5"/>` +
      `<circle cx="${cx}" cy="158" r="4" fill="${S}" opacity="0.5"/>` +
      `<path d="M${L ? 60 : 132} 96 H${L ? 110 : 180}" stroke="${S}" stroke-width="2.5" opacity="0.5"/></g>`;
  },
  (side, m, uid) => {
    const L = side === 'L';
    const x0 = L ? 46 : 120;
    const bx = L ? 52 : 126;
    return `<g clip-path="url(#${uid})"><rect x="${x0}" y="40" width="74" height="172" fill="${m}"/>` +
      `<g stroke="${S}" stroke-width="2" opacity="0.5" fill="none"><rect x="${bx}" y="60" width="36" height="30" rx="4"/><rect x="${bx}" y="98" width="36" height="30" rx="4"/><rect x="${bx}" y="136" width="36" height="30" rx="4"/></g></g>`;
  },
  (side, m, uid) => {
    const L = side === 'L';
    const x0 = L ? 46 : 120;
    const vx = L ? 66 : 150;
    return `<g clip-path="url(#${uid})"><rect x="${x0}" y="40" width="74" height="172" fill="${m}"/>` +
      `<rect x="${L ? 46 : 178}" y="40" width="16" height="172" fill="#00000022"/>` +
      `<g stroke="${S}" stroke-width="3" opacity="0.5">${[70, 100, 130, 160, 190].map((y) => `<path d="M${vx} ${y} h24"/>`).join('')}</g></g>`;
  },
  (side, m, uid) => {
    const L = side === 'L';
    const x0 = L ? 46 : 120;
    return `<g clip-path="url(#${uid})"><rect x="${x0}" y="40" width="74" height="172" fill="${m}"/>` +
      `<g fill="none" stroke="${S}" stroke-width="2" opacity="0.45"><path d="M${L ? 56 : 128} 70 h30 v40 h-20 v40"/><path d="M${L ? 60 : 132} 180 v-24 h24"/></g>` +
      `<g fill="${S}" opacity="0.4">${(L ? [[86, 70], [66, 150], [90, 180]] : [[128, 70], [156, 150], [132, 180]]).map(([cx, cy]) => `<circle cx="${cx}" cy="${cy}" r="2.5"/>`).join('')}</g></g>`;
  },
];

// Central seam dividing flesh from metal. Takes (side, glow).
const SEAM = [
  () => `<path d="M120 48 L120 204" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  (side, g) => `<path d="M120 48 L120 204" stroke="${S}" stroke-width="4"/><path d="M120 60 L120 150" stroke="${g}" stroke-width="2" opacity="0.85"/>`,
  () => `<path d="M120 48 L116 90 L124 130 L118 170 L120 204" fill="none" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>`,
  (side, g) => `<g><path d="M120 48 L120 204" stroke="${S}" stroke-width="4"/>${[70, 96, 122, 148, 174].map((y) => `<circle cx="120" cy="${y}" r="2.6" fill="${g}"/>`).join('')}</g>`,
  (side, g) => `<path d="M120 48 L120 204" stroke="${S}" stroke-width="5"/><g fill="${g}">${[64, 92, 120, 148, 176].map((y) => `<rect x="117" y="${y - 3}" width="6" height="6" rx="1"/>`).join('')}</g>`,
  () => `<path d="M120 48 C112 90 128 130 116 170 L120 204" fill="none" stroke="${S}" stroke-width="4" stroke-linejoin="round"/>`,
  (side, g) => `<g><path d="M120 48 V204" stroke="${S}" stroke-width="4"/><path d="M120 66 L110 78 M120 96 L130 108 M120 126 L110 138 M120 156 L130 168" stroke="${g}" stroke-width="2.5" stroke-linecap="round" opacity="0.85"/></g>`,
];

// Human brow on the flesh half (optional). Takes the human-eye x.
const BROW = [
  () => '',
  (x) => `<path d="M${x - 11} 110 q11 -6 22 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  (x) => `<path d="M${x - 11} 110 h22" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  (x) => `<path d="M${x - 11} 106 q11 -8 22 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  (x) => `<path d="M${x - 11} 106 q11 4 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  (x) => `<path d="M${x - 11} 104 l22 6" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  (x) => `<path d="M${x - 11} 108 h22" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

// Human eye on the flesh half. Takes the human-eye x.
const HUMANEYE = [
  (x) => `<circle cx="${x}" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="${x}" cy="127" r="5" fill="${S}"/>`,
  (x) => `<ellipse cx="${x}" cy="126" rx="12" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="${x + 2}" cy="126" r="4.5" fill="${S}"/>`,
  (x) => `<path d="M${x - 11} 128 Q${x} 117 ${x + 11} 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  (x) => `<circle cx="${x}" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="${x}" cy="126" r="6" fill="#6b4f2a"/><circle cx="${x}" cy="126" r="3" fill="${S}"/>`,
  (x) => `<path d="M${x - 11} 124 h22" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="${x}" cy="130" r="3" fill="${S}"/>`,
  (x) => `<circle cx="${x}" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="${x}" cy="126" r="6" fill="#2f6f4f"/><circle cx="${x}" cy="126" r="3" fill="${S}"/><circle cx="${x - 3}" cy="123" r="1.6" fill="#fff"/>`,
  (x) => `<path d="M${x - 11} 122 q11 -6 22 0 q-11 12 -22 0 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="${x}" cy="126" r="4" fill="${S}"/>`,
  (x) => `<path d="M${x - 11} 130 q11 -10 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="${x}" cy="124" r="3" fill="${S}"/>`,
];

// Robotic eye on the metal half. Takes (robot-eye x, glow).
const ROBOTEYE = [
  (x, g) => `<circle cx="${x}" cy="126" r="13" fill="${g}" opacity="0.25"/><circle cx="${x}" cy="126" r="8" fill="${g}" stroke="${S}" stroke-width="2"/><circle cx="${x}" cy="126" r="3" fill="#fff"/>`,
  (x, g) => `<rect x="${x - 15}" y="121" width="30" height="10" rx="5" fill="${g}" opacity="0.3"/><rect x="${x - 13}" y="122" width="26" height="8" rx="4" fill="#111" stroke="${S}" stroke-width="2"/><rect x="${x - 3}" y="123" width="6" height="6" rx="1" fill="${g}"/>`,
  (x, g) => `<circle cx="${x}" cy="126" r="12" fill="none" stroke="${g}" stroke-width="3"/><circle cx="${x}" cy="126" r="3.5" fill="${g}"/><path d="M${x} 112 V120 M${x} 132 V140 M${x - 14} 126 H${x - 6} M${x + 6} 126 H${x + 14}" stroke="${g}" stroke-width="2" stroke-linecap="round"/>`,
  (x, g) => `<circle cx="${x}" cy="126" r="12" fill="#111" stroke="${S}" stroke-width="2"/>${[[-5, -4], [3, -4], [-5, 3], [3, 3], [-1, -1]].map(([dx, dy]) => `<circle cx="${x + dx}" cy="${126 + dy}" r="2" fill="${g}"/>`).join('')}`,
  (x, g) => `<path d="M${x - 13} 122 L${x + 13} 122 L${x} 134 Z" fill="${g}" opacity="0.3" stroke="${S}" stroke-width="2" stroke-linejoin="round"/><circle cx="${x}" cy="125" r="3" fill="${g}"/>`,
  (x, g) => `<circle cx="${x}" cy="126" r="12" fill="${g}" opacity="0.2"/><path d="M${x - 12} 126 H${x + 12}" stroke="${g}" stroke-width="4" stroke-linecap="round"/><circle cx="${x}" cy="126" r="4" fill="#fff" stroke="${S}" stroke-width="1.5"/>`,
  (x, g) => `<rect x="${x - 12}" y="114" width="24" height="24" rx="4" fill="#0a0a0a" stroke="${S}" stroke-width="2"/><rect x="${x - 7}" y="119" width="14" height="14" rx="2" fill="${g}" opacity="0.35"/><circle cx="${x}" cy="126" r="3" fill="${g}"/>`,
  (x, g) => `<circle cx="${x}" cy="126" r="13" fill="#0a0a0a" stroke="${g}" stroke-width="2"/><path d="M${x} 126 L${x + 9} 120" stroke="${g}" stroke-width="2.5" stroke-linecap="round"/><path d="M${x} 126 L${x - 6} 132" stroke="${g}" stroke-width="2" stroke-linecap="round"/><circle cx="${x}" cy="126" r="2.5" fill="${g}"/>`,
  (x, g) => `<g><circle cx="${x}" cy="126" r="12" fill="${g}" opacity="0.18"/><ellipse cx="${x}" cy="126" rx="5" ry="11" fill="${g}" stroke="${S}" stroke-width="2"/><circle cx="${x}" cy="126" r="2" fill="#fff"/></g>`,
];

const NOSE = [
  () => '',
  () => `<path d="M120 134 q-5 10 -2 14 q2 2 4 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="2.6" fill="${S}"/>`,
  () => `<path d="M116 146 l4 4 l4 -4" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
  () => `<path d="M120 136 v10" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
];

// Mouth. Takes side (to place vent grille on the metal half).
const MOUTH = [
  () => `<path d="M104 164 Q120 176 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M106 166 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M104 164 Q120 172 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M104 164 H136" stroke="${S}" stroke-width="2" opacity="0.5"/>`,
  () => `<path d="M104 168 Q120 158 136 168" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  (side) => {
    const gx = side === 'L' ? 106 : 122;
    return `<path d="M104 165 H136" stroke="${S}" stroke-width="4" stroke-linecap="round"/><g stroke="${S}" stroke-width="2">${[0, 1, 2].map((i) => `<path d="M${gx + i * 5} 160 V170"/>`).join('')}</g>`;
  },
  () => `<ellipse cx="120" cy="166" rx="8" ry="9" fill="#3a0f18" stroke="${S}" stroke-width="3"/>`,
  () => `<path d="M104 162 Q120 174 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M110 167 h20" stroke="${S}" stroke-width="2" opacity="0.5"/>`,
  (side) => {
    const x = side === 'L' ? 108 : 116;
    return `<path d="M104 166 H136" stroke="${S}" stroke-width="4" stroke-linecap="round"/><g stroke="#111" stroke-width="4">${[0, 1, 2, 3].map((i) => `<path d="M${x + i * 5} 162 V170"/>`).join('')}</g>`;
  },
];

// Metal jaw plate on the mechanical half (optional). Takes (side, metal).
const JAW = [
  () => '',
  (side, m) => {
    const L = side === 'L';
    const d = L
      ? 'M120 150 L120 202 C104 200 92 190 86 170 C96 168 112 160 120 150 Z'
      : 'M120 150 L120 202 C136 200 148 190 154 170 C144 168 128 160 120 150 Z';
    return `<path d="${d}" fill="${m}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
      `<g stroke="${S}" stroke-width="2" opacity="0.6">${[0, 1, 2].map((i) => `<path d="M${L ? 96 : 126} ${176 + i * 6} H${L ? 114 : 144}"/>`).join('')}</g>`;
  },
  (side, m) => {
    const L = side === 'L';
    const d = L
      ? 'M120 156 L120 200 C106 198 94 188 90 172 Z'
      : 'M120 156 L120 200 C134 198 146 188 150 172 Z';
    return `<path d="${d}" fill="${m}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
  },
  (side, m) => {
    const L = side === 'L';
    const d = L
      ? 'M120 152 L120 200 C102 198 90 186 88 168 C100 166 112 160 120 152 Z'
      : 'M120 152 L120 200 C138 198 150 186 152 168 C140 166 128 160 120 152 Z';
    return `<path d="${d}" fill="${m}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
      `<circle cx="${L ? 100 : 140}" cy="182" r="3" fill="${S}"/>`;
  },
  (side, m) => {
    const L = side === 'L';
    const d = L
      ? 'M120 158 L120 198 C108 196 98 188 94 176 L120 172 Z'
      : 'M120 158 L120 198 C132 196 142 188 146 176 L120 172 Z';
    return `<path d="${d}" fill="${m}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M120 172 L${L ? 96 : 144} 176" stroke="${S}" stroke-width="2" opacity="0.5"/>`;
  },
];

// Bolts on the metal plate (optional). Takes (side, metal).
const BOLTS = [
  () => '',
  (side, m) => {
    const pts = side === 'L' ? [[62, 74], [60, 120], [70, 178], [100, 64]] : [[178, 74], [180, 120], [170, 178], [140, 64]];
    return `<g>${pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4.5" fill="${m}" stroke="${S}" stroke-width="2"/><path d="M${x - 2.5} ${y} h5" stroke="${S}" stroke-width="1.5"/>`).join('')}</g>`;
  },
  (side, m) => {
    const pts = side === 'L' ? [[58, 100], [58, 150], [96, 190]] : [[182, 100], [182, 150], [144, 190]];
    return `<g>${pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="5" fill="${m}" stroke="${S}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="1.6" fill="${S}"/>`).join('')}</g>`;
  },
  (side, m) => {
    const pts = side === 'L' ? [[64, 88], [58, 132], [80, 168]] : [[176, 88], [182, 132], [160, 168]];
    return `<g>${pts.map(([x, y]) => `<rect x="${x - 5}" y="${y - 5}" width="10" height="10" rx="2" fill="${m}" stroke="${S}" stroke-width="2"/><path d="M${x - 3} ${y - 3} l6 6 M${x + 3} ${y - 3} l-6 6" stroke="${S}" stroke-width="1.2"/>`).join('')}</g>`;
  },
  (side, m) => {
    const pts = side === 'L' ? [[70, 76], [56, 116], [56, 160], [88, 194]] : [[170, 76], [184, 116], [184, 160], [152, 194]];
    return `<g>${pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.5" fill="${m}" stroke="${S}" stroke-width="1.5"/>`).join('')}</g>`;
  },
];

// Wires / cables on the mechanical side (optional). Takes (side, glow).
const WIRES = [
  () => '',
  (side, g) => (side === 'L'
    ? `<g fill="none" stroke-width="3"><path d="M58 150 C40 160 40 186 54 200" stroke="${g}" opacity="0.85"/><path d="M66 168 C52 176 52 194 64 204" stroke="${WIRE}"/></g>`
    : `<g fill="none" stroke-width="3"><path d="M182 150 C200 160 200 186 186 200" stroke="${g}" opacity="0.85"/><path d="M174 168 C188 176 188 194 176 204" stroke="${WIRE}"/></g>`),
  (side, g) => {
    const L = side === 'L';
    const x = L ? 52 : 188;
    const d = L ? -1 : 1;
    return `<g fill="none" stroke-width="3"><path d="M${x} 120 q${d * 16} 20 ${d * 6} 44" stroke="${WIRE}"/><path d="M${x + d * 6} 132 q${d * 18} 16 ${d * 8} 40" stroke="${g}" opacity="0.85"/></g><circle cx="${x + d * 10}" cy="176" r="3" fill="${g}"/>`;
  },
  (side, g) => {
    const L = side === 'L';
    const x = L ? 56 : 184;
    const d = L ? -1 : 1;
    return `<g fill="none" stroke-width="3"><path d="M${x} 138 q${d * 24} 16 ${d * 10} 46" stroke="${WIRE}"/><path d="M${x + d * 8} 150 q${d * 20} 14 ${d * 6} 40" stroke="${g}" opacity="0.85"/><path d="M${x - d * 4} 128 q${d * 28} 20 ${d * 14} 52" stroke="${WIRE}"/></g>`;
  },
  (side, g) => {
    const L = side === 'L';
    const x = L ? 52 : 188;
    const d = L ? -1 : 1;
    return `<g fill="none" stroke="${g}" stroke-width="3" opacity="0.85"><path d="M${x} 120 L${x + d * 12} 140 L${x} 160 L${x + d * 12} 180"/></g><circle cx="${x}" cy="120" r="3" fill="${g}"/>`;
  },
];

// Ear-piece over the mechanical ear (optional). Takes (side, metal).
const EAR = [
  () => '',
  (side, m) => {
    const x = side === 'L' ? 55 : 185;
    return `<rect x="${x - 11}" y="120" width="22" height="26" rx="5" fill="${m}" stroke="${S}" stroke-width="3"/><circle cx="${x}" cy="133" r="4" fill="${S}"/>`;
  },
  (side, m) => {
    const x = side === 'L' ? 55 : 185;
    return `<g stroke="${S}" stroke-width="3"><rect x="${x - 10}" y="118" width="20" height="30" rx="4" fill="${m}"/><path d="M${x - 5} 126 h10 M${x - 5} 134 h10 M${x - 5} 142 h10" stroke-width="2"/></g>`;
  },
  (side, m) => {
    const x = side === 'L' ? 55 : 185;
    return `<g stroke="${S}" stroke-width="3"><circle cx="${x}" cy="132" r="13" fill="${m}"/><circle cx="${x}" cy="132" r="5" fill="${S}"/></g>`;
  },
  (side, m) => {
    const x = side === 'L' ? 55 : 185;
    return `<g stroke="${S}" stroke-width="3"><rect x="${x - 12}" y="116" width="24" height="34" rx="5" fill="${m}"/></g><circle cx="${x}" cy="126" r="2.5" fill="${S}"/><circle cx="${x}" cy="140" r="2.5" fill="${S}"/>`;
  },
];

// Antenna on the mechanical side of the head (optional). Takes (side, glow).
const ANTENNA = [
  () => '',
  (side, g) => {
    const x = side === 'L' ? 84 : 156;
    return `<path d="M${x} 52 V22" stroke="#8a94a3" stroke-width="4" stroke-linecap="round"/><circle cx="${x}" cy="18" r="5" fill="${g}" stroke="${S}" stroke-width="2"/>`;
  },
  (side, g) => {
    const L = side === 'L';
    const x = L ? 88 : 152;
    const tipx = x + (L ? -14 : 14);
    return `<path d="M${x} 54 L${tipx} 26" stroke="#8a94a3" stroke-width="4" stroke-linecap="round"/><circle cx="${tipx}" cy="22" r="4" fill="${g}"/><path d="M${x + (L ? -20 : 20)} 18 q${L ? -6 : 6} -4 ${L ? -4 : 4} -10" fill="none" stroke="${g}" stroke-width="2"/>`;
  },
  (side, g) => {
    const x = side === 'L' ? 80 : 160;
    return `<g><path d="M${x} 54 V30" stroke="#8a94a3" stroke-width="4"/><path d="M${x - 8} 30 H${x + 8}" stroke="#8a94a3" stroke-width="4" stroke-linecap="round"/><circle cx="${x - 8}" cy="30" r="3" fill="${g}"/><circle cx="${x + 8}" cy="30" r="3" fill="${g}"/></g>`;
  },
  (side, g) => {
    const x = side === 'L' ? 84 : 156;
    return `<g><path d="M${x} 52 V26" stroke="#8a94a3" stroke-width="4" stroke-linecap="round"/><circle cx="${x}" cy="22" r="5" fill="none" stroke="${g}" stroke-width="2"/><circle cx="${x}" cy="22" r="2" fill="${g}"/></g>`;
  },
  (side, g) => {
    const L = side === 'L';
    const x = L ? 82 : 158;
    return `<path d="M${x} 54 V30 M${x} 30 L${x + (L ? -12 : 12)} 20 M${x} 30 L${x + (L ? 12 : -12)} 22" stroke="#8a94a3" stroke-width="3.5" stroke-linecap="round"/><circle cx="${x + (L ? -12 : 12)}" cy="20" r="3" fill="${g}"/><circle cx="${x + (L ? 12 : -12)}" cy="22" r="3" fill="${g}"/>`;
  },
  (side, g) => {
    const x = side === 'L' ? 86 : 154;
    return `<path d="M${x} 52 C${x} 34 ${x + 14} 34 ${x + 14} 20" fill="none" stroke="#8a94a3" stroke-width="4" stroke-linecap="round"/><circle cx="${x + 14}" cy="17" r="4" fill="${g}" stroke="${S}" stroke-width="1.5"/>`;
  },
];

// Sensor panel on the mechanical brow (optional). Takes (side, glow).
const FOREHEAD = [
  () => '',
  () => '',
  (side, g) => {
    const L = side === 'L';
    const x = L ? 74 : 142;
    return `<rect x="${x}" y="96" width="24" height="12" rx="2" fill="#00000022" stroke="${S}" stroke-width="2"/><g fill="${g}">${[0, 1, 2].map((i) => `<rect x="${x + 3 + i * 7}" y="99" width="4" height="6" rx="1"/>`).join('')}</g>`;
  },
  (side, g) => {
    const x = side === 'L' ? 84 : 156;
    return `<circle cx="${x}" cy="102" r="6" fill="#00000022" stroke="${S}" stroke-width="2"/><circle cx="${x}" cy="102" r="2.5" fill="${g}"/>`;
  },
  (side, g) => {
    const x = side === 'L' ? 70 : 146;
    return `<g stroke="${g}" stroke-width="2" opacity="0.85"><path d="M${x} 100 h24"/><path d="M${x} 106 h16"/></g>`;
  },
];

// Telltale lights / vents on the mechanical cheek (optional). Takes (side, glow).
const CHEEK = [
  () => '',
  () => '',
  (side, g) => {
    const x = side === 'L' ? 72 : 156;
    return `<g stroke="${S}" stroke-width="1.5">${[0, 1, 2].map((i) => `<circle cx="${x + i * 8}" cy="152" r="3" fill="${g}"/>`).join('')}</g>`;
  },
  (side, g) => {
    const x = side === 'L' ? 68 : 156;
    return `<g stroke="${g}" stroke-width="2" opacity="0.7"><path d="M${x} 148 h16 M${x} 154 h16 M${x} 160 h16"/></g>`;
  },
  (side, g) => {
    const x = side === 'L' ? 78 : 162;
    return `<path d="M${x} 146 l10 6 l-10 6 Z" fill="${g}" opacity="0.5" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`;
  },
];

const CATS = {
  bg: BG, side: SIDE, glow: GLOW, skin: SKIN, metal: METAL, hairColor: HAIRC,
  hair: HAIR, plate: PLATE, seam: SEAM, brow: BROW, humanEye: HUMANEYE,
  robotEye: ROBOTEYE, forehead: FOREHEAD, nose: NOSE, mouth: MOUTH, cheek: CHEEK,
  jaw: JAW, bolts: BOLTS, wires: WIRES, antenna: ANTENNA, ear: EAR,
};

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const bg = normColor(options.backgroundColor) || p('bg');
  const side = p('side'); // 'L' or 'R'
  const glow = p('glow');
  const skin = p('skin');
  const metal = p('metal');
  const hairc = p('hairColor');
  const robotCx = side === 'L' ? 98 : 142; // eye on the mechanical half
  const humanCx = side === 'L' ? 142 : 98; // eye on the flesh half
  const uid = 'cy' + idx(seed, 'clip', 1000000000).toString(36);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    clipDef(uid),
    ears(skin),
    head(skin),
    p('hair')(hairc, side),
    p('plate')(side, metal, uid),
    p('seam')(side, glow),
    p('brow')(humanCx),
    p('humanEye')(humanCx),
    p('robotEye')(robotCx, glow),
    p('forehead')(side, glow),
    p('nose')(),
    p('mouth')(side),
    p('cheek')(side, glow),
    p('jaw')(side, metal),
    p('bolts')(side, metal),
    p('wires')(side, glow),
    p('ear')(side, metal),
    p('antenna')(side, glow),
  ];
  return svgDoc(options.size, layers);
}
