/*!
 * "viking" — seed-composed 2D avatar style. Fierce Norse warriors with a flat,
 * bold-outline look. All parts authored on one template (viewBox 0 0 240 240,
 * face at cx=120) so every combination fits. Add entries to any array for variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('viking');
const S = '#111';
const W = 4;

// Weathered, sun-and-wind Nordic skin tones.
const SKIN = ['#f2d0aa', '#e8b98c', '#dca877', '#c99160', '#b87a4b', '#e0a58a', '#caa17a'];
// Beard/hair tones — plenty of red, blonde and grey for a Norse cast.
const HAIRC = ['#3a2a1a', '#5b3a1e', '#7a4a24', '#a85a2a', '#b34a2a', '#c0392b', '#caa14a', '#e6c878', '#d9d0c0', '#b0b0b0', '#8a8a8a'];
// Cold, stony, fjord-and-fur backdrops.
const BG = ['#dfe7ef', '#cdd9e5', '#b8c6d6', '#e2e0d5', '#d8e2e0', '#c9d6cf', '#e8e4dc', '#d0d8de', '#c4cfd8'];
// Helmet / hardware metals.
const METAL = ['#b7c0c8', '#9aa4ac', '#c9a24b', '#8f7a3e'];

// All Norse hair colors are natural, so a beard just inherits the hair tone;
// the guard keeps things safe if an off-palette color ever passes through.
const NATURAL = HAIRC;
const beardColor = (c) => NATURAL.includes(c) ? c : '#3a2a20';

// A woven braid running from (x,y) downward for `len`, used by hair and beards.
const braid = (x, y, len, c) => {
  let s = `<rect x="${x - 8}" y="${y}" width="16" height="${len}" rx="8" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;
  const n = Math.max(2, Math.floor(len / 16));
  for (let i = 0; i < n; i++) {
    const yy = y + 9 + (i * (len - 14)) / n;
    s += `<path d="M${x - 8} ${yy} Q${x} ${yy + 7} ${x + 8} ${yy}" fill="none" stroke="${S}" stroke-width="2.5"/>`;
  }
  return s;
};

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

const HAIR = [
  () => '',
  // long loose mane with two hanging side locks
  (c) => `<path d="M48 122 C48 70 82 40 120 40 C158 40 192 70 192 122 C192 98 174 82 152 86 C152 64 88 64 88 86 C66 82 48 98 48 122 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M50 110 C42 150 44 184 52 206 C60 196 62 180 68 160 C60 142 54 124 58 110 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M190 110 C198 150 196 184 188 206 C180 196 178 180 172 160 C180 142 186 124 182 110 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // crown with two long side braids
  (c) => `<path d="M50 120 C50 70 82 42 120 42 C158 42 190 70 190 120 C190 98 172 84 152 88 C152 66 88 66 88 88 C68 84 50 98 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` + braid(56, 118, 84, c) + braid(184, 118, 84, c),
  // shaved sides, hair pulled to a warrior top-knot
  (c) => `<circle cx="120" cy="30" r="14" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 30 C120 30 118 44 120 54" stroke="${S}" stroke-width="${W}" fill="none"/><path d="M74 108 C74 70 96 46 120 46 C144 46 166 70 166 108 C166 92 150 84 138 88 C138 72 102 72 102 88 C90 84 74 92 74 108 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // wild, windblown bushy mane
  (c) => `<path d="M44 128 C40 78 76 38 120 38 C164 38 200 78 196 128 C196 104 186 92 172 92 C176 74 150 58 120 58 C90 58 64 74 68 92 C54 92 44 104 44 128 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M46 118 C36 156 40 188 50 208 L70 150 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M194 118 C204 156 200 188 190 208 L170 150 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

const BROWS = [
  // angry V, inner ends driven low
  () => `<path d="M86 102 L110 110" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M154 102 L130 110" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // heavy flat bushy
  () => `<path d="M84 106 h28" stroke="${S}" stroke-width="7" stroke-linecap="round"/><path d="M128 106 h28" stroke="${S}" stroke-width="7" stroke-linecap="round"/>`,
  // furrowed scowl
  () => `<path d="M86 103 Q98 104 110 109" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M154 103 Q142 104 130 109" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // thick straight, set low
  () => `<path d="M85 108 h27" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M128 108 h27" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // one raised, skeptical
  () => `<path d="M86 104 h24" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M130 98 q12 -4 24 0" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

const EYES = [
  // intense, heavy upper lid
  () => `<path d="M84 122 q14 -6 28 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="127" r="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="4.5" fill="${S}"/><path d="M128 122 q14 -6 28 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="127" r="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="4.5" fill="${S}"/>`,
  // narrowed glare
  () => `<path d="M86 124 Q98 118 110 124 Q98 132 86 124 Z" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="125" r="4" fill="${S}"/><path d="M130 124 Q142 118 154 124 Q142 132 130 124 Z" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="141" cy="125" r="4" fill="${S}"/>`,
  // angry slits
  () => `<path d="M86 126 L110 122" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="100" cy="127" r="3.5" fill="${S}"/><path d="M154 126 L130 122" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="140" cy="127" r="3.5" fill="${S}"/>`,
  // wide battle-glare
  () => `<circle cx="98" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="123" r="5" fill="${S}"/><circle cx="142" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="123" r="5" fill="${S}"/>`,
  // deep-set, shadowed
  () => `<path d="M85 121 q13 -3 26 2" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><circle cx="98" cy="128" r="4" fill="${S}"/><path d="M129 121 q13 -3 26 2" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><circle cx="142" cy="128" r="4" fill="${S}"/>`,
  // one-eyed squint / scowl
  () => `<path d="M86 126 q12 -3 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="127" r="3.5" fill="${S}"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="5" fill="${S}"/>`,
];

const NOSE = [
  () => '',
  // broad bridge
  () => `<path d="M120 132 q-7 12 -4 17 q4 4 8 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // crooked, once-broken
  () => `<path d="M118 130 l-6 10 l5 4 l-4 6 q6 4 12 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
  // wide with flared nostrils
  () => `<path d="M112 146 q8 6 16 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="113" cy="145" r="1.6" fill="${S}"/><circle cx="127" cy="145" r="1.6" fill="${S}"/>`,
];

const MOUTH = [
  // grim, set line
  () => `<path d="M104 168 q16 4 32 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // scowl
  () => `<path d="M104 172 Q120 160 136 172" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // battle roar, teeth bared
  () => `<path d="M104 160 Q120 156 136 160 Q132 182 120 184 Q108 182 104 160 Z" fill="#7a2233" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M106 162 h28" stroke="#fff" stroke-width="4"/>`,
  // snarl with bared teeth
  () => `<path d="M106 166 Q120 170 134 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M112 165 v5 M122 166 v5" stroke="${S}" stroke-width="2"/>`,
  // faint grim smile
  () => `<path d="M106 166 Q120 176 134 166" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

const BEARD = [
  () => '',
  // heavy stubble
  () => `<path d="M70 150 C78 196 96 208 120 208 C144 208 162 196 170 150 C170 176 150 192 120 192 C90 192 70 176 70 150 Z" fill="#00000026"/>`,
  // full bushy beard
  (c) => `<path d="M64 146 C70 200 96 214 120 214 C144 214 170 200 176 146 C176 178 168 188 150 192 C150 178 90 178 90 192 C72 188 64 178 64 146 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // full beard finished with two woven braids
  (c) => `<path d="M66 146 C72 196 96 208 120 208 C144 208 168 196 174 146 C174 176 166 186 150 190 C150 176 90 176 90 190 C74 186 66 176 66 146 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` + braid(108, 196, 34, c) + braid(132, 196, 34, c),
  // forked beard
  (c) => `<path d="M66 148 C70 188 88 204 106 210 L120 196 L134 210 C152 204 170 188 174 148 C174 178 166 186 150 190 C150 176 90 176 90 190 C74 186 66 178 66 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // very long beard reaching down the chest
  (c) => `<path d="M64 146 C68 210 92 236 120 236 C148 236 172 210 176 146 C176 178 168 188 150 192 C150 178 90 178 90 192 C72 188 64 178 64 146 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // mustache over a chin patch
  (c) => `<path d="M120 158 C108 150 96 152 92 164 C101 168 111 164 120 161 C129 164 139 168 148 164 C144 152 132 150 120 158 Z" fill="${c}" stroke="${S}" stroke-width="3"/><path d="M100 186 q20 16 40 0 q-4 22 -20 30 q-16 -8 -20 -30 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

const WARPAINT = [
  () => '',
  () => '',
  // dark band across the eyes
  () => `<rect x="70" y="116" width="100" height="20" fill="#1c1c1c" opacity="0.72"/>`,
  // red vertical stripes down the cheeks
  () => `<g fill="#8e2420" opacity="0.8"><rect x="86" y="140" width="6" height="30" rx="3"/><rect x="98" y="142" width="6" height="30" rx="3"/><rect x="136" y="142" width="6" height="30" rx="3"/><rect x="148" y="140" width="6" height="30" rx="3"/></g>`,
  // black bars down the forehead and nose
  () => `<g fill="#1c1c1c" opacity="0.75"><rect x="112" y="96" width="7" height="70" rx="3"/><rect x="121" y="96" width="7" height="70" rx="3"/></g>`,
  // red slashes under the eyes
  () => `<g fill="#8e2420" opacity="0.8"><path d="M84 138 h28 l-4 8 h-20 Z"/><path d="M156 138 h-28 l4 8 h20 Z"/></g>`,
];

const SCAR = [
  () => '',
  () => '',
  // stitched scar over the left eye
  () => `<path d="M96 108 L100 146" stroke="#9c6b52" stroke-width="3" stroke-linecap="round"/><path d="M94 118 h12 M93 130 h14 M95 140 h11" stroke="#9c6b52" stroke-width="1.6"/>`,
  // slash across the right cheek
  () => `<path d="M140 140 L154 164" stroke="#9c6b52" stroke-width="3" stroke-linecap="round"/><path d="M142 146 l6 -3 M146 154 l6 -3" stroke="#9c6b52" stroke-width="1.6"/>`,
];

const HELMET = [
  () => '',
  () => '',
  // horned helmet with a bronze/steel dome
  (c) => `<path d="M58 92 C30 88 18 64 24 44 C34 56 44 62 58 66 C54 76 54 84 58 92 Z" fill="#e8ddc5" stroke="${S}" stroke-width="${W}"/><path d="M182 92 C210 88 222 64 216 44 C206 56 196 62 182 66 C186 76 186 84 182 92 Z" fill="#e8ddc5" stroke="${S}" stroke-width="${W}"/><path d="M54 96 C54 54 86 34 120 34 C154 34 186 54 186 96 C150 82 90 82 54 96 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><rect x="50" y="90" width="140" height="13" rx="6" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 44 L120 90" stroke="${S}" stroke-width="3" opacity="0.5"/>`,
  // tall bull horns sweeping upward
  (c) => `<path d="M60 88 C38 74 30 44 40 24 C48 40 60 52 72 60 Z" fill="#e8ddc5" stroke="${S}" stroke-width="${W}"/><path d="M180 88 C202 74 210 44 200 24 C192 40 180 52 168 60 Z" fill="#e8ddc5" stroke="${S}" stroke-width="${W}"/><path d="M54 96 C54 54 86 36 120 36 C154 36 186 54 186 96 C150 82 90 82 54 96 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><rect x="50" y="90" width="140" height="13" rx="6" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="66" cy="96" r="3" fill="${S}"/><circle cx="174" cy="96" r="3" fill="${S}"/>`,
  // winged helmet
  (c) => `<path d="M58 78 C36 66 18 68 6 76 C22 76 30 82 38 90 C26 88 18 92 12 98 C30 96 44 92 60 90 Z" fill="#f4f4f4" stroke="${S}" stroke-width="${W}"/><path d="M182 78 C204 66 222 68 234 76 C218 76 210 82 202 90 C214 88 222 92 228 98 C210 96 196 92 180 90 Z" fill="#f4f4f4" stroke="${S}" stroke-width="${W}"/><path d="M54 96 C54 54 86 36 120 36 C154 36 186 54 186 96 C150 82 90 82 54 96 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><rect x="50" y="90" width="140" height="13" rx="6" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // conical spangenhelm with a nose guard
  (c) => `<path d="M120 26 C150 30 170 58 174 96 C140 84 100 84 66 96 C70 58 90 30 120 26 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><rect x="60" y="92" width="120" height="12" rx="6" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M114 100 L114 128 Q120 134 126 128 L126 100 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 30 L120 92" stroke="${S}" stroke-width="3" opacity="0.4"/><circle cx="120" cy="30" r="4" fill="${c}" stroke="${S}" stroke-width="2"/>`,
  // spectacle-guard helm framing the eyes
  (c) => `<path d="M120 28 C148 32 168 58 172 94 C140 82 100 82 68 94 C72 58 92 32 120 28 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><rect x="62" y="90" width="116" height="12" rx="6" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M84 102 a16 16 0 0 0 -2 26 M156 102 a16 16 0 0 1 2 26" fill="none" stroke="${S}" stroke-width="${W}"/><path d="M114 102 L114 126 Q120 132 126 126 L126 102 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // fur-trimmed dome
  (c) => `<path d="M56 92 C56 54 86 36 120 36 C154 36 184 54 184 92 C150 80 90 80 56 92 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M48 92 C60 84 180 84 192 92 C192 104 186 112 180 112 C176 104 64 104 60 112 C54 112 48 104 48 92 Z" fill="#6b4f36" stroke="${S}" stroke-width="${W}"/><circle cx="120" cy="40" r="4" fill="${S}"/>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, metal: METAL, helmet: HELMET, hair: HAIR, warpaint: WARPAINT, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, beard: BEARD, scar: SCAR };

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
  // A helmet hides the hair so top-knots and manes don't poke through the steel.
  const helmetFrag = p('helmet')(p('metal'));
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    ears(skin),
    head(skin),
    p('warpaint')(),
    p('beard')(beardColor(hairc)),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(),
    p('scar')(),
    helmetFrag ? '' : p('hair')(hairc),
    helmetFrag,
  ];
  return svgDoc(options.size, layers);
}
