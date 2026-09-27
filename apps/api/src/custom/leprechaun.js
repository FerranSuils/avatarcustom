/*!
 * "leprechaun" — seed-composed 2D avatar style. Cheerful, festive Irish
 * leprechauns with a flat, bold-outline look. All parts authored on one template
 * (viewBox 0 0 240 240, face at cx=120) so every combination fits. A signature
 * green buckled top hat sits on the crown (and suppresses crown hair — the ginger
 * beard and sideburns still show). Add entries to any array to add more variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('leprechaun');
const S = '#2a1a12';
const W = 4;

// Fair and ruddy skin, plus a couple of rosy tones.
const SKIN = ['#ffe0bd', '#ffd7ba', '#f8d3b0', '#f2c6a0', '#eab188', '#e8b98c', '#ffcdb8', '#f6c0a8', '#e6a888'];
// Ginger / red / auburn — used for hair, beard and brows.
const HAIRC = ['#c0392b', '#b34a2a', '#a85a2a', '#d35400', '#e07b39', '#cf6a2e', '#8a4420', '#e8a04a', '#bf5a2a'];
// The many greens of a leprechaun's hat and waistcoat.
const HATC = ['#1e7a3c', '#166534', '#0f5c2e', '#2e8b57', '#3a9d5a', '#276749', '#14532d', '#207a44'];
// Festive backdrops — shamrock greens, golds and creams.
const BG = ['#d1fae5', '#a7f3d0', '#86efac', '#bbf7d0', '#dcfce7', '#fef9c3', '#fde68a', '#fef3c7', '#e0f2e9', '#c7f0d8', '#f0fdf4', '#faf3d8', '#e6f7ec'];

// Ginger tones are all natural, so a beard just inherits the hair color; the
// guard keeps things safe if an off-palette color ever passes through.
const NATURAL = HAIRC;
const beardColor = (c) => NATURAL.includes(c) ? c : '#8a4420';

const neck = (skin) =>
  `<path d="M104 194 L104 214 Q120 222 136 214 L136 194 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// A little shamrock, reused on the hatband and as a cheek accessory.
const clover = (cx, cy, s) =>
  `<g transform="translate(${cx} ${cy}) scale(${s})" fill="#2ecc71" stroke="${S}" stroke-width="1.5" stroke-linejoin="round">` +
  `<circle cx="0" cy="-4" r="4.2"/><circle cx="-4.5" cy="2" r="4.2"/><circle cx="4.5" cy="2" r="4.2"/>` +
  `<path d="M0 5 L0 11" fill="none" stroke="#1e7a3c" stroke-width="2"/></g>`;

// Top-hat building blocks — a SINGLE wide silhouette so the hat reads as one
// piece: a tapered crown whose base is as wide as the head where they meet
// (head edge ≈ x70 at y66, x64 at y74), plus a brim that tucks the head's dome
// fully underneath. No separate skull-cap layer.
const hatBody = (c) =>
  `<ellipse cx="120" cy="78" rx="82" ry="12" fill="${c}"/>` +
  `<path d="M68 80 L76 28 Q78 16 92 16 L148 16 Q162 16 164 28 L172 80 Z" fill="${c}"/>` +
  `<rect x="72" y="58" width="96" height="16" fill="#0b3d20"/>`;
const hatBodyTall = (c) =>
  `<ellipse cx="120" cy="78" rx="82" ry="12" fill="${c}"/>` +
  `<path d="M68 80 L78 12 Q80 4 92 4 L148 4 Q160 4 162 12 L172 80 Z" fill="${c}"/>` +
  `<rect x="72" y="58" width="96" height="16" fill="#0b3d20"/>`;
const buckle =
  `<rect x="111" y="56" width="18" height="20" fill="#f5d76e" stroke="${S}" stroke-width="2.5"/>` +
  `<rect x="116" y="61" width="8" height="10" fill="none" stroke="${S}" stroke-width="2.5"/>`;
const gwrap = (inner) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${inner}</g>`;

// HAT — signature green top hat. Takes the chosen green (c). A couple of none.
const HAT = [
  () => '',
  () => '',
  // classic buckled top hat
  (c) => gwrap(hatBody(c) + buckle),
  // tall stovepipe
  (c) => gwrap(hatBodyTall(c) + buckle),
  // jauntily tilted
  (c) => `<g transform="rotate(-6 120 78)">${gwrap(hatBody(c) + buckle)}</g>`,
  // a shamrock tucked in the band
  (c) => gwrap(hatBody(c)) + clover(120, 66, 1.15),
  // a gold coin on the band
  (c) => gwrap(hatBody(c)) + `<circle cx="120" cy="66" r="9" fill="#f5d76e" stroke="${S}" stroke-width="2.5"/><circle cx="120" cy="66" r="5" fill="none" stroke="#c9a24b" stroke-width="1.5"/>`,
  // worn and battered
  (c) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><ellipse cx="120" cy="80" rx="80" ry="12" fill="${c}"/><path d="M70 82 L76 40 Q74 26 92 26 L126 24 Q154 20 158 36 L170 82 Z" fill="${c}"/><rect x="74" y="60" width="92" height="15" fill="#0b3d20"/><rect x="112" y="58" width="16" height="18" fill="#c9a24b" stroke="${S}" stroke-width="2.5"/></g><path d="M94 38 l10 6 l-8 6 Z" fill="#00000022"/>`,
];

// HAIR — curly ginger crown, shown only when there's no hat. Takes (c).
const HAIR = [
  () => '',
  // curly mop
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M56 112 C56 72 84 46 120 46 C156 46 184 72 184 112 C184 96 172 86 160 88 C158 74 150 70 144 74 C140 64 128 62 120 66 C112 62 100 64 96 74 C90 70 82 74 80 88 C68 86 56 96 56 112 Z"/><circle cx="70" cy="92" r="10"/><circle cx="96" cy="74" r="11"/><circle cx="144" cy="74" r="11"/><circle cx="170" cy="92" r="10"/></g>`,
  // tousled side-swept
  (c) => `<path d="M54 116 C54 68 84 44 120 44 C160 44 186 70 186 112 C186 94 170 80 150 84 C150 66 116 62 106 74 C102 66 78 70 72 92 C60 96 54 104 54 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // neat short with a part
  (c) => `<path d="M58 114 C58 72 86 46 120 46 C154 46 182 72 182 114 C182 98 168 88 150 90 C150 74 128 72 118 78 C112 68 92 74 90 90 C72 88 58 98 58 114 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M118 50 Q108 70 96 86" fill="none" stroke="${S}" stroke-width="2" opacity="0.5"/>`,
  // wild curls
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="72" cy="80" r="20"/><circle cx="100" cy="62" r="22"/><circle cx="140" cy="62" r="22"/><circle cx="168" cy="80" r="20"/><path d="M58 110 C58 76 84 52 120 52 C156 52 182 76 182 110 C182 94 168 86 150 88 C150 72 90 72 90 88 C72 86 58 94 58 110 Z"/></g>`,
];

// BROWS — bushy ginger brows around y104–108. Takes (c).
const BROWS = [
  (c) => `<path d="M84 106 q14 -8 28 -2" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M128 104 q14 -6 28 2" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`,
  (c) => `<path d="M84 106 h28" stroke="${c}" stroke-width="7" stroke-linecap="round"/><path d="M128 106 h28" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`,
  // raised, merry
  (c) => `<path d="M84 108 q14 -10 28 -2" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M128 106 q14 -8 28 0" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`,
  // angled
  (c) => `<path d="M86 102 l24 6 M130 108 l24 -6" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`,
  // bushy tufts
  (c) => `<g stroke="${c}" stroke-width="3" stroke-linecap="round"><path d="M84 108 l8 -5 M92 104 l8 4 M100 106 l10 -3 M128 105 l8 3 M136 108 l8 -4 M144 104 l10 4"/></g>`,
  // thick filled
  (c) => `<path d="M84 104 q14 -4 28 2 q-14 2 -28 -2 Z" fill="${c}" stroke="${S}" stroke-width="2"/><path d="M128 106 q14 -6 28 -2 q-14 6 -28 2 Z" fill="${c}" stroke="${S}" stroke-width="2"/>`,
];

// EYES — bright twinkling green eyes. cy≈126, left cx≈98, right cx≈142.
const EYES = [
  // round green with a twinkle
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="6" fill="#2e8b57"/><circle cx="98" cy="126" r="2.5" fill="${S}"/><circle cx="95" cy="123" r="2" fill="#fff"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="6" fill="#2e8b57"/><circle cx="142" cy="126" r="2.5" fill="${S}"/><circle cx="139" cy="123" r="2" fill="#fff"/>`,
  // merry closed arcs
  () => `<path d="M87 128 Q98 118 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 118 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // playful wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="6" fill="#2e8b57"/><circle cx="142" cy="126" r="2.5" fill="${S}"/><circle cx="139" cy="123" r="2" fill="#fff"/>`,
  // big sparkly
  () => `<circle cx="97" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="7" fill="#3aa05a"/><circle cx="98" cy="127" r="3" fill="${S}"/><circle cx="94" cy="123" r="2.5" fill="#fff"/><circle cx="143" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="7" fill="#3aa05a"/><circle cx="142" cy="127" r="3" fill="${S}"/><circle cx="139" cy="123" r="2.5" fill="#fff"/>`,
  // sly narrowed
  () => `<path d="M86 126 q12 -3 24 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><circle cx="98" cy="127" r="4" fill="#2e8b57"/><path d="M130 126 q12 -3 24 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><circle cx="142" cy="127" r="4" fill="#2e8b57"/>`,
  // wide delighted
  () => `<ellipse cx="98" cy="126" rx="11" ry="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="6" fill="#2e8b57"/><circle cx="98" cy="127" r="2.5" fill="${S}"/><circle cx="95" cy="123" r="2" fill="#fff"/><ellipse cx="142" cy="126" rx="11" ry="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="6" fill="#2e8b57"/><circle cx="142" cy="127" r="2.5" fill="${S}"/><circle cx="139" cy="123" r="2" fill="#fff"/>`,
  // mischievous side glance
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="102" cy="126" r="5.5" fill="#2e8b57"/><circle cx="102" cy="126" r="2.5" fill="${S}"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="146" cy="126" r="5.5" fill="#2e8b57"/><circle cx="146" cy="126" r="2.5" fill="${S}"/>`,
];

// NOSE — small ruddy noses around y140–146.
const NOSE = [
  () => `<path d="M120 132 q-5 10 -2 14 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // round ruddy button
  () => `<ellipse cx="120" cy="144" rx="6" ry="5" fill="#e8927c" stroke="${S}" stroke-width="2.5"/>`,
  () => `<circle cx="120" cy="144" r="3.5" fill="${S}"/>`,
  // wide with nostrils
  () => `<path d="M114 144 q6 5 12 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="114" cy="143" r="1.6" fill="${S}"/><circle cx="126" cy="143" r="1.6" fill="${S}"/>`,
];

// MOUTH — mischievous grins and sly smiles around y162–186.
const MOUTH = [
  // mischievous grin
  () => `<path d="M100 162 Q120 182 140 162 Q120 172 100 162 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/>`,
  // wide toothy grin
  () => `<path d="M100 162 Q120 180 140 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 162 h40" stroke="${S}" stroke-width="4"/><path d="M112 162 v8 M120 162 v10 M128 162 v8" stroke="${S}" stroke-width="1.5"/>`,
  // sly smile
  () => `<path d="M104 166 q16 6 32 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // open laugh
  () => `<path d="M104 160 Q120 166 136 160 Q134 184 120 186 Q106 184 104 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 161 h32" stroke="#fff" stroke-width="4"/>`,
  // smirk
  () => `<path d="M106 168 q12 4 26 -4" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // small merry smile
  () => `<path d="M106 164 Q120 176 134 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // gap-tooth grin
  () => `<path d="M102 163 Q120 178 138 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M116 165 v8 M124 165 v8" stroke="${S}" stroke-width="2"/>`,
];

// BEARD — bushy ginger beards. Takes (c). A couple of none.
const BEARD = [
  () => '',
  () => '',
  // full rounded
  (c) => `<path d="M64 148 C70 200 96 212 120 212 C144 212 170 200 176 148 C176 178 168 188 150 192 C150 178 90 178 90 192 C72 188 64 178 64 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // curly (scalloped bottom)
  (c) => `<path d="M66 148 C66 190 88 214 120 214 C152 214 174 190 174 148 C174 176 166 186 150 190 C150 176 90 176 90 190 C74 186 66 176 66 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><g fill="${c}" stroke="${S}" stroke-width="2.5"><circle cx="84" cy="204" r="9"/><circle cx="104" cy="212" r="9"/><circle cx="120" cy="214" r="9"/><circle cx="136" cy="212" r="9"/><circle cx="156" cy="204" r="9"/></g>`,
  // long pointed
  (c) => `<path d="M66 148 C68 206 92 236 120 236 C148 236 172 206 174 148 C174 178 166 188 150 192 C150 178 90 178 90 192 C74 188 66 178 66 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // forked
  (c) => `<path d="M66 148 C70 190 88 206 106 212 L120 196 L134 212 C152 206 170 190 174 148 C174 178 166 188 150 192 C150 178 90 178 90 192 C74 188 66 178 66 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // mutton chops + mustache
  (c) => `<path d="M66 148 C66 176 72 190 86 196 C92 180 92 168 88 150 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M174 148 C174 176 168 190 154 196 C148 180 148 168 152 150 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 158 C108 150 96 152 92 163 C101 167 111 163 120 160 C129 163 139 167 148 163 C144 152 132 150 120 158 Z" fill="${c}" stroke="${S}" stroke-width="3"/>`,
];

// BLUSH — rosy round cheeks. A couple of none.
const BLUSH = [
  () => '',
  () => `<ellipse cx="80" cy="152" rx="11" ry="7" fill="#ff8a8a" opacity="0.55"/><ellipse cx="160" cy="152" rx="11" ry="7" fill="#ff8a8a" opacity="0.55"/>`,
  () => `<circle cx="80" cy="152" r="9" fill="#ff7a7a" opacity="0.5"/><circle cx="160" cy="152" r="9" fill="#ff7a7a" opacity="0.5"/>`,
  () => '',
];

// FRECKLES — mostly none.
const FRECKLES = [
  () => '',
  () => '',
  () => `<g fill="#b5502f" opacity="0.55">${[[96, 150], [104, 154], [88, 154], [144, 150], [136, 154], [152, 154], [100, 146], [140, 146]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2"/>`).join('')}</g>`,
];

// COLLAR — green waistcoat with a gold button at the neck. Takes green (c). Mostly none.
const COLLAR = [
  () => '',
  () => '',
  // waistcoat with two gold buttons
  (c) => `<path d="M70 240 L70 210 Q120 226 170 210 L170 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M120 214 L120 240" fill="none" stroke="${S}" stroke-width="2.5"/><circle cx="120" cy="222" r="4" fill="#f5d76e" stroke="${S}" stroke-width="1.5"/><circle cx="120" cy="234" r="4" fill="#f5d76e" stroke="${S}" stroke-width="1.5"/>`,
  // collar with a bow and a gold button
  (c) => `<path d="M72 240 L80 212 Q120 224 160 212 L168 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M104 214 L120 226 L136 214" fill="none" stroke="${S}" stroke-width="3"/><circle cx="120" cy="230" r="4.5" fill="#f5d76e" stroke="${S}" stroke-width="1.5"/>`,
];

// ACCESSORY — festive extras (shamrock, coin, sideburns, pipe, horseshoe). Takes (hairc). Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  // a shamrock by the cheek
  () => clover(178, 150, 1.6),
  // a gold coin by the cheek
  () => `<circle cx="176" cy="150" r="12" fill="#f5d76e" stroke="${S}" stroke-width="3"/><circle cx="176" cy="150" r="7" fill="none" stroke="#c9a24b" stroke-width="2"/><circle cx="176" cy="150" r="2" fill="#c9a24b"/>`,
  // curly sideburns
  (c) => `<g fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"><path d="M64 150 q-6 12 4 20 q10 6 6 -4"/><path d="M176 150 q6 12 -4 20 q-10 6 -6 -4"/></g>`,
  // a small pipe
  () => `<g stroke="${S}" stroke-width="2.5" stroke-linejoin="round" fill="#6b4a34"><path d="M134 168 L158 176 L160 166 A7 7 0 0 1 174 168 L172 178 A9 9 0 0 1 154 180 Z"/></g><g fill="#d8d2c8" opacity="0.75"><circle cx="168" cy="158" r="2.5"/><circle cx="173" cy="150" r="3"/><circle cx="167" cy="146" r="2"/></g>`,
  // a lucky horseshoe
  () => `<g transform="translate(176 150)" fill="none" stroke="#c9a24b" stroke-width="5" stroke-linecap="round"><path d="M-9 8 A11 11 0 1 1 9 8"/></g><g fill="#c9a24b"><circle cx="169" cy="157" r="2"/><circle cx="183" cy="157" r="2"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, hatColor: HATC, hat: HAT, hair: HAIR, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, beard: BEARD, blush: BLUSH, freckles: FRECKLES, collar: COLLAR, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const green = p('hatColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // The hat hides the crown hair; the beard and sideburns still show beneath it.
  const hatFrag = p('hat')(green);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    neck(skin),
    ears(skin),
    head(skin),
    p('collar')(green),
    p('beard')(beardColor(hairc)),
    p('blush')(),
    p('brows')(hairc),
    p('eyes')(),
    p('nose')(),
    p('freckles')(),
    p('mouth')(),
    hatFrag ? '' : p('hair')(hairc),
    hatFrag,
    p('accessory')(hairc),
  ];
  return svgDoc(options.size, layers);
}
