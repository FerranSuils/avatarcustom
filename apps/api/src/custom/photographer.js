/*!
 * "photographer" — seed-composed 2D avatar style. Photographers with a
 * signature CAMERA: on some variants it's held up to ONE eye (the visible eye
 * keeps the expression — a closed "wink" left eye reads as sighting through
 * the viewfinder), on others it hangs from a neck strap, and some go without.
 * Berets / bucket hats (hat-rule-compliant wide silhouettes), vests, scarves
 * and turtlenecks, plus flash bursts, film rolls and golden-hour suns.
 * Authored on the shared template (viewBox 0 0 240 240, face at cx=120) so
 * every combination fits. Expression-rich (avataaars-grade mouths and eyes).
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('photographer');
const S = '#241f1a';
const W = 4;

const SKIN = ['#ffdbb4', '#f8d3b0', '#f1c27d', '#eab188', '#e0ac69', '#d29b68', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21', '#4a2e1c'];
const HAIRC = ['#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#b34a3a', '#caa14a', '#e6c878', '#e8e8e8', '#8a8a8a', '#d76fb0', '#5b6cc4'];
// Studio grey, sunset gold, sky blue, sage, charcoal — plus film-toned neutrals.
const BG = ['#e8e8ea', '#d9d9de', '#cfd4da', '#f2c94c', '#f5b942', '#f8d48a', '#aee1f9', '#8ecdf0', '#cfdccd', '#b7c9b1', '#3a3a40', '#2b2b30', '#f4ead8', '#e8c4bc'];
// Camera bodies: matte black, gunmetal, navy, retro red-brown, slate.
const CAMC = ['#2e2e33', '#3a3a40', '#4a4e69', '#7a3b2e', '#5b5f66'];
const HATC = ['#1c1c1c', '#b03a3a', '#c9962e', '#5b6b4a', '#c9b28a', '#31415e', '#6b2233', '#efe8da'];
const CLOTHC = ['#8a7a5c', '#5b6b4a', '#3a3a40', '#7a4a3a', '#31415e', '#6b2233', '#c9b28a', '#2b2b30'];
const ACCENTC = ['#d64545', '#e0a000', '#2e86de', '#7a9e7e', '#c98bb8', '#e67e22'];

const neck = (skin) =>
  `<path d="M104 194 L104 214 Q120 222 136 214 L136 194 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const gw = (inner) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${inner}</g>`;

// Expression building blocks (shared anchors: eyes cy 126, cx 98 / 142).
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

// Camera building blocks. "Up" cameras cover the RIGHT eye (cx 142) — body
// spans x114..190, y98..154 — while the left eye carries the expression.
// Takes (c = body, skin for the gripping hand).
const camUpBody = (c) =>
  `<rect x="114" y="98" width="76" height="56" rx="8" fill="${c}"/>` +
  `<rect x="156" y="88" width="20" height="12" rx="3" fill="${c}"/>`;
const camLens = (r1, r2) =>
  `<circle cx="146" cy="127" r="${r1}" fill="#1a1714" stroke="${S}" stroke-width="3.5"/>` +
  `<circle cx="146" cy="127" r="${r2}" fill="#3a4a5a" stroke="${S}" stroke-width="2.5"/>` +
  `<circle cx="141" cy="122" r="2.5" fill="#9fc4e0"/>`;
const camHand = (skin) =>
  `<path d="M152 150 q2 14 14 15 q13 1 17 -10 l-4 -7 q-6 8 -13 6 q-8 -2 -8 -8 Z" fill="${skin}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;

// CAMERA — the signature category. 2 none, 3 held-to-the-eye, 2 on a strap.
const CAMERA = [
  () => '',
  () => '',
  // classic DSLR up to the right eye
  (c, skin) => gw(camUpBody(c)) + `<rect x="120" y="104" width="14" height="8" rx="2" fill="#ffffff" opacity="0.25"/>` + camLens(16, 9) + camHand(skin),
  // retro rangefinder — leather top plate + small round viewfinder
  (c, skin) => gw(camUpBody(c)) + `<rect x="114" y="98" width="76" height="18" rx="8" fill="#c9b28a" stroke="${S}" stroke-width="3"/><circle cx="126" cy="107" r="4" fill="#1a1714" stroke="${S}" stroke-width="2"/>` + camLens(15, 8) + camHand(skin),
  // DSLR with the pop-up flash raised and firing
  (c, skin) => `<g fill="#ffe08a" stroke="#e0a000" stroke-width="2" stroke-linejoin="round"><path d="M166 66 l6 12 l10 -8 l-2 12 l12 0 l-9 8 l10 6 l-13 2 l4 11 l-11 -6 l-2 12 l-6 -11" opacity="0.9"/></g>` +
    gw(camUpBody(c) + `<rect x="152" y="80" width="26" height="14" rx="4" fill="${c}"/>`) + `<rect x="158" y="84" width="14" height="6" rx="2" fill="#ffe08a"/>` + camLens(16, 9) + camHand(skin),
  // hanging on a neck strap, resting on the chest
  (c) => `<path d="M100 198 Q120 214 140 198" fill="none" stroke="#6b2233" stroke-width="6"/><path d="M100 198 Q120 214 140 198" fill="none" stroke="#c9962e" stroke-width="2" stroke-dasharray="4 5"/>` +
    gw(`<rect x="94" y="206" width="52" height="34" rx="7" fill="${c}"/><rect x="110" y="200" width="20" height="10" rx="3" fill="${c}"/>`) +
    `<circle cx="120" cy="223" r="11" fill="#1a1714" stroke="${S}" stroke-width="3"/><circle cx="120" cy="223" r="5.5" fill="#3a4a5a" stroke="${S}" stroke-width="2"/><circle cx="132" cy="212" r="2.5" fill="#d64545"/>`,
  // slung to the side on a long strap
  (c) => `<path d="M104 200 Q140 214 168 236" fill="none" stroke="#6b2233" stroke-width="6"/>` +
    gw(`<rect x="152" y="212" width="46" height="30" rx="6" fill="${c}"/><rect x="164" y="206" width="18" height="9" rx="3" fill="${c}"/>`) +
    `<circle cx="175" cy="227" r="9" fill="#1a1714" stroke="${S}" stroke-width="3"/><circle cx="175" cy="227" r="4.5" fill="#3a4a5a" stroke="${S}" stroke-width="2"/>`,
];

// HAT — berets and bucket hats, each a SINGLE wide silhouette whose base
// matches the head width at the meet line (hat rule). Mostly none. Takes (c).
const HAT = [
  () => '',
  () => '',
  () => '',
  // classic beret drooping right, with a stem
  (c) => gw(`<path d="M50 94 C44 56 84 32 122 34 C170 32 200 60 188 92 C150 80 88 82 50 94 Z" fill="${c}"/>`) +
    `<path d="M118 34 q0 -10 9 -13" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M58 88 C96 78 150 77 184 87" fill="none" stroke="#00000033" stroke-width="3"/>`,
  // beret tilted left with a contrast band
  (c) => `<g transform="rotate(-5 120 80)">${gw(`<path d="M52 92 C46 54 86 30 122 32 C168 30 198 58 186 90 C150 78 88 80 52 92 Z" fill="${c}"/>`)}<path d="M120 32 q1 -9 8 -12" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/></g><path d="M56 92 C96 80 150 79 184 88" fill="none" stroke="#00000040" stroke-width="5"/>`,
  // bucket hat
  (c) => gw(`<path d="M54 92 C54 58 88 42 120 42 C152 42 186 58 186 92 C150 82 90 82 54 92 Z" fill="${c}"/><path d="M50 90 C80 98 160 98 190 90 L188 102 C160 110 80 110 52 102 Z" fill="${c}"/>`),
  // bucket hat with a film-canister band stripe
  (c) => gw(`<path d="M54 92 C54 58 88 42 120 42 C152 42 186 58 186 92 C150 82 90 82 54 92 Z" fill="${c}"/><path d="M50 90 C80 98 160 98 190 90 L188 102 C160 110 80 110 52 102 Z" fill="${c}"/>`) +
    `<path d="M58 86 C92 78 148 78 182 86" fill="none" stroke="#c9962e" stroke-width="5"/>`,
];

// HAIR — shown only when no hat. Takes (c).
const HAIR = [
  // crown swoop
  (c) => `<path d="M52 118 C52 66 82 40 120 40 C158 40 188 66 188 118 C188 96 170 78 150 82 C150 62 96 62 90 82 C70 78 52 96 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // curly mop
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="72" cy="78" r="24"/><circle cx="104" cy="60" r="26"/><circle cx="140" cy="60" r="26"/><circle cx="170" cy="80" r="22"/><path d="M56 110 C56 74 84 48 120 48 C156 48 186 74 186 110 C186 94 170 84 150 86 C150 70 90 70 90 86 C70 84 56 94 56 110 Z"/></g>`,
  // artist's messy bun
  (c) => `<circle cx="120" cy="30" r="15" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 30 L120 60" stroke="${S}" stroke-width="${W}"/><path d="M58 116 C58 74 86 46 120 46 C154 46 182 74 182 116 C182 98 168 86 150 88 C150 72 90 72 90 88 C72 86 58 98 58 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // scalloped fringe
  (c) => `<path d="M52 116 C52 66 84 42 120 42 C156 42 188 66 188 116 C188 116 180 118 172 112 C170 118 160 120 156 112 C154 118 144 120 140 112 C138 118 128 120 124 112 C122 118 112 120 108 112 C106 118 96 120 92 112 C90 118 80 120 76 112 C72 118 60 118 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // long wavy with side locks
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M48 120 C48 70 82 42 120 42 C158 42 192 70 192 120 C192 98 174 82 152 86 C152 66 88 66 88 86 C66 82 48 98 48 120 Z"/><path d="M50 108 C44 150 46 180 52 200 C60 190 62 176 66 158 C60 140 56 122 58 110 Z"/><path d="M190 108 C196 150 194 180 188 200 C180 190 178 176 174 158 C180 140 184 122 182 110 Z"/></g>`,
  // buzz cut
  (c) => `<path d="M56 118 C56 72 84 46 120 46 C156 46 184 72 184 118 C184 104 172 92 150 92 C150 80 90 80 90 92 C68 92 56 104 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" opacity="0.9"/>`,
  // short side part
  (c) => `<path d="M52 120 C52 70 82 42 120 42 C160 42 188 70 188 116 C188 96 172 80 150 84 C150 64 118 62 108 74 C104 66 78 70 72 92 C60 96 52 106 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // dreadlocks
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M54 116 C54 68 84 44 120 44 C156 44 186 68 186 116 C186 96 168 84 150 86 C150 68 90 68 90 86 C72 84 54 96 54 116 Z"/><rect x="44" y="110" width="12" height="70" rx="6"/><rect x="58" y="122" width="12" height="82" rx="6"/><rect x="170" y="122" width="12" height="82" rx="6"/><rect x="184" y="110" width="12" height="70" rx="6"/></g>`,
];

const BROWS = [
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // appraising, uneven
  () => `<path d="M86 104 q12 6 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 106 q12 -4 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // angled cross
  () => `<path d="M88 103 l22 4" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 107 l22 -4" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // raised / surprised
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thick and bold
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

// EYES — avataaars-grade set. When a camera is held up it covers the RIGHT
// eye, so the left one carries the expression (the wink closes the left eye —
// exactly the squint of someone sighting through a viewfinder).
const EYES = [
  // round open
  () => eyeO(98) + eyeO(142),
  // hearts — the shot of a lifetime
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X — 400 shots, zero keepers
  () => xeye(98, 126) + xeye(142, 126),
  // crying — deleted the wrong folder
  () => eyeO(98) + eyeO(142) + tear(92) + tear(148),
  // wink (left closed) — sighting through the viewfinder
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142),
  // squint-happy closed
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide — spotted a rare bird
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="97" cy="128" r="4.5" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="128" r="4.5" fill="${S}"/>`,
  // closed content arcs — golden hour serenity
  () => `<path d="M88 123 Q98 132 108 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 123 Q142 132 152 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side glance — scouting the frame
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="5" fill="${S}"/>`,
  // sparkle-struck — perfect light (theme)
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><path d="M98 119 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 Z" fill="#e0a000"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><path d="M142 119 l2 5 l5 2 l-5 2 l-2 5 l-2 -5 l-5 -2 l5 -2 Z" fill="#e0a000"/>`,
];

const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M114 144 q6 5 12 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="114" cy="143" r="1.6" fill="${S}"/><circle cx="126" cy="143" r="1.6" fill="${S}"/>`,
];

// MOUTH — full avataaars-grade set. Takes (skin) for the chewing variant.
// Index 5 is vomit, 6 is scream.
const MOUTH = [
  // smile
  () => `<path d="M104 163 Q120 179 136 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big toothy "say cheese" grin
  () => `<path d="M100 162 Q120 184 140 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 162 h40" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M112 163 v8 M120 163 v10 M128 163 v8" stroke="${S}" stroke-width="1.5"/>`,
  // open laugh
  () => `<path d="M100 160 Q120 166 140 160 Q138 186 120 188 Q102 186 100 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#fff"/>`,
  // grimace — teeth grid, client wants it "with more pop"
  () => `<rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // vomit — saw the wedding shots were all blurry (index 5)
  () => `<path d="M103 158 Q120 150 137 158 Q137 172 120 176 Q103 172 103 158 Z" fill="#7a2233" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M109 165 C106 178 105 190 108 199 Q120 207 132 199 C135 190 134 178 131 165 Q120 172 109 165 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="186" rx="2.6" ry="3.4" fill="#7cc94e"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#7cc94e"/>` +
    `<circle cx="107" cy="205" r="3" fill="#a8e05f" stroke="${S}" stroke-width="2"/><circle cx="133" cy="203" r="2.6" fill="#a8e05f" stroke="${S}" stroke-width="2"/>`,
  // scream — a thumb over the lens (index 6)
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 174 132 184 Q120 190 108 184 Z" fill="#e5738a"/>`,
  // eating — puffed cheeks, lunch between shoots (takes skin)
  (c) => `<circle cx="95" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="145" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="90" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/><ellipse cx="140" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/>`,
  // sad frown — overcast on shoot day
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line — composing
  () => `<path d="M104 167 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy — memory card was never in the camera
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // pursed "ooh" — framing the shot (theme)
  () => `<ellipse cx="120" cy="167" rx="7" ry="9" fill="#a5283b" stroke="${S}" stroke-width="3.5"/><path d="M132 160 q6 -3 8 -8" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
];

const BLUSH = [
  () => '',
  () => '',
  () => `<ellipse cx="82" cy="150" rx="9" ry="5" fill="#ff9aa2" opacity="0.55"/><ellipse cx="158" cy="150" rx="9" ry="5" fill="#ff9aa2" opacity="0.55"/>`,
];

// COLLAR — photographer outfits. Takes (c = cloth, a = accent).
const shoulders = (c) => `<path d="M54 240 L56 206 C84 222 156 222 184 206 L186 240 Z" fill="${c}"/>`;
const COLLAR = [
  // multi-pocket field vest over a shirt
  (c, a) => gw(shoulders('#d9d2c2') +
    `<path d="M54 240 L56 206 C66 214 78 219 90 221 L92 240 Z" fill="${c}"/><path d="M186 240 L184 206 C174 214 162 219 150 221 L148 240 Z" fill="${c}"/>`) +
    `<rect x="64" y="224" width="18" height="14" rx="3" fill="${c}" stroke="${S}" stroke-width="2.5"/><rect x="158" y="224" width="18" height="14" rx="3" fill="${c}" stroke="${S}" stroke-width="2.5"/><path d="M64 229 h18 M158 229 h18" stroke="${S}" stroke-width="2"/>`,
  // wrapped scarf with a hanging tail
  (c, a) => gw(shoulders(c) +
    `<path d="M92 202 C104 214 136 214 148 202 C152 208 152 216 146 220 C130 228 110 228 94 220 C88 216 88 208 92 202 Z" fill="${a}"/><path d="M138 218 L146 240 L128 240 L126 222 Z" fill="${a}"/>`) +
    `<path d="M98 212 q22 8 44 0 M130 226 l6 12" fill="none" stroke="${S}" stroke-width="2" opacity="0.5"/>`,
  // black turtleneck — the gallery opening look
  (c) => gw(shoulders('#2b2b30') + `<path d="M100 196 L100 214 Q120 222 140 214 L140 196 Q120 206 100 196 Z" fill="#2b2b30"/>`) +
    `<path d="M102 204 h36 M102 210 h36" stroke="#00000055" stroke-width="2"/>`,
  // chambray shirt with collar points and buttons
  (c, a) => gw(shoulders(c) + `<path d="M104 208 L120 224 L136 208 L142 216 L124 232 L116 232 L98 216 Z" fill="${c}"/>`) +
    `<path d="M120 226 L120 240" stroke="${S}" stroke-width="2.5"/><circle cx="120" cy="232" r="3" fill="#fff" stroke="${S}" stroke-width="1.8"/>`,
  // crew tee with a tiny camera print
  (c, a) => gw(shoulders(c)) + `<path d="M100 218 C110 228 130 228 140 218" fill="none" stroke="${S}" stroke-width="3"/>` +
    `<g stroke="${S}" stroke-width="2" stroke-linejoin="round"><rect x="110" y="228" width="20" height="12" rx="2" fill="${a}"/><circle cx="120" cy="234" r="4" fill="#1a1714"/></g>`,
];

// ACCESSORY — photography props. Takes (a = accent). Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  // flash burst in the corner
  () => `<g fill="#ffe08a" stroke="#e0a000" stroke-width="2" stroke-linejoin="round"><path d="M36 30 l6 14 l12 -10 l-2 15 l15 -1 l-11 10 l13 7 l-15 3 l5 14 l-13 -8 l-3 15 l-7 -14 l-11 9 l3 -15 l-14 1 l11 -9 l-12 -7 l14 -3 l-4 -13 l11 7 Z"/></g><circle cx="36" cy="30" r="3" fill="#fff"/>`,
  // handheld light meter on a lanyard
  () => `<path d="M60 208 Q52 190 56 172" fill="none" stroke="${S}" stroke-width="2.5"/><g stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="34" y="200" width="30" height="40" rx="6" fill="#e8e4da"/><circle cx="49" cy="212" r="8" fill="#f5f2ea"/><path d="M49 212 L54 206" stroke-width="2"/><rect x="40" y="226" width="18" height="8" rx="2" fill="#2b2b30"/></g>`,
  // two 35mm film rolls
  () => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="176" y="196" width="26" height="34" rx="4" fill="#2b2b30"/><rect x="172" y="192" width="34" height="8" rx="3" fill="#5b5f66"/><rect x="182" y="204" width="14" height="18" rx="2" fill="#c9962e"/><rect x="160" y="216" width="22" height="28" rx="4" fill="#6b2233"/><rect x="157" y="212" width="28" height="7" rx="3" fill="#5b5f66"/></g>`,
  // lens cap dangling on its keeper cord
  () => `<path d="M182 176 q10 10 4 24" fill="none" stroke="${S}" stroke-width="2.5"/><circle cx="186" cy="206" r="14" fill="#2b2b30" stroke="${S}" stroke-width="3"/><circle cx="186" cy="206" r="8" fill="none" stroke="#8a8a8a" stroke-width="2"/><path d="M180 206 h12" stroke="#8a8a8a" stroke-width="2"/>`,
  // golden-hour sun with haze bands
  () => `<circle cx="204" cy="44" r="18" fill="#f5b942" stroke="#e0a000" stroke-width="3"/><g stroke="#f5b942" stroke-width="4" stroke-linecap="round" opacity="0.8"><path d="M176 66 h52"/><path d="M182 76 h44"/><path d="M190 86 h32"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, camColor: CAMC, hatColor: HATC, clothColor: CLOTHC, accentColor: ACCENTC, camera: CAMERA, hat: HAT, hair: HAIR, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, blush: BLUSH, collar: COLLAR, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const camc = p('camColor');
  const hatc = p('hatColor');
  const clothc = p('clothColor');
  const accent = p('accentColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // The hat hides the crown hair (hat rule). The camera is drawn last of the
  // face stack: held-up variants cover the right eye and brow, so the visible
  // left eye carries the expression; strap variants just rest on the collar.
  const hatFrag = p('hat')(hatc);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    neck(skin),
    ears(skin),
    head(skin),
    p('collar')(clothc, accent),
    p('blush')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    hatFrag ? '' : p('hair')(hairc),
    hatFrag,
    p('camera')(camc, skin),
    p('accessory')(accent),
  ];
  return svgDoc(options.size, layers);
}
