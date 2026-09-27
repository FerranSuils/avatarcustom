/*!
 * "poseidon" — seed-composed 2D avatar style. Greek god of the sea.
 * Authored on the shared template (viewBox 0 0 240 240, face at cx=120) so any
 * combination lines up: a wavy sea-green / blue-white beard + flowing wet mane,
 * a coral crown or shell diadem on the hairline, a trident clutched by the
 * shoulder, barnacle / scale / seaweed accents, and a scale-armour collar.
 * Avataaars-grade expression sets — the sea-sick vomit is thematic gold.
 * Add entries to any array to vary.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('poseidon');
const S = '#152525';
const W = 4;
const GOLD = '#e8c34a';
const CORAL = '#e2725b';
const SHELL = '#f3d9c0';
const PEARL = '#f7f4ee';
const FOAM = '#bfe3e8';
const TRIDG = '#d9b23a';
const TRIDG2 = '#a8801f';

// Sea-weathered complexions — warm tones plus a few teal-tinged (brine-kissed).
const SKIN = ['#f0d0b0', '#e6b98f', '#d9a877', '#c68642', '#b07a44', '#9c6b3f', '#8d5524', '#7a4a2b', '#5c3a21', '#a9c4bc', '#8fb0a8', '#6f948c'];
// Beard and mane are matched: sea greens, blue-whites, brine silver.
const HAIRC = ['#dbeeea', '#bfe0da', '#a7d3cc', '#8fc4bb', '#7fbdb4', '#cfe3ec', '#aecfe0', '#8fb8c8', '#e6efee', '#b9c6c2', '#93a8a6'];
// Sea-cloth for togas / scale mail — pale brine, deep teal.
const TOGAC = ['#dfecea', '#cfe2df', '#bcdfe0', '#a9d0cc', '#2a8fa3', '#1f6f8b'];
// Deep ocean, turquoise, storm sea, coral, abyss.
const BG = ['#1b4a6b', '#175a7a', '#1f6f8b', '#2a8fa3', '#3fb0b0', '#57c7c0', '#134a52', '#0e3550', '#0a2740', '#e2725b', '#e88a6a', '#123a4a', '#0c2233', '#1a5f6a'];

// ── Shared face template (identical anchors to suils/baker) ──────────────────
const neck = (skin) => `<path d="M104 194 L104 214 Q120 222 136 214 L136 194 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// ── Small expression building blocks (eye anchors: cy 126, cx 98 / 142) ──────
const eyeO = (cx, r = 10) =>
  `<circle cx="${cx}" cy="126" r="${r}" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx + 1}" cy="127" r="5" fill="${S}"/><circle cx="${cx - 2}" cy="123" r="1.8" fill="#fff"/>`;
const heart = (cx, cy) =>
  `<path d="M${cx} ${cy + 9} C${cx - 11} ${cy + 1} ${cx - 10} ${cy - 9} ${cx - 4.5} ${cy - 9} ` +
  `C${cx - 2} ${cy - 9} ${cx - 0.5} ${cy - 7} ${cx} ${cy - 4.5} C${cx + 0.5} ${cy - 7} ${cx + 2} ${cy - 9} ${cx + 4.5} ${cy - 9} ` +
  `C${cx + 10} ${cy - 9} ${cx + 11} ${cy + 1} ${cx} ${cy + 9} Z" fill="#e8476b" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const xeye = (cx, cy) =>
  `<path d="M${cx - 8} ${cy - 8} L${cx + 8} ${cy + 8} M${cx + 8} ${cy - 8} L${cx - 8} ${cy + 8}" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`;
const tear = (cx) =>
  `<path d="M${cx} 140 C${cx - 4} 150 ${cx - 4} 156 ${cx} 158 C${cx + 4} 156 ${cx + 4} 150 ${cx} 140 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;
// Divine glowing eyes — a radiant sea-green disc ringed with little rays.
const glowEye = (cx, color) =>
  `<g stroke="${color}" stroke-width="2" stroke-linecap="round" opacity="0.85"><path d="M${cx - 17} 126 h-6"/><path d="M${cx + 17} 126 h6"/><path d="M${cx} 108 v-5"/><path d="M${cx - 13} 114 l-4 -3"/><path d="M${cx + 13} 114 l4 -3"/></g>` +
  `<circle cx="${cx}" cy="126" r="11" fill="${color}" stroke="${S}" stroke-width="3"/><circle cx="${cx}" cy="126" r="4.5" fill="#fff"/><circle cx="${cx}" cy="126" r="1.8" fill="${S}"/>`;

// ── Themed building blocks: trident, water, coral, shells, scales ────────────
const trident = (x, y, s, rot) =>
  `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" stroke="${S}" stroke-width="2" stroke-linejoin="round">` +
  `<rect x="-3" y="-4" width="6" height="70" rx="3" fill="${TRIDG}"/>` +
  `<rect x="-30" y="-11" width="60" height="7" rx="3.5" fill="${TRIDG}"/>` +
  `<path d="M-27 -11 L-27 -40 Q-27 -51 -22 -55 Q-17 -51 -17 -40 L-17 -11 Z" fill="${TRIDG}"/>` +
  `<path d="M-5 -11 L-5 -48 Q0 -60 5 -48 L5 -11 Z" fill="${TRIDG}"/>` +
  `<path d="M17 -11 L17 -40 Q17 -51 22 -55 Q27 -51 27 -40 L27 -11 Z" fill="${TRIDG}"/>` +
  `<circle cx="0" cy="34" r="5" fill="${TRIDG2}"/></g>`;
const waveCurl = (x, y, s, rot) =>
  `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" fill="${FOAM}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M0 0 C-26 -4 -42 -26 -30 -46 C-18 -62 14 -60 22 -38 C27 -22 15 -8 2 -12 C-8 -15 -12 -26 -3 -32 C1 -35 8 -32 8 -25 Z"/></g>`;
const droplet = (x, y, s = 1) =>
  `<path d="M${x} ${y} C${x - 4 * s} ${y + 7 * s} ${x - 4 * s} ${y + 12 * s} ${x} ${y + 13 * s} C${x + 4 * s} ${y + 12 * s} ${x + 4 * s} ${y + 7 * s} ${x} ${y} Z" fill="#9fd6e6" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`;
const bubble = (x, y, r) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${FOAM}" stroke-width="2"/><circle cx="${x - r * 0.35}" cy="${y - r * 0.35}" r="1.2" fill="#eaf7fa"/>`;
const diadem = (c) => `<path d="M52 92 Q120 74 188 92 L188 100 Q120 84 52 100 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const coralBranch = (x, base, fill) =>
  `<path d="M${x} ${base} L${x} ${base - 18} M${x} ${base - 9} l-8 -9 M${x} ${base - 13} l8 -10 M${x - 8} ${base - 18} l-4 -6 M${x + 8} ${base - 23} l3 -6" fill="none" stroke="${fill}" stroke-width="4" stroke-linecap="round"/>`;
const shellFan = (x, y, fill) =>
  `<path d="M${x} ${y} Q${x - 20} ${y} ${x - 18} ${y - 18} Q${x - 9} ${y - 26} ${x} ${y - 24} Q${x + 9} ${y - 26} ${x + 18} ${y - 18} Q${x + 20} ${y} ${x} ${y} Z" fill="${fill}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>` +
  `<path d="M${x} ${y} L${x} ${y - 24} M${x - 10} ${y - 2} L${x - 7} ${y - 20} M${x + 10} ${y - 2} L${x + 7} ${y - 20}" stroke="${S}" stroke-width="1.5" fill="none"/>`;
const scaleRow = (y, c) => Array.from({ length: 9 }, (_, i) => { const x = 66 + i * 14; return `<path d="M${x - 8} ${y} q8 12 16 0 Z" fill="${c}" stroke="${S}" stroke-width="1.6"/>`; }).join('');
const shoulders = (c) => `<path d="M46 240 L52 208 C84 224 156 224 188 208 L194 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;

// ── WATER — wave curls, droplets and bubbles in the border, behind the head ──
const WATER = [
  () => '',
  () => waveCurl(214, 150, 1.1, -8) + waveCurl(28, 92, 0.8, 172),
  () => droplet(30, 70) + droplet(212, 66, 1.2) + droplet(44, 140) + droplet(200, 150) + droplet(120, 12, 1.1),
  () => bubble(30, 150, 6) + bubble(22, 130, 4) + bubble(36, 112, 3) + bubble(210, 150, 6) + bubble(218, 128, 4),
  () => waveCurl(216, 150, 1.0, -8) + droplet(28, 90) + droplet(206, 70) + droplet(40, 150),
];

// ── HAIR — flowing, wet sea manes (a none included; crown sits over it) ──────
const HAIR = [
  () => '',
  (c) => `<path d="M52 118 C52 66 82 40 120 40 C158 40 188 66 188 118 C188 96 170 78 150 82 C150 62 96 62 90 82 C70 78 52 96 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // long wet locks flowing past the shoulders
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M48 120 C48 70 82 42 120 42 C158 42 192 70 192 120 C192 98 174 82 152 86 C152 66 88 66 88 86 C66 82 48 98 48 120 Z"/><path d="M50 108 C42 154 46 186 54 206 C62 194 62 178 66 160 C60 142 56 124 58 110 Z"/><path d="M190 108 C198 154 194 186 186 206 C178 194 178 178 174 160 C180 142 184 124 182 110 Z"/></g>`,
  // swept by the current
  (c) => `<path d="M48 116 C46 78 64 50 96 52 C80 44 70 34 84 34 C92 26 112 30 116 44 C130 34 156 40 168 58 C182 52 190 84 184 118 C184 100 168 90 150 92 C150 72 90 72 90 92 C68 90 50 98 48 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // wild, seaweed-like mane
  (c) => `<path d="M48 120 C44 92 46 60 64 66 C60 48 74 40 86 50 C92 36 108 36 112 50 C120 38 134 40 136 54 C148 44 162 52 158 68 C176 60 182 92 176 120 C176 100 160 88 150 90 C150 70 90 70 90 90 C64 88 48 100 48 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // centre-parted, dripping
  (c) => `<path d="M52 120 C52 66 86 44 120 44 C154 44 188 66 188 120 C188 100 172 88 154 90 C152 72 130 66 122 82 L120 84 L118 82 C110 66 88 72 86 90 C68 88 52 100 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // shoulder-length waves
  (c) => `<path d="M50 118 C50 64 84 42 120 42 C156 42 190 64 190 118 C190 150 184 178 176 198 C172 190 170 182 172 172 C166 182 160 184 158 176 C160 160 160 130 156 118 C156 98 150 86 150 86 C150 68 90 68 90 86 C90 86 84 98 84 118 C80 130 80 160 82 176 C80 184 74 182 68 172 C70 182 68 190 64 198 C56 178 50 150 50 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // slicked-back volume
  (c) => `<path d="M60 112 C58 62 88 40 120 40 C152 40 182 62 180 112 C176 98 166 92 158 94 C154 78 132 72 118 76 C104 78 96 88 92 100 C84 96 70 100 60 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

// ── BROWS — carry the beard colour; a seaweed-strand variant included ────────
const BROWS = [
  (c) => `<path d="M84 106 h26" stroke="${c}" stroke-width="7" stroke-linecap="round"/><path d="M130 106 h26" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`,
  (c) => `<path d="M83 107 q14 -8 28 -2" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/><path d="M129 105 q14 -6 28 2" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`,
  // furrowed against the storm
  (c) => `<path d="M84 102 q14 6 27 5" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/><path d="M129 107 q13 -1 27 -5" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`,
  // seaweed-strand brows
  () => `<g fill="none" stroke="#3f8a5a" stroke-width="5" stroke-linecap="round"><path d="M84 108 q6 -8 12 -2 q6 -8 13 -1"/><path d="M131 105 q6 -8 12 -1 q6 -8 13 0"/></g>`,
  // raised
  (c) => `<path d="M83 102 q14 -6 28 0" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/><path d="M129 102 q14 -6 28 0" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`,
  // very bushy, filled
  (c) => `<path d="M82 108 q14 -12 30 -4 q-2 6 -6 7 q-12 -4 -24 2 Z" fill="${c}" stroke="${S}" stroke-width="1.5"/><path d="M128 104 q16 -8 30 4 q-6 5 -10 4 q-10 -6 -20 -1 Z" fill="${c}" stroke="${S}" stroke-width="1.5"/>`,
  // wavy, tidal
  (c) => `<path d="M84 106 q7 -7 13 -2 q6 5 13 -1" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M130 106 q7 -7 13 -2 q6 5 13 -1" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`,
];

// ── EYES — avataaars-grade set incl. divine sea-green glow ───────────────────
const EYES = [
  () => eyeO(98) + eyeO(142),
  () => heart(98, 126) + heart(142, 126),
  () => xeye(98, 126) + xeye(142, 126),
  () => eyeO(98) + eyeO(142) + tear(92) + tear(148),
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142),
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="97" cy="128" r="4.5" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="128" r="4.5" fill="${S}"/>`,
  () => `<path d="M88 123 Q98 132 108 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 123 Q142 132 152 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="5" fill="${S}"/>`,
  () => `<path d="M86 124 q12 6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M89 131 q9 3 18 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><path d="M130 124 q12 6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M133 131 q9 3 18 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  () => glowEye(98, '#5fe0d0') + glowEye(142, '#5fe0d0'),
];

const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M114 144 q6 5 12 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="114" cy="143" r="1.6" fill="${S}"/><circle cx="126" cy="143" r="1.6" fill="${S}"/>`,
];

// ── MOUTH — full avataaars-grade set. Index 7 (eating) takes skin. ───────────
const MOUTH = [
  // smile
  () => `<path d="M104 163 Q120 179 136 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big toothy laugh
  () => `<path d="M100 162 Q120 184 140 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 162 h40" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M112 163 v8 M120 163 v10 M128 163 v8" stroke="${S}" stroke-width="1.5"/>`,
  // hearty open laugh
  () => `<path d="M100 160 Q120 166 140 160 Q138 186 120 188 Q102 186 100 160 Z" fill="#7a1f2b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#fff"/>`,
  // grimace — teeth grid
  () => `<rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // sea-sick vomit — a teal-green stream and drips (theme)
  () => `<path d="M103 158 Q120 150 137 158 Q137 172 120 176 Q103 172 103 158 Z" fill="#3a6a5a" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M109 165 C106 178 105 190 108 199 Q120 207 132 199 C135 190 134 178 131 165 Q120 172 109 165 Z" fill="#67c9b4" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="186" rx="2.6" ry="3.4" fill="#4bb39c"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#4bb39c"/>` +
    `<circle cx="107" cy="205" r="3" fill="#67c9b4" stroke="${S}" stroke-width="2"/><circle cx="133" cy="203" r="2.6" fill="#67c9b4" stroke="${S}" stroke-width="2"/>`,
  // scream — huge dark open mouth
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 174 132 184 Q120 190 108 184 Z" fill="#e5738a"/>`,
  // eating — puffed cheeks (takes skin)
  (c) => `<circle cx="95" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="145" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="90" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/><ellipse cx="140" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/>`,
  // sad frown
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M104 167 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy line
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // spitting a seawater spout (theme)
  () => `<ellipse cx="120" cy="166" rx="6" ry="7" fill="#7a3b46" stroke="${S}" stroke-width="3"/><g fill="#9fd6e6" stroke="${S}" stroke-width="1.2"><circle cx="120" cy="182" r="2.6"/><circle cx="113" cy="190" r="2"/><circle cx="127" cy="190" r="2"/><circle cx="120" cy="196" r="1.8"/></g>`,
];

// ── BEARD — wavy sea-green / blue-white; the inner curve keeps the mouth open ─
const BEARD = [
  () => '',
  // full rounded
  (c) => `<path d="M70 148 C74 196 94 212 120 212 C146 212 166 196 170 148 C170 176 152 188 120 188 C88 188 70 176 70 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // very long, wavy (like a wave)
  (c) => `<path d="M70 148 C68 194 76 220 88 232 C94 226 100 230 106 228 C112 234 120 231 126 228 C132 234 140 226 146 232 C158 220 168 194 170 148 C170 176 152 188 120 188 C88 188 70 176 70 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // long pointed
  (c) => `<path d="M70 148 C72 192 84 216 108 226 C114 230 126 230 132 226 C156 216 168 192 170 148 C170 176 152 188 120 188 C88 188 70 176 70 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // forked, twin tails
  (c) => `<path d="M70 148 C72 196 84 214 106 224 C112 214 116 208 120 208 C124 208 128 214 134 224 C156 214 168 196 170 148 C170 176 152 188 120 188 C88 188 70 176 70 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // wide and bushy
  (c) => `<path d="M60 148 C64 200 88 216 120 216 C152 216 176 200 180 148 C180 178 162 190 120 190 C78 190 60 178 60 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // extremely long, tapering into the deep
  (c) => `<path d="M70 148 C70 200 78 232 96 240 L104 236 Q112 240 120 238 Q128 240 136 236 L144 240 C162 232 170 200 170 148 C170 176 152 188 120 188 C88 188 70 176 70 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // curling wave tips
  (c) => `<path d="M70 148 C72 196 84 214 100 222 C92 232 104 240 112 232 C104 230 110 224 114 222 M170 148 C168 196 156 214 140 222 C148 232 136 240 128 232 C136 230 130 224 126 222 M170 148 C170 176 152 188 120 188 C88 188 70 176 70 148" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
];

// ── BARNACLE — brine accents on the face (scales, barnacles, seaweed, star) ──
const BARNACLE = [
  () => '',
  // teal scale patch on the right cheek
  () => `<g fill="#5fb0a4" stroke="${S}" stroke-width="1.4" opacity="0.92">${[[150, 150], [162, 150], [156, 158], [144, 158], [168, 158]].map(([x, y]) => `<path d="M${x - 6} ${y} a6 6 0 0 1 12 0 Z"/>`).join('')}</g>`,
  // barnacle cluster on the left cheek
  () => `<g stroke="${S}" stroke-width="1.5">${[[82, 152, 6], [92, 158, 5], [76, 160, 4]].map(([x, y, r]) => `<path d="M${x - r} ${y} L${x - r * 0.5} ${y - r} L${x + r * 0.5} ${y - r} L${x + r} ${y} Z" fill="#d8cdbf"/><ellipse cx="${x}" cy="${y}" rx="${r}" ry="2" fill="#b7a892"/>`).join('')}</g>`,
  // a seaweed strand trailing by the right jaw
  () => `<path d="M186 122 q12 18 3 38 q-9 18 5 38" fill="none" stroke="#3f8a5a" stroke-width="5" stroke-linecap="round"/><path d="M184 150 q8 -3 13 3 M190 178 q-9 -2 -13 5" fill="none" stroke="#3f8a5a" stroke-width="4" stroke-linecap="round"/>`,
  // a little starfish clinging to the cheek
  () => `<g transform="translate(156 150)" fill="${CORAL}" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"><path d="M0 -9 L2.6 -2.6 L9 -1 L3 3 L4 9 L0 5 L-4 9 L-3 3 L-9 -1 L-2.6 -2.6 Z"/></g>`,
];

// ── CROWN — coral crown / shell diadem on the hairline over hair (accessory) ─
const CROWN = [
  () => '',
  () => diadem(CORAL) + coralBranch(120, 88, CORAL) + coralBranch(90, 90, '#e0846f') + coralBranch(150, 90, '#e0846f'),
  () => diadem(GOLD) + shellFan(120, 86, SHELL) + [88, 104, 136, 152].map((x) => `<circle cx="${x}" cy="88" r="3.2" fill="${PEARL}" stroke="${S}" stroke-width="1.3"/>`).join(''),
  () => diadem(GOLD) + [70, 90, 110, 130, 150, 170].map((x) => `<circle cx="${x}" cy="88" r="3" fill="${PEARL}" stroke="${S}" stroke-width="1.3"/>`).join('') + `<path d="M104 88 L110 68 L116 88 Z M124 88 L130 66 L136 88 Z" fill="${GOLD}" stroke="${S}" stroke-width="1.8" stroke-linejoin="round"/>`,
  () => diadem('#d0563f') + [66, 82, 98, 114, 126, 142, 158, 174].map((x, i) => `<path d="M${x} 90 L${x + (i % 2 ? 3 : -3)} ${72 - (i % 3) * 3} L${x + 5} 90 Z" fill="${CORAL}" stroke="${S}" stroke-width="1.4" stroke-linejoin="round"/>`).join(''),
];

// ── COLLAR — sea toga / scale armour with a shell or coral clasp ─────────────
const COLLAR = [
  () => '',
  // sea toga + shell clasp
  (tc) => shoulders(tc) + `<path d="M98 212 Q120 224 142 212" fill="none" stroke="${S}" stroke-width="3"/>` + shellFan(120, 222, SHELL),
  // teal scale armour
  (tc) => shoulders(tc) + `<g>${scaleRow(212, '#2a8fa3')}${scaleRow(222, '#237e90')}${scaleRow(232, '#1f6f8b')}</g>`,
  // toga + coral clasp
  (tc) => shoulders(tc) + `<path d="M52 210 C84 226 156 226 188 210" fill="none" stroke="${S}" stroke-width="3"/><circle cx="120" cy="216" r="7" fill="${CORAL}" stroke="${S}" stroke-width="2"/><circle cx="120" cy="216" r="2.4" fill="#b8402e"/>`,
  // gold-trimmed scale mail
  (tc) => shoulders(tc) + `<g>${scaleRow(214, '#3fae9a')}${scaleRow(224, '#2f9384')}</g>` + `<path d="M52 210 C84 226 156 226 188 210" fill="none" stroke="${GOLD}" stroke-width="4"/>`,
  // shell-plated collar
  (tc) => shoulders(tc) + [72, 96, 120, 144, 168].map((x) => shellFan(x, 224, '#ecd3bf')).join(''),
];

// ── FRIEND — a fish or seahorse companion (mostly none) ─────────────────────
const FRIEND = [
  () => '',
  () => '',
  // a little fish darting at the lower-left
  () => `<g transform="translate(52 198)" stroke="${S}" stroke-width="2" stroke-linejoin="round"><ellipse cx="0" cy="0" rx="14" ry="9" fill="#f0913f"/><path d="M12 0 L26 -9 L26 9 Z" fill="#f0913f"/><path d="M-2 -9 q6 -4 10 0 M-2 9 q6 4 10 0" fill="none" stroke-width="1.5"/><circle cx="-7" cy="-2" r="1.6" fill="${S}"/></g>`,
  // a seahorse by the right shoulder
  () => `<g transform="translate(196 196)" stroke="${S}" stroke-width="2" fill="#e0b84a" stroke-linejoin="round"><path d="M-2 -22 q-11 1 -11 11 q0 8 6 12 q-7 5 -2 12 q4 -2 6 -7 q7 -1 8 -10 q0 -6 -4 -10 q7 -2 7 -9 q0 -7 -8 -8 Z"/><path d="M-4 -22 q-5 -6 1 -9" fill="none"/><circle cx="-6" cy="-15" r="1.4" fill="${S}"/><path d="M-9 -6 h5 M-8 0 h5" stroke-width="1.3" fill="none"/></g>`,
];

// ── TRIDENT — clutched by the shoulder (none included) ──────────────────────
const TRIDENT = [
  () => '',
  () => trident(198, 150, 1.05, 8),
  () => trident(42, 150, 1.05, -8),
  () => trident(70, 150, 1.15, -32),
  () => trident(198, 148, 1.15, 8) + `<path d="M196 168 q10 6 6 16 q-8 6 -2 16" fill="none" stroke="#3f8a5a" stroke-width="3" stroke-linecap="round"/>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, togaColor: TOGAC, water: WATER, hair: HAIR, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, beard: BEARD, barnacle: BARNACLE, crown: CROWN, collar: COLLAR, friend: FRIEND, trident: TRIDENT };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const togac = p('togaColor');
  // Sea colours are the theme — hair and beard are matched directly.
  const beardc = hairc;
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('water')(),
    neck(skin),
    ears(skin),
    head(skin),
    p('collar')(togac),
    p('beard')(beardc),
    p('brows')(beardc),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    p('barnacle')(),
    p('hair')(hairc),
    p('crown')(),
    p('friend')(),
    p('trident')(),
  ];
  return svgDoc(options.size, layers);
}
