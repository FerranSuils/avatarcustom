/*!
 * "basketball" — seed-composed 2D avatar style. Basketball players with a
 * flat, bold-outline look: sleeveless team jerseys with a hand-drawn generic
 * number badge (several team-colour combos), a thin headband/sweatband
 * category, hoops haircuts (high-top fade, afro, cornrows, buzz, curls,
 * locs…), wristband hints at the bottom corners, sweat drops and athletic
 * nose tape, and courtside props (an orange ball with seams, a hoop-and-net
 * corner, a sneaker, a "3" three-pointer star burst, a towel over the
 * shoulder). Avataaars-grade expression sets: dunk-scream, tongue-out drive
 * to the rim, mouthguard dangle, vomit… Authored on the shared template
 * (viewBox 0 0 240 240, face at cx=120) so every combination fits. Add
 * entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('basketball');
const S = '#111';
const W = 4;

const SKIN = ['#ffdbb4', '#f8d3b0', '#f2c6a0', '#eab188', '#e8b98c', '#dca877', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21'];
const HAIRC = ['#151515', '#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#caa14a', '#e6c878', '#e8e8e8', '#b0b0b0', '#3a2a20'];
// Court wood tones, arena purple, team red, navy, neon orange, warm-up pastels.
const BG = ['#d9a05b', '#e3b077', '#5b2c8e', '#2a2140', '#c0392b', '#22335c', '#ff8c42', '#2fa39a', '#33363b', '#f5d06e', '#7fa8d9', '#e78fb3', '#9fd0c9'];
// [primary, secondary] generic team-colour pairs for the jersey and number.
const KIT = [
  ['#c0392b', '#f4f4f4'],
  ['#2e5bd7', '#f5d06e'],
  ['#23262b', '#e04f4f'],
  ['#f4f4f4', '#23262b'],
  ['#2f7a3d', '#f5d06e'],
  ['#5b2c8e', '#f4f4f4'],
  ['#e8722a', '#23262b'],
  ['#2e4a8e', '#f4f4f4'],
];

const neck = (skin) =>
  `<path d="M104 194 L104 214 Q120 222 136 214 L136 194 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// Bare shoulders (sleeveless!) + the jersey body drawn over them.
const shoulders = (c) =>
  `<path d="M40 240 C42 216 60 206 92 203 L110 216 Q120 221 130 216 L148 203 C180 206 198 216 200 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const body = (c) =>
  `<path d="M62 240 C66 226 78 217 92 212 L120 222 L148 212 C162 217 174 226 178 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const straps = (c) =>
  `<path d="M92 212 L86 203" stroke="${c}" stroke-width="10" stroke-linecap="round"/><path d="M148 212 L154 203" stroke="${c}" stroke-width="10" stroke-linecap="round"/>`;
const trim = (c) =>
  `<path d="M92 212 L120 222 L148 212" fill="none" stroke="${c}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`;

// COLLAR — sleeveless jersey variants. Takes (a, b, skin).
const COLLAR = [
  // classic with contrast neckline trim
  (a, b, skin) => shoulders(skin) + straps(a) + body(a) + trim(b),
  // side panels
  (a, b, skin) => shoulders(skin) + straps(a) + body(a) +
    `<path d="M62 240 C66 226 78 217 92 212 L98 214 L84 240 Z" fill="${b}"/><path d="M178 240 C174 226 162 217 148 212 L142 214 L156 240 Z" fill="${b}"/>` + trim(b),
  // shaded chest band behind the number
  (a, b, skin) => shoulders(skin) + straps(a) + body(a) +
    `<rect x="88" y="228" width="64" height="9" fill="#00000024"/>` + trim(b),
  // armhole + neck piping
  (a, b, skin) => shoulders(skin) + straps(a) + body(a) +
    `<path d="M64 238 C70 224 80 216 90 213" fill="none" stroke="${b}" stroke-width="4"/><path d="M176 238 C170 224 160 216 150 213" fill="none" stroke="${b}" stroke-width="4"/>` + trim(b),
  // contrast straps
  (a, b, skin) => shoulders(skin) + straps(b) + body(a) + trim(b),
];

// Hand-drawn digits (stroke paths in a 10×16 box) — no fonts, no text nodes.
const DIGIT = {
  0: '<ellipse cx="0" cy="0" rx="4.6" ry="8"/>',
  1: '<path d="M-2.5 -4.5 L1.5 -8 L1.5 8"/>',
  2: '<path d="M-4.5 -4 C-4.5 -9.5 4.5 -9.5 4.5 -4 C4.5 0 -4.5 2 -4.5 8 L4.8 8"/>',
  3: '<path d="M-4 -6 C0 -9.5 4.5 -8.5 4.5 -4.5 C4.5 -1.5 1 -0.2 -0.5 0 C1 0.2 5 1.5 5 4.8 C5 8.8 0 10 -4.2 6.5"/>',
  5: '<path d="M4.2 -8 L-4 -8 L-4.4 -0.5 C-0.5 -2.8 4.8 -1 4.8 3.2 C4.8 7.8 -0.6 9.3 -4.4 6.2"/>',
  7: '<path d="M-4.5 -8 L4.5 -8 L-1.5 8"/>',
  8: '<circle cx="0" cy="-4.2" r="3.9"/><circle cx="0" cy="4.4" r="4.4"/>',
};
const digits = (n, color, sw = 3) => {
  const s = String(n);
  const off = (s.length - 1) * 6.5;
  return `<g fill="none" stroke="${color}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">` +
    [...s].map((d, i) => `<g transform="translate(${i * 13 - off} 0)">${DIGIT[d]}</g>`).join('') + '</g>';
};

// NUMBER — the generic jersey number badge on the chest. Takes (color).
const NUMBER = [1, 3, 5, 7, 8, 10, 12, 0].map(
  (n) => (c) => `<g transform="translate(120 231.5) scale(0.85)">${digits(n, c, 3.4)}</g>`
);

// WRIST — wristband hints on forearm stubs at the bottom corners. Takes (skin, c predefined).
const wristPair = (skin, c) => {
  const one =
    `<g stroke="${S}" stroke-width="3.5" stroke-linejoin="round"><path d="M14 240 L15 226 C21 218 37 218 43 226 L44 240 Z" fill="${skin}"/>` +
    `<rect x="9" y="224" width="40" height="13" rx="6" fill="${c}"/></g>` +
    `<path d="M21 227 v8 M29 227 v8 M37 227 v8" stroke="#00000030" stroke-width="2"/>`;
  return one + `<g transform="translate(240 0) scale(-1 1)">${one}</g>`;
};
const WRIST = [
  () => '',
  () => '',
  (skin) => wristPair(skin, '#d64545'),
  (skin) => wristPair(skin, '#f4f4f4'),
  (skin) => wristPair(skin, '#2e4a8e'),
  (skin) => wristPair(skin, '#e8722a'),
];

// HAIR — hoops cuts, always shown (the headband sits ON the hair). Takes (c).
const HAIR = [
  // shaved / bald
  () => '',
  // high-top fade
  (c) => `<path d="M74 90 L78 30 L162 30 L166 90 C146 80 94 80 74 90 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M82 44 H158 M80 58 H160" stroke="#00000022" stroke-width="2.5"/>`,
  // afro — big round crown that stays above the brows so the eyes read clearly
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="70" cy="88" r="20"/><circle cx="170" cy="88" r="20"/><circle cx="84" cy="54" r="22"/><circle cx="156" cy="54" r="22"/><circle cx="120" cy="40" r="25"/><path d="M56 100 C56 62 84 40 120 40 C156 40 184 62 184 100 C184 88 170 82 150 84 C150 70 90 70 90 84 C70 82 56 88 56 100 Z"/></g>`,
  // cornrows
  (c) => `<path d="M56 116 C56 72 84 46 120 46 C156 46 184 72 184 116 C184 100 170 88 150 90 C150 78 90 78 90 90 C70 88 56 100 56 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><g fill="none" stroke="${S}" stroke-width="2" opacity="0.55"><path d="M96 50 Q90 68 94 88"/><path d="M112 46 Q108 66 111 86"/><path d="M128 46 Q126 66 129 86"/><path d="M144 50 Q142 68 146 88"/><path d="M80 58 Q74 74 78 92"/><path d="M160 58 Q158 74 162 92"/></g>`,
  // buzz cut
  (c) => `<path d="M56 118 C56 72 84 46 120 46 C156 46 184 72 184 118 C184 104 172 92 150 92 C150 80 90 80 90 92 C68 92 56 104 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" opacity="0.9"/>`,
  // short curls
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M56 114 C56 74 84 50 120 50 C156 50 184 74 184 114 C184 100 170 90 150 92 C150 80 90 80 90 92 C70 90 56 100 56 114 Z"/><circle cx="78" cy="82" r="12"/><circle cx="98" cy="66" r="13"/><circle cx="120" cy="60" r="13"/><circle cx="142" cy="66" r="13"/><circle cx="162" cy="82" r="12"/></g>`,
  // locs
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M54 116 C54 68 84 44 120 44 C156 44 186 68 186 116 C186 96 168 84 150 86 C150 68 90 68 90 86 C72 84 54 96 54 116 Z"/><rect x="44" y="110" width="12" height="70" rx="6"/><rect x="58" y="122" width="12" height="82" rx="6"/><rect x="170" y="122" width="12" height="82" rx="6"/><rect x="184" y="110" width="12" height="70" rx="6"/></g>`,
  // waves
  (c) => `<path d="M52 118 C52 66 82 40 120 40 C158 40 188 66 188 118 C188 96 170 78 150 82 C150 62 96 62 90 82 C70 78 52 96 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><g fill="none" stroke="#00000035" stroke-width="2"><path d="M78 76 q10 -8 20 -2 M104 62 q10 -8 20 -2 M132 64 q10 -6 18 0 M92 92 q10 -8 20 -2 M120 84 q10 -6 20 0 M150 86 q8 -6 16 0"/></g>`,
  // crown crop
  (c) => `<path d="M58 114 C58 74 86 48 120 48 C154 48 182 74 182 114 C182 102 170 92 150 92 C150 82 90 82 90 92 C70 92 58 102 58 114 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // flat top
  (c) => `<path d="M70 92 L74 46 L166 46 L170 92 C150 82 90 82 70 92 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
];

// HEADBAND — a thin sweatband arcing across the forehead ON the hair. Mostly none.
const band = (c) =>
  `<path d="M52 92 C52 92 84 76 120 76 C156 76 188 92 188 92 L186 106 C186 106 156 91 120 91 C84 91 54 106 54 106 Z" fill="${c}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>`;
const HEADBAND = [
  () => '',
  () => '',
  () => band('#f4f4f4'),
  () => band('#c0392b'),
  () => band('#2e4a8e'),
  () => band('#e8722a'),
  () => band('#23262b'),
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
  // hearts — buzzer-beater love
  () => `<g fill="#e0426e" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M98 134 C90 126 85 119 89 113 C92 108 97 109 98 114 C99 109 104 108 107 113 C111 119 106 126 98 134 Z"/><path d="M142 134 C134 126 129 119 133 113 C136 108 141 109 142 114 C143 109 148 108 151 113 C155 119 150 126 142 134 Z"/></g>`,
  // dizzy X-X — posterized
  () => `<g stroke="${S}" stroke-width="5" stroke-linecap="round"><path d="M90 118 L106 134 M106 118 L90 134"/><path d="M134 118 L150 134 M150 118 L134 134"/></g>`,
  // crying — swept in the finals
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="128" r="4.6" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="128" r="4.6" fill="${S}"/><path d="M86 140 C82 148 82 154 86 157 C90 154 90 148 86 140 Z" fill="#7ec8e3" stroke="${S}" stroke-width="2"/><path d="M154 144 C151 150 151 155 154 157 C157 155 157 150 154 144 Z" fill="#7ec8e3" stroke="${S}" stroke-width="2" opacity="0.85"/>`,
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="5" fill="${S}"/>`,
  // squint-happy
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide — ejected?!
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="128" r="4" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="128" r="4" fill="${S}"/>`,
  // closed content
  () => `<path d="M88 127 q10 7 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 127 q10 7 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M92 132 l-3 4 M104 133 l3 4 M136 133 l-3 4 M148 132 l3 4" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  // side glance — no-look pass
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="4.5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="4.5" fill="${S}"/>`,
  // game-face focus — free-throw stare
  () => `<path d="M85 121 h26" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><circle cx="98" cy="128" r="4.5" fill="${S}"/><path d="M129 121 h26" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><circle cx="142" cy="128" r="4.5" fill="${S}"/>`,
];

const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M108 141 q12 8 24 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><circle cx="110" cy="139" r="1.8" fill="${S}"/><circle cx="130" cy="139" r="1.8" fill="${S}"/>`,
];

// MARKS — sweat and athletic nose tape. Mostly none.
const MARKS = [
  () => '',
  () => '',
  // sweat drops at the temples
  () => `<g fill="#9fd8f0" stroke="${S}" stroke-width="1.8"><path d="M84 142 C80 150 80 155 84 157 C88 155 88 150 84 142 Z"/><path d="M158 138 C154 146 154 151 158 153 C162 151 162 146 158 138 Z"/></g>`,
  // athletic tape strip across the nose
  () => `<rect x="106" y="132" width="28" height="10" rx="3" fill="#f4f4f4" stroke="${S}" stroke-width="2.5"/><path d="M113 132 v10 M120 132 v10 M127 132 v10" stroke="#c9ced4" stroke-width="1.5"/>`,
  // overtime sweat — drops flying off the brow
  () => `<g fill="#9fd8f0" stroke="${S}" stroke-width="1.8"><path d="M84 142 C80 150 80 155 84 157 C88 155 88 150 84 142 Z"/><path d="M158 138 C154 146 154 151 158 153 C162 151 162 146 158 138 Z"/><path d="M70 112 C66 119 66 124 70 126 C74 124 74 119 70 112 Z"/></g><path d="M62 100 l-8 -6 M64 132 l-9 3 M176 104 l9 -5" stroke="#9fd8f0" stroke-width="3" stroke-linecap="round"/>`,
];

// MOUTH — the full avataaars-grade set, y≈154..212. Takes (skin) (chewing uses it).
const MOUTH = [
  // smile
  () => `<path d="M104 164 Q120 180 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big laugh
  () => `<path d="M102 160 Q120 168 138 160 Q136 186 120 188 Q104 186 102 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M105 162 Q120 168 135 162 L135 168 Q120 172 105 168 Z" fill="#fff" stroke="${S}" stroke-width="1.5"/><ellipse cx="120" cy="181" rx="8" ry="5" fill="#e5738a"/>`,
  // serious line
  () => `<path d="M106 167 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sad frown — airballed the game-winner
  () => `<path d="M104 173 Q120 158 136 173" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // grimace (teeth grid) — clutch free throws
  () => `<g stroke="${S}"><rect x="99" y="158" width="42" height="19" rx="7" fill="#fff" stroke-width="3.5"/><path d="M99 167.5 h42" stroke-width="2"/><path d="M110 158 v19 M120 158 v19 M130 158 v19" stroke-width="2"/></g>`,
  // tongue-out drive to the rim — the classic
  () => `<path d="M102 160 Q120 172 138 160" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M112 166 C111 186 115 194 121 194 C128 194 131 184 128 164 Q120 172 112 166 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M121 172 v14" stroke="${S}" stroke-width="1.8" opacity="0.5"/>`,
  // dunk-scream — huge open roar
  () => `<path d="M120 154 C132 154 138 165 136 179 C134 192 128 199 120 199 C112 199 106 192 104 179 C102 165 108 154 120 154 Z" fill="#5b1f2b" stroke="${S}" stroke-width="4"/><path d="M109 158 Q120 153 131 158 L130 164 Q120 160 110 164 Z" fill="#fff" stroke="${S}" stroke-width="1.5"/><path d="M112 193 Q120 197 128 193 Q126 187 120 187 Q114 187 112 193 Z" fill="#c95b70"/>`,
  // vomit — cartoonish light-green stream with drips
  () => `<path d="M104 161 Q120 156 136 161 Q137 174 120 176 Q103 174 104 161 Z" fill="#5b1f2b" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><path d="M106 168 C101 182 100 193 105 202 C112 208 128 208 135 202 C140 193 139 182 134 168 C125 174 115 174 106 168 Z" fill="#a8d96c" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><circle cx="113" cy="188" r="2.6" fill="#7fb84d"/><circle cx="125" cy="194" r="3" fill="#7fb84d"/><circle cx="119" cy="181" r="2" fill="#7fb84d"/><path d="M104 205 q-1 6 2 8" stroke="#a8d96c" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="136" cy="208" r="3.4" fill="#a8d96c" stroke="${S}" stroke-width="2"/><circle cx="98" cy="200" r="2.6" fill="#a8d96c" stroke="${S}" stroke-width="2"/>`,
  // chewing gum (cheek bulge + a tiny blown bubble)
  (skin) => `<circle cx="147" cy="163" r="11" fill="${skin}" stroke="${S}" stroke-width="3.5"/><path d="M103 169 q9 6 17 1 q9 5 17 -3" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="101" cy="178" r="4" fill="#f8a5c2" stroke="${S}" stroke-width="2"/>`,
  // disbelief wavy — that was a clean block, ref
  () => `<path d="M102 167 q5 -6 10 0 t10 0 t10 0 t8 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // mouthguard dangling from the lip
  () => `<path d="M104 165 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M128 165 L134 169" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><g transform="translate(139 174) rotate(14)"><path d="M-8 -6 Q0 -10 8 -6 Q10 0 8 4 Q0 7 -8 4 Q-10 0 -8 -6 Z" fill="#e04f4f" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M-4 -5 v8 M0 -6 v9 M4 -5 v8" stroke="#a83232" stroke-width="1.6"/></g>`,
  // whistle "swish" — pursed lips blowing
  () => `<ellipse cx="118" cy="167" rx="7" ry="8.5" fill="#7a2233" stroke="${S}" stroke-width="3.5"/><path d="M132 160 q8 -3 12 -8 M133 167 h12 M132 173 q8 3 12 8" stroke="${S}" stroke-width="2.5" fill="none" stroke-linecap="round" opacity="0.75"/>`,
];

// ACCESSORY — courtside props. Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  // orange ball with seams by the shoulder
  () => `<g transform="translate(44 198)"><circle r="25" fill="#e8722a" stroke="${S}" stroke-width="4"/><g fill="none" stroke="${S}" stroke-width="3"><path d="M-25 0 H25 M0 -25 V25 M-18 -17.5 C-6 -7 -6 7 -18 17.5 M18 -17.5 C6 -7 6 7 18 17.5"/></g></g>`,
  // hoop + net corner
  () => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="206" y="2" width="34" height="26" rx="2" fill="#f4f4f4" opacity="0.95"/><rect x="214" y="8" width="18" height="14" fill="none"/><ellipse cx="223" cy="32" rx="14" ry="5" fill="#e8722a"/></g><g stroke="#f4f4f4" stroke-width="2" fill="none" opacity="0.92"><path d="M211 35 L216 54 M223 37 L223 56 M235 35 L230 54 M212 42 h22 M214 50 h18"/></g>`,
  // high-top sneaker
  () => `<g transform="translate(197 205)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M-20 8 C-22 -6 -17 -16 -9 -16 L-5 -8 C2 -2 12 0 19 4 L19 8 Z" fill="#e04f4f"/><rect x="-21" y="8" width="41" height="6" rx="3" fill="#f4f4f4"/><path d="M-11 -8 l7 4 M-14 -3 l7 4" stroke-width="2" fill="none"/><circle cx="-14" cy="-12" r="1.6" fill="${S}"/></g>`,
  // "3" three-pointer star burst
  () => `<g transform="translate(36 58)"><path d="M0 -20 L5 -7 L19 -6 L8 2 L12 16 L0 8 L-12 16 L-8 2 L-19 -6 L-5 -7 Z" fill="#f5c542" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><g fill="none" stroke="${S}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(0 -1) scale(0.85)">${DIGIT[3]}</g></g></g>`,
  // towel over the shoulder
  () => `<g stroke="${S}" stroke-width="3.5" stroke-linejoin="round"><path d="M146 240 L146 208 C154 202 168 203 176 209 L176 240 Z" fill="#f4f4f4"/></g><path d="M153 212 v28 M168 211 v29" stroke="#7fa8d9" stroke-width="2.5" opacity="0.85"/>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, kit: KIT, collar: COLLAR, number: NUMBER, wrist: WRIST, hair: HAIR, headband: HEADBAND, brows: BROWS, eyes: EYES, nose: NOSE, marks: MARKS, mouth: MOUTH, accessory: ACCESSORY };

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
    p('collar')(kitA, kitB, skin),
    p('number')(kitB),
    p('wrist')(skin),
    ears(skin),
    head(skin),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('marks')(),
    p('mouth')(skin),
    p('hair')(hairc),
    p('headband')(),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
