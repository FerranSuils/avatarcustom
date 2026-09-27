/*!
 * "dj" — seed-composed 2D avatar style. Music DJ / producer: big prominent
 * over-ear headphones (some worn around the neck), snapback / beanie caps,
 * sunglasses, trendy hair (fade, top-knot, locs), streetwear collars and gold
 * chains. All parts authored on one template (viewBox 0 0 240 240, face at
 * cx=120) so every combination fits. Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('dj');
const S = '#1b1b24';
const W = 4;

const SKIN = ['#ffe0bd', '#f8d3b0', '#eab188', '#d99a6c', '#c68642', '#a86b3c', '#8d5524', '#6b4226', '#5c3a21', '#fcece2', '#e8b98c'];
const HAIRC = ['#1c1c1c', '#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#c0c0c0', '#4a5de0', '#2fb0a8', '#e04a8a', '#8a3ad0'];
// Dark club / stage backgrounds: neon purple, magenta, teal, blue, black, gold.
const BG = ['#171029', '#211447', '#2e1258', '#3d1466', '#141a3a', '#0f2740', '#0f2e33', '#291042', '#3a0f33', '#0d0d14', '#241033', '#101c33', '#2a1c0d', '#181022'];
const HPC = ['#e23b3b', '#2f6be0', '#2fb0a8', '#e0982f', '#c0c0c0', '#8a2fe0', '#e0e0e0', '#2b2b2b'];
const CAPC = ['#1c1c1c', '#e23b3b', '#2f6be0', '#2fb0a8', '#e0982f', '#8a2fe0', '#f0f0f0', '#6b1f1f'];
const CLOTH = ['#2b2b2b', '#3a3a44', '#e23b3b', '#2f6be0', '#2fb0a8', '#e0982f', '#8a2fe0', '#7a7a86', '#1c1c1c'];

// Vibrant dye colors shouldn't bleed into a natural-looking beard.
const NATURAL = ['#1c1c1c', '#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#c0c0c0'];
const beardColor = (c) => NATURAL.includes(c) ? c : '#241a16';

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// Trendy hair (hidden when a cap is worn; headphones still sit over the head).
const HAIR = [
  // buzz / fade
  (c) => `<path d="M56 118 C56 74 84 48 120 48 C156 48 184 74 184 118 C184 104 172 92 150 92 C150 80 90 80 90 92 C68 92 56 104 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" opacity="0.95"/>`,
  // top-knot / man-bun
  (c) => `<circle cx="120" cy="34" r="14" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M58 116 C58 74 86 46 120 46 C154 46 182 74 182 116 C182 98 168 86 150 88 C150 72 90 72 90 88 C72 86 58 98 58 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // locs / dreads
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M54 116 C54 68 84 44 120 44 C156 44 186 68 186 116 C186 96 168 84 150 86 C150 68 90 68 90 86 C72 84 54 96 54 116 Z"/><rect x="46" y="110" width="10" height="74" rx="5"/><rect x="60" y="122" width="10" height="84" rx="5"/><rect x="170" y="122" width="10" height="84" rx="5"/><rect x="184" y="110" width="10" height="74" rx="5"/></g>`,
  // afro
  (c) => `<circle cx="120" cy="72" r="58" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M62 118 C62 118 62 96 74 90 C110 86 130 86 166 90 C178 96 178 118 178 118 Z" fill="${c}"/>`,
  // waves (short with brushed lines)
  (c) => `<path d="M56 116 C56 74 84 48 120 48 C156 48 184 74 184 116 C184 102 172 92 150 92 C150 82 90 82 90 92 C68 92 56 102 56 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><g fill="none" stroke="${S}" stroke-width="2" opacity="0.5"><path d="M74 96 q46 -14 92 0"/><path d="M72 104 q48 -14 96 0"/></g>`,
  // curly medium
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M54 114 C54 70 84 46 120 46 C156 46 186 70 186 114 C186 94 168 84 150 86 C150 68 90 68 90 86 C72 84 54 94 54 114 Z"/><circle cx="66" cy="80" r="12"/><circle cx="96" cy="62" r="13"/><circle cx="144" cy="62" r="13"/><circle cx="174" cy="80" r="12"/></g>`,
  // high-top fade
  (c) => `<path d="M74 96 L74 48 C74 38 166 38 166 48 L166 96 C140 88 100 88 74 96 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M58 112 C58 96 66 90 74 90 L74 100 C68 100 60 104 58 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M182 112 C182 96 174 90 166 90 L166 100 C172 100 180 104 182 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // cornrows to the back
  (c) => `<path d="M56 114 C56 70 84 46 120 46 C156 46 184 70 184 114 C184 100 176 92 164 92 C164 80 76 80 76 92 C64 92 56 100 56 114 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><g fill="none" stroke="${S}" stroke-width="2.5" opacity="0.6"><path d="M84 92 V50 M100 90 V46 M120 90 V44 M140 90 V46 M156 92 V50"/></g>`,
  // colored side-part
  (c) => `<path d="M52 116 C52 68 82 44 120 44 C160 44 190 70 188 114 C188 94 172 82 150 86 C150 66 116 62 106 74 C102 66 76 70 70 92 C60 96 52 104 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

// Caps (hide the crown hair) + a couple of bare-headed options.
const CAP = [
  () => '',
  () => '',
  // snapback, brim forward
  (c) => `<path d="M54 94 C54 58 88 40 120 40 C152 40 186 58 186 94 C150 82 90 82 54 94 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M40 98 C64 88 96 86 120 86 L120 98 C96 98 66 100 46 108 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // snapback, worn backward (little strap tab)
  (c) => `<path d="M56 96 C56 58 88 44 122 44 C156 44 186 60 186 92 C186 96 184 98 180 98 C160 90 96 90 60 100 C58 100 56 98 56 96 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><rect x="50" y="92" width="16" height="12" rx="3" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M56 96 h6" stroke="#ffffff" stroke-width="2" opacity="0.4"/>`,
  // beanie
  (c) => `<path d="M54 100 C54 62 88 46 120 46 C152 46 186 62 186 100 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><rect x="52" y="96" width="136" height="16" rx="8" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // bucket hat
  (c) => `<path d="M54 92 C54 58 88 42 120 42 C152 42 186 58 186 92 C150 82 90 82 54 92 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M50 90 C80 98 160 98 190 90 L188 102 C160 110 80 110 52 102 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
];

// Big over-ear headphones (a couple worn around the neck) — always prominent.
const HEADPHONES = [
  // over-ear rounded cups
  (c) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M50 130 C50 74 88 50 120 50 C152 50 190 74 190 130" fill="none" stroke-width="7"/><path d="M50 130 C50 74 88 50 120 50 C152 50 190 74 190 130" fill="none" stroke="${c}" stroke-width="3"/><rect x="38" y="112" width="26" height="42" rx="12" fill="${c}"/><rect x="176" y="112" width="26" height="42" rx="12" fill="${c}"/><ellipse cx="51" cy="133" rx="6" ry="11" fill="#111"/><ellipse cx="189" cy="133" rx="6" ry="11" fill="#111"/></g>`,
  // over-ear boxy studio cups
  (c) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M52 128 C52 72 90 48 120 48 C150 48 188 72 188 128" fill="none" stroke-width="8"/><path d="M52 128 C52 72 90 48 120 48 C150 48 188 72 188 128" fill="none" stroke="${c}" stroke-width="3"/><rect x="36" y="108" width="30" height="48" rx="8" fill="${c}"/><rect x="174" y="108" width="30" height="48" rx="8" fill="${c}"/><rect x="44" y="120" width="14" height="24" rx="4" fill="#111"/><rect x="182" y="120" width="14" height="24" rx="4" fill="#111"/></g>`,
  // over-ear slim with a padded headband
  (c) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M54 126 C54 76 90 52 120 52 C150 52 186 76 186 126" fill="none" stroke-width="6"/><path d="M86 44 C100 40 140 40 154 44 L150 56 C136 52 104 52 90 56 Z" fill="${c}"/><rect x="42" y="116" width="22" height="36" rx="10" fill="${c}"/><rect x="176" y="116" width="22" height="36" rx="10" fill="${c}"/><circle cx="53" cy="134" r="6" fill="#111"/><circle cx="187" cy="134" r="6" fill="#111"/></g>`,
  // over-ear with a coiled cable
  (c) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M52 128 C52 74 90 50 120 50 C150 50 188 74 188 128" fill="none" stroke-width="7"/><path d="M52 128 C52 74 90 50 120 50 C150 50 188 74 188 128" fill="none" stroke="${c}" stroke-width="3"/><rect x="38" y="112" width="26" height="42" rx="12" fill="${c}"/><rect x="176" y="112" width="26" height="42" rx="12" fill="${c}"/><ellipse cx="51" cy="133" rx="6" ry="11" fill="#111"/><ellipse cx="189" cy="133" rx="6" ry="11" fill="#111"/><path d="M64 150 q10 6 4 16 q-6 10 4 16 q10 6 4 16" fill="none" stroke="${S}" stroke-width="3"/></g>`,
  // around the neck, cups at the collarbone
  (c) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M78 196 C78 214 92 224 120 224 C148 224 162 214 162 196" fill="none" stroke-width="7"/><path d="M78 196 C78 214 92 224 120 224 C148 224 162 214 162 196" fill="none" stroke="${c}" stroke-width="3"/><rect x="66" y="182" width="24" height="34" rx="10" fill="${c}"/><rect x="150" y="182" width="24" height="34" rx="10" fill="${c}"/><ellipse cx="78" cy="199" rx="5" ry="9" fill="#111"/><ellipse cx="162" cy="199" rx="5" ry="9" fill="#111"/></g>`,
  // around the neck, cups resting on the chest
  (c) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M84 206 C96 214 144 214 156 206" fill="none" stroke-width="7"/><path d="M84 206 C96 214 144 214 156 206" fill="none" stroke="${c}" stroke-width="3"/><rect x="70" y="200" width="24" height="34" rx="10" fill="${c}"/><rect x="146" y="200" width="24" height="34" rx="10" fill="${c}"/><ellipse cx="82" cy="217" rx="5" ry="9" fill="#111"/><ellipse cx="158" cy="217" rx="5" ry="9" fill="#111"/></g>`,
];

// Sunglasses (when present they cover / suppress the eyes).
const SHADES = [
  () => '',
  () => '',
  // classic dark rectangles
  () => `<g stroke="${S}" stroke-width="4"><rect x="78" y="114" width="36" height="24" rx="5" fill="#15151c"/><rect x="126" y="114" width="36" height="24" rx="5" fill="#15151c"/><path d="M114 122 h12" fill="none"/><path d="M78 120 l-14 -3" fill="none"/><path d="M162 120 l14 -3" fill="none"/></g>`,
  // aviators
  () => `<g stroke="${S}" stroke-width="4"><path d="M80 118 h30 q4 0 3 6 q-2 12 -16 12 q-14 0 -17 -12 q-1 -6 0 -6 Z" fill="#15151c"/><path d="M130 118 h30 q1 0 0 6 q-3 12 -17 12 q-14 0 -16 -12 q-1 -6 3 -6 Z" fill="#15151c"/><path d="M110 120 h20" fill="none"/></g>`,
  // neon-tinted round
  () => `<g stroke="${S}" stroke-width="4"><circle cx="98" cy="126" r="15" fill="#2fb0a8" fill-opacity="0.55"/><circle cx="142" cy="126" r="15" fill="#e04a8a" fill-opacity="0.55"/><path d="M113 126 h14" fill="none"/><path d="M83 122 l-16 -4" fill="none"/><path d="M157 122 l16 -4" fill="none"/></g>`,
  // wraparound visor shield
  () => `<g stroke="${S}" stroke-width="4" stroke-linejoin="round"><path d="M74 116 C96 110 144 110 166 116 C168 128 160 138 120 138 C80 138 72 128 74 116 Z" fill="#15151c"/><path d="M80 120 q40 -6 80 0" fill="none" stroke="#3a3a4a" stroke-width="3"/></g>`,
];

const EYES = [
  // confident half-lidded
  () => `<path d="M86 124 q12 4 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="128" r="4" fill="${S}"/><path d="M130 124 q12 4 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="128" r="4" fill="${S}"/>`,
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="5" fill="${S}"/>`,
  // cool side-glance
  () => `<ellipse cx="98" cy="126" rx="12" ry="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="126" r="4.5" fill="${S}"/><ellipse cx="142" cy="126" rx="12" ry="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="126" r="4.5" fill="${S}"/>`,
  // serious flat
  () => `<path d="M86 123 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 123 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="129" r="3.5" fill="${S}"/><circle cx="142" cy="129" r="3.5" fill="${S}"/>`,
  // wink
  () => `<path d="M87 126 q11 7 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="5" fill="${S}"/>`,
  // narrowed
  () => `<path d="M86 128 q12 -5 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="125" r="4" fill="${S}"/><path d="M130 128 q12 -5 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="125" r="4" fill="${S}"/>`,
];

const BROWS = [
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M88 103 l22 4" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 107 l22 -4" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 104 q12 6 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 106 q12 -4 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // raised
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thick
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

const NOSE = [
  () => '',
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
];

const MOUTH = [
  () => `<path d="M106 166 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M106 166 q16 6 28 -3" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M104 165 q16 8 32 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M104 160 Q120 178 136 160 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 160 h32" stroke="${S}" stroke-width="4"/>`,
  () => `<ellipse cx="120" cy="168" rx="8" ry="11" fill="#7a2b3a" stroke="${S}" stroke-width="4"/>`,
  () => `<path d="M108 167 q12 3 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M102 163 Q120 182 138 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M106 170 q14 -6 28 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

// Beard / goatee variants (color follows the natural hair tone).
const BEARD = [
  () => '',
  () => '',
  // goatee
  (c) => `<path d="M110 172 q10 6 20 0 q5 18 -10 32 q-15 -14 -10 -32 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // chinstrap along the jaw
  (c) => `<path d="M62 150 C68 190 92 206 120 206 C148 206 172 190 178 150 C176 162 168 170 158 172 C156 160 84 160 82 172 C72 170 64 162 62 150 Z" fill="${c}" stroke="${S}" stroke-width="3"/>`,
  // full short beard
  (c) => `<path d="M66 148 C74 198 96 210 120 210 C144 210 166 198 174 148 C174 176 168 186 150 190 C150 176 90 176 90 190 C72 186 66 176 66 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // mustache
  (c) => `<path d="M120 158 C108 150 96 152 92 163 C101 167 111 163 120 160 C129 163 139 167 148 163 C144 152 132 150 120 158 Z" fill="${c}" stroke="${S}" stroke-width="3"/>`,
  // soul patch
  (c) => `<ellipse cx="120" cy="184" rx="6" ry="8" fill="${c}" stroke="${S}" stroke-width="3"/>`,
];

// Streetwear collars, drawn behind the head.
const COLLAR = [
  () => '',
  // hoodie with drawstrings
  (c) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M50 240 L58 210 C74 200 92 198 120 198 C148 198 166 200 182 210 L190 240 Z" fill="${c}"/><path d="M78 202 C92 196 148 196 162 202 C156 214 140 220 120 220 C100 220 84 214 78 202 Z" fill="${c}"/><path d="M112 210 v22 M128 210 v22" stroke="${S}" stroke-width="3"/></g>`,
  // bomber jacket
  (c) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M52 240 L60 212 C78 202 96 200 120 200 C144 200 162 202 180 212 L188 240 Z" fill="${c}"/><path d="M60 214 h120 M96 202 L104 224 M144 202 L136 224" stroke="${S}" stroke-width="2.5" fill="none"/><path d="M108 204 L120 216 L132 204" fill="none" stroke="${S}" stroke-width="3"/></g>`,
  // graphic tee (music note)
  (c) => `<path d="M50 240 L62 212 C82 224 158 224 178 212 L190 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><g transform="translate(120 232)" fill="#ffffff" opacity="0.85"><circle cx="-6" cy="4" r="4"/><rect x="-3" y="-10" width="3" height="14"/><path d="M0 -10 q8 -2 8 4 q-1 -3 -8 -1 Z"/></g>`,
  // crew tee
  (c) => `<path d="M52 240 L64 214 C84 226 156 226 176 214 L188 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M100 218 C110 228 130 228 140 218" fill="none" stroke="${S}" stroke-width="3"/>`,
  // track jacket with zip + stripes
  (c) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M50 240 L60 210 C78 200 96 198 120 198 C144 198 162 200 180 210 L190 240 Z" fill="${c}"/><path d="M120 200 V240" stroke="${S}" stroke-width="3"/><path d="M84 206 L92 240 M156 206 L148 240" stroke="#ffffff" stroke-width="4" opacity="0.6" fill="none"/></g>`,
];

// Optional DJ props.
const ACCESSORY = [
  () => '',
  () => '',
  // gold chain
  () => `<path d="M92 208 C104 224 136 224 148 208" fill="none" stroke="#e8c04a" stroke-width="5" stroke-linecap="round"/><circle cx="120" cy="222" r="5" fill="#f2d24e" stroke="${S}" stroke-width="1.5"/>`,
  // handheld mic
  () => `<g transform="rotate(28 158 180)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="150" y="150" width="16" height="20" rx="8" fill="#3a3a44"/><ellipse cx="158" cy="158" rx="6" ry="8" fill="#6a6a76"/><rect x="155" y="168" width="6" height="34" rx="3" fill="#222"/></g>`,
  // equalizer bars
  () => `<g fill="#2fe0c8"><rect x="16" y="200" width="6" height="24" rx="2"/><rect x="26" y="188" width="6" height="36" rx="2"/><rect x="36" y="208" width="6" height="16" rx="2"/><rect x="46" y="180" width="6" height="44" rx="2"/><rect x="56" y="196" width="6" height="28" rx="2"/></g>`,
  // neon glow accents
  () => `<g stroke-linecap="round" fill="none"><path d="M210 40 q14 14 0 30" stroke="#e04a8a" stroke-width="4" opacity="0.7"/><path d="M220 34 q18 20 0 42" stroke="#8a2fe0" stroke-width="3" opacity="0.5"/><path d="M30 40 q-14 14 0 30" stroke="#2f9be0" stroke-width="4" opacity="0.7"/></g>`,
  // teardrop tattoo under one eye
  () => `<path d="M98 140 q4 8 0 12 q-4 -4 0 -12 Z" fill="#2b2b3a" stroke="${S}" stroke-width="1.5"/>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, hpColor: HPC, capColor: CAPC, cloth: CLOTH, hair: HAIR, cap: CAP, headphones: HEADPHONES, shades: SHADES, eyes: EYES, brows: BROWS, nose: NOSE, mouth: MOUTH, beard: BEARD, collar: COLLAR, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const hpc = p('hpColor');
  const capc = p('capColor');
  const cloth = p('cloth');
  const bg = normColor(options.backgroundColor) || p('bg');
  // A cap hides the crown hair; sunglasses cover (suppress) the eyes; the
  // headphones always sit on top and stay prominent.
  const capFrag = p('cap')(capc);
  const shadesFrag = p('shades')();
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('collar')(cloth),
    ears(skin),
    head(skin),
    p('beard')(beardColor(hairc)),
    p('brows')(),
    shadesFrag ? '' : p('eyes')(),
    p('nose')(),
    p('mouth')(),
    shadesFrag,
    capFrag ? '' : p('hair')(hairc),
    capFrag,
    p('headphones')(hpc),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
