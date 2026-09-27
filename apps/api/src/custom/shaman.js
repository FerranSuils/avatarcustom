/*!
 * "shaman" — seed-composed 2D avatar style. Tribal spirit shamans (respectful,
 * generic-fantasy — not tied to any real culture). A human face (shared head
 * from suils.js) under an animal-spirit HEADDRESS (feathered war-bonnet, wolf /
 * bear skull-mask pushed up on the crown, antlered bone crown, beaded circlet,
 * feather roach), earth-tone FACE PAINT and a bone / tooth / feather NECKLACE.
 * The headdress is a SINGLE wide silhouette that covers the head dome and
 * suppresses the hair; a couple of "none" entries let the braided / feathered
 * hair show. All parts sit on the shared template (viewBox 0 0 240 240, head
 * cx=120, eyes cy≈126 at cx 98/142, brows y≈106, mouth ~y168) and the face
 * carries the full avataaars-grade expression set (trance chant, spirit-glow
 * eyes, vomit, scream…). Add entries to any array for variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('shaman');
const S = '#241a12';
const W = 4;

// Diverse human skin tones.
const SKIN = ['#ffdbb4', '#f8d3b0', '#f1c27d', '#eab188', '#e0ac69', '#d29b68', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21', '#4a2e1c'];
// Braided / feathered hair — black, browns, ash, grey, silver, bone-white.
const HAIRC = ['#2b2b2b', '#3a2a1a', '#4a3222', '#6f4e37', '#5c4a32', '#7a6a4a', '#9a8a6a', '#8a8a8a', '#cfcfcf', '#e8e8e8'];
// Earthy ochre, forest, twilight, ember, starry night.
const BG = ['#c9772e', '#d98b3a', '#e0953a', '#8a6a2a', '#3a5a34', '#26402c', '#2e4a2e', '#4a3a5e', '#3a2a48', '#5e3a2a', '#7a3a24', '#c0532a', '#1c2438', '#2a2a48'];

const FEATHERC = ['#c0392b', '#e0953a', '#e8c14a', '#4a7a9a', '#7a9e5e', '#e8e8e8', '#8a5a3c'];
const BONE = '#e8dfc8';
const OCHRE = '#b5673a';
const RUST = '#7a2a14';
const CRIMSON = '#c0392b';
const AMBER = '#e0a53a';

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const neck = (skin) =>
  `<path d="M104 194 L104 214 Q120 222 136 214 L136 194 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const gw = (inner) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${inner}</g>`;
const pair = (m) => `${m}<g transform="translate(240 0) scale(-1 1)">${m}</g>`;
const branch = (d, c, w = 5) =>
  `<path d="${d}" fill="none" stroke="${S}" stroke-width="${w + 3.5}" stroke-linecap="round" stroke-linejoin="round"/>` +
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;

// A single feather (dark tip + quill), tip pointing up (−y), rotated at (x,y).
const feather = (x, y, rot, len, c, tip = '#2a2018') =>
  `<g transform="translate(${x} ${y}) rotate(${rot})">` +
  `<path d="M0 0 C-5 ${-len * 0.35} -5 ${-len * 0.75} 0 ${-len} C5 ${-len * 0.75} 5 ${-len * 0.35} 0 0 Z" fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
  `<path d="M0 ${-len * 0.78} C-4 ${-len * 0.86} -4 ${-len * 0.95} 0 ${-len} C4 ${-len * 0.95} 4 ${-len * 0.86} 0 ${-len * 0.78} Z" fill="${tip}"/>` +
  `<path d="M0 -3 L0 ${-len + 3}" stroke="${S}" stroke-width="1.4"/></g>`;

// Hide cap hugging the head dome — the base every headdress sits on so no skin
// shows above the brows when the hair is suppressed.
const domeCap = (c) => `<path d="M52 112 C52 62 84 38 120 38 C156 38 188 62 188 112 C170 96 150 90 120 90 C90 90 70 96 52 112 Z" fill="${c}"/>`;

// --- Expression building blocks (shared eye anchors: cy 126 at cx 98/142) ---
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

// SIGNATURE — animal-spirit headdress. A single wide silhouette covering the
// head dome (hair suppressed). Two "none" entries show the braided hair.
const HEADDRESS = [
  () => '',
  () => '',
  // feathered war-bonnet — hide cap + fanned feathers + beaded browband + trails
  () => gw(domeCap('#7a5230')) +
    feather(120, 84, 0, 70, FEATHERC[0]) +
    feather(104, 86, -14, 64, FEATHERC[3]) + feather(136, 86, 14, 64, FEATHERC[3]) +
    feather(88, 90, -28, 56, FEATHERC[1]) + feather(152, 90, 28, 56, FEATHERC[1]) +
    feather(74, 96, -42, 48, FEATHERC[4]) + feather(166, 96, 42, 48, FEATHERC[4]) +
    gw(`<path d="M50 92 C72 80 96 76 120 76 C144 76 168 80 190 92 L186 102 C166 90 146 86 120 86 C94 86 74 90 54 102 Z" fill="${OCHRE}"/>`) +
    `<g fill="${FEATHERC[2]}" stroke="${S}" stroke-width="1.2">` +
    [64, 80, 96, 112, 128, 144, 160, 176].map((x) => `<circle cx="${x}" cy="90" r="3"/>`).join('') + `</g>` +
    feather(48, 108, 194, 58, FEATHERC[0]) + feather(192, 108, 166, 58, FEATHERC[0]),
  // wolf skull-mask pushed up on the crown
  () => gw(`<path d="M56 100 C56 54 86 30 120 30 C154 30 184 54 184 100 C166 88 148 82 120 82 C92 82 74 88 56 100 Z" fill="${BONE}"/>` +
    `<path d="M104 42 C104 16 116 6 120 6 C124 6 136 16 136 42 Z" fill="${BONE}"/>`) +
    `<ellipse cx="98" cy="64" rx="9" ry="12" fill="#2a2018"/><ellipse cx="142" cy="64" rx="9" ry="12" fill="#2a2018"/>` +
    `<path d="M120 20 l-7 13 h14 Z" fill="#2a2018"/>` +
    `<g fill="${BONE}" stroke="${S}" stroke-width="1.5" stroke-linejoin="round">` +
    [68, 84, 100, 140, 156, 172].map((x) => `<path d="M${x} 88 l-4 12 l8 0 Z"/>`).join('') + `</g>`,
  // bear skull-mask (rounder muzzle, round ears)
  () => gw(`<path d="M54 102 C54 56 86 32 120 32 C154 32 186 56 186 102 C168 90 148 84 120 84 C92 84 72 90 54 102 Z" fill="${BONE}"/>` +
    `<circle cx="84" cy="40" r="14" fill="${BONE}"/><circle cx="156" cy="40" r="14" fill="${BONE}"/>` +
    `<path d="M106 50 C106 30 134 30 134 50 C134 64 106 64 106 50 Z" fill="${BONE}"/>`) +
    `<ellipse cx="98" cy="66" rx="8" ry="10" fill="#2a2018"/><ellipse cx="142" cy="66" rx="8" ry="10" fill="#2a2018"/>` +
    `<ellipse cx="120" cy="52" rx="6" ry="5" fill="#2a2018"/>` +
    `<path d="M110 82 q10 6 20 0" fill="none" stroke="${S}" stroke-width="2.5"/>`,
  // antlered bone crown
  () => gw(domeCap('#6b4a2a')) +
    pair(branch('M100 84 C92 62 90 44 82 28 M94 56 L80 50 M89 42 L78 36', BONE, 5)) +
    `<path d="M52 96 C72 84 96 80 120 80 C144 80 168 84 188 96" fill="none" stroke="${BONE}" stroke-width="6" stroke-linecap="round"/>` +
    `<g fill="${CRIMSON}" stroke="${S}" stroke-width="1"><circle cx="120" cy="80" r="3.5"/><circle cx="96" cy="85" r="3"/><circle cx="144" cy="85" r="3"/></g>`,
  // beaded circlet with a couple of feathers
  () => gw(domeCap('#5c4326')) +
    `<path d="M52 94 C72 82 96 78 120 78 C144 78 168 82 188 94" fill="none" stroke="${AMBER}" stroke-width="7" stroke-linecap="round"/>` +
    `<g fill="${CRIMSON}" stroke="${S}" stroke-width="1">` +
    [[64, 90], [82, 84], [100, 81], [120, 80], [140, 81], [158, 84], [176, 90]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.2"/>`).join('') + `</g>` +
    feather(150, 78, 26, 40, FEATHERC[3]) + feather(120, 72, 0, 44, FEATHERC[0]),
  // upright feather roach crest
  () => gw(domeCap('#6b4a2a')) +
    feather(120, 30, 0, 54, CRIMSON) +
    feather(108, 36, -12, 46, '#2a2018') + feather(132, 36, 12, 46, '#2a2018') +
    feather(96, 46, -24, 38, CRIMSON) + feather(144, 46, 24, 38, CRIMSON) +
    `<path d="M52 94 C72 84 96 80 120 80 C144 80 168 84 188 94" fill="none" stroke="${AMBER}" stroke-width="5" stroke-linecap="round"/>`,
];

// Braided / feathered hair — shown only when there is no headdress. Takes (c).
const HAIR = [
  // twin braids with feather ties
  (c) => `<path d="M54 116 C54 68 84 44 120 44 C156 44 186 68 186 116 C186 96 168 84 150 86 C150 68 90 68 90 86 C72 84 54 96 54 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    pair(`<path d="M60 110 C50 140 52 178 62 206 C72 178 70 140 74 114 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M58 126 q10 4 16 0 M58 146 q10 4 16 0 M58 166 q10 4 16 0 M58 186 q9 4 14 0" fill="none" stroke="${S}" stroke-width="2"/>`) +
    pair(feather(62, 214, -6, 24, FEATHERC[0])),
  // single long braid over the shoulder
  (c) => `<path d="M52 118 C52 66 84 42 120 42 C158 42 188 66 188 118 C188 96 170 82 150 86 C150 66 90 66 90 86 C70 82 52 96 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M150 108 C170 138 168 186 156 220 C142 214 140 180 140 150 C140 130 144 120 150 108 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M145 138 q10 4 16 0 M144 156 q10 4 16 0 M144 174 q9 4 15 0 M145 192 q8 4 14 0" fill="none" stroke="${S}" stroke-width="2"/>` +
    feather(156, 224, 10, 22, FEATHERC[3]),
  // topknot bound with feathers
  (c) => `<path d="M56 116 C56 72 86 48 120 48 C154 48 184 72 184 116 C184 98 168 88 150 90 C150 72 90 72 90 90 C72 88 56 98 56 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="120" cy="40" r="14" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    feather(120, 30, 0, 30, FEATHERC[0]) + feather(132, 34, 24, 24, FEATHERC[1]),
  // loose long straight with a feather strand
  (c) => `<path d="M50 122 C50 66 84 42 120 42 C156 42 190 66 190 122 C190 152 186 180 180 202 L166 202 C172 174 170 142 168 118 C168 98 152 86 150 86 C150 68 90 68 90 86 C88 86 72 98 72 118 C70 142 68 174 74 202 L60 202 C54 180 50 152 50 122 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M80 150 v42" stroke="${S}" stroke-width="1.5"/>` + feather(80, 200, 8, 20, FEATHERC[6]),
  // half-up framed by side locks
  (c) => `<path d="M52 120 C52 66 86 44 120 44 C154 44 188 66 188 120 C188 150 184 178 178 200 L164 200 C172 172 170 142 168 118 C166 100 144 92 124 86 L120 92 L116 86 C96 92 74 100 72 118 C70 142 68 172 76 200 L62 200 C56 178 52 150 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    pair(`<path d="M74 96 C64 122 64 152 70 182" fill="none" stroke="${S}" stroke-width="8" stroke-linecap="round"/><path d="M74 96 C64 122 64 152 70 182" fill="none" stroke="${c}" stroke-width="4.5" stroke-linecap="round"/>`),
  // wild loose mane
  (c) => `<path d="M46 120 C40 90 44 58 62 64 C58 44 76 38 88 50 C94 36 114 36 118 50 C124 36 144 38 152 52 C164 42 180 50 176 66 C196 58 202 92 194 120 C186 100 160 90 120 90 C80 90 54 100 46 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // short tousled crop
  (c) => `<path d="M56 116 C54 70 86 44 120 44 C154 44 186 70 184 116 C178 104 168 100 158 102 C156 88 150 82 140 84 C136 74 128 72 120 76 C112 72 104 74 100 84 C90 82 84 88 82 102 C72 100 62 104 56 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // centre crest / mohawk
  (c) => `<path d="M56 118 C56 96 68 92 84 96 C84 70 98 60 110 64 L110 30 C114 14 126 14 130 30 L130 64 C142 60 156 70 156 96 C172 92 184 96 184 118 C176 108 164 106 150 108 C150 92 90 92 90 108 C76 106 64 108 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

const BROWS = [
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 104 q12 6 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 106 q12 -4 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M88 103 l22 4" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 107 l22 -4" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

// EYES — avataaars-grade set (hearts, dizzy, crying, wink, squint, wide,
// closed, side-glance) + a themed spirit-glow.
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
  // spirit-glow — amber glowing eyes
  () => `<g fill="#ffcf6a" opacity="0.35"><circle cx="98" cy="126" r="15"/><circle cx="142" cy="126" r="15"/></g><ellipse cx="98" cy="126" rx="10" ry="9" fill="#ffe6a0" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="4.5" fill="#e0953a"/><ellipse cx="142" cy="126" rx="10" ry="9" fill="#ffe6a0" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="4.5" fill="#e0953a"/>`,
];

const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M114 144 q6 5 12 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="114" cy="143" r="1.6" fill="${S}"/><circle cx="126" cy="143" r="1.6" fill="${S}"/>`,
];

// MOUTH — full avataaars-grade set. Takes (skin) for the eating variant; the
// rest ignore it. Index 5 vomit, 6 scream, 11 trance chant (theme).
const MOUTH = [
  () => `<path d="M104 163 Q120 179 136 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M100 160 Q120 166 140 160 Q138 186 120 188 Q102 186 100 160 Z" fill="#8a3242" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#fff"/>`,
  () => `<path d="M100 162 Q120 184 140 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 162 h40" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M112 163 v8 M120 163 v10 M128 163 v8" stroke="${S}" stroke-width="1.5"/>`,
  () => `<rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M103 158 Q120 150 137 158 Q137 172 120 176 Q103 172 103 158 Z" fill="#5a1e28" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M109 165 C106 178 105 190 108 199 Q120 207 132 199 C135 190 134 178 131 165 Q120 172 109 165 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="186" rx="2.6" ry="3.4" fill="#7cc94e"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#7cc94e"/>` +
    `<circle cx="107" cy="205" r="3" fill="#a8e05f" stroke="${S}" stroke-width="2"/><circle cx="133" cy="203" r="2.6" fill="#a8e05f" stroke="${S}" stroke-width="2"/>`,
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#3a1018" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 174 132 184 Q120 190 108 184 Z" fill="#e5738a"/>`,
  (c) => `<circle cx="95" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="145" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="90" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/><ellipse cx="140" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/>`,
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M104 167 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // trance chant — open singing mouth with drifting chant marks (theme)
  () => `<ellipse cx="120" cy="169" rx="9" ry="12" fill="#7a2233" stroke="${S}" stroke-width="4"/><path d="M112 176 q8 5 16 0" fill="#e5738a"/><g stroke="${S}" stroke-width="2" fill="none" stroke-linecap="round" opacity="0.6"><path d="M150 158 q7 -3 5 -11 M158 166 q8 -2 8 -11"/></g>`,
];

// SIGNATURE — earth-tone face paint. Mostly none.
const FACEPAINT = [
  () => '',
  () => '',
  // horizontal cheek bars
  () => pair(`<path d="M74 142 h22 M74 152 h20" stroke="${OCHRE}" stroke-width="5" stroke-linecap="round"/>`),
  // brow spirit chevron + line
  () => `<path d="M108 108 L120 100 L132 108" fill="none" stroke="${CRIMSON}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M112 114 h16" stroke="${CRIMSON}" stroke-width="3" stroke-linecap="round"/>`,
  // split-colour half face
  () => `<path d="M120 44 C82 44 50 92 50 128 C50 178 82 206 120 206 Z" fill="${RUST}" opacity="0.3"/><path d="M120 44 L120 206" stroke="${RUST}" stroke-width="2" opacity="0.35"/>`,
  // dotted cheeks + brow dot
  () => `<g fill="${RUST}"><circle cx="78" cy="146" r="2.8"/><circle cx="86" cy="152" r="2.8"/><circle cx="72" cy="154" r="2.4"/><circle cx="162" cy="146" r="2.8"/><circle cx="154" cy="152" r="2.8"/><circle cx="168" cy="154" r="2.4"/></g><circle cx="120" cy="110" r="3.5" fill="${AMBER}"/>`,
  // bold band across the eyes
  () => `<path d="M60 126 h120" stroke="${RUST}" stroke-width="16" opacity="0.4" stroke-linecap="round"/>`,
  // vertical cheek stripes
  () => pair(`<g stroke="${RUST}" stroke-width="3.5" stroke-linecap="round"><path d="M84 138 v22 M94 140 v24 M104 140 v20"/></g>`),
];

// SIGNATURE — bone / tooth / feather necklace collar. Mostly none.
const NECKLACE = [
  () => '',
  () => '',
  // bone / tooth collar
  () => `<path d="M88 200 Q120 216 152 200" fill="none" stroke="${S}" stroke-width="2.5"/>` +
    [[92, 204, -18], [104, 210, -10], [116, 213, -4], [128, 213, 4], [140, 210, 10], [148, 204, 18]]
      .map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0 C-3 8 -3 16 0 20 C3 16 3 8 0 0 Z" fill="${BONE}" stroke="${S}" stroke-width="1.8" stroke-linejoin="round"/></g>`).join(''),
  // beaded cord with a crystal pendant
  () => `<path d="M90 200 Q120 214 150 200" fill="none" stroke="${S}" stroke-width="2.5"/><g fill="${CRIMSON}" stroke="${S}" stroke-width="1.2">` +
    [[94, 203], [104, 208], [114, 211], [126, 211], [136, 208], [146, 203]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.4"/>`).join('') +
    `</g><path d="M120 212 L112 226 L120 240 L128 226 Z" fill="#8fd0e0" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
  // feather collar
  () => `<path d="M86 200 Q120 214 154 200" fill="none" stroke="${S}" stroke-width="2.5"/>` +
    [[98, 206, 205], [110, 210, 192], [122, 212, 180], [134, 210, 168], [146, 206, 155]]
      .map(([x, y, r], i) => feather(x, y, r, 22, FEATHERC[i % FEATHERC.length])).join(''),
  // fur collar
  () => `<path d="M74 240 C74 214 96 202 120 202 C144 202 166 214 166 240 Z" fill="#6b4a2a" stroke="${S}" stroke-width="${W}"/><g fill="none" stroke="${S}" stroke-width="2" opacity="0.5"><path d="M92 214 v22 M108 210 v26 M124 210 v26 M140 214 v22"/></g>`,
  // claw necklace with an amber centre
  () => `<path d="M90 200 Q120 214 150 200" fill="none" stroke="${S}" stroke-width="2.5"/>` +
    [[100, 208, -20], [112, 212, -8], [128, 212, 8], [140, 208, 20]]
      .map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M0 0 C-2 8 -1 16 4 20 C2 14 2 8 3 2 Z" fill="${BONE}" stroke="${S}" stroke-width="1.6" stroke-linejoin="round"/></g>`).join('') +
    `<path d="M120 212 l-6 12 l6 10 l6 -10 Z" fill="${AMBER}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
];

// Accessories — spirit companions, ritual tools, tokens. Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  // talking-stick / rattle with feathers
  () => `<g transform="translate(198 152) rotate(12)"><rect x="-4" y="-28" width="8" height="86" rx="4" fill="#7a5230" stroke="${S}" stroke-width="2.5"/><circle cx="0" cy="-34" r="12" fill="${AMBER}" stroke="${S}" stroke-width="2.5"/><circle cx="0" cy="-34" r="4" fill="${RUST}"/></g>` +
    feather(190, 190, -16, 26, FEATHERC[0]) + feather(206, 192, 12, 24, FEATHERC[3]),
  // spirit owl (glowing) upper-right
  () => `<g transform="translate(198 58)"><circle cx="0" cy="0" r="22" fill="#bfe0ff" opacity="0.28"/><path d="M-13 6 C-17 -10 -8 -21 0 -21 C8 -21 17 -10 13 6 C8 15 -8 15 -13 6 Z" fill="#d8e8f0" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M-12 -14 l-5 -9 l9 4 Z M12 -14 l5 -9 l-9 4 Z" fill="#d8e8f0" stroke="${S}" stroke-width="2" stroke-linejoin="round"/><circle cx="-6" cy="-6" r="4.5" fill="#fff" stroke="${S}" stroke-width="1.5"/><circle cx="6" cy="-6" r="4.5" fill="#fff" stroke="${S}" stroke-width="1.5"/><circle cx="-6" cy="-6" r="1.8" fill="${S}"/><circle cx="6" cy="-6" r="1.8" fill="${S}"/><path d="M0 -3 l-3 4 h6 Z" fill="${AMBER}" stroke="${S}" stroke-width="1" stroke-linejoin="round"/></g>`,
  // spirit fox (glowing) lower-left
  () => `<g transform="translate(44 172)"><circle cx="0" cy="0" r="20" fill="#ffd8a0" opacity="0.28"/><path d="M-14 8 C-18 -4 -10 -15 0 -15 C10 -15 18 -4 14 8 C8 15 -8 15 -14 8 Z" fill="${AMBER}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M-12 -10 l-5 -11 l11 6 Z M12 -10 l5 -11 l-11 6 Z" fill="${AMBER}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/><circle cx="-5" cy="-2" r="2" fill="${S}"/><circle cx="5" cy="-2" r="2" fill="${S}"/><path d="M0 2 l-3 5 h6 Z" fill="${S}"/></g>`,
  // smoking herb bundle (smudge stick)
  () => `<g transform="translate(50 208)"><rect x="-5" y="0" width="10" height="26" rx="3" fill="#7a9e5e" stroke="${S}" stroke-width="2.5"/><path d="M-5 8 l10 4 M-5 16 l10 4" stroke="${S}" stroke-width="1.5"/><circle cx="0" cy="0" r="4" fill="${AMBER}"/><g fill="none" stroke="#cfcfcf" stroke-width="3" opacity="0.55" stroke-linecap="round"><path d="M0 -6 C-8 -16 6 -26 -2 -40 C-8 -52 6 -60 0 -74"/></g></g>`,
  // floating crystal
  () => `<g transform="translate(46 120)"><circle cx="0" cy="0" r="16" fill="#c0a0ff" opacity="0.25"/><path d="M0 -18 L10 -4 L6 16 L-6 16 L-10 -4 Z" fill="#b98cff" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M0 -18 L0 16 M-10 -4 L10 -4" stroke="${S}" stroke-width="1.5" opacity="0.55"/></g>`,
  // carved totem by the shoulder
  () => `<g transform="translate(44 210)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><rect x="-12" y="-40" width="24" height="52" rx="4" fill="#8a5a3c"/><path d="M-12 -22 h24 M-12 -6 h24" stroke-width="2"/><circle cx="0" cy="-31" r="4" fill="${CRIMSON}"/><circle cx="0" cy="-14" r="4" fill="#4a7a9a"/><path d="M-8 -44 l8 -8 l8 8 Z" fill="${AMBER}"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, necklace: NECKLACE, facePaint: FACEPAINT, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, hair: HAIR, headdress: HEADDRESS, accessory: ACCESSORY };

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
  // The headdress covers the crown, so hair is suppressed when one is worn.
  const headFrag = p('headdress')();
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    neck(skin),
    ears(skin),
    head(skin),
    p('necklace')(),
    p('facePaint')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    headFrag ? '' : p('hair')(hairc),
    headFrag,
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
