/*!
 * "fisher" — seed-composed 2D avatar style. Anglers and rain-slicker deckhands:
 * a lure-hung bucket hat or a yellow sou'wester, cable-knit sweaters and pocket
 * vests, a rod tip with the day's catch dangling by the shoulder. All parts are
 * authored on the shared template (viewBox 0 0 240 240, face at cx=120) so any
 * hat + collar + expression lines up. Expression-rich (avataaars-grade mouths
 * and eyes — the seasick vomit is thematic gold). Add entries to any array.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('fisher');
const S = '#22303a';
const W = 4;

const SKIN = ['#ffdbb4', '#f8d3b0', '#f1c27d', '#eab188', '#e0ac69', '#d29b68', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21', '#4a2e1c'];
const HAIRC = ['#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#b34a3a', '#caa14a', '#8a8f98', '#b0b0b0', '#e8e8e8'];
// Waterside backdrops — lake blue, misty grey, reed green, sunrise peach, deep teal.
const BG = ['#a8cfe0', '#8fbcd4', '#c3dded', '#cdd6dd', '#b9c4cc', '#e3e8ec', '#b5c9a3', '#9db88a', '#d5e2c4', '#f7cdaa', '#f2b98f', '#2f6f6a', '#3a8a85'];
// Bucket-hat cloth: olive, moss, khaki, stone, slate, pine.
const BUCKC = ['#6b7a3f', '#57683a', '#c2b280', '#8a8f7a', '#4a5d6b', '#3e4e3a'];
const BANDC = ['#3a2f24', '#7a4a24', '#2e5f8a', '#a33327', '#4a5548'];
// Rain gear — slicker yellow, orange, rust, teal, red.
const SLICKC = ['#f2b93b', '#e8a02e', '#d97b29', '#3a8a85', '#c0392b'];
const KNITC = ['#e8dcc0', '#c7b299', '#b34a3a', '#4a6fa5', '#6b7a55'];
const LUREC = ['#e04848', '#f5c542', '#3fa7d6', '#e07ab0'];
const FISHC = ['#5b8fa8', '#6aa87c', '#c0703f', '#8a9ba8', '#d98a4a'];

// Every fisher hair tone is natural (greys included), so beards inherit it; the
// guard keeps things safe if an off-palette color is ever added.
const NATURAL = HAIRC;
const beardColor = (c) => (NATURAL.includes(c) ? c : '#3a2a20');

const neck = (skin) =>
  `<path d="M105 192 h30 v24 h-30 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const shoulders = (col) =>
  `<path d="M26 240 C28 214 56 205 96 204 L112 220 Q120 224 128 220 L144 204 C184 205 212 214 214 240 Z" fill="${col}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const gw = (inner) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${inner}</g>`;

// Small expression building blocks (shared eye anchors: cy 126, cx 98 / 142).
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

// A little spoon lure on a hook — clipped onto the hatband, dangling over the brim.
const lure = (x, y, col) =>
  `<path d="M${x} ${y} v4" stroke="#8a8f98" stroke-width="1.6"/>` +
  `<path d="M${x} ${y + 4} C${x + 5} ${y + 6} ${x + 5} ${y + 14} ${x} ${y + 17} C${x - 5} ${y + 14} ${x - 5} ${y + 6} ${x} ${y + 4} Z" fill="${col}" stroke="${S}" stroke-width="2"/>` +
  `<circle cx="${x}" cy="${y + 9}" r="1.5" fill="#ffffff" opacity="0.7"/>` +
  `<path d="M${x} ${y + 17} v3 a4 4 0 1 0 6 2" fill="none" stroke="#6a7076" stroke-width="1.8"/>`;
// A red-and-white bobber.
const bobber = (x, y) =>
  `<circle cx="${x}" cy="${y}" r="6" fill="#ffffff" stroke="${S}" stroke-width="2"/>` +
  `<path d="M${x - 6} ${y} a6 6 0 0 1 12 0 Z" fill="#e04848"/>` +
  `<circle cx="${x}" cy="${y - 6}" r="1.5" fill="${S}"/>`;
// A hanging fish (head up, hooked by the lip), drawn at the origin.
const fishBody = (col) =>
  `<path d="M0 -16 C11 -9 12 6 0 18 C-12 6 -11 -9 0 -16 Z" fill="${col}"/>` +
  `<path d="M-6 27 L0 13 L6 27 Q0 32 -6 27 Z" fill="${col}"/>` +
  `<path d="M-5 -7 q5 4 10 0" fill="none" stroke-width="2"/>` +
  `<circle cx="3" cy="-8" r="1.8" fill="${S}" stroke="none"/>`;

// Distant waterside motifs behind the character.
const BACK = [
  () => '',
  () => '',
  () => '',
  // wave rows on the water
  () => `<g fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.5"><path d="M0 214 q15 -9 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0"/><path d="M-14 228 q15 -9 30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0 t30 0"/></g>`,
  // gulls in the sky
  () => `<g fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.65"><path d="M26 46 q9 -9 18 0 q9 -9 18 0"/><path d="M60 30 q6 -6 12 0 q6 -6 12 0"/><path d="M186 38 q7 -7 14 0 q7 -7 14 0"/></g>`,
  // slanting rain streaks
  () => `<g stroke="#ffffff" opacity="0.5" stroke-width="2.5" stroke-linecap="round"><path d="M28 20 l-6 18 M62 10 l-6 18 M196 18 l-6 18 M224 42 l-6 18 M34 62 l-6 18 M210 82 l-6 18"/></g>`,
  // cattail reeds in the corner
  () => `<g stroke="#5d7a4a" stroke-width="4" stroke-linecap="round" opacity="0.75"><path d="M18 240 V182 M32 240 V166 M46 240 V192"/></g><g fill="#7a5a3a" stroke="${S}" stroke-width="2"><ellipse cx="32" cy="156" rx="5" ry="12"/><ellipse cx="18" cy="173" rx="4" ry="10"/></g>`,
  // low sun through the mist
  () => `<circle cx="202" cy="42" r="31" fill="#f5d76e" opacity="0.25"/><circle cx="202" cy="42" r="21" fill="#f5d76e" opacity="0.7"/>`,
];

// Bucket-hat building blocks — a SINGLE wide silhouette (leprechaun pattern):
// the crown base is as wide as the head where they meet (head edge ≈ x64 at
// y72), and the flared brim tucks the head dome underneath. Never a narrow
// crown with a skullcap behind it.
const buckCrown = (c) => `<path d="M62 84 L74 36 Q76 28 90 28 L150 28 Q164 28 166 36 L178 84 Z" fill="${c}"/>`;
const buckBrim = (c) => `<path d="M50 78 Q120 92 190 78 L198 94 Q120 112 42 94 Z" fill="${c}"/>`;
const buckBand = (c) => `<path d="M70 60 L170 60 L172 73 L68 73 Z" fill="${c}"/>`;
const buckStitch =
  `<path d="M56 84 Q120 98 184 84" fill="none" stroke="#000000" stroke-width="2" opacity="0.16"/>` +
  `<path d="M52 90 Q120 104 188 90" fill="none" stroke="#000000" stroke-width="2" opacity="0.16"/>`;
// Sou'wester — rounded rubber dome plus one sweeping brim that dips at the sides.
const souDome = (c) => `<path d="M64 84 C64 44 88 30 120 30 C152 30 176 44 176 84 Z" fill="${c}"/>`;
const souBrim = (c) =>
  `<path d="M34 92 C46 70 80 62 120 62 C160 62 194 70 206 92 C210 100 202 106 192 101 C172 90 148 86 120 86 C92 86 68 90 48 101 C38 106 30 100 34 92 Z" fill="${c}"/>`;
const souShine = `<path d="M92 46 Q104 38 118 38" fill="none" stroke="#ffffff" stroke-width="3" opacity="0.45" stroke-linecap="round"/>`;

// HAT — lure-hung bucket hats and sou'westers. Takes (bucket, band, lure, slicker).
// A couple of none entries let the hair show.
const HAT = [
  () => '',
  () => '',
  // classic olive bucket hat
  (c, b) => gw(buckBrim(c) + buckCrown(c) + buckBand(b)) + buckStitch,
  // bucket with spoon lures and a bobber clipped on the band
  (c, b, l) => gw(buckBrim(c) + buckCrown(c) + buckBand(b)) + buckStitch + lure(94, 68, l) + lure(120, 70, '#f5c542') + bobber(150, 67),
  // patched old boonie
  (c, b) => gw(buckBrim(c) + buckCrown(c) + buckBand(b)) + buckStitch +
    `<rect x="100" y="38" width="15" height="12" fill="#00000030"/><path d="M100 38 l15 12 M115 38 l-15 12" stroke="#00000045" stroke-width="1.6"/>` +
    `<g stroke="#000000" stroke-width="2" stroke-linecap="round" opacity="0.3"><path d="M46 92 l-6 5 M194 92 l6 5 M92 104 l-2 6 M148 104 l2 6"/></g>`,
  // jauntily tilted lure bucket
  (c, b, l) => `<g transform="rotate(-6 120 80)">${gw(buckBrim(c) + buckCrown(c) + buckBand(b)) + buckStitch + lure(96, 68, l)}</g>`,
  // yellow rain sou'wester (matches the slicker color)
  (c, b, l, sl) => gw(souBrim(sl) + souDome(sl)) + souShine + `<path d="M92 74 Q120 66 148 74" fill="none" stroke="#000000" stroke-width="2" opacity="0.2"/>`,
  // deep-sea sou'wester in navy rubber with a strap button
  () => gw(souBrim('#4a6d8c') + souDome('#4a6d8c')) + souShine + `<circle cx="120" cy="76" r="3.5" fill="#c9a24b" stroke="${S}" stroke-width="2"/>`,
];

// HAIR — shown only when there is no hat. Takes (c).
const HAIR = [
  // crown swoop
  (c) => `<path d="M52 118 C52 66 82 40 120 40 C158 40 188 66 188 118 C188 96 170 78 150 82 C150 62 96 62 90 82 C70 78 52 96 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // windblown shag
  (c) => `<path d="M50 120 L64 70 L82 100 L96 56 L116 96 L126 52 L146 98 L162 64 L178 104 L190 120 C190 78 160 40 120 40 C80 40 50 78 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // curly mop
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="72" cy="78" r="24"/><circle cx="104" cy="60" r="26"/><circle cx="140" cy="60" r="26"/><circle cx="170" cy="80" r="22"/><path d="M56 110 C56 74 84 48 120 48 C156 48 186 74 186 110 C186 94 170 84 150 86 C150 70 90 70 90 86 C70 84 56 94 56 110 Z"/></g>`,
  // buzz cut
  (c) => `<path d="M56 118 C56 72 84 46 120 46 C156 46 184 72 184 118 C184 104 172 92 150 92 C150 80 90 80 90 92 C68 92 56 104 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" opacity="0.9"/>`,
  // side-swept
  (c) => `<path d="M52 120 C52 70 82 42 120 42 C160 42 188 70 188 116 C188 96 172 80 150 84 C150 64 118 62 108 74 C104 66 78 70 72 92 C60 96 52 106 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // long wavy with side locks
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M48 120 C48 70 82 42 120 42 C158 42 192 70 192 120 C192 98 174 82 152 86 C152 66 88 66 88 86 C66 82 48 98 48 120 Z"/><path d="M50 108 C44 150 46 180 52 200 C60 190 62 176 66 158 C60 140 56 122 58 110 Z"/><path d="M190 108 C196 150 194 180 188 200 C180 190 178 176 174 158 C180 140 184 122 182 110 Z"/></g>`,
  // braided pigtails
  (c) => `<circle cx="52" cy="128" r="22" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="188" cy="128" r="22" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M56 116 C56 70 84 44 120 44 C156 44 184 70 184 116 C184 96 168 82 150 84 C150 68 90 68 90 84 C72 82 56 96 56 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // balding with side tufts and a few strands
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M54 118 C54 92 62 72 76 60 C74 88 78 104 86 116 Z"/><path d="M186 118 C186 92 178 72 164 60 C166 88 162 104 154 116 Z"/></g><g fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"><path d="M104 52 q8 -8 14 -2"/><path d="M120 48 q9 -6 15 0"/></g>`,
];

const BROWS = [
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // worried, uneven
  () => `<path d="M86 104 q12 6 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 106 q12 -4 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // angled cross
  () => `<path d="M88 103 l22 4" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 107 l22 -4" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // raised / surprised
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thick and bold
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

// EYES — avataaars-grade expression set (hearts, dizzy, crying, wink…).
const EYES = [
  // round open
  () => eyeO(98) + eyeO(142),
  // hearts — in love with the big catch
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X — the swells got them
  () => xeye(98, 126) + xeye(142, 126),
  // crying — the one that got away
  () => eyeO(98) + eyeO(142) + tear(92) + tear(148),
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142),
  // squint-happy closed
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="97" cy="128" r="4.5" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="128" r="4.5" fill="${S}"/>`,
  // closed content arcs
  () => `<path d="M88 123 Q98 132 108 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 123 Q142 132 152 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side glance — something tugged the line
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="5" fill="${S}"/>`,
  // appraising squint — sizing up the water (theme)
  () => `<path d="M86 126 q12 -6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="127" r="3" fill="${S}"/><path d="M130 122 q12 -4 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="128" r="4.5" fill="${S}"/>`,
];

const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // round wind-nipped button
  () => `<ellipse cx="120" cy="144" rx="6" ry="5" fill="#e8927c" stroke="${S}" stroke-width="2.5"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 144 q6 5 12 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="114" cy="143" r="1.6" fill="${S}"/><circle cx="126" cy="143" r="1.6" fill="${S}"/>`,
];

// MOUTH — the full avataaars-grade set. Takes (skin) for the puffed-cheek
// eating variant; the rest ignore it. Index 5 is vomit (seasick!) and 6 is
// scream, kept at fixed indices for readability.
const MOUTH = [
  // smile
  () => `<path d="M104 163 Q120 179 136 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big toothy grin
  () => `<path d="M100 162 Q120 184 140 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 162 h40" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M112 163 v8 M120 163 v10 M128 163 v8" stroke="${S}" stroke-width="1.5"/>`,
  // open laugh
  () => `<path d="M100 160 Q120 166 140 160 Q138 186 120 188 Q102 186 100 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#fff"/>`,
  // grimace — wide rectangle with a teeth grid
  () => `<rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // vomit — seasick green stream over the chin (index 5)
  () => `<path d="M103 158 Q120 150 137 158 Q137 172 120 176 Q103 172 103 158 Z" fill="#7a2233" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M109 165 C106 178 105 190 108 199 Q120 207 132 199 C135 190 134 178 131 165 Q120 172 109 165 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="186" rx="2.6" ry="3.4" fill="#7cc94e"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#7cc94e"/>` +
    `<circle cx="107" cy="205" r="3" fill="#a8e05f" stroke="${S}" stroke-width="2"/><circle cx="133" cy="203" r="2.6" fill="#a8e05f" stroke="${S}" stroke-width="2"/>`,
  // scream — huge dark open mouth (index 6)
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 174 132 184 Q120 190 108 184 Z" fill="#e5738a"/>`,
  // eating / chewing — puffed cheeks and a wavy closed mouth (takes skin)
  (c) => `<circle cx="95" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="145" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="90" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/><ellipse cx="140" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/>`,
  // sad frown
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line — waiting on a bite
  () => `<path d="M104 167 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy line
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // whistling a shanty while the line soaks (theme)
  () => `<ellipse cx="120" cy="168" rx="5" ry="6.5" fill="#7a1f1f" stroke="${S}" stroke-width="3.5"/><path d="M140 158 v-11 l9 -3 v11" fill="none" stroke="${S}" stroke-width="2.5"/><circle cx="137" cy="159" r="3.5" fill="${S}"/><circle cx="146" cy="156" r="3.5" fill="${S}"/>`,
];

// BEARD — weathered angler beards. Takes (c). Several none.
const BEARD = [
  () => '',
  () => '',
  () => '',
  // stubble
  () => `<path d="M70 150 C78 196 96 208 120 208 C144 208 162 196 170 150 C170 176 150 192 120 192 C90 192 70 176 70 150 Z" fill="#00000022"/>`,
  // full dockside beard
  (c) => `<path d="M64 146 C70 200 96 214 120 214 C144 214 170 200 176 146 C176 178 168 188 150 192 C150 178 90 178 90 192 C72 188 64 178 64 146 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // chin-strap along the jaw
  (c) => `<path d="M68 148 C72 190 92 204 120 204 C148 204 168 190 172 148 C172 162 164 170 152 172 C152 162 88 162 88 172 C76 170 68 162 68 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // walrus mustache (clears the mouth at y>=164)
  (c) => `<path d="M120 158 C104 148 90 151 86 164 C97 169 110 164 120 160 C130 164 143 169 154 164 C150 151 136 148 120 158 Z" fill="${c}" stroke="${S}" stroke-width="3"/>`,
];

// WEATHER — windburn, spray and freckles on the face. Mostly none.
const WEATHER = [
  () => '',
  () => '',
  // windburned cheeks
  () => `<ellipse cx="82" cy="151" rx="12" ry="7" fill="#cf6a4a" opacity="0.35"/><ellipse cx="158" cy="151" rx="12" ry="7" fill="#cf6a4a" opacity="0.35"/>`,
  // spray droplets on the face
  () => `<g fill="#5ab0e8" stroke="${S}" stroke-width="1.6" stroke-linejoin="round"><path d="M86 146 c-3 5 -3 8 0 9 c3 -1 3 -4 0 -9 Z"/><path d="M154 142 c-3 5 -3 8 0 9 c3 -1 3 -4 0 -9 Z"/><path d="M108 96 c-2.6 4.4 -2.6 7 0 8 c2.6 -1 2.6 -3.6 0 -8 Z"/></g>`,
  // freckles
  () => `<g fill="#8d5524" opacity="0.55">${[[98, 150], [106, 154], [90, 154], [142, 150], [134, 154], [150, 154], [102, 146], [138, 146]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2"/>`).join('')}</g>`,
];

// COLLAR — rain slickers, a pocket vest, cable knit and waders. Always present.
// Takes (slicker, knit).
const COLLAR = [
  // storm slicker with rope toggles and upturned collar flaps
  (sl) => shoulders(sl) +
    `<path d="M120 224 L120 240" stroke="${S}" stroke-width="3"/>` +
    `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M98 204 L90 228 L116 214 Z" fill="${sl}"/><path d="M142 204 L150 228 L124 214 Z" fill="${sl}"/></g>` +
    `<path d="M104 228 h30" stroke="${S}" stroke-width="2.5"/><rect x="98" y="223" width="12" height="9" rx="4" fill="#e8dcc0" stroke="${S}" stroke-width="2"/>` +
    `<path d="M106 238 h30" stroke="${S}" stroke-width="2.5"/><rect x="100" y="233" width="12" height="9" rx="4" fill="#e8dcc0" stroke="${S}" stroke-width="2"/>`,
  // slicker with the hood bunched behind the neck
  (sl) => `<path d="M82 216 Q84 198 102 200 L138 200 Q156 198 158 216 Q140 208 120 208 Q100 208 82 216 Z" fill="${sl}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    shoulders(sl) +
    `<path d="M120 224 L120 240 M104 226 h10 M126 226 h10" stroke="${S}" stroke-width="2.5"/>`,
  // fishing vest with flap pockets over a shirt, a spare fly pinned on
  (sl, kn) => shoulders('#8a9ba8') +
    `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M94 205 L84 240 L112 240 L110 214 Z" fill="#5b6b45"/><path d="M146 205 L156 240 L128 240 L130 214 Z" fill="#5b6b45"/></g>` +
    `<rect x="90" y="224" width="17" height="12" rx="2" fill="#4a5838" stroke="${S}" stroke-width="2"/><path d="M90 228 h17" stroke="${S}" stroke-width="1.5"/>` +
    `<rect x="133" y="224" width="17" height="12" rx="2" fill="#4a5838" stroke="${S}" stroke-width="2"/><path d="M133 228 h17" stroke="${S}" stroke-width="1.5"/>` +
    `<path d="M98 212 c3 -4 8 -1 5 3 c5 -3 8 2 3 5 c-6 3 -10 -4 -8 -8 Z" fill="#e07ab0" stroke="${S}" stroke-width="1.5"/>`,
  // cream cable-knit sweater with a rolled collar
  (sl, kn) => shoulders(kn) +
    `<path d="M100 200 C100 216 108 222 120 222 C132 222 140 216 140 200 C140 210 132 214 120 214 C108 214 100 210 100 200 Z" fill="${kn}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<g fill="none" stroke="#000000" stroke-width="2.5" opacity="0.22"><path d="M66 218 q5 6 0 22 M82 212 q5 8 0 28 M158 212 q-5 8 0 28 M174 218 q-5 6 0 22 M120 226 q5 6 0 14"/></g>`,
  // rubber chest waders with a clipped hook
  (sl) => shoulders('#3a5548') +
    `<g stroke="${S}" stroke-width="3.5" stroke-linejoin="round"><path d="M97 227 L71 211 L77 203 L103 219 Z" fill="#2f4a3e"/><path d="M143 227 L169 211 L163 203 L137 219 Z" fill="#2f4a3e"/><path d="M96 240 L96 220 Q120 229 144 220 L144 240 Z" fill="#2f4a3e"/></g>` +
    `<rect x="95" y="219" width="9" height="8" rx="1.5" fill="#c9a24b" stroke="${S}" stroke-width="2"/><rect x="136" y="219" width="9" height="8" rx="1.5" fill="#c9a24b" stroke="${S}" stroke-width="2"/>` +
    `<path d="M120 228 v5 a5 5 0 1 0 8 1" fill="none" stroke="#b8c2cc" stroke-width="2.5" stroke-linecap="round"/>`,
];

// ACCESSORY — rods, catches and tackle. Takes (fish). Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  // rod tip with the day's catch dangling by the shoulder
  (f) => `<path d="M232 240 L198 152" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M198 152 C196 165 195 176 196 188" fill="none" stroke="#e8eef2" stroke-width="2"/>` +
    `<g transform="translate(196 206)" stroke="${S}" stroke-width="3" stroke-linejoin="round">${fishBody(f)}</g>`,
  // the big catch on a stringer line
  (f) => `<path d="M52 156 V176" stroke="#e8eef2" stroke-width="2"/>` +
    `<g transform="translate(52 202) scale(1.35)" stroke="${S}" stroke-width="3" stroke-linejoin="round">${fishBody(f)}</g>`,
  // tackle box at the hip
  () => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M186 206 q11 -10 22 0" fill="none"/><rect x="170" y="206" width="54" height="30" rx="4" fill="#3e6b52"/><path d="M170 217 h54" stroke-width="2.5"/><rect x="192" y="212" width="10" height="9" rx="2" fill="#c9a24b" stroke-width="2"/></g><circle cx="181" cy="228" r="4" fill="#e04848" stroke="${S}" stroke-width="1.6"/>`,
  // a bare hook on a line from above
  () => `<path d="M26 0 V146" stroke="#e8eef2" stroke-width="2"/>` +
    `<path d="M26 146 v8 a9 9 0 1 0 17 -3" fill="none" stroke="#8a929c" stroke-width="3.5" stroke-linecap="round"/>` +
    `<path d="M43 151 l-4 -7" stroke="#8a929c" stroke-width="3.5" stroke-linecap="round"/>`,
  // a friendly bait worm waving from the corner
  () => `<path d="M20 226 C14 240 30 244 38 234 C46 224 54 232 52 240" fill="none" stroke="#e58aa0" stroke-width="10" stroke-linecap="round"/>` +
    `<circle cx="20" cy="224" r="7.5" fill="#e58aa0" stroke="${S}" stroke-width="2.5"/>` +
    `<circle cx="17.5" cy="222" r="1.5" fill="${S}"/><circle cx="22.5" cy="222" r="1.5" fill="${S}"/><path d="M17 227 q3 3 6 0" fill="none" stroke="${S}" stroke-width="1.6" stroke-linecap="round"/>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, bucketColor: BUCKC, bandColor: BANDC, slickerColor: SLICKC, knitColor: KNITC, lureColor: LUREC, fishColor: FISHC, back: BACK, hat: HAT, hair: HAIR, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, beard: BEARD, weather: WEATHER, collar: COLLAR, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const buck = p('bucketColor');
  const band = p('bandColor');
  const slick = p('slickerColor');
  const knit = p('knitColor');
  const lureC = p('lureColor');
  const fishC = p('fishColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // The hat hides the crown hair so tall styles don't poke through it.
  const hatFrag = p('hat')(buck, band, lureC, slick);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('back')(),
    neck(skin),
    p('collar')(slick, knit),
    ears(skin),
    head(skin),
    p('weather')(),
    p('beard')(beardColor(hairc)),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    hatFrag ? '' : p('hair')(hairc),
    hatFrag,
    p('accessory')(fishC),
  ];
  return svgDoc(options.size, layers);
}
