/*!
 * "referee" — seed-composed 2D avatar style. Match officials with a flat,
 * bold-outline look: the signature black-and-white VERTICAL-STRIPED jersey
 * (several stripe widths, black crew / v-neck / polo-flap collars, plus
 * all-black kit variants), a whistle on a lanyard (replaced by the
 * whistle-in-mouth puffed-cheek expression when that mouth is drawn), an
 * optional black cap (single wide silhouette — suppresses crown hair), tidy
 * sport haircuts, and matchday props: a red or yellow card held up by a
 * fist, a stopwatch, the coin-flip coin and a vanishing-foam spray can.
 * Avataaars-grade expression sets — stern stares to full comic vomit.
 * Authored on the shared template (viewBox 0 0 240 240, face at cx=120) so
 * every combination fits. Add entries to any array for more variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('referee');
const S = '#111';
const W = 4;
const INK = '#23262b';   // jersey black
const CHALK = '#f4f4f4'; // jersey white

const SKIN = ['#ffdbb4', '#f8d3b0', '#f2c6a0', '#eab188', '#e8b98c', '#dca877', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21'];
const HAIRC = ['#151515', '#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#caa14a', '#e6c878', '#b0b0b0', '#e8e8e8'];
// Pitch greens, slate greys, chalk white-greys, amber and navy.
const BG = ['#3f9e4d', '#2f7a3d', '#7cc98a', '#5a6472', '#3d4451', '#8593a3', '#eef1f4', '#e3e7ec', '#dcd8cf', '#f5b942', '#ffb066', '#22335c', '#31456e'];

const neck = (skin) =>
  `<path d="M104 194 L104 214 Q120 222 136 214 L136 194 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// Jersey silhouette with a crew-neck notch (shared shoulder geometry).
const shoulders = (c) =>
  `<path d="M40 240 C42 216 60 206 92 203 L110 216 Q120 221 130 216 L148 203 C180 206 198 216 200 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const crew = (c) =>
  `<path d="M92 203 L110 216 Q120 221 130 216 L148 203" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`;
const stripeSet = (xs, w) =>
  xs.map(([x, y, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${INK}"/>`).join('');
// Medium / narrow / wide vertical stripes (centre stripes start below the crew notch).
const MED = stripeSet([[58, 217, 23], [85.5, 217, 23], [113.5, 226, 14], [141.5, 217, 23], [169, 217, 23]], 13);
const NARROW = stripeSet([[61.5, 217, 23], [79.5, 217, 23], [97.5, 217, 23], [115.5, 226, 14], [133.5, 217, 23], [151.5, 217, 23], [169.5, 217, 23]], 9);
const WIDE = stripeSet([[75, 217, 23], [111, 226, 14], [147, 217, 23]], 18);
const badge =
  `<path d="M84 215 h17 v10 q0 9 -8.5 11 q-8.5 -2 -8.5 -11 Z" fill="#f5c542" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
  `<circle cx="92.5" cy="224" r="3" fill="${S}"/>`;

// COLLAR — the signature striped jersey with black-collar variants.
const COLLAR = [
  // classic medium stripes, black crew
  () => shoulders(CHALK) + MED + crew(INK),
  // narrow pinstripes, black crew
  () => shoulders(CHALK) + NARROW + crew(INK),
  // wide stripes with a bold black v-neck
  () => shoulders(CHALK) + WIDE +
    `<path d="M96 204 L120 228 L144 204" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,
  // medium stripes with black polo collar flaps
  () => shoulders(CHALK) + MED +
    `<path d="M92 203 L110 216 L100 230 L82 213 Z" fill="${INK}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M148 203 L130 216 L140 230 L158 213 Z" fill="${INK}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // all-black kit, white crew, gold badge
  () => shoulders(INK) + crew(CHALK) + badge,
  // black kit with white cuffs and badge
  () => shoulders(INK) + crew(CHALK) +
    `<rect x="54" y="228" width="26" height="12" rx="5" fill="${CHALK}" stroke="${S}" stroke-width="3"/>` +
    `<rect x="160" y="228" width="26" height="12" rx="5" fill="${CHALK}" stroke="${S}" stroke-width="3"/>` + badge,
];

// WHISTLE — pea whistle on a lanyard at the chest. Always worn (signature);
// the render swaps it out when the whistle-in-mouth expression is drawn.
const whistleAt = (cord, body) =>
  `<path d="M100 206 L117 229 M140 206 L123 229" fill="none" stroke="${cord}" stroke-width="2.5"/>` +
  `<g transform="translate(119 231) rotate(-12)"><rect x="-14" y="-6" width="16" height="10" rx="3" fill="${body}" stroke="${S}" stroke-width="2.5"/><circle cx="7" cy="1" r="8.5" fill="${body}" stroke="${S}" stroke-width="2.5"/><circle cx="7" cy="1" r="2.4" fill="${S}"/></g>`;
const WHISTLE = [
  () => whistleAt('#111', '#c9ced6'),
  () => whistleAt('#d64545', '#2e3238'),
  () => whistleAt('#111', '#f5d76e'),
  () => whistleAt('#22335c', '#e8722a'),
];

// HAT — referee caps. One wide dome silhouette hugging the head (base spans
// x54..186 at y96, matching the head) with a side bill — never a narrow
// crown. Suppresses crown hair. Several none entries let haircuts show.
const capDome = (c) =>
  `<path d="M54 96 C54 60 88 42 120 42 C152 42 186 60 186 96 C150 84 90 84 54 96 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;
const capBill = (c) =>
  `<path d="M40 98 C64 88 96 86 120 86 L120 98 C96 98 66 100 46 108 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;
const capBtn = `<circle cx="120" cy="44" r="3.5" fill="${CHALK}" stroke="${S}" stroke-width="2"/>`;
const HAT = [
  () => '',
  () => '',
  () => '',
  // plain black cap
  () => capDome(INK) + capBill(INK) + capBtn,
  // black cap with white seam piping
  () => capDome(INK) + capBill(INK) +
    `<g fill="none" stroke="${CHALK}" stroke-width="2.5" opacity="0.85"><path d="M96 46 Q92 66 93 84 M144 46 Q148 66 147 84"/></g>` + capBtn,
  // navy cap
  () => capDome('#22335c') + capBill('#22335c') + capBtn,
];

// HAIR — tidy sport styles, shown only when there is no cap. Takes (c).
const HAIR = [
  // clean-shaven bald
  () => '',
  // buzz cut
  (c) => `<path d="M56 118 C56 72 84 46 120 46 C156 46 184 72 184 118 C184 104 172 92 150 92 C150 80 90 80 90 92 C68 92 56 104 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" opacity="0.9"/>`,
  // short crop swoop
  (c) => `<path d="M52 118 C52 66 82 40 120 40 C158 40 188 66 188 118 C188 96 170 78 150 82 C150 62 96 62 90 82 C70 78 52 96 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // neat side part
  (c) => `<path d="M52 120 C52 70 82 42 120 42 C160 42 188 70 188 116 C188 96 172 80 150 84 C150 64 118 62 108 74 C104 66 78 70 72 92 C60 96 52 106 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // fade with a shaved part line
  (c) => `<path d="M58 114 C58 74 86 48 120 48 C154 48 182 74 182 114 C182 102 170 92 150 92 C150 82 90 82 90 92 C70 92 58 102 58 114 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M100 52 Q96 68 98 84" stroke="#00000045" stroke-width="3" fill="none"/>`,
  // short curls
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M56 114 C56 74 84 50 120 50 C156 50 184 74 184 114 C184 100 170 90 150 92 C150 80 90 80 90 92 C70 90 56 100 56 114 Z"/><circle cx="78" cy="82" r="12"/><circle cx="98" cy="66" r="13"/><circle cx="120" cy="60" r="13"/><circle cx="142" cy="66" r="13"/><circle cx="162" cy="82" r="12"/></g>`,
  // slicked back with comb lines
  (c) => `<path d="M54 114 C54 64 84 40 120 40 C156 40 186 64 186 114 C186 96 170 82 150 84 C150 68 90 68 90 84 C70 82 54 96 54 114 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><g fill="none" stroke="#00000038" stroke-width="2.5"><path d="M84 58 Q120 44 156 58"/><path d="M72 72 Q120 54 168 72"/></g>`,
  // squared flat-top
  (c) => `<path d="M64 106 L64 54 L176 54 L176 106 C176 94 164 88 150 90 C150 78 90 78 90 90 C76 88 64 94 64 106 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // cornrows
  (c) => `<path d="M56 116 C56 72 84 46 120 46 C156 46 184 72 184 116 C184 100 170 88 150 90 C150 78 90 78 90 90 C70 88 56 100 56 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><g fill="none" stroke="${S}" stroke-width="2" opacity="0.55"><path d="M96 50 Q90 68 94 88"/><path d="M112 46 Q108 66 111 86"/><path d="M128 46 Q126 66 129 86"/><path d="M144 50 Q142 68 146 88"/><path d="M80 58 Q74 74 78 92"/><path d="M160 58 Q158 74 162 92"/></g>`,
  // tidy scalloped fringe
  (c) => `<path d="M52 116 C52 66 84 42 120 42 C156 42 188 66 188 116 C188 116 180 118 172 112 C170 118 160 120 156 112 C154 118 144 120 140 112 C138 118 128 120 124 112 C122 118 112 120 108 112 C106 118 96 120 92 112 C90 118 80 120 76 112 C72 118 60 118 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

const BROWS = [
  // stern scowl, angled in
  () => `<path d="M86 100 l24 8" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><path d="M154 100 l-24 8" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`,
  // flat authority
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thick and bold
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6.5" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6.5" stroke-linecap="round"/>`,
  // raised / surprised
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // worried
  () => `<path d="M86 108 l24 -7" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M154 108 l-24 -7" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // one raised, skeptical — that was never a dive
  () => `<path d="M84 98 q13 -8 26 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h26" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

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

// EYES — avataaars-grade expression set.
const EYES = [
  // round open
  () => eyeO(98) + eyeO(142),
  // hearts — loves the beautiful game
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X — caught in the collision
  () => xeye(98, 126) + xeye(142, 126),
  // crying — the abuse from the terraces
  () => eyeO(98) + eyeO(142) + tear(92) + tear(148),
  // wink — play on, advantage
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142),
  // squint-happy
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide — straight red, no question
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="128" r="4.5" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="128" r="4.5" fill="${S}"/>`,
  // closed content
  () => `<path d="M88 123 Q98 132 108 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 123 Q142 132 152 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side glance — watching the linesman's flag
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="5" fill="${S}"/>`,
  // stern narrowed stare — I saw exactly what you did (theme)
  () => `<path d="M85 120 h26" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><circle cx="98" cy="127" r="4.5" fill="${S}"/><path d="M129 120 h26" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><circle cx="142" cy="127" r="4.5" fill="${S}"/>`,
];

const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M114 144 q6 5 12 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="114" cy="143" r="1.6" fill="${S}"/><circle cx="126" cy="143" r="1.6" fill="${S}"/>`,
];

// MOUTH — full avataaars-grade set, y≈150..206. Takes (skin) — the chewing
// and whistle variants use it for puffed cheeks. Index 10 is the signature
// WHISTLE-IN-MOUTH (the chest whistle is hidden while it is drawn).
const MOUTH = [
  // smile
  () => `<path d="M104 163 Q120 179 136 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big open laugh
  () => `<path d="M102 160 Q120 168 138 160 Q136 186 120 188 Q104 186 102 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M105 162 Q120 168 135 162 L135 168 Q120 172 105 168 Z" fill="#fff"/><ellipse cx="120" cy="181" rx="7" ry="4.5" fill="#e5738a"/>`,
  // serious flat line
  () => `<path d="M104 167 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sad frown
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // grimace — teeth grid, bracing for the pile-on
  () => `<g stroke="${S}"><rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke-width="3.5"/><path d="M96 167 h48" stroke-width="2"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke-width="2"/></g>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // scream-open — abandoning the match
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 157 Q120 151 136 157 L135 163 Q120 158 105 163 Z" fill="#fff"/><path d="M108 184 Q120 175 132 184 Q120 190 108 184 Z" fill="#e5738a"/>`,
  // vomit — cartoonish light-green stream with drips over the chin
  () => `<path d="M103 158 Q120 151 137 158 Q137 171 120 175 Q103 171 103 158 Z" fill="#7a2233" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M108 164 C104 178 103 190 107 199 Q120 206 133 199 C137 190 136 178 132 164 Q120 171 108 164 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="185" rx="2.6" ry="3.2" fill="#7cc94e"/><ellipse cx="126" cy="191" rx="2.4" ry="3" fill="#7cc94e"/>` +
    `<circle cx="104" cy="203" r="3" fill="#a8e05f" stroke="${S}" stroke-width="2"/><circle cx="135" cy="202" r="2.6" fill="#a8e05f" stroke="${S}" stroke-width="2"/>`,
  // eating / chewing — half-time sandwich, cheek bulge and crumbs
  (skin) => `<circle cx="147" cy="163" r="11" fill="${skin}" stroke="${S}" stroke-width="3.5"/><path d="M103 169 q9 6 17 1 q9 5 17 -3" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="99" cy="180" r="1.8" fill="#d9a066"/><circle cx="141" cy="182" r="1.8" fill="#d9a066"/>`,
  // disbelief wavy — you cannot be serious
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // WHISTLE-IN-MOUTH with puffed cheeks — PEEP! (theme, index 10)
  (skin) => `<circle cx="94" cy="163" r="12" fill="${skin}" stroke="${S}" stroke-width="3.5"/><circle cx="146" cy="163" r="12" fill="${skin}" stroke="${S}" stroke-width="3.5"/>` +
    `<ellipse cx="117" cy="167" rx="7" ry="6" fill="#7a2233" stroke="${S}" stroke-width="3"/>` +
    `<g transform="translate(133 170) rotate(-10)"><rect x="-12" y="-5" width="13" height="9" rx="2.5" fill="#c9ced6" stroke="${S}" stroke-width="2.5"/><circle cx="8" cy="2" r="8" fill="#c9ced6" stroke="${S}" stroke-width="2.5"/><circle cx="8" cy="2" r="2.2" fill="${S}"/></g>` +
    `<g stroke="${S}" stroke-width="2.5" stroke-linecap="round" fill="none"><path d="M152 152 l8 -6 M157 164 l10 -2 M154 176 l9 4"/></g>`,
  // angry shout with a top row of teeth — calling the foul (theme)
  () => `<path d="M102 158 L138 158 Q140 178 120 182 Q100 178 102 158 Z" fill="#5b1f2b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 159 h32 l-1 6 q-15 4 -30 0 Z" fill="#fff"/>`,
];

// ACCESSORY — matchday props. Takes (skin) for the card-holding fist.
const card = (skin, fill) =>
  `<g transform="translate(206 166)"><rect x="-11" y="-28" width="24" height="32" rx="3" fill="${fill}" stroke="${S}" stroke-width="3" transform="rotate(8)"/>` +
  `<circle cx="0" cy="14" r="10" fill="${skin}" stroke="${S}" stroke-width="3.5"/><path d="M-6 11 h12 M-6 16 h11" stroke="${S}" stroke-width="2" fill="none"/></g>`;
const ACCESSORY = [
  () => '',
  () => '',
  // RED card held up by a fist!
  (skin) => card(skin, '#e03131'),
  // YELLOW card held up
  (skin) => card(skin, '#f5c542'),
  // stopwatch — checking added time
  () => `<g transform="translate(44 200)"><rect x="-5" y="-31" width="10" height="9" rx="2.5" fill="#c9ced6" stroke="${S}" stroke-width="2.5"/><path d="M-14 -22 l7 6 M14 -22 l-7 6" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><circle r="21" fill="#e8e8e8" stroke="${S}" stroke-width="3.5"/><circle r="15" fill="#fff" stroke="${S}" stroke-width="2.5"/><path d="M0 1 L0 -10 M0 1 L7 5" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><circle r="2.2" fill="${S}"/></g>`,
  // the coin flip
  () => `<g transform="translate(196 190)"><path d="M-16 -24 q16 -12 32 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-dasharray="1 6" stroke-linecap="round"/><circle r="15" fill="#f5d76e" stroke="${S}" stroke-width="3"/><circle r="9.5" fill="none" stroke="#c9a24b" stroke-width="2"/><path d="M0 -6.5 l1.9 3.9 4.3 0.6 -3.1 3 0.7 4.3 -3.8 -2 -3.8 2 0.7 -4.3 -3.1 -3 4.3 -0.6 Z" fill="#c9a24b"/></g>`,
  // vanishing-foam spray can
  () => `<g transform="translate(44 206)"><rect x="-11" y="-26" width="22" height="44" rx="6" fill="#f4f4f4" stroke="${S}" stroke-width="3"/><rect x="-11" y="-8" width="22" height="12" fill="#2e86de"/><rect x="-11" y="-26" width="22" height="44" rx="6" fill="none" stroke="${S}" stroke-width="3"/><rect x="-5.5" y="-34" width="11" height="9" rx="2.5" fill="#d0d4da" stroke="${S}" stroke-width="2.5"/><rect x="-2.5" y="-40" width="6" height="7" rx="2" fill="${S}"/><g fill="#fff" stroke="${S}" stroke-width="2"><circle cx="13" cy="-38" r="4"/><circle cx="21" cy="-33" r="3"/><circle cx="10" cy="-45" r="3"/></g></g>`,
];

// The whistle-in-mouth expression replaces the chest whistle.
const WHISTLE_MOUTH = 10;

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, collar: COLLAR, whistle: WHISTLE, hat: HAT, hair: HAIR, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, accessory: ACCESSORY };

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
  const mouthI = idx(seed, 'mouth', MOUTH.length);
  // The cap hides the crown hair so no style pokes through it.
  const hatFrag = p('hat')();
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    neck(skin),
    p('collar')(),
    mouthI === WHISTLE_MOUTH ? '' : p('whistle')(),
    ears(skin),
    head(skin),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    MOUTH[mouthI](skin),
    hatFrag ? '' : p('hair')(hairc),
    hatFrag,
    p('accessory')(skin),
  ];
  return svgDoc(options.size, layers);
}
