/*!
 * "orc" — seed-composed 2D avatar style. Fierce fantasy orc warriors: deep
 * green / grey-green / umber skin, TUSKS rising from the lower jaw at the mouth
 * corners (ALWAYS present, coexisting with every expression), pointed ears, war
 * paint, battle scars, and an avataaars-grade expression set (the battle-roar +
 * tusks is the money shot). Every part is authored on the shared template
 * (viewBox 0 0 240 240, face at cx=120) so any ears + hair/helm + expression
 * combination lines up. Add entries to any array for variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('orc');
const S = '#1a1e16';
const W = 4;

// 12+ orc skins: deep greens, grey-greens, umber browns.
const SKIN = ['#4e6b3f', '#3f5c33', '#557a44', '#48684a', '#5c7a50', '#3a5238', '#4a5d46', '#67734f', '#6b5a38', '#7a6440', '#5a4a30', '#4f6650', '#38503a', '#6a6b4a'];
const HAIRC = ['#15130f', '#2b2419', '#3d3123', '#4a3b28', '#5a5a4a', '#7a7a68', '#b0a488', '#2f3a2a', '#6b2f2f', '#403a4a'];
// War red, storm grey, swamp, ember, night — 12+.
const BG = ['#7a3b34', '#8a4038', '#5a5a5f', '#6b6b70', '#4a5a44', '#3f5240', '#8a5a2a', '#b06a2a', '#2f3540', '#3a3f4a', '#5a4a3a', '#4a3a3a', '#3a4a4a', '#6a5240'];
const LEATHERC = ['#5a3a28', '#6f4525', '#4e3b2a', '#3a2f24', '#5a5548'];
const FURC = ['#4a4038', '#5a5045', '#6b5f4a', '#3a352c', '#7a6a50'];

const BONE = '#e8dfc8';
const METAL = '#9aa0a8';
const METALD = '#6b7178';
const GOLD = '#d4a24e';
const MOUTHD = '#3a1c1a';
const TONGUE = '#c76476';
const VOMIT = '#a9c24a';
const VOMITD = '#84a038';
const HEART = '#e0556b';
const AMBER = '#e0a83a';
const WAR = '#b23b34';
const WARW = '#e8e0d0';
const WARBLK = '#1c1f17';

// Tonal helper (inner ears, shading) — derived from skin, stays in-family.
const clamp = (x) => Math.max(0, Math.min(255, Math.round(x)));
const shade = (hex, f) => {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  if (f <= 1) { r *= f; g *= f; b *= f; }
  else { const t = f - 1; r += (255 - r) * t; g += (255 - g) * t; b += (255 - b) * t; }
  return `#${((1 << 24) | (clamp(r) << 16) | (clamp(g) << 8) | clamp(b)).toString(16).slice(1)}`;
};

// Left-side fragment plus its mirror across the face center (x=120).
const mirror = (f) => `${f}<g transform="translate(240 0) scale(-1 1)">${f}</g>`;
const gw = (inner) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${inner}</g>`;

const neck = (skin) =>
  `<path d="M100 190 L100 216 Q120 226 140 216 L140 190 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// EARS — pointed orc ears sticking out from the sides (root behind the head at
// x≈62, cy≈132). 7 variants incl. a battle-notched ear. Drawn before the head.
const earP = (d, c) => `<path d="${d}" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const EARS = [
  // classic swept-back points
  (k) => mirror(earP('M64 118 C46 110 30 108 20 116 C32 124 42 138 50 152 C58 158 66 150 66 138 Z', k) +
    `<path d="M58 122 C46 116 34 116 26 122 C36 130 44 142 50 152" fill="none" stroke="${shade(k, 0.78)}" stroke-width="2.5"/>`),
  // long tall points
  (k) => mirror(earP('M64 116 C42 104 22 90 10 94 C22 108 32 126 44 148 C54 160 66 150 66 134 Z', k) +
    `<path d="M58 120 C44 110 30 102 20 104 C32 118 42 134 50 150" fill="none" stroke="${shade(k, 0.78)}" stroke-width="2.5"/>`),
  // wide flared points
  (k) => mirror(earP('M64 114 C40 104 18 106 8 118 L22 121 L10 132 C26 136 40 146 50 158 C60 160 66 148 66 132 Z', k) +
    `<path d="M58 120 C42 112 28 114 20 122 C32 128 42 140 50 152" fill="none" stroke="${shade(k, 0.78)}" stroke-width="2.5"/>`),
  // short blunt points
  (k) => mirror(earP('M64 120 C50 112 36 112 28 120 C38 128 46 140 52 152 C60 154 64 144 64 132 Z', k) +
    `<path d="M58 124 C48 120 38 121 32 126 C40 134 47 144 52 150" fill="none" stroke="${shade(k, 0.78)}" stroke-width="2.5"/>`),
  // battle-notched — left ear with a bite taken out (asymmetric)
  (k) => earP('M64 118 C46 110 30 108 20 116 C32 124 40 132 46 140 L34 140 L48 150 C54 156 66 150 66 138 Z', k) +
    earP('M176 118 C194 110 210 108 220 116 C208 124 198 138 190 152 C182 158 174 150 174 138 Z', k) +
    `<path d="M182 122 C194 116 206 116 214 122" fill="none" stroke="${shade(k, 0.78)}" stroke-width="2.5"/>`,
  // tattered torn points
  (k) => mirror(earP('M64 118 C50 110 34 106 22 112 L32 118 L20 122 L30 128 C36 138 44 146 50 156 C60 158 66 148 66 136 Z', k)),
  // thick points with a heavy lobe
  (k) => mirror(earP('M64 116 C48 108 30 110 22 122 C34 128 42 140 48 154 C54 162 66 156 66 142 C66 132 66 122 64 116 Z', k) +
    `<circle cx="46" cy="140" r="5" fill="${shade(k, 0.78)}"/>`),
];

// BROWS — fierce, heavy orc brows (6). Angled and menacing.
const BROWS = [
  // angry V-slant (down toward center)
  () => `<path d="M84 100 L112 111" stroke="${S}" stroke-width="7" stroke-linecap="round"/><path d="M156 100 L128 111" stroke="${S}" stroke-width="7" stroke-linecap="round"/>`,
  // heavy flat furrowed bars
  () => `<path d="M84 106 h28" stroke="${S}" stroke-width="8" stroke-linecap="round"/><path d="M128 106 h28" stroke="${S}" stroke-width="8" stroke-linecap="round"/><path d="M116 100 v10 M124 100 v10" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  // one raised, skeptical
  () => `<path d="M84 108 h28" stroke="${S}" stroke-width="7" stroke-linecap="round"/><path d="M128 99 q14 -5 28 1" fill="none" stroke="${S}" stroke-width="7" stroke-linecap="round"/>`,
  // deep scowl (steep slant + center crease)
  () => `<path d="M84 98 L114 112" stroke="${S}" stroke-width="8" stroke-linecap="round"/><path d="M156 98 L126 112" stroke="${S}" stroke-width="8" stroke-linecap="round"/><path d="M120 102 v12" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // thick arched menace
  () => `<path d="M84 104 q14 -8 28 0" fill="none" stroke="${S}" stroke-width="7" stroke-linecap="round"/><path d="M128 104 q14 -8 28 0" fill="none" stroke="${S}" stroke-width="7" stroke-linecap="round"/>`,
  // jagged scarred brow
  () => `<path d="M84 106 l10 -4 l8 5 l10 -3" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><path d="M128 104 l10 3 l8 -5 l10 4" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`,
];

// Expression building blocks (shared eye anchors: cy 126, cx 98 / 142).
const eyeF = (cx) =>
  `<circle cx="${cx}" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx + 1}" cy="126" r="5.5" fill="${AMBER}"/><circle cx="${cx + 1}" cy="126" r="2.6" fill="${S}"/>`;
const heart = (cx, cy, fill) =>
  `<path d="M${cx} ${cy + 9} C${cx - 11} ${cy + 1} ${cx - 10} ${cy - 9} ${cx - 4.5} ${cy - 9} ` +
  `C${cx - 2} ${cy - 9} ${cx - 0.5} ${cy - 7} ${cx} ${cy - 4.5} C${cx + 0.5} ${cy - 7} ${cx + 2} ${cy - 9} ${cx + 4.5} ${cy - 9} ` +
  `C${cx + 10} ${cy - 9} ${cx + 11} ${cy + 1} ${cx} ${cy + 9} Z" fill="${fill}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const xeye = (cx, cy) =>
  `<path d="M${cx - 8} ${cy - 8} L${cx + 8} ${cy + 8} M${cx + 8} ${cy - 8} L${cx - 8} ${cy + 8}" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`;
const tear = (cx) =>
  `<path d="M${cx} 140 C${cx - 4} 150 ${cx - 4} 156 ${cx} 158 C${cx + 4} 156 ${cx + 4} 150 ${cx} 140 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;
// angry narrowed glare with a glowing amber slit
const glare = (cx) =>
  `<path d="M${cx - 12} 122 L${cx + 11} 128 Q${cx} 134 ${cx - 12} 130 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
  `<circle cx="${cx}" cy="128" r="3.4" fill="${AMBER}"/><circle cx="${cx}" cy="128" r="1.7" fill="${S}"/>`;

// EYES — avataaars-grade set (10), amber-eyed and fierce.
const EYES = [
  // round open (amber)
  () => eyeF(98) + eyeF(142),
  // hearts — even orcs love
  () => heart(98, 126, HEART) + heart(142, 126, HEART),
  // dizzy X-X
  () => xeye(98, 126) + xeye(142, 126),
  // crying tears
  () => eyeF(98) + eyeF(142) + tear(92) + tear(148),
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeF(142),
  // squint-happy (up arcs)
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide (amber)
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="97" cy="127" r="5.5" fill="${AMBER}"/><circle cx="97" cy="127" r="2.6" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="127" r="5.5" fill="${AMBER}"/><circle cx="143" cy="127" r="2.6" fill="${S}"/>`,
  // closed content (down arcs)
  () => `<path d="M88 123 Q98 132 108 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 123 Q142 132 152 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side glance (amber)
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="5" fill="${AMBER}"/><circle cx="103" cy="127" r="2.4" fill="${S}"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="5" fill="${AMBER}"/><circle cx="147" cy="127" r="2.4" fill="${S}"/>`,
  // battle glare — narrowed angry slits (theme)
  () => glare(98) + glare(142),
];

// NOSE — broad orc noses (5), skin-filled and bold. Anchored ~y131..156.
const NOSE = [
  // broad flat with wide nostrils
  (c) => `<path d="M105 134 C101 150 109 158 120 158 C131 158 139 150 135 134 C131 128 109 128 105 134 Z" fill="${c}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><ellipse cx="112" cy="151" rx="3.2" ry="2.4" fill="${S}"/><ellipse cx="128" cy="151" rx="3.2" ry="2.4" fill="${S}"/>`,
  // wide upturned snout
  (c) => `<path d="M106 148 C104 138 112 132 120 132 C128 132 136 138 134 148 C134 155 128 158 120 158 C112 158 106 155 106 148 Z" fill="${c}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><ellipse cx="113" cy="148" rx="3" ry="4" fill="${S}"/><ellipse cx="127" cy="148" rx="3" ry="4" fill="${S}"/>`,
  // bulbous
  (c) => `<ellipse cx="120" cy="146" rx="14" ry="12" fill="${c}" stroke="${S}" stroke-width="3.5"/><ellipse cx="112" cy="151" rx="2.6" ry="1.8" fill="${S}"/><ellipse cx="128" cy="151" rx="2.6" ry="1.8" fill="${S}"/>`,
  // flat triangle with flared nostrils
  (c) => `<path d="M120 130 L104 154 C104 158 136 158 136 154 Z" fill="${c}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><ellipse cx="110" cy="152" rx="2.6" ry="3.2" fill="${S}"/><ellipse cx="130" cy="152" rx="2.6" ry="3.2" fill="${S}"/>`,
  // crooked, battle-broken
  (c) => `<path d="M116 130 C108 138 116 143 110 150 C106 156 112 160 120 159 C128 158 128 151 122 147 C128 142 122 134 120 131 C119 129 117 129 116 130 Z" fill="${c}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><ellipse cx="114" cy="153" rx="2.4" ry="1.8" fill="${S}"/>`,
];

// MOUTH — 12 avataaars-grade variants (takes skin for chewing puffed cheeks;
// the rest ignore it). Always framed by the TUSKS drawn on top.
const MOUTH = [
  // fierce smirk
  () => `<path d="M102 164 q18 8 36 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big open roar-laugh
  () => `<path d="M98 160 Q120 167 142 160 Q140 188 120 190 Q100 188 98 160 Z" fill="${MOUTHD}" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#fff"/>`,
  // grimace — bared teeth grid
  () => `<rect x="94" y="157" width="52" height="20" rx="7" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M107 157 v20 M120 157 v20 M133 157 v20" stroke="${S}" stroke-width="2"/><path d="M94 167 h52" stroke="${S}" stroke-width="2"/>`,
  // tongue out
  () => `<path d="M102 162 Q120 176 138 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M113 168 Q112 184 122 184 Q132 184 131 168 Q122 173 113 168 Z" fill="${TONGUE}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // vomit — swamp-green stream with drips (index 4)
  () => `<path d="M103 158 Q120 150 137 158 Q137 171 120 176 Q103 171 103 158 Z" fill="${MOUTHD}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M108 164 C104 179 104 192 108 200 Q120 208 132 200 C136 192 136 179 132 164 Q120 171 108 164 Z" fill="${VOMIT}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="187" rx="2.6" ry="3.4" fill="${VOMITD}"/><ellipse cx="126" cy="193" rx="2.4" ry="3" fill="${VOMITD}"/>` +
    `<circle cx="105" cy="205" r="3" fill="${VOMIT}" stroke="${S}" stroke-width="2"/><circle cx="134" cy="203" r="2.6" fill="${VOMIT}" stroke="${S}" stroke-width="2"/>`,
  // battle ROAR — huge dark open mouth (index 5, the money shot)
  () => `<path d="M96 154 Q120 144 144 154 Q150 180 120 196 Q90 180 96 154 Z" fill="${MOUTHD}" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 156 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#fff"/><path d="M108 188 Q120 178 132 188 Q120 194 108 188 Z" fill="${TONGUE}"/>`,
  // eating / chewing — puffed cheeks, wavy closed mouth (takes skin)
  (c) => `<circle cx="93" cy="161" r="14" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="147" cy="161" r="14" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M105 167 q7.5 6 15 0 q7.5 6 15 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="88" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.25"/><ellipse cx="142" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.25"/>`,
  // sad frown
  () => `<path d="M102 176 Q120 158 138 176" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M102 168 h36" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy line
  () => `<path d="M100 168 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // snarl — one lip raised, teeth bared (theme)
  () => `<path d="M100 168 Q120 158 140 164 Q141 176 120 178 Q104 178 100 168 Z" fill="${MOUTHD}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><path d="M104 166 L110 172 L116 165 L122 172 L128 165 L134 171 L138 165" fill="#fff" stroke="${S}" stroke-width="1.6" stroke-linejoin="round"/>`,
  // gritted clench — teeth bared straight, angry (theme)
  () => `<rect x="98" y="160" width="44" height="14" rx="4" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M109 160 v14 M120 160 v14 M131 160 v14" stroke="${S}" stroke-width="2"/>`,
];

// TUSKS — the orc signature: two tusks rising from the lower jaw at the mouth
// corners, ALWAYS present and drawn on top of the mouth so they frame every
// expression. 6 sizes/angles keyed by the 'tusks' category.
const tuskShade = (d) => `<path d="${d}" fill="none" stroke="${shade(BONE, 0.82)}" stroke-width="2" stroke-linecap="round"/>`;
const TUSKS = [
  // small pointed
  () => mirror(`<path d="M112 184 C110 174 108 164 106 156 Q104 151 101 156 C101 167 105 179 112 184 Z" fill="${BONE}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    tuskShade('M108 178 C106 170 105 162 105 158')),
  // medium
  () => mirror(`<path d="M112 185 C109 172 106 160 103 149 Q101 143 97 149 C98 162 103 177 112 185 Z" fill="${BONE}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    tuskShade('M108 179 C105 168 103 158 102 151')),
  // large curved outward
  () => mirror(`<path d="M113 186 C110 172 105 158 98 145 Q93 138 90 145 C93 161 102 178 113 186 Z" fill="${BONE}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    tuskShade('M109 180 C104 166 99 154 95 147')),
  // big straight, angled out
  () => mirror(`<path d="M113 186 C112 172 108 158 100 142 L95 140 C94 145 99 164 106 181 C108 184 111 186 113 186 Z" fill="${BONE}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    tuskShade('M109 180 C103 164 99 152 97 144')),
  // asymmetric — one whole, one battle-chipped (not mirrored)
  () => `<path d="M113 186 C110 172 105 158 98 145 Q93 138 90 145 C93 161 102 178 113 186 Z" fill="${BONE}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    tuskShade('M109 180 C104 166 99 154 95 147') +
    `<path d="M127 186 C130 174 133 165 134 157 L127 156 C127 165 124 178 127 186 Z" fill="${BONE}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M127 157 l8 -1" stroke="${shade(BONE, 0.7)}" stroke-width="2"/>`,
  // huge boar tusks curving up and out
  () => mirror(`<path d="M114 187 C110 170 103 154 94 138 C90 130 84 131 86 139 C92 158 102 178 114 187 Z" fill="${BONE}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    tuskShade('M110 181 C103 164 96 150 90 139')),
];

// WAR PAINT — bold tribal marks across the face (6 incl. none). Drawn on the
// face beneath the features.
const WARPAINT = [
  () => '',
  // red band across the eyes
  () => `<path d="M58 120 Q120 112 182 120 L182 134 Q120 128 58 134 Z" fill="${WAR}" opacity="0.9"/>`,
  // red claw stripes down both cheeks
  () => mirror(`<g fill="${WAR}" opacity="0.9"><rect x="76" y="140" width="5" height="24" rx="2.5"/><rect x="86" y="138" width="5" height="26" rx="2.5"/><rect x="96" y="140" width="5" height="24" rx="2.5"/></g>`),
  // white nose stripe + under-eye bars
  () => `<rect x="116" y="112" width="8" height="46" rx="4" fill="${WARW}" opacity="0.9"/>` +
    mirror(`<rect x="84" y="134" width="26" height="6" rx="3" fill="${WARW}" opacity="0.9"/>`),
  // black upper-face war mask
  () => `<path d="M56 118 Q120 108 184 118 Q186 138 158 141 Q120 133 82 141 Q54 138 56 118 Z" fill="${WARBLK}" opacity="0.85"/>`,
  // diagonal red slashes across the face
  () => mirror(`<rect x="70" y="110" width="8" height="64" rx="4" transform="rotate(18 74 142)" fill="${WAR}" opacity="0.85"/>`),
];

// SCARS — battle scars with cross-stitches (5 incl. none).
const SCARS = [
  () => '',
  // long vertical scar over one eye
  () => `<path d="M96 106 L96 148" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M90 114 h12 M90 128 h12 M90 140 h12" stroke="${S}" stroke-width="2"/>`,
  // diagonal cheek scar with stitches
  () => `<path d="M138 138 L156 164" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M140 144 l7 -3 M148 156 l7 -3" stroke="${S}" stroke-width="2"/>`,
  // brow gash + lip scar
  () => `<path d="M142 100 l16 6" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M144 102 l-2 8 M152 105 l-2 8" stroke="${S}" stroke-width="1.8"/><path d="M120 176 l-2 14" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  // X-slash on the cheek
  () => `<path d="M76 138 L96 164 M96 138 L76 164" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
];

// PIERCINGS — orc metalwork (5 incl. none). Drawn after the mouth/tusks.
const PIERCING = [
  () => '',
  () => '',
  // septum nose ring
  () => `<path d="M111 149 A10 10 0 0 0 129 149" fill="none" stroke="${GOLD}" stroke-width="3.5"/><circle cx="111" cy="149" r="2" fill="${GOLD}" stroke="${S}" stroke-width="1"/><circle cx="129" cy="149" r="2" fill="${GOLD}" stroke="${S}" stroke-width="1"/>`,
  // heavy lower-lip ring
  () => `<circle cx="120" cy="182" r="5.5" fill="none" stroke="${METAL}" stroke-width="3.5"/><circle cx="120" cy="176" r="2" fill="${METAL}" stroke="${S}" stroke-width="1"/>`,
  // brow rings
  () => `<circle cx="110" cy="104" r="4" fill="none" stroke="${GOLD}" stroke-width="2.5"/><circle cx="119" cy="106" r="4" fill="none" stroke="${GOLD}" stroke-width="2.5"/>`,
];

// HAIR — orc warrior manes, shown only without a helm. Index 0 is shaved bald.
const HAIR = [
  () => '',
  // shaved sides + a tall bound topknot
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M108 44 C104 30 108 16 118 8 C118 22 122 34 130 44 Z"/><path d="M118 8 C126 12 130 20 130 30 L124 30 C122 22 120 14 118 8 Z"/></g><path d="M112 22 q6 -3 12 0" stroke="${S}" stroke-width="2.5" fill="none"/>`,
  // tall mohawk
  (c) => `<path d="M104 46 C100 30 104 12 112 2 L118 2 C114 18 116 34 118 46 Z M118 46 C118 26 122 8 130 0 L136 2 C130 20 130 34 132 46 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // war braids hanging at both sides
  (c) => mirror(`<g fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M60 92 C54 84 52 74 56 64 C62 74 70 82 78 88 Z"/><path d="M62 96 C56 120 56 150 60 178 C66 172 70 160 70 146 C68 128 66 110 68 98 Z"/></g><path d="M60 118 q8 4 0 8 M60 138 q8 4 0 8 M60 158 q8 4 0 8" stroke="${S}" stroke-width="2" fill="none"/>`),
  // wild shaggy mane
  (c) => `<path d="M46 150 C40 88 78 40 120 40 C162 40 200 88 194 150 C194 118 178 92 168 92 C168 66 72 66 72 92 C62 92 46 118 46 150 Z" fill="${c}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><path d="M46 148 C42 176 48 198 56 206 L70 150 Z M194 148 C198 176 192 198 184 206 L170 150 Z" fill="${c}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>`,
  // slicked-back undercut
  (c) => `<path d="M60 112 C58 66 88 44 120 44 C152 44 182 66 182 112 C176 100 166 96 158 98 C154 84 132 80 120 82 C108 80 96 88 92 100 C84 96 70 100 60 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // crown with a long back mane behind the shoulders
  (c) => `<path d="M50 132 C48 78 84 44 120 44 C156 44 192 78 190 132 C190 108 172 90 150 92 C150 74 90 74 90 92 C68 90 50 108 50 132 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M52 120 C44 158 46 190 52 214 L74 208 C66 184 62 156 64 130 Z M188 120 C196 158 194 190 188 214 L166 208 C174 184 178 156 176 130 Z" fill="${c}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>`,
  // double top-braids, shaved sides
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M104 46 C102 32 104 20 110 12 C112 24 114 36 116 46 Z"/><path d="M124 46 C124 34 128 22 134 14 C132 26 130 36 130 46 Z"/></g><path d="M106 30 q6 -3 10 0 M124 30 q6 -3 8 0" stroke="${S}" stroke-width="2" fill="none"/>`,
  // receding hair tied into a back tail
  (c) => mirror(`<path d="M56 108 C50 88 54 70 64 58 C60 80 66 96 74 104 C68 108 60 110 56 108 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`),
];

// HELM — iron helms, each ONE wide silhouette whose crown is as wide as the head
// at the meet line so no skin pokes out above it. Headwear hides the hair.
const dome = () => `M54 98 C54 60 86 40 120 40 C154 40 186 60 186 98 C150 86 90 86 54 98 Z`;
const HELM = [
  () => '',
  () => '',
  () => '',
  // riveted iron helm with a nasal guard
  () => `<path d="${dome()}" fill="${METAL}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<rect x="50" y="92" width="140" height="14" rx="6" fill="${METALD}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M116 100 L116 138 Q120 144 124 138 L124 100 Z" fill="${METALD}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<circle cx="66" cy="99" r="2.5" fill="${METALD}" stroke="${S}" stroke-width="1.5"/><circle cx="120" cy="52" r="2.5" fill="${METALD}" stroke="${S}" stroke-width="1.5"/><circle cx="174" cy="99" r="2.5" fill="${METALD}" stroke="${S}" stroke-width="1.5"/>`,
  // horned iron helm
  () => `<path d="${dome()}" fill="${METALD}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<rect x="50" y="92" width="140" height="13" rx="6" fill="${METAL}" stroke="${S}" stroke-width="${W}"/>` +
    mirror(`<path d="M62 74 C42 66 26 48 22 28 C40 40 58 54 72 66 C76 70 70 76 62 74 Z" fill="${BONE}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`) +
    `<circle cx="120" cy="50" r="3" fill="${METAL}" stroke="${S}" stroke-width="1.5"/>`,
];

// COLLAR — the warrior kit: fur cloak, spiked pauldron, bone necklace, harness.
// Takes (leather, fur).
const shoulders = (c) => `<path d="M48 240 L50 204 C82 224 158 224 190 204 L192 240 Z" fill="${c}"/>`;
const COLLAR = [
  // heavy fur cloak collar
  (lc, fc) => gw(shoulders(lc)) +
    `<path d="M44 240 C44 210 60 196 74 202 C64 214 66 230 70 240 Z" fill="${fc}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M196 240 C196 210 180 196 166 202 C176 214 174 230 170 240 Z" fill="${fc}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M56 214 q6 8 0 16 M66 210 q6 8 0 16 M184 214 q-6 8 0 16 M174 210 q-6 8 0 16" stroke="${shade(fc, 1.2)}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
  // spiked iron pauldron on one shoulder
  (lc) => gw(shoulders(lc)) +
    gw(`<path d="M46 236 C42 210 58 196 78 198 C96 200 104 214 100 234 Q74 244 46 236 Z" fill="${METAL}"/>`) +
    `<path d="M54 202 L48 184 L64 196 Z" fill="${METALD}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<path d="M74 196 L74 178 L88 194 Z" fill="${METALD}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<circle cx="60" cy="222" r="2.5" fill="${METALD}" stroke="${S}" stroke-width="1.5"/><circle cx="80" cy="226" r="2.5" fill="${METALD}" stroke="${S}" stroke-width="1.5"/>`,
  // strung-bone necklace over leather straps
  (lc) => gw(shoulders(lc)) +
    `<path d="M64 206 l10 22 M176 206 l-10 22" stroke="${shade(lc, 0.8)}" stroke-width="4" stroke-linecap="round"/>` +
    `<path d="M84 210 Q120 234 156 210" fill="none" stroke="#6b5537" stroke-width="3"/>` +
    `<g fill="${BONE}" stroke="${S}" stroke-width="2" stroke-linejoin="round"><path d="M94 216 L98 230 L102 217 Z"/><path d="M106 221 L110 234 L114 221 Z"/><path d="M116 223 L120 236 L124 223 Z"/><path d="M126 221 L130 234 L134 221 Z"/><path d="M138 216 L142 230 L146 217 Z"/></g>`,
  // studded leather harness with a buckle
  (lc) => gw(shoulders(lc)) +
    `<path d="M96 206 L96 240 M144 206 L144 240" stroke="${shade(lc, 0.8)}" stroke-width="9"/>` +
    `<path d="M84 224 h72" stroke="${shade(lc, 0.7)}" stroke-width="10"/>` +
    `<rect x="112" y="218" width="16" height="12" rx="2" fill="${METAL}" stroke="${S}" stroke-width="2.5"/>` +
    `<g fill="${METALD}">${[92, 104, 138, 150].map((x) => `<circle cx="${x}" cy="224" r="2"/>`).join('')}</g>`,
  // plain fur mantle
  (lc, fc) => gw(`<path d="M46 240 L50 202 C82 226 158 226 190 202 L194 240 Z" fill="${fc}"/>`) +
    `<path d="M60 214 q7 9 0 18 M76 220 q7 9 0 18 M180 214 q-7 9 0 18 M164 220 q-7 9 0 18 M120 224 q7 9 0 16" stroke="${shade(fc, 1.2)}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
];

// ACCESSORY — orc props (6). Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  // battle-axe hint slung over the shoulder
  () => `<g transform="translate(196 206) rotate(22)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-4" y="-6" width="8" height="40" rx="3" fill="#6f4525"/><path d="M-4 -30 C-22 -28 -22 -6 -4 -8 Z" fill="${METAL}"/><path d="M4 -30 C22 -28 22 -6 4 -8 Z" fill="${METAL}"/></g>`,
  // bone hairpin thrust through the top-knot area
  () => `<g transform="translate(120 34) rotate(28)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><rect x="-22" y="-2" width="44" height="5" rx="2.5" fill="${BONE}"/><circle cx="-22" cy="0.5" r="4" fill="${BONE}"/><path d="M22 0.5 l8 0 l-8 -4 Z" fill="${BONE}"/></g>`,
  // slung war horn at the shoulder
  () => `<g transform="translate(40 210)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M0 0 C-16 6 -20 26 -8 34 C-12 22 -4 12 8 8 Z" fill="${BONE}"/><ellipse cx="6" cy="6" rx="5" ry="7" transform="rotate(30 6 6)" fill="${shade(BONE, 0.85)}"/><path d="M-8 34 l-4 6" stroke-width="2.5"/></g>` +
    `<path d="M40 216 l6 -10" stroke="${GOLD}" stroke-width="2.5"/>`,
  // trophy skull tied at the shoulder
  () => `<g transform="translate(44 216)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M0 -12 C-12 -12 -16 -2 -12 8 L-8 12 L8 12 L12 8 C16 -2 12 -12 0 -12 Z" fill="${BONE}"/><circle cx="-6" cy="0" r="3.2" fill="${S}"/><circle cx="6" cy="0" r="3.2" fill="${S}"/><path d="M-2 6 L0 10 L2 6 Z" fill="${S}"/><path d="M-8 12 v5 M-3 13 v5 M3 13 v5 M8 12 v5" stroke-width="2"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, leatherColor: LEATHERC, furColor: FURC, ears: EARS, helm: HELM, hair: HAIR, warpaint: WARPAINT, scars: SCARS, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, tusks: TUSKS, piercing: PIERCING, collar: COLLAR, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const leatherc = p('leatherColor');
  const furc = p('furColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // Headwear hides the crown hair so manes and mohawks don't poke through.
  const helmFrag = p('helm')();
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    neck(skin),
    p('ears')(skin),
    head(skin),
    p('collar')(leatherc, furc),
    p('warpaint')(),
    p('scars')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(skin),
    p('mouth')(skin),
    p('tusks')(),
    p('piercing')(),
    helmFrag ? '' : p('hair')(hairc),
    helmFrag,
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
