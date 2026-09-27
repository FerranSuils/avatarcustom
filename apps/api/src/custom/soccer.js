/*!
 * "soccer" — seed-composed 2D avatar style. Football players with a flat,
 * bold-outline look: team jerseys in classic kit patterns (vertical stripes,
 * halves, a diagonal sash, hoops, plain with a generic shield crest — generic
 * colour pairs only, no real club identities), an optional captain's armband,
 * athletic haircuts with a thin sweatband category, sweat drops / grass
 * smudges / face-paint flag stripes, and matchday props (pentagon-pattern
 * ball, golden boot, referee card held up, mini trophy, goal-net corner).
 * Avataaars-grade expression sets: GOOOL scream, penalty-shootout tears,
 * vomit, gum bubble, whistle… Authored on the shared template (viewBox
 * 0 0 240 240, face at cx=120) so every combination fits. Add entries to
 * any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('soccer');
const S = '#111';
const W = 4;

const SKIN = ['#ffdbb4', '#f8d3b0', '#f2c6a0', '#eab188', '#e8b98c', '#dca877', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21'];
const HAIRC = ['#151515', '#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#caa14a', '#e6c878', '#e8e8e8', '#b0b0b0', '#3a2a20'];
// Pitch greens, stadium night, team reds/blues, gold, terrace pastels.
const BG = ['#3f9e4d', '#2f7a3d', '#7cc98a', '#22335c', '#31456e', '#d95757', '#5b8bd0', '#f5d06e', '#b6e3f4', '#33363b', '#eef1f6', '#caa9d9', '#ffb066'];
// [primary, secondary] generic kit colour pairs — deliberately NOT real club identities.
const KIT = [
  ['#d64545', '#f4f4f4'],
  ['#2e5bd7', '#f4f4f4'],
  ['#f4f4f4', '#23262b'],
  ['#2f9e57', '#f4f4f4'],
  ['#f5c542', '#2e4a8e'],
  ['#7a3ba0', '#f4f4f4'],
  ['#e8722a', '#23262b'],
  ['#23262b', '#f4f4f4'],
];

const neck = (skin) =>
  `<path d="M104 194 L104 214 Q120 222 136 214 L136 194 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// Jersey silhouette covering the shoulders, with a crew-neck notch.
const shoulders = (c) =>
  `<path d="M40 240 C42 216 60 206 92 203 L110 216 Q120 221 130 216 L148 203 C180 206 198 216 200 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const crew = (c) =>
  `<path d="M92 203 L110 216 Q120 221 130 216 L148 203" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`;

// COLLAR — the signature jersey with classic kit patterns. Takes (a, b).
const COLLAR = [
  // vertical stripes
  (a, b) => shoulders(a) +
    `<rect x="58" y="217" width="13" height="23" fill="${b}"/><rect x="85.5" y="217" width="13" height="23" fill="${b}"/>` +
    `<rect x="113.5" y="226" width="13" height="14" fill="${b}"/>` +
    `<rect x="141.5" y="217" width="13" height="23" fill="${b}"/><rect x="169" y="217" width="13" height="23" fill="${b}"/>` + crew(b),
  // halves
  (a, b) => shoulders(a) +
    `<path d="M120 222 L120 240 L200 240 C198 216 180 206 148 203 L130 216 Q120 221 120 222 Z" fill="${b}"/>` +
    `<path d="M92 203 L110 216 Q120 221 130 216 L148 203" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`,
  // diagonal sash
  (a, b) => shoulders(a) +
    `<path d="M84 205 L106 203 L196 232 L196 240 L178 240 L80 212 Z" fill="${b}"/>` + crew(b),
  // plain with a generic shield crest and a star
  (a, b) => shoulders(a) + crew(b) +
    `<path d="M86 216 h16 v10 q0 8 -8 10 q-8 -2 -8 -10 Z" fill="${b}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<path d="M94 220 l1.8 3.7 4 .6 -2.9 2.8 .7 4 -3.6 -1.9 -3.6 1.9 .7 -4 -2.9 -2.8 4 -.6 Z" fill="${a}"/>`,
  // hoops
  (a, b) => shoulders(a) +
    `<rect x="46" y="224" width="148" height="8" fill="${b}"/><rect x="44" y="234" width="152" height="6" fill="${b}"/>` + crew(b),
  // plain with a contrast v-neck
  (a, b) => shoulders(a) +
    `<path d="M96 204 L120 226 L144 204" fill="none" stroke="${b}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
];

// ARMBAND — captain's armband hint on the left shoulder. Mostly none.
const armband = (c) =>
  `<g transform="translate(63 221) rotate(9)"><rect x="-13" y="-9" width="26" height="18" rx="4" fill="${c}" stroke="${S}" stroke-width="3"/>` +
  `<path d="M4.5 -3.5 A5 5 0 1 0 4.5 3.5" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/></g>`;
const ARMBAND = [
  () => '',
  () => '',
  () => '',
  () => armband('#f5c542'),
  () => armband('#f4f4f4'),
];

// HAIR — athletic cuts, always shown (the sweatband sits ON the hair). Takes (c).
const HAIR = [
  // shaved / bald
  () => '',
  // buzz cut
  (c) => `<path d="M56 118 C56 72 84 46 120 46 C156 46 184 72 184 118 C184 104 172 92 150 92 C150 80 90 80 90 92 C68 92 56 104 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" opacity="0.9"/>`,
  // short crop
  (c) => `<path d="M52 118 C52 66 82 40 120 40 C158 40 188 66 188 118 C188 96 170 78 150 82 C150 62 96 62 90 82 C70 78 52 96 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // fade with a shaved part
  (c) => `<path d="M58 114 C58 74 86 48 120 48 C154 48 182 74 182 114 C182 102 170 92 150 92 C150 82 90 82 90 92 C70 92 58 102 58 114 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M100 52 Q96 68 98 84" stroke="#00000045" stroke-width="3" fill="none"/>`,
  // short curls
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M56 114 C56 74 84 50 120 50 C156 50 184 74 184 114 C184 100 170 90 150 92 C150 80 90 80 90 92 C70 90 56 100 56 114 Z"/><circle cx="78" cy="82" r="12"/><circle cx="98" cy="66" r="13"/><circle cx="120" cy="60" r="13"/><circle cx="142" cy="66" r="13"/><circle cx="162" cy="82" r="12"/></g>`,
  // man-bun
  (c) => `<circle cx="120" cy="30" r="15" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 30 L120 60" stroke="${S}" stroke-width="${W}"/><path d="M58 116 C58 74 86 46 120 46 C154 46 182 74 182 116 C182 98 168 86 150 88 C150 72 90 72 90 88 C72 86 58 98 58 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // mohawk-lite over faded sides
  (c) => `<path d="M56 118 C56 74 84 48 120 48 C156 48 184 74 184 118 C184 104 172 92 150 92 C150 80 90 80 90 92 C68 92 56 104 56 118 Z" fill="${c}" opacity="0.35"/><path d="M107 90 C102 56 108 32 120 26 C132 32 138 56 133 90 Q120 82 107 90 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // sweat-matted fringe with stuck-down strands and a drip
  (c) => `<path d="M52 116 C52 66 84 42 120 42 C156 42 188 66 188 116 C188 116 180 118 172 112 C170 118 160 120 156 112 C154 118 144 120 140 112 C138 118 128 120 124 112 C122 118 112 120 108 112 C106 118 96 120 92 112 C90 118 80 120 76 112 C72 118 60 118 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M100 112 q-2 10 2 16 M124 112 q2 10 -2 16 M144 112 q2 8 -1 14" stroke="${c}" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M84 122 C81 128 81 132 84 134 C87 132 87 128 84 122 Z" fill="#9fd8f0" stroke="${S}" stroke-width="1.6"/>`,
  // cornrows
  (c) => `<path d="M56 116 C56 72 84 46 120 46 C156 46 184 72 184 116 C184 100 170 88 150 90 C150 78 90 78 90 90 C70 88 56 100 56 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><g fill="none" stroke="${S}" stroke-width="2" opacity="0.55"><path d="M96 50 Q90 68 94 88"/><path d="M112 46 Q108 66 111 86"/><path d="M128 46 Q126 66 129 86"/><path d="M144 50 Q142 68 146 88"/><path d="M80 58 Q74 74 78 92"/><path d="M160 58 Q158 74 162 92"/></g>`,
  // mullet — business up front, party in the back
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M48 126 C42 166 46 190 56 202 C64 196 66 178 64 150 Z"/><path d="M192 126 C198 166 194 190 184 202 C176 196 174 178 176 150 Z"/><path d="M52 120 C52 70 82 42 120 42 C158 42 188 70 188 116 C188 96 172 80 150 84 C150 64 118 62 108 74 C104 66 78 70 72 92 C60 96 52 106 52 120 Z"/></g>`,
];

// SWEATBAND — a thin band arcing across the forehead ON the hair. Mostly none.
const band = (c) =>
  `<path d="M52 92 C52 92 84 76 120 76 C156 76 188 92 188 92 L186 106 C186 106 156 91 120 91 C84 91 54 106 54 106 Z" fill="${c}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>`;
const SWEATBAND = [
  () => '',
  () => '',
  () => '',
  () => band('#f4f4f4'),
  () => band('#d64545'),
  () => band('#2e5bd7'),
  () => band('#f5c542'),
];

const BROWS = [
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // game-face scowl
  () => `<path d="M86 100 l24 8" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><path d="M154 100 l-24 8" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`,
  // worried
  () => `<path d="M86 108 l24 -7" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M154 108 l-24 -7" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thick and bold
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="7" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="7" stroke-linecap="round"/>`,
  // one raised
  () => `<path d="M84 98 q13 -8 26 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h26" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

// EYES — cy≈126, left cx≈98, right cx≈142. Full expression set.
const EYES = [
  // open round
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="5" fill="${S}"/>`,
  // hearts — in love with the beautiful game
  () => `<g fill="#e0426e" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M98 134 C90 126 85 119 89 113 C92 108 97 109 98 114 C99 109 104 108 107 113 C111 119 106 126 98 134 Z"/><path d="M142 134 C134 126 129 119 133 113 C136 108 141 109 142 114 C143 109 148 108 151 113 C155 119 150 126 142 134 Z"/></g>`,
  // dizzy X-X — took the tackle
  () => `<g stroke="${S}" stroke-width="5" stroke-linecap="round"><path d="M90 118 L106 134 M106 118 L90 134"/><path d="M134 118 L150 134 M150 118 L134 134"/></g>`,
  // crying — lost the final on penalties
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="128" r="4.6" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="128" r="4.6" fill="${S}"/><path d="M86 140 C82 148 82 154 86 157 C90 154 90 148 86 140 Z" fill="#7ec8e3" stroke="${S}" stroke-width="2"/><path d="M154 144 C151 150 151 155 154 157 C157 155 157 150 154 144 Z" fill="#7ec8e3" stroke="${S}" stroke-width="2" opacity="0.85"/>`,
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="5" fill="${S}"/>`,
  // squint-happy
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide — VAR check
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="128" r="4" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="128" r="4" fill="${S}"/>`,
  // closed content
  () => `<path d="M88 127 q10 7 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 127 q10 7 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M92 132 l-3 4 M104 133 l3 4 M136 133 l-3 4 M148 132 l3 4" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  // side glance — watching the linesman's flag
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="4.5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="4.5" fill="${S}"/>`,
  // game-face focus — determined half-lidded stare
  () => `<path d="M85 121 h26" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><circle cx="98" cy="128" r="4.5" fill="${S}"/><path d="M129 121 h26" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><circle cx="142" cy="128" r="4.5" fill="${S}"/>`,
];

const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M108 141 q12 8 24 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><circle cx="110" cy="139" r="1.8" fill="${S}"/><circle cx="130" cy="139" r="1.8" fill="${S}"/>`,
];

// MARKS — sweat, grass smudge, face-paint flag stripes. Mostly none.
const MARKS = [
  () => '',
  () => '',
  // sweat drops at the temples
  () => `<g fill="#9fd8f0" stroke="${S}" stroke-width="1.8"><path d="M84 142 C80 150 80 155 84 157 C88 155 88 150 84 142 Z"/><path d="M158 138 C154 146 154 151 158 153 C162 151 162 146 158 138 Z"/></g>`,
  // grass smudge on the cheek after the slide tackle
  () => `<g opacity="0.85"><path d="M148 154 q8 -4 14 0 q6 4 2 8 q-8 4 -14 0 q-5 -4 -2 -8 Z" fill="#4f9e49"/><path d="M147 158 l-5 -6 M154 160 l-2 -8 M160 158 l3 -7" stroke="#3c7a38" stroke-width="2.5" stroke-linecap="round"/></g>`,
  // face-paint flag stripes on the left cheek (generic colours)
  () => `<g transform="translate(82 150) rotate(-6)"><rect x="-11" y="-7" width="22" height="7" fill="#e03131"/><rect x="-11" y="0" width="22" height="7" fill="#f5c542"/><rect x="-11" y="-7" width="22" height="14" fill="none" stroke="${S}" stroke-width="2"/></g>`,
  // face-paint stripes on both cheeks (generic colours)
  () => `<g transform="translate(82 150) rotate(-5)"><rect x="-10" y="-7" width="7" height="14" fill="#2e5bd7"/><rect x="-3" y="-7" width="7" height="14" fill="#f4f4f4"/><rect x="4" y="-7" width="7" height="14" fill="#2e5bd7"/><rect x="-10" y="-7" width="21" height="14" fill="none" stroke="${S}" stroke-width="2"/></g><g transform="translate(158 150) rotate(5)"><rect x="-10" y="-7" width="7" height="14" fill="#2e5bd7"/><rect x="-3" y="-7" width="7" height="14" fill="#f4f4f4"/><rect x="4" y="-7" width="7" height="14" fill="#2e5bd7"/><rect x="-10" y="-7" width="21" height="14" fill="none" stroke="${S}" stroke-width="2"/></g>`,
];

// MOUTH — the full avataaars-grade set, y≈154..212. Takes (skin) (chewing uses it).
const MOUTH = [
  // smile
  () => `<path d="M104 164 Q120 180 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big laugh
  () => `<path d="M102 160 Q120 168 138 160 Q136 186 120 188 Q104 186 102 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M105 162 Q120 168 135 162 L135 168 Q120 172 105 168 Z" fill="#fff" stroke="${S}" stroke-width="1.5"/><ellipse cx="120" cy="181" rx="8" ry="5" fill="#e5738a"/>`,
  // serious line
  () => `<path d="M106 167 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sad frown — lost the final
  () => `<path d="M104 173 Q120 158 136 173" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // grimace (teeth grid) — watching the penalty
  () => `<g stroke="${S}"><rect x="99" y="158" width="42" height="19" rx="7" fill="#fff" stroke-width="3.5"/><path d="M99 167.5 h42" stroke-width="2"/><path d="M110 158 v19 M120 158 v19 M130 158 v19" stroke-width="2"/></g>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 170 C114 182 118 187 122 187 C127 187 130 181 128 169 Q121 174 114 170 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // GOOOL scream — huge open shout
  () => `<path d="M120 154 C132 154 138 165 136 179 C134 192 128 199 120 199 C112 199 106 192 104 179 C102 165 108 154 120 154 Z" fill="#5b1f2b" stroke="${S}" stroke-width="4"/><path d="M109 158 Q120 153 131 158 L130 164 Q120 160 110 164 Z" fill="#fff" stroke="${S}" stroke-width="1.5"/><path d="M112 193 Q120 197 128 193 Q126 187 120 187 Q114 187 112 193 Z" fill="#c95b70"/>`,
  // vomit — cartoonish light-green stream with drips
  () => `<path d="M104 161 Q120 156 136 161 Q137 174 120 176 Q103 174 104 161 Z" fill="#5b1f2b" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><path d="M106 168 C101 182 100 193 105 202 C112 208 128 208 135 202 C140 193 139 182 134 168 C125 174 115 174 106 168 Z" fill="#a8d96c" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><circle cx="113" cy="188" r="2.6" fill="#7fb84d"/><circle cx="125" cy="194" r="3" fill="#7fb84d"/><circle cx="119" cy="181" r="2" fill="#7fb84d"/><path d="M104 205 q-1 6 2 8" stroke="#a8d96c" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="136" cy="208" r="3.4" fill="#a8d96c" stroke="${S}" stroke-width="2"/><circle cx="98" cy="200" r="2.6" fill="#a8d96c" stroke="${S}" stroke-width="2"/>`,
  // eating / chewing (cheek bulge + crumbs of the half-time orange)
  (skin) => `<circle cx="147" cy="163" r="11" fill="${skin}" stroke="${S}" stroke-width="3.5"/><path d="M103 169 q9 6 17 1 q9 5 17 -3" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="99" cy="180" r="1.8" fill="#e8722a"/><circle cx="143" cy="182" r="1.8" fill="#e8722a"/>`,
  // disbelief wavy — that was never offside
  () => `<path d="M102 167 q5 -6 10 0 t10 0 t10 0 t8 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // gum-bubble blow
  () => `<path d="M104 166 q8 6 16 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="136" cy="172" r="12" fill="#f8a5c2" stroke="${S}" stroke-width="3"/><circle cx="132" cy="168" r="3" fill="#ffffff" opacity="0.6"/>`,
  // whistling to the ref (pursed lips + notes)
  () => `<ellipse cx="118" cy="167" rx="7" ry="8.5" fill="#7a2233" stroke="${S}" stroke-width="3.5"/><g stroke="${S}" stroke-width="2.5" stroke-linecap="round"><path d="M143.5 158 V146 M151.5 155 V143.5 M143.5 146 L151.5 143.5" fill="none"/></g><circle cx="141" cy="158" r="3" fill="${S}"/><circle cx="149" cy="155" r="3" fill="${S}"/>`,
];

// ACCESSORY — matchday props. Takes (skin) (the card-holding fist uses it).
const card = (skin, fill) =>
  `<g transform="translate(206 166)"><rect x="-11" y="-28" width="24" height="32" rx="3" fill="${fill}" stroke="${S}" stroke-width="3" transform="rotate(8)"/>` +
  `<circle cx="0" cy="14" r="10" fill="${skin}" stroke="${S}" stroke-width="3.5"/><path d="M-6 11 h12 M-6 16 h11" stroke="${S}" stroke-width="2" fill="none"/></g>`;
const ACCESSORY = [
  () => '',
  () => '',
  // classic pentagon-pattern ball by the shoulder
  () => `<g transform="translate(44 200)"><circle r="26" fill="#f4f4f4" stroke="${S}" stroke-width="4"/><path d="M0 -9 L8.6 -2.8 L5.3 7.3 L-5.3 7.3 L-8.6 -2.8 Z" fill="${S}"/><g stroke="${S}" stroke-width="2.5" fill="none"><path d="M0 -9 V-20 M8.6 -2.8 L19 -6.4 M5.3 7.3 L12 16 M-5.3 7.3 L-12 16 M-8.6 -2.8 L-19 -6.4"/></g><path d="M0 -26 L-5 -21 L5 -21 Z M24.7 -8 L17 -11 L20 -3 Z M15.3 21 L10 14 L20 14 Z M-15.3 21 L-10 14 L-20 14 Z M-24.7 -8 L-17 -11 L-20 -3 Z" fill="${S}"/></g>`,
  // golden boot with studs
  () => `<g transform="translate(196 206)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M-22 6 C-24 -8 -16 -14 -8 -12 L-4 -4 C4 0 14 2 20 6 L20 10 L-22 10 Z" fill="#f5c542"/><rect x="-22" y="10" width="42" height="5" rx="2.5" fill="#c9a24b"/><path d="M-10 -6 l6 3 M-14 -2 l6 3" stroke-width="2" fill="none"/><g fill="#c9a24b" stroke-width="2"><rect x="-18" y="15" width="5" height="5" rx="1.5"/><rect x="-6" y="15" width="5" height="5" rx="1.5"/><rect x="8" y="15" width="5" height="5" rx="1.5"/></g></g>`,
  // red card held up!
  (skin) => card(skin, '#e03131'),
  // yellow card held up
  (skin) => card(skin, '#f5c542'),
  // mini trophy
  () => `<g transform="translate(198 196)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M-11 -22 h22 v8 c0 9 -5 14 -11 14 c-6 0 -11 -5 -11 -14 Z" fill="#f5c542"/><path d="M-11 -18 c-8 0 -8 10 0 10 M11 -18 c8 0 8 10 0 10" fill="none"/><rect x="-4" y="0" width="8" height="7" fill="#e0b23e"/><rect x="-10" y="7" width="20" height="6" rx="2" fill="#8a5a2b"/></g>`,
  // goal-net corner
  () => `<path d="M198 4 H240 M204 4 V58" stroke="#f4f4f4" stroke-width="5" fill="none"/><g stroke="#f4f4f4" stroke-width="2" opacity="0.9" fill="none"><path d="M212 6 V54 M222 8 V62 M232 10 V70 M204 18 h36 M206 32 h34 M209 46 h31"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, kit: KIT, collar: COLLAR, armband: ARMBAND, hair: HAIR, sweatband: SWEATBAND, brows: BROWS, eyes: EYES, nose: NOSE, marks: MARKS, mouth: MOUTH, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const [kitA, kitB] = p('kit');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    neck(skin),
    p('collar')(kitA, kitB),
    p('armband')(),
    ears(skin),
    head(skin),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('marks')(),
    p('mouth')(skin),
    p('hair')(hairc),
    p('sweatband')(),
    p('accessory')(skin),
  ];
  return svgDoc(options.size, layers);
}
