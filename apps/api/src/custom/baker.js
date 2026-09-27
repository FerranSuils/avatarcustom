/*!
 * "baker" — seed-composed 2D avatar style. Cozy bakery bakers in puffy
 * mushroom toques, dusted with flour. Every part is authored on the shared
 * template (viewBox 0 0 240 240, face at cx=120) so any toque + apron +
 * expression lines up. Expression-rich (avataaars-grade mouths and eyes) —
 * this baker ate too much raw dough. Add entries to any array for variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('baker');
const S = '#2a2018';
const W = 4;

const SKIN = ['#ffdbb4', '#f8d3b0', '#f1c27d', '#eab188', '#e0ac69', '#d29b68', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21', '#4a2e1c'];
const HAIRC = ['#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#b34a3a', '#caa14a', '#e6c878', '#e8e8e8', '#8a8a8a', '#d76fb0', '#5b6cc4'];
// Warm cozy bakery backdrops — cream, butter yellow, toasty brown, soft pink, mint.
const BG = ['#fdf3e2', '#fbe9c9', '#fde68a', '#f8dcc0', '#eccaa2', '#e7c39a', '#fce7f3', '#fbd6de', '#d1fae5', '#e3f4e6', '#fff7d6', '#f3e6d8', '#ffe4c8'];
const TOQUEC = ['#ffffff', '#fdfbf4', '#f7f3ea', '#fbf7ee'];
const ACCENTC = ['#d64545', '#2e86de', '#e0a000', '#2ecc71', '#8e44ad', '#d81b60', '#e67e22'];
const APRONC = ['#eef1f4', '#d64545', '#5b8bd0', '#7a9e7e', '#c98bb8', '#e0a000', '#8d6e63'];
const SHIRTC = ['#f5e9da', '#dfe8f0', '#f7d9c4', '#e3efe3', '#f0e0ee', '#efe6c8'];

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

// Toque building blocks. The band spans x54..186 (head is x55..185 at y94) so
// the puffy crown + band read as ONE wide silhouette with the head tucked
// underneath — never a narrow crown with a skullcap dome behind it.
const toqueBand = (c) => `<rect x="54" y="82" width="132" height="20" rx="9" fill="${c}"/>`;
const toqueDome = (c) =>
  `<path d="M58 90 C34 88 32 58 58 52 C56 30 90 20 105 34 C111 18 129 18 135 34 C150 20 184 30 182 52 C208 58 206 88 182 90 Z" fill="${c}"/>`;

// HAT — the signature puffy baker's toque (round mushroom puff, not the tall
// pleated chef tube). A couple of none entries let full hair styles show.
const HAT = [
  () => '',
  () => '',
  // classic mushroom puff
  (c) => gw(toqueDome(c) + toqueBand(c)),
  // floppy oversized puff, leaning left with a soft crease
  (c) => gw(`<path d="M58 90 C30 88 30 54 58 50 C52 26 88 14 106 30 C118 14 148 18 152 36 C178 28 200 46 192 68 C204 76 198 92 182 90 Z" fill="${c}"/>` + toqueBand(c)) +
    `<path d="M74 56 Q88 44 104 44" fill="none" stroke="${S}" stroke-width="2.5" opacity="0.4"/>`,
  // white puff with a colored ribbon band
  (c, a) => gw(toqueDome(c) + toqueBand(a)),
  // jauntily tilted puff
  (c) => `<g transform="rotate(-7 120 92)">${gw(toqueDome(c) + toqueBand(c))}</g>`,
  // kerchief / bandana tied at the back (zigzag hem, knot tails by the ear)
  (c, a) => gw(
    `<path d="M52 102 C52 58 84 38 120 38 C156 38 188 58 188 102 L178 96 Q169 104 160 96 Q151 104 142 96 Q133 104 124 96 Q115 104 106 96 Q97 104 88 96 Q79 104 70 96 L52 102 Z" fill="${a}"/>` +
    `<path d="M56 100 C50 112 40 116 30 116 Q40 122 50 118 Q44 128 36 132 Q52 130 58 116 Z" fill="${a}"/>`
  ) + `<g fill="#ffffff" opacity="0.7"><circle cx="96" cy="66" r="2.5"/><circle cx="126" cy="56" r="2.5"/><circle cx="150" cy="72" r="2.5"/><circle cx="112" cy="82" r="2.5"/></g>`,
  // soft bonnet with a row of puffs spilling over the band
  (c) => gw(
    toqueBand(c) +
    `<path d="M60 84 C38 82 40 56 62 52 C62 32 94 24 107 36 C113 22 127 22 133 36 C146 24 178 32 178 52 C200 56 202 82 180 84 Z" fill="${c}"/>` +
    `<g fill="${c}"><circle cx="76" cy="82" r="9"/><circle cx="98" cy="85" r="10"/><circle cx="120" cy="86" r="10"/><circle cx="142" cy="85" r="10"/><circle cx="164" cy="82" r="9"/></g>`
  ),
];

// HAIR — full styles, shown only when there is no toque. Takes (c).
const HAIR = [
  // crown swoop
  (c) => `<path d="M52 118 C52 66 82 40 120 40 C158 40 188 66 188 118 C188 96 170 78 150 82 C150 62 96 62 90 82 C70 78 52 96 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // curly mop
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="72" cy="78" r="24"/><circle cx="104" cy="60" r="26"/><circle cx="140" cy="60" r="26"/><circle cx="170" cy="80" r="22"/><path d="M56 110 C56 74 84 48 120 48 C156 48 186 74 186 110 C186 94 170 84 150 86 C150 70 90 70 90 86 C70 84 56 94 56 110 Z"/></g>`,
  // top knot bun
  (c) => `<circle cx="120" cy="30" r="15" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 30 L120 60" stroke="${S}" stroke-width="${W}"/><path d="M58 116 C58 74 86 46 120 46 C154 46 182 74 182 116 C182 98 168 86 150 88 C150 72 90 72 90 88 C72 86 58 98 58 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // scalloped fringe
  (c) => `<path d="M52 116 C52 66 84 42 120 42 C156 42 188 66 188 116 C188 116 180 118 172 112 C170 118 160 120 156 112 C154 118 144 120 140 112 C138 118 128 120 124 112 C122 118 112 120 108 112 C106 118 96 120 92 112 C90 118 80 120 76 112 C72 118 60 118 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // pigtails
  (c) => `<circle cx="52" cy="128" r="22" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="188" cy="128" r="22" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M56 116 C56 70 84 44 120 44 C156 44 184 70 184 116 C184 96 168 82 150 84 C150 68 90 68 90 84 C72 82 56 96 56 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // long wavy with side locks
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M48 120 C48 70 82 42 120 42 C158 42 192 70 192 120 C192 98 174 82 152 86 C152 66 88 66 88 86 C66 82 48 98 48 120 Z"/><path d="M50 108 C44 150 46 180 52 200 C60 190 62 176 66 158 C60 140 56 122 58 110 Z"/><path d="M190 108 C196 150 194 180 188 200 C180 190 178 176 174 158 C180 140 184 122 182 110 Z"/></g>`,
  // buzz cut
  (c) => `<path d="M56 118 C56 72 84 46 120 46 C156 46 184 72 184 118 C184 104 172 92 150 92 C150 80 90 80 90 92 C68 92 56 104 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" opacity="0.9"/>`,
  // short side part
  (c) => `<path d="M52 120 C52 70 82 42 120 42 C160 42 188 70 188 116 C188 96 172 80 150 84 C150 64 118 62 108 74 C104 66 78 70 72 92 C60 96 52 106 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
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
  // thick and bold
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

// EYES — avataaars-grade expression set (hearts, dizzy, crying, wink…).
const EYES = [
  // round open
  () => eyeO(98) + eyeO(142),
  // hearts — smitten with pastry
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X — too much sugar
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
  // side glance
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="5" fill="${S}"/>`,
  // sleepy half-lidded — the 4 a.m. bake shift
  () => `<path d="M86 124 q12 6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M89 131 q9 3 18 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><path d="M130 124 q12 6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M133 131 q9 3 18 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
];

const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M114 144 q6 5 12 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="114" cy="143" r="1.6" fill="${S}"/><circle cx="126" cy="143" r="1.6" fill="${S}"/>`,
];

// MOUTH — the full avataaars-grade set. Takes (skin) for the puffed-cheek
// eating variant; the rest ignore it. Index 5 is vomit, 6 is scream.
const MOUTH = [
  // smile
  () => `<path d="M104 163 Q120 179 136 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big toothy grin
  () => `<path d="M100 162 Q120 184 140 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 162 h40" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M112 163 v8 M120 163 v10 M128 163 v8" stroke="${S}" stroke-width="1.5"/>`,
  // open laugh
  () => `<path d="M100 160 Q120 166 140 160 Q138 186 120 188 Q102 186 100 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#fff"/>`,
  // grimace — wide rectangle with a teeth grid
  () => `<rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // vomit — cartoonish dough-green stream over the chin (index 5)
  () => `<path d="M103 158 Q120 150 137 158 Q137 172 120 176 Q103 172 103 158 Z" fill="#7a2233" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M109 165 C106 178 105 190 108 199 Q120 207 132 199 C135 190 134 178 131 165 Q120 172 109 165 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="186" rx="2.6" ry="3.4" fill="#7cc94e"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#7cc94e"/>` +
    `<circle cx="107" cy="205" r="3" fill="#a8e05f" stroke="${S}" stroke-width="2"/><circle cx="133" cy="203" r="2.6" fill="#a8e05f" stroke="${S}" stroke-width="2"/>`,
  // scream — huge dark open mouth (index 6)
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 174 132 184 Q120 190 108 184 Z" fill="#e5738a"/>`,
  // eating / chewing — puffed cheeks and a wavy closed mouth (takes skin)
  (c) => `<circle cx="95" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="145" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="90" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/><ellipse cx="140" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/>`,
  // sad frown
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M104 167 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy line
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // licking lips — tasting the batter (theme)
  () => `<path d="M104 164 Q120 177 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M126 168 C134 166 138 172 133 177 C128 181 122 178 123 172 Z" fill="#e5738a" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
];

// FLOUR — dustings of flour on the face. Mostly none.
const FLOUR = [
  () => '',
  () => '',
  // cheek dusting
  () => `<g fill="#ffffff" opacity="0.8"><ellipse cx="82" cy="150" rx="11" ry="6"/><ellipse cx="158" cy="150" rx="11" ry="6"/><circle cx="72" cy="142" r="1.8"/><circle cx="92" cy="158" r="1.8"/><circle cx="150" cy="142" r="1.8"/><circle cx="168" cy="156" r="1.8"/></g>`,
  // smudge on the nose
  () => `<ellipse cx="121" cy="139" rx="8" ry="6" fill="#ffffff" opacity="0.85"/><g fill="#ffffff" opacity="0.8"><circle cx="110" cy="132" r="1.6"/><circle cx="131" cy="130" r="1.6"/><circle cx="126" cy="147" r="1.6"/></g>`,
  // heavy dusting — cheeks, nose and brow
  () => `<g fill="#ffffff" opacity="0.75"><ellipse cx="82" cy="150" rx="12" ry="7"/><ellipse cx="158" cy="150" rx="12" ry="7"/><ellipse cx="120" cy="140" rx="8" ry="5"/><ellipse cx="100" cy="98" rx="10" ry="5"/><circle cx="140" cy="100" r="3"/><circle cx="90" cy="164" r="2"/><circle cx="152" cy="166" r="2"/><circle cx="112" cy="152" r="1.8"/></g>`,
];

const BLUSH = [
  () => '',
  () => '',
  () => `<ellipse cx="82" cy="150" rx="9" ry="5" fill="#ff9aa2" opacity="0.6"/><ellipse cx="158" cy="150" rx="9" ry="5" fill="#ff9aa2" opacity="0.6"/>`,
  () => `<circle cx="80" cy="152" r="8" fill="#ff8fa3" opacity="0.55"/><circle cx="160" cy="152" r="8" fill="#ff8fa3" opacity="0.55"/><circle cx="77" cy="149" r="2.5" fill="#fff" opacity="0.6"/><circle cx="157" cy="149" r="2.5" fill="#fff" opacity="0.6"/>`,
];

// COLLAR — bakery outfits. Takes (apron, shirt, accent).
const shoulders = (c) => `<path d="M54 240 L56 206 C84 222 156 222 184 206 L186 240 Z" fill="${c}"/>`;
const COLLAR = [
  // apron bib with straps over the shoulders and crossed ties on the bib
  (a, sh) => gw(shoulders(sh) +
    `<path d="M96 226 L68 210 L74 202 L102 218 Z" fill="${a}"/><path d="M144 226 L172 210 L166 202 L138 218 Z" fill="${a}"/>` +
    `<path d="M90 240 L90 222 Q120 232 150 222 L150 240 Z" fill="${a}"/>`) +
    `<path d="M102 228 L138 240 M138 228 L102 240" stroke="#00000028" stroke-width="3"/>`,
  // apron with a pocket and a wooden spoon peeking out
  (a, sh) => gw(shoulders(sh) + `<path d="M88 240 L88 216 Q120 226 152 216 L152 240 Z" fill="${a}"/>`) +
    `<g transform="rotate(16 138 220)"><rect x="135" y="206" width="6" height="22" rx="3" fill="#a86e3c" stroke="${S}" stroke-width="2"/><ellipse cx="138" cy="203" rx="6" ry="7" fill="#a86e3c" stroke="${S}" stroke-width="2"/></g>` +
    `<rect x="104" y="228" width="32" height="12" rx="3" fill="#00000018"/>`,
  // rolled-sleeve work shirt with cuffs
  (a, sh) => gw(shoulders(sh) + `<rect x="54" y="228" width="26" height="12" rx="5" fill="${sh}"/><rect x="160" y="228" width="26" height="12" rx="5" fill="${sh}"/><path d="M104 208 L120 224 L136 208" fill="none"/>`),
  // shirt with a knotted neckerchief
  (a, sh, ac) => gw(shoulders(sh) + `<path d="M96 206 Q120 220 144 206 L130 230 Q120 236 110 230 Z" fill="${ac}"/>`),
  // buttoned chest
  (a, sh) => gw(shoulders(sh)) + `<path d="M120 214 L120 240" stroke="${S}" stroke-width="2.5"/><circle cx="120" cy="222" r="3.5" fill="#fff" stroke="${S}" stroke-width="2"/><circle cx="120" cy="234" r="3.5" fill="#fff" stroke="${S}" stroke-width="2"/>`,
];

// ACCESSORY — bakery props by the shoulders. Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  // baguette by the shoulder
  () => `<g transform="translate(194 200) rotate(-38)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-11" y="-36" width="22" height="72" rx="11" fill="#d99a4e"/><path d="M-6 -22 l12 5 M-6 -6 l12 5 M-6 10 l12 5" fill="none" stroke-width="2.5"/></g>`,
  // croissant
  () => `<g transform="translate(190 198)" stroke="${S}" stroke-width="3" stroke-linejoin="round" fill="#e0a45c"><ellipse cx="0" cy="-2" rx="13" ry="11"/><ellipse cx="-17" cy="4" rx="9" ry="7" transform="rotate(-30 -17 4)"/><ellipse cx="17" cy="4" rx="9" ry="7" transform="rotate(30 17 4)"/></g>`,
  // frosted cupcake with a cherry
  () => `<g transform="translate(48 202)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M-16 2 L-12 22 L12 22 L16 2 Z" fill="#e78fb3"/><path d="M-14 8 L-11 22 M0 4 L0 22 M14 8 L11 22" fill="none" stroke-width="2"/><path d="M-16 2 Q-18 -10 -8 -10 Q-10 -20 2 -18 Q6 -26 12 -18 Q22 -16 16 -6 Q22 0 16 2 Z" fill="#fdf1e0"/><circle cx="2" cy="-22" r="3.5" fill="#d64545"/></g>`,
  // rolling pin
  () => `<g transform="translate(196 198) rotate(40)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-9" y="-26" width="18" height="52" rx="8" fill="#c98d54"/><rect x="-4" y="-40" width="8" height="14" rx="4" fill="#a86e3c"/><rect x="-4" y="26" width="8" height="14" rx="4" fill="#a86e3c"/></g>`,
  // oven mitt
  () => `<g transform="translate(46 206) rotate(-12)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M-12 22 L-12 -6 Q-12 -18 -2 -18 Q8 -18 8 -8 Q16 -12 18 -4 Q20 2 12 6 L12 22 Z" fill="#d64545"/><rect x="-14" y="18" width="28" height="10" rx="4" fill="#f2e6d8"/></g>`,
  // smudge of chocolate by the mouth
  () => `<path d="M136 172 q10 -2 12 6 q-2 7 -10 5 q-6 -2 -2 -11 Z" fill="#7a4a21" opacity="0.85"/><circle cx="146" cy="184" r="2.2" fill="#7a4a21" opacity="0.8"/>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, toqueColor: TOQUEC, accentColor: ACCENTC, apronColor: APRONC, shirtColor: SHIRTC, hat: HAT, hair: HAIR, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, flour: FLOUR, blush: BLUSH, collar: COLLAR, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const toqueC = p('toqueColor');
  const accentC = p('accentColor');
  const apronC = p('apronColor');
  const shirtC = p('shirtColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // The toque hides the crown hair so buns and pigtails don't poke through.
  const hatFrag = p('hat')(toqueC, accentC);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    neck(skin),
    ears(skin),
    head(skin),
    p('collar')(apronC, shirtC, accentC),
    p('blush')(),
    p('flour')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    hatFrag ? '' : p('hair')(hairc),
    hatFrag,
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
