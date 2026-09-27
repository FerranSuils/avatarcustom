/*!
 * "bear" — seed-composed 2D avatar style. Flat, bold-outline CUTE BEARS,
 * front-facing. Authored on the shared template (viewBox 0 0 240 240, face at
 * cx=120) so every combo lines up: eyes cy≈124 (cx 98/142), a big round MUZZLE
 * with a bear nose ~y143, mouth ~y160, round EARS on top. The signature variety
 * is fur tone + round-ear shape + sub-species markings (spectacled rings,
 * sun-bear crescent, moon-bear V), plus avataaars-grade expressions
 * (honey-eating, hearts, roar, sleepy). True bears only — the panda is its own
 * style. Add entries to any array for more variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('bear');
const S = '#2b2320';
const W = 4;
const INNER = '#e8b59c'; // warm inner ear
const MUZ = '#f0dcbf';   // muzzle cream
const NOSEC = '#33271f'; // nose
const HONEY = '#f2b62e'; // honey gold
const CREAM = '#f4e6cf'; // light species markings

// 12 true-bear fur tones (brown, black, cinnamon, polar white, grizzled,
// honey-tan, blond, umber…) — no panda.
const FUR = ['#8a5a2b', '#6f4423', '#4a3526', '#2f2a28', '#b5723a', '#c98a4b', '#d9a566', '#f2ece0', '#9c8b7a', '#7d5c3a', '#a86f45', '#5c4433'];
// Darker accents for saddle / mask shading.
const MARK = ['#4a3526', '#3a2c22', '#2e2724', '#5c3a21', '#6a4a2e', '#4a3a2c'];
// 13 cozy backdrops — forest, honey gold, snow blue, autumn, meadow…
const BG = ['#e3f0d8', '#cfe8c4', '#f7e6b0', '#fbeecb', '#d6ecf5', '#e8f4fb', '#f8d8b0', '#f2c9a0', '#dbeafe', '#e6ddf5', '#d1efe0', '#f6d9c9', '#e2e8f0'];

// Shared head oval (fur-colored face). Ears + muzzle layer on top.
const head = (fur) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${fur}" stroke="${S}" stroke-width="${W}"/>`;
const muzzle = () =>
  `<ellipse cx="120" cy="153" rx="35" ry="27" fill="${MUZ}" stroke="${S}" stroke-width="3.5"/>`;

// --- shared expression blocks (eye anchors: cy 124, cx 98 / 142) ---
const eye = (cx, r = 10) =>
  `<circle cx="${cx}" cy="124" r="${r}" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx}" cy="125.5" r="5" fill="${S}"/><circle cx="${cx - 3}" cy="120.5" r="1.9" fill="#fff"/>`;
const heart = (cx, cy) =>
  `<path d="M${cx} ${cy + 9} C${cx - 11} ${cy + 1} ${cx - 10} ${cy - 9} ${cx - 4.5} ${cy - 9} ` +
  `C${cx - 2} ${cy - 9} ${cx - 0.5} ${cy - 7} ${cx} ${cy - 4.5} C${cx + 0.5} ${cy - 7} ${cx + 2} ${cy - 9} ${cx + 4.5} ${cy - 9} ` +
  `C${cx + 10} ${cy - 9} ${cx + 11} ${cy + 1} ${cx} ${cy + 9} Z" fill="#e8476b" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const xeye = (cx, cy) =>
  `<path d="M${cx - 8} ${cy - 8} L${cx + 8} ${cy + 8} M${cx + 8} ${cy - 8} L${cx - 8} ${cy + 8}" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`;
const tear = (cx) =>
  `<path d="M${cx} 138 C${cx - 4} 148 ${cx - 4} 155 ${cx} 157 C${cx + 4} 155 ${cx + 4} 148 ${cx} 138 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;

// EYES — avataaars-grade set: open, hearts, dizzy X-X, crying, wink,
// squint-happy, surprised, closed-content, side-glance, sleepy (theme).
const EYES = [
  () => eye(98) + eye(142),
  () => heart(98, 124) + heart(142, 124),
  () => xeye(98, 124) + xeye(142, 124),
  () => eye(98) + eye(142) + tear(92) + tear(150),
  () => `<path d="M87 124 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eye(142),
  () => `<path d="M87 127 Q98 117 109 127" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 127 Q142 117 153 127" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<circle cx="97" cy="124" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="97" cy="126" r="5" fill="${S}"/><circle cx="143" cy="124" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="126" r="5" fill="${S}"/>`,
  () => `<path d="M88 121 Q98 131 108 121" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 121 Q142 131 152 121" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<circle cx="98" cy="124" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="102" cy="125" r="5" fill="${S}"/><circle cx="142" cy="124" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="146" cy="125" r="5" fill="${S}"/>`,
  () => `<path d="M86 122 q12 6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M89 129 q9 3 18 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><path d="M130 122 q12 6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M133 129 q9 3 18 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
];

// EARS — round bear ears, the signature. Takes (fur, inner). Drawn over the head
// so the rims read as round ears sitting in front of the crown.
const EARS = [
  // round classic
  (f, i) => `<circle cx="76" cy="42" r="21" fill="${f}" stroke="${S}" stroke-width="${W}"/><circle cx="164" cy="42" r="21" fill="${f}" stroke="${S}" stroke-width="${W}"/><circle cx="76" cy="44" r="10" fill="${i}"/><circle cx="164" cy="44" r="10" fill="${i}"/>`,
  // small round
  (f, i) => `<circle cx="78" cy="46" r="17" fill="${f}" stroke="${S}" stroke-width="${W}"/><circle cx="162" cy="46" r="17" fill="${f}" stroke="${S}" stroke-width="${W}"/><circle cx="78" cy="48" r="8" fill="${i}"/><circle cx="162" cy="48" r="8" fill="${i}"/>`,
  // big round
  (f, i) => `<circle cx="72" cy="38" r="26" fill="${f}" stroke="${S}" stroke-width="${W}"/><circle cx="168" cy="38" r="26" fill="${f}" stroke="${S}" stroke-width="${W}"/><circle cx="72" cy="41" r="13" fill="${i}"/><circle cx="168" cy="41" r="13" fill="${i}"/>`,
  // tall oval
  (f, i) => `<ellipse cx="76" cy="40" rx="16" ry="22" fill="${f}" stroke="${S}" stroke-width="${W}"/><ellipse cx="164" cy="40" rx="16" ry="22" fill="${f}" stroke="${S}" stroke-width="${W}"/><ellipse cx="76" cy="42" rx="8" ry="12" fill="${i}"/><ellipse cx="164" cy="42" rx="8" ry="12" fill="${i}"/>`,
  // wide-set low
  (f, i) => `<circle cx="60" cy="56" r="19" fill="${f}" stroke="${S}" stroke-width="${W}"/><circle cx="180" cy="56" r="19" fill="${f}" stroke="${S}" stroke-width="${W}"/><circle cx="60" cy="58" r="9" fill="${i}"/><circle cx="180" cy="58" r="9" fill="${i}"/>`,
  // tufted round
  (f, i) => `<circle cx="76" cy="42" r="21" fill="${f}" stroke="${S}" stroke-width="${W}"/><circle cx="164" cy="42" r="21" fill="${f}" stroke="${S}" stroke-width="${W}"/><circle cx="76" cy="44" r="10" fill="${i}"/><circle cx="164" cy="44" r="10" fill="${i}"/><g stroke="${S}" stroke-width="3" stroke-linecap="round"><path d="M69 24 l-3 -9 M76 22 v-10 M83 24 l3 -9 M157 24 l-3 -9 M164 22 v-10 M171 24 l3 -9"/></g>`,
  // perky high
  (f, i) => `<circle cx="80" cy="34" r="18" fill="${f}" stroke="${S}" stroke-width="${W}"/><circle cx="160" cy="34" r="18" fill="${f}" stroke="${S}" stroke-width="${W}"/><circle cx="80" cy="36" r="9" fill="${i}"/><circle cx="160" cy="36" r="9" fill="${i}"/>`,
  // one flopped (right ear folds down)
  (f, i) => `<circle cx="76" cy="42" r="21" fill="${f}" stroke="${S}" stroke-width="${W}"/><circle cx="76" cy="44" r="10" fill="${i}"/><path d="M150 34 C168 30 186 40 184 58 C183 70 170 74 160 70 C150 66 146 50 150 40 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><ellipse cx="165" cy="50" rx="8" ry="9" fill="${i}"/>`,
  // chubby wide
  (f, i) => `<ellipse cx="74" cy="46" rx="22" ry="18" fill="${f}" stroke="${S}" stroke-width="${W}"/><ellipse cx="166" cy="46" rx="22" ry="18" fill="${f}" stroke="${S}" stroke-width="${W}"/><ellipse cx="74" cy="48" rx="11" ry="9" fill="${i}"/><ellipse cx="166" cy="48" rx="11" ry="9" fill="${i}"/>`,
];

// PATTERN — sub-species markings. Takes (mark); cream/gold variants ignore it.
const PATTERN = [
  // solid
  () => '',
  // spectacled bear — cream rings around the eyes
  () => `<g fill="${CREAM}" stroke="${S}" stroke-width="2" opacity="0.92"><ellipse cx="98" cy="122" rx="15" ry="18"/><ellipse cx="142" cy="122" rx="15" ry="18"/></g>`,
  // sun-bear — golden chest crescent
  () => `<path d="M99 183 Q120 205 141 183" fill="none" stroke="${HONEY}" stroke-width="9" stroke-linecap="round"/>`,
  // moon-bear — cream chest V
  () => `<path d="M103 181 L120 200 L137 181" fill="none" stroke="${CREAM}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`,
  // forehead blaze
  () => `<path d="M120 58 C112 82 112 104 116 118 L124 118 C128 104 128 82 120 58 Z" fill="${CREAM}" opacity="0.85"/>`,
  // frosted grizzled flecks
  () => `<g fill="#efe6d8" opacity="0.5"><ellipse cx="86" cy="96" rx="8" ry="5"/><ellipse cx="154" cy="96" rx="8" ry="5"/><ellipse cx="70" cy="120" rx="6" ry="4"/><ellipse cx="170" cy="120" rx="6" ry="4"/><ellipse cx="120" cy="72" rx="9" ry="5"/></g>`,
  // Asiatic-style light brow spots
  () => `<circle cx="98" cy="103" r="6" fill="${CREAM}"/><circle cx="142" cy="103" r="6" fill="${CREAM}"/>`,
  // dark saddle shading on the crown (uses mark)
  (m) => `<path d="M74 92 C90 66 150 66 166 92 C150 82 90 82 74 92 Z" fill="${m}" opacity="0.35"/>`,
];

// NOSE — the big bear nose, atop the muzzle, with a philtrum to the mouth.
const NOSE = [
  // big rounded
  () => `<path d="M106 138 Q120 130 134 138 Q140 150 120 154 Q100 150 106 138 Z" fill="${NOSEC}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M120 154 v7" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // round with a shine
  () => `<ellipse cx="120" cy="143" rx="15" ry="11" fill="${NOSEC}" stroke="${S}" stroke-width="3"/><ellipse cx="114" cy="139" rx="4" ry="2.5" fill="#fff" opacity="0.45"/><path d="M120 154 v7" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // wide oval
  () => `<ellipse cx="120" cy="144" rx="17" ry="10" fill="${NOSEC}" stroke="${S}" stroke-width="3"/><path d="M120 154 v7" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // heart nose
  () => `<path d="M120 152 C112 144 104 145 104 139 C104 134 111 133 120 140 C129 133 136 134 136 139 C136 145 128 144 120 152 Z" fill="${NOSEC}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M120 152 v8" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
];

// MOUTH — avataaars-grade set. Takes (fur) for the puffed-cheek honey-eating
// variant. Includes vomit, roar/scream, tongue-out, grimace, honey-eating,
// sad, serious, smile, big laugh, disbelief wavy + honey themes.
const MOUTH = [
  // snout smile
  () => `<path d="M120 160 Q109 171 98 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M120 160 Q131 171 142 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big laugh
  () => `<path d="M100 161 Q120 169 140 161 Q138 185 120 187 Q102 185 100 161 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M109 180 Q120 174 131 180 Q120 187 109 180 Z" fill="#e5738a"/>`,
  // eating honey — puffed cheeks + a golden drip (takes fur)
  (f) => `<circle cx="94" cy="161" r="12" fill="${f}" stroke="${S}" stroke-width="3.5"/><circle cx="146" cy="161" r="12" fill="${f}" stroke="${S}" stroke-width="3.5"/><path d="M108 166 q6 6 12 0 q6 6 12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M133 169 q5 8 0 16 q-5 -7 0 -16 Z" fill="${HONEY}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/><circle cx="133" cy="190" r="2.6" fill="${HONEY}" stroke="${S}" stroke-width="1.5"/>`,
  // tongue-out blep
  () => `<path d="M104 160 Q120 171 136 160" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M113 165 C112 181 128 181 127 165 Q120 170 113 165 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // grimace — teeth grid
  () => `<rect x="98" y="156" width="44" height="18" rx="7" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M110 156 v18 M120 156 v18 M130 156 v18" stroke="${S}" stroke-width="2"/><path d="M98 165 h44" stroke="${S}" stroke-width="2"/>`,
  // vomit — green stream
  () => `<path d="M104 157 Q120 149 136 157 Q136 171 120 175 Q104 171 104 157 Z" fill="#7a2233" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><path d="M110 164 C107 177 106 189 109 198 Q120 206 131 198 C134 189 133 177 130 164 Q120 171 110 164 Z" fill="#8fce4a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><ellipse cx="115" cy="185" rx="2.6" ry="3.4" fill="#6fae37"/><ellipse cx="125" cy="191" rx="2.4" ry="3" fill="#6fae37"/>`,
  // roar / scream — huge dark open mouth with fangs
  () => `<path d="M100 155 Q120 145 140 155 Q146 179 120 193 Q94 179 100 155 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M105 156 L110 166 L115 156 Z" fill="#fff"/><path d="M135 156 L130 166 L125 156 Z" fill="#fff"/><path d="M108 185 Q120 177 132 185 Q120 191 108 185 Z" fill="#e5738a"/>`,
  // sad frown
  () => `<path d="M104 173 Q120 159 136 173" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M106 166 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy line
  () => `<path d="M102 166 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // licking honey (theme) — smile with a tongue lick + honey drop
  () => `<path d="M104 161 Q120 172 136 161" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M126 165 C134 162 139 168 134 173 C129 177 122 174 124 167 Z" fill="#e5738a" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="108" cy="167" r="3" fill="${HONEY}" stroke="${S}" stroke-width="1.5"/>`,
  // content soft "o"
  () => `<ellipse cx="120" cy="167" rx="7" ry="8" fill="#a5283b" stroke="${S}" stroke-width="3.5"/>`,
];

const BLUSH = [
  () => '',
  () => '',
  () => `<ellipse cx="80" cy="150" rx="10" ry="5.5" fill="#ff9aa2" opacity="0.6"/><ellipse cx="160" cy="150" rx="10" ry="5.5" fill="#ff9aa2" opacity="0.6"/>`,
];

// NECKWEAR — a scarf / bow at the neck (~y198). SINGLE silhouette (hat rule).
const NECKWEAR = [
  () => '',
  () => '',
  // knit scarf with a hanging tail
  () => `<path d="M76 197 Q120 216 164 197 L170 209 Q120 230 70 209 Z" fill="#c6503c" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><path d="M148 210 L176 234 L160 240 L138 220 Z" fill="#c6503c" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><g stroke="#9c3d2e" stroke-width="2" opacity="0.7"><path d="M92 206 h56"/><path d="M150 216 l14 20"/></g>`,
  // bow tie
  () => `<g transform="translate(120 203)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M0 0 L-22 -12 L-22 12 Z" fill="#e0507a"/><path d="M0 0 L22 -12 L22 12 Z" fill="#e0507a"/><rect x="-6" y="-8" width="12" height="16" rx="3" fill="#c53f66"/></g>`,
  // bandana
  () => `<path d="M80 196 Q120 212 160 196 L138 218 L120 228 L102 218 Z" fill="#4f9dd8" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><g fill="#fff" opacity="0.7"><circle cx="110" cy="206" r="2.6"/><circle cx="122" cy="211" r="2.6"/><circle cx="132" cy="206" r="2.6"/></g>`,
];

// TOPPER — small toppers perched at top-center, between the ears. Each is a
// SINGLE silhouette (hat rule). Mostly none.
const TOPPER = [
  () => '',
  () => '',
  // tiny top hat
  () => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><ellipse cx="120" cy="42" rx="26" ry="6.5" fill="#3a3a44"/><path d="M105 42 L108 18 Q120 13 132 18 L135 42 Z" fill="#3a3a44"/><path d="M106 33 h28" stroke="#d0563f" stroke-width="4"/></g>`,
  // party cone
  () => `<path d="M120 6 L104 42 L136 42 Z" fill="#e0507a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="120" cy="6" r="4.5" fill="#f2c14e" stroke="${S}" stroke-width="2"/><g fill="#f2c14e"><circle cx="113" cy="30" r="2.6"/><circle cx="126" cy="22" r="2.6"/></g>`,
  // flower tucked by the ear
  () => `<g transform="translate(150 34)" stroke="${S}" stroke-width="2"><g fill="#ef7aa0">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-8" rx="5" ry="8" transform="rotate(${a})"/>`).join('')}</g><circle cx="0" cy="0" r="4" fill="#f2c14e"/></g>`,
  // little bow on top
  () => `<g transform="translate(120 36)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M0 0 L-16 -9 L-16 9 Z" fill="#e0507a"/><path d="M0 0 L16 -9 L16 9 Z" fill="#e0507a"/><circle cx="0" cy="0" r="4" fill="#c53f66"/></g>`,
];

// PROP — themed props in the corners. Mostly none.
const PROP = [
  () => '',
  () => '',
  // honey pot (bottom-right)
  () => `<g transform="translate(196 200)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M-16 -4 Q-18 20 0 20 Q18 20 16 -4 Z" fill="#b9772e"/><rect x="-19" y="-11" width="38" height="9" rx="3" fill="#d98a2e"/><path d="M-11 -2 Q0 9 11 -2 Q0 4 -11 -2 Z" fill="${HONEY}"/><path d="M6 -2 q3 10 0 16" fill="none" stroke="${HONEY}" stroke-width="3" stroke-linecap="round"/></g>`,
  // dripping honeycomb (bottom-left)
  () => `<g transform="translate(44 200)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><g fill="${HONEY}">${[[0, 0], [14, 0], [7, 12], [21, 12], [0, 24]].map(([x, y]) => `<path d="M${x} ${y - 7} L${x + 6} ${y - 3.5} L${x + 6} ${y + 3.5} L${x} ${y + 7} L${x - 6} ${y + 3.5} L${x - 6} ${y - 3.5} Z"/>`).join('')}</g><path d="M7 30 v12" fill="none" stroke="${HONEY}" stroke-width="3" stroke-linecap="round"/><circle cx="7" cy="44" r="2.4" fill="${HONEY}"/></g>`,
  // salmon by the shoulder (bottom-right)
  () => `<g transform="translate(194 196) rotate(-18)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M-18 0 C-8 -11 10 -11 20 0 C10 11 -8 11 -18 0 Z" fill="#e8887e"/><path d="M20 0 L32 -9 L32 9 Z" fill="#e8887e"/><circle cx="-10" cy="-2" r="1.8" fill="${S}"/><path d="M-4 -6 q5 6 0 12" fill="none" stroke="${S}" stroke-width="1.5"/></g>`,
  // a little bee buzzing by the head (top-left)
  () => `<g transform="translate(46 66)" stroke="${S}" stroke-width="2" stroke-linejoin="round"><ellipse cx="0" cy="0" rx="9" ry="7" fill="#f2c14e"/><path d="M-3 -6.5 v13 M3 -6.5 v13" stroke="${S}" stroke-width="2"/><ellipse cx="-6" cy="-7" rx="6" ry="4" fill="#eaf6ff" opacity="0.9"/><ellipse cx="5" cy="-8" rx="6" ry="4" fill="#eaf6ff" opacity="0.9"/></g>`,
];

const CATS = { bg: BG, fur: FUR, markColor: MARK, pattern: PATTERN, ears: EARS, eyes: EYES, nose: NOSE, mouth: MOUTH, blush: BLUSH, neckwear: NECKWEAR, topper: TOPPER, prop: PROP };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const fur = p('fur');
  const mark = p('markColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    head(fur),
    p('pattern')(mark),
    muzzle(),
    p('ears')(fur, INNER),
    p('blush')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(fur),
    p('neckwear')(),
    p('topper')(),
    p('prop')(),
  ];
  return svgDoc(options.size, layers);
}
