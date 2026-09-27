/*!
 * "vaporwave" — seed-composed 2D avatar style. 80s/90s A E S T H E T I C:
 * a pastel-neon face — a pale classical-marble BUST or a pastel human — over a
 * grid-horizon / retro-sun / palm scene, in sunset-gradient sunglasses, framed
 * by chrome Greek-letter text and vaporwave props (dolphin, cassette, rotary
 * phone, chrome sphere, win95 window). Authored on the shared template
 * (viewBox 0 0 240 240, face at cx=120) with avataaars-grade expressions.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('vaporwave');
const S = '#3a2a63'; // deep-purple retro outline
const W = 4;

const HEADPATH = 'M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z';

// Pale marble + pastel + a few natural tones (10+). MARBLE gets carved shading.
const SKIN = ['#f4efe6', '#e9e2d4', '#f6f1ea', '#f9cfe0', '#e6d4f5', '#ffdbb4', '#f1c27d', '#e0ac69', '#c68642', '#8d5524', '#d8b6e8'];
const MARBLE = new Set(['#f4efe6', '#e9e2d4', '#f6f1ea']);

// Pastel hair + marble white + a couple natural (10+).
const HAIRC = ['#ff9ecb', '#7fe7e0', '#b58cff', '#4fd0c0', '#ffd6a5', '#c8b6ff', '#a0f0d0', '#f5f0ea', '#2b2b2b', '#7a4a24', '#e6c86e', '#ff7ab0'];

// Per-seed unique gradient id prefix (avoids <defs> collisions when inlined).
const uid = (seed) => 'v' + idx(seed, 'skin', 9999).toString(36) + idx(seed, 'hairColor', 9999).toString(36) + idx(seed, 'bg', 9999).toString(36);
const defs = (u) => `<defs>` +
  `<linearGradient id="${u}Pink" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9ad4"/><stop offset="1" stop-color="#7b5cff"/></linearGradient>` +
  `<linearGradient id="${u}Sunset" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe36b"/><stop offset="0.45" stop-color="#ff7ac0"/><stop offset="1" stop-color="#6a3c9c"/></linearGradient>` +
  `<linearGradient id="${u}Teal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7ff0e0"/><stop offset="1" stop-color="#3a7bd5"/></linearGradient>` +
  `<linearGradient id="${u}Chrome" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f0f4f8"/><stop offset="0.5" stop-color="#9aa6b8"/><stop offset="0.56" stop-color="#6a7688"/><stop offset="1" stop-color="#e2e9f0"/></linearGradient>` +
  `<linearGradient id="${u}Night" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#241a4a"/><stop offset="1" stop-color="#c02a8a"/></linearGradient>` +
  `<radialGradient id="${u}Sun" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#ffe36b"/><stop offset="0.6" stop-color="#ff9ec4"/><stop offset="1" stop-color="#ff6ba6"/></radialGradient>` +
  `<linearGradient id="${u}Lens" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd36b"/><stop offset="0.5" stop-color="#ff6bb0"/><stop offset="1" stop-color="#7b4cc0"/></linearGradient>` +
  `</defs>`;

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) => `<path d="${HEADPATH}" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
// Faint carved contours — only drawn on marble skin, for the statue look.
const carve = `<g stroke="#c9c2b4" stroke-width="2" fill="none" opacity="0.5" stroke-linecap="round"><path d="M150 96 C166 122 164 152 150 172"/><path d="M92 150 q28 14 56 0"/><path d="M120 116 v30"/></g>`;

const rect = (f) => `<rect width="240" height="240" fill="${f}"/>`;
// 13 backgrounds: gradients (pink-purple, sunset, teal, chrome, night) + solids.
const BG = [
  (u) => rect(`url(#${u}Pink)`),
  (u) => rect(`url(#${u}Sunset)`),
  (u) => rect(`url(#${u}Teal)`),
  (u) => rect(`url(#${u}Chrome)`),
  (u) => rect(`url(#${u}Night)`),
  () => rect('#ffb3de'),
  () => rect('#d9c6f5'),
  () => rect('#a8e6e0'),
  () => rect('#1a1030'),
  () => rect('#ff8fb0'),
  () => rect('#8fd8e8'),
  () => rect('#2a1a4a'),
  () => rect('#b6a0e8'),
];

// ── Scene behind the head: retro sun halo + neon grid floor + palms ─────────
const sunDisc = (u) => `<circle cx="120" cy="120" r="96" fill="url(#${u}Sun)"/><g fill="#5a1f7a" opacity="0.32">${[150, 164, 180, 198].map((y, i) => `<rect x="20" y="${y}" width="200" height="${3 + i * 2}"/>`).join('')}</g>`;
const gridFloor = () => `<g stroke="#ff5fc8" stroke-width="2" opacity="0.8" fill="none">${[188, 198, 210, 224, 240].map((y) => `<path d="M0 ${y} H240"/>`).join('')}${[-20, 20, 60, 100, 140, 180, 220, 260].map((x) => `<path d="M${x} 240 L120 184"/>`).join('')}</g>`;
const palmTree = (x, y, sc, flip) => `<g transform="translate(${x} ${y}) scale(${(flip ? -1 : 1) * sc} ${sc})"><path d="M0 0 C-2 -16 -2 -30 2 -42" fill="none" stroke="#6a4a30" stroke-width="3.5" stroke-linecap="round"/><g fill="#2f9e6a" stroke="${S}" stroke-width="1.2">${[-74, -36, 0, 36, 74].map((r) => `<ellipse cx="2" cy="-56" rx="4.5" ry="16" transform="rotate(${r} 2 -42)"/>`).join('')}</g></g>`;
const SCENE = [
  () => '',
  (u) => sunDisc(u) + gridFloor(),
  () => gridFloor(),
  (u) => sunDisc(u) + gridFloor() + palmTree(34, 210, 1.15, false) + palmTree(206, 210, 1.15, true),
  (u) => sunDisc(u),
  () => gridFloor() + palmTree(28, 208, 1.1, false) + palmTree(212, 208, 1.1, true),
];

// ── Retro hair (8+, several pastel-friendly). Takes (c). ────────────────────
const HAIR = [
  () => '',
  // bouffant / big 80s volume
  (c) => `<path d="M46 116 C40 60 84 34 120 34 C156 34 200 60 194 116 C194 90 176 74 154 80 C158 58 82 58 86 80 C64 74 46 90 46 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // sleek flattop
  (c) => `<path d="M56 108 C56 60 84 40 120 40 C156 40 184 60 184 108 C184 92 172 84 150 86 C150 66 90 66 90 86 C68 84 56 92 56 108 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M58 60 h124" stroke="${S}" stroke-width="${W}" opacity="0.3"/>`,
  // long waves with side locks
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M48 120 C48 70 82 42 120 42 C158 42 192 70 192 120 C192 98 174 82 152 86 C152 66 88 66 88 86 C66 82 48 98 48 120 Z"/><path d="M50 108 C44 152 46 182 52 202 C60 192 62 178 66 158 C60 140 56 122 58 110 Z"/><path d="M190 108 C196 152 194 182 188 202 C180 192 178 178 174 158 C180 140 184 122 182 110 Z"/></g>`,
  // chin bob
  (c) => `<path d="M52 140 C48 84 84 44 120 44 C156 44 192 84 188 140 C188 116 178 96 168 96 C168 74 72 74 72 96 C62 96 52 116 52 140 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // high ponytail
  (c) => `<path d="M56 116 C56 72 84 46 120 46 C156 46 184 72 184 116 C184 98 168 86 150 88 C150 72 90 72 90 88 C72 86 56 98 56 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M150 60 C176 44 196 54 196 76 C196 104 182 128 170 138 C176 120 172 96 156 82 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // pompadour / quiff
  (c) => `<path d="M60 112 C56 70 86 42 122 42 C150 42 178 58 184 92 C186 104 182 112 182 112 C176 98 164 92 150 94 C150 78 96 74 92 100 C84 96 68 100 60 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 42 C136 40 150 46 156 58 C142 50 128 50 118 56 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // space buns
  (c) => `<circle cx="72" cy="52" r="18" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="168" cy="52" r="18" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M58 112 C56 74 86 50 120 50 C154 50 184 74 182 112 C176 98 166 92 150 94 C150 78 90 78 90 94 C74 92 64 98 58 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // crimped / scalloped fringe
  (c) => `<path d="M52 116 C52 66 84 42 120 42 C156 42 188 66 188 116 C188 116 180 118 172 112 C170 118 160 120 156 112 C154 118 144 120 140 112 C138 118 128 120 124 112 C122 118 112 120 108 112 C106 118 96 120 92 112 C90 118 80 120 76 112 C72 118 60 118 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

// ── Roman-statue laurel (optional topper, over the hair). ───────────────────
const leaf = (x, y, r, c) => `<ellipse cx="${x}" cy="${y}" rx="4.5" ry="9" transform="rotate(${r} ${x} ${y})" fill="${c}" stroke="${S}" stroke-width="1.5"/>`;
const laurelWreath = (c) => `<g>` +
  [[60, 122, 72], [59, 104, 56], [64, 86, 40], [74, 72, 26], [90, 61, 14], [106, 54, 6]].map(([x, y, r]) => leaf(x, y, r, c)).join('') +
  [[180, 122, -72], [181, 104, -56], [176, 86, -40], [166, 72, -26], [150, 61, -14], [134, 54, -6]].map(([x, y, r]) => leaf(x, y, r, c)).join('') +
  `<circle cx="120" cy="50" r="4" fill="${c}" stroke="${S}" stroke-width="1.5"/></g>`;
const LAUREL = [
  () => '',
  () => '',
  () => laurelWreath('#e6c86e'),
  () => laurelWreath('#dfe6d0'),
];

const BROWS = [
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 104 q12 6 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 106 q12 -4 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M88 103 l22 4" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 107 l22 -4" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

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
// Blank carved marble eye (no pupil) — the classical-bust theme eye.
const blankEye = (cx) => `<path d="M${cx - 11} 126 Q${cx} 118 ${cx + 11} 126 Q${cx} 133 ${cx - 11} 126 Z" fill="#efe9dd" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;

// EYES — avataaars-grade (hearts, dizzy, crying, wink…) + blank marble. 10.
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
  () => blankEye(98) + blankEye(142),
];

const NOSE = [
  () => '',
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  // straight classical / Greek nose ridge
  () => `<path d="M120 116 L120 146 q-7 4 -11 1 M120 146 q7 4 11 1" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
];

// MOUTH — avataaars-grade set (vomit, scream, grimace, eating…) + serene. 12.
const MOUTH = [
  () => `<path d="M104 163 Q120 179 136 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M100 162 Q120 184 140 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 162 h40" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M112 163 v8 M120 163 v10 M128 163 v8" stroke="${S}" stroke-width="1.5"/>`,
  () => `<path d="M100 160 Q120 166 140 160 Q138 186 120 188 Q102 186 100 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#fff"/>`,
  () => `<rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M103 158 Q120 150 137 158 Q137 172 120 176 Q103 172 103 158 Z" fill="#7a2233" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><path d="M109 165 C106 178 105 190 108 199 Q120 207 132 199 C135 190 134 178 131 165 Q120 172 109 165 Z" fill="#8ae0d0" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><ellipse cx="114" cy="186" rx="2.6" ry="3.4" fill="#6cc9c0"/><circle cx="133" cy="203" r="2.6" fill="#8ae0d0" stroke="${S}" stroke-width="2"/>`,
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 174 132 184 Q120 190 108 184 Z" fill="#e5738a"/>`,
  (c) => `<circle cx="95" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="145" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M104 167 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serene marble curve
  () => `<path d="M106 166 Q120 173 134 166" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
];

// ── SIGNATURE sunglasses with sunset-gradient reflection. Takes (u). ────────
const glint = (x) => `<g stroke="#ffffff" stroke-width="2" opacity="0.55"><path d="M${x} 120 l10 12 M${x + 12} 118 l12 14"/></g>`;
const SHADES = [
  () => '',
  () => '',
  // wayfarer
  (u) => `<g stroke="${S}" stroke-width="3.5" stroke-linejoin="round"><path d="M76 114 L114 114 L112 136 Q96 143 80 136 Z" fill="url(#${u}Lens)" fill-opacity="0.85"/><path d="M126 114 L164 114 L160 136 Q144 143 128 136 Z" fill="url(#${u}Lens)" fill-opacity="0.85"/><path d="M114 118 h12" fill="none"/><path d="M76 116 l-12 -4" fill="none"/><path d="M164 116 l12 -4" fill="none"/></g>${glint(84)}${glint(132)}`,
  // round tinted
  (u) => `<g stroke="${S}" stroke-width="3.5"><circle cx="98" cy="126" r="17" fill="url(#${u}Lens)" fill-opacity="0.82"/><circle cx="142" cy="126" r="17" fill="url(#${u}Lens)" fill-opacity="0.82"/><path d="M115 126 h10" fill="none"/><path d="M81 121 l-14 -4" fill="none"/><path d="M159 121 l14 -4" fill="none"/></g>${glint(88)}${glint(132)}`,
  // cat-eye
  (u) => `<g stroke="${S}" stroke-width="3.5" stroke-linejoin="round"><path d="M76 118 Q92 110 114 116 Q112 134 96 138 Q80 136 76 124 Z" fill="url(#${u}Lens)" fill-opacity="0.85"/><path d="M164 118 Q148 110 126 116 Q128 134 144 138 Q160 136 164 124 Z" fill="url(#${u}Lens)" fill-opacity="0.85"/><path d="M114 120 h12" fill="none"/></g>${glint(84)}${glint(132)}`,
  // futuristic single visor
  (u) => `<path d="M64 116 L176 112 L172 138 Q120 148 68 138 Z" fill="url(#${u}Lens)" fill-opacity="0.9" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M70 126 L170 122" stroke="#ffffff" stroke-width="2" opacity="0.55"/>`,
  // aviator teardrops
  (u) => `<g stroke="${S}" stroke-width="3.5" stroke-linejoin="round"><path d="M78 114 L114 114 Q114 138 96 140 Q80 138 78 118 Z" fill="url(#${u}Lens)" fill-opacity="0.82"/><path d="M126 114 L162 114 Q162 118 160 140 Q144 138 126 138 Z" fill="url(#${u}Lens)" fill-opacity="0.82"/><path d="M114 117 h12" fill="none"/><path d="M78 115 l-12 -3" fill="none"/><path d="M162 115 l12 -3" fill="none"/></g>${glint(86)}${glint(132)}`,
];

// ── Chrome / neon text bits (Greek letters + spaced latin, no real logos) ───
const TEXT = [
  () => '',
  () => '',
  (u) => `<g font-family="'Arial Black','Arial',sans-serif" font-weight="bold" font-size="20" fill="url(#${u}Chrome)" stroke="${S}" stroke-width="0.8"><text x="150" y="62">ΣΨ</text></g>`,
  () => `<g font-family="'Courier New',monospace" font-weight="bold" font-size="12" fill="#ff6bd0" opacity="0.9"><text x="8" y="198" letter-spacing="3">A E S T H</text></g>`,
  (u) => `<g font-family="'Arial Black','Arial',sans-serif" font-weight="bold" font-size="18" fill="url(#${u}Chrome)" stroke="${S}" stroke-width="0.7"><text x="10" y="60">ΔΦ</text></g>`,
  () => `<g font-family="'Arial Black','Arial',sans-serif" font-weight="bold" font-size="16" fill="#7ff0e0" stroke="${S}" stroke-width="0.6" opacity="0.92"><text x="196" y="150">Ω</text><text x="196" y="172">Λ</text></g>`,
];

// ── Vaporwave props (dolphin, cassette, rotary phone, palm, sphere, win95) ──
const ACCESSORY = [
  () => '',
  () => '',
  // leaping dolphin
  () => `<g transform="translate(150 46)" fill="#8fd0e8" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M2 20 C0 4 14 -12 40 -12 C58 -12 66 2 64 12 C58 6 52 6 46 10 C52 18 42 30 30 26 C36 20 34 14 28 15 C20 16 12 26 4 22 C10 18 8 22 2 20 Z"/><path d="M58 8 l12 -6 l-4 12 Z"/></g>`,
  // cassette tape
  () => `<g transform="translate(18 176)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><rect x="0" y="0" width="66" height="44" rx="5" fill="#ff8fd0"/><rect x="8" y="6" width="50" height="16" rx="3" fill="#2a1a4a"/><circle cx="23" cy="31" r="7.5" fill="#fff"/><circle cx="43" cy="31" r="7.5" fill="#fff"/><circle cx="23" cy="31" r="2.5" fill="${S}"/><circle cx="43" cy="31" r="2.5" fill="${S}"/></g>`,
  // rotary phone
  () => `<g transform="translate(158 168)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><rect x="0" y="20" width="58" height="30" rx="7" fill="#ff6bb0"/><path d="M8 20 C8 2 50 2 50 20" fill="none" stroke="#d94f96" stroke-width="9"/><circle cx="29" cy="37" r="12" fill="#fff"/><circle cx="29" cy="37" r="4" fill="#d94f96"/></g>`,
  // potted palm
  () => `<g transform="translate(30 178)">${palmTree(14, 30, 1.05, false)}<path d="M2 30 L26 30 L22 52 L6 52 Z" fill="#e0916a" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/></g>`,
  // chrome sphere
  (u) => `<g transform="translate(36 42)"><circle cx="24" cy="24" r="22" fill="url(#${u}Chrome)" stroke="${S}" stroke-width="2.5"/><ellipse cx="16" cy="15" rx="7" ry="5" fill="#ffffff" opacity="0.75"/><path d="M8 34 Q24 44 40 32" fill="none" stroke="#6a7688" stroke-width="2" opacity="0.6"/></g>`,
  // win95-ish window
  () => `<g transform="translate(150 40)" stroke="${S}" stroke-width="2" stroke-linejoin="round"><rect x="0" y="0" width="72" height="52" fill="#cfd6de"/><rect x="0" y="0" width="72" height="13" fill="#3a2a8a"/><rect x="60" y="2" width="9" height="9" fill="#cfd6de"/><path d="M62 4 l5 5 M67 4 l-5 5" stroke="#3a2a8a" stroke-width="1.5"/><rect x="6" y="19" width="60" height="27" fill="#8fd8e8"/><path d="M6 32 Q20 24 36 31 T66 29" fill="none" stroke="#ffffff" stroke-width="2"/></g>`,
];

const CATS = {
  bg: BG, skin: SKIN, hairColor: HAIRC, scene: SCENE, hair: HAIR,
  laurel: LAUREL, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH,
  shades: SHADES, text: TEXT, accessory: ACCESSORY,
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
  const u = uid(seed);
  const bgOverride = normColor(options.backgroundColor);
  const bgLayer = bgOverride ? `<rect width="240" height="240" fill="${bgOverride}"/>` : BG[idx(seed, 'bg', BG.length)](u);
  const layers = [
    defs(u),
    bgLayer,
    p('scene')(u),
    ears(skin),
    head(skin),
    MARBLE.has(skin) ? carve : '',
    p('hair')(hairc),
    p('laurel')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    p('shades')(u),
    p('text')(u),
    p('accessory')(u),
  ];
  return svgDoc(options.size, layers);
}
