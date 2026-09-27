/*!
 * "rapper" — seed-composed 2D avatar style. Hip-hop rapper: a flat-brim
 * snapback (worn forward, backward or tilted), gold chains (rope, thick
 * cuban link, medallion, dollar pendant), fades / afro / locs / cornrows /
 * waves, shades and streetwear collars. All parts are authored on the
 * shared template (viewBox 0 0 240 240, face at cx=120) so every
 * combination fits. Expression-rich (avataaars-grade mouths and eyes),
 * including a signature gold-grill grin. Distinct from "dj": no big
 * headphones here — the chains and the snapback are the signature.
 * Add entries to any array for more variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('rapper');
const S = '#16161f';
const W = 4;
const GOLD = '#f5c542';
const GOLD2 = '#e8b02e';

const SKIN = ['#ffe0bd', '#f8d3b0', '#eab188', '#d99a6c', '#c68642', '#a86b3c', '#8d5524', '#6b4226', '#5c3a21', '#4a2e1c', '#fcece2'];
const HAIRC = ['#0f0f0f', '#1c1c1c', '#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#caa14a', '#c0c0c0', '#4a5de0', '#8a3ad0'];
// Urban night, gold, purple, graffiti teal and crimson stage backdrops.
const BG = ['#12101f', '#1a1030', '#241640', '#0f1c33', '#101820', '#3a0f33', '#7a1024', '#8f1d2c', '#0f3a38', '#14555a', '#b8860b', '#d4a017', '#4a1a66', '#2d0a4e'];
const CAPC = ['#1c1c1c', '#e23b3b', '#2f6be0', '#20b2aa', '#e0982f', '#8a2fe0', '#f0f0f0', '#3a5f2a'];
const CLOTH = ['#1c1c1c', '#2b2b34', '#e23b3b', '#2f6be0', '#2fb0a8', '#e0982f', '#8a2fe0', '#7a1024', '#f0f0f0'];

// Vibrant dye colors shouldn't bleed into a natural-looking beard.
const NATURAL = ['#0f0f0f', '#1c1c1c', '#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#caa14a', '#c0c0c0'];
const beardColor = (c) => NATURAL.includes(c) ? c : '#241a16';

const neck = (skin) =>
  `<path d="M104 194 L104 214 Q120 222 136 214 L136 194 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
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
const goldStar = (cx, cy, s) =>
  `<path transform="translate(${cx} ${cy}) scale(${s})" d="M0 -10 L2.6 -3.6 L9.5 -3.1 L4.3 1.4 L5.9 8.1 L0 4.5 L-5.9 8.1 L-4.3 1.4 L-9.5 -3.1 L-2.6 -3.6 Z" fill="${GOLD2}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`;

// Chain building block: a dark keyline under a gold rope across the chest.
const chainCurve = (y0, cy) =>
  `<path d="M92 ${y0} C104 ${cy} 136 ${cy} 148 ${y0}" fill="none" stroke="${S}" stroke-width="7.5" stroke-linecap="round"/>` +
  `<path d="M92 ${y0} C104 ${cy} 136 ${cy} 148 ${y0}" fill="none" stroke="${GOLD}" stroke-width="4" stroke-linecap="round"/>`;

// GOLD CHAINS — the signature bling on the chest (one none entry only).
const CHAIN = [
  () => '',
  // rope chain (twist marks)
  () => chainCurve(206, 226) +
    `<path d="M92 206 C104 226 136 226 148 206" fill="none" stroke="${GOLD2}" stroke-width="4" stroke-linecap="round" stroke-dasharray="4 4"/>`,
  // thick cuban link
  () => `<g fill="${GOLD}" stroke="${S}" stroke-width="2.5">${[[92, 206], [100, 215], [109, 221], [120, 223], [131, 221], [140, 215], [148, 206]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="6.5" ry="5.5"/>`).join('')}</g>` +
    `<g fill="none" stroke="${GOLD2}" stroke-width="1.5">${[[100, 215], [120, 223], [140, 215]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="3" ry="2.2"/>`).join('')}</g>`,
  // rope with a star medallion
  () => chainCurve(204, 218) +
    `<circle cx="120" cy="222" r="13" fill="${GOLD}" stroke="${S}" stroke-width="3"/>` +
    `<circle cx="120" cy="222" r="9.5" fill="none" stroke="${GOLD2}" stroke-width="2"/>` + goldStar(120, 222, 0.75),
  // dollar pendant
  () => chainCurve(204, 216) +
    `<g fill="none" stroke-linecap="round"><path d="M120 212 V238" stroke="${S}" stroke-width="6"/><path d="M129 218 C117 213 111 221 119 225 C127 229 123 238 111 233" stroke="${S}" stroke-width="7"/><path d="M120 212 V238" stroke="${GOLD}" stroke-width="2.5"/><path d="M129 218 C117 213 111 221 119 225 C127 229 123 238 111 233" stroke="${GOLD}" stroke-width="3.5"/></g>`,
  // stacked double chains
  () => chainCurve(202, 216) + chainCurve(208, 232),
  // iced-out diamond pendant
  () => chainCurve(204, 216) +
    `<path d="M120 212 L132 221 L120 235 L108 221 Z" fill="#bfe8ff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M108 221 h24 M120 212 L114 221 L120 235 L126 221 Z" fill="none" stroke="#7fc4e8" stroke-width="1.5"/>`,
];

// HAIR — fades, afro, locs, cornrows, waves… shown only without headwear.
const HAIR = [
  // buzz fade
  (c) => `<path d="M56 118 C56 74 84 48 120 48 C156 48 184 74 184 118 C184 104 172 92 150 92 C150 80 90 80 90 92 C68 92 56 104 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" opacity="0.95"/>`,
  // afro
  (c) => `<circle cx="120" cy="72" r="58" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M62 118 C62 118 62 96 74 90 C110 86 130 86 166 90 C178 96 178 118 178 118 Z" fill="${c}"/>`,
  // locs / dreads
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M54 116 C54 68 84 44 120 44 C156 44 186 68 186 116 C186 96 168 84 150 86 C150 68 90 68 90 86 C72 84 54 96 54 116 Z"/><rect x="46" y="110" width="10" height="74" rx="5"/><rect x="60" y="122" width="10" height="84" rx="5"/><rect x="170" y="122" width="10" height="84" rx="5"/><rect x="184" y="110" width="10" height="74" rx="5"/></g>`,
  // cornrows to the back
  (c) => `<path d="M56 114 C56 70 84 46 120 46 C156 46 184 70 184 114 C184 100 176 92 164 92 C164 80 76 80 76 92 C64 92 56 100 56 114 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><g fill="none" stroke="${S}" stroke-width="2.5" opacity="0.6"><path d="M84 92 V50 M100 90 V46 M120 90 V44 M140 90 V46 M156 92 V50"/></g>`,
  // waves (brushed swirl lines)
  (c) => `<path d="M56 116 C56 74 84 48 120 48 C156 48 184 74 184 116 C184 102 172 92 150 92 C150 82 90 82 90 92 C68 92 56 102 56 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><g fill="none" stroke="${S}" stroke-width="2" opacity="0.5"><path d="M74 96 q46 -14 92 0"/><path d="M72 104 q48 -14 96 0"/></g>`,
  // high-top fade
  (c) => `<path d="M74 96 L74 48 C74 38 166 38 166 48 L166 96 C140 88 100 88 74 96 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M58 112 C58 96 66 90 74 90 L74 100 C68 100 60 104 58 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M182 112 C182 96 174 90 166 90 L166 100 C172 100 180 104 182 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // curly medium
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M54 114 C54 70 84 46 120 46 C156 46 186 70 186 114 C186 94 168 84 150 86 C150 68 90 68 90 86 C72 84 54 94 54 114 Z"/><circle cx="66" cy="80" r="12"/><circle cx="96" cy="62" r="13"/><circle cx="144" cy="62" r="13"/><circle cx="174" cy="80" r="12"/></g>`,
  // braids with gold beads
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M54 116 C54 68 84 44 120 44 C156 44 186 68 186 116 C186 96 168 84 150 86 C150 68 90 68 90 86 C72 84 54 96 54 116 Z"/><rect x="47" y="110" width="9" height="60" rx="4.5"/><rect x="60" y="120" width="9" height="70" rx="4.5"/><rect x="171" y="120" width="9" height="70" rx="4.5"/><rect x="184" y="110" width="9" height="60" rx="4.5"/></g><g fill="${GOLD}" stroke="${S}" stroke-width="2"><circle cx="51.5" cy="166" r="4"/><circle cx="64.5" cy="186" r="4"/><circle cx="175.5" cy="186" r="4"/><circle cx="188.5" cy="166" r="4"/></g>`,
  // taper with a shaved side part
  (c) => `<path d="M52 116 C52 68 82 44 120 44 C160 44 190 70 188 114 C188 94 172 82 150 86 C150 66 116 62 106 74 C102 66 76 70 70 92 C60 96 52 104 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M104 68 L88 88" stroke="#00000045" stroke-width="3" stroke-linecap="round"/>`,
];

// HEADWEAR — one wide silhouette that tucks the whole head dome underneath
// (crown base is head-wide where they meet); suppresses the crown hair.
const capDome = (c) => `<path d="M54 94 C54 58 88 40 120 40 C152 40 186 58 186 94 C150 82 90 82 54 94 Z" fill="${c}"/>`;
const flatBrim = (c) => `<path d="M34 92 L120 84 L120 97 L36 105 Z" fill="${c}"/>`;
const HAT = [
  () => '',
  () => '',
  // flat-brim snapback, forward (with the classic gold sticker)
  (c) => gw(capDome(c) + flatBrim(c)) +
    `<path d="M96 82 C98 60 106 46 114 42 M144 82 C142 60 134 46 126 42" fill="none" stroke="${S}" stroke-width="2" opacity="0.35"/>` +
    `<circle cx="120" cy="42" r="3.5" fill="${c}" stroke="${S}" stroke-width="2"/>` +
    `<rect x="46" y="90" width="12" height="8" rx="1.5" fill="${GOLD}" stroke="${S}" stroke-width="2" transform="rotate(-4 52 94)"/>`,
  // snapback worn backward (brim behind, strap tab in front)
  (c) => gw(
    `<path d="M182 90 L210 94 L208 106 L180 100 Z" fill="${c}"/>` +
    `<path d="M56 96 C56 58 88 44 122 44 C156 44 186 60 186 92 C186 96 184 98 180 98 C160 90 96 90 60 100 C58 100 56 98 56 96 Z" fill="${c}"/>` +
    `<rect x="50" y="92" width="16" height="12" rx="3" fill="${c}"/>`
  ) + `<path d="M56 96 h6" stroke="#ffffff" stroke-width="2" opacity="0.4"/>`,
  // snapback, jauntily tilted
  (c) => `<g transform="rotate(-9 120 92)">${gw(capDome(c) + flatBrim(c))}<circle cx="120" cy="42" r="3.5" fill="${c}" stroke="${S}" stroke-width="2"/></g>`,
  // beanie with a fold cuff
  (c) => gw(`<path d="M54 100 C54 62 88 46 120 46 C152 46 186 62 186 100 Z" fill="${c}"/><rect x="52" y="96" width="136" height="16" rx="8" fill="${c}"/>`) +
    `<path d="M64 104 h112" stroke="#00000030" stroke-width="2.5"/>`,
  // durag with a tail
  (c) => gw(
    `<path d="M54 100 C54 60 86 42 120 42 C154 42 186 60 186 100 C150 88 90 88 54 100 Z" fill="${c}"/>` +
    `<path d="M182 84 C200 104 202 138 190 162 C192 132 184 112 170 98 Z" fill="${c}"/>`
  ) + `<path d="M120 43 C118 58 118 74 120 90" fill="none" stroke="#00000035" stroke-width="2.5"/><path d="M62 92 q58 -14 116 0" fill="none" stroke="#00000030" stroke-width="2.5"/>`,
];

// SHADES — when present they cover (suppress) the eyes.
const SHADES = [
  () => '',
  () => '',
  () => '',
  () => '',
  // classic dark rectangles
  () => `<g stroke="${S}" stroke-width="4"><rect x="78" y="114" width="36" height="24" rx="5" fill="#15151c"/><rect x="126" y="114" width="36" height="24" rx="5" fill="#15151c"/><path d="M114 122 h12" fill="none"/><path d="M78 120 l-14 -3" fill="none"/><path d="M162 120 l14 -3" fill="none"/></g>`,
  // gold-rim aviators
  () => `<g stroke="${GOLD2}" stroke-width="4"><path d="M80 118 h30 q4 0 3 6 q-2 12 -16 12 q-14 0 -17 -12 q-1 -6 0 -6 Z" fill="#15151c"/><path d="M130 118 h30 q1 0 0 6 q-3 12 -17 12 q-14 0 -16 -12 q-1 -6 3 -6 Z" fill="#15151c"/><path d="M110 120 h20" fill="none"/><path d="M80 120 l-14 -4" fill="none"/><path d="M160 120 l14 -4" fill="none"/></g>`,
  // purple-tinted rounds
  () => `<g stroke="${S}" stroke-width="4"><circle cx="98" cy="126" r="15" fill="#8a2fe0" fill-opacity="0.55"/><circle cx="142" cy="126" r="15" fill="#8a2fe0" fill-opacity="0.55"/><path d="M113 126 h14" fill="none"/><path d="M83 122 l-16 -4" fill="none"/><path d="M157 122 l16 -4" fill="none"/></g>`,
];

// EYES — avataaars-grade expression set. cy≈126, left cx≈98, right cx≈142.
const EYES = [
  // round open
  () => eyeO(98) + eyeO(142),
  // hearts — in love with the beat
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X
  () => xeye(98, 126) + xeye(142, 126),
  // crying tears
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
  // cool half-lidded — headliner confidence (theme)
  () => `<path d="M86 124 q12 4 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="128" r="4" fill="${S}"/><path d="M130 124 q12 4 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="128" r="4" fill="${S}"/>`,
];

const BROWS = [
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // uneven skeptical
  () => `<path d="M86 104 q12 6 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 106 q12 -4 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // angled cross
  () => `<path d="M88 103 l22 4" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 107 l22 -4" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // raised / surprised
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thick and bold
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M114 144 q6 5 12 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="114" cy="143" r="1.6" fill="${S}"/><circle cx="126" cy="143" r="1.6" fill="${S}"/>`,
];

// MOUTH — full avataaars-grade set. Takes (skin) for the chewing variant;
// the rest ignore it. Index 2 is the signature gold-grill grin.
const MOUTH = [
  // smile
  () => `<path d="M104 163 Q120 179 136 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big open laugh
  () => `<path d="M100 160 Q120 166 140 160 Q138 186 120 188 Q102 186 100 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#fff"/>`,
  // GOLD-GRILL grin (signature)
  () => `<path d="M100 161 Q120 184 140 161 Z" fill="${GOLD}" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 161 h40" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M108 162 v7 M116 162 v9 M124 162 v9 M132 162 v7" stroke="${S}" stroke-width="1.5"/><path d="M133 166 l3 -3 M134.5 168.5 l3 -3" stroke="#ffffff" stroke-width="1.5"/>`,
  // grimace — wide teeth grid
  () => `<rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // vomit — cartoonish light-green stream with drips
  () => `<path d="M103 158 Q120 150 137 158 Q137 172 120 176 Q103 172 103 158 Z" fill="#7a2233" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M109 165 C106 178 105 190 108 199 Q120 207 132 199 C135 190 134 178 131 165 Q120 172 109 165 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="186" rx="2.6" ry="3.4" fill="#7cc94e"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#7cc94e"/>` +
    `<circle cx="107" cy="205" r="3" fill="#a8e05f" stroke="${S}" stroke-width="2"/><circle cx="133" cy="203" r="2.6" fill="#a8e05f" stroke="${S}" stroke-width="2"/>`,
  // scream — huge dark open mouth
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 174 132 184 Q120 190 108 184 Z" fill="#e5738a"/>`,
  // eating / chewing — puffed cheeks (takes skin)
  (c) => `<circle cx="95" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="145" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="90" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/><ellipse cx="140" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/>`,
  // sad frown
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M104 167 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy line
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // smirk with a single gold tooth (theme)
  () => `<path d="M104 166 q16 8 30 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><rect x="123" y="165" width="6.5" height="6.5" rx="1.2" fill="${GOLD}" stroke="${S}" stroke-width="1.5" transform="rotate(-7 126 168)"/>`,
];

// BEARD — mostly none; color follows the natural hair tone.
const BEARD = [
  () => '',
  () => '',
  () => '',
  // goatee
  (c) => `<path d="M110 172 q10 6 20 0 q5 18 -10 32 q-15 -14 -10 -32 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // full short beard
  (c) => `<path d="M66 148 C74 198 96 210 120 210 C144 210 166 198 174 148 C174 176 168 186 150 190 C150 176 90 176 90 190 C72 186 66 176 66 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // mustache
  (c) => `<path d="M120 158 C108 150 96 152 92 163 C101 167 111 163 120 160 C129 163 139 167 148 163 C144 152 132 150 120 158 Z" fill="${c}" stroke="${S}" stroke-width="3"/>`,
  // chinstrap along the jaw
  (c) => `<path d="M62 150 C68 190 92 206 120 206 C148 206 172 190 178 150 C176 162 168 170 158 172 C156 160 84 160 82 172 C72 170 64 162 62 150 Z" fill="${c}" stroke="${S}" stroke-width="3"/>`,
];

// COLLAR — streetwear. Takes the cloth color.
const shoulders = (c) => `<path d="M54 240 L56 206 C84 222 156 222 184 206 L186 240 Z" fill="${c}"/>`;
const COLLAR = [
  // puffer jacket with quilt seams and a high collar
  (c) => gw(shoulders(c) + `<path d="M88 206 L88 222 Q120 234 152 222 L152 206 Q120 222 88 206 Z" fill="${c}"/>`) +
    `<g fill="none" stroke="${S}" stroke-width="2.5" opacity="0.7"><path d="M56 214 C90 228 150 228 184 214 M56 226 C90 240 150 240 184 226"/></g>`,
  // hoodie with drawstrings
  (c) => gw(shoulders(c) + `<path d="M82 210 C94 200 146 200 158 210 C150 222 90 222 82 210 Z" fill="${c}"/>`) +
    `<path d="M108 216 v16 M132 216 v16" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="108" cy="235" r="2.5" fill="${S}"/><circle cx="132" cy="235" r="2.5" fill="${S}"/>`,
  // basketball jersey with side stripes
  (c) => gw(shoulders(c)) +
    `<g stroke="#ffffff" stroke-width="5" opacity="0.85" fill="none"><path d="M64 212 L82 240 M176 212 L158 240"/></g><path d="M96 212 C106 224 134 224 144 212" fill="none" stroke="${S}" stroke-width="3"/>`,
  // fur-trim coat
  (c) => gw(shoulders(c)) +
    `<g fill="#f4efe6" stroke="${S}" stroke-width="3"><circle cx="63" cy="213" r="10"/><circle cx="81" cy="220" r="10"/><circle cx="100" cy="225" r="10"/><circle cx="120" cy="227" r="10"/><circle cx="140" cy="225" r="10"/><circle cx="159" cy="220" r="10"/><circle cx="177" cy="213" r="10"/></g>`,
  // tee with a gold crown graphic
  (c) => gw(shoulders(c)) +
    `<path d="M106 224 l5 -10 l7 7 l6 -11 l6 11 l7 -7 l5 10 l-2 9 l-32 0 Z" fill="${GOLD}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
];

// EARRING — gold and ice. Mostly none.
const EARRING = [
  () => '',
  () => '',
  // gold studs
  () => `<circle cx="55" cy="152" r="4" fill="${GOLD}" stroke="${S}" stroke-width="2"/><circle cx="185" cy="152" r="4" fill="${GOLD}" stroke="${S}" stroke-width="2"/>`,
  // gold hoops
  () => `<circle cx="55" cy="158" r="7" fill="none" stroke="${GOLD2}" stroke-width="3.5"/><circle cx="185" cy="158" r="7" fill="none" stroke="${GOLD2}" stroke-width="3.5"/>`,
  // diamond studs
  () => `<circle cx="55" cy="152" r="4" fill="#bfe8ff" stroke="${S}" stroke-width="2"/><circle cx="185" cy="152" r="4" fill="#bfe8ff" stroke="${S}" stroke-width="2"/>`,
];

// ACCESSORY — stage props by the shoulders. Takes (skin) for the ring hand.
const ACCESSORY = [
  () => '',
  () => '',
  // handheld mic
  () => `<g transform="rotate(26 164 186)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="156" y="154" width="16" height="20" rx="8" fill="#3a3a44"/><path d="M156 160 h16 M156 166 h16" fill="none" stroke-width="1.5"/><rect x="159" y="172" width="10" height="34" rx="4" fill="#22222c"/></g>`,
  // boombox hint in the corner
  () => `<g transform="translate(8 210)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="0" y="0" width="64" height="30" rx="5" fill="#33333d"/><circle cx="15" cy="15" r="9" fill="#555a66"/><circle cx="15" cy="15" r="4" fill="#15151c"/><circle cx="49" cy="15" r="9" fill="#555a66"/><circle cx="49" cy="15" r="4" fill="#15151c"/><rect x="27" y="6" width="10" height="7" rx="2" fill="#8a8a96"/><path d="M6 0 q4 -8 10 0" fill="none"/></g>`,
  // cartoonish fan of cash
  () => `<g transform="translate(46 208)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><g transform="rotate(-28)"><rect x="-17" y="-11" width="34" height="20" rx="2" fill="#7bc47f"/><ellipse cx="0" cy="-1" rx="6" ry="7" fill="#5aa860"/></g><g transform="rotate(-4)"><rect x="-17" y="-10" width="34" height="20" rx="2" fill="#8fd08f"/><ellipse cx="0" cy="0" rx="6" ry="7" fill="#5aa860"/></g><g transform="rotate(22)"><rect x="-17" y="-9" width="34" height="20" rx="2" fill="#7bc47f"/><ellipse cx="0" cy="1" rx="6" ry="7" fill="#5aa860"/></g></g>`,
  // vinyl record
  () => `<g transform="translate(196 204)" stroke="${S}" stroke-width="3"><circle cx="0" cy="0" r="24" fill="#15151c"/><circle cx="0" cy="0" r="16" fill="none" stroke="#3a3a4a" stroke-width="2"/><circle cx="0" cy="0" r="11" fill="none" stroke="#3a3a4a" stroke-width="2"/><circle cx="0" cy="0" r="7" fill="${GOLD}"/><circle cx="0" cy="0" r="2" fill="#15151c"/></g>`,
  // ring-bling fist by the shoulder (takes skin)
  (skin) => `<g transform="translate(188 212)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><ellipse cx="0" cy="0" rx="15" ry="13" fill="${skin}"/><path d="M-9 -4 q4 -3 8 0 M-1 -4 q4 -3 8 0" fill="none" stroke-width="2"/><rect x="-12" y="3" width="7" height="5" rx="1.5" fill="${GOLD}" stroke-width="2"/><rect x="-2" y="4" width="7" height="5" rx="1.5" fill="${GOLD}" stroke-width="2"/><rect x="8" y="3" width="6" height="5" rx="1.5" fill="${GOLD}" stroke-width="2"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, capColor: CAPC, cloth: CLOTH, hair: HAIR, hat: HAT, shades: SHADES, chain: CHAIN, eyes: EYES, brows: BROWS, nose: NOSE, mouth: MOUTH, beard: BEARD, collar: COLLAR, earring: EARRING, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const capc = p('capColor');
  const cloth = p('cloth');
  const bg = normColor(options.backgroundColor) || p('bg');
  // Headwear hides the crown hair; shades cover (suppress) the eyes.
  const hatFrag = p('hat')(capc);
  const shadesFrag = p('shades')();
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    neck(skin),
    ears(skin),
    head(skin),
    p('earring')(),
    p('collar')(cloth),
    p('chain')(),
    p('beard')(beardColor(hairc)),
    p('brows')(),
    shadesFrag ? '' : p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    shadesFrag,
    hatFrag ? '' : p('hair')(hairc),
    hatFrag,
    p('accessory')(skin),
  ];
  return svgDoc(options.size, layers);
}
