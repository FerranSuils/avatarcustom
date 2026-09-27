/*!
 * "cheerleader" — seed-composed 2D avatar style. Peppy cheerleaders: two
 * pom-poms flanking the shoulders in coordinated team-color combos, a high
 * ponytail (or pigtails / bun / bob…) with a big bow or scrunchie, and a
 * chevron cheer uniform. All parts are authored on the shared template
 * (viewBox 0 0 240 240, face at cx=120) so every combination fits.
 * Expression-rich (avataaars-grade mouths and eyes) — chant screams,
 * heart eyes and dizzy X-X after one flip too many. Add entries to any
 * array for more variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('cheerleader');
const S = '#2a1e24';
const W = 4;

const SKIN = ['#ffdbb4', '#f8d3b0', '#f1c27d', '#eab188', '#e0ac69', '#d29b68', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21', '#4a2e1c'];
const HAIRC = ['#2b2b2b', '#4a3222', '#6f4e37', '#a85a2a', '#caa14a', '#e6c878', '#f2dd9b', '#b34a3a', '#d76fb0', '#9b59b6', '#5b6cc4'];
// Gym gold, team red / blue / purple and mint backdrops.
const BG = ['#f5c542', '#e8a91c', '#ffd97a', '#fde68a', '#d63031', '#e05263', '#2e6fd6', '#5b8bd0', '#7d3ac1', '#9b59b6', '#9ff0d2', '#c9f3e0', '#dbeafe'];
// Team color combos [primary, secondary] — poms, uniform and bows all match.
const TEAM = [
  ['#d63031', '#ffffff'],
  ['#1f5fd6', '#f5c542'],
  ['#7d3ac1', '#d7dbe4'],
  ['#1f9d55', '#ffffff'],
  ['#e2762d', '#ffffff'],
  ['#14285e', '#e0525e'],
];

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
const star = (cx, cy, s, f) =>
  `<path transform="translate(${cx} ${cy}) scale(${s})" d="M0 -10 L2.6 -3.6 L9.5 -3.1 L4.3 1.4 L5.9 8.1 L0 4.5 L-5.9 8.1 L-4.3 1.4 L-9.5 -3.1 L-2.6 -3.6 Z" fill="${f}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;
// A hair bow in team colors (sits ON the hair — accessory, not headwear).
const bow = (cx, cy, a, b, s = 1) =>
  `<g transform="translate(${cx} ${cy}) scale(${s})" stroke="${S}" stroke-width="3" stroke-linejoin="round">` +
  `<path d="M-2 0 L-19 -10 Q-24 0 -19 10 Z" fill="${a}"/><path d="M2 0 L19 -10 Q24 0 19 10 Z" fill="${a}"/>` +
  `<circle cx="0" cy="0" r="5" fill="${b}"/></g>`;
// A fluffy two-tone pom-pom.
const pom = (cx, cy, a, b) =>
  `<g transform="translate(${cx} ${cy})">` +
  `<g stroke="${b}" stroke-width="3.5" stroke-linecap="round" fill="none"><path d="M-26 -10 l-8 -5 M-17 -22 l-6 -8 M-3 -28 l-1 -9 M11 -25 l5 -8 M22 -16 l8 -6 M28 -3 l9 -2"/></g>` +
  `<circle cx="0" cy="0" r="25" fill="${a}" stroke="${S}" stroke-width="4"/>` +
  `<g fill="${b}"><circle cx="-10" cy="-7" r="7"/><circle cx="9" cy="-10" r="6"/><circle cx="3" cy="10" r="7"/><circle cx="-13" cy="9" r="5"/><circle cx="14" cy="3" r="4.5"/></g>` +
  `<g fill="none" stroke="${S}" stroke-width="1.5" opacity="0.3"><path d="M-15 -13 L10 12 M-16 8 L12 -11 M0 -17 L0 17"/></g>` +
  `</g>`;

const crown = (c) =>
  `<path d="M52 118 C52 66 82 40 120 40 C158 40 188 66 188 118 C188 96 170 78 150 82 C150 62 96 62 90 82 C70 78 52 96 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;

// HAIR — always shown (no headwear in this style). Takes (c, teamA, teamB)
// so bows and scrunchies stay in team colors. The high ponytail + big bow
// is the signature look.
const HAIR = [
  // high ponytail swinging right, with a big bow
  (c, a, b) => crown(c) +
    `<path d="M128 44 C154 20 184 30 186 62 C188 92 176 116 162 126 C172 100 172 72 156 58 C146 48 136 48 128 44 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    bow(130, 42, a, b, 1.2),
  // high ponytail swinging left, with a scrunchie
  (c, a, b) => crown(c) +
    `<path d="M112 44 C86 20 56 30 54 62 C52 92 64 116 78 126 C68 100 68 72 84 58 C94 48 104 48 112 44 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<ellipse cx="110" cy="42" rx="9" ry="6" fill="${a}" stroke="${S}" stroke-width="3"/><ellipse cx="110" cy="42" rx="4" ry="2.5" fill="${b}"/>`,
  // pigtails with two bows
  (c, a, b) => `<circle cx="52" cy="128" r="22" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="188" cy="128" r="22" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M44 144 C40 168 44 186 52 196 C58 184 58 164 60 148 Z" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M196 144 C200 168 196 186 188 196 C182 184 182 164 180 148 Z" fill="${c}" stroke="${S}" stroke-width="3.5"/>` +
    crown(c) + bow(52, 112, a, b, 0.9) + bow(188, 112, a, b, 0.9),
  // high bun with a scrunchie
  (c, a, b) => `<circle cx="120" cy="28" r="16" fill="${c}" stroke="${S}" stroke-width="${W}"/>` + crown(c) +
    `<ellipse cx="120" cy="44" rx="11" ry="6.5" fill="${a}" stroke="${S}" stroke-width="3"/><ellipse cx="120" cy="44" rx="5" ry="2.8" fill="${b}"/>`,
  // short bob with a headband bow
  (c, a, b) => `<path d="M44 150 C40 90 78 40 120 40 C162 40 200 90 196 150 C196 120 182 92 168 92 C168 66 72 66 72 92 C58 92 44 120 44 150 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M50 130 C46 172 52 196 60 202 L74 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M190 130 C194 172 188 196 180 202 L166 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M58 88 C80 68 160 68 182 88 L179 99 C158 80 82 80 61 99 Z" fill="${a}" stroke="${S}" stroke-width="3"/>` +
    bow(166, 84, a, b, 0.85),
  // long straight with side locks and a small bow
  (c, a, b) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M48 120 C48 70 82 42 120 42 C158 42 192 70 192 120 C192 98 174 82 152 86 C152 66 88 66 88 86 C66 82 48 98 48 120 Z"/><path d="M50 108 C44 150 46 180 52 200 C60 190 62 176 66 158 C60 140 56 122 58 110 Z"/><path d="M190 108 C196 150 194 180 188 200 C180 190 178 176 174 158 C180 140 184 122 182 110 Z"/></g>` +
    bow(58, 106, a, b, 0.8),
  // braided side ponytail with a bow
  (c, a, b) => crown(c) +
    `<g fill="${c}" stroke="${S}" stroke-width="3.5"><circle cx="184" cy="112" r="11"/><circle cx="192" cy="132" r="10"/><circle cx="186" cy="152" r="9.5"/><circle cx="193" cy="171" r="9"/><circle cx="187" cy="189" r="8"/></g>` +
    bow(182, 98, a, b, 0.9),
  // curly high puff with a scrunchie band
  (c, a, b) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="104" cy="26" r="14"/><circle cx="124" cy="20" r="15"/><circle cx="140" cy="30" r="13"/><circle cx="120" cy="34" r="16"/></g>` + crown(c) +
    `<path d="M100 46 Q120 36 140 46 L136 56 Q120 48 104 56 Z" fill="${a}" stroke="${S}" stroke-width="3"/>`,
  // curly mop with a headband and mini bow
  (c, a, b) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="72" cy="78" r="24"/><circle cx="104" cy="60" r="26"/><circle cx="140" cy="60" r="26"/><circle cx="170" cy="80" r="22"/><path d="M56 110 C56 74 84 48 120 48 C156 48 186 74 186 110 C186 94 170 84 150 86 C150 70 90 70 90 86 C70 84 56 94 56 110 Z"/></g>` +
    `<path d="M60 92 C84 74 156 74 180 92 L177 102 C154 84 86 84 63 102 Z" fill="${a}" stroke="${S}" stroke-width="3"/>` + bow(74, 88, a, b, 0.7),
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
  // thin arched
  () => `<path d="M87 105 q11 -6 22 -1" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M131 104 q11 -5 22 1" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
];

// EYES — avataaars-grade expression set. cy≈126, left cx≈98, right cx≈142.
const EYES = [
  // round open
  () => eyeO(98) + eyeO(142),
  // hearts — loves this team
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X — one backflip too many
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
  // gold star-struck — spirit award (theme)
  () => star(98, 126, 0.95, '#f5c542') + star(142, 126, 0.95, '#f5c542'),
];

const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M114 144 q6 5 12 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="114" cy="143" r="1.6" fill="${S}"/><circle cx="126" cy="143" r="1.6" fill="${S}"/>`,
];

// MOUTH — full avataaars-grade set. Takes (skin) for the chewing variant;
// the rest ignore it. Index 2 is the signature chant shout.
const MOUTH = [
  // smile
  () => `<path d="M104 163 Q120 179 136 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big open laugh
  () => `<path d="M100 160 Q120 166 140 160 Q138 186 120 188 Q102 186 100 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#fff"/>`,
  // CHANT SHOUT — "GO team GO!" with effort lines (theme)
  () => `<path d="M100 156 Q120 148 140 156 Q148 178 120 192 Q92 178 100 156 Z" fill="#7a1a2e" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M102 158 q18 5 36 0 l-3 8 q-15 4 -30 0 Z" fill="#fff"/><ellipse cx="120" cy="183" rx="8" ry="4.5" fill="#e5738a"/><g stroke="${S}" stroke-width="3" stroke-linecap="round"><path d="M150 154 l12 -7 M154 166 l14 -1 M150 176 l12 6"/></g>`,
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
  // pep smile with dimples (theme)
  () => `<path d="M102 163 Q120 181 138 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="165" r="2.2" fill="${S}"/><circle cx="142" cy="165" r="2.2" fill="${S}"/>`,
];

// BLUSH — rosy game-day cheeks. One none.
const BLUSH = [
  () => '',
  () => `<ellipse cx="82" cy="150" rx="9" ry="5" fill="#ff9aa2" opacity="0.6"/><ellipse cx="158" cy="150" rx="9" ry="5" fill="#ff9aa2" opacity="0.6"/>`,
  () => `<circle cx="80" cy="152" r="8" fill="#ff8fa3" opacity="0.55"/><circle cx="160" cy="152" r="8" fill="#ff8fa3" opacity="0.55"/><circle cx="77" cy="149" r="2.5" fill="#fff" opacity="0.6"/><circle cx="157" cy="149" r="2.5" fill="#fff" opacity="0.6"/>`,
  () => `<ellipse cx="82" cy="151" rx="11" ry="6" fill="#ff8a96" opacity="0.65"/><ellipse cx="158" cy="151" rx="11" ry="6" fill="#ff8a96" opacity="0.65"/>`,
];

// FRECKLES — optional.
const FRECKLES = [
  () => '',
  () => '',
  () => `<g fill="#8d5524" opacity="0.5">${[[100, 150], [108, 154], [92, 154], [140, 150], [132, 154], [148, 154]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2"/>`).join('')}</g>`,
];

// COLLAR — the cheer uniform. Takes (teamA, teamB). Always present.
const shoulders = (c) => `<path d="M54 240 L56 206 C84 222 156 222 184 206 L186 240 Z" fill="${c}"/>`;
const COLLAR = [
  // V-stripe chevron top
  (a, b) => gw(shoulders(a) + `<path d="M92 206 L120 234 L148 206 L138 201 L120 220 L102 201 Z" fill="${b}"/>`),
  // top with a star badge (a generic star, not a letter)
  (a, b) => gw(shoulders(a) + `<path d="M96 208 C104 218 136 218 144 208 L148 214 C138 226 102 226 92 214 Z" fill="${b}"/>`) + star(120, 231, 0.9, b),
  // shell top with double shoulder stripes
  (a, b) => gw(shoulders(a)) + `<g stroke="${b}" stroke-width="5" fill="none"><path d="M60 214 L82 240 M70 209 L94 240 M180 214 L158 240 M170 209 L146 240"/></g>`,
  // sleeveless with a trim neckband
  (a, b) => gw(shoulders(a) + `<path d="M98 206 C106 220 134 220 142 206 L148 212 C138 228 102 228 92 212 Z" fill="${b}"/>`),
  // zig-zag chevron hem
  (a, b) => gw(shoulders(b) + `<path d="M56 226 L74 214 L92 226 L110 214 L128 226 L146 214 L164 226 L182 214 L186 240 L54 240 Z" fill="${a}"/>`),
];

// POM-POMS — the signature: two fluffy team-color poms flanking the
// shoulders. Always present.
const POMPOMS = [
  // classic, both mid-height
  (a, b) => pom(46, 204, a, b) + pom(194, 204, a, b),
  // both raised high — V for victory
  (a, b) => pom(42, 170, a, b) + pom(198, 170, a, b),
  // one up, one down
  (a, b) => pom(42, 172, a, b) + pom(196, 212, a, b),
  // inverted colors
  (a, b) => pom(46, 206, b, a) + pom(194, 206, b, a),
  // mid poms with gold sparkle stars
  (a, b) => pom(44, 202, a, b) + pom(196, 202, a, b) + star(24, 160, 0.7, '#f5c542') + star(216, 158, 0.6, '#f5c542'),
];

// ACCESSORY — spirit props. Takes (teamA, teamB). Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  // megaphone by the shoulder
  (a, b) => `<g transform="translate(190 196) rotate(-18)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M-16 -7 L14 -20 L14 20 L-16 7 Z" fill="${a}"/><rect x="-24" y="-8" width="9" height="16" rx="4" fill="${b}"/><path d="M14 -20 L20 -22 L20 22 L14 20 Z" fill="${b}"/><path d="M-2 14 q4 10 12 10" fill="none"/></g>`,
  // foam finger — number one!
  (a, b) => `<g transform="translate(44 202) rotate(-8)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M-14 24 L-14 -8 Q-14 -14 -8 -14 L-2 -14 L-2 -30 Q-2 -36 4 -36 Q10 -36 10 -30 L10 -14 Q16 -14 16 -8 L16 24 Z" fill="${a}"/><path d="M-2 -14 L10 -14" fill="none" stroke-width="2"/></g>` + star(44, 208, 0.55, b),
  // star confetti burst
  (a, b) => star(28, 36, 0.7, a) + star(208, 44, 0.6, b) + star(64, 18, 0.5, b) + star(176, 20, 0.55, a) +
    `<circle cx="40" cy="66" r="3" fill="${b}"/><circle cx="200" cy="72" r="3" fill="${a}"/><circle cx="120" cy="12" r="3" fill="${a}"/>`,
  // coach's whistle on a lanyard
  () => `<path d="M104 210 C112 218 128 218 136 210 L142 224" fill="none" stroke="#555560" stroke-width="2.5"/><g transform="translate(146 228) rotate(-15)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-11" y="-8" width="22" height="14" rx="7" fill="#e8b02e"/><path d="M-11 -2 L-20 4 L-12 8 Z" fill="#e8b02e"/><circle cx="3" cy="-1" r="2.5" fill="${S}"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, team: TEAM, hair: HAIR, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, blush: BLUSH, freckles: FRECKLES, collar: COLLAR, pompoms: POMPOMS, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const [tp, ts] = p('team');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    neck(skin),
    ears(skin),
    head(skin),
    p('collar')(tp, ts),
    p('blush')(),
    p('freckles')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    p('hair')(hairc, tp, ts),
    p('pompoms')(tp, ts),
    p('accessory')(tp, ts),
  ];
  return svgDoc(options.size, layers);
}
