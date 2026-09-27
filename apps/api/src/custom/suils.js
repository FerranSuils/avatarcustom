/*!
 * "suils" — seed-composed 2D avatar style. Flat, bold-outline faces.
 * All parts authored on one template (viewBox 0 0 240 240, face at cx=120)
 * so every combination fits. Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('suils');
const S = '#111';
const W = 4;

const SKIN = ['#ffdbb4', '#f8d3b0', '#eab188', '#c68642', '#8d5524', '#5c3a21', '#fcece2', '#e8b98c', '#7a4a2b'];
const HAIRC = ['#2b2b2b', '#4a3222', '#7a4a24', '#a85a2a', '#caa14a', '#e6c878', '#b34a3a', '#5b6cc4', '#3aa0a0', '#d76fb0', '#e8e8e8', '#9b59b6', '#6f4e37', '#5fbf77'];
const BG = ['#eef1f6', '#dbeafe', '#dcfce7', '#fee2e2', '#fef9c3', '#f3e8ff', '#e0f2fe', '#fce7f3', '#ffedd5', '#e2e8f0', '#d1fae5', '#fae8ff', '#e0e7ff'];

// Beards look natural: realistic hair tones pass through, but vibrant dye colors
// (blue/teal/pink/purple/green…) map to dark brown so a teal-haired character
// doesn't get a teal beard.
const NATURAL = ['#2b2b2b', '#4a3222', '#7a4a24', '#a85a2a', '#caa14a', '#e6c878', '#b34a3a', '#e8e8e8', '#6f4e37'];
const beardColor = (c) => NATURAL.includes(c) ? c : '#3a2a20';

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

const HAIR = [
  () => '',
  (c) => `<path d="M52 118 C52 66 82 40 120 40 C158 40 188 66 188 118 C188 96 170 78 150 82 C150 62 96 62 90 82 C70 78 52 96 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  (c) => `<path d="M50 120 L64 70 L82 100 L96 56 L116 96 L126 52 L146 98 L162 64 L178 104 L190 120 C190 78 160 40 120 40 C80 40 50 78 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  (c) => `<circle cx="120" cy="34" r="20" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M54 120 C54 70 84 44 120 44 C156 44 186 70 186 120 C186 98 168 82 150 84 C150 66 90 66 90 84 C72 82 54 98 54 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  (c) => `<path d="M44 150 C40 90 78 40 120 40 C162 40 200 90 196 150 C196 120 182 92 168 92 C168 66 72 66 72 92 C58 92 44 120 44 150 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M50 130 C46 172 52 196 60 202 L74 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M190 130 C194 172 188 196 180 202 L166 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="72" cy="78" r="24"/><circle cx="104" cy="60" r="26"/><circle cx="140" cy="60" r="26"/><circle cx="170" cy="80" r="22"/><path d="M56 110 C56 74 84 48 120 48 C156 48 186 74 186 110 C186 94 170 84 150 86 C150 70 90 70 90 86 C70 84 56 94 56 110 Z"/></g>`,
  (c) => `<path d="M108 88 C102 58 110 34 120 26 C130 34 138 58 132 88 C126 78 114 78 108 88 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M96 96 C96 84 108 78 120 78 C132 78 144 84 144 96 C136 90 104 90 96 96 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  (c) => `<path d="M52 120 C52 70 82 42 120 42 C160 42 188 70 188 116 C188 96 172 80 150 84 C150 64 118 62 108 74 C104 66 78 70 72 92 C60 96 52 106 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  (c) => `<circle cx="120" cy="70" r="60" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M60 120 C60 120 60 96 74 88 C110 84 130 84 166 88 C180 96 180 120 180 120 Z" fill="${c}"/>`,
  // pigtails
  (c) => `<circle cx="52" cy="128" r="22" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="188" cy="128" r="22" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M56 116 C56 70 84 44 120 44 C156 44 184 70 184 116 C184 96 168 82 150 84 C150 68 90 68 90 84 C72 82 56 96 56 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // top knot
  (c) => `<circle cx="120" cy="30" r="15" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 30 L120 60" stroke="${S}" stroke-width="${W}"/><path d="M58 116 C58 74 86 46 120 46 C154 46 182 74 182 116 C182 98 168 86 150 88 C150 72 90 72 90 88 C72 86 58 98 58 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // buzz
  (c) => `<path d="M56 118 C56 72 84 46 120 46 C156 46 184 72 184 118 C184 104 172 92 150 92 C150 80 90 80 90 92 C68 92 56 104 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" opacity="0.9"/>`,
  // long wavy (crown + two long side locks)
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M48 120 C48 70 82 42 120 42 C158 42 192 70 192 120 C192 98 174 82 152 86 C152 66 88 66 88 86 C66 82 48 98 48 120 Z"/><path d="M50 108 C44 150 46 180 52 200 C60 190 62 176 66 158 C60 140 56 122 58 110 Z"/><path d="M190 108 C196 150 194 180 188 200 C180 190 178 176 174 158 C180 140 184 122 182 110 Z"/></g>`,
  // undercut (volume on top, tapered sides)
  (c) => `<path d="M60 112 C58 66 88 44 120 44 C152 44 184 66 182 112 C176 100 166 96 158 98 C154 84 132 78 118 80 C104 82 96 90 92 100 C84 96 70 100 60 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // fringe / bangs (scalloped edge across the forehead)
  (c) => `<path d="M52 116 C52 66 84 42 120 42 C156 42 188 66 188 116 C188 116 180 118 172 112 C170 118 160 120 156 112 C154 118 144 120 140 112 C138 118 128 120 124 112 C122 118 112 120 108 112 C106 118 96 120 92 112 C90 118 80 120 76 112 C72 118 60 118 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // dreadlocks (crown + hanging locks)
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M54 116 C54 68 84 44 120 44 C156 44 186 68 186 116 C186 96 168 84 150 86 C150 68 90 68 90 86 C72 84 54 96 54 116 Z"/><rect x="44" y="110" width="12" height="70" rx="6"/><rect x="58" y="122" width="12" height="82" rx="6"/><rect x="170" y="122" width="12" height="82" rx="6"/><rect x="184" y="110" width="12" height="70" rx="6"/></g>`,
];

const EYES = [
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="5" fill="${S}"/>`,
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<ellipse cx="98" cy="126" rx="12" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="104" cy="126" r="4.5" fill="${S}"/><ellipse cx="142" cy="126" rx="12" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="148" cy="126" r="4.5" fill="${S}"/>`,
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="127" r="6" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="145" cy="127" r="6" fill="${S}"/>`,
  () => `<path d="M86 124 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 124 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="130" r="3" fill="${S}"/><circle cx="142" cy="130" r="3" fill="${S}"/>`,
  () => `<path d="M87 126 Q98 116 109 126" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="5" fill="${S}"/>`,
  // narrow suspicious
  () => `<path d="M86 128 q12 -4 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="126" r="4" fill="${S}"/><path d="M130 128 q12 -4 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="126" r="4" fill="${S}"/>`,
  // starry
  () => `<circle cx="98" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="6" fill="${S}"/><circle cx="95" cy="123" r="2" fill="#fff"/><circle cx="142" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="6" fill="${S}"/><circle cx="139" cy="123" r="2" fill="#fff"/>`,
  // wink (left closed, right open)
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="5" fill="${S}"/>`,
  // sleepy half-lidded
  () => `<path d="M86 124 q12 6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M89 130 q9 3 18 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><path d="M130 124 q12 6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M133 130 q9 3 18 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
];

const BROWS = [
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 104 q12 6 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 106 q12 -4 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M88 103 l22 4" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 107 l22 -4" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // raised / surprised (high arch)
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thick / bushy (flat and bold)
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

const NOSE = [
  () => '',
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  // small triangle
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
];

const MOUTH = [
  () => `<path d="M104 164 Q120 180 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M108 162 Q120 178 132 162 Q120 170 108 162 Z" fill="#b0324a" stroke="${S}" stroke-width="4" stroke-linejoin="round"/>`,
  () => `<path d="M106 166 Q120 158 134 166 Q120 176 106 166 Z" fill="#c0392b" stroke="${S}" stroke-width="3"/>`,
  () => `<path d="M106 168 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M100 162 Q120 184 140 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 162 h40" stroke="${S}" stroke-width="4"/>`,
  () => `<ellipse cx="120" cy="168" rx="8" ry="10" fill="#b0324a" stroke="${S}" stroke-width="4"/>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="122" cy="174" rx="7" ry="8" fill="#e5738a" stroke="${S}" stroke-width="3"/>`,
  // frown
  () => `<path d="M104 172 Q120 158 136 172" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // smirk (asymmetric)
  () => `<path d="M106 166 q14 6 28 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // cat / uwu
  () => `<path d="M108 164 q6 8 12 0 q6 8 12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

const BEARD = [
  () => '',
  () => '',
  () => '',
  // stubble
  () => `<path d="M70 150 C78 196 96 208 120 208 C144 208 162 196 170 150 C170 176 150 192 120 192 C90 192 70 176 70 150 Z" fill="#00000022"/>`,
  // full
  (c) => `<path d="M66 148 C74 198 96 210 120 210 C144 210 166 198 174 148 C174 176 168 186 150 190 C150 176 90 176 90 190 C72 186 66 176 66 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // goatee (from lower lip to chin)
  (c) => `<path d="M110 172 q10 6 20 0 q5 18 -10 32 q-15 -14 -10 -32 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // mustache (sits on the upper lip)
  (c) => `<path d="M120 158 C108 150 96 152 92 163 C101 167 111 163 120 160 C129 163 139 167 148 163 C144 152 132 150 120 158 Z" fill="${c}" stroke="${S}" stroke-width="3"/>`,
];

const GLASSES = [
  () => '',
  () => `<g fill="none" stroke="${S}" stroke-width="4"><circle cx="98" cy="126" r="17"/><circle cx="142" cy="126" r="17"/><path d="M115 126 h10"/><path d="M81 122 l-14 -4"/><path d="M159 122 l14 -4"/></g>`,
  () => `<g fill="none" stroke="${S}" stroke-width="4"><rect x="80" y="112" width="34" height="28" rx="5"/><rect x="126" y="112" width="34" height="28" rx="5"/><path d="M114 126 h12"/><path d="M80 120 l-14 -3"/><path d="M160 120 l14 -3"/></g>`,
  () => `<g stroke="${S}" stroke-width="4"><rect x="80" y="112" width="34" height="26" rx="8" fill="#222"/><rect x="126" y="112" width="34" height="26" rx="8" fill="#222"/><path d="M114 120 h12" fill="none"/><path d="M80 118 l-14 -3" fill="none"/><path d="M160 118 l14 -3" fill="none"/></g>`,
];

const EARRING = [
  () => '',
  () => `<circle cx="55" cy="152" r="4" fill="${S}"/><circle cx="185" cy="152" r="4" fill="${S}"/>`,
  () => `<circle cx="55" cy="156" r="7" fill="none" stroke="${S}" stroke-width="3"/><circle cx="185" cy="156" r="7" fill="none" stroke="${S}" stroke-width="3"/>`,
];

const HAT = [
  () => '',
  () => '',
  () => '',
  // cap
  (c) => `<path d="M54 96 C54 60 88 42 120 42 C152 42 186 60 186 96 C150 84 90 84 54 96 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M40 98 C64 88 96 86 120 86 L120 98 C96 98 66 100 46 108 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // beanie
  (c) => `<path d="M54 100 C54 62 88 46 120 46 C152 46 186 62 186 100 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><rect x="52" y="96" width="136" height="14" rx="7" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

const ACCESSORY = [
  () => '',
  () => '',
  () => `<g transform="translate(188 150)"><g fill="#e07a5f" stroke="${S}" stroke-width="2.5">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-11" rx="7" ry="11" transform="rotate(${a})"/>`).join('')}</g><circle cx="0" cy="0" r="4" fill="${S}"/></g>`,
  () => '',
  // over-ear headphones (band over crown, cups over the ears)
  () => `<g stroke="${S}" stroke-width="${W}"><path d="M52 132 C52 76 90 52 120 52 C150 52 188 76 188 132" fill="none"/><rect x="43" y="120" width="20" height="30" rx="8" fill="#333"/><rect x="177" y="120" width="20" height="30" rx="8" fill="#333"/></g>`,
  // small nose stud
  () => `<circle cx="132" cy="140" r="2.5" fill="#f5d76e" stroke="${S}" stroke-width="1"/>`,
  // bandana (strip across the forehead with a side knot)
  () => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M52 92 C52 92 84 76 120 76 C156 76 188 92 188 92 L186 104 C186 104 156 90 120 90 C84 90 54 104 54 104 Z" fill="#2e86de"/><path d="M184 94 l20 -6 l-6 14 l14 4 l-16 6 Z" fill="#2e86de"/></g>`,
];

const BLUSH = [
  () => '',
  () => '',
  () => `<ellipse cx="82" cy="150" rx="9" ry="5" fill="#ff9aa2" opacity="0.6"/><ellipse cx="158" cy="150" rx="9" ry="5" fill="#ff9aa2" opacity="0.6"/>`,
];

const FRECKLES = [
  () => '',
  () => '',
  () => `<g fill="#8d5524" opacity="0.5">${[[100,150],[108,154],[92,154],[140,150],[132,154],[148,154]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="2"/>`).join('')}</g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, hat: HAT, hair: HAIR, eyes: EYES, brows: BROWS, nose: NOSE, mouth: MOUTH, beard: BEARD, glasses: GLASSES, earring: EARRING, accessory: ACCESSORY, blush: BLUSH, freckles: FRECKLES };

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
  // A hat hides the hair so tall styles (mohawk, bun…) don't poke through it.
  const hatFrag = p('hat')(hairc === '#2b2b2b' ? '#c0392b' : hairc);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('earring')(),
    ears(skin),
    head(skin),
    p('blush')(),
    p('beard')(beardColor(hairc)),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('freckles')(),
    p('mouth')(),
    p('glasses')(),
    hatFrag ? '' : p('hair')(hairc),
    hatFrag,
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
