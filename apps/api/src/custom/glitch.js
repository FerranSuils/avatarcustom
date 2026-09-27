/*!
 * "glitch" — seed-composed 2D avatar style. A datamoshed, corrupted face:
 * a normal-ish head (varied skin / hair / avataaars-grade expression) wrapped
 * in glitch-art OVERLAYS — RGB chromatic-aberration ghosts (the signature),
 * horizontal displacement bars, pixel-sort streaks, static noise, missing-data
 * holes and "SIGNAL LOST" error text. Authored on the shared template
 * (viewBox 0 0 240 240, face at cx=120) so every combination lines up.
 * Glitch is an overlay, not total destruction — the face stays readable.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('glitch');
const S = '#141019'; // near-black outline
const W = 4;
const RED = '#ff2b43'; // chromatic-aberration red channel
const CYAN = '#22e8e8'; // chromatic-aberration cyan channel

const HEADPATH = 'M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z';

// Glitchy voids and signal backgrounds: black void, static grey, BSOD blue,
// magenta corruption, matrix green + darker variants (12+).
const BG = ['#0a0a0f', '#111118', '#1c1c24', '#3a3a42', '#0a2ec2', '#123bd6', '#101a4a', '#2a0a2a', '#3d0a3a', '#c01a8a', '#041405', '#062a10', '#2a0510', '#0c1e2a'];

// Diverse skin, plus a couple of washed-out "corrupted" tones (10+).
const SKIN = ['#ffdbb4', '#f1c27d', '#eab188', '#c68642', '#8d5524', '#5c3a21', '#f8d3b0', '#e8b98c', '#a86b3c', '#7a4a2b', '#d8c4b0', '#b8c6c0'];

// Natural hair + corrupted-signal neons (10+).
const HAIRC = ['#2b2b2b', '#4a3222', '#7a4a24', '#caa14a', '#e6c878', '#b34a3a', '#e8e8e8', '#00e5ff', '#ff2d95', '#9dff3c', '#a24bff', '#20c0c0', '#ff6b1a'];

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) => `<path d="${HEADPATH}" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// ── RGB chromatic aberration — THE SIGNATURE ────────────────────────────────
// A red channel shifted one way and a cyan channel the other: `back` echoes the
// head silhouette behind the face (fringing its edges), `front` echoes the
// eye/mouth region over the features. Several intensities; a couple stay clean.
const headEcho = (k, dx, dy) => `<path d="${HEADPATH}" fill="${k}" transform="translate(${dx} ${dy})"/>`;
const headGhost = (dx, dy, op) =>
  `<g opacity="${op}">${headEcho(RED, -dx, -dy)}${headEcho(CYAN, dx, dy)}</g>`;
const featEcho = (k) =>
  `<ellipse cx="98" cy="126" rx="13" ry="10" fill="${k}"/><ellipse cx="142" cy="126" rx="13" ry="10" fill="${k}"/><rect x="102" y="160" width="36" height="9" rx="4" fill="${k}"/>`;
const featGhost = (dx, dy, op) =>
  `<g opacity="${op}"><g transform="translate(${-dx} ${-dy})">${featEcho(RED)}</g><g transform="translate(${dx} ${dy})">${featEcho(CYAN)}</g></g>`;
const SPLIT = [
  { back: () => '', front: () => '' }, // clean
  { back: () => '', front: () => '' }, // clean
  { back: () => headGhost(3, 0, 0.5), front: () => featGhost(3, 0, 0.5) }, // subtle
  { back: () => headGhost(5, 0, 0.55), front: () => featGhost(5, 0, 0.55) }, // medium
  { back: () => headGhost(7, 2, 0.6), front: () => featGhost(7, 2, 0.6) }, // strong + vertical
  { back: () => headGhost(10, 0, 0.6), front: () => featGhost(10, 0, 0.55) }, // wide
  { back: () => '', front: () => featGhost(6, 0, 0.7) }, // features only, punchy
  { back: () => headGhost(6, -3, 0.55), front: () => featGhost(6, -3, 0.55) }, // vertical up
];

// ── Background texture (full-canvas), mostly none ───────────────────────────
const scanlines = `<g stroke="#000000" stroke-width="1.4" opacity="0.16">${Array.from({ length: 40 }, (_, i) => `<path d="M0 ${i * 6 + 3} H240"/>`).join('')}</g>`;
const matrix = `<g fill="#28ff6a" opacity="0.16">${[10, 34, 60, 92, 120, 150, 182, 210, 228].map((x, i) => Array.from({ length: 6 }, (_, j) => `<rect x="${x}" y="${(j * 34 + (i * 13) % 34)}" width="6" height="12"/>`).join('')).join('')}</g>`;
const SPTS = Array.from({ length: 70 }, (_, i) => [(i * 53) % 240, (i * 97 + 13) % 240]);
const staticNoise = (op, cols) => `<g opacity="${op}">${SPTS.map(([x, y], i) => `<rect x="${x}" y="${y}" width="2.5" height="2.5" fill="${cols[i % cols.length]}"/>`).join('')}</g>`;
const BGFX = [
  () => '',
  () => '',
  () => scanlines,
  () => matrix,
  () => staticNoise(0.4, ['#ffffff', '#8a8a8a', '#5a5a5a']),
  () => `<rect x="0" y="0" width="8" height="240" fill="${RED}" opacity="0.35"/><rect x="232" y="0" width="8" height="240" fill="${CYAN}" opacity="0.35"/>` + scanlines,
];

// ── Hair (glitch has no hats, so hair always shows). Takes (c). 8+ ──────────
const HAIR = [
  () => '',
  (c) => `<path d="M52 118 C52 66 82 40 120 40 C158 40 188 66 188 118 C188 96 170 78 150 82 C150 62 96 62 90 82 C70 78 52 96 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  (c) => `<path d="M50 120 L64 70 L82 100 L96 56 L116 96 L126 52 L146 98 L162 64 L178 104 L190 120 C190 78 160 40 120 40 C80 40 50 78 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  (c) => `<path d="M56 118 C56 72 84 46 120 46 C156 46 184 72 184 118 C184 104 172 92 150 92 C150 80 90 80 90 92 C68 92 56 104 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" opacity="0.92"/>`,
  (c) => `<path d="M60 112 C58 66 88 44 120 44 C152 44 184 66 182 112 C176 100 166 96 158 98 C154 84 132 78 118 80 C104 82 96 90 92 100 C84 96 70 100 60 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M48 120 C48 70 82 42 120 42 C158 42 192 70 192 120 C192 98 174 82 152 86 C152 66 88 66 88 86 C66 82 48 98 48 120 Z"/><path d="M50 108 C44 150 46 180 52 200 C60 190 62 176 66 158 C60 140 56 122 58 110 Z"/><path d="M190 108 C196 150 194 180 188 200 C180 190 178 176 174 158 C180 140 184 122 182 110 Z"/></g>`,
  // datamoshed crown — a chunk of the hairline slid sideways
  (c) => `<path d="M52 118 C52 66 82 40 120 40 C158 40 188 66 188 118 C188 96 170 78 150 82 C150 62 96 62 90 82 C70 78 52 96 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><rect x="60" y="70" width="80" height="12" fill="${c}" transform="translate(14 0)" opacity="0.85"/><rect x="96" y="92" width="70" height="9" fill="${c}" transform="translate(-16 0)" opacity="0.8"/>`,
  (c) => `<path d="M104 44 C108 20 132 20 136 44 L134 96 C134 104 106 104 106 96 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M64 106 C62 84 74 78 88 82 L88 96 C78 94 70 98 66 108 Z" fill="${c}" opacity="0.55"/><path d="M176 106 C178 84 166 78 152 82 L152 96 C162 94 170 98 174 108 Z" fill="${c}" opacity="0.55"/>`,
  (c) => `<path d="M52 116 C52 66 84 42 120 42 C156 42 188 66 188 116 C188 116 180 118 172 112 C170 118 160 120 156 112 C154 118 144 120 140 112 C138 118 128 120 124 112 C122 118 112 120 108 112 C106 118 96 120 92 112 C90 118 80 120 76 112 C72 118 60 118 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

const BROWS = [
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 104 q12 6 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 106 q12 -4 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M88 103 l22 4" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 107 l22 -4" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

// Shared eye building blocks (cy 126, cx 98 / 142).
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
// A single scan-corrupted "pixel" eye centred at cx.
const scanEye = (cx) =>
  `<rect x="${cx - 11}" y="120" width="22" height="13" fill="#fff" stroke="${S}" stroke-width="2.5"/>` +
  `<rect x="${cx - 9}" y="122" width="18" height="4" fill="${RED}" opacity="0.55"/>` +
  `<rect x="${cx - 7}" y="127" width="18" height="4" fill="${CYAN}" opacity="0.55"/>` +
  `<rect x="${cx - 2}" y="122" width="6" height="9" fill="${S}"/>`;

// EYES — avataaars-grade set (hearts, dizzy X-X, crying, wink…) + glitch scan. 10.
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
  () => scanEye(98) + scanEye(142),
];

const NOSE = [
  () => '',
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
];

// MOUTH — full avataaars-grade set (vomit, scream, grimace, eating…) + glitch. 12.
const MOUTH = [
  () => `<path d="M104 163 Q120 179 136 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M100 162 Q120 184 140 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 162 h40" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M112 163 v8 M120 163 v10 M128 163 v8" stroke="${S}" stroke-width="1.5"/>`,
  () => `<path d="M100 160 Q120 166 140 160 Q138 186 120 188 Q102 186 100 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#fff"/>`,
  () => `<rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M103 158 Q120 150 137 158 Q137 172 120 176 Q103 172 103 158 Z" fill="#7a2233" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><path d="M109 165 C106 178 105 190 108 199 Q120 207 132 199 C135 190 134 178 131 165 Q120 172 109 165 Z" fill="#8ae05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><ellipse cx="114" cy="186" rx="2.6" ry="3.4" fill="#6cc94e"/><circle cx="133" cy="203" r="2.6" fill="#8ae05f" stroke="${S}" stroke-width="2"/>`,
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 174 132 184 Q120 190 108 184 Z" fill="#e5738a"/>`,
  (c) => `<circle cx="95" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="145" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M104 167 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // glitched mouth — a torn RGB-split bar
  () => `<rect x="102" y="162" width="36" height="10" fill="${S}"/><rect x="98" y="162" width="36" height="4" fill="${RED}" opacity="0.7"/><rect x="106" y="168" width="36" height="4" fill="${CYAN}" opacity="0.7"/>`,
];

const GLASSES = [
  () => '',
  () => '',
  // 3D anaglyph glasses (red / cyan) — peak glitch
  () => `<g stroke="${S}" stroke-width="3"><rect x="78" y="112" width="36" height="26" rx="4" fill="${RED}" opacity="0.75"/><rect x="126" y="112" width="36" height="26" rx="4" fill="${CYAN}" opacity="0.75"/><path d="M114 118 h12" fill="none"/><path d="M78 116 l-12 -3" fill="none"/><path d="M162 116 l12 -3" fill="none"/></g>`,
  // VR / AR band
  () => `<rect x="62" y="112" width="116" height="30" rx="8" fill="#0c0c16" stroke="${S}" stroke-width="${W}"/><path d="M70 127 H170" stroke="${CYAN}" stroke-width="3" stroke-linecap="round"/><circle cx="156" cy="127" r="3" fill="${RED}"/><path d="M62 120 l-8 -3 M178 120 l8 -3" stroke="${S}" stroke-width="3"/>`,
  // pixel shutter shades
  () => `<rect x="72" y="114" width="96" height="24" rx="3" fill="#0c0c16" stroke="${S}" stroke-width="${W}"/><g stroke="${CYAN}" stroke-width="2.5">${[119, 125, 131].map((y) => `<path d="M76 ${y} H164"/>`).join('')}</g>`,
  // thin readers
  () => `<g fill="none" stroke="${S}" stroke-width="4"><circle cx="98" cy="126" r="16"/><circle cx="142" cy="126" r="16"/><path d="M114 126 h12"/><path d="M82 122 l-14 -4"/><path d="M158 122 l14 -4"/></g>`,
];

// ── Horizontal displacement bars — slices where the signal slipped. Takes (skin) ──
const slab = (y, h, dx, fill, op) => `<rect x="${-6 + dx}" y="${y}" width="252" height="${h}" fill="${fill}" opacity="${op}"/>`;
const BARS = [
  () => '',
  () => '',
  () => slab(100, 6, 8, '#ffffff', 0.14) + slab(180, 5, -10, CYAN, 0.5),
  () => slab(96, 5, -12, RED, 0.45) + slab(122, 4, 10, '#ffffff', 0.14) + slab(184, 4, -8, CYAN, 0.5),
  (skin) => slab(150, 12, 12, skin, 0.9) + `<rect x="0" y="150" width="240" height="12" fill="none" stroke="${CYAN}" stroke-width="1.5" opacity="0.5"/>`,
  (skin) => slab(98, 10, -12, skin, 0.85) + `<rect x="0" y="98" width="240" height="10" fill="none" stroke="${RED}" stroke-width="1.5" opacity="0.5"/>`,
  () => slab(112, 3, -14, RED, 0.5) + slab(116, 3, 14, CYAN, 0.5) + slab(190, 5, -16, '#ffffff', 0.4),
];

// ── Pixel-sort streaks — thin vertical smears bleeding down. Takes (skin, hairc) ──
const streaksAt = (pts, fill, op, h) => `<g fill="${fill}" opacity="${op}">${pts.map(([x, y]) => `<rect x="${x}" y="${y}" width="4" height="${h}" />`).join('')}</g>`;
const STREAKS = [
  () => '',
  () => '',
  (sk) => streaksAt([[86, 134], [92, 134], [140, 134], [148, 134]], sk, 0.7, 40),
  (sk, hc) => streaksAt([[60, 96], [70, 90], [168, 92], [180, 96]], hc, 0.6, 60),
  (sk) => streaksAt([[110, 172], [118, 172], [126, 172]], '#7a2233', 0.5, 34) + streaksAt([[96, 150], [150, 150]], sk, 0.5, 40),
];

// ── Static noise flecks + missing-data holes (over the face). Mostly none ────
const NPTS = [[58, 72], [70, 60], [86, 54], [150, 56], [168, 66], [182, 80], [60, 150], [176, 150], [68, 182], [170, 184], [54, 112], [186, 112], [92, 192], [148, 192], [120, 50], [100, 50], [140, 52], [80, 100], [160, 100], [110, 196]];
const flecks = (cols, op) => `<g opacity="${op}">${NPTS.map(([x, y], i) => `<rect x="${x}" y="${y}" width="3" height="3" fill="${cols[i % cols.length]}"/>`).join('')}</g>`;
const hole = (x, y, w, h, edge) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#08080c"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${edge}" stroke-width="1.5"/>`;
const NOISE = [
  () => '',
  () => '',
  () => flecks(['#ffffff', '#888888', '#000000'], 0.6),
  () => flecks([RED, CYAN, '#ffffff'], 0.7),
  () => hole(150, 148, 22, 14, CYAN) + hole(78, 102, 16, 12, RED),
  () => flecks(['#ffffff', '#888888'], 0.5) + hole(150, 150, 22, 12, '#ffffff'),
  () => hole(66, 150, 18, 10, RED) + hole(150, 96, 16, 10, CYAN) + flecks([RED, CYAN], 0.5),
];

// ── Error / signal overlays (text via monospace). Mostly none ───────────────
const mono = (x, y, size, fill, txt, extra) => `<text x="${x}" y="${y}" font-family="'Courier New',monospace" font-size="${size}" font-weight="bold" fill="${fill}"${extra ? ' ' + extra : ''}>${txt}</text>`;
const OVERLAY = [
  () => '',
  () => '',
  () => `<rect x="38" y="150" width="164" height="22" fill="#000000" opacity="0.6"/>` + mono(48, 166, 16, RED, 'SIGNAL LOST'),
  () => mono(58, 60, 14, CYAN, 'NO SIGNAL', 'opacity="0.9"'),
  () => mono(42, 202, 12, '#9dff3c', 'ERR 0xC0FFEE', 'opacity="0.9"'),
  () => `<rect x="30" y="178" width="180" height="20" fill="${'#c01a8a'}" opacity="0.55"/>` + mono(40, 193, 14, '#ffffff', 'SYSTEM FAILURE'),
  () => mono(150, 54, 12, '#ffffff', '0xDEAD', 'opacity="0.85"') + mono(150, 68, 12, '#ffffff', '0xBEEF', 'opacity="0.7"'),
];

// ── Floating glitch props (error dialog, corrupted QR, hex, cursor, BSOD) ────
const qr = () => {
  const s = 7;
  const finder = (mx, my) => `<rect x="${mx * s}" y="${my * s}" width="${3 * s}" height="${3 * s}" fill="${S}"/><rect x="${mx * s + s}" y="${my * s + s}" width="${s}" height="${s}" fill="#fff"/>`;
  const data = [[4, 0], [5, 0], [4, 1], [6, 1], [5, 2], [4, 3], [5, 3], [6, 3], [0, 4], [1, 4], [3, 4], [3, 5], [5, 5], [6, 5], [4, 4], [6, 6], [4, 6], [3, 6]];
  const cells = data.map(([mx, my]) => `<rect x="${mx * s}" y="${my * s}" width="${s}" height="${s}" fill="${S}"/>`).join('');
  return `<g transform="translate(150 46)"><rect x="-4" y="-4" width="57" height="57" fill="#fff" stroke="${S}" stroke-width="2"/>${finder(0, 0)}${finder(4, 0)}${finder(0, 4)}${cells}<rect x="-4" y="30" width="57" height="6" fill="${CYAN}" opacity="0.6"/><rect x="22" y="-4" width="7" height="57" fill="${RED}" opacity="0.4"/></g>`;
};
const ACCESSORY = [
  () => '',
  () => '',
  // error dialog box
  () => `<g transform="translate(142 168)" stroke="${S}" stroke-width="2" stroke-linejoin="round"><rect x="0" y="0" width="74" height="50" fill="#d9d9e0"/><rect x="0" y="0" width="74" height="13" fill="#1438b4"/><rect x="61" y="2" width="9" height="9" fill="#d9d9e0"/><path d="M63 4 l5 5 M68 4 l-5 5" stroke="#1438b4" stroke-width="1.5"/><circle cx="17" cy="31" r="8" fill="${RED}"/><path d="M17 27 v6" stroke="#fff" stroke-width="2.5"/><circle cx="17" cy="36" r="1.2" fill="#fff" stroke="none"/><rect x="34" y="38" width="30" height="9" fill="#c4c4cc"/></g>`,
  // corrupted QR
  qr,
  // floating hex column
  () => `<g font-family="'Courier New',monospace" font-size="11" font-weight="bold" fill="#28ff6a" opacity="0.85"><text x="6" y="58">4F A2 1B</text><text x="6" y="72">C0 FF EE</text><text x="6" y="86">DE AD 90</text></g>`,
  // mouse cursor
  () => `<path d="M40 150 L40 184 L49 175 L55 190 L61 187 L55 172 L66 172 Z" fill="#ffffff" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
  // blue-screen bits
  () => `<g transform="translate(150 176)"><rect x="0" y="0" width="72" height="48" fill="#1438b4"/><text x="8" y="28" font-family="'Courier New',monospace" font-size="24" font-weight="bold" fill="#ffffff">:(</text><rect x="8" y="34" width="54" height="4" fill="#7fa0ff"/><rect x="8" y="41" width="34" height="3" fill="#7fa0ff"/></g>`,
  // stacked RGB-split tear over the cheek
  () => `<g opacity="0.7"><rect x="150" y="150" width="40" height="8" fill="${RED}"/><rect x="146" y="158" width="40" height="8" fill="${CYAN}"/><rect x="152" y="166" width="40" height="8" fill="#ffffff"/></g>`,
];

const CATS = {
  bg: BG, skin: SKIN, hairColor: HAIRC, bgFx: BGFX, split: SPLIT,
  hair: HAIR, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH,
  glasses: GLASSES, bars: BARS, streaks: STREAKS, noise: NOISE,
  overlay: OVERLAY, accessory: ACCESSORY,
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
  const bg = normColor(options.backgroundColor) || p('bg');
  const sp = SPLIT[idx(seed, 'split', SPLIT.length)];
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('bgFx')(),
    sp.back(),
    ears(skin),
    head(skin),
    p('hair')(hairc),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    p('glasses')(),
    sp.front(),
    p('bars')(skin),
    p('streaks')(skin, hairc),
    p('noise')(),
    p('overlay')(),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
