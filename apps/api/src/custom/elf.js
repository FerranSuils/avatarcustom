/*!
 * "elf" — seed-composed 2D avatar style. Cheerful Christmas / workshop elves.
 * All parts authored on one template (viewBox 0 0 240 240, face at cx=120) so
 * every combination fits: signature long pointed ears that always stick out, a
 * drooping pointed elf hat with a bell or pom on the tip (which suppresses crown
 * hair — the ears and a peeking fringe still show), big bright eyes, rosy cheeks
 * and freckles. Add entries to any array to add more variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('elf');
const S = '#2a2018';
const W = 4;

// Fair / rosy plus diverse tones.
const SKIN = ['#ffe0c9', '#ffd1b3', '#f7c19c', '#eaa982', '#d99a6c', '#c68642', '#a56a43', '#8d5524', '#6b4423'];
// Youthful hair: naturals plus a couple of playful festive colours.
const HAIRC = ['#3a2a1e', '#5a3a22', '#7a4a24', '#a86a34', '#c98a3a', '#e0c070', '#b34a3a', '#2b2b2b', '#e6e6e6', '#3f8f6a', '#b5546a'];
// Elf hat greens and reds.
const HATC = ['#1e7a3c', '#166534', '#2e8b57', '#0f6b34', '#c0392b', '#a5281f', '#d43a3a', '#2f855a'];
// Workshop greens / reds, snow, gold, candy and cocoa backdrops.
const BG = ['#1e7a3c', '#2e8b57', '#c0392b', '#e74c3c', '#dbeafe', '#eef6ff', '#f0f9ff', '#f5d76e', '#f7e39a', '#ffd9e0', '#ffe3ea', '#7a4a2e', '#e6d3b3'];

const neck = (skin) =>
  `<path d="M104 194 L104 214 Q120 222 136 214 L136 194 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// Draws a left-side fragment and its mirror across x=120 (for symmetric ears).
const earPair = (frag) => frag + `<g transform="translate(240 0) scale(-1 1)">${frag}</g>`;

// Shared trinkets, reused across hats, collars and accessories.
const pom = (x, y) => `<circle cx="${x}" cy="${y}" r="11" fill="#fff" stroke="${S}" stroke-width="${W}"/>`;
const bell = (x, y) =>
  `<circle cx="${x}" cy="${y}" r="9" fill="#f7d24a" stroke="${S}" stroke-width="3"/>` +
  `<path d="M${x - 6} ${y + 2} h12" stroke="${S}" stroke-width="2"/>` +
  `<circle cx="${x}" cy="${y + 4}" r="2" fill="${S}"/>` +
  `<path d="M${x} ${y - 9} v-4" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`;
const holly = (x, y) =>
  `<g transform="translate(${x} ${y})">` +
  `<path d="M-11 0 Q-5 -9 3 -3 Q-3 5 -11 0 Z" fill="#1e7a3c" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>` +
  `<path d="M11 0 Q5 -9 -3 -3 Q3 5 11 0 Z" fill="#2e8b57" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>` +
  `<circle cx="0" cy="2" r="3.5" fill="#c0392b" stroke="${S}" stroke-width="1.5"/>` +
  `<circle cx="-4" cy="5" r="3" fill="#e74c3c" stroke="${S}" stroke-width="1.5"/>` +
  `<circle cx="4" cy="5" r="3" fill="#e74c3c" stroke="${S}" stroke-width="1.5"/></g>`;
const star = (x, y, s) =>
  `<g transform="translate(${x} ${y}) scale(${s})" fill="#f7d24a" stroke="${S}" stroke-width="2" stroke-linejoin="round"><path d="M0 -10 L3 -3 L10 -3 L4 2 L6 9 L0 5 L-6 9 L-4 2 L-10 -3 L-3 -3 Z"/></g>`;

// A small fringe of hair that peeks below the hat brim when a hat is worn.
const fringe = (c) =>
  `<path d="M76 104 C74 96 82 92 90 96 C88 104 90 110 95 114 C86 113 79 110 76 104 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
  `<path d="M164 104 C166 96 158 92 150 96 C152 104 150 110 145 114 C154 113 161 110 164 104 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
  `<path d="M100 98 C100 92 110 90 120 93 C130 90 140 92 140 98 C140 107 129 110 120 107 C111 110 100 107 100 98 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;

// EARS — always a long pointed elf ear, sticking up and out. Takes (skin).
const EARS = [
  // classic pointed
  (skin) => earPair(`<path d="M64 138 C52 136 46 122 46 106 C46 92 50 84 56 86 C62 88 64 102 68 116 C72 128 72 136 64 138 Z" fill="${skin}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M57 98 C55 110 59 122 64 130" fill="none" stroke="${S}" stroke-width="2" opacity="0.4"/>`),
  // taller pointed
  (skin) => earPair(`<path d="M64 138 C52 136 44 120 44 100 C44 82 48 72 55 74 C62 76 64 96 68 114 C72 128 72 136 64 138 Z" fill="${skin}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M56 88 C54 104 58 120 64 130" fill="none" stroke="${S}" stroke-width="2" opacity="0.4"/>`),
  // broad pointed
  (skin) => earPair(`<path d="M66 140 C50 138 40 122 40 104 C40 88 46 80 54 84 C62 88 66 104 70 118 C74 130 74 138 66 140 Z" fill="${skin}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M54 96 C52 110 58 124 65 132" fill="none" stroke="${S}" stroke-width="2" opacity="0.4"/>`),
  // swept out
  (skin) => earPair(`<path d="M64 138 C50 138 40 128 34 112 C30 100 34 92 42 96 C54 102 62 108 68 118 C72 128 72 136 64 138 Z" fill="${skin}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M46 104 C50 114 58 122 64 128" fill="none" stroke="${S}" stroke-width="2" opacity="0.4"/>`),
  // short pointed
  (skin) => earPair(`<path d="M64 136 C54 134 50 124 50 112 C50 102 54 96 60 98 C66 100 66 110 68 118 C72 128 71 134 64 136 Z" fill="${skin}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M58 106 C57 114 60 122 64 128" fill="none" stroke="${S}" stroke-width="2" opacity="0.4"/>`),
  // curled tip
  (skin) => earPair(`<path d="M64 138 C52 136 46 122 46 106 C46 94 50 86 56 87 C61 88 62 96 61 102 C57 99 54 102 56 107 C59 112 65 111 68 118 C72 128 72 136 64 138 Z" fill="${skin}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`),
  // double fold
  (skin) => earPair(`<path d="M64 138 C52 136 46 122 46 106 C46 92 50 84 56 86 C62 88 64 102 68 116 C72 128 72 136 64 138 Z" fill="${skin}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M57 96 C55 108 59 122 64 130 M60 100 C59 110 62 120 66 128" fill="none" stroke="${S}" stroke-width="2" opacity="0.4"/>`),
];

// HAT — a pointed elf hat with a bell or pom on the drooping tip. A couple of
// none (showing the hair). Takes the chosen hat colour (c).
const HAT = [
  () => '',
  () => '',
  // classic drooping right, pom tip
  (c) => `<path d="M56 104 C50 68 66 34 92 26 C126 12 178 18 190 40 C196 51 189 62 176 59 C161 56 151 63 151 73 C151 86 162 97 184 104 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` + pom(183, 50),
  // drooping left, jingle bell tip
  (c) => `<path d="M184 104 C190 68 174 34 148 26 C114 12 62 18 50 40 C44 51 51 62 64 59 C79 56 89 63 89 73 C89 86 78 97 56 104 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` + bell(57, 52),
  // candy-striped, pom tip
  (c) => `<path d="M56 104 C50 68 66 34 92 26 C126 12 178 18 190 40 C196 51 189 62 176 59 C161 56 151 63 151 73 C151 86 162 97 184 104 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><g fill="#fff" opacity="0.9"><path d="M74 70 Q120 60 166 70 L162 82 Q120 72 78 82 Z"/><path d="M86 46 Q120 38 156 46 L152 57 Q120 49 90 57 Z"/></g>` + pom(183, 50),
  // tall, jingle bell tip
  (c) => `<path d="M58 104 C56 60 80 24 112 20 C148 16 172 26 178 44 C182 56 170 60 158 58 C152 70 162 92 182 104 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` + bell(170, 40),
  // holly-trimmed, pom tip
  (c) => `<path d="M56 104 C50 68 66 34 92 26 C126 12 178 18 190 40 C196 51 189 62 176 59 C161 56 151 63 151 73 C151 86 162 97 184 104 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` + pom(183, 50) + holly(120, 100),
  // short rounded, pom tip
  (c) => `<path d="M60 104 C58 76 74 50 108 44 C146 38 176 50 178 70 C180 82 168 86 158 82 C150 90 162 100 182 104 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` + pom(170, 60),
  // big flop left, jingle bell tip
  (c) => `<path d="M182 104 C190 66 174 32 140 24 C90 13 40 24 36 50 C34 68 50 80 70 76 C86 73 90 82 88 90 C86 99 76 104 56 104 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` + bell(42, 56),
];

// HAIR — tidy youthful hair in various colours, shown when hatless. One none.
// Takes (c).
const HAIR = [
  () => '',
  // short neat
  (c) => `<path d="M54 116 C54 70 84 44 120 44 C156 44 186 70 186 116 C186 98 170 86 150 90 C150 72 90 72 90 90 C70 86 54 98 54 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // side-swept
  (c) => `<path d="M54 116 C54 68 84 44 120 44 C160 44 186 70 186 112 C186 94 170 82 150 86 C150 66 116 62 106 74 C102 66 78 70 72 92 C60 96 54 104 54 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // tousled
  (c) => `<path d="M50 118 L64 74 L82 102 L96 62 L116 98 L126 58 L146 100 L162 70 L178 106 L188 118 C188 78 158 44 120 44 C82 44 50 78 50 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // bowl cut
  (c) => `<path d="M52 118 C52 72 84 46 120 46 C156 46 188 72 188 118 C188 118 176 122 160 120 C160 108 80 108 80 120 C64 122 52 118 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // spiky
  (c) => `<path d="M50 116 L62 78 L74 96 L86 66 L100 92 L112 60 L128 92 L140 62 L156 96 L168 74 L182 100 L190 116 C190 80 158 46 120 46 C82 46 50 80 50 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // topknot
  (c) => `<circle cx="120" cy="32" r="13" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M58 116 C58 74 86 48 120 48 C154 48 182 74 182 116 C182 98 168 88 150 90 C150 74 90 74 90 90 C72 88 58 98 58 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // curly
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="72" cy="82" r="18"/><circle cx="100" cy="64" r="20"/><circle cx="140" cy="64" r="20"/><circle cx="168" cy="82" r="18"/><path d="M58 112 C58 78 84 54 120 54 C156 54 182 78 182 112 C182 96 168 88 150 90 C150 74 90 74 90 90 C72 88 58 96 58 112 Z"/></g>`,
];

// BROWS — arched youthful brows around y106. Takes (c).
const BROWS = [
  (c) => `<path d="M86 108 q12 -8 24 -2" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M130 106 q12 -6 24 2" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`,
  (c) => `<path d="M86 106 q12 -6 24 0" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M130 106 q12 -6 24 0" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`,
  // high arch
  (c) => `<path d="M86 108 q12 -11 24 -3" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M130 105 q12 -8 24 0" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`,
  // thin
  (c) => `<path d="M88 106 q11 -6 22 -1" fill="none" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/><path d="M130 105 q11 -5 22 1" fill="none" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/>`,
  // straight
  (c) => `<path d="M87 106 h23" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M130 106 h23" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`,
  // playful (one raised)
  (c) => `<path d="M86 104 q12 -7 24 -1" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M130 108 q12 -6 24 0" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`,
];

// EYES — big, bright, cheerful eyes. cy≈126, left cx≈98, right cx≈142.
const EYES = [
  // big round bright (blue)
  () => `<circle cx="98" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="127" r="7" fill="#3aa0c0"/><circle cx="99" cy="127" r="3.5" fill="${S}"/><circle cx="95" cy="122" r="2.5" fill="#fff"/><circle cx="142" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="127" r="7" fill="#3aa0c0"/><circle cx="143" cy="127" r="3.5" fill="${S}"/><circle cx="139" cy="122" r="2.5" fill="#fff"/>`,
  // green sparkly
  () => `<circle cx="98" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="6" fill="#3f9f5a"/><circle cx="98" cy="127" r="3" fill="${S}"/><circle cx="95" cy="123" r="2" fill="#fff"/><circle cx="142" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="6" fill="#3f9f5a"/><circle cx="142" cy="127" r="3" fill="${S}"/><circle cx="139" cy="123" r="2" fill="#fff"/>`,
  // happy closed arcs
  () => `<path d="M87 128 Q98 118 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 118 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="6" fill="#3aa0c0"/><circle cx="142" cy="127" r="3" fill="${S}"/><circle cx="139" cy="123" r="2" fill="#fff"/>`,
  // wide oval delighted (brown)
  () => `<ellipse cx="98" cy="126" rx="11" ry="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="6" fill="#6a4a2a"/><circle cx="98" cy="127" r="3" fill="${S}"/><circle cx="95" cy="122" r="2.5" fill="#fff"/><ellipse cx="142" cy="126" rx="11" ry="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="6" fill="#6a4a2a"/><circle cx="142" cy="127" r="3" fill="${S}"/><circle cx="139" cy="122" r="2.5" fill="#fff"/>`,
  // starry
  () => `<circle cx="98" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="6" fill="#c0508a"/><circle cx="98" cy="126" r="2.5" fill="${S}"/><circle cx="95" cy="123" r="2" fill="#fff"/><circle cx="142" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="6" fill="#c0508a"/><circle cx="142" cy="126" r="2.5" fill="${S}"/><circle cx="139" cy="123" r="2" fill="#fff"/>`,
  // curious (one wide, one squint)
  () => `<circle cx="98" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="127" r="6" fill="#3aa0c0"/><circle cx="99" cy="127" r="3" fill="${S}"/><circle cx="95" cy="122" r="2" fill="#fff"/><path d="M131 127 q11 -4 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="126" r="3.5" fill="${S}"/>`,
];

// NOSE — a small pointed nose around y140.
const NOSE = [
  () => `<path d="M120 134 q-4 9 -1 13 q3 2 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<path d="M115 145 L120 134 L125 145 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<circle cx="120" cy="143" r="2.6" fill="${S}"/>`,
  () => `<path d="M116 144 q4 4 8 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M120 135 v7" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
];

// MOUTH — happy grins, cute smiles, a toothy laugh. Around y162-184.
const MOUTH = [
  // happy grin
  () => `<path d="M104 162 Q120 178 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // cute closed smile
  () => `<path d="M108 164 q12 6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // toothy grin
  () => `<path d="M104 162 Q120 178 136 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 h32" stroke="${S}" stroke-width="4"/><path d="M114 162 v7 M122 162 v9 M130 162 v7" stroke="${S}" stroke-width="1.5"/>`,
  // open laugh
  () => `<path d="M106 160 Q120 166 134 160 Q131 182 120 184 Q109 182 106 160 Z" fill="#c0435a" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 161 h24" stroke="#fff" stroke-width="3"/>`,
  // cat / uwu
  () => `<path d="M108 164 q6 8 12 0 q6 8 12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // small smile
  () => `<path d="M110 166 q10 7 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // wide open grin with tongue
  () => `<path d="M102 162 Q120 182 138 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M102 162 h36" stroke="${S}" stroke-width="4"/><path d="M114 176 q6 6 12 0" fill="#e5738a" stroke="none"/>`,
];

// BLUSH — rosy cheeks around y150. A couple of none.
const BLUSH = [
  () => '',
  () => `<ellipse cx="80" cy="150" rx="11" ry="7" fill="#ff9aa2" opacity="0.6"/><ellipse cx="160" cy="150" rx="11" ry="7" fill="#ff9aa2" opacity="0.6"/>`,
  () => `<circle cx="80" cy="150" r="9" fill="#ff8a94" opacity="0.55"/><circle cx="160" cy="150" r="9" fill="#ff8a94" opacity="0.55"/>`,
  () => `<ellipse cx="82" cy="151" rx="10" ry="6" fill="#ffb0b8" opacity="0.65"/><ellipse cx="158" cy="151" rx="10" ry="6" fill="#ffb0b8" opacity="0.65"/>`,
];

// FRECKLES — a light scatter across the nose and cheeks. Mostly none.
const FRECKLES = [
  () => '',
  () => '',
  () => `<g fill="#b5651d" opacity="0.5">${[[98, 148], [106, 152], [90, 152], [142, 148], [134, 152], [150, 152], [102, 144], [138, 144]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2"/>`).join('')}</g>`,
];

// COLLAR — a festive tunic at the shoulders. Takes the theme colour (c).
const COLLAR = [
  () => '',
  () => '',
  // tunic with a jingle bell
  (c) => `<path d="M70 240 L70 212 Q120 228 170 212 L170 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M70 212 Q120 228 170 212" fill="none" stroke="#f7f7f2" stroke-width="6" stroke-linecap="round"/><circle cx="120" cy="226" r="7" fill="#f7d24a" stroke="${S}" stroke-width="2.5"/><path d="M114 226 h12" stroke="${S}" stroke-width="1.5"/>`,
  // candy-stripe scarf
  (c) => `<path d="M72 240 L80 210 Q120 224 160 210 L168 240 Z" fill="#f4f4f2" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><g stroke="#c0392b" stroke-width="6"><path d="M84 216 l-6 22 M104 220 l-4 20 M124 220 l2 20 M144 218 l6 22"/></g><path d="M72 240 L80 210 Q120 224 160 210 L168 240 Z" fill="none" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // holly collar
  (c) => `<path d="M70 240 L70 212 Q120 228 170 212 L170 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M70 212 Q120 228 170 212" fill="none" stroke="#f7f7f2" stroke-width="6" stroke-linecap="round"/>` + holly(120, 224),
];

// ACCESSORY — festive extras (candy cane, holly, jingle-bell earrings, a star,
// a gift tag). Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  // candy cane by the shoulder
  () => `<g transform="translate(196 176) rotate(18)" fill="none" stroke-linecap="round"><path d="M0 30 L0 -6 A9 9 0 0 1 18 -6" stroke="#fff" stroke-width="9"/><path d="M0 30 L0 -6 A9 9 0 0 1 18 -6" stroke="#c0392b" stroke-width="9" stroke-dasharray="7 7"/></g>`,
  // holly at the temple
  () => holly(64, 150),
  // jingle-bell earrings on the lobes
  () => `<circle cx="60" cy="146" r="5" fill="#f7d24a" stroke="${S}" stroke-width="2"/><path d="M56 146 h8" stroke="${S}" stroke-width="1.2"/><circle cx="180" cy="146" r="5" fill="#f7d24a" stroke="${S}" stroke-width="2"/><path d="M176 146 h8" stroke="${S}" stroke-width="1.2"/>`,
  // a gold star
  () => star(38, 30, 1.4),
  // a gift tag by the shoulder
  () => `<g transform="translate(188 196) rotate(-16)"><rect x="-12" y="-10" width="24" height="18" rx="3" fill="#e07a5f" stroke="${S}" stroke-width="2.5"/><circle cx="-6" cy="-4" r="2.2" fill="none" stroke="${S}" stroke-width="2"/><path d="M-6 -6 l-8 -6" stroke="${S}" stroke-width="2" stroke-linecap="round"/><path d="M-2 4 h10" stroke="${S}" stroke-width="1.5" opacity="0.6"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, hatColor: HATC, hat: HAT, hair: HAIR, ears: EARS, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, blush: BLUSH, freckles: FRECKLES, collar: COLLAR, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const hatc = p('hatColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // The hat hides the crown hair; the pointed ears and a peeking fringe show.
  const hatFrag = p('hat')(hatc);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('collar')(hatc),
    neck(skin),
    head(skin),
    p('blush')(),
    p('brows')(hairc),
    p('eyes')(),
    p('nose')(),
    p('mouth')(),
    p('freckles')(),
    hatFrag ? fringe(hairc) : p('hair')(hairc),
    hatFrag,
    p('ears')(skin),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
