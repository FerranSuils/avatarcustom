/*!
 * "spacepirate" — seed-composed 2D avatar style. Sci-fi swashbucklers: the
 * seafaring cousin of `pirate`, relaunched into deep space. Signature is a
 * glowing laser eyepatch or cybernetic eye implant, a space-tricorn or a
 * tech-band bandana or wild spacer hair, a rogue gold/metal-tooth grin, a cyber
 * jaw/scar, a star-map coat, and a robotic-parrot or alien pet. Every part is
 * authored on the shared template (viewBox 0 0 240 240, face at cx=120) so any
 * hat + implant + expression lines up. Add entries to any array for variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('spacepirate');
const S = '#141519';
const W = 4;
const GOLD = '#d4af37';

// ~12 complexions: human tones plus alien tints (green, teal, violet, lilac).
const SKIN = ['#ffdbb4', '#f0c9a0', '#eab188', '#d29b68', '#c68642', '#a5673f', '#8d5524', '#5c3a21', '#9fbf8f', '#8fb0b8', '#a7a0d0', '#c2a7d0'];
// Wild spacer hair — natural browns plus vivid dyes.
const HAIRC = ['#2b2b2b', '#4a3222', '#6f4e37', '#b34a3a', '#5b6cc4', '#3aa0a0', '#d76fb0', '#9b59b6', '#5fbf77', '#e8e8e8', '#e0a000', '#c0392b'];
// Space-tricorn / bandana tones — deep, with a couple of bold accents.
const HATC = ['#20242a', '#2c1a3a', '#3a1f2a', '#1f2a44', '#3a2a20', '#5b2c6f', '#0e4a4a', '#4a2f2f', '#2f4a3a', '#3a3f47', '#5a3a5a', '#26324a'];
// Coat tones for the star-map coat / holster collar.
const COATC = ['#3a1f2a', '#20242a', '#2c1a3a', '#1f2a44', '#3a2a20', '#0e4a4a', '#4a2f4a', '#2f3a4a'];
// Neon glow for plasma, lasers, holo-maps, implants.
const GLOWC = ['#7fe3ff', '#5ad1e0', '#ff4d8a', '#c07dff', '#8aff6a', '#ffd34d', '#ff6a3d', '#4d9bff'];
// 14 backdrops: nebula, starfield, deep-space red, asteroid grey, neon spaceport.
const BG = ['#1a1030', '#241245', '#0e1526', '#05070f', '#2a0a1a', '#3a0f1a', '#20242a', '#2b2f36', '#12002e', '#0a1a2f', '#1b0a2a', '#0e2a2a', '#2a1a3a', '#301040'];

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// ---- expression building blocks (shared anchors: cy 126, cx 98 / 142) ----
const eyeO = (cx, r = 10) =>
  `<circle cx="${cx}" cy="126" r="${r}" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx + 1}" cy="127" r="5" fill="${S}"/><circle cx="${cx - 2}" cy="123" r="1.7" fill="#fff"/>`;
const heart = (cx, cy) =>
  `<path d="M${cx} ${cy + 9} C${cx - 11} ${cy + 1} ${cx - 10} ${cy - 9} ${cx - 4.5} ${cy - 9} ` +
  `C${cx - 2} ${cy - 9} ${cx - 0.5} ${cy - 7} ${cx} ${cy - 4.5} C${cx + 0.5} ${cy - 7} ${cx + 2} ${cy - 9} ${cx + 4.5} ${cy - 9} ` +
  `C${cx + 10} ${cy - 9} ${cx + 11} ${cy + 1} ${cx} ${cy + 9} Z" fill="#e8476b" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const xeye = (cx, cy) =>
  `<path d="M${cx - 8} ${cy - 8} L${cx + 8} ${cy + 8} M${cx + 8} ${cy - 8} L${cx - 8} ${cy + 8}" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`;
const tear = (cx) =>
  `<path d="M${cx} 140 C${cx - 4} 150 ${cx - 4} 156 ${cx} 158 C${cx + 4} 156 ${cx + 4} 150 ${cx} 140 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;

// EYES — avataaars-grade set + a cosmic starry theme. Takes (glow).
const EYES = [
  // round open
  () => eyeO(98) + eyeO(142),
  // hearts
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X
  () => xeye(98, 126) + xeye(142, 126),
  // crying
  () => eyeO(98) + eyeO(142) + tear(92) + tear(148),
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142),
  // squint-happy closed
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="97" cy="128" r="4.5" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="128" r="4.5" fill="${S}"/>`,
  // closed content arcs
  () => `<path d="M88 123 Q98 132 108 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 123 Q142 132 152 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side glance
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="5" fill="${S}"/>`,
  // cosmic starry eyes (theme, takes glow)
  (g) => `<circle cx="98" cy="126" r="11" fill="#1a1030" stroke="${S}" stroke-width="3"/><circle cx="95" cy="123" r="1.6" fill="#fff"/><circle cx="101" cy="129" r="1.2" fill="#fff"/><circle cx="99" cy="125" r="1.4" fill="${g}"/>` +
    `<circle cx="142" cy="126" r="11" fill="#1a1030" stroke="${S}" stroke-width="3"/><circle cx="139" cy="123" r="1.6" fill="#fff"/><circle cx="145" cy="129" r="1.2" fill="#fff"/><circle cx="143" cy="125" r="1.4" fill="${g}"/>`,
];

const BROWS = [
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // fierce angled
  () => `<path d="M88 103 l22 6" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 109 l22 -6" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // one raised, roguish
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 102 q12 -5 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // raised / surprised
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thick and bold
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

const NOSE = [
  () => '',
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
];

// MOUTH — avataaars-grade set + a gold-tooth rogue grin theme. Takes (skin) for
// the puffed eating variant; the rest ignore it. Index 5 vomit, 6 scream.
const MOUTH = [
  // smile
  () => `<path d="M104 163 Q120 179 136 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big toothy grin (laugh)
  () => `<path d="M100 162 Q120 184 140 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 162 h40" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M112 163 v8 M120 163 v10 M128 163 v8" stroke="${S}" stroke-width="1.5"/>`,
  // open laugh
  () => `<path d="M100 160 Q120 166 140 160 Q138 186 120 188 Q102 186 100 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#fff"/>`,
  // grimace — wide rectangle with a teeth grid
  () => `<rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // vomit (index 5)
  () => `<path d="M103 158 Q120 150 137 158 Q137 172 120 176 Q103 172 103 158 Z" fill="#7a2233" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M109 165 C106 178 105 190 108 199 Q120 207 132 199 C135 190 134 178 131 165 Q120 172 109 165 Z" fill="#8aff6a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="186" rx="2.6" ry="3.4" fill="#5fbf77"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#5fbf77"/>` +
    `<circle cx="107" cy="205" r="3" fill="#8aff6a" stroke="${S}" stroke-width="2"/><circle cx="133" cy="203" r="2.6" fill="#8aff6a" stroke="${S}" stroke-width="2"/>`,
  // scream (index 6)
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 174 132 184 Q120 190 108 184 Z" fill="#e5738a"/>`,
  // eating / chewing — puffed cheeks (takes skin)
  (c) => `<circle cx="95" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="145" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sad frown
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M104 167 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy line
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // gold-tooth rogue grin (theme)
  () => `<path d="M102 162 Q120 158 138 162 Q132 180 120 180 Q108 180 102 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><rect x="112" y="162" width="13" height="15" fill="${GOLD}"/><path d="M112 161 v18 M125 161 v18" stroke="${S}" stroke-width="2"/>`,
];

// JAW — cyber jaw plates and laser scars (overlays; never hide the mouth).
// Takes (glow).
const JAW = [
  () => '',
  () => '',
  // cybernetic jaw plate, right side
  (g) => `<path d="M120 200 C140 200 156 188 162 168 L172 172 C168 196 146 208 120 208 Z" fill="#8a9099" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M128 198 q16 -6 28 -22" fill="none" stroke="#00000055" stroke-width="2"/><circle cx="150" cy="188" r="2" fill="#20242a"/><circle cx="138" cy="197" r="2" fill="#20242a"/><path d="M162 168 l8 -2" stroke="${g}" stroke-width="2" stroke-linecap="round"/>`,
  // glowing laser scar over the left cheek
  (g) => `<path d="M92 104 L84 148" stroke="${g}" stroke-width="2.5" stroke-linecap="round" opacity="0.85"/><path d="M92 104 L84 148" stroke="#fff" stroke-width="1" stroke-linecap="round" opacity="0.5"/>`,
  // lower-jaw metal band with a grille
  (g) => `<path d="M78 182 C90 202 106 208 120 208 C134 208 150 202 162 182 C150 190 90 190 78 182 Z" fill="#6b7079" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M104 191 v11 M114 193 v11 M124 193 v11 M134 191 v11" stroke="#20242a" stroke-width="2"/><circle cx="86" cy="186" r="2" fill="${g}"/>`,
  // riveted cyber cheek seam with a bolt
  (g) => `<path d="M150 112 L154 150" stroke="#8a9099" stroke-width="3" stroke-linecap="round"/><circle cx="152" cy="122" r="2.5" fill="#20242a" stroke="${S}" stroke-width="1"/><circle cx="153" cy="138" r="2.5" fill="#20242a" stroke="${S}" stroke-width="1"/><path d="M156 130 l6 -2" stroke="${g}" stroke-width="1.6" stroke-linecap="round"/>`,
];

// CHEEKS — cosmic tattoos / circuit ink (mostly none). Takes (glow).
const CHEEKS = [
  () => '',
  () => '',
  () => '',
  // star tattoo
  () => `<g fill="#5b6cc4" opacity="0.7"><path d="M84 148 l2.5 6 l-6 0 Z"/><path d="M84 148 l-2.5 6 l6 0 Z"/></g><path d="M78 150 h12 M84 145 v10" stroke="#5b6cc4" stroke-width="1" opacity="0.5"/>`,
  // circuit lines on the cheek
  (g) => `<g stroke="${g}" stroke-width="1.6" fill="none" opacity="0.75" stroke-linecap="round"><path d="M150 140 h10 v8 M150 148 h6"/></g><circle cx="162" cy="140" r="1.6" fill="${g}"/>`,
];

// CYBEREYE — the signature laser eyepatch or cybernetic implant over one eye.
// Drawn on top of the eyes (its strap tucks under any hat). Takes (glow).
const CYBEREYE = [
  () => '',
  () => '',
  // laser eyepatch, left eye — glowing scanline
  (g) => `<path d="M60 150 L184 74" stroke="#2b2f36" stroke-width="5" stroke-linecap="round"/><rect x="82" y="112" width="34" height="28" rx="6" fill="#20242a" stroke="${S}" stroke-width="3"/><path d="M86 126 h26" stroke="${g}" stroke-width="3" stroke-linecap="round"/><circle cx="112" cy="126" r="2.5" fill="${g}"/>`,
  // laser eyepatch, right eye
  (g) => `<path d="M180 150 L56 74" stroke="#2b2f36" stroke-width="5" stroke-linecap="round"/><rect x="124" y="112" width="34" height="28" rx="6" fill="#20242a" stroke="${S}" stroke-width="3"/><path d="M128 126 h26" stroke="${g}" stroke-width="3" stroke-linecap="round"/><circle cx="128" cy="126" r="2.5" fill="${g}"/>`,
  // cybernetic implant socket, right eye
  (g) => `<circle cx="142" cy="126" r="14" fill="#20242a" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="7" fill="${g}"/><circle cx="142" cy="126" r="3" fill="#fff"/><path d="M142 108 l4 -6 M156 118 l7 -3" stroke="#8a9099" stroke-width="2.5" stroke-linecap="round"/>`,
  // cybernetic implant socket, left eye
  (g) => `<circle cx="98" cy="126" r="14" fill="#20242a" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="7" fill="${g}"/><circle cx="98" cy="126" r="3" fill="#fff"/><path d="M98 108 l-4 -6 M84 118 l-7 -3" stroke="#8a9099" stroke-width="2.5" stroke-linecap="round"/>`,
  // targeting monocle over the right eye with a glow bar
  (g) => `<rect x="126" y="110" width="34" height="30" rx="5" fill="#20242a" stroke="${S}" stroke-width="3"/><path d="M130 120 h26 M130 130 h26" stroke="${g}" stroke-width="2.5" stroke-linecap="round"/><path d="M160 116 l16 -6" stroke="#8a9099" stroke-width="3" stroke-linecap="round"/>`,
];

// HAIR — wild spacer manes (shown only when there is no hat). Takes (c).
const HAIR = [
  () => '',
  // wild curly mane
  (c) => `<path d="M48 118 C42 96 46 66 64 70 C60 52 76 46 88 56 C94 42 110 42 116 54 C124 42 140 46 144 60 C158 52 172 60 168 76 C184 72 190 98 184 118 C184 100 168 90 150 92 C150 72 90 72 90 92 C70 90 50 100 48 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // tall mohawk
  (c) => `<path d="M104 30 C108 58 108 84 106 98 L134 98 C132 84 132 58 136 30 C126 18 114 18 104 30 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // spacer top-knot
  (c) => `<path d="M54 112 C54 74 84 50 120 50 C156 50 186 74 186 112 C186 98 172 90 150 92 C150 80 90 80 90 92 C68 90 54 98 54 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="120" cy="42" r="12" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 42 V52" stroke="${S}" stroke-width="2"/>`,
  // long, flowing with side locks
  (c) => `<path d="M48 120 C48 68 82 42 120 42 C158 42 192 68 192 120 C192 96 174 84 152 88 C152 68 88 68 88 88 C66 84 48 96 48 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M50 110 C42 152 44 184 52 202 L70 152 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M190 110 C198 152 196 184 188 202 L170 152 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // dreadlocks
  (c) => `<path d="M50 118 C50 68 84 44 120 44 C156 44 190 68 190 118 C190 98 172 86 150 90 C150 70 90 70 90 90 C68 86 50 98 50 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><g fill="${c}" stroke="${S}" stroke-width="3"><path d="M52 110 l-6 72 l14 0 l-2 -68 Z"/><path d="M70 118 l-3 76 l14 0 l-4 -74 Z"/><path d="M188 110 l6 72 l-14 0 l2 -68 Z"/><path d="M170 118 l3 76 l-14 0 l4 -74 Z"/></g>`,
  // alien tentacle-locks
  (c) => `<path d="M54 112 C54 70 84 46 120 46 C156 46 186 70 186 112 C186 96 172 88 150 90 C150 74 90 74 90 90 C68 88 54 96 54 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><g fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M58 104 C40 120 42 150 58 168 C64 156 60 150 66 140 C58 128 58 116 62 108 Z"/><path d="M182 104 C200 120 198 150 182 168 C176 156 180 150 174 140 C182 128 182 116 178 108 Z"/></g>`,
  // undercut with a long tail
  (c) => `<path d="M56 116 C56 72 84 46 120 46 C156 46 184 72 184 116 C184 102 172 92 150 92 C150 78 96 76 90 90 C74 92 60 98 56 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M182 100 C198 112 198 150 186 184 L172 156 C180 138 178 116 170 104 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // spiky wild crest
  (c) => `<path d="M50 116 L64 74 L80 104 L94 66 L112 102 L120 60 L128 102 L146 66 L160 104 L176 74 L190 116 C190 92 168 76 120 76 C72 76 50 92 50 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
];

// ---- space-tricorn / tech-bandana / spacer-cap construction ----
const skullRockets =
  `<g transform="translate(120 60)"><circle cx="0" cy="-2" r="7" fill="#f2f2f2"/><circle cx="-2.5" cy="-2" r="1.6" fill="${S}"/><circle cx="2.5" cy="-2" r="1.6" fill="${S}"/><path d="M-4 4 h8" stroke="#f2f2f2" stroke-width="2"/><path d="M-10 2 l-6 -4 l2 5 l-5 2 l6 2 Z" fill="#c0392b"/><path d="M10 2 l6 -4 l-2 5 l5 2 l-6 2 Z" fill="#c0392b"/></g>`;
const spaceTricorn = (c, g, emblem) =>
  `<path d="M120 24 C140 24 152 40 158 58 L210 84 C210 92 204 96 194 96 L46 96 C36 96 30 92 30 84 L82 58 C88 40 100 24 120 24 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<path d="M40 88 Q120 100 200 88" fill="none" stroke="${g}" stroke-width="3" opacity="0.9"/>` + emblem;
const techBandana = (c, g, extra) =>
  `<path d="M50 98 C50 62 84 44 120 44 C156 44 190 62 190 98 C150 84 90 84 50 98 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
  `<rect x="50" y="82" width="140" height="9" fill="${g}" opacity="0.85"/>` +
  `<path d="M50 92 L28 84 L40 98 L26 108 L48 104 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<path d="M30 104 Q22 124 28 146" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>` + extra;
const spacerCap = (c, g) =>
  `<path d="M44 100 Q120 90 196 100 Q190 112 120 112 Q50 112 44 100 Z" fill="#20242b" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<path d="M58 92 C58 56 86 44 120 44 C154 44 182 56 182 92 C150 82 90 82 58 92 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
  `<rect x="60" y="80" width="120" height="12" fill="#161a20"/><rect x="60" y="82" width="120" height="4" fill="${g}" opacity="0.85"/>`;

// HAT — wide silhouettes (HAT RULE: crown as wide as the head). Takes (c, glow).
const HAT = [
  () => '',
  () => '',
  (c, g) => spaceTricorn(c, g, ''),
  (c, g) => spaceTricorn(c, g, skullRockets),
  (c, g) => techBandana(c, g, ''),
  (c, g) => techBandana(c, g, `<rect x="176" y="94" width="16" height="20" rx="3" fill="#2b2f36" stroke="${S}" stroke-width="2"/><circle cx="184" cy="101" r="2" fill="${g}"/>`),
  (c, g) => spacerCap(c, g),
  (c, g) => spaceTricorn(c, g, `<path d="M168 76 Q186 40 202 30 Q194 56 190 82 Z" fill="${g}" stroke="${S}" stroke-width="3" stroke-linejoin="round" opacity="0.9"/>`),
];

// ---- coat / strap / holster collar (behind the head) ----
const shoulders = (c) => `<path d="M18 240 L18 230 C18 206 54 190 120 190 C186 190 222 206 222 230 L222 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const COLLAR = [
  // star-map coat with a glowing constellation
  (co, g) => shoulders(co) + `<path d="M96 200 Q120 210 144 200 L150 240 L90 240 Z" fill="#00000033"/><g fill="${g}"><circle cx="60" cy="214" r="2"/><circle cx="78" cy="222" r="2"/><circle cx="168" cy="216" r="2"/><circle cx="150" cy="226" r="2"/></g><path d="M60 214 L78 222 M168 216 L150 226" stroke="${g}" stroke-width="1" opacity="0.6"/>`,
  // plasma-cutlass baldric strap
  (co, g) => shoulders(co) + `<path d="M70 192 L168 236" stroke="#2b2f36" stroke-width="10" stroke-linecap="round"/><path d="M60 186 L86 202" stroke="#8a9099" stroke-width="6" stroke-linecap="round"/><path d="M56 182 l-10 -6" stroke="${g}" stroke-width="5" stroke-linecap="round"/>`,
  // holster collar with a ray pistol tucked in
  (co, g) => shoulders(co) + `<g transform="translate(60 214) rotate(24)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><rect x="-10" y="-6" width="20" height="30" rx="4" fill="#3a2a20"/></g><g transform="translate(60 208) rotate(24)" stroke="${S}" stroke-width="2" stroke-linejoin="round"><rect x="-7" y="-16" width="14" height="20" rx="3" fill="#2b2f36"/><circle cx="0" cy="-14" r="2" fill="${g}"/></g>`,
  // high tech collar with glowing trim
  (co, g) => shoulders(co) + `<path d="M92 194 Q120 206 148 194 L150 208 Q120 218 90 208 Z" fill="#20242a" stroke="${S}" stroke-width="2.5"/><path d="M94 200 Q120 210 146 200" fill="none" stroke="${g}" stroke-width="2.5"/>`,
  // coat with glowing epaulettes
  (co, g) => shoulders(co) + `<g fill="#2b2f36" stroke="${S}" stroke-width="2"><rect x="30" y="210" width="26" height="12" rx="3"/><rect x="184" y="210" width="26" height="12" rx="3"/></g><path d="M34 216 h18 M188 216 h18" stroke="${g}" stroke-width="2"/>`,
  // power-cell bandolier
  (co, g) => shoulders(co) + `<path d="M70 194 L172 234" stroke="#20242a" stroke-width="12" stroke-linecap="round"/><g stroke="${S}" stroke-width="1.5" fill="#2b2f36">${[0, 1, 2, 3].map((i) => `<rect x="${92 + i * 22}" y="${200 + i * 9}" width="9" height="13" rx="2"/>`).join('')}</g><g fill="${g}">${[0, 1, 2, 3].map((i) => `<circle cx="${96.5 + i * 22}" cy="${203 + i * 9}" r="1.8"/>`).join('')}</g>`,
];

// ---- distant scenery (behind the pirate; several none) ----
const star = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`;
const BACKDROP = [
  () => '',
  () => '',
  // starfield
  () => `<g opacity="0.85">${[[30, 40, 2], [210, 54, 1.6], [52, 20, 1.4], [196, 26, 2], [20, 120, 1.6], [222, 150, 1.8], [36, 210, 1.6], [206, 206, 2], [120, 16, 1.4]].map(([x, y, r]) => star(x, y, r)).join('')}</g>`,
  // nebula clouds with sparks
  () => `<g opacity="0.3"><circle cx="54" cy="66" r="30" fill="#c07dff"/><circle cx="86" cy="84" r="22" fill="#4d9bff"/><circle cx="40" cy="96" r="18" fill="#ff4d8a"/></g><g opacity="0.85">${[[200, 40, 1.8], [214, 120, 1.6], [26, 160, 1.6]].map(([x, y, r]) => star(x, y, r)).join('')}</g>`,
  // ringed planet
  () => `<circle cx="196" cy="48" r="17" fill="#e07a3a"/><ellipse cx="196" cy="48" rx="27" ry="8" fill="none" stroke="#ffd34d" stroke-width="3" transform="rotate(-18 196 48)"/><g opacity="0.8">${[[30, 60, 1.8], [48, 150, 1.6], [26, 200, 1.6]].map(([x, y, r]) => star(x, y, r)).join('')}</g>`,
  // asteroid field
  () => `<g fill="#00000033" stroke="#ffffff" stroke-width="1" stroke-opacity="0.12"><path d="M24 44 q8 -8 16 -2 q6 8 -2 14 q-10 4 -16 -4 Z"/><path d="M206 150 q6 -6 12 0 q4 6 -2 10 q-8 2 -10 -4 Z"/><path d="M40 200 q6 -4 10 2 q2 6 -4 8 q-6 0 -6 -6 Z"/></g>`,
  // neon spaceport lights on the horizon
  () => `<g opacity="0.5"><path d="M0 200 H240" stroke="#0e4a4a" stroke-width="8"/><g fill="#5ad1e0"><circle cx="30" cy="196" r="2"/><circle cx="70" cy="196" r="2"/><circle cx="110" cy="196" r="2"/><circle cx="170" cy="196" r="2"/><circle cx="210" cy="196" r="2"/></g></g>`,
];

// ---- robotic-parrot / alien-pet companion (several none). Takes (glow). ----
const COMPANION = [
  () => '',
  () => '',
  () => '',
  // robo-parrot perched on the right shoulder
  (g) => `<g transform="translate(182 176)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M-6 18 C-14 10 -14 -8 -2 -14 C10 -20 22 -12 22 2 C22 14 12 20 2 20 Z" fill="#8a9099"/><path d="M22 -2 l12 -4 l-8 8 Z" fill="${GOLD}"/><circle cx="6" cy="-6" r="3.5" fill="${g}"/><path d="M-6 18 l-4 12 M2 20 l0 12" stroke="#6b7079" stroke-width="3"/><path d="M-2 4 q-12 2 -20 -2" fill="none" stroke="#6b7079" stroke-width="3"/></g>`,
  // alien tentacle pet on the left shoulder
  (g) => `<g transform="translate(52 182)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><ellipse cx="0" cy="-2" rx="15" ry="14" fill="#9fbf8f"/><ellipse cx="-5" cy="-4" rx="3.5" ry="5" fill="#111"/><ellipse cx="6" cy="-4" rx="3.5" ry="5" fill="#111"/><path d="M-12 8 q-4 10 2 16 M0 12 q0 10 0 16 M12 8 q4 10 -2 16" fill="none" stroke="#7fa87a" stroke-width="4" stroke-linecap="round"/></g>`,
  // hovering drone orb
  (g) => `<g transform="translate(196 168)" stroke="${S}" stroke-width="2.5"><ellipse cx="0" cy="14" rx="10" ry="3" fill="${g}" opacity="0.3"/><circle cx="0" cy="0" r="12" fill="#2b2f36"/><circle cx="0" cy="0" r="5" fill="${g}"/><path d="M-16 0 h6 M10 0 h6" stroke="#6b7079" stroke-width="3" stroke-linecap="round"/></g>`,
];

// ---- props (mostly none). Takes (coat, glow). ----
const ACCESSORY = [
  () => '',
  () => '',
  // plasma cutlass — glowing curved blade raised at the shoulder
  (co, g) => `<g transform="translate(196 150) rotate(10)"><path d="M0 8 L-6 6 L-6 -2 L0 -4 Z" fill="#3a2a20" stroke="${S}" stroke-width="2"/><path d="M-3 -4 C6 -30 2 -54 -6 -70" fill="none" stroke="${g}" stroke-width="7" stroke-linecap="round"/><path d="M-3 -4 C6 -30 2 -54 -6 -70" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/></g>`,
  // ray pistol raised
  (co, g) => `<g transform="translate(198 152) rotate(14)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-9" y="-30" width="18" height="20" rx="4" fill="#2b2f36"/><rect x="-6" y="-10" width="12" height="20" rx="3" fill="#3a3f47"/><rect x="-11" y="-34" width="10" height="8" rx="2" fill="#20242a"/><circle cx="-2" cy="-30" r="3" fill="${g}"/></g>`,
  // holo-map projection
  (co, g) => `<g transform="translate(46 176)"><ellipse cx="0" cy="20" rx="16" ry="4" fill="${g}" opacity="0.3"/><circle cx="0" cy="0" r="15" fill="none" stroke="${g}" stroke-width="2" opacity="0.8"/><ellipse cx="0" cy="0" rx="15" ry="6" fill="none" stroke="${g}" stroke-width="1.5" opacity="0.6"/><path d="M0 -15 V15" stroke="${g}" stroke-width="1.5" opacity="0.6"/><circle cx="6" cy="-4" r="2" fill="${g}"/></g>`,
  // bottle of space-rum
  (co, g) => `<g transform="translate(34 208) rotate(-10)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><rect x="-8" y="-14" width="16" height="34" rx="5" fill="#2f6b4a"/><rect x="-4" y="-24" width="8" height="12" rx="2" fill="#20242a"/><rect x="-8" y="-2" width="16" height="12" fill="#e6d2a8" opacity="0.9"/><circle cx="0" cy="4" r="3" fill="${g}"/></g>`,
  // skull-and-rockets emblem badge
  (co, g) => `<g transform="translate(210 210)"><circle cx="0" cy="0" r="16" fill="#20242a" stroke="${S}" stroke-width="2.5"/><circle cx="0" cy="-2" r="6" fill="#f2f2f2"/><circle cx="-2" cy="-2" r="1.3" fill="${S}"/><circle cx="2" cy="-2" r="1.3" fill="${S}"/><path d="M-4 4 h8" stroke="#f2f2f2" stroke-width="1.6"/><path d="M-12 8 l-4 6 M12 8 l4 6" stroke="${g}" stroke-width="3" stroke-linecap="round"/></g>`,
  // chest of glowing crystals
  (co, g) => `<g transform="translate(206 210)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M-20 22 L-20 4 L20 4 L20 22 Z" fill="#5a3a2a"/><path d="M-22 4 L-22 -6 L22 -6 L22 4 Z" fill="#7a4a2b"/><path d="M-10 -6 L-6 -18 L-2 -6 Z" fill="${g}"/><path d="M0 -6 L4 -20 L8 -6 Z" fill="${g}"/><path d="M10 -6 L14 -16 L18 -6 Z" fill="${g}"/></g>`,
];

const CATS = {
  bg: BG,
  skin: SKIN,
  hairColor: HAIRC,
  hatColor: HATC,
  coatColor: COATC,
  glowColor: GLOWC,
  backdrop: BACKDROP,
  collar: COLLAR,
  cheeks: CHEEKS,
  jaw: JAW,
  brows: BROWS,
  eyes: EYES,
  nose: NOSE,
  mouth: MOUTH,
  cyberEye: CYBEREYE,
  hair: HAIR,
  hat: HAT,
  companion: COMPANION,
  accessory: ACCESSORY,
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
  const hatc = p('hatColor');
  const coat = p('coatColor');
  const glow = p('glowColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // A hat hides the crown hair so tall spacer styles don't poke through it.
  const hatFrag = p('hat')(hatc, glow);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('backdrop')(),
    p('collar')(coat, glow),
    ears(skin),
    head(skin),
    p('cheeks')(glow),
    p('jaw')(glow),
    p('brows')(),
    p('eyes')(glow),
    p('nose')(),
    p('mouth')(skin),
    p('cyberEye')(glow),
    hatFrag ? '' : p('hair')(hairc),
    hatFrag,
    p('companion')(glow),
    p('accessory')(coat, glow),
  ];
  return svgDoc(options.size, layers);
}
