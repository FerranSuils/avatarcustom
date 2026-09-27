/*!
 * "santa" — seed-composed 2D avatar style. Jolly Santa Claus.
 * All parts authored on one template (viewBox 0 0 240 240, face at cx=120) so
 * every combination fits: a signature red fur-trimmed hat with a white pom-pom
 * on the crown (which suppresses crown hair — the huge fluffy white beard still
 * shows), a red button nose, rosy cheeks and merry twinkling eyes. Add entries
 * to any array to add more variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('santa');
const S = '#2a2320';
const W = 4;

// Rosy fair skin plus a few diverse tones.
const SKIN = ['#ffd9bf', '#ffcdb2', '#f8c9a0', '#f2b78e', '#e8a87c', '#d99873', '#c68642', '#a56a43', '#8d5524'];
// Snowy whites, silver and grey for hair / beard / brows.
const HAIRC = ['#ffffff', '#f6f6f4', '#ececea', '#e2e2df', '#d8d8d4', '#cfcfca'];
// Santa reds — used for the hat and the coat collar.
const REDC = ['#c0392b', '#b32c2c', '#a51e22', '#cc2f2f', '#9e1b1b', '#d43a3a'];
// Festive backdrops — reds, pine greens, snowy blues, gold, cosy tones.
const BG = ['#c0392b', '#a5281f', '#e74c3c', '#1e7a3c', '#166534', '#2e8b57', '#dbeafe', '#e8f4ff', '#f0f9ff', '#f5d76e', '#e6b800', '#7a3b2e', '#eae0d0'];

// Whites are all natural, so the beard just inherits the hair colour; the guard
// keeps things safe if an off-palette colour ever passes through.
const NATURAL = HAIRC;
const beardColor = (c) => NATURAL.includes(c) ? c : '#f4f4f2';

const neck = (skin) =>
  `<path d="M104 194 L104 214 Q120 222 136 214 L136 194 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// Shared hat trim: a white fluffy fur band across the brow and a pom-pom.
const furBand =
  `<path d="M44 88 C44 76 84 82 120 82 C156 82 196 76 196 88 C196 100 156 104 120 104 C84 104 44 100 44 88 Z" fill="#fff" stroke="${S}" stroke-width="${W}"/>`;
const pom = (x, y) => `<circle cx="${x}" cy="${y}" r="13" fill="#fff" stroke="${S}" stroke-width="${W}"/>`;

// A little holly sprig, reused on the hat band and as an accessory.
const holly = (x, y) =>
  `<g transform="translate(${x} ${y})">` +
  `<path d="M-11 0 Q-5 -9 3 -3 Q-3 5 -11 0 Z" fill="#1e7a3c" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>` +
  `<path d="M11 0 Q5 -9 -3 -3 Q3 5 11 0 Z" fill="#2e8b57" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>` +
  `<circle cx="0" cy="2" r="3.5" fill="#c0392b" stroke="${S}" stroke-width="1.5"/>` +
  `<circle cx="-4" cy="5" r="3" fill="#e74c3c" stroke="${S}" stroke-width="1.5"/>` +
  `<circle cx="4" cy="5" r="3" fill="#e74c3c" stroke="${S}" stroke-width="1.5"/></g>`;

// A white mustache sitting on the upper lip, drawn as part of every beard.
const stache = (c) =>
  `<path d="M120 150 C112 147 100 149 92 158 C88 164 95 168 103 165 C110 162 116 157 120 155 C124 157 130 162 137 165 C145 168 152 164 148 158 C140 149 128 147 120 150 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;

// Red coat collar pieces — a fur-trimmed coat with an optional belt + buckle.
const coat = (c) =>
  `<path d="M50 240 L50 210 Q120 234 190 210 L190 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const coatFur =
  `<path d="M50 210 Q120 234 190 210" fill="none" stroke="#fff" stroke-width="11" stroke-linecap="round"/>` +
  `<path d="M50 210 Q120 234 190 210" fill="none" stroke="${S}" stroke-width="2" opacity="0.35"/>`;
const belt =
  `<rect x="50" y="228" width="140" height="12" fill="#2a2320"/>` +
  `<rect x="108" y="224" width="24" height="18" rx="2" fill="#f5d76e" stroke="${S}" stroke-width="2.5"/>` +
  `<rect x="114" y="229" width="12" height="8" fill="none" stroke="${S}" stroke-width="2"/>`;

// HAT — signature red fur-trimmed Santa hat with a pom-pom. A couple of none.
const HAT = [
  () => '',
  () => '',
  // classic floppy (drooping right)
  (c) => `<path d="M56 96 C50 60 66 26 92 18 C126 4 178 10 190 32 C196 43 189 54 176 51 C161 48 151 55 151 65 C151 78 162 89 184 96 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` + furBand + pom(183, 46),
  // tall
  (c) => `<path d="M58 96 C56 52 80 16 112 12 C148 8 172 18 178 36 C182 48 170 52 158 50 C152 62 162 84 182 96 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` + furBand + pom(170, 40),
  // tilted left
  (c) => `<path d="M184 96 C190 60 174 26 148 18 C114 4 62 10 50 32 C44 43 51 54 64 51 C79 48 89 55 89 65 C89 78 78 89 56 96 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` + furBand + pom(57, 46),
  // big flop right
  (c) => `<path d="M58 96 C50 58 66 24 100 16 C150 5 200 16 204 42 C206 60 190 72 170 68 C154 65 150 74 152 82 C154 91 164 96 184 96 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` + furBand + pom(198, 56),
  // holly-trimmed
  (c) => `<path d="M56 96 C50 60 66 26 92 18 C126 4 178 10 190 32 C196 43 189 54 176 51 C161 48 151 55 151 65 C151 78 162 89 184 96 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` + furBand + pom(183, 46) + holly(150, 92),
  // snow-dusted
  (c) => `<path d="M56 96 C50 60 66 26 92 18 C126 4 178 10 190 32 C196 43 189 54 176 51 C161 48 151 55 151 65 C151 78 162 89 184 96 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` + `<g fill="#fff" opacity="0.9">${[[92, 44], [120, 34], [150, 46], [110, 58], [142, 60], [80, 62]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4"/>`).join('')}</g>` + furBand + pom(183, 46),
  // short rounded
  (c) => `<path d="M60 96 C58 68 74 42 108 36 C146 30 176 42 178 62 C180 74 168 78 158 74 C150 82 162 92 182 96 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` + furBand + pom(170, 60),
];

// HAIR — white Santa hair, shown only when there's no hat. Balding crowns and
// fuller manes. Takes (c). A couple of none.
const HAIR = [
  () => '',
  () => '',
  // side-and-back hair, balding crown
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M50 132 C42 100 52 74 76 66 C66 84 64 108 72 128 C64 128 56 130 50 132 Z"/><path d="M190 132 C198 100 188 74 164 66 C174 84 176 108 168 128 C176 128 184 130 190 132 Z"/></g>`,
  // fuller combed hair
  (c) => `<path d="M52 120 C52 78 82 52 120 52 C158 52 188 78 188 120 C188 100 172 88 152 92 C152 74 88 74 88 92 C68 88 52 100 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // wavy side hair with curls over the ears
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M50 140 C40 104 50 74 78 68 C70 86 70 106 76 126 C68 130 58 134 50 140 Z"/><path d="M190 140 C200 104 190 74 162 68 C170 86 170 106 164 126 C172 130 182 134 190 140 Z"/><circle cx="60" cy="150" r="10"/><circle cx="180" cy="150" r="10"/></g>`,
  // tufts over the ears only
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M46 138 C44 122 52 110 66 110 C62 122 62 132 66 142 C58 142 50 140 46 138 Z"/><path d="M194 138 C196 122 188 110 174 110 C178 122 178 132 174 142 C182 142 190 140 194 138 Z"/></g>`,
];

// BROWS — bushy white brows around y106-116. Takes (c).
const BROWS = [
  (c) => `<path d="M82 110 q16 -8 30 -1 q-3 7 -15 6 q-11 -1 -15 -5 Z" fill="${c}" stroke="${S}" stroke-width="2"/><path d="M128 109 q14 -7 30 1 q-4 6 -16 5 q-10 -1 -14 -6 Z" fill="${c}" stroke="${S}" stroke-width="2"/>`,
  (c) => `<path d="M82 108 q15 -4 30 0 q0 7 -15 7 q-15 0 -15 -7 Z" fill="${c}" stroke="${S}" stroke-width="2"/><path d="M128 108 q15 -4 30 0 q0 7 -15 7 q-15 0 -15 -7 Z" fill="${c}" stroke="${S}" stroke-width="2"/>`,
  // high merry arch
  (c) => `<path d="M82 110 q15 -12 30 -3 q-3 6 -15 6 q-11 0 -15 -3 Z" fill="${c}" stroke="${S}" stroke-width="2"/><path d="M128 107 q15 -9 30 0 q-4 6 -15 6 q-11 0 -15 -6 Z" fill="${c}" stroke="${S}" stroke-width="2"/>`,
  // thick straight bushy
  (c) => `<path d="M82 106 h30 v8 h-30 Z" fill="${c}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/><path d="M128 106 h30 v8 h-30 Z" fill="${c}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
  // tufty peaks
  (c) => `<path d="M82 112 q6 -8 12 -3 q6 -6 12 -2 q6 -4 8 2 q-4 5 -16 5 q-12 0 -16 -2 Z" fill="${c}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/><path d="M126 112 q6 -8 12 -3 q6 -6 12 -2 q6 -4 8 2 q-4 5 -16 5 q-12 0 -16 -2 Z" fill="${c}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
  // gentle rounded
  (c) => `<path d="M83 110 q14 -6 28 0 q-2 6 -14 6 q-12 0 -14 -6 Z" fill="${c}" stroke="${S}" stroke-width="2"/><path d="M129 110 q14 -6 28 0 q-2 6 -14 6 q-12 0 -14 -6 Z" fill="${c}" stroke="${S}" stroke-width="2"/>`,
];

// EYES — merry twinkling eyes. cy≈126, left cx≈98, right cx≈142.
const EYES = [
  // round with twinkle
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="4.5" fill="${S}"/><circle cx="95" cy="123" r="2" fill="#fff"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="4.5" fill="${S}"/><circle cx="139" cy="123" r="2" fill="#fff"/>`,
  // merry closed arcs
  () => `<path d="M88 128 Q98 119 108 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 128 Q142 119 152 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big sparkly blue
  () => `<circle cx="97" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="6" fill="#3a6ea5"/><circle cx="98" cy="127" r="3" fill="${S}"/><circle cx="94" cy="123" r="2.5" fill="#fff"/><circle cx="143" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="6" fill="#3a6ea5"/><circle cx="142" cy="127" r="3" fill="${S}"/><circle cx="139" cy="123" r="2.5" fill="#fff"/>`,
  // wink (left closed)
  () => `<path d="M88 126 q10 8 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="4.5" fill="${S}"/><circle cx="139" cy="123" r="2" fill="#fff"/>`,
  // happy squint (lower-lid curves)
  () => `<path d="M88 124 q10 8 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 124 q10 8 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // small bright dots
  () => `<circle cx="98" cy="126" r="5" fill="${S}"/><circle cx="96" cy="124" r="1.6" fill="#fff"/><circle cx="142" cy="126" r="5" fill="${S}"/><circle cx="140" cy="124" r="1.6" fill="#fff"/>`,
  // wide delighted
  () => `<ellipse cx="98" cy="126" rx="10" ry="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="5" fill="${S}"/><circle cx="95" cy="123" r="2" fill="#fff"/><ellipse cx="142" cy="126" rx="10" ry="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="5" fill="${S}"/><circle cx="139" cy="123" r="2" fill="#fff"/>`,
  // twinkly round
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="5" fill="${S}"/><circle cx="95" cy="123" r="1.8" fill="#fff"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="5" fill="${S}"/><circle cx="139" cy="123" r="1.8" fill="#fff"/>`,
];

// NOSE — a rosy red button around y140.
const NOSE = [
  () => `<circle cx="120" cy="141" r="9" fill="#e06a5a" stroke="${S}" stroke-width="${W}"/><circle cx="116" cy="137" r="3" fill="#fff" opacity="0.4"/>`,
  () => `<circle cx="120" cy="142" r="11" fill="#d9574a" stroke="${S}" stroke-width="${W}"/><circle cx="115" cy="137" r="3.5" fill="#fff" opacity="0.4"/>`,
  () => `<circle cx="120" cy="140" r="7" fill="#e06a5a" stroke="${S}" stroke-width="${W}"/><circle cx="117" cy="137" r="2.5" fill="#fff" opacity="0.4"/>`,
  () => `<ellipse cx="120" cy="142" rx="10" ry="8" fill="#dd6152" stroke="${S}" stroke-width="${W}"/><circle cx="115" cy="138" r="3" fill="#fff" opacity="0.4"/>`,
  () => `<circle cx="120" cy="141" r="9" fill="#e06a5a" stroke="${S}" stroke-width="${W}"/><circle cx="115" cy="144" r="1.6" fill="${S}"/><circle cx="125" cy="144" r="1.6" fill="${S}"/>`,
  () => `<path d="M120 132 q-6 10 -2 15 q4 3 8 0" fill="#e06a5a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
];

// BLUSH — rosy round cheeks around y140. A couple of none.
const BLUSH = [
  () => '',
  () => `<ellipse cx="80" cy="140" rx="12" ry="8" fill="#ff8a8a" opacity="0.55"/><ellipse cx="160" cy="140" rx="12" ry="8" fill="#ff8a8a" opacity="0.55"/>`,
  () => `<circle cx="80" cy="140" r="10" fill="#ff7a7a" opacity="0.5"/><circle cx="160" cy="140" r="10" fill="#ff7a7a" opacity="0.5"/>`,
  () => `<ellipse cx="82" cy="142" rx="11" ry="7" fill="#ff9a9a" opacity="0.6"/><ellipse cx="158" cy="142" rx="11" ry="7" fill="#ff9a9a" opacity="0.6"/>`,
];

// MOUTH — a jolly smile that peeks through the beard around y166-185. Often none.
const MOUTH = [
  () => '',
  () => '',
  () => '',
  // warm smile
  () => `<path d="M106 166 Q120 179 134 166" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // open laugh
  () => `<path d="M106 165 Q120 172 134 165 Q131 183 120 185 Q109 183 106 165 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 166 h24" stroke="#fff" stroke-width="3"/>`,
  // toothy grin
  () => `<path d="M106 165 Q120 179 134 165 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M106 165 h28" stroke="${S}" stroke-width="3"/>`,
  // small merry
  () => `<path d="M110 168 q10 8 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // round "ho ho"
  () => `<ellipse cx="120" cy="170" rx="7" ry="8" fill="#a5283b" stroke="${S}" stroke-width="4"/>`,
];

// BEARD — a huge fluffy white beard (always with a mustache) tucking under the
// nose and covering the lower face. Takes (c).
const BEARD = [
  // full round
  (c) => `<path d="M60 142 C58 178 82 208 120 208 C158 208 182 178 180 142 C178 152 168 156 158 152 C150 150 140 153 132 151 C128 156 112 156 108 151 C100 153 90 150 82 152 C72 156 62 152 60 142 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` + stache(c),
  // long tapering
  (c) => `<path d="M60 142 C56 186 74 224 120 230 C166 224 184 186 180 142 C178 152 168 156 158 152 C150 150 140 153 132 151 C128 156 112 156 108 151 C100 153 90 150 82 152 C72 156 62 152 60 142 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` + stache(c),
  // forked
  (c) => `<path d="M60 142 C58 184 78 214 104 224 C112 216 116 210 120 210 C124 210 128 216 136 224 C162 214 182 184 180 142 C178 152 168 156 158 152 C150 150 140 153 132 151 C128 156 112 156 108 151 C100 153 90 150 82 152 C72 156 62 152 60 142 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` + stache(c),
  // wide
  (c) => `<path d="M48 142 C46 184 82 210 120 210 C158 210 194 184 192 142 C190 154 176 158 164 153 C154 150 142 154 132 151 C128 157 112 157 108 151 C98 154 86 150 76 153 C64 158 50 154 48 142 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` + stache(c),
  // long pointed
  (c) => `<path d="M62 144 C60 184 78 210 108 220 Q120 226 132 220 C162 210 178 184 176 144 C174 154 166 157 156 153 C148 150 138 154 130 151 C126 156 114 156 110 151 C102 154 92 150 84 153 C74 157 64 154 62 144 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` + stache(c),
  // curly (bumpy hem)
  (c) => `<path d="M60 144 C58 178 70 198 84 202 A10 10 0 0 0 104 204 A10 10 0 0 0 124 204 A10 10 0 0 0 144 202 C170 198 182 178 180 144 C178 154 168 157 158 153 C150 150 140 154 132 151 C128 156 112 156 108 151 C100 154 90 150 82 153 C72 157 62 154 60 144 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` + stache(c),
  // wavy
  (c) => `<path d="M58 144 C56 180 74 206 120 206 C166 206 184 180 182 144 C180 154 170 157 160 153 C152 150 142 154 132 151 C128 156 112 156 108 151 C98 154 88 150 80 153 C70 157 60 154 58 144 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M70 198 q12 8 24 0 q12 8 24 0 q12 8 24 0" fill="none" stroke="${S}" stroke-width="2" opacity="0.35"/>` + stache(c),
  // extra long
  (c) => `<path d="M62 144 C58 192 74 236 120 238 C166 236 182 192 178 144 C176 154 168 157 158 153 C150 150 140 154 132 151 C128 156 112 156 108 151 C100 154 90 150 82 153 C72 157 64 154 62 144 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` + stache(c),
];

// GLASSES — round spectacles at the eyes. Several, plus a couple of none.
const GLASSES = [
  () => '',
  () => '',
  // thin silver rounds
  () => `<g fill="none" stroke="${S}" stroke-width="3"><circle cx="98" cy="126" r="16"/><circle cx="142" cy="126" r="16"/><path d="M114 126 h12"/><path d="M82 122 l-14 -3"/><path d="M158 122 l14 -3"/></g>`,
  // gold rounds
  () => `<g fill="none" stroke="#c9a24b" stroke-width="3.5"><circle cx="98" cy="126" r="16"/><circle cx="142" cy="126" r="16"/><path d="M114 126 h12"/><path d="M82 122 l-14 -3"/><path d="M158 122 l14 -3"/></g>`,
  // half-moon readers
  () => `<g fill="none" stroke="${S}" stroke-width="3"><path d="M83 124 a15 12 0 0 0 30 0"/><path d="M83 124 h30"/><path d="M127 124 a15 12 0 0 0 30 0"/><path d="M127 124 h30"/><path d="M113 124 h14"/></g>`,
  // tinted rounds
  () => `<g stroke="${S}" stroke-width="3"><circle cx="98" cy="126" r="15" fill="#cfe0ee" opacity="0.5"/><circle cx="142" cy="126" r="15" fill="#cfe0ee" opacity="0.5"/><path d="M113 126 h14" fill="none"/><path d="M83 122 l-15 -3" fill="none"/><path d="M157 122 l15 -3" fill="none"/></g>`,
];

// COLLAR — a fur-trimmed red coat at the shoulders with an optional belt. Takes
// the chosen red (c). A couple of none.
const COLLAR = [
  () => '',
  () => '',
  (c) => coat(c) + coatFur + belt,
  (c) => coat(c) + coatFur,
  (c) => coat(c) + coatFur + `<rect x="108" y="226" width="22" height="16" rx="2" fill="#f5d76e" stroke="${S}" stroke-width="2.5"/><rect x="113" y="230" width="12" height="8" fill="none" stroke="${S}" stroke-width="2"/>`,
];

// ACCESSORY — festive extras (candy cane, snow on the beard, holly, mistletoe).
// Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  // candy cane by the shoulder
  () => `<g transform="translate(198 172) rotate(18)" fill="none" stroke-linecap="round"><path d="M0 30 L0 -6 A9 9 0 0 1 18 -6" stroke="#fff" stroke-width="9"/><path d="M0 30 L0 -6 A9 9 0 0 1 18 -6" stroke="#c0392b" stroke-width="9" stroke-dasharray="7 7"/></g>`,
  // snow flecks on the beard
  () => `<g fill="#fff" opacity="0.85">${[[92, 186], [110, 196], [130, 194], [148, 186], [100, 178], [140, 178], [120, 204]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="4"/>`).join('')}</g>`,
  // holly tucked at the temple
  () => holly(66, 150),
  // mistletoe hanging top-left
  () => `<g transform="translate(40 18)"><path d="M0 0 Q-7 12 -14 18 M0 0 Q7 12 14 18" fill="none" stroke="#1e7a3c" stroke-width="3"/><path d="M-19 18 Q-14 10 -7 16 Q-13 23 -19 18 Z" fill="#2e8b57" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/><path d="M19 18 Q14 10 7 16 Q13 23 19 18 Z" fill="#2e8b57" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/><circle cx="-13" cy="20" r="3" fill="#eef2ff" stroke="${S}" stroke-width="1"/><circle cx="13" cy="20" r="3" fill="#eef2ff" stroke="${S}" stroke-width="1"/><circle cx="0" cy="18" r="3" fill="#eef2ff" stroke="${S}" stroke-width="1"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, coatColor: REDC, hat: HAT, hair: HAIR, brows: BROWS, eyes: EYES, nose: NOSE, blush: BLUSH, mouth: MOUTH, beard: BEARD, glasses: GLASSES, collar: COLLAR, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const beardc = beardColor(hairc);
  const red = p('coatColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // The hat hides the crown hair; the big white beard still shows beneath it.
  const hatFrag = p('hat')(red);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('collar')(red),
    neck(skin),
    head(skin),
    ears(skin),
    p('blush')(),
    p('brows')(beardc),
    p('eyes')(),
    p('beard')(beardc),
    p('nose')(),
    p('mouth')(),
    p('glasses')(),
    hatFrag ? '' : p('hair')(hairc),
    hatFrag,
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
