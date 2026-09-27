/*!
 * "zeus" — seed-composed 2D avatar style. Greek god of thunder and the sky.
 * Authored on the shared template (viewBox 0 0 240 240, face at cx=120) so any
 * combination lines up: a big flowing WHITE beard + matching swept mane, a
 * golden laurel wreath on the hairline, lightning bolts held and crackling, a
 * himation toga with a gold clasp. Avataaars-grade expression sets (a
 * thunderous laugh, a scream, hearts, dizzy…). Add entries to any array to vary.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('zeus');
const S = '#1a1a1a';
const W = 4;
const GOLD = '#e8c34a';
const GOLDD = '#b8912f';
const BOLT = '#ffd63a';
const CLOUDG = '#8a97a3';

// Gods come in all shades — a broad, diverse complexion set.
const SKIN = ['#ffdbb4', '#f8d3b0', '#f1c27d', '#eab188', '#e0ac69', '#d29b68', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21', '#4a2e1c'];
// Beard and mane are matched: whites, silvers, greys and a pale immortal gold.
const HAIRC = ['#ffffff', '#f4f3ef', '#e8e8e8', '#dcdcdc', '#cfcfcf', '#e9e2c9', '#efe6b8', '#d8d2c4', '#c9c2b0', '#b8b0a0', '#9aa0a6'];
// Toga / himation cloth — creamy whites, a royal purple, a warm terracotta.
const TOGAC = ['#f4f1e8', '#eae4d3', '#e8dcc0', '#dfe7ef', '#8e6fb0', '#b0857a'];
// Sky blue, storm grey, olympus gold, cloud white, thundercloud.
const BG = ['#bcdcf5', '#a9cfee', '#8fbce6', '#dbe7f0', '#cdd6de', '#b7c2cc', '#9aa7b3', '#f3e6b8', '#ecd487', '#f7f4ea', '#e8edf2', '#5b6b7a', '#3f4c59', '#2c3742'];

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
// Divine glowing eyes — a radiant disc ringed with little rays.
const glowEye = (cx, color) =>
  `<g stroke="${color}" stroke-width="2" stroke-linecap="round" opacity="0.85"><path d="M${cx - 17} 126 h-6"/><path d="M${cx + 17} 126 h6"/><path d="M${cx} 108 v-5"/><path d="M${cx - 13} 114 l-4 -3"/><path d="M${cx + 13} 114 l4 -3"/></g>` +
  `<circle cx="${cx}" cy="126" r="11" fill="${color}" stroke="${S}" stroke-width="3"/><circle cx="${cx}" cy="126" r="4.5" fill="#fff"/><circle cx="${cx}" cy="126" r="1.8" fill="${S}"/>`;

// ── Themed building blocks: lightning, clouds, laurel ────────────────────────
const bolt = (x, y, s, rot, fill = BOLT) =>
  `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M3 -30 L-11 2 L-1 2 L-9 30 L15 -6 L4 -6 L11 -30 Z" fill="${fill}"/></g>`;
const cloud = (x, y, s, fill) =>
  `<g transform="translate(${x} ${y}) scale(${s})" fill="${fill}" stroke="${S}" stroke-width="2" stroke-linejoin="round"><path d="M-30 12 q-11 0 -11 -10 q0 -9 10 -8 q-2 -13 12 -13 q9 0 12 8 q6 -6 14 -1 q11 -2 11 9 q9 1 6 10 q-3 6 -11 5 Z"/></g>`;
const leaf = (x, y, a, fill) =>
  `<ellipse cx="${x}" cy="${y}" rx="9" ry="4.2" fill="${fill}" stroke="${S}" stroke-width="1.6" transform="rotate(${a} ${x} ${y})"/>`;
// Two laurel branches climbing from the temples to meet at the crown.
const laurel = (fill) => {
  const P = [[58, 124, -64], [59, 107, -58], [64, 90, -48], [72, 75, -36], [85, 63, -24], [99, 54, -12], [113, 49, -4]];
  return P.map(([x, y, a]) => leaf(x, y, a, fill)).join('') + P.map(([x, y, a]) => leaf(240 - x, y, -a, fill)).join('');
};
const berry = (x, y) => `<circle cx="${x}" cy="${y}" r="2.4" fill="${GOLD}" stroke="${S}" stroke-width="1"/>`;
const shoulders = (c) => `<path d="M46 240 L52 208 C84 224 156 224 188 208 L194 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const clasp = (x, y, gem = GOLDD) => `<circle cx="${x}" cy="${y}" r="7" fill="${GOLD}" stroke="${S}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="2.6" fill="${gem}"/>`;
const scarBolt = (x) =>
  `<path d="M${x} 90 l-5 10 l4 1 l-6 13" fill="none" stroke="#caa079" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="M${x} 90 l-5 10 l4 1 l-6 13" fill="none" stroke="${S}" stroke-width="0.9" stroke-linecap="round" stroke-linejoin="round" opacity="0.5"/>`;

// ── SKY — storm crackle behind the head (kept in the border, none included) ───
const SKY = [
  () => '',
  () => cloud(52, 40, 1.0, '#b7c2cc') + cloud(196, 44, 0.9, '#c6d0d8'),
  () => cloud(50, 36, 1.0, '#9aa7b3') + cloud(196, 40, 0.9, '#aab6c0') + bolt(30, 118, 0.6, -18) + bolt(210, 116, 0.6, 18),
  () => bolt(26, 92, 0.55, -20) + bolt(214, 90, 0.55, 20) + bolt(120, 14, 0.6, 0) + bolt(40, 150, 0.5, -30) + bolt(200, 150, 0.5, 30),
  () => cloud(58, 30, 1.1, CLOUDG) + cloud(182, 32, 1.05, '#9aa7b3') + cloud(120, 22, 1.0, '#7f8c98') + bolt(120, 12, 0.55, 0),
];

// ── HAIR — swept white manes (shown always; wreath sits over it). A none too ──
const HAIR = [
  () => '',
  // crown swoop
  (c) => `<path d="M52 118 C52 66 82 40 120 40 C158 40 188 66 188 118 C188 96 170 78 150 82 C150 62 96 62 90 82 C70 78 52 96 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // long wavy mane with side locks
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M48 120 C48 70 82 42 120 42 C158 42 192 70 192 120 C192 98 174 82 152 86 C152 66 88 66 88 86 C66 82 48 98 48 120 Z"/><path d="M50 108 C44 152 46 182 52 202 C60 192 62 178 66 160 C60 142 56 124 58 110 Z"/><path d="M190 108 C196 152 194 182 188 202 C180 192 178 178 174 160 C180 142 184 124 182 110 Z"/></g>`,
  // windswept to one side
  (c) => `<path d="M48 116 C46 78 64 50 96 52 C80 44 70 34 84 34 C92 26 112 30 116 44 C130 34 156 40 168 58 C182 52 190 84 184 118 C184 100 168 90 150 92 C150 72 90 72 90 92 C68 90 50 98 48 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // big flowing frizzy mane
  (c) => `<path d="M48 120 C44 92 46 60 64 66 C60 48 74 40 86 50 C92 36 108 36 112 50 C120 38 134 40 136 54 C148 44 162 52 158 68 C176 60 182 92 176 120 C176 100 160 88 150 90 C150 70 90 70 90 90 C64 88 48 100 48 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // centre-parted, flowing
  (c) => `<path d="M52 120 C52 66 86 44 120 44 C154 44 188 66 188 120 C188 100 172 88 154 90 C152 72 130 66 122 82 L120 84 L118 82 C110 66 88 72 86 90 C68 88 52 100 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // shoulder-length, wavy
  (c) => `<path d="M50 118 C50 64 84 42 120 42 C156 42 190 64 190 118 C190 150 184 178 176 198 C172 190 170 182 172 172 C166 182 160 184 158 176 C160 160 160 130 156 118 C156 98 150 86 150 86 C150 68 90 68 90 86 C90 86 84 98 84 118 C80 130 80 160 82 176 C80 184 74 182 68 172 C70 182 68 190 64 198 C56 178 50 150 50 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // tall, volumised sweep-back
  (c) => `<path d="M60 112 C58 62 88 40 120 40 C152 40 182 62 180 112 C176 98 166 92 158 94 C154 78 132 72 118 76 C104 78 96 88 92 100 C84 96 70 100 60 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

// ── BROWS — bold and stormy; carry the beard colour (storm-cloud variant too) ─
const BROWS = [
  (c) => `<path d="M84 106 h26" stroke="${c}" stroke-width="7" stroke-linecap="round"/><path d="M130 106 h26" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`,
  (c) => `<path d="M83 107 q14 -8 28 -2" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/><path d="M129 105 q14 -6 28 2" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`,
  // furrowed, thunderous
  (c) => `<path d="M84 102 q14 6 27 5" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/><path d="M129 107 q13 -1 27 -5" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`,
  // storm-cloud brows (grey puffs)
  () => `<g fill="${CLOUDG}" stroke="${S}" stroke-width="2" stroke-linejoin="round"><path d="M82 108 q-2 -8 7 -7 q3 -7 10 -3 q6 -3 9 3 q8 0 3 6 q-15 3 -29 1 Z"/><path d="M128 108 q-2 -8 7 -7 q3 -7 10 -3 q6 -3 9 3 q8 0 3 6 q-15 3 -29 1 Z"/></g>`,
  // raised, commanding
  (c) => `<path d="M83 102 q14 -6 28 0" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/><path d="M129 102 q14 -6 28 0" fill="none" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`,
  // very bushy, filled
  (c) => `<path d="M82 108 q14 -12 30 -4 q-2 6 -6 7 q-12 -4 -24 2 Z" fill="${c}" stroke="${S}" stroke-width="1.5"/><path d="M128 104 q16 -8 30 4 q-6 5 -10 4 q-10 -6 -20 -1 Z" fill="${c}" stroke="${S}" stroke-width="1.5"/>`,
  // angry V
  (c) => `<path d="M84 104 l27 5" stroke="${c}" stroke-width="7" stroke-linecap="round"/><path d="M156 104 l-27 5" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`,
];

// ── SCAR — a lightning-bolt scar on the brow (none included) ──────────────────
const SCAR = [() => '', () => scarBolt(108), () => scarBolt(133), () => scarBolt(120)];

// ── EYES — avataaars-grade set incl. divine glowing eyes ─────────────────────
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
  () => glowEye(98, '#ffe14d') + glowEye(142, '#ffe14d'),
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
  // thunderous open laugh (theme)
  () => `<path d="M100 160 Q120 166 140 160 Q138 186 120 188 Q102 186 100 160 Z" fill="#7a1f2b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#fff"/>`,
  // grimace — teeth grid
  () => `<rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // vomit — green stream and drips over the chin
  () => `<path d="M103 158 Q120 150 137 158 Q137 172 120 176 Q103 172 103 158 Z" fill="#5f1a24" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M109 165 C106 178 105 190 108 199 Q120 207 132 199 C135 190 134 178 131 165 Q120 172 109 165 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="186" rx="2.6" ry="3.4" fill="#7cc94e"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#7cc94e"/>` +
    `<circle cx="107" cy="205" r="3" fill="#a8e05f" stroke="${S}" stroke-width="2"/><circle cx="133" cy="203" r="2.6" fill="#a8e05f" stroke="${S}" stroke-width="2"/>`,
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
  // gritted, determined (theme)
  () => `<path d="M104 164 Q120 170 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><rect x="106" y="159" width="28" height="9" fill="#fff" stroke="${S}" stroke-width="2.5"/><path d="M113 159 v9 M120 159 v9 M127 159 v9" stroke="${S}" stroke-width="1.5"/>`,
];

// ── BEARD — big, flowing and WHITE; the inner curve keeps the mouth visible ──
const BEARD = [
  () => '',
  // full rounded
  (c) => `<path d="M70 148 C74 196 94 212 120 212 C146 212 166 196 170 148 C170 176 152 188 120 188 C88 188 70 176 70 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // long pointed
  (c) => `<path d="M70 148 C72 192 84 216 108 226 C114 230 126 230 132 226 C156 216 168 192 170 148 C170 176 152 188 120 188 C88 188 70 176 70 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // very long, wavy
  (c) => `<path d="M70 148 C68 194 76 220 88 232 C94 226 100 230 106 228 C112 234 120 231 126 228 C132 234 140 226 146 232 C158 220 168 194 170 148 C170 176 152 188 120 188 C88 188 70 176 70 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // forked
  (c) => `<path d="M70 148 C72 196 84 214 106 224 C112 214 116 208 120 208 C124 208 128 214 134 224 C156 214 168 196 170 148 C170 176 152 188 120 188 C88 188 70 176 70 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // wide and bushy
  (c) => `<path d="M60 148 C64 200 88 216 120 216 C152 216 176 200 180 148 C180 178 162 190 120 190 C78 190 60 178 60 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // extremely long, tapering
  (c) => `<path d="M70 148 C70 200 78 232 96 240 L104 236 Q112 240 120 238 Q128 240 136 236 L144 240 C162 232 170 200 170 148 C170 176 152 188 120 188 C88 188 70 176 70 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // braided thunderbolt tip
  (c) => `<path d="M72 150 C76 194 92 208 120 208 C148 208 164 194 168 150 C168 176 150 188 120 188 C90 188 72 176 72 150 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M104 200 q-4 20 6 34 q8 -14 4 -34 Z" fill="${c}" stroke="${S}" stroke-width="3"/><path d="M140 200 q4 20 -6 34 q-8 -14 -4 -34 Z" fill="${c}" stroke="${S}" stroke-width="3"/>`,
];

// ── WREATH — golden laurel resting ON the hairline over the hair (accessory) ──
const WREATH = [
  () => '',
  () => laurel(GOLD),
  () => laurel('#6fae5a') + [[64, 98], [74, 82], [90, 68], [176, 98], [166, 82], [150, 68]].map(([x, y]) => berry(x, y)).join(''),
  () => laurel(GOLD) + `<circle cx="120" cy="49" r="5" fill="${GOLD}" stroke="${S}" stroke-width="2"/><circle cx="120" cy="49" r="1.8" fill="${GOLDD}"/>`,
  () => laurel('#d9d9d9'),
];

// ── COLLAR — himation / toga with a gold clasp (takes toga colour) ───────────
const COLLAR = [
  () => '',
  // draped toga, central gold clasp
  (tc) => shoulders(tc) + `<path d="M98 212 Q120 224 142 212" fill="none" stroke="${S}" stroke-width="3"/>` + clasp(120, 216),
  // one-shoulder himation with a diagonal sash
  (tc) => shoulders(tc) + `<path d="M60 216 L104 240 L128 240 L78 206 Z" fill="${tc}" stroke="${S}" stroke-width="3" stroke-linejoin="round" opacity="0.92"/>` + clasp(74, 210),
  // gold-trimmed neckline
  (tc) => shoulders(tc) + `<path d="M52 210 C84 226 156 226 188 210" fill="none" stroke="${GOLD}" stroke-width="4"/>` + clasp(120, 216),
  // royal purple border
  (tc) => shoulders(tc) + `<path d="M60 214 Q120 228 180 214" fill="none" stroke="#6c3fa0" stroke-width="6"/>` + clasp(120, 220),
  // laurel-pin clasp
  (tc) => shoulders(tc) + `<path d="M96 214 Q120 226 144 214" fill="none" stroke="${S}" stroke-width="3"/>` + `<g>${leaf(114, 216, -30, GOLD)}${leaf(126, 216, 30, GOLD)}</g>`,
];

// ── BOLT — a lightning bolt clutched by the shoulder (none included) ─────────
const HELDBOLT = [
  () => '',
  () => bolt(198, 178, 1.25, 12),
  () => bolt(42, 178, 1.25, -12),
  () => bolt(198, 180, 1.0, 12) + bolt(42, 180, 1.0, -12),
  () => bolt(178, 166, 1.5, -28),
];

// ── EAGLE — the god's companion (mostly none) ────────────────────────────────
const EAGLE = [
  () => '',
  () => '',
  // perched on the right shoulder
  () => `<g transform="translate(182 190)" stroke="${S}" stroke-width="2.4" stroke-linejoin="round"><path d="M4 6 q-16 -2 -22 -20 q9 6 13 3 q-4 -14 5 -22 q6 8 6 17 q7 -3 12 2 q-1 12 -12 16 Z" fill="#6b4a2b"/><circle cx="-14" cy="-30" r="7.5" fill="#efe9dc"/><path d="M-21 -30 l-9 2 l9 3.5 Z" fill="${GOLD}"/><circle cx="-14" cy="-31" r="1.4" fill="${S}"/><path d="M-2 14 l-3 8 M6 13 l3 8" stroke="${GOLD}" stroke-width="2.4"/></g>`,
  // circling at the upper-left
  () => `<g transform="translate(46 60)" stroke="${S}" stroke-width="2" stroke-linejoin="round" fill="#6b4a2b"><path d="M0 0 q-16 -12 -32 -6 q9 3 11 9 q-15 -1 -21 7 q13 -1 19 3 q-7 6 -5 14 q9 -8 17 -8 q3 6 11 6 q8 0 11 -6 q8 0 17 8 q2 -8 -5 -14 q6 -4 19 -3 q-6 -8 -21 -7 q2 -6 11 -9 q-16 -6 -32 6 Z"/><circle cx="0" cy="-1" r="2" fill="#efe9dc"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, togaColor: TOGAC, sky: SKY, hair: HAIR, brows: BROWS, scar: SCAR, eyes: EYES, nose: NOSE, mouth: MOUTH, beard: BEARD, wreath: WREATH, collar: COLLAR, bolt: HELDBOLT, eagle: EAGLE };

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
  // Gods' hair and beard are always natural whites/silvers — matched directly.
  const beardc = hairc;
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('sky')(),
    neck(skin),
    ears(skin),
    head(skin),
    p('collar')(togac),
    p('beard')(beardc),
    p('brows')(beardc),
    p('scar')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    p('hair')(hairc),
    p('wreath')(),
    p('bolt')(),
    p('eagle')(),
  ];
  return svgDoc(options.size, layers);
}
