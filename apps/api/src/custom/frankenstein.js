/*!
 * "frankenstein" — seed-composed 2D avatar style. The classic flat-topped
 * monster, fun-not-gory. Authored on the shared 240×240 template (face at
 * cx=120, same feature anchors as suils.js) but with a signature flat-topped,
 * square-jawed silhouette and greenish/grey undead skin. Metal neck bolts poke
 * from both sides (back layer), stitches and scars cross the face, and heavy
 * flat black hair caps the flat top. Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('frankenstein');
const S = '#161616';
const W = 4;

// Undead greens & greys: sallow green, grey-green, pale-green, ashen.
const SKIN = ['#8fae7a', '#7fa06a', '#9db58a', '#6f9068', '#a7b89a', '#8a9e86', '#9aa38f', '#789a7e'];
// Heavy flat hair is always dark.
const HAIRC = ['#141414', '#1f1b18', '#221f22', '#101014', '#241c14'];
// Lab green, storm grey, dark purple, dungeon stone, moonlit — muted and moody.
const BG = ['#cfe0cb', '#c2ccce', '#d2c6dd', '#c9cdc4', '#c4d2d8', '#bcc6c0', '#d8d2c2', '#c0c8d2', '#d0d8cc', '#cad4d0', '#c6c2d0', '#d4ccc6'];

const METAL = '#9aa6ad';
const METALD = '#6f787e';
const METALH = '#e6ecef';
const MOUTHD = '#2a211f'; // dark mouth cavity
const TOOTH = '#d8d2bf'; // grimy off-white teeth

// Mirror a left-side fragment across the vertical centre line x=120.
const mirror = (inner) => `${inner}<g transform="translate(240 0) scale(-1 1)">${inner}</g>`;

const ears = (skin) =>
  `<ellipse cx="54" cy="134" rx="14" ry="19" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="186" cy="134" rx="14" ry="19" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// Signature flat-topped, square-jawed head (feature anchors kept from suils.js).
const head = (skin) =>
  `<path d="M74 52 L166 52 C182 52 186 72 186 98 L186 160 C186 186 172 206 150 206 L90 206 C68 206 54 186 54 160 L54 98 C54 72 58 52 74 52 Z" fill="${skin}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;

// Metal neck bolts poking from both sides (back layer; the head covers the inner
// end). Always present — the signature.
const BOLTS = [
  // classic cylindrical bolts
  () => mirror(`<rect x="34" y="160" width="22" height="18" rx="2" fill="${METAL}" stroke="${S}" stroke-width="3"/><rect x="30" y="163" width="7" height="12" rx="1.5" fill="${METALD}" stroke="${S}" stroke-width="2.5"/><path d="M40 165 h11" stroke="${METALH}" stroke-width="2" stroke-linecap="round"/>`),
  // hex-head bolts
  () => mirror(`<path d="M56 160 h-14 l-8 9 l8 9 h14 Z" fill="${METAL}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="42" cy="169" r="4" fill="${METALD}" stroke="${S}" stroke-width="2"/>`),
  // round electrode knobs on short rods
  () => mirror(`<rect x="46" y="164" width="12" height="10" rx="1.5" fill="${METALD}" stroke="${S}" stroke-width="2.5"/><circle cx="34" cy="169" r="9" fill="${METAL}" stroke="${S}" stroke-width="3"/><circle cx="31" cy="166" r="2.6" fill="${METALH}"/>`),
  // long threaded bolts
  () => mirror(`<rect x="30" y="161" width="26" height="16" rx="2" fill="${METAL}" stroke="${S}" stroke-width="3"/><g stroke="${S}" stroke-width="1.6" opacity="0.5"><path d="M36 161 v16"/><path d="M42 161 v16"/><path d="M48 161 v16"/></g>`),
];

// Formal high collar / coat (back layer at the base of the neck).
const COLLAR = [
  () => '',
  () => '',
  // stiff formal high collar
  () => `<path d="M78 240 L84 198 C96 214 144 214 156 198 L162 240 Z" fill="#20242a" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M84 198 L104 224 M156 198 L136 224" fill="none" stroke="${S}" stroke-width="3"/>`,
  // coat shoulders with lapels
  () => `<path d="M56 240 L70 206 C90 220 150 220 170 206 L184 240 Z" fill="#2a2622" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M70 206 L112 240 M170 206 L128 240" fill="none" stroke="${S}" stroke-width="3"/><path d="M112 240 L120 222 L128 240" fill="#3a352f" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // rolled turtleneck
  () => `<path d="M80 240 L86 202 C100 214 140 214 154 202 L160 240 Z" fill="#3b4a3a" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M92 206 Q120 216 148 206" fill="none" stroke="${S}" stroke-width="2.5" opacity="0.5"/>`,
];

// Heavy flat black hair capping the flat top.
const HAIR = [
  // classic flat slab with a low straight fringe
  (c) => `<path d="M50 66 C50 50 64 42 74 42 L166 42 C176 42 190 50 190 66 L190 86 L50 86 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // receding — higher fringe, temples bared
  (c) => `<path d="M50 62 C50 48 64 42 74 42 L166 42 C176 42 190 48 190 62 L190 72 C160 66 80 66 50 72 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // side-parted flat top
  (c) => `<path d="M50 66 C50 50 64 42 74 42 L166 42 C176 42 190 50 190 66 L190 84 L50 84 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M100 46 L108 82" fill="none" stroke="#000" stroke-width="2" opacity="0.3"/>`,
  // widow's peak fringe (V dip in the centre)
  (c) => `<path d="M50 66 C50 50 64 42 74 42 L166 42 C176 42 190 50 190 66 L190 82 L136 82 L120 96 L104 82 L50 82 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // flat top with squared sideburns
  (c) => `<path d="M50 66 C50 50 64 42 74 42 L166 42 C176 42 190 50 190 66 L190 84 L50 84 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><rect x="52" y="84" width="10" height="34" fill="${c}" stroke="${S}" stroke-width="${W}"/><rect x="178" y="84" width="10" height="34" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // messy short flat with a jagged fringe
  (c) => `<path d="M50 66 C50 50 64 42 74 42 L166 42 C176 42 190 50 190 66 L190 80 L180 88 L168 80 L156 88 L144 80 L132 88 L120 80 L108 88 L96 80 L84 88 L72 80 L60 88 L50 80 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
];

// Heavy, stern brows.
const BROWS = [
  // heavy flat
  () => `<path d="M82 110 h30" stroke="${S}" stroke-width="8" stroke-linecap="round"/><path d="M128 110 h30" stroke="${S}" stroke-width="8" stroke-linecap="round"/>`,
  // stern, angled down toward the nose
  () => `<path d="M82 106 l30 8" stroke="${S}" stroke-width="8" stroke-linecap="round"/><path d="M128 114 l30 -8" stroke="${S}" stroke-width="8" stroke-linecap="round"/>`,
  // furrowed with a centre crease
  () => `<path d="M84 108 q14 -4 26 4" fill="none" stroke="${S}" stroke-width="7" stroke-linecap="round"/><path d="M130 112 q12 -8 26 -4" fill="none" stroke="${S}" stroke-width="7" stroke-linecap="round"/><path d="M118 104 v12 M124 104 v12" stroke="${S}" stroke-width="2.5" stroke-linecap="round" opacity="0.6"/>`,
  // near-connected heavy unibrow
  () => `<path d="M82 110 q18 -6 36 -2 q4 2 8 0 q18 -4 30 4" fill="none" stroke="${S}" stroke-width="8" stroke-linecap="round"/>`,
  // one raised (asymmetric)
  () => `<path d="M82 112 h30" stroke="${S}" stroke-width="8" stroke-linecap="round"/><path d="M128 104 l30 4" stroke="${S}" stroke-width="8" stroke-linecap="round"/>`,
  // bushy with texture
  () => `<path d="M82 108 h30" stroke="${S}" stroke-width="9" stroke-linecap="round"/><path d="M128 108 h30" stroke="${S}" stroke-width="9" stroke-linecap="round"/><g stroke="#000" stroke-width="1.5" opacity="0.4" stroke-linecap="round"><path d="M86 104 v8 M94 103 v9 M102 104 v8 M132 104 v8 M140 103 v9 M148 104 v8"/></g>`,
];

// Deep-set, tired eyes. Every variant sits in a sunken socket with an undereye
// shadow for the classic hollow look.
const socket = `<ellipse cx="98" cy="127" rx="17" ry="14" fill="#000" opacity="0.14"/><ellipse cx="142" cy="127" rx="17" ry="14" fill="#000" opacity="0.14"/>`;
const undereye = `<path d="M88 138 q10 5 20 0" fill="none" stroke="#000" stroke-width="3" stroke-opacity="0.22" stroke-linecap="round"/><path d="M132 138 q10 5 20 0" fill="none" stroke="#000" stroke-width="3" stroke-opacity="0.22" stroke-linecap="round"/>`;

const EYES = [
  // tired, half-lidded
  () => socket + `<path d="M86 122 q12 -3 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="130" r="6" fill="#efeee7" stroke="${S}" stroke-width="2.5"/><circle cx="98" cy="131" r="3" fill="${S}"/><path d="M130 122 q12 -3 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="130" r="6" fill="#efeee7" stroke="${S}" stroke-width="2.5"/><circle cx="142" cy="131" r="3" fill="${S}"/>` + undereye,
  // hollow sunken sockets, dull pinpoints
  () => socket + `<circle cx="98" cy="127" r="11" fill="#2b3327"/><circle cx="98" cy="127" r="3" fill="#b9c4a8"/><circle cx="142" cy="127" r="11" fill="#2b3327"/><circle cx="142" cy="127" r="3" fill="#b9c4a8"/>` + undereye,
  // mismatched sizes
  () => socket + `<circle cx="97" cy="127" r="12" fill="#efeee7" stroke="${S}" stroke-width="3"/><circle cx="99" cy="128" r="4.5" fill="${S}"/><circle cx="143" cy="127" r="8" fill="#efeee7" stroke="${S}" stroke-width="3"/><circle cx="144" cy="128" r="3.5" fill="${S}"/>` + undereye,
  // deep-set, heavy-lidded stare
  () => socket + `<path d="M85 120 q13 4 26 0" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><circle cx="98" cy="129" r="8" fill="#efeee7" stroke="${S}" stroke-width="2.5"/><circle cx="98" cy="130" r="3.5" fill="${S}"/><path d="M129 120 q13 4 26 0" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><circle cx="142" cy="129" r="8" fill="#efeee7" stroke="${S}" stroke-width="2.5"/><circle cx="142" cy="130" r="3.5" fill="${S}"/>` + undereye,
  // droopy, sad outer corners
  () => socket + `<path d="M86 124 q12 6 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="97" cy="128" r="6" fill="#efeee7" stroke="${S}" stroke-width="2.5"/><circle cx="97" cy="129" r="3" fill="${S}"/><path d="M130 126 q12 4 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="143" cy="128" r="6" fill="#efeee7" stroke="${S}" stroke-width="2.5"/><circle cx="143" cy="129" r="3" fill="${S}"/>` + undereye,
  // uneven — one lid low, one wide
  () => socket + `<path d="M86 123 q12 2 24 3" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="130" r="5.5" fill="#efeee7" stroke="${S}" stroke-width="2.5"/><circle cx="98" cy="131" r="2.8" fill="${S}"/><circle cx="142" cy="127" r="10" fill="#efeee7" stroke="${S}" stroke-width="3"/><circle cx="143" cy="128" r="4" fill="${S}"/>` + undereye,
  // dead blank whites, tiny pupils
  () => socket + `<circle cx="98" cy="127" r="11" fill="#efeee7" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="2" fill="${S}"/><circle cx="142" cy="127" r="11" fill="#efeee7" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="2" fill="${S}"/>` + undereye,
];

// Blunt, heavy noses.
const NOSE = [
  () => `<path d="M120 133 q-6 12 -3 17 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3.4" stroke-linecap="round"/>`,
  () => `<path d="M112 148 q8 5 16 0" fill="none" stroke="${S}" stroke-width="3.4" stroke-linecap="round"/><circle cx="114" cy="146" r="2.2" fill="${S}"/><circle cx="126" cy="146" r="2.2" fill="${S}"/>`,
  () => `<path d="M114 150 L120 132 L126 150 Z" fill="none" stroke="${S}" stroke-width="3.4" stroke-linejoin="round"/>`,
  () => `<path d="M116 134 q-6 12 0 18 h8 q6 -6 0 -18" fill="none" stroke="${S}" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round"/>`,
];

// Grim, underbitten mouths — crooked teeth or stitched lips.
const MOUTH = [
  // grim flat down-line
  () => `<path d="M96 172 Q120 166 144 172" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`,
  // underbite — two square lower teeth over the lip
  () => `<path d="M100 170 h40" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><g fill="${TOOTH}" stroke="${S}" stroke-width="2"><rect x="110" y="162" width="8" height="9"/><rect x="122" y="162" width="8" height="9"/></g>`,
  // stitched lips (seam + cross-stitches)
  () => `<path d="M98 170 h44" stroke="${S}" stroke-width="4" stroke-linecap="round"/><g stroke="${S}" stroke-width="2.4" stroke-linecap="round">${[104, 116, 128, 140].map((x) => `<path d="M${x} 164 l4 12"/><path d="M${x + 4} 164 l-4 12"/>`).join('')}</g>`,
  // crooked frown with one snaggletooth
  () => `<path d="M100 170 q20 10 40 -2" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><rect x="116" y="170" width="7" height="9" fill="${TOOTH}" stroke="${S}" stroke-width="2"/>`,
  // grimace showing a row of square teeth
  () => `<path d="M98 162 Q120 172 142 162 L142 176 Q120 184 98 176 Z" fill="${MOUTHD}" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><g fill="${TOOTH}" stroke="${S}" stroke-width="1.4">${[102, 112, 122, 132].map((x) => `<rect x="${x}" y="163" width="8" height="9"/>`).join('')}</g>`,
  // lopsided grim sneer with a gap
  () => `<path d="M100 168 q22 6 40 -4" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><rect x="108" y="168" width="7" height="8" fill="${TOOTH}" stroke="${S}" stroke-width="2"/><rect x="126" y="167" width="7" height="8" fill="${TOOTH}" stroke="${S}" stroke-width="2"/>`,
  // set jaw, flat with two upper teeth
  () => `<path d="M100 168 h40" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><g fill="${TOOTH}" stroke="${S}" stroke-width="2"><rect x="112" y="168" width="7" height="9"/><rect x="123" y="168" width="7" height="9"/></g>`,
];

// Stitches & scars across brow, cheek, chin, forehead.
const STITCH = [
  () => '',
  () => '',
  // the classic forehead seam with cross-stitches
  () => `<g stroke="${S}" stroke-width="2.6" stroke-linecap="round"><path d="M78 96 Q120 90 162 96" fill="none"/><path d="M90 92 v9 M104 90 v10 M118 90 v10 M132 90 v10 M146 91 v9"/></g>`,
  // right-cheek vertical scar
  () => `<g stroke="${S}" stroke-width="2.6" stroke-linecap="round"><path d="M160 136 v26"/><path d="M152 142 h16 M152 150 h16 M152 158 h16"/></g>`,
  // left-forehead diagonal scar
  () => `<g stroke="${S}" stroke-width="2.6" stroke-linecap="round"><path d="M92 96 l-8 22"/><path d="M82 102 l14 -2 M80 110 l14 -2"/></g>`,
  // chin scar
  () => `<g stroke="${S}" stroke-width="2.6" stroke-linecap="round"><path d="M120 184 v16"/><path d="M112 190 h16 M112 196 h16"/></g>`,
  // stitched gash on the left cheek
  () => `<g stroke="${S}" stroke-width="2.6" stroke-linecap="round"><path d="M72 138 l16 22"/><path d="M66 144 l14 -2 M70 152 l14 -2 M74 160 l14 -2"/></g>`,
  // seam across the jaw
  () => `<g stroke="${S}" stroke-width="2.6" stroke-linecap="round"><path d="M76 190 Q120 202 164 190" fill="none"/><path d="M92 192 v9 M108 196 v9 M124 197 v9 M140 195 v9"/></g>`,
  // temple screw-stitches (right)
  () => `<g stroke="${S}" stroke-width="2.6" stroke-linecap="round"><path d="M150 108 l10 -14"/><path d="M148 100 l10 -2 M154 96 l10 -2"/></g>`,
];

// Optional electric sparks / electrode.
const SPARK = [
  () => '',
  () => '',
  // arcs crackling off both bolts
  () => mirror(`<g fill="none" stroke="#8fe3ff" stroke-width="2.4" stroke-linecap="round"><path d="M30 160 l-8 -8 l6 -2 l-6 -8"/><path d="M32 178 l-9 6 l5 2 l-7 6"/></g><g fill="#dff6ff"><circle cx="20" cy="150" r="2"/><circle cx="20" cy="190" r="1.8"/></g>`),
  // a zap arcing over the head between the bolts
  () => `<path d="M40 168 L70 150 L60 158 L96 140" fill="none" stroke="#8fe3ff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/><path d="M200 168 L170 150 L180 158 L144 140" fill="none" stroke="#8fe3ff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" opacity="0.9"/>`,
  // a forehead electrode with a glow
  () => `<g transform="translate(120 92)"><circle r="6" fill="${METAL}" stroke="${S}" stroke-width="2.5"/><circle r="2.4" fill="${METALH}"/><g fill="none" stroke="#8fe3ff" stroke-width="2" stroke-linecap="round" opacity="0.85"><path d="M-6 -8 l-4 -6 M6 -8 l4 -6 M0 -9 v-7"/></g></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, collar: COLLAR, bolts: BOLTS, hair: HAIR, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, stitch: STITCH, spark: SPARK };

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
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    // Collar and bolts are back layers behind the head.
    p('collar')(),
    p('bolts')(),
    ears(skin),
    head(skin),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(),
    // Hair caps the flat top; stitches are drawn on top so forehead seams show.
    p('hair')(hairc),
    p('stitch')(),
    p('spark')(),
  ];
  return svgDoc(options.size, layers);
}
