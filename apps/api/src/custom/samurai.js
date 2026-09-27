/*!
 * "samurai" — seed-composed 2D avatar style. Feudal-Japan warriors:
 * kabuto helmets with golden crests, topknots (chonmage), stern faces,
 * mempo face-guards. All parts authored on one template
 * (viewBox 0 0 240 240, face at cx=120) so every combination fits.
 * Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('samurai');
const S = '#1b1712';
const W = 4;
const GOLD = '#d4af37';

const SKIN = ['#ffdbb4', '#f8d3b0', '#eab188', '#c68642', '#8d5524', '#5c3a21', '#e8b98c', '#7a4a2b'];
const HAIRC = ['#1c1c1c', '#2b2b2b', '#3a2a1e', '#4a3222', '#5b5b5b', '#8a8a8a'];
// Lacquered iron / leather armour tones for kabuto + mempo.
const ARMOR = ['#37485a', '#7b241c', '#17202a', '#4a3f35', '#2f4a3a', '#5d4037', '#26303a'];
const BG = ['#2c3e50', '#7b241c', '#1c2833', '#4d5d3a', '#5b2c47', '#c0673b', '#16697a', '#d9c6a5', '#3d4451', '#6b2737'];

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// Shared kabuto bowl + neck-guard (shikoro) + golden side-flaps. Crest variants
// call this then mount a maedate (golden ornament) on the brow.
const kabuto = (c) =>
  `<path d="M40 158 C30 118 40 70 120 70 C200 70 210 118 200 158 C196 130 180 116 166 114 L74 114 C60 116 44 130 40 158 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<path d="M46 140 C60 128 180 128 194 140 M50 152 C64 142 176 142 190 152" fill="none" stroke="${GOLD}" stroke-width="2" opacity="0.7"/>` +
  `<path d="M40 152 C36 122 42 108 62 104 L72 130 C60 134 48 142 46 156 Z" fill="${GOLD}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
  `<path d="M200 152 C204 122 198 108 178 104 L168 130 C180 134 192 142 194 156 Z" fill="${GOLD}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
  `<path d="M56 106 C56 52 84 30 120 30 C156 30 184 52 184 106 C160 96 80 96 56 106 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<path d="M120 32 L120 100 M94 34 C88 62 90 88 98 102 M146 34 C152 62 150 88 142 102" fill="none" stroke="${GOLD}" stroke-width="2.5" opacity="0.85"/>` +
  `<path d="M50 94 C82 86 158 86 190 94 L188 104 C158 96 82 96 52 104 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<circle cx="120" cy="34" r="6" fill="${GOLD}" stroke="${S}" stroke-width="2"/>`;

const HELMET = [
  () => '',
  // kuwagata — twin golden V-blades flanking a sun disc
  (c) => kabuto(c) + `<g fill="${GOLD}" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M110 96 C104 72 96 48 84 26 C92 30 98 38 102 48 C110 68 114 84 116 94 Z"/><path d="M130 96 C136 72 144 48 156 26 C148 30 142 38 138 48 C130 68 126 84 124 94 Z"/></g><circle cx="120" cy="92" r="10" fill="${GOLD}" stroke="${S}" stroke-width="3"/><circle cx="120" cy="92" r="4" fill="${S}"/>`,
  // crescent moon maedate (horns up)
  (c) => kabuto(c) + `<path d="M90 90 A34 34 0 0 1 150 90 A24 24 0 0 0 90 90 Z" fill="${GOLD}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // branching golden antlers
  (c) => kabuto(c) + `<g fill="none" stroke="${GOLD}" stroke-width="6" stroke-linecap="round"><path d="M110 96 C100 76 90 66 74 58"/><path d="M96 80 L80 74"/><path d="M104 88 L88 86"/><path d="M130 96 C140 76 150 66 166 58"/><path d="M144 80 L160 74"/><path d="M136 88 L152 86"/></g>`,
  // sun disc + tall spike
  (c) => kabuto(c) + `<circle cx="120" cy="92" r="12" fill="${GOLD}" stroke="${S}" stroke-width="3"/><path d="M116 92 L118 36 L120 28 L122 36 L124 92 Z" fill="${GOLD}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // wide buffalo horns sweeping to the corners
  (c) => kabuto(c) + `<g fill="${GOLD}" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M104 100 C78 94 58 76 50 50 C66 64 84 74 100 80 C98 88 100 94 104 100 Z"/><path d="M136 100 C162 94 182 76 190 50 C174 64 156 74 140 80 C142 88 140 94 136 100 Z"/></g>`,
];

// Topknot / chonmage — only shown when no helmet.
const HAIR = [
  () => '',
  // chonmage — receded pate with a folded topknot on the crown
  (c) => `<path d="M58 120 C58 82 82 60 120 60 C158 60 182 82 182 120 C182 102 168 92 150 94 C150 80 90 80 90 94 C72 92 58 102 58 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><rect x="110" y="34" width="20" height="30" rx="9" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // full topknot — fuller hair with a high round knot
  (c) => `<path d="M54 118 C54 72 84 46 120 46 C156 46 186 72 186 118 C186 98 170 86 150 88 C150 72 90 72 90 88 C70 86 54 98 54 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="120" cy="34" r="14" fill="${c}" stroke="${S}" stroke-width="${W}"/><rect x="114" y="34" width="12" height="16" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // ronin — loose crown with hanging side locks
  (c) => `<path d="M52 130 C48 78 82 44 120 44 C158 44 192 78 188 130 C188 104 172 90 150 92 C150 74 90 74 90 92 C68 90 52 104 52 130 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M52 120 C46 156 50 184 58 200 L74 150 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M188 120 C194 156 190 184 182 200 L166 150 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // high ponytail with a sweeping tail
  (c) => `<path d="M56 118 C56 74 84 48 120 48 C156 48 184 74 184 118 C184 100 170 88 150 90 C150 74 90 74 90 90 C70 88 56 100 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><rect x="112" y="20" width="16" height="30" rx="8" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 22 C142 18 152 32 152 54 C152 72 148 86 142 98 C146 78 144 54 132 40 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

// Stern, disciplined brows.
const BROWS = [
  // angry V — inner ends low toward the nose
  () => `<path d="M84 100 L112 110 M156 100 L128 110" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  () => `<path d="M84 106 h28 M128 106 h28" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // furrowed
  () => `<path d="M84 104 q14 -3 28 5 M156 104 q-14 -3 -28 5" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // sharp thin blades
  () => `<path d="M82 102 l30 8 M158 102 l-30 8" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // heavy flat
  () => `<path d="M84 108 q14 -6 28 0 M128 108 q14 6 28 0" fill="none" stroke="${S}" stroke-width="7" stroke-linecap="round"/>`,
];

// Stern, focused eyes.
const EYES = [
  () => `<path d="M85 126 Q98 118 111 126 Q98 132 85 126 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="99" cy="126" r="4.5" fill="${S}"/><path d="M129 126 Q142 118 155 126 Q142 132 129 126 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="141" cy="126" r="4.5" fill="${S}"/>`,
  // fierce angled
  () => `<path d="M86 122 L110 128 L108 133 L88 130 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="100" cy="128" r="4" fill="${S}"/><path d="M154 122 L130 128 L132 133 L152 130 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="140" cy="128" r="4" fill="${S}"/>`,
  // intense with heavy upper lid
  () => `<circle cx="99" cy="127" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="128" r="4.5" fill="${S}"/><path d="M88 121 q11 -5 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="141" cy="127" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="141" cy="128" r="4.5" fill="${S}"/><path d="M130 121 q11 -5 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // calm meditative (closed)
  () => `<path d="M86 126 q12 5 24 0 M130 126 q12 5 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // wide alert
  () => `<circle cx="99" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="126" r="5" fill="${S}"/><circle cx="141" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="141" cy="126" r="5" fill="${S}"/>`,
  // narrow slit
  () => `<path d="M86 127 h24 M130 127 h24" stroke="${S}" stroke-width="5" stroke-linecap="round"/><circle cx="98" cy="126" r="3" fill="${S}"/><circle cx="142" cy="126" r="3" fill="${S}"/>`,
];

const NOSE = [
  () => '',
  () => `<path d="M120 130 L116 148 q4 4 8 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<path d="M118 128 L114 150 h12" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>`,
  () => `<path d="M112 146 q8 6 16 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
];

const MOUTH = [
  // firm straight line
  () => `<path d="M104 166 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // determined frown
  () => `<path d="M106 170 Q120 160 134 170" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // small neutral
  () => `<path d="M110 166 q10 4 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // gritted teeth (war cry)
  () => `<path d="M104 162 L136 162 L132 173 L108 173 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M112 162 v11 M120 162 v11 M128 162 v11" stroke="${S}" stroke-width="2"/>`,
  // pressed downturned
  () => `<path d="M106 168 q14 -2 28 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M108 172 q12 4 24 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // open shout (kiai)
  () => `<ellipse cx="120" cy="168" rx="11" ry="13" fill="#7b241c" stroke="${S}" stroke-width="4"/>`,
];

// Facial hair (optional). Color follows the hair tone.
const MUST = [
  () => '',
  () => '',
  // long horseshoe mustache
  (c) => `<path d="M120 156 C110 150 98 152 92 160 C90 170 92 182 96 190 C98 178 100 166 108 162 C114 160 118 160 120 162 C122 160 126 160 132 162 C140 166 142 178 144 190 C148 182 150 170 148 160 C142 152 130 150 120 156 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // full beard
  (c) => `<path d="M84 150 C86 186 100 206 120 206 C140 206 154 186 156 150 C156 172 146 182 130 186 L130 160 C126 156 114 156 110 160 L110 186 C94 182 84 172 84 150 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // chin goatee
  (c) => `<path d="M108 172 q12 6 24 0 q2 16 -12 30 q-14 -14 -12 -30 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // thin mustache
  (c) => `<path d="M100 158 q20 -8 40 0 q-6 8 -20 8 q-14 0 -20 -8 Z" fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
];

// Mempo face-guard (optional). Covers the lower face; eyes stay visible.
const MEMPO = [
  () => '',
  () => '',
  // iron half-mask with rivets + mouth slit
  (c) => `<path d="M72 144 C86 152 154 152 168 144 C174 180 152 208 120 208 C88 208 66 180 72 144 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M104 176 q16 6 32 0" fill="none" stroke="${S}" stroke-width="3"/><circle cx="84" cy="156" r="2.5" fill="${GOLD}"/><circle cx="156" cy="156" r="2.5" fill="${GOLD}"/><circle cx="120" cy="200" r="2.5" fill="${GOLD}"/>`,
  // menpo with fixed mustache + bared teeth
  (c) => `<path d="M72 144 C86 152 154 152 168 144 C174 180 152 208 120 208 C88 208 66 180 72 144 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M104 178 L136 178 L132 188 L108 188 Z" fill="#f0f0f0" stroke="${S}" stroke-width="2" stroke-linejoin="round"/><path d="M112 178 v10 M120 178 v10 M128 178 v10" stroke="${S}" stroke-width="1.5"/><path d="M120 162 C110 156 96 158 90 166 C100 170 110 168 120 166 C130 168 140 170 150 166 C144 158 130 156 120 162 Z" fill="#2a2018" stroke="${S}" stroke-width="2"/>`,
  // oni demon menpo — red lacquer, fangs
  (c) => `<path d="M72 142 C86 150 154 150 168 142 C176 180 152 210 120 210 C88 210 64 180 72 142 Z" fill="#7a1f1f" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M98 176 C104 172 136 172 142 176 C138 186 128 192 120 192 C112 192 102 186 98 176 Z" fill="#1a1010" stroke="${S}" stroke-width="2"/><path d="M104 176 l4 8 M116 178 v8 M124 178 v8 M136 176 l-4 8" stroke="#f0f0f0" stroke-width="3" stroke-linecap="round"/><path d="M120 158 C110 154 98 156 92 162 C102 166 112 164 120 162 C128 164 138 166 148 162 C142 156 130 154 120 158 Z" fill="#2a1818" stroke="${S}" stroke-width="2"/>`,
];

// War paint (optional).
const WARPAINT = [
  () => '',
  () => '',
  // diagonal red cheek slashes
  () => `<path d="M84 140 l14 10 M156 140 l-14 10" stroke="#8b1a1a" stroke-width="5" stroke-linecap="round" opacity="0.8"/>`,
  // forehead sun (hinomaru)
  () => `<circle cx="120" cy="96" r="7" fill="#b02020" opacity="0.85"/>`,
  // black cheek strokes
  () => `<path d="M92 138 q8 4 0 12 M148 138 q-8 4 0 12" fill="none" stroke="#111" stroke-width="4" stroke-linecap="round" opacity="0.6"/>`,
];

// Battle scars (optional, front-most).
const SCAR = [
  () => '',
  () => '',
  // stitched cheek scar
  () => `<path d="M150 108 L162 140" stroke="#8d5524" stroke-width="3" stroke-linecap="round"/><path d="M152 116 l6 -3 M156 128 l6 -3" stroke="#8d5524" stroke-width="2"/>`,
  // vertical eye scar
  () => `<path d="M96 104 L96 140" stroke="#7a4a2b" stroke-width="3" stroke-linecap="round"/>`,
  // X scar on cheek
  () => `<path d="M78 120 l18 14 M96 120 l-18 14" stroke="#8d5524" stroke-width="2.5" stroke-linecap="round"/>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, armor: ARMOR, helmet: HELMET, hair: HAIR, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, mustache: MUST, mempo: MEMPO, warpaint: WARPAINT, scar: SCAR };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const armor = p('armor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // A helmet hides the topknot so tall styles don't poke through it.
  const helmetFrag = p('helmet')(armor);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    ears(skin),
    head(skin),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('warpaint')(),
    p('mouth')(),
    p('mustache')(hairc),
    p('mempo')(armor),
    helmetFrag ? '' : p('hair')(hairc),
    helmetFrag,
    p('scar')(),
  ];
  return svgDoc(options.size, layers);
}
