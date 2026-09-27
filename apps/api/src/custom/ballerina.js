/*!
 * "ballerina" — seed-composed 2D avatar style. Ballet dancers with sleek buns
 * (high, low, braided-crown, with a built-in tiara…), delicate tiaras and
 * ribbons, leotard / tutu-strap collars, and stage-door props — pointe shoes,
 * a thrown rose, sparkles, a swan feather. Every part is authored on the
 * shared template (viewBox 0 0 240 240, face at cx=120) so any bun + tiara +
 * expression lines up. Expression-rich (avataaars-grade mouths and eyes) —
 * pirouettes make you dizzy. Add entries to any array for more variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('ballerina');
const S = '#332a3a';
const W = 4;

const SKIN = ['#ffdbb4', '#f8d3b0', '#f1c27d', '#eab188', '#e0ac69', '#d29b68', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21', '#4a2e1c'];
const HAIRC = ['#241f26', '#3a2d28', '#4a3222', '#6f4e37', '#8a5a2e', '#a85a2a', '#b34a3a', '#caa14a', '#e6c878', '#f0dcae', '#d76fb0', '#ece8e2'];
// Stage backdrops — blush, lilac, powder blue, ivory, dusk rose, soft mint.
const BG = ['#f8dce4', '#f3cdd6', '#e8d7f0', '#ddd2f2', '#d6e4f6', '#c9dcf2', '#f6f1e6', '#f2e9da', '#e8c4cc', '#dcbec8', '#e3f0e8', '#f5e8f0', '#efe6f6'];
// Leotard / cardigan colors — blush, lavender, mint, white, black, powder blue.
const OUTFITC = ['#f3c6ce', '#e8aebc', '#c8b6e8', '#bfe3d0', '#f7f4ef', '#37303e', '#b8d2ec'];
// Ribbon / bow accents.
const ACCENTC = ['#e0a4b4', '#c9a24b', '#9fb8dc', '#b48ead', '#7fc4ae', '#d64f6e'];
const GOLD = '#e8c06a';
const PEARL = '#f8f3e8';

const neck = (skin) =>
  `<path d="M106 192 L106 214 Q120 222 134 214 L134 192 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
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
const lashes = (x, d) =>
  `<path d="M${x + d * 11} 118 l${d * 6} -4 M${x + d * 13} 123 l${d * 7} -2" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`;

// Bun / crown building blocks — the signature sleek ballet hair.
const bun = (cx, cy, r, c) =>
  `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
  `<path d="M${cx - r + 5} ${cy + 4} Q${cx} ${cy - r + 3} ${cx + r - 5} ${cy + 4}" fill="none" stroke="${S}" stroke-width="2" opacity="0.35"/>`;
const crown = (c) =>
  `<path d="M54 118 C54 68 84 44 120 44 C156 44 184 68 184 118 C184 98 168 84 150 86 C150 70 90 70 90 86 C72 84 54 98 54 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;
const crownSide = (c) =>
  `<path d="M52 120 C52 70 82 42 120 42 C160 42 188 70 188 116 C188 96 172 80 150 84 C150 64 118 62 108 74 C104 66 78 70 72 92 C60 96 52 106 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;
const wavesBack = (c) =>
  `<path d="M46 118 C36 150 36 178 46 204 C52 196 58 196 64 204 C72 194 80 194 86 206 C98 198 108 200 120 200 C132 200 142 198 154 206 C160 194 168 194 176 204 C182 196 188 196 194 204 C204 178 204 150 194 118 C194 94 176 76 154 80 C154 60 86 60 86 80 C64 76 46 94 46 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const frontPart = (c) =>
  `<path d="M50 120 C50 66 84 42 120 42 C156 42 190 66 190 120 C190 98 172 82 150 86 C150 64 120 60 120 60 C120 60 90 64 90 86 C68 82 50 98 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<path d="M120 60 C112 76 104 84 92 88 M120 60 C128 76 136 84 148 88" fill="none" stroke="${S}" stroke-width="2" opacity="0.35"/>`;

// HAIR — back + front are indexed by the SAME 'hair' pick (mermaid technique)
// so a low bun or loose waves behind the head always match the crown in front.
const HAIR_BACK = [
  // 0 high bun
  () => '',
  // 1 low side bun peeking from behind the jaw
  (c) => `<circle cx="56" cy="182" r="18" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M44 178 Q48 170 56 168" fill="none" stroke="${S}" stroke-width="2" opacity="0.35"/>`,
  // 2 braided crown
  () => '',
  // 3 bun with a built-in tiara
  () => '',
  // 4 twin buns
  () => '',
  // 5 rehearsal bun with wisps
  () => '',
  // 6 loose waves
  (c) => wavesBack(c),
  // 7 half-up waves
  (c) => wavesBack(c),
  // 8 side ponytail over the right shoulder
  (c) => `<path d="M178 118 C198 148 204 184 192 216 C184 206 174 206 166 214 C172 186 170 152 160 132 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M184 150 Q190 172 186 196" fill="none" stroke="${S}" stroke-width="2" opacity="0.3"/>`,
];

const HAIR_FRONT = [
  // 0 classic high bun
  (c) => bun(120, 34, 18, c) + crown(c) + `<path d="M120 46 L120 64" stroke="${S}" stroke-width="2" opacity="0.35"/>`,
  // 1 sleek side part (low bun behind)
  (c) => crownSide(c),
  // 2 braided crown — a chain of braid bumps along the hairline
  (c) => crown(c) + `<g fill="${c}" stroke="${S}" stroke-width="2.5"><ellipse cx="74" cy="98" rx="9" ry="6.5" transform="rotate(-55 74 98)"/><ellipse cx="86" cy="79" rx="9" ry="6.5" transform="rotate(-38 86 79)"/><ellipse cx="102" cy="67" rx="9" ry="6.5" transform="rotate(-20 102 67)"/><ellipse cx="120" cy="62" rx="9" ry="6.5"/><ellipse cx="138" cy="67" rx="9" ry="6.5" transform="rotate(20 138 67)"/><ellipse cx="154" cy="79" rx="9" ry="6.5" transform="rotate(38 154 79)"/><ellipse cx="166" cy="98" rx="9" ry="6.5" transform="rotate(55 166 98)"/></g>`,
  // 3 bun with a built-in tiara (index 3 — suppresses the headpiece)
  (c) => bun(120, 34, 18, c) + crown(c) +
    `<path d="M96 64 Q120 50 144 64 L142 72 Q120 60 98 72 Z" fill="${GOLD}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<path d="M104 60 L100 44 M120 54 L120 36 M136 60 L140 44" stroke="${GOLD}" stroke-width="5" stroke-linecap="round"/>` +
    `<circle cx="100" cy="40" r="3.5" fill="#e8f4fb" stroke="${S}" stroke-width="1.5"/><circle cx="120" cy="32" r="4.5" fill="#e8f4fb" stroke="${S}" stroke-width="1.5"/><circle cx="140" cy="40" r="3.5" fill="#e8f4fb" stroke="${S}" stroke-width="1.5"/>`,
  // 4 twin buns
  (c) => bun(76, 44, 15, c) + bun(164, 44, 15, c) + crown(c) + `<path d="M120 46 L120 64" stroke="${S}" stroke-width="2" opacity="0.35"/>`,
  // 5 rehearsal bun — slightly askew, loose wisps at the temples
  (c) => bun(128, 32, 14, c) + crown(c) + `<path d="M62 100 q-8 12 -3 26 M178 100 q8 12 3 26 M104 52 q-8 10 -16 12" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`,
  // 6 loose waves, center part
  (c) => frontPart(c),
  // 7 half-up waves with a little knot
  (c) => bun(120, 30, 12, c) + frontPart(c),
  // 8 sleek crown for the side ponytail
  (c) => crownSide(c),
];
// Hair index whose tiara is built in — hide the separate headpiece for it.
const TIARA_BUN = 3;

// HEADPIECE — tiaras and pins that sit ON the hair. Takes (accent).
const HEADPIECE = [
  () => '',
  () => '',
  // pearl band across the crown
  () => `<g stroke="${S}" stroke-width="1.5">${[[78, 88], [90, 76], [104, 68], [120, 65], [136, 68], [150, 76], [162, 88]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="${PEARL}"/>`).join('')}</g>`,
  // crystal tiara
  () => `<path d="M88 84 Q120 66 152 84 L150 92 Q120 76 90 92 Z" fill="${GOLD}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M102 74 L98 54 M120 68 L120 44 M138 74 L142 54" stroke="${GOLD}" stroke-width="5" stroke-linecap="round"/><circle cx="98" cy="50" r="3.5" fill="#dceefb" stroke="${S}" stroke-width="1.5"/><circle cx="120" cy="40" r="4.5" fill="#dceefb" stroke="${S}" stroke-width="1.5"/><circle cx="142" cy="50" r="3.5" fill="#dceefb" stroke="${S}" stroke-width="1.5"/>`,
  // flower pin at the side
  () => `<g transform="translate(160 82)"><g fill="#f4a8bc" stroke="${S}" stroke-width="2">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-8" rx="5" ry="8" transform="rotate(${a})"/>`).join('')}</g><circle cx="0" cy="0" r="4" fill="#f5d76e" stroke="${S}" stroke-width="2"/></g>`,
  // ribbon bow with trailing tails
  (a) => `<g transform="translate(82 78)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round" fill="${a}"><path d="M0 0 L-16 -9 Q-22 0 -16 8 Z"/><path d="M0 0 L15 -10 Q22 -2 16 7 Z"/><circle cx="0" cy="0" r="4.5"/><path d="M-2 4 L-8 18 M2 4 L9 16" fill="none"/></g>`,
];

// Soft, elegant brows.
const BROWS = [
  () => `<path d="M86 106 q12 -8 24 -2" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M130 104 q12 -6 24 2" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  () => `<path d="M87 105 q11 -5 23 -3" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M130 102 q12 -2 23 3" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  // worried
  () => `<path d="M86 104 q12 5 24 1" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M130 105 q12 -4 24 -1" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  // raised high
  () => `<path d="M86 102 q12 -9 24 -1" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M130 101 q12 -8 24 1" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  // short and soft
  () => `<path d="M88 106 q10 -4 20 -2" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M132 106 q10 -3 20 2" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // straight poised
  () => `<path d="M86 105 h22" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M132 105 h22" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
];

// EYES — avataaars-grade expression set (hearts, dizzy from pirouettes,
// happy tears after the curtain call…).
const EYES = [
  // round open with winged lashes
  () => eyeO(98) + lashes(98, -1) + eyeO(142) + lashes(142, 1),
  // hearts — standing ovation
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X — one pirouette too many
  () => xeye(98, 126) + xeye(142, 126),
  // a single tear
  () => eyeO(98) + eyeO(142) + tear(92),
  // wink with a lash
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + lashes(98, -1) + eyeO(142) + lashes(142, 1),
  // squint-happy closed
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="97" cy="128" r="4.5" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="128" r="4.5" fill="${S}"/>`,
  // closed content with little lashes
  () => `<path d="M88 124 Q98 131 108 124" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M90 128 l-3 4 M98 130 l0 5 M106 128 l3 4" stroke="${S}" stroke-width="2" stroke-linecap="round"/><path d="M132 124 Q142 131 152 124" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M134 128 l-3 4 M142 130 l0 5 M150 128 l3 4" stroke="${S}" stroke-width="2" stroke-linecap="round"/>`,
  // side glance to the wings
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="5" fill="${S}"/>`,
  // crying happy tears — closed smiling eyes, tears of joy (theme)
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + tear(92) + tear(148),
];

// Small poised noses.
const NOSE = [
  () => `<circle cx="120" cy="144" r="2.6" fill="${S}"/>`,
  () => `<path d="M120 134 q-4 9 -1 12 q2 2 5 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  () => `<path d="M115 144 L120 134 L125 144 Z" fill="none" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  () => `<path d="M115 144 q5 4 10 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
];

// MOUTH — the full avataaars-grade set. Takes (skin) for the puffed-cheek
// variant; the rest ignore it. Index 9 is vomit, 2 is scream.
const MOUTH = [
  // gentle smile
  () => `<path d="M104 163 Q120 178 136 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big open laugh
  () => `<path d="M100 160 Q120 166 140 160 Q138 186 120 188 Q102 186 100 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#fff"/>`,
  // scream — the fouetté count went wrong
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 174 132 184 Q120 190 108 184 Z" fill="#e5738a"/>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // grimace — wide rectangle with a teeth grid
  () => `<rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  // sneaking a snack — puffed cheeks (takes skin)
  (c) => `<circle cx="95" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="145" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="90" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/><ellipse cx="140" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/>`,
  // sad frown
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line — rehearsal face
  () => `<path d="M104 167 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy line
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // vomit — cartoonish light-green stream; 32 fouettés will do that (index 9)
  () => `<path d="M103 158 Q120 150 137 158 Q137 172 120 176 Q103 172 103 158 Z" fill="#7a2233" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M109 165 C106 178 105 190 108 199 Q120 207 132 199 C135 190 134 178 131 165 Q120 172 109 165 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="186" rx="2.6" ry="3.4" fill="#7cc94e"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#7cc94e"/>` +
    `<circle cx="107" cy="205" r="3" fill="#a8e05f" stroke="${S}" stroke-width="2"/><circle cx="133" cy="203" r="2.6" fill="#a8e05f" stroke="${S}" stroke-width="2"/>`,
  // gracious lipstick smile (theme)
  () => `<path d="M105 162 Q112 156 120 162 Q128 156 135 162 Q129 174 120 174 Q111 174 105 162 Z" fill="#c94f66" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M111 164 q9 5 18 0" fill="none" stroke="#ffffff" stroke-width="1.8" opacity="0.5"/>`,
  // blowing a kiss to the audience (theme)
  () => `<path d="M112 163 Q120 158 122 164 Q120 172 112 170 Q108 166 112 163 Z" fill="#d16a86" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M143 161 C136 156 137 149 141 149 C142 149 142.6 149.8 143 151 C143.4 149.8 144 149 145 149 C149 149 150 156 143 161 Z" fill="#e8476b" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
];

// BLUSH — stage-light cheeks. Mostly none.
const BLUSH = [
  () => '',
  () => '',
  () => `<ellipse cx="82" cy="150" rx="9" ry="5" fill="#ff9aa2" opacity="0.6"/><ellipse cx="158" cy="150" rx="9" ry="5" fill="#ff9aa2" opacity="0.6"/>`,
  () => `<circle cx="80" cy="152" r="8" fill="#ff8fa3" opacity="0.55"/><circle cx="160" cy="152" r="8" fill="#ff8fa3" opacity="0.55"/><circle cx="77" cy="149" r="2.5" fill="#fff" opacity="0.6"/><circle cx="157" cy="149" r="2.5" fill="#fff" opacity="0.6"/>`,
  () => `<ellipse cx="82" cy="151" rx="10" ry="6" fill="#f7b3c0" opacity="0.5"/><ellipse cx="158" cy="151" rx="10" ry="6" fill="#f7b3c0" opacity="0.5"/><path d="M76 148 l4 4 M84 146 l4 4" stroke="#ffffff" stroke-width="1.5" opacity="0.6"/><path d="M152 148 l4 4 M160 146 l4 4" stroke="#ffffff" stroke-width="1.5" opacity="0.6"/>`,
];

// MARK — an optional beauty mark.
const MARK = [
  () => '',
  () => '',
  () => `<circle cx="147" cy="157" r="2.2" fill="${S}"/>`,
];

// EARRING — small and elegant.
const EARRING = [
  () => '',
  () => `<circle cx="55" cy="152" r="3.5" fill="${PEARL}" stroke="${S}" stroke-width="1.5"/><circle cx="185" cy="152" r="3.5" fill="${PEARL}" stroke="${S}" stroke-width="1.5"/>`,
  () => `<path d="M55 150 L55 158 M185 150 L185 158" stroke="${GOLD}" stroke-width="2"/><circle cx="55" cy="161" r="3.5" fill="${PEARL}" stroke="${S}" stroke-width="1.5"/><circle cx="185" cy="161" r="3.5" fill="${PEARL}" stroke="${S}" stroke-width="1.5"/>`,
  () => `<circle cx="55" cy="156" r="5.5" fill="none" stroke="${GOLD}" stroke-width="2.5"/><circle cx="185" cy="156" r="5.5" fill="none" stroke="${GOLD}" stroke-width="2.5"/>`,
];

// COLLAR — leotards, tutu straps and a wrap cardigan. Takes (outfit, skin, accent).
const shoulders = (c) => `<path d="M54 240 L56 206 C84 222 156 222 184 206 L186 240 Z" fill="${c}"/>`;
const straps = (o) =>
  `<path d="M88 231 L82 208 L88 205 L94 229 Z" fill="${o}"/><path d="M152 231 L158 208 L152 205 L146 229 Z" fill="${o}"/>`;
const leotard = (o, skin) =>
  gw(shoulders(skin) + `<path d="M80 240 L80 228 Q120 210 160 228 L160 240 Z" fill="${o}"/>` + straps(o));
const COLLAR = [
  // scoop leotard with thin straps
  (o, skin) => leotard(o, skin),
  // leotard with a tulle tutu ruffle at the hem
  (o, skin) => leotard(o, skin) +
    `<path d="M58 240 Q70 222 84 238 Q96 220 110 238 Q120 222 130 238 Q144 220 156 238 Q170 222 182 240 Z" fill="#ffffff8c" stroke="#ffffff" stroke-width="2"/>`,
  // wrap cardigan, crossover front
  (o, skin) => gw(shoulders(skin) +
    `<path d="M56 206 C80 220 104 228 118 232 L118 240 L54 240 Z" fill="${o}"/>` +
    `<path d="M184 206 C160 220 136 228 104 238 L104 240 L186 240 Z" fill="${o}"/>`) +
    `<circle cx="102" cy="236" r="3.5" fill="${o}" stroke="${S}" stroke-width="2"/>`,
  // camisole with a little ribbon bow
  (o, skin, a) => gw(shoulders(skin) + `<path d="M86 240 L86 224 Q120 208 154 224 L154 240 Z" fill="${o}"/><path d="M92 226 L86 208 M148 226 L154 208" fill="none"/>`) +
    `<g transform="translate(120 216)" fill="${a}" stroke="${S}" stroke-width="2" stroke-linejoin="round"><path d="M0 0 L-10 -5 Q-13 0 -10 5 Z"/><path d="M0 0 L10 -5 Q13 0 10 5 Z"/><circle cx="0" cy="0" r="2.8"/></g>`,
  // wide-scoop velvet leotard
  (o, skin) => gw(shoulders(skin) + `<path d="M68 240 L68 234 Q120 206 172 234 L172 240 Z" fill="${o}"/><path d="M78 236 L64 210 L74 205 L86 231 Z" fill="${o}"/><path d="M162 236 L176 210 L166 205 L154 231 Z" fill="${o}"/>`),
];

// ACCESSORY — stage-door props at the edges. Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  // pointe shoes hanging by their ribbons at the shoulder
  () => `<g stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M190 166 L196 192 M204 164 L208 188" fill="none" stroke="#e8aebc"/><path d="M196 214 Q186 208 188 194 Q192 186 200 190 Q204 200 196 214 Z" fill="#f3c6ce"/><path d="M212 208 Q204 204 204 190 Q208 182 216 186 Q219 198 212 208 Z" fill="#f3c6ce"/><path d="M191 196 q5 -3 8 0 M206 191 q5 -3 8 0" fill="none" stroke-width="2"/></g>`,
  // a rose thrown from the audience
  () => `<g stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M44 214 L34 240" stroke="#3f7d4e" stroke-width="3.5" fill="none"/><path d="M40 226 Q30 222 28 214 Q38 214 42 220 Z" fill="#57a06a"/><circle cx="46" cy="208" r="11" fill="#d64f6e"/><path d="M40 204 q6 -5 11 1 q-1 7 -8 5 q-5 -3 -3 -6" fill="none" stroke-width="2"/></g>`,
  // sparkles in the spotlight
  () => `<g fill="#f2d98c" stroke="#c9a24b" stroke-width="1">${[[48, 64, 1], [196, 52, 1.2], [34, 140, 0.8], [206, 156, 0.9]].map(([x, y, s]) => `<path transform="translate(${x} ${y}) scale(${s})" d="M0 -9 L2.2 -2.2 L9 0 L2.2 2.2 L0 9 L-2.2 2.2 L-9 0 L-2.2 -2.2 Z"/>`).join('')}</g>`,
  // a drifting swan feather
  () => `<g transform="translate(202 66) rotate(22)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M0 -24 C11 -13 11 9 0 24 C-11 9 -11 -13 0 -24 Z" fill="#fbf9f4"/><path d="M0 -18 L0 18 M0 -6 L-6 0 M0 2 L6 8" fill="none" stroke-width="1.5" opacity="0.5"/></g>`,
  // falling rose petals
  () => `<g fill="#eeaebe" stroke="#d98aa0" stroke-width="1.5">${[[40, 60, -30], [28, 110, 20], [210, 84, 40], [218, 128, -15], [200, 196, 25]].map(([x, y, r]) => `<ellipse cx="${x}" cy="${y}" rx="6" ry="4" transform="rotate(${r} ${x} ${y})"/>`).join('')}</g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, outfitColor: OUTFITC, accentColor: ACCENTC, hair: HAIR_FRONT, headpiece: HEADPIECE, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, blush: BLUSH, mark: MARK, earring: EARRING, collar: COLLAR, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const outfit = p('outfitColor');
  const accent = p('accentColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const hi = idx(seed, 'hair', HAIR_FRONT.length);
  // The tiara-bun already carries its tiara — hide the separate headpiece.
  const headFrag = hi === TIARA_BUN ? '' : p('headpiece')(accent);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    HAIR_BACK[hi](hairc),
    neck(skin),
    ears(skin),
    head(skin),
    p('collar')(outfit, skin, accent),
    p('blush')(),
    p('mark')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    p('earring')(),
    HAIR_FRONT[hi](hairc),
    headFrag,
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
