/*!
 * "drummer" — seed-composed 2D avatar style. Band drummers mid-set: sweaty
 * shags and mohawks, sweatbands, drumsticks crossed by the shoulder (or tucked
 * into the hair) and a kit's worth of props — hi-hat, snare, kick pedal,
 * cowbell. Every part is authored on the shared template (viewBox 0 0 240 240,
 * face at cx=120) so any hair + band + expression lines up. Expression-rich
 * (avataaars-grade mouths and eyes) — drum solos get intense. Add entries to
 * any array for more variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('drummer');
const S = '#20242c';
const W = 4;

const SKIN = ['#ffdbb4', '#f8d3b0', '#f1c27d', '#eab188', '#e0ac69', '#d29b68', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21', '#4a2e1c'];
const HAIRC = ['#1d1d21', '#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#b34a3a', '#caa14a', '#e6c878', '#e8e8e8', '#2e86de', '#8e44ad'];
// Stage backdrops — smoke grey, drum red, brass gold, deep purple, teal, amber.
const BG = ['#c3c9d1', '#adb5c0', '#9aa6b2', '#e0685c', '#ef8578', '#e6c15c', '#f0d68a', '#8f76cc', '#b39ddb', '#4fb8a8', '#8fd8c8', '#f2a65e', '#d9b8e6'];
// Sweatband / bandana colors.
const BANDC = ['#d64545', '#2b2b2b', '#f2f2f2', '#2e86de', '#e0a000', '#8e44ad', '#2ecc71'];
const SHIRTC = ['#33313a', '#7d848c', '#efeff1', '#c0483d', '#3a4a6b', '#6b7a4a', '#6d4a8e'];
const WOOD = '#d9a35f';
const WOODT = '#e8bd7f';
const BRASS = '#e8c96a';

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
const drop = (x, y, s = 1) =>
  `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -8 C-4.5 -1 -4.5 4 0 7 C4.5 4 4.5 -1 0 -8 Z" fill="#8fd4f2" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/></g>`;
// A drumstick centered at (x, y), rotated; tip bead at the top end.
const stick = (x, y, r, len = 76) =>
  `<g transform="translate(${x} ${y}) rotate(${r})"><rect x="-3.5" y="${-len / 2}" width="7" height="${len}" rx="3.5" fill="${WOOD}" stroke="${S}" stroke-width="2.5"/><circle cx="0" cy="${-len / 2}" r="4.5" fill="${WOODT}" stroke="${S}" stroke-width="2.5"/></g>`;

// HAIR — sweaty stage hair. Takes (c, b); only the bandana wrap uses b. The
// wrap is real headwear, so it follows the HAT RULE: one wide dome covering
// the whole crown (x52..188 where it meets the head), never a narrow cap.
const HAIR = [
  // sweaty shag — jagged strands over the forehead
  (c) => `<path d="M50 118 C50 64 82 40 120 40 C158 40 190 64 190 118 L182 110 L176 124 L168 106 L160 122 L152 102 L144 120 L136 100 L128 118 L120 98 L112 118 L104 100 L96 120 L88 102 L80 122 L72 106 L64 124 L58 110 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // curly mop
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="72" cy="78" r="24"/><circle cx="104" cy="60" r="26"/><circle cx="140" cy="60" r="26"/><circle cx="170" cy="80" r="22"/><path d="M56 110 C56 74 84 48 120 48 C156 48 186 74 186 110 C186 94 170 84 150 86 C150 70 90 70 90 86 C70 84 56 94 56 110 Z"/></g>`,
  // mohawk-lite — center spikes with faded sides
  (c) => `<path d="M58 116 C58 94 68 78 88 70 C85 86 86 102 90 114 C78 110 66 112 58 116 Z" fill="${c}" opacity="0.6"/><path d="M182 116 C182 94 172 78 152 70 C155 86 154 102 150 114 C162 110 174 112 182 116 Z" fill="${c}" opacity="0.6"/><path d="M96 90 L102 36 L110 72 L120 24 L130 72 L138 36 L144 90 C130 78 110 78 96 90 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // bandana wrap (index 3 — suppresses the separate sweatband)
  (c, b) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M52 102 C52 56 84 34 120 34 C156 34 188 56 188 102 L176 96 Q168 104 160 96 Q152 104 144 96 Q136 104 128 96 Q120 104 112 96 Q104 104 96 96 Q88 104 80 96 Q72 104 64 96 L52 102 Z" fill="${b}"/><path d="M186 94 L210 84 L202 98 L216 104 L196 110 Z" fill="${b}"/></g><g fill="#ffffff" opacity="0.5"><circle cx="92" cy="62" r="2.5"/><circle cx="120" cy="50" r="2.5"/><circle cx="148" cy="62" r="2.5"/><circle cx="120" cy="76" r="2.5"/></g>`,
  // buzz cut
  (c) => `<path d="M56 118 C56 72 84 46 120 46 C156 46 184 72 184 118 C184 104 172 92 150 92 C150 80 90 80 90 92 C68 92 56 104 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" opacity="0.9"/>`,
  // long metal mane — crown plus long side locks
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M48 120 C48 70 82 42 120 42 C158 42 192 70 192 120 C192 98 174 82 152 86 C152 66 88 66 88 86 C66 82 48 98 48 120 Z"/><path d="M50 108 C44 150 46 180 52 200 C60 190 62 176 66 158 C60 140 56 122 58 110 Z"/><path d="M190 108 C196 150 194 180 188 200 C180 190 178 176 174 158 C180 140 184 122 182 110 Z"/></g>`,
  // spiky punk
  (c) => `<path d="M54 118 C54 98 58 78 70 62 L76 42 L86 58 L94 32 L102 54 L112 26 L120 50 L128 26 L138 54 L146 32 L154 58 L164 42 L170 62 C182 78 186 98 186 118 C186 98 168 82 150 86 C150 70 90 70 90 86 C72 82 54 98 54 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // big afro
  (c) => `<circle cx="120" cy="70" r="58" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M62 118 C62 118 60 96 74 88 C110 84 130 84 166 88 C180 96 178 118 178 118 Z" fill="${c}"/>`,
  // mullet — business up front, party in the back
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M50 130 C46 172 52 196 60 202 L74 148 Z"/><path d="M190 130 C194 172 188 196 180 202 L166 148 Z"/><path d="M52 118 C52 66 84 42 120 42 C158 42 188 66 188 118 C188 96 170 80 150 84 C150 64 90 64 90 84 C70 80 52 96 52 118 Z"/></g>`,
];
// Hair index of the bandana wrap — it is headwear already, so hide the sweatband.
const WRAP = 3;

// HEADBAND — sweatband over the hairline (sits ON the hair). Takes (b).
const bandStrip = (b) =>
  `<path d="M52 92 C52 92 84 76 120 76 C156 76 188 92 188 92 L186 106 C186 106 156 92 120 92 C84 92 54 106 54 106 Z" fill="${b}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const HEADBAND = [
  () => '',
  () => '',
  (b) => bandStrip(b),
  // knotted at the side
  (b) => bandStrip(b) + `<path d="M184 96 L206 88 L200 100 L212 106 L194 110 Z" fill="${b}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // with a white racing stripe
  (b) => bandStrip(b) + `<path d="M56 98 C84 85 156 85 184 98" fill="none" stroke="#ffffff" stroke-width="3" opacity="0.85"/>`,
];

const BROWS = [
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // worried, uneven
  () => `<path d="M86 104 q12 6 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 106 q12 -4 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // angled rock-scowl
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
  // hearts — in love with the groove
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X — one fill too many
  () => xeye(98, 126) + xeye(142, 126),
  // crying — round eyes with blue tears
  () => eyeO(98) + eyeO(142) + tear(92) + tear(148),
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142),
  // squint-happy closed
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="97" cy="128" r="4.5" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="128" r="4.5" fill="${S}"/>`,
  // closed content arcs
  () => `<path d="M88 123 Q98 132 108 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 123 Q142 132 152 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side glance — watching the front row
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="5" fill="${S}"/>`,
  // shut tight >_< — nailing the blast beat (theme)
  () => `<path d="M107 117 L88 126 L107 135" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M133 117 L152 126 L133 135" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`,
];

const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M114 144 q6 5 12 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="114" cy="143" r="1.6" fill="${S}"/><circle cx="126" cy="143" r="1.6" fill="${S}"/>`,
];

// MOUTH — the full avataaars-grade set. Takes (skin) for the puffed-cheek
// chewing variant; the rest ignore it. Index 4 is vomit, 5 is scream.
const MOUTH = [
  // smile
  () => `<path d="M104 163 Q120 179 136 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big open laugh
  () => `<path d="M100 160 Q120 166 140 160 Q138 186 120 188 Q102 186 100 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#fff"/>`,
  // grimace — wide rectangle with a teeth grid
  () => `<rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // vomit — cartoonish light-green stream over the chin (index 4)
  () => `<path d="M103 158 Q120 150 137 158 Q137 172 120 176 Q103 172 103 158 Z" fill="#7a2233" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M109 165 C106 178 105 190 108 199 Q120 207 132 199 C135 190 134 178 131 165 Q120 172 109 165 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="186" rx="2.6" ry="3.4" fill="#7cc94e"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#7cc94e"/>` +
    `<circle cx="107" cy="205" r="3" fill="#a8e05f" stroke="${S}" stroke-width="2"/><circle cx="133" cy="203" r="2.6" fill="#a8e05f" stroke="${S}" stroke-width="2"/>`,
  // scream — huge dark open mouth, mid-solo (index 5)
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 174 132 184 Q120 190 108 184 Z" fill="#e5738a"/>`,
  // chewing gum — puffed cheeks and a wavy closed mouth (takes skin)
  (c) => `<circle cx="95" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="145" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="90" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/><ellipse cx="140" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/>`,
  // sad frown
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M104 167 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy line
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // biting the lip — deep in the pocket (theme)
  () => `<path d="M104 163 Q120 172 136 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M112 165 h16 v6 q-8 4 -16 0 Z" fill="#fff" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // whistling a fill (theme)
  () => `<ellipse cx="118" cy="168" rx="5.5" ry="7" fill="#4a1420" stroke="${S}" stroke-width="3.5"/><ellipse cx="141" cy="158" rx="4" ry="3" transform="rotate(-20 141 158)" fill="${S}"/><path d="M144.5 156.5 L144.5 143 L150 145" fill="none" stroke="${S}" stroke-width="2.5"/>`,
];

// SWEAT — flying drops of hard work. Mostly none.
const SWEAT = [
  () => '',
  () => '',
  // temple drops
  () => drop(74, 120) + drop(167, 116, 0.85),
  // flying off the right side
  () => drop(184, 92, 0.8) + drop(196, 74, 0.7) + drop(202, 102, 0.6),
  // brow drops
  () => drop(88, 98, 0.9) + drop(150, 96, 0.7),
];

// COLLAR — stage outfits. Takes (shirt, skin).
const shoulders = (c) => `<path d="M54 240 L56 206 C84 222 156 222 184 206 L186 240 Z" fill="${c}"/>`;
const COLLAR = [
  // band tee with a crew collar and a faded logo
  (sh) => gw(shoulders(sh) + `<path d="M98 206 Q120 220 142 206 L142 214 Q120 228 98 214 Z" fill="#00000035"/>`) +
    `<path d="M100 230 h40 M108 236 h24" stroke="#ffffff88" stroke-width="3" stroke-linecap="round"/>`,
  // tank top over bare shoulders
  (sh, skin) => gw(shoulders(skin) + `<path d="M86 240 L86 216 Q120 234 154 216 L154 240 Z" fill="${sh}"/><path d="M86 218 L72 207 M154 218 L168 207" fill="none"/>`),
  // open vest, bare chest
  (sh, skin) => gw(shoulders(skin) + `<path d="M56 206 L92 224 L92 240 L54 240 Z" fill="${sh}"/><path d="M184 206 L148 224 L148 240 L186 240 Z" fill="${sh}"/>`) +
    `<path d="M116 226 q4 -5 8 0 M110 236 q4 -5 8 0 M122 236 q4 -5 8 0" fill="none" stroke="#00000040" stroke-width="2.5" stroke-linecap="round"/>`,
  // tee with a towel around the neck
  (sh) => gw(shoulders(sh) + `<path d="M94 202 Q90 220 92 240 L114 240 Q114 222 112 206 Q102 210 94 202 Z" fill="#f2efe8"/><path d="M146 202 Q150 220 148 240 L126 240 Q126 222 128 206 Q138 210 146 202 Z" fill="#f2efe8"/>`) +
    `<path d="M96 232 h16 M128 232 h16" stroke="#d64545" stroke-width="2.5"/>`,
  // leather jacket with collar flaps and a zip
  () => gw(shoulders('#3a3a44') + `<path d="M98 206 L82 226 L100 232 Z" fill="#4a4a56"/><path d="M142 206 L158 226 L140 232 Z" fill="#4a4a56"/>`) +
    `<path d="M120 218 L120 240" stroke="#aab2be" stroke-width="3"/><circle cx="70" cy="216" r="2.2" fill="#aab2be"/><circle cx="170" cy="216" r="2.2" fill="#aab2be"/>`,
];

// STICKS — the signature drumsticks. Mostly present.
const STICKS = [
  () => '',
  // crossed by the right shoulder
  () => stick(182, 208, 34) + stick(182, 208, -34),
  // one tucked into the hair above the ear
  () => stick(196, 102, 58, 56),
  // one raised by the left shoulder
  () => stick(50, 204, -28),
  // a pair held together, right side
  () => stick(178, 212, 30) + stick(196, 204, 30),
  // crossed by the left shoulder
  () => stick(58, 208, 32) + stick(58, 208, -32),
];

// ACCESSORY — kit props at the edges. Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  // hi-hat edge, bottom left
  () => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><line x1="28" y1="240" x2="28" y2="198" stroke-width="4"/><ellipse cx="28" cy="208" rx="26" ry="6" fill="#d4b455"/><ellipse cx="28" cy="197" rx="27" ry="6" fill="${BRASS}"/><circle cx="28" cy="190" r="3.5" fill="#8f98a2"/></g>`,
  // snare rim, bottom right
  () => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M190 220 L190 240 L240 240 L240 214 Z" fill="#c8503c"/><ellipse cx="215" cy="216" rx="26" ry="7" fill="#f2efe8"/><path d="M198 226 l0 10 M214 228 l0 10 M230 224 l0 10" stroke="#5a2018" stroke-width="2.5"/></g>`,
  // kick pedal with a beater
  () => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><line x1="33" y1="212" x2="33" y2="184" stroke-width="3.5"/><circle cx="33" cy="177" r="8" fill="#efe9dc"/><path d="M18 240 L48 240 L40 212 L24 212 Z" fill="#8f98a2"/><path d="M24 212 L40 212" stroke-width="2"/></g>`,
  // flying music notes
  () => `<g fill="${S}"><g transform="translate(36 64) rotate(-8)"><ellipse cx="0" cy="8" rx="5.5" ry="4.2" transform="rotate(-18 0 8)"/><path d="M5 6.5 L5 -13 L13 -9.5" fill="none" stroke="${S}" stroke-width="2.8"/></g><g transform="translate(198 44)"><ellipse cx="0" cy="12" rx="5" ry="4"/><ellipse cx="17" cy="9" rx="5" ry="4"/><path d="M4.5 10.5 L4.5 -8 L21.5 -11 L21.5 7" fill="none" stroke="${S}" stroke-width="2.8"/></g><g transform="translate(212 130) scale(0.8) rotate(10)"><ellipse cx="0" cy="8" rx="5.5" ry="4.2" transform="rotate(-18 0 8)"/><path d="M5 6.5 L5 -13 L13 -9.5" fill="none" stroke="${S}" stroke-width="2.8"/></g></g>`,
  // more cowbell!
  () => `<g transform="translate(44 206) rotate(-10)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M-12 -16 L12 -16 L17 14 L-17 14 Z" fill="#c9a24b"/><path d="M-17 14 L17 14" stroke-width="3.5"/><path d="M-6 -16 Q0 -22 6 -16" fill="none" stroke-width="2.5"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, bandColor: BANDC, shirtColor: SHIRTC, hair: HAIR, headband: HEADBAND, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, sweat: SWEAT, collar: COLLAR, sticks: STICKS, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const bandc = p('bandColor');
  const shirtc = p('shirtColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const hi = idx(seed, 'hair', HAIR.length);
  // The bandana wrap is headwear on its own — it suppresses the sweatband.
  const bandFrag = hi === WRAP ? '' : p('headband')(bandc);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    neck(skin),
    ears(skin),
    head(skin),
    p('collar')(shirtc, skin),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    HAIR[hi](hairc, bandc),
    bandFrag,
    p('sweat')(),
    p('sticks')(),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
