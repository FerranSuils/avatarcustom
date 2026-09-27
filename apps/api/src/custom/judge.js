/*!
 * "judge" — seed-composed 2D avatar style. Court judges in the classic white
 * curled wig — a SINGLE wide silhouette: rolled top, scalloped front row and
 * tiers of side curls framing the face down past the ears — over a black robe
 * with white barrister bands, lace jabots or a gold chain of office. Half-moon
 * readers, pince-nez, a gavel by the shoulder, the scales of justice… plus the
 * full avataaars-grade expression set (motion for a vomit face: granted).
 * Authored on the shared template (viewBox 0 0 240 240, face at cx=120) so
 * every combination fits. Add entries to any array for more variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('judge');
const S = '#241f1a';
const W = 4;

// Diverse complexions.
const SKIN = ['#ffe0bd', '#ffd0a8', '#f8d3b0', '#f1c27d', '#eab188', '#e0ac69', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21'];
// Dignified hair — greys and silvers first, natural browns behind them.
const HAIRC = ['#e8e8e8', '#cfcfcf', '#b0b0b0', '#8a8f98', '#6e6e6e', '#4a3222', '#2b2b2b', '#6f4e37', '#a85a2a', '#caa14a'];
// Courtroom backdrops: mahogany, dark oak, burgundy, deep green, navy, parchment…
const BG = ['#6b3a28', '#4a2c1c', '#5c2433', '#2f4f3f', '#2b3a55', '#f0e6cc', '#efe0c4', '#39404a', '#c8a25c', '#8fa0b5', '#742d2d', '#3d5c48', '#d9c6a3'];
// Near-black robe cloths.
const ROBEC = ['#181820', '#20202c', '#241c26', '#141a20', '#2a2230'];
// Trim / sash / brooch accents.
const ACCENTC = ['#8c1d2f', '#c9a24b', '#3e5c76', '#5c2a6b', '#7a1f1f', '#2f6f6a'];
// Wig whites (a grey variant hard-codes its own tone).
const WIGC = ['#f6f3ea', '#efe9dc', '#ece5d4'];

const neck = (skin) =>
  `<path d="M104 194 L104 214 Q120 222 136 214 L136 194 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const shoulders = (c) =>
  `<path d="M26 240 C28 214 56 205 96 204 L112 220 Q120 224 128 220 L144 204 C184 205 212 214 214 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const gw = (inner) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${inner}</g>`;
// Shared low crown used by a couple of hairstyles.
const crown = (c) =>
  `<path d="M58 116 C58 74 86 46 120 46 C154 46 182 74 182 116 C182 98 168 86 150 88 C150 72 90 72 90 88 C72 86 58 98 58 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;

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

// Wig building blocks. The dome's base spans x52..188 at y96 (head is x55..185
// at y94) so the wig reads as ONE wide silhouette with the head tucked fully
// underneath — never a narrow crown with a skullcap behind it. Side curl tiers
// hang from the dome and frame the face past the ears.
const wigDome = `<path d="M52 96 C46 42 84 22 120 22 C156 22 194 42 188 96 Z"/>`;
const wigRoll = `<ellipse cx="120" cy="34" rx="24" ry="9"/>`;
const wigRow =
  `<circle cx="70" cy="87" r="9"/><circle cx="95" cy="90" r="9"/><circle cx="120" cy="92" r="9"/>` +
  `<circle cx="145" cy="90" r="9"/><circle cx="170" cy="87" r="9"/>`;
const curls = (cx, ys, r) => ys.map((y) => `<circle cx="${cx}" cy="${y}" r="${r}"/>`).join('');
const swirls = (cx, ys) =>
  `<g fill="none" stroke="${S}" stroke-width="2" opacity="0.35">${ys.map((y) => `<circle cx="${cx}" cy="${y}" r="5"/>`).join('')}</g>`;
const wigOf = (color, ys) =>
  gw(`<g fill="${color}">${wigDome}${wigRoll}${curls(57, ys, 13)}${curls(183, ys, 13)}${wigRow}</g>`) +
  swirls(57, ys) + swirls(183, ys);

// WIG — the signature. Several none entries let dignified hair show.
const WIG = [
  () => '',
  () => '',
  () => '',
  // full classic wig, four curl tiers past the ears
  (c) => wigOf(c, [104, 128, 152, 176]),
  // short-tier bench wig
  (c) => wigOf(c, [106, 130]),
  // grey working wig (seen some things)
  () => wigOf('#b6bac0', [104, 128, 152, 176]),
  // long ceremonial full-bottom wig, curls spilling onto the shoulders
  (c) => wigOf(c, [106, 132, 158, 184, 206]),
];

// HAIR — dignified styles, shown only when there is no wig. Takes (c).
const HAIR = [
  // silver bun
  (c) => `<circle cx="120" cy="30" r="14" fill="${c}" stroke="${S}" stroke-width="${W}"/>` + crown(c),
  // neat side part
  (c) => `<path d="M52 120 C52 70 82 42 120 42 C160 42 188 70 188 116 C188 96 172 80 150 84 C150 64 118 62 108 74 C104 66 78 70 72 92 C60 96 52 106 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // balding with a hopeful combover
  (c) =>
    `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M50 128 C50 110 58 99 70 96 L80 96 C86 108 86 124 82 138 C68 143 56 140 50 128 Z"/><path d="M190 128 C190 110 182 99 170 96 L160 96 C154 108 154 124 158 138 C172 143 184 140 190 128 Z"/></g>` +
    `<g fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"><path d="M78 76 C98 60 140 58 162 72"/><path d="M80 88 C102 72 140 70 160 82"/></g>`,
  // short classic waves
  (c) => `<path d="M52 118 C52 66 82 40 120 40 C158 40 188 66 188 118 C188 96 170 78 150 82 C150 62 96 62 90 82 C70 78 52 96 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // slicked straight back
  (c) =>
    `<path d="M54 112 C54 62 84 38 120 38 C156 38 186 62 186 112 C186 96 172 86 152 88 C152 74 88 74 88 88 C68 86 54 96 54 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<g stroke="${S}" stroke-width="1.8" opacity="0.35" fill="none"><path d="M84 52 C104 44 136 44 156 52"/><path d="M76 64 C100 54 140 54 164 64"/></g>`,
  // chin-length bob
  (c) => `<path d="M50 120 C50 68 84 42 120 42 C156 42 190 68 190 120 C190 150 184 168 178 180 L166 176 C172 150 170 108 150 92 C120 84 100 86 90 92 C70 108 68 150 74 176 L62 180 C56 168 50 150 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // soft senior curls
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="72" cy="78" r="24"/><circle cx="104" cy="60" r="26"/><circle cx="140" cy="60" r="26"/><circle cx="170" cy="80" r="22"/><path d="M56 110 C56 74 84 48 120 48 C156 48 186 74 186 110 C186 94 170 84 150 86 C150 70 90 70 90 86 C70 84 56 94 56 110 Z"/></g>`,
  // receding widow's peak with side patches
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M50 128 C50 108 58 97 72 95 L82 96 C87 110 87 124 83 137 C69 142 56 139 50 128 Z"/><path d="M190 128 C190 108 182 97 168 95 L158 96 C153 110 153 124 157 137 C171 142 184 139 190 128 Z"/><path d="M108 60 Q120 76 132 60 Q120 50 108 60 Z"/></g>`,
];

// ROBE — black gowns with white neckwear. Takes (robe, accent).
const bands =
  `<g fill="#f8f7f2" stroke="${S}" stroke-width="2.5" stroke-linejoin="round">` +
  `<path d="M107 206 L107 229 Q112 234 117 229 L117 206 Z"/><path d="M123 206 L123 229 Q128 234 133 229 L133 206 Z"/></g>`;
const ROBE = [
  // plain robe with barrister bands
  (o) => shoulders(o) + bands,
  // trimmed robe — accent facings down the V, bands at the neck
  (o, a) =>
    shoulders(o) +
    `<path d="M97 206 L120 229 L115 234 L92 211 Z" fill="${a}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<path d="M143 206 L120 229 L125 234 L148 211 Z" fill="${a}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    bands,
  // gold chain of office over a white collar edge
  (o) =>
    shoulders(o) +
    `<path d="M104 205 Q120 216 136 205 L139 211 Q120 224 101 211 Z" fill="#f6f4ee" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<path d="M78 216 Q120 242 162 216" fill="none" stroke="#c9a24b" stroke-width="4.5" stroke-linecap="round" stroke-dasharray="0.5 7"/>` +
    `<circle cx="120" cy="231" r="7.5" fill="#e8c15c" stroke="${S}" stroke-width="2.5"/><circle cx="120" cy="231" r="3" fill="none" stroke="#a87e2f" stroke-width="1.8"/>`,
  // ermine fur trim across the shoulders, bands at the neck
  (o) =>
    shoulders(o) +
    `<path d="M54 216 C80 200 160 200 186 216 L179 228 C152 212 88 212 61 228 Z" fill="#f4f1e8" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<g stroke="${S}" stroke-width="2.5" stroke-linecap="round" opacity="0.7"><path d="M78 215 l4 7 M120 209 l0 8 M162 215 l-4 7"/></g>` +
    bands,
  // ruffled lace jabot with a brooch
  (o, a) =>
    shoulders(o) +
    `<g fill="#f8f7f2" stroke="${S}" stroke-width="2.5" stroke-linejoin="round">` +
    `<path d="M104 205 Q120 213 136 205 L133 217 Q120 224 107 217 Z"/>` +
    `<path d="M107 217 Q120 224 133 217 L130 228 Q120 234 110 228 Z"/>` +
    `<path d="M110 228 Q120 234 130 228 L128 236 Q120 240 112 236 Z"/></g>` +
    `<circle cx="120" cy="208" r="4" fill="${a}" stroke="${S}" stroke-width="2"/>`,
];

const BROWS = [
  // soft
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // flat
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // stern angled (sustained)
  () => `<path d="M88 103 l22 4" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 107 l22 -4" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // raised, surprised
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // skeptical (one raised, one flat)
  () => `<path d="M86 98 q12 -8 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thick bushy bench brows
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

// EYES — avataaars-grade set. cy≈126, left cx≈98, right cx≈142.
const EYES = [
  // attentive round
  () => eyeO(98) + eyeO(142),
  // hearts (a beautifully argued brief)
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X (hour nine of oral argument)
  () => xeye(98, 126) + xeye(142, 126),
  // crying, one tear
  () => eyeO(98) + eyeO(142) +
    `<path d="M90 140 C86 148 86 154 90 157 C94 160 99 157 99 152 C99 148 95 144 90 140 Z" fill="#7cc4ee" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142),
  // squint-happy
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised-wide
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="4.5" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="4.5" fill="${S}"/>`,
  // closed-content
  () => `<path d="M88 123 Q98 132 108 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 123 Q142 132 152 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side-glance (watching counsel's table)
  () => `<ellipse cx="98" cy="126" rx="11" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="104" cy="127" r="4.5" fill="${S}"/><ellipse cx="142" cy="126" rx="11" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="148" cy="127" r="4.5" fill="${S}"/>`,
  // stern over-the-readers stare
  () => `<path d="M86 120 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="127" r="4.5" fill="${S}"/><path d="M130 120 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="127" r="4.5" fill="${S}"/>`,
];

// GLASSES — the courtroom wardrobe. Mostly readers.
const GLASSES = [
  () => '',
  () => '',
  // half-moon readers low on the nose, on a chain
  () => `<g fill="none" stroke="${S}" stroke-width="3.5"><path d="M84 133 a14 11 0 0 0 28 0"/><path d="M128 133 a14 11 0 0 0 28 0"/><path d="M84 133 h28 M128 133 h28"/><path d="M112 133 h16"/><path d="M84 133 l-15 -5"/><path d="M156 133 l15 -5"/></g><g fill="none" stroke="#c9a24b" stroke-width="2"><path d="M69 128 C60 140 58 152 62 162"/><path d="M171 128 C180 140 182 152 178 162"/></g>`,
  // round wire
  () => `<g fill="none" stroke="${S}" stroke-width="4"><circle cx="98" cy="126" r="16"/><circle cx="142" cy="126" r="16"/><path d="M114 126 h12"/><path d="M82 122 l-14 -4"/><path d="M158 122 l14 -4"/></g>`,
  // pince-nez on a ribbon
  () => `<g fill="none" stroke="${S}" stroke-width="3.5"><ellipse cx="99" cy="127" rx="13" ry="12"/><ellipse cx="141" cy="127" rx="13" ry="12"/><path d="M112 122 Q120 112 128 122"/></g><path d="M152 132 C166 142 170 156 168 172" fill="none" stroke="#8a6d3b" stroke-width="2"/>`,
  // thin rectangular
  () => `<g fill="none" stroke="${S}" stroke-width="4"><rect x="80" y="113" width="34" height="26" rx="5"/><rect x="126" y="113" width="34" height="26" rx="5"/><path d="M114 126 h12"/><path d="M80 121 l-14 -3"/><path d="M160 121 l14 -3"/></g>`,
];

const NOSE = [
  () => '',
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
];

// MOUTH — full avataaars-grade set (~y165). Takes the skin color for the
// chewing-cheek variant; the rest ignore it. Vomit runs over the chin to ~y205.
const MOUTH = [
  // measured smile
  () => `<path d="M104 164 Q120 180 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big laugh
  () => `<path d="M98 158 Q120 154 142 158 Q140 186 120 190 Q100 186 98 158 Z" fill="#a03a44" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 160 Q120 157 140 160 L138 167 Q120 164 102 167 Z" fill="#fff"/>`,
  // serious line
  () => `<path d="M106 167 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sad frown
  () => `<path d="M104 173 Q120 159 136 173" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // grimace (teeth grid)
  () => `<rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  // scream-open (mistrial!)
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 174 132 184 Q120 190 108 184 Z" fill="#e5738a"/>`,
  // tongue-out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // vomit — the verdict is in (green stream over the chin, onto the bands)
  () => `<path d="M103 158 Q120 150 137 158 Q137 172 120 176 Q103 172 103 158 Z" fill="#7a2233" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M109 165 C106 178 105 190 108 199 Q120 207 132 199 C135 190 134 178 131 165 Q120 172 109 165 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="186" rx="2.6" ry="3.4" fill="#7cc94e"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#7cc94e"/>` +
    `<circle cx="107" cy="205" r="3" fill="#a8e05f" stroke="${S}" stroke-width="2"/><circle cx="133" cy="203" r="2.6" fill="#a8e05f" stroke="${S}" stroke-width="2"/>`,
  // eating / chewing — recess snack cheeks (takes skin)
  (c) => `<circle cx="95" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="145" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="90" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/><ellipse cx="140" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/>`,
  // disbelief wavy (counsel, really?)
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // stern pursed frown with a chin crease (theme)
  () => `<path d="M106 170 Q120 162 134 170" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M112 182 q8 5 16 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round" opacity="0.6"/>`,
  // "ORDER! ORDER!" shout — wide open, top teeth bared (theme)
  () => `<path d="M102 156 Q120 150 138 156 Q142 178 120 184 Q98 178 102 156 Z" fill="#5c1a24" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M105 157 Q120 152 135 157 L134 163 Q120 159 106 163 Z" fill="#fff"/>`,
];

const BLUSH = [
  () => '',
  () => '',
  () => `<ellipse cx="82" cy="150" rx="9" ry="5" fill="#ff9aa2" opacity="0.5"/><ellipse cx="158" cy="150" rx="9" ry="5" fill="#ff9aa2" opacity="0.5"/>`,
];

// ACCESSORY — chambers props. Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  // wooden gavel by the shoulder
  () => `<g transform="translate(196 196) rotate(-32)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-4" y="-6" width="8" height="44" rx="3.5" fill="#a9713c"/><rect x="-17" y="-26" width="34" height="16" rx="7" fill="#8a5a30"/><path d="M-17 -18 h34" fill="none" stroke-width="2" opacity="0.5"/></g>`,
  // scales-of-justice pin on the robe
  () => `<g transform="translate(156 222)" stroke="${S}" stroke-width="2.2" stroke-linejoin="round" fill="#e8c15c"><path d="M0 -12 V8" fill="none" stroke-width="2.6"/><path d="M-11 -9 H11" fill="none" stroke-width="2.6"/><path d="M-11 -9 L-15 -1 A5.5 5.5 0 0 0 -7 -1 Z"/><path d="M11 -9 L7 -1 A5.5 5.5 0 0 0 15 -1 Z"/><circle cx="0" cy="-12" r="2.6"/><path d="M-5 8 H5" fill="none" stroke-width="2.6"/></g>`,
  // thick law tome with a ribbon bookmark
  () => `<g transform="translate(46 218) rotate(-8)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-22" y="-16" width="44" height="32" rx="3" fill="#7a3b2e"/><rect x="-22" y="-16" width="8" height="32" fill="#5c2a20"/><path d="M-10 -10 h28 M-10 10 h28" fill="none" stroke-width="2" opacity="0.5"/><path d="M8 -16 v-7 l5 4 l5 -4 v7" fill="#c94f4f" stroke-width="2"/></g>`,
  // quill by the shoulder
  () => `<g transform="translate(198 190) rotate(24)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M0 -34 C12 -22 12 2 2 22 C-8 2 -10 -20 0 -34 Z" fill="#e9e2d0"/><path d="M0 -30 L1 18" fill="none" stroke-width="1.5" opacity="0.5"/><path d="M2 22 L5 32" fill="none" stroke-width="3"/></g>`,
];

const CATS = {
  bg: BG,
  skin: SKIN,
  hairColor: HAIRC,
  robeColor: ROBEC,
  accentColor: ACCENTC,
  wigColor: WIGC,
  robe: ROBE,
  wig: WIG,
  hair: HAIR,
  brows: BROWS,
  eyes: EYES,
  glasses: GLASSES,
  nose: NOSE,
  mouth: MOUTH,
  blush: BLUSH,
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
  const robeC = p('robeColor');
  const accentC = p('accentColor');
  const wigC = p('wigColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // The wig suppresses crown hair (its side curls frame the face instead).
  const wigFrag = p('wig')(wigC);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    neck(skin),
    p('robe')(robeC, accentC),
    ears(skin),
    head(skin),
    p('blush')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    p('glasses')(),
    wigFrag ? '' : p('hair')(hairc),
    wigFrag,
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
