/*!
 * "devil" — seed-composed 2D avatar style. Mischievous devils and imps.
 * Authored on the shared 240×240 template (face at cx=120, same anchors as
 * suils.js) so every combination composes: a pointed collar stands behind the
 * neck, curved horns emerge from the forehead above the hairline, a pointed
 * goatee tapers below the chin. Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('devil');
const S = '#111';
const W = 4;

// Human range plus crimson/maroon and a couple of purples.
const SKIN = ['#f6cfa8', '#e8b98c', '#cf9b6a', '#c0703a', '#8d5524', '#5c3a21', '#d94c4c', '#c0392b', '#a52130', '#7a1f2a', '#7d4a8a', '#5e3a6e'];
// Slicked devil hair: black, charcoal, dark brown, dark red, maroon, plum.
const HAIRC = ['#161616', '#242024', '#3a2a2a', '#4a1618', '#5a1a2a', '#3a2242', '#2c2c30'];
// Horn hues: black, dark red, deep red, ivory, bone, dark brown.
const HORNC = ['#1c1a18', '#2a1010', '#3a1616', '#e7dabd', '#d8c6a2', '#4a3230'];
// Collar hues: near-black and dried-blood reds.
const COLLARC = ['#1a1010', '#2a0d12', '#141018', '#241016'];
// Dark reds, ember, deep purples, charcoal.
const BG = ['#2a0d10', '#1f0a0c', '#3a1012', '#2a1008', '#3a1a09', '#1a0a0a', '#241018', '#1a0a1e', '#2a0a24', '#14141a', '#100f14', '#20141c', '#301416'];

// Beards stay natural/dark: realistic tones pass through, dyed maroon/plum hair
// maps to a dark brown so the beard never turns neon.
const NATURAL = ['#161616', '#242024', '#3a2a2a', '#4a1618', '#2c2c30'];
const beardColor = (c) => (NATURAL.includes(c) ? c : '#241c18');

// Mirror a right-side fragment across the vertical centre line x=120.
const mirror = (inner) => `${inner}<g transform="translate(240 0) scale(-1 1)">${inner}</g>`;

const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// Rounded human ears or pointed imp ears.
const EARS = [
  (skin) => `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/><ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`,
  (skin) => `<path d="M66 120 L48 104 C40 120 46 142 62 148 C70 148 74 138 72 130 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/><path d="M174 120 L192 104 C200 120 194 142 178 148 C170 148 166 138 168 130 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`,
];

// A pointed collar / cape clasp standing behind the neck (back layer).
const collarBack = (c) => `<path d="M70 214 C70 186 92 176 120 176 C148 176 170 186 170 214 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;
const COLLAR = [
  () => '',
  () => '',
  // pointed cape collar
  (c) => collarBack(c) + `<path d="M104 182 L88 150 L64 196 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M136 182 L152 150 L176 196 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // studded / spiked collar
  (c) => collarBack(c) + `<g fill="#c0c0c8" stroke="${S}" stroke-width="2" stroke-linejoin="round"><path d="M84 196 l-4 -14 l10 8 Z"/><path d="M104 202 l-3 -14 l9 9 Z"/><path d="M136 202 l3 -14 l-9 9 Z"/><path d="M156 196 l4 -14 l-10 8 Z"/></g>`,
  // cape clasp — a red gem at the throat on a gold chain
  (c) => collarBack(c) + `<path d="M96 184 Q120 196 144 184" fill="none" stroke="#c9a24a" stroke-width="3"/><circle cx="120" cy="192" r="8" fill="#a51830" stroke="${S}" stroke-width="2.5"/><path d="M120 186 l4 6 l-4 6 l-4 -6 Z" fill="#ff5a6a"/>`,
];

// Curved horns emerging from the forehead / crown, above the hairline. Present
// most of the time (two 'none'). Each defines the right horn; mirror() adds the left.
const HORNS = [
  () => '',
  () => '',
  // short nubs
  (c) => mirror(`<path d="M132 50 C132 40 138 33 147 33 C145 42 141 48 139 52 Z" fill="${c}" stroke="${S}" stroke-width="3"/>`),
  // classic curved
  (c) => mirror(`<path d="M130 54 C132 36 142 22 156 16 C152 30 152 44 143 56 Z" fill="${c}" stroke="${S}" stroke-width="3.5"/>`),
  // long ram-like, with a curled tip
  (c) => mirror(`<path d="M130 56 C128 32 140 14 160 10 C172 8 176 22 168 30 C170 22 160 22 156 30 C150 40 148 50 143 58 Z" fill="${c}" stroke="${S}" stroke-width="3.5"/>`),
  // straight spike
  (c) => mirror(`<path d="M130 54 L152 16 L145 56 Z" fill="${c}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>`),
  // tall, back-swept
  (c) => mirror(`<path d="M132 52 C138 34 138 18 128 8 C128 26 126 42 141 56 Z" fill="${c}" stroke="${S}" stroke-width="3.5"/>`),
  // wide, outward-curving
  (c) => mirror(`<path d="M132 56 C138 40 152 30 172 30 C160 34 150 44 146 58 Z" fill="${c}" stroke="${S}" stroke-width="3.5"/>`),
  // ridged classic
  (c) => mirror(`<path d="M130 54 C132 36 142 22 156 16 C152 30 152 44 143 56 Z" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M135 48 l7 -3 M138 40 l7 -3 M142 32 l6 -3 M147 25 l5 -3" stroke="${S}" stroke-width="1.6" stroke-linecap="round" opacity="0.7"/>`),
  // thick, stubby curve
  (c) => mirror(`<path d="M128 56 C128 40 138 28 154 26 C148 34 148 46 142 58 Z" fill="${c}" stroke="${S}" stroke-width="4"/>`),
];

// Slicked-back, spiky, widow's-peak, or bald.
const HAIR = [
  () => '', // bald
  // slicked back with a widow's peak
  (c) => `<path d="M50 116 C50 60 84 40 120 40 C156 40 190 60 190 116 C190 98 182 86 168 84 L132 86 L120 110 L108 86 L72 84 C58 86 50 98 50 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // slicked smooth with sheen
  (c) => `<path d="M50 116 C50 62 84 42 120 42 C156 42 190 62 190 116 C190 98 182 86 168 88 L120 92 L72 88 C58 86 50 98 50 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 46 C112 62 110 82 116 96" fill="none" stroke="#00000030" stroke-width="3"/>`,
  // spiky
  (c) => `<path d="M50 120 L62 74 L80 104 L96 60 L116 100 L124 56 L144 100 L160 66 L178 106 L190 120 C190 80 160 42 120 42 C80 42 50 80 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // side-parted slick
  (c) => `<path d="M50 118 C50 62 84 40 120 40 C156 40 190 62 190 118 C190 98 176 86 160 88 L112 90 L104 100 L98 90 L74 88 C60 90 50 100 50 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // short flat top
  (c) => `<path d="M60 104 C60 66 88 46 120 46 C152 46 180 66 180 104 C180 92 170 86 158 88 L120 90 L82 88 C70 86 60 92 60 104 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // tall swept spikes
  (c) => `<path d="M70 110 C68 70 92 40 120 40 C148 40 172 70 170 110 C168 96 156 92 150 96 L150 60 L132 92 L128 54 L112 92 L108 60 L90 96 C84 92 72 96 70 110 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // centre-parted slick
  (c) => `<path d="M50 116 C50 62 84 42 120 42 C156 42 190 62 190 116 C190 98 182 86 168 88 L124 90 L120 100 L116 90 L72 88 C58 86 50 98 50 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 46 v50" fill="none" stroke="#00000030" stroke-width="3"/>`,
];

// Pointed goatee / Van-Dyke beards (optional). Colours kept natural/dark.
const BEARD = [
  () => '',
  () => '',
  // pointed goatee
  (c) => `<path d="M106 186 Q120 194 134 186 Q136 210 120 230 Q104 210 106 186 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // Van-Dyke: moustache plus a separate goatee
  (c) => `<path d="M120 158 C110 152 99 154 94 163 C103 167 112 163 120 160 C128 163 137 167 146 163 C141 154 130 152 120 158 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M108 184 Q120 191 132 184 Q134 208 120 228 Q106 208 108 184 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // long, sharp devil goatee
  (c) => `<path d="M110 184 Q120 190 130 184 Q132 214 120 236 Q108 214 110 184 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // soul patch plus a chin point
  (c) => `<path d="M114 174 q6 4 12 0 q-2 8 -6 10 q-4 -2 -6 -10 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M110 196 Q120 202 130 196 Q130 216 120 232 Q110 216 110 196 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // thin moustache plus a pointed chin
  (c) => `<path d="M120 160 C112 156 104 157 100 164 M120 160 C128 156 136 157 140 164" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/><path d="M112 190 Q120 196 128 190 Q130 212 120 230 Q110 212 112 190 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // short full beard tapering to a point
  (c) => `<path d="M78 158 C84 200 100 214 120 224 C140 214 156 200 162 158 C162 180 150 190 120 190 C90 190 78 180 78 158 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M108 208 Q120 220 132 208 L128 216 Q120 228 112 216 Z" fill="${c}"/>`,
];

// Angular, devilish brows.
const BROWS = [
  () => `<path d="M84 100 L110 112" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M156 100 L130 112" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  () => `<path d="M84 102 L111 111" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M156 102 L129 111" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  () => `<path d="M85 104 L110 110" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M155 104 L130 110" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  // one sinister raised
  () => `<path d="M84 108 L110 110" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M130 108 q13 -8 26 0" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // furrowed inward
  () => `<path d="M84 102 q14 8 26 8" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M156 102 q-14 8 -26 8" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // sharp, peaked
  () => `<path d="M84 106 L100 98 L112 108" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M156 106 L140 98 L128 108" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`,
];

// Slitted, glowing, narrowed and grinning eyes.
const EYES = [
  // vertical slit pupils, yellow
  () => `<ellipse cx="98" cy="126" rx="12" ry="8" fill="#f5d54a" stroke="${S}" stroke-width="2.5"/><path d="M98 118 v16" stroke="${S}" stroke-width="3.5"/><ellipse cx="142" cy="126" rx="12" ry="8" fill="#f5d54a" stroke="${S}" stroke-width="2.5"/><path d="M142 118 v16" stroke="${S}" stroke-width="3.5"/>`,
  // glowing red
  () => `<circle cx="98" cy="126" r="12" fill="#7a0000" opacity="0.4"/><circle cx="98" cy="126" r="7" fill="#ff2a2a"/><circle cx="98" cy="126" r="2.5" fill="#ffd0d0"/><circle cx="142" cy="126" r="12" fill="#7a0000" opacity="0.4"/><circle cx="142" cy="126" r="7" fill="#ff2a2a"/><circle cx="142" cy="126" r="2.5" fill="#ffd0d0"/>`,
  // glowing yellow
  () => `<circle cx="98" cy="126" r="11" fill="#3a2a00" opacity="0.35"/><circle cx="98" cy="126" r="6.5" fill="#ffd83a"/><circle cx="98" cy="126" r="2.4" fill="#fff3c0"/><circle cx="142" cy="126" r="11" fill="#3a2a00" opacity="0.35"/><circle cx="142" cy="126" r="6.5" fill="#ffd83a"/><circle cx="142" cy="126" r="2.4" fill="#fff3c0"/>`,
  // narrowed smirk
  () => `<path d="M86 124 q12 5 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="99" cy="128" r="3.5" fill="#e03030"/><path d="M130 123 q12 6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="141" cy="128" r="3.5" fill="#e03030"/>`,
  // wide grin-eyes (up-curved)
  () => `<path d="M86 130 q12 -12 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 130 q12 -12 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // angry narrowed slits
  () => `<path d="M86 122 L110 128 L108 132 L88 128 Z" fill="#2a0a0a" stroke="${S}" stroke-width="2"/><circle cx="99" cy="127" r="3" fill="#ff3a3a"/><path d="M154 122 L130 128 L132 132 L152 128 Z" fill="#2a0a0a" stroke="${S}" stroke-width="2"/><circle cx="141" cy="127" r="3" fill="#ff3a3a"/>`,
  // sly sideways glance
  () => `<ellipse cx="98" cy="126" rx="11" ry="8" fill="#fff" stroke="${S}" stroke-width="2.5"/><circle cx="104" cy="127" r="4" fill="${S}"/><ellipse cx="142" cy="126" rx="11" ry="8" fill="#fff" stroke="${S}" stroke-width="2.5"/><circle cx="148" cy="127" r="4" fill="${S}"/>`,
];

// Sharp noses.
const NOSE = [
  () => '',
  () => `<path d="M120 130 L112 146 q8 4 14 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
  () => `<path d="M120 132 v14" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<path d="M120 134 q-5 10 -6 13 q3 3 6 1" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
];

// Fanged, smirking, sneering mouths.
const MOUTH = [
  // fanged closed grin
  () => `<path d="M102 164 h36" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M110 165 l3 9 l3 -9 Z" fill="#fff" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/><path d="M124 165 l3 9 l3 -9 Z" fill="#fff" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`,
  // sly smirk, a single fang
  () => `<path d="M104 166 q18 6 34 -6" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M112 166 l3 8 l3 -8 Z" fill="#fff" stroke="${S}" stroke-width="1.4" stroke-linejoin="round"/>`,
  // tongue out
  () => `<path d="M104 162 q16 8 32 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M112 168 q8 14 16 0 Z" fill="#d84a5a" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // toothy sneer
  () => `<path d="M100 160 Q120 168 140 160 Q136 182 120 184 Q104 182 100 160 Z" fill="#3a0a12" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 161 h32 l-2 8 h-28 Z" fill="#fff" stroke="${S}" stroke-width="1.4" stroke-linejoin="round"/><path d="M112 161 v8 M120 161 v9 M128 161 v8" stroke="${S}" stroke-width="1.2"/>`,
  // wide fanged grin
  () => `<path d="M98 160 Q120 174 142 160 Q120 186 98 160 Z" fill="#320810" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M98 160 Q120 168 142 160" fill="none" stroke="${S}" stroke-width="2.5"/><path d="M106 161 l5 13 l3 -11 Z" fill="#fff" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/><path d="M126 161 l3 11 l5 -13 Z" fill="#fff" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`,
  // smug closed smirk
  () => `<path d="M106 165 q14 8 28 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // open laugh with fangs and a tongue
  () => `<path d="M102 158 Q120 166 138 158 Q134 186 120 188 Q106 186 102 158 Z" fill="#2a0810" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 159 l4 11 l4 -11 Z" fill="#fff" stroke="${S}" stroke-width="1.4" stroke-linejoin="round"/><path d="M124 159 l4 11 l4 -11 Z" fill="#fff" stroke="${S}" stroke-width="1.4" stroke-linejoin="round"/><path d="M112 180 q8 6 16 0" fill="none" stroke="#d84a5a" stroke-width="3"/>`,
];

// Optional accessories: forehead gem, nose ring, ear cuff, piercings.
const ACCESSORY = [
  () => '',
  () => '',
  // a forehead gem
  () => `<path d="M120 92 l7 9 l-7 9 l-7 -9 Z" fill="#c0182e" stroke="${S}" stroke-width="2" stroke-linejoin="round"/><path d="M120 96 l3 5 l-3 5 l-3 -5 Z" fill="#ff5a6a"/>`,
  // a septum nose ring
  () => `<path d="M112 150 a8 8 0 0 0 16 0" fill="none" stroke="#d9c24a" stroke-width="3"/><circle cx="112" cy="150" r="2" fill="#d9c24a"/><circle cx="128" cy="150" r="2" fill="#d9c24a"/>`,
  // an ear cuff
  () => `<g fill="none" stroke="#d0d0d8" stroke-width="3"><path d="M182 122 q10 2 8 12"/><path d="M184 138 q8 1 6 9"/></g>`,
  // a brow ring and a cheek stud
  () => `<circle cx="112" cy="108" r="3" fill="none" stroke="#d0d0d8" stroke-width="2"/><circle cx="150" cy="118" r="2.4" fill="#d9c24a" stroke="${S}" stroke-width="1"/>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, hornColor: HORNC, collarColor: COLLARC, collar: COLLAR, ears: EARS, hair: HAIR, beard: BEARD, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, horns: HORNS, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const hornc = p('hornColor');
  const collarc = p('collarColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('collar')(collarc),
    p('ears')(skin),
    head(skin),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('beard')(beardColor(hairc)),
    p('mouth')(),
    p('hair')(hairc),
    // Horns sit above the hairline, so they coexist with any hair (drawn last).
    p('horns')(hornc),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
