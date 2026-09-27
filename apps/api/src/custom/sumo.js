/*!
 * "sumo" — seed-composed 2D avatar style. Respectful, athletic sumo wrestlers:
 * the signature chonmage topknot (formal oicho fan, simple folded knot, high
 * bun, pre-bout loose…), fuller cheeks/jowls layered over the shared head, a
 * massive neck-and-shoulders base with a mawashi belt hint in several colors
 * (plus kesho-mawashi aprons and the yokozuna rope), salt-toss sparkles and
 * chanko/dohyo props. Expression-rich (avataaars-grade mouths and eyes —
 * eating chanko, kiai scream…). Authored on the shared template
 * (viewBox 0 0 240 240, face at cx=120) so every combination fits.
 * Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('sumo');
const S = '#111';
const W = 4;
const GOLD = '#d4af37';

// Diverse skin tones — sumo is an international sport, no caricature.
const SKIN = ['#ffdbb4', '#f8d3b0', '#f1c27d', '#eab188', '#e0ac69', '#d29b68', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21', '#4a2e1c'];
// Oiled chonmage tones — blacks and dark browns.
const HAIRC = ['#141414', '#1c1c1c', '#26201a', '#2b2b2b', '#33261c', '#3a2a1e', '#4a3222'];
// Mawashi silks.
const BELTC = ['#2a3d66', '#7b241c', '#1f5c4d', '#5b2c6f', '#23262b', '#16697a', '#8a5a2a', '#3a6ea5'];
// Dohyo clay, sand, indigo, shrine red, cream, charcoal, plum, teal, gold, straw…
const BG = ['#c9a06c', '#dbb98a', '#2f3f66', '#a83232', '#f2e6cc', '#3a3a42', '#6b2f4e', '#16697a', '#e0b45a', '#d9c68a', '#46597a', '#f0d9d2', '#2f4a3a'];

const neck = (skin) =>
  `<path d="M92 184 L92 212 Q120 222 148 212 L148 184 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// Massive bare shoulders + chest, with soft pec crease lines.
const chest = (skin) =>
  `<path d="M14 240 C18 212 50 198 94 196 L114 214 Q120 218 126 214 L146 196 C190 198 222 212 226 240 Z" fill="${skin}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<path d="M74 214 q20 10 40 6 M166 214 q-20 10 -40 6" fill="none" stroke="${S}" stroke-width="3" opacity="0.22"/>`;
// The mawashi band across the bottom with a front knot.
const mawashi = (b) =>
  `<path d="M26 226 C88 217 152 217 214 226 L216 240 L24 240 Z" fill="${b}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<path d="M30 232 C90 224 150 224 210 232" fill="none" stroke="#00000030" stroke-width="2.5"/>` +
  `<rect x="106" y="221" width="28" height="19" rx="4" fill="${b}" stroke="${S}" stroke-width="3.5"/>`;
// Yokozuna tsuna — the white braided rope with hanging shide zigzag papers.
const tsuna =
  `<path d="M28 226 C90 214 150 214 212 226" fill="none" stroke="#f2ecda" stroke-width="11"/>` +
  `<path d="M28 226 C90 214 150 214 212 226" fill="none" stroke="${S}" stroke-width="1.6" opacity="0.35"/>` +
  `<g stroke="#b8ae8e" stroke-width="2"><path d="M56 224 l6 -8 M80 220 l6 -8 M104 218 l6 -8 M128 218 l6 -8 M152 220 l6 -8 M176 223 l6 -8"/></g>` +
  `<path d="M88 226 h9 l-5 8 h7 l-8 11 l1.5 -8 h-6 Z" fill="#fbf8ee" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>` +
  `<path d="M143 226 h9 l-5 8 h7 l-8 11 l1.5 -8 h-6 Z" fill="#fbf8ee" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`;
// Kesho-mawashi — a decorated apron hanging over the belt, gold-trimmed.
const apron = (b, motif) =>
  `<path d="M80 240 L84 212 Q120 203 156 212 L160 240 Z" fill="${b}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  motif +
  `<path d="M81 236 Q120 228 159 236" fill="none" stroke="${GOLD}" stroke-width="4"/>` +
  `<path d="M84 212 Q120 203 156 212" fill="none" stroke="${GOLD}" stroke-width="2.5" opacity="0.8"/>`;
const wavesMotif =
  `<g fill="none" stroke="${GOLD}" stroke-width="2.2" opacity="0.9">` +
  `<path d="M94 222 a9 9 0 0 1 18 0"/><path d="M112 222 a9 9 0 0 1 18 0"/>` +
  `<path d="M103 230 a9 9 0 0 1 18 0"/><path d="M121 230 a9 9 0 0 1 18 0"/></g>`;
const diamondMotif = (b) =>
  `<path d="M120 213 l12 11 -12 11 -12 -11 Z" fill="${GOLD}" stroke="${S}" stroke-width="2"/>` +
  `<path d="M120 218 l6.5 6 -6.5 6 -6.5 -6 Z" fill="${b}"/>`;

// BODY — neck/shoulders base with the mawashi belt hint. Takes (skin, belt).
const BODY = [
  (skin, b) => chest(skin) + mawashi(b),
  // yokozuna rope over the belt
  (skin, b) => chest(skin) + mawashi(b) + tsuna,
  // kesho-mawashi with a seigaiha wave motif
  (skin, b) => chest(skin) + mawashi(b) + apron(b, wavesMotif),
  // kesho-mawashi with a diamond motif
  (skin, b) => chest(skin) + mawashi(b) + apron(b, diamondMotif(b)),
  // high-wrapped mawashi with a taller knot
  (skin, b) => chest(skin) +
    `<path d="M26 219 C88 210 152 210 214 219 L216 240 L24 240 Z" fill="${b}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M30 226 C90 218 150 218 210 226 M32 233 C92 226 148 226 208 233" fill="none" stroke="#00000030" stroke-width="2.5"/>` +
    `<rect x="105" y="214" width="30" height="26" rx="5" fill="${b}" stroke="${S}" stroke-width="3.5"/>`,
];

// JOWLS — fuller cheeks layered over the base head (kept on the same anchors).
const JOWLS = [
  // subtle jaw crease lines
  () => `<path d="M82 174 q6 12 18 16 M158 174 q-6 12 -18 16" fill="none" stroke="${S}" stroke-width="3" opacity="0.4"/>`,
  // full round cheeks
  (skin) => `<ellipse cx="70" cy="158" rx="16" ry="19" fill="${skin}" stroke="${S}" stroke-width="3.5"/><ellipse cx="170" cy="158" rx="16" ry="19" fill="${skin}" stroke="${S}" stroke-width="3.5"/>`,
  // wide jowls bulging past the jaw silhouette
  (skin) => `<path d="M64 136 C48 150 44 176 60 194 C68 202 80 204 88 199 C74 190 66 166 70 142 Z" fill="${skin}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><path d="M176 136 C192 150 196 176 180 194 C172 202 160 204 152 199 C166 190 174 166 170 142 Z" fill="${skin}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>`,
  // double chin
  () => `<path d="M96 192 Q120 204 144 192" fill="none" stroke="${S}" stroke-width="3" opacity="0.5"/><path d="M78 178 q4 8 12 12 M162 178 q-4 8 -12 12" fill="none" stroke="${S}" stroke-width="3" opacity="0.35"/>`,
  // chubby cheeks + chin dimple
  (skin) => `<ellipse cx="74" cy="162" rx="14" ry="16" fill="${skin}" stroke="${S}" stroke-width="3"/><ellipse cx="166" cy="162" rx="14" ry="16" fill="${skin}" stroke="${S}" stroke-width="3"/><path d="M112 196 q8 6 16 0" fill="none" stroke="${S}" stroke-width="3" opacity="0.45"/>`,
];

// HAIR — the signature chonmage topknot. ONE connected silhouette per style
// (crown dome + attached knot/fan), never a floating knot over a skullcap.
const dome = (c) =>
  `<path d="M54 118 C54 72 84 46 120 46 C156 46 186 72 186 118 C186 98 170 86 150 88 C150 72 90 72 90 88 C70 86 54 98 54 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;
const wideDome = (c) =>
  `<path d="M50 124 C50 66 82 40 120 40 C158 40 190 66 190 124 C190 100 172 84 150 86 C150 72 90 72 90 86 C68 84 50 100 50 124 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;
const fan = (c) =>
  `<path d="M94 46 C86 24 100 10 120 10 C140 10 154 24 146 46 C136 52 104 52 94 46 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<path d="M104 18 L110 42 M120 12 L120 40 M136 18 L130 42" fill="none" stroke="${S}" stroke-width="2" opacity="0.5"/>`;
const tie = (c) =>
  `<rect x="110" y="40" width="20" height="10" rx="4" fill="${c}" stroke="${S}" stroke-width="3"/>` +
  `<path d="M110 45 h20" stroke="#e8e0c8" stroke-width="2"/>`;
const HAIR = [
  // formal oicho — the ginkgo-leaf fan spread above the crown
  (c) => dome(c) + fan(c) + tie(c),
  // simple chonmage — folded queue laid forward
  (c) => dome(c) + `<rect x="111" y="28" width="18" height="26" rx="8" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M111 44 h18" stroke="#e8e0c8" stroke-width="2.5"/>`,
  // pre-bout loose — hair down with hanging side locks
  (c) => `<path d="M54 108 C46 144 48 176 58 194 C64 182 68 164 74 148 C64 136 58 122 58 108 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M186 108 C194 144 192 176 182 194 C176 182 172 164 166 148 C176 136 182 122 182 108 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` + dome(c) +
    `<path d="M100 48 C104 38 112 34 118 36" fill="none" stroke="${S}" stroke-width="2.5" opacity="0.5"/>`,
  // high round bun
  (c) => dome(c) + `<circle cx="120" cy="30" r="14" fill="${c}" stroke="${S}" stroke-width="${W}"/><rect x="108" y="40" width="24" height="9" rx="4" fill="${c}" stroke="${S}" stroke-width="3"/><path d="M108 44 h24" stroke="#e8e0c8" stroke-width="2"/>`,
  // fuller oicho — wide temple wings + fan
  (c) => wideDome(c) + fan(c) + tie(c),
  // receding chonmage — hairline set back, slim queue
  (c) => `<path d="M62 112 C62 78 88 56 120 56 C152 56 178 78 178 112 C178 96 164 88 148 90 C148 80 92 80 92 90 C76 88 62 96 62 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><rect x="113" y="38" width="14" height="24" rx="7" fill="${c}" stroke="${S}" stroke-width="3.5"/>`,
];

// Calm-to-fierce brows.
const BROWS = [
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // fierce V
  () => `<path d="M84 100 L112 110 M156 100 L128 110" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // worried
  () => `<path d="M86 108 l24 -7" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M154 108 l-24 -7" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // raised / surprised
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // heavy sumo-grade bars
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="7" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="7" stroke-linecap="round"/>`,
];

// Small expression building blocks (shared anchors: cy 126, cx 98 / 142).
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

// EYES — avataaars-grade expression set + the focused zen stare.
const EYES = [
  // round open
  () => eyeO(98) + eyeO(142),
  // hearts — in love with chanko
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X — thrown off the dohyo
  () => xeye(98, 126) + xeye(142, 126),
  // crying tears
  () => eyeO(98) + eyeO(142) + tear(92) + tear(148),
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142),
  // squint-happy
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="97" cy="128" r="4.5" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="128" r="4.5" fill="${S}"/>`,
  // closed content
  () => `<path d="M88 123 Q98 132 108 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 123 Q142 132 152 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side glance
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="5" fill="${S}"/>`,
  // focused zen stare — heavy flat lids, locked pupils
  () => `<path d="M85 120 h26" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><circle cx="98" cy="128" r="4.5" fill="${S}"/><path d="M129 120 h26" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><circle cx="142" cy="128" r="4.5" fill="${S}"/>`,
];

const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // wide flat with nostrils
  () => `<path d="M108 141 q12 8 24 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><circle cx="110" cy="139" r="1.8" fill="${S}"/><circle cx="130" cy="139" r="1.8" fill="${S}"/>`,
];

// MOUTH — the full avataaars-grade set. Takes (skin) for the chanko-eating
// puffed cheeks; the rest ignore it.
const MOUTH = [
  // smile
  () => `<path d="M104 163 Q120 179 136 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big laugh
  () => `<path d="M102 160 Q120 168 138 160 Q136 186 120 188 Q104 186 102 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M105 162 Q120 168 135 162 L135 168 Q120 172 105 168 Z" fill="#fff" stroke="${S}" stroke-width="1.5"/><ellipse cx="120" cy="181" rx="8" ry="5" fill="#e5738a"/>`,
  // serious line
  () => `<path d="M106 167 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sad frown
  () => `<path d="M104 173 Q120 158 136 173" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // grimace (teeth grid)
  () => `<g stroke="${S}"><rect x="99" y="158" width="42" height="19" rx="7" fill="#fff" stroke-width="3.5"/><path d="M99 167.5 h42" stroke-width="2"/><path d="M110 158 v19 M120 158 v19 M130 158 v19" stroke-width="2"/></g>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 170 C114 182 118 187 122 187 C127 187 130 181 128 169 Q121 174 114 170 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // scream-open — the battle kiai!
  () => `<path d="M120 154 C132 154 138 165 136 179 C134 192 128 199 120 199 C112 199 106 192 104 179 C102 165 108 154 120 154 Z" fill="#5b1f2b" stroke="${S}" stroke-width="4"/><path d="M109 158 Q120 153 131 158 L130 164 Q120 160 110 164 Z" fill="#fff" stroke="${S}" stroke-width="1.5"/><path d="M112 193 Q120 197 128 193 Q126 187 120 187 Q114 187 112 193 Z" fill="#c95b70"/>`,
  // vomit — the chanko did not sit right
  () => `<path d="M104 161 Q120 156 136 161 Q137 174 120 176 Q103 174 104 161 Z" fill="#5b1f2b" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><path d="M106 168 C101 182 100 193 105 202 C112 208 128 208 135 202 C140 193 139 182 134 168 C125 174 115 174 106 168 Z" fill="#a8d96c" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><circle cx="113" cy="188" r="2.6" fill="#7fb84d"/><circle cx="125" cy="194" r="3" fill="#7fb84d"/><circle cx="119" cy="181" r="2" fill="#7fb84d"/><path d="M104 205 q-1 6 2 8" stroke="#a8d96c" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="136" cy="206" r="3.4" fill="#a8d96c" stroke="${S}" stroke-width="2"/><circle cx="98" cy="200" r="2.6" fill="#a8d96c" stroke="${S}" stroke-width="2"/>`,
  // eating chanko — puffed cheeks, wavy chew, a noodle over the chin
  (skin) => `<circle cx="95" cy="161" r="13" fill="${skin}" stroke="${S}" stroke-width="3.5"/><circle cx="145" cy="161" r="13" fill="${skin}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M126 170 C129 180 125 188 128 196" fill="none" stroke="#efd9a0" stroke-width="3" stroke-linecap="round"/><ellipse cx="90" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/><ellipse cx="140" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/>`,
  // disbelief wavy
  () => `<path d="M102 167 q5 -6 10 0 t10 0 t10 0 t8 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // small kiai shout with effort marks
  () => `<ellipse cx="120" cy="168" rx="10" ry="12" fill="#7b241c" stroke="${S}" stroke-width="4"/><path d="M96 158 l-8 -4 M96 176 l-8 4 M144 158 l8 -4 M144 176 l8 4" stroke="${S}" stroke-width="2.5" stroke-linecap="round" opacity="0.6"/>`,
  // confident smirk
  () => `<path d="M106 167 q14 7 28 -3" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M136 158 q5 3 3 8" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round" opacity="0.6"/>`,
];

// MARKS — sweat and blush. Mostly none.
const MARKS = [
  () => '',
  () => '',
  () => '',
  // twin sweat drops
  () => `<g fill="#9fd8f0" stroke="${S}" stroke-width="1.8"><path d="M84 142 C80 150 80 155 84 157 C88 155 88 150 84 142 Z"/><path d="M158 138 C154 146 154 151 158 153 C162 151 162 146 158 138 Z"/></g>`,
  // big effort bead on the temple
  () => `<path d="M158 96 C154 104 154 109 158 112 C162 109 162 104 158 96 Z" fill="#9fd8f0" stroke="${S}" stroke-width="1.8"/><path d="M166 104 q2 6 -1 10" fill="none" stroke="#9fd8f0" stroke-width="2.5" stroke-linecap="round"/>`,
  // blush
  () => `<ellipse cx="82" cy="152" rx="10" ry="6" fill="#ff9aa2" opacity="0.55"/><ellipse cx="158" cy="152" rx="10" ry="6" fill="#ff9aa2" opacity="0.55"/>`,
];

// BACKDROP — scene hints behind the body. Mostly none.
const BACKDROP = [
  () => '',
  () => '',
  // rising sun rays (generic sunburst)
  () => `<g fill="#ffffff" opacity="0.2">${[0, 30, 60, 90, 120, 150].map((a) => `<rect x="114" y="-50" width="12" height="340" transform="rotate(${a} 120 120)"/>`).join('')}</g>`,
  // dohyo clay mound with the straw ring line
  () => `<path d="M-6 196 Q120 150 246 196 L246 246 L-6 246 Z" fill="#c9a06c" stroke="${S}" stroke-width="3"/><path d="M18 200 Q120 162 222 200" fill="none" stroke="#8a6a3c" stroke-width="5" opacity="0.7"/>`,
];

// ACCESSORY — dohyo-side props. Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  // banzuke ranking scroll
  () => `<g transform="translate(42 200) rotate(-8)" stroke="${S}" stroke-linejoin="round"><rect x="-16" y="-26" width="32" height="52" rx="3" fill="#f5efdc" stroke-width="3"/><rect x="-16" y="-26" width="32" height="9" fill="#7b241c" stroke-width="3"/><path d="M-8 -12 v30 M0 -12 v32 M8 -12 v28" fill="none" stroke-width="2" opacity="0.6"/><path d="M-9 -21 h18" stroke="#f5efdc" stroke-width="2"/></g>`,
  // water ladle (hishaku) for the power-water rite
  () => `<g transform="translate(198 194) rotate(24)" stroke="${S}" stroke-linejoin="round"><rect x="-2.5" y="-38" width="5" height="34" rx="2.5" fill="#c98d54" stroke-width="2.5"/><path d="M-11 -6 h22 v10 a11 8 0 0 1 -22 0 Z" fill="#b07a40" stroke-width="3"/><path d="M-11 -6 q11 6 22 0" fill="none" stroke-width="2.5"/></g><circle cx="216" cy="168" r="2.5" fill="#9fd8f0"/><circle cx="224" cy="180" r="2" fill="#9fd8f0"/>`,
  // kensho victory envelope
  () => `<g transform="translate(194 202) rotate(10)" stroke="${S}" stroke-linejoin="round"><rect x="-17" y="-12" width="34" height="24" rx="2" fill="#f7f3e6" stroke-width="3"/><path d="M-17 -12 L0 2 L17 -12" fill="none" stroke-width="2.5"/><circle cx="0" cy="-2" r="4.5" fill="#c0392b" stroke-width="2"/></g>`,
  // chanko-nabe bowl with steam and chopsticks
  () => `<g transform="translate(44 208)" stroke="${S}" stroke-linejoin="round"><path d="M-22 -6 C-22 8 -12 16 0 16 C12 16 22 8 22 -6 Z" fill="#7b3f2a" stroke-width="3.5"/><path d="M-22 -6 Q0 2 22 -6" fill="none" stroke-width="2.5"/><path d="M-16 -8 Q-8 -14 0 -12 Q10 -15 16 -9" fill="none" stroke="#efd9a0" stroke-width="3.5"/><path d="M-24 -22 L12 -12 M-18 -27 L14 -16" stroke="#a86e3c" stroke-width="2.5"/><path d="M-4 -20 q3 -6 0 -12 M8 -18 q3 -6 0 -12" fill="none" stroke="#cfd8dc" stroke-width="2.5" opacity="0.8"/></g>`,
  // salt-toss sparkle (purification ritual)
  () => `<g fill="#ffffff" stroke="${S}" stroke-width="1.6"><path d="M186 66 l3.5 6.5 -3.5 6.5 -3.5 -6.5 Z"/><path d="M204 88 l3 5.5 -3 5.5 -3 -5.5 Z"/><path d="M172 92 l2.6 5 -2.6 5 -2.6 -5 Z"/><path d="M214 66 l2.6 5 -2.6 5 -2.6 -5 Z"/></g><g fill="#ffffff" opacity="0.9"><circle cx="196" cy="76" r="1.8"/><circle cx="182" cy="82" r="1.5"/><circle cx="208" cy="102" r="1.6"/><circle cx="190" cy="98" r="1.4"/><circle cx="220" cy="82" r="1.5"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, beltColor: BELTC, backdrop: BACKDROP, body: BODY, jowls: JOWLS, hair: HAIR, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, marks: MARKS, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const beltc = p('beltColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('backdrop')(),
    neck(skin),
    p('body')(skin, beltc),
    ears(skin),
    head(skin),
    p('jowls')(skin),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    p('marks')(),
    p('hair')(hairc),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
