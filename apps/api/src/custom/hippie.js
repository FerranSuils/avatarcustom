/*!
 * "hippie" — seed-composed 2D avatar style. 1960s/70s flower-child: long
 * center-parted flowing hair, headbands / bandanas / flower crowns, round tinted
 * "John Lennon" glasses, peace-sign and love-bead necklaces, a serene grin.
 * Authored on the shared template (viewBox 0 0 240 240, face at cx=120) so every
 * combination fits. Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('hippie');
const S = '#2b2b2b';
const W = 4;

const SKIN = ['#ffdbb4', '#f3d0a8', '#eab188', '#d99e6a', '#c68642', '#a5673f', '#8d5524', '#6b4423', '#5c3a21', '#fcece2', '#e8b98c', '#7a4a2b'];
const HAIRC = ['#4a3222', '#6f4a28', '#8a5a2b', '#2b2b2b', '#caa14a', '#e6c878', '#a5432f', '#7a3b1e', '#b0b0b0', '#8a4fc7', '#d76fb0'];
const BG = ['#e3a72f', '#d99a1c', '#8a9a3b', '#6b8e23', '#c65d21', '#d2691e', '#e07a5f', '#9b59b6', '#7d5ba6', '#6d8bc0', '#4aa3a3', '#c94c8c', '#b5651d', '#e8b04b'];

// Facial hair keeps natural tones even when the hair is a bold dye.
const NATURAL = ['#4a3222', '#6f4a28', '#8a5a2b', '#2b2b2b', '#caa14a', '#e6c878', '#a5432f', '#7a3b1e', '#b0b0b0'];
const beardColor = (c) => NATURAL.includes(c) ? c : '#4a3222';

// shared geometry — identical anchors to suils.js
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const neck = (skin) =>
  `<path d="M102 190 L102 214 Q120 224 138 214 L138 190 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const shoulders = (c) =>
  `<path d="M44 240 Q50 212 92 206 Q120 202 148 206 Q190 212 196 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;

// tie-dye / fringed vest / tee — decoration kept low so the neck stays clean
const COLLAR = [
  (skin) => shoulders('#7d5ba6') + `<g fill="none" stroke-width="3" opacity="0.75"><path d="M66 228 q34 -16 68 0" stroke="#ffd23f"/><path d="M58 238 q42 -20 84 0" stroke="#4aa3a3"/><path d="M84 234 q18 -8 36 0" stroke="#ff6f61"/></g>`,
  (skin) => shoulders(skin) + `<path d="M44 240 Q52 214 90 210 L94 240 Z" fill="#8a5a2b" stroke="${S}" stroke-width="${W}"/><path d="M196 240 Q188 214 150 210 L146 240 Z" fill="#8a5a2b" stroke="${S}" stroke-width="${W}"/>`,
  (skin) => shoulders('#6b8e23'),
  (skin) => shoulders('#d99a1c') + `<g stroke="#b5651d" stroke-width="3" opacity="0.55"><path d="M50 224 h140"/><path d="M46 234 h148"/></g>`,
  (skin) => shoulders('#4a6fa5') + `<path d="M96 214 v24 M144 214 v24" stroke="#2f4a72" stroke-width="3"/>`,
  (skin) => shoulders('#4aa3a3') + `<g fill="#ff9a76">${[[74, 224], [104, 234], [136, 232], [166, 224]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4"/>`).join('')}</g>`,
];

// peace-sign, love-bead and pendant necklaces
const NECKLACE = [
  () => '',
  () => `<path d="M106 206 Q120 214 134 206" fill="none" stroke="${S}" stroke-width="2"/><g transform="translate(120 220)"><circle r="9" fill="#f5d76e" stroke="${S}" stroke-width="2"/><path d="M0 -9 V9 M0 0 L-6 6 M0 0 L6 6" fill="none" stroke="${S}" stroke-width="2"/></g>`,
  () => `<path d="M96 206 Q120 226 144 206" fill="none" stroke="#8a7a5a" stroke-width="2"/><g stroke="${S}" stroke-width="1.2">${[['#ff6f61', 100, 213], ['#ffd23f', 110, 219], ['#4aa3a3', 120, 222], ['#9b59b6', 130, 219], ['#6b8e23', 140, 213]].map(([c, x, y]) => `<circle cx="${x}" cy="${y}" r="4" fill="${c}"/>`).join('')}</g>`,
  () => `<path d="M98 206 Q120 224 142 206" fill="none" stroke="#6f4a28" stroke-width="2"/><g fill="#8a5a2b" stroke="${S}" stroke-width="1.2">${[[104, 212], [114, 218], [126, 218], [136, 212]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4"/>`).join('')}</g>`,
  () => `<path d="M108 206 Q120 214 132 206" fill="none" stroke="${S}" stroke-width="2"/><g transform="translate(120 218)" fill="none" stroke="#e0a72f" stroke-width="3" stroke-linecap="round"><circle cx="0" cy="-4" r="4"/><path d="M0 0 V12 M-6 4 H6"/></g>`,
  () => `<path d="M98 206 Q120 220 142 206" fill="none" stroke="#c8b06a" stroke-width="2"/><path d="M94 208 Q120 230 146 208" fill="none" stroke="#a98b52" stroke-width="2"/><g fill="#caa14a" stroke="${S}" stroke-width="1">${[[108, 224], [120, 228], [132, 224]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g>`,
];

// long, flowing, center-parted hair — the signature
const HAIR = [
  // center-part long straight
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M50 116 C50 66 84 40 120 40 C156 40 190 66 190 116 C186 92 176 88 166 92 C162 66 120 62 120 90 C120 62 78 66 74 92 C64 88 54 92 50 116 Z"/><path d="M50 110 C46 150 48 188 54 214 L74 210 C68 184 64 148 66 112 Z"/><path d="M190 110 C194 150 192 188 186 214 L166 210 C172 184 176 148 174 112 Z"/></g>`,
  // center-part wavy
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M50 118 C50 66 84 40 120 40 C156 40 190 66 190 118 C186 94 176 90 166 94 C162 66 120 62 120 92 C120 62 78 66 74 94 C64 90 54 94 50 118 Z"/><path d="M52 112 C40 140 52 158 44 184 C40 198 50 210 58 214 C56 196 66 186 66 168 C60 150 60 130 66 114 Z"/><path d="M188 112 C200 140 188 158 196 184 C200 198 190 210 182 214 C184 196 174 186 174 168 C180 150 180 130 174 114 Z"/></g>`,
  // super long (past the shoulders)
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M48 120 C48 64 84 38 120 38 C156 38 192 64 192 120 C188 94 178 90 168 94 C164 64 120 60 120 90 C120 60 76 64 72 94 C62 90 52 94 48 120 Z"/><path d="M48 112 C42 156 44 200 52 236 L76 232 C66 196 62 152 66 114 Z"/><path d="M192 112 C198 156 196 200 188 236 L164 232 C174 196 178 152 174 114 Z"/></g>`,
  // big rounded volume (bold)
  (c) => `<circle cx="120" cy="70" r="60" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M60 120 C60 120 60 96 74 88 C110 84 130 84 166 88 C180 96 180 120 180 120 Z" fill="${c}"/>`,
  // long with flip ends
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M50 116 C50 66 84 40 120 40 C156 40 190 66 190 116 C186 92 176 88 166 92 C162 66 120 62 120 90 C120 62 78 66 74 92 C64 88 54 92 50 116 Z"/><path d="M52 110 C48 150 50 186 58 206 C66 214 78 210 82 200 C72 198 66 190 66 176 C60 156 58 132 64 112 Z"/><path d="M188 110 C192 150 190 186 182 206 C174 214 162 210 158 200 C168 198 174 190 174 176 C180 156 182 132 176 112 Z"/></g>`,
  // shoulder-length curtains
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M52 116 C52 66 84 42 120 42 C156 42 188 66 188 116 C184 94 174 90 166 94 C162 68 120 64 120 92 C120 64 78 68 74 94 C66 90 56 94 52 116 Z"/><path d="M54 112 q-6 40 4 68 L74 176 q-8 -30 -6 -62 Z"/><path d="M186 112 q6 40 -4 68 L166 176 q8 -30 6 -62 Z"/></g>`,
  // half-up (loose bun + long down)
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M50 116 C50 66 84 40 120 40 C156 40 190 66 190 116 C186 92 176 88 166 92 C162 66 120 62 120 90 C120 62 78 66 74 92 C64 88 54 92 50 116 Z"/><path d="M52 112 C48 150 50 186 56 210 L74 206 C68 182 64 148 66 112 Z"/><path d="M188 112 C192 150 190 186 184 210 L166 206 C172 182 176 148 174 112 Z"/><circle cx="120" cy="34" r="13"/></g>`,
  // side braid
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M50 116 C50 66 84 40 120 40 C156 40 190 66 190 116 C186 92 176 88 166 92 C162 66 120 62 120 90 C120 62 78 66 74 92 C64 88 54 92 50 116 Z"/><path d="M52 112 C48 150 50 186 56 210 L74 206 C68 182 64 148 66 112 Z"/></g><path d="M174 104 q22 36 8 68 q-6 14 -16 22" fill="none" stroke="${c}" stroke-width="13" stroke-linecap="round"/><g stroke="${S}" stroke-width="2" fill="none" opacity="0.5"><path d="M182 120 q-10 4 -18 2"/><path d="M184 134 q-10 4 -18 2"/><path d="M182 148 q-10 4 -18 2"/><path d="M178 162 q-9 4 -16 2"/><path d="M172 176 q-8 4 -14 2"/></g>`,
  // shorter shag
  (c) => `<path d="M50 120 C50 70 82 44 120 44 C158 44 190 70 190 120 C186 108 178 106 172 112 C168 102 158 108 154 116 C150 104 140 108 138 116 C132 104 122 108 120 114 C116 104 106 108 102 116 C98 104 88 108 86 116 C82 104 72 106 68 112 C62 106 54 108 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // long, flat-topped (headband friendly)
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M52 118 C52 70 84 46 120 46 C156 46 188 70 188 118 C184 96 176 92 168 96 C164 74 120 70 120 96 C120 70 76 74 72 96 C64 92 56 96 52 118 Z"/><path d="M54 112 C50 152 52 190 60 216 L78 212 C70 186 66 150 68 114 Z"/><path d="M186 112 C190 152 188 190 180 216 L162 212 C170 186 174 150 172 114 Z"/></g>`,
];

// relaxed, happy eyes
const EYES = [
  () => `<ellipse cx="98" cy="126" rx="10" ry="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="4.5" fill="${S}"/><ellipse cx="142" cy="126" rx="10" ry="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="4.5" fill="${S}"/>`,
  () => `<path d="M88 128 q10 -9 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 128 q10 -9 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="5" fill="${S}"/><circle cx="95" cy="123" r="2" fill="#fff"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="5" fill="${S}"/><circle cx="139" cy="123" r="2" fill="#fff"/>`,
  () => `<path d="M87 125 q11 7 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 125 q11 7 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<circle cx="98" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="127" r="5" fill="${S}"/>`,
  () => `<ellipse cx="98" cy="126" rx="10" ry="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="93" cy="126" r="4.5" fill="${S}"/><ellipse cx="142" cy="126" rx="10" ry="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="137" cy="126" r="4.5" fill="${S}"/>`,
  () => `<path d="M86 126 q12 -8 24 0 q-12 8 -24 0 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="98" cy="126" r="4" fill="${S}"/><path d="M130 126 q12 -8 24 0 q-12 8 -24 0 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="142" cy="126" r="4" fill="${S}"/>`,
];

// soft brows
const BROWS = [
  () => `<path d="M86 107 q12 -5 24 -1" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M130 106 q12 -4 24 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  () => `<path d="M86 108 q12 -2 24 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M130 108 q12 -2 24 0" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  () => `<path d="M86 106 h24" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M130 106 h24" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  () => `<path d="M86 104 q12 -6 24 -1" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M130 103 q12 -5 24 1" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  () => `<path d="M88 106 l22 3" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M130 109 l22 -3" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
];

const NOSE = [
  () => '',
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M120 133 q-5 11 -2 15 q4 3 7 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
];

const MOUTH = [
  () => `<path d="M104 164 Q120 178 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M100 162 Q120 184 140 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M106 166 q14 3 28 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M106 164 Q120 172 134 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M102 160 Q120 184 138 160 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M102 160 h36" stroke="${S}" stroke-width="4"/>`,
  () => `<ellipse cx="120" cy="167" rx="6" ry="8" fill="#a83f4a" stroke="${S}" stroke-width="4"/>`,
  () => `<path d="M104 166 q16 6 32 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M106 166 q14 5 28 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

// mustache / soft beard — natural colors
const FACIAL = [
  () => '',
  () => '',
  (c) => `<path d="M120 158 C108 150 96 152 92 163 C101 167 111 163 120 160 C129 163 139 167 148 163 C144 152 132 150 120 158 Z" fill="${c}" stroke="${S}" stroke-width="3"/>`,
  (c) => `<path d="M72 150 C80 194 98 206 120 206 C142 206 160 194 168 150 C168 174 150 188 120 188 C90 188 72 174 72 150 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  (c) => `<path d="M66 146 C74 196 96 210 120 210 C144 210 166 196 174 146 C174 176 168 186 150 190 C150 176 90 176 90 190 C72 186 66 176 66 146 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 158 C110 151 98 153 94 162 C102 166 111 162 120 160 C129 162 138 166 146 162 C142 153 130 151 120 158 Z" fill="${c}" stroke="${S}" stroke-width="2.5"/>`,
  (c) => `<path d="M110 172 q10 6 20 0 q4 18 -10 32 q-14 -14 -10 -32 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 158 q-9 6 -17 3 M120 158 q9 6 17 3" fill="none" stroke="${S}" stroke-width="3"/>`,
];

// round tinted "John Lennon" lenses — tint is translucent so the eyes show through
const roundGlasses = (tint) =>
  `<circle cx="98" cy="126" r="12.5" fill="${tint}" opacity="0.5"/><circle cx="142" cy="126" r="12.5" fill="${tint}" opacity="0.5"/>` +
  `<g stroke="#6b4a2a" stroke-width="3" fill="none"><circle cx="98" cy="126" r="14"/><circle cx="142" cy="126" r="14"/><path d="M112 126 h16"/><path d="M84 122 l-14 -3"/><path d="M156 122 l14 -3"/></g>`;
const GLASSES = [
  () => '',
  () => '',
  () => roundGlasses('#e58fa8'),
  () => roundGlasses('#e0a94a'),
  () => roundGlasses('#6fa8dc'),
  () => roundGlasses('#7cc47c'),
  () => roundGlasses('#b78fd6'),
];

// headband / bandana / flower crown across the forehead over the hairline
const headband = (c) =>
  `<path d="M52 100 Q120 84 188 100 L188 112 Q120 96 52 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const BAND = [
  () => '',
  () => '',
  () => headband('#c0392b'),
  () => headband('#2e6fb0'),
  () => headband('#a9722f'),
  () => headband('#6b8e23') + `<path d="M58 106 l8 -6 l8 6 l8 -6 l8 6 l8 -6 l8 6 l8 -6 l8 6 l8 -6 l8 6 l8 -6 l8 6 l8 -6 l8 6" fill="none" stroke="#f4e7c1" stroke-width="2.5"/>`,
  () => `<path d="M60 96 Q120 82 180 96" fill="none" stroke="#6b8e23" stroke-width="2"/><g>${[[70, 92], [92, 84], [120, 80], [148, 84], [178, 92]].map(([x, y], i) => `<g transform="translate(${x} ${y})"><g fill="${['#ff6f61', '#ffd23f', '#ff9a76', '#c94c8c', '#9b59b6'][i]}" stroke="${S}" stroke-width="1.5">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-5" rx="3.5" ry="5" transform="rotate(${a})"/>`).join('')}</g><circle r="2.5" fill="#fff2b0"/></g>`).join('')}</g>`,
  () => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M50 104 Q120 84 190 104 L188 116 Q120 98 52 116 Z" fill="#7d5ba6"/><path d="M186 106 l20 -6 l-6 14 l14 5 l-16 6 Z" fill="#7d5ba6"/></g><g fill="#efe6ff">${[[72, 104], [100, 100], [128, 100], [156, 104]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4"/>`).join('')}</g>`,
];

// flower tucked in the hair / by the ear
const petals = [0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-8" rx="5" ry="8" transform="rotate(${a})"/>`).join('');
const FLOWER = [
  () => '',
  () => '',
  () => `<g transform="translate(66 96)"><g fill="#ff5a5f" stroke="${S}" stroke-width="1.8">${petals}</g><circle r="3.5" fill="#ffd23f"/></g>`,
  () => `<g transform="translate(174 96)"><g fill="#fff6e6" stroke="${S}" stroke-width="1.8">${petals}</g><circle r="3.5" fill="#ffd23f"/></g>`,
  () => `<g transform="translate(68 98)"><g fill="#ffffff" stroke="${S}" stroke-width="1.8">${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<ellipse cx="0" cy="-8" rx="3" ry="7" transform="rotate(${a})"/>`).join('')}</g><circle r="4" fill="#ffd23f"/></g>`,
];

// optional freckles / face daisy / peace sign on the cheek
const FACEMARK = [
  () => '',
  () => '',
  () => `<g fill="#8d5524" opacity="0.5">${[[100, 150], [108, 154], [92, 154], [140, 150], [132, 154], [148, 154]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2"/>`).join('')}</g>`,
  () => `<g transform="translate(158 150)"><g fill="#fff" stroke="${S}" stroke-width="1.2">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-5" rx="3" ry="5" transform="rotate(${a})"/>`).join('')}</g><circle r="2.4" fill="#ffd23f"/></g>`,
  () => `<g transform="translate(158 150)" fill="none" stroke="#c94c8c" stroke-width="2"><circle r="8"/><path d="M0 -8 V8 M0 0 L-5 5 M0 0 L5 5"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, collar: COLLAR, necklace: NECKLACE, hair: HAIR, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, facial: FACIAL, glasses: GLASSES, band: BAND, flower: FLOWER, facemark: FACEMARK };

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
    p('collar')(skin),
    neck(skin),
    ears(skin),
    head(skin),
    p('necklace')(),
    p('facial')(beardColor(hairc)),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(),
    p('hair')(hairc),
    p('band')(),
    p('glasses')(),
    p('flower')(),
    p('facemark')(),
  ];
  return svgDoc(options.size, layers);
}
