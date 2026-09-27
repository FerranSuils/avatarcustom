/*!
 * "detective" — seed-composed 2D avatar style. Classic sleuth (Sherlock vibe):
 * signature tweed deerstalker hats, curved smoking pipes, mustaches, sharp
 * observant eyes and popped trench-coat collars. All parts authored on one
 * template (viewBox 0 0 240 240, face at cx=120) so every combination fits.
 * Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('detective');
const S = '#20202a';
const W = 4;
const WOOD = '#5a3a22';
const BOWL = '#3a2416';

// Diverse skin tones.
const SKIN = ['#ffdbb4', '#f8d3b0', '#eab188', '#d9a066', '#c68642', '#a86b3c', '#8d5524', '#5c3a21', '#fcece2', '#e8b98c', '#7a4a2b', '#9c6b4a'];
// Natural detective hair (black, browns, auburn, ginger, blonde, greys, silver).
// Also drives the mustache and brow colour.
const HAIRC = ['#2b2b2b', '#1c1c1c', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#b34a3a', '#caa14a', '#8a8a8a', '#5b5b5b', '#c8c2b8', '#3a2a20'];
// Tweed / felt hat tones: brown, umber, grey-brown, grey, olive, tan, dark, charcoal.
const HATC = ['#8a6a3b', '#6f5b3e', '#7d7468', '#5f5a52', '#6f7a3b', '#c9a86a', '#5c4a32', '#4a4640'];
// Trench-coat / collar tones.
const COATC = ['#b9a88f', '#a08a6a', '#6f6a5f', '#4f4a42', '#8a7f6a', '#5a5048', '#7a6a52'];
// Muted case-file backdrops: foggy grey-blue, sepia, tweed brown, noir dark, muted teal.
const BG = ['#c9d2d9', '#b9c4cc', '#d8cbb4', '#e8dcc4', '#cbb894', '#8a94a0', '#6f7a84', '#3a4048', '#2b2f36', '#9fb0ad', '#7fa0a0', '#b0a89a', '#d6d0c4'];

const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const neck = (skin) =>
  `<path d="M105 198 L105 220 C105 226 135 226 135 220 L135 198 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// Coat shoulders spanning the base; the collar variants sit on top.
const shoulders = (c) =>
  `<path d="M34 240 C40 220 76 214 120 214 C164 214 200 220 206 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;

const COAT = [
  // plain notched lapel
  (c) => shoulders(c) + `<path d="M108 216 L120 228 L132 216" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // popped trench collar (two standing lapels flanking the neck)
  (c) => shoulders(c) + `<path d="M92 232 L86 208 L104 214 L110 232 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M148 232 L154 208 L136 214 L130 232 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // wrapped scarf
  (c) => shoulders(c) + `<path d="M98 214 C104 230 136 230 142 214 L150 220 C142 240 98 240 90 220 Z" fill="#8a3a3a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M120 230 L112 240 L128 240 Z" fill="#8a3a3a" stroke="${S}" stroke-width="3"/>`,
  // Inverness caped coat
  (c) => `<path d="M28 240 C34 214 74 206 120 206 C166 206 206 214 212 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 210 C150 210 176 220 182 236" fill="none" stroke="${S}" stroke-width="3"/><path d="M120 210 C90 210 64 220 58 236" fill="none" stroke="${S}" stroke-width="3"/><path d="M108 214 L120 226 L132 214" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // double-breasted, buttoned
  (c) => shoulders(c) + `<path d="M108 216 L120 226 L132 216" fill="none" stroke="${S}" stroke-width="3"/><g fill="#d8c89a" stroke="${S}" stroke-width="2"><circle cx="110" cy="230" r="3"/><circle cx="130" cy="230" r="3"/></g>`,
  // knotted cravat
  (c) => shoulders(c) + `<path d="M110 214 L120 222 L130 214 L126 234 L114 234 Z" fill="#6a3a4a" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
];

const HAIR = [
  // short neat side part
  (c) => `<path d="M56 116 C56 70 84 44 120 44 C156 44 184 70 184 116 C184 96 168 84 150 86 C150 66 100 64 92 80 C86 72 62 82 56 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // slicked back
  (c) => `<path d="M56 114 C56 68 84 42 120 42 C156 42 184 68 184 114 C184 98 172 86 150 88 C150 72 90 72 90 88 C70 86 56 98 56 114 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // wavy
  (c) => `<path d="M54 118 C54 66 86 42 120 42 C154 42 186 66 186 118 C186 100 174 90 158 92 C158 80 150 78 150 86 C150 70 132 70 122 78 C112 70 92 72 90 86 C82 82 66 98 54 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // receding / balding sides
  (c) => `<path d="M60 108 C58 84 74 68 96 72 C90 84 92 94 98 100 C82 94 66 96 60 108 Z M180 108 C182 84 166 68 144 72 C150 84 148 94 142 100 C158 94 174 96 180 108 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // curly crop
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="3"><circle cx="72" cy="72" r="20"/><circle cx="102" cy="58" r="22"/><circle cx="138" cy="58" r="22"/><circle cx="168" cy="74" r="20"/><path d="M56 106 C56 78 84 56 120 56 C156 56 184 78 184 106 C184 92 168 84 150 86 C150 72 90 72 90 86 C72 84 56 92 56 106 Z"/></g>`,
  // clean-shaven pate
  () => '',
];

const BROWS = [
  // steady
  (c) => `<path d="M86 106 q12 -6 24 -1" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M130 105 q12 -5 24 1" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`,
  // straight, stern
  (c) => `<path d="M86 106 h24" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M130 106 h24" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`,
  // furrowed, suspicious
  (c) => `<path d="M86 102 q12 5 24 4" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M130 106 q12 -1 24 -4" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`,
  // thick, bushy
  (c) => `<path d="M84 106 h27" stroke="${c}" stroke-width="7" stroke-linecap="round"/><path d="M129 106 h27" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`,
  // one raised (quizzical / accusing)
  (c) => `<path d="M86 107 q12 -4 24 -1" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M130 100 q12 -7 24 -1" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`,
  // both arched high
  (c) => `<path d="M86 102 q12 -8 24 -1" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/><path d="M130 101 q12 -7 24 1" fill="none" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`,
];

const EYES = [
  // sharp focused
  () => `<ellipse cx="98" cy="126" rx="11" ry="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="100" cy="126" r="4.5" fill="${S}"/><ellipse cx="142" cy="126" rx="11" ry="8" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="144" cy="126" r="4.5" fill="${S}"/>`,
  // narrowed, suspicious
  () => `<path d="M86 128 q12 -5 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M88 123 q10 -3 20 0" fill="none" stroke="${S}" stroke-width="2.5"/><circle cx="98" cy="127" r="3.5" fill="${S}"/><path d="M130 128 q12 -5 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 123 q10 -3 20 0" fill="none" stroke="${S}" stroke-width="2.5"/><circle cx="142" cy="127" r="3.5" fill="${S}"/>`,
  // keen almond
  () => `<path d="M85 126 q13 -8 26 0 q-13 8 -26 0 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="98" cy="126" r="4" fill="${S}"/><path d="M129 126 q13 -8 26 0 q-13 8 -26 0 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="142" cy="126" r="4" fill="${S}"/>`,
  // examining squint (left narrowed, right wide open)
  () => `<path d="M86 126 q12 -3 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="127" r="3" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="4.5" fill="${S}"/>`,
  // alert round
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="126" r="5" fill="${S}"/><circle cx="96" cy="123" r="1.6" fill="#fff"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="126" r="5" fill="${S}"/><circle cx="140" cy="123" r="1.6" fill="#fff"/>`,
  // side-glance, observing
  () => `<ellipse cx="98" cy="126" rx="11" ry="8.5" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="126" r="4.5" fill="${S}"/><ellipse cx="142" cy="126" rx="11" ry="8.5" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="126" r="4.5" fill="${S}"/>`,
  // steely half-lidded
  () => `<path d="M86 121 q12 -2 24 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><ellipse cx="98" cy="128" rx="10" ry="5" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="128" r="3.5" fill="${S}"/><path d="M130 121 q12 -2 24 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><ellipse cx="142" cy="128" rx="10" ry="5" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="128" r="3.5" fill="${S}"/>`,
];

const NOSE = [
  // gentle
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // sharp aquiline
  () => `<path d="M118 130 q-7 12 -5 18 q4 4 11 2" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // small
  () => `<path d="M120 136 q-4 8 -2 11 q2 2 5 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // rounded button
  () => `<ellipse cx="120" cy="145" rx="5" ry="4" fill="none" stroke="${S}" stroke-width="2.5"/>`,
  // nostril dots
  () => `<circle cx="114" cy="145" r="2.4" fill="${S}"/><circle cx="126" cy="145" r="2.4" fill="${S}"/>`,
];

const MOUTH = [
  // neutral line
  () => `<path d="M106 168 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // faint smile
  () => `<path d="M106 166 q14 8 28 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // firm downturn
  () => `<path d="M106 170 q14 -7 28 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // knowing smirk
  () => `<path d="M106 168 q14 5 28 -3" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // pursed, thoughtful
  () => `<path d="M112 168 q8 4 16 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // slight open ("hmm")
  () => `<ellipse cx="120" cy="169" rx="6" ry="4" fill="#7a3b46" stroke="${S}" stroke-width="3"/>`,
];

// Mustaches sit on the upper lip (~y152) and clear the mouth (~y168).
const MUST = [
  () => '',
  // trim pencil
  (c) => `<path d="M100 156 q20 -6 40 0" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
  // bushy
  (c) => `<path d="M96 152 C104 148 116 150 120 154 C124 150 136 148 144 152 C150 156 146 162 138 162 C130 162 124 158 120 157 C116 158 110 162 102 162 C94 162 90 156 96 152 Z" fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // handlebar (curled up ends)
  (c) => `<path d="M120 155 C112 150 102 150 96 154 C90 158 84 156 82 150 C80 158 86 166 98 164 C108 162 116 158 120 157 C124 158 132 162 142 164 C154 166 160 158 158 150 C156 156 150 158 144 154 C138 150 128 150 120 155 Z" fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // chevron
  (c) => `<path d="M120 158 L98 151 q-6 -2 -8 3 q10 8 30 8 q20 0 30 -8 q-2 -5 -8 -3 Z" fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // english, waxed straight out
  (c) => `<path d="M120 156 q-16 -3 -34 -2 M120 156 q16 -3 34 -2" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/><circle cx="120" cy="156" r="2.5" fill="${c}"/>`,
  // walrus (droops, still above the lip)
  (c) => `<path d="M98 151 C104 149 116 151 120 154 C124 151 136 149 142 151 C148 154 146 162 140 163 L138 158 C132 160 124 159 120 158 C116 159 108 160 102 163 L100 163 C94 162 92 154 98 151 Z" fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
];

// Curved smoking pipes anchored at the right mouth corner (~x134,y168).
const PIPE = [
  () => '',
  // straight billiard, bowl up at the end
  () => `<path d="M134 168 h34" stroke="${WOOD}" stroke-width="5" stroke-linecap="round"/><path d="M164 168 l6 -16 a8 8 0 0 1 12 4 l-4 14 Z" fill="${BOWL}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // bent calabash (the classic Sherlock)
  () => `<path d="M134 169 q22 4 26 20 q0 6 -2 10" fill="none" stroke="${WOOD}" stroke-width="5" stroke-linecap="round"/><path d="M150 198 a12 11 0 0 0 22 0 l-3 -14 a10 8 0 0 0 -16 0 Z" fill="${BOWL}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // short bent, bowl by the chin
  () => `<path d="M132 170 q14 6 16 18" fill="none" stroke="${WOOD}" stroke-width="5" stroke-linecap="round"/><path d="M140 186 a9 9 0 0 0 18 2 l-2 -10 a8 7 0 0 0 -14 0 Z" fill="${BOWL}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // long churchwarden
  () => `<path d="M134 168 q30 2 40 22 q6 12 2 26" fill="none" stroke="${WOOD}" stroke-width="4" stroke-linecap="round"/><path d="M168 214 a9 9 0 0 0 18 0 l-2 -12 a8 7 0 0 0 -14 0 Z" fill="${BOWL}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // bent, curling smoke wisp
  () => `<path d="M134 169 q20 4 24 20" fill="none" stroke="${WOOD}" stroke-width="5" stroke-linecap="round"/><path d="M150 190 a11 10 0 0 0 20 0 l-3 -12 a9 7 0 0 0 -14 0 Z" fill="${BOWL}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M176 176 q6 -8 0 -16 q-6 -8 0 -16" fill="none" stroke="#cfcfcf" stroke-width="3" stroke-linecap="round" opacity="0.6"/>`,
];

// --- Deerstalker building blocks (crown, front peak, ear flaps, tie-up bow,
// rear peak, tweed fleck overlay) plus a felt fedora. ---
const dCrown = (c) => `<path d="M62 92 C60 54 88 36 120 36 C152 36 180 54 178 92 C150 82 90 82 62 92 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const dBrim = (c) => `<path d="M64 86 C86 96 154 96 176 86 C180 92 174 100 156 101 C130 103 110 103 84 101 C66 100 60 92 64 86 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const dFlaps = (c) => `<path d="M64 84 C50 88 46 104 52 118 C60 120 70 112 70 100 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M176 84 C190 88 194 104 188 118 C180 120 170 112 170 100 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const dFlapsUp = (c) => `<path d="M84 46 C68 38 58 46 62 58 C72 60 82 54 90 48 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M156 46 C172 38 182 46 178 58 C168 60 158 54 150 48 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const dBow = `<path d="M114 40 L104 32 L104 48 Z" fill="#5a4a30" stroke="${S}" stroke-width="2"/><path d="M126 40 L136 32 L136 48 Z" fill="#5a4a30" stroke="${S}" stroke-width="2"/><circle cx="120" cy="40" r="4" fill="#5a4a30" stroke="${S}" stroke-width="2"/>`;
const dBackPeak = (c) => `<path d="M102 34 C110 26 130 26 138 34 C130 40 110 40 102 34 Z" fill="${c}" stroke="${S}" stroke-width="3"/>`;
const tweed = `<g fill="#00000026">${[[84, 58], [104, 54], [126, 54], [146, 58], [92, 68], [114, 66], [136, 66], [158, 70], [78, 74], [100, 78], [122, 76], [144, 78], [162, 78]].map(([x, y]) => `<rect x="${x}" y="${y}" width="4" height="4" transform="rotate(45 ${x} ${y})"/>`).join('')}</g>`;
const fedora = (c) => `<path d="M48 96 C48 88 82 84 120 84 C158 84 192 88 192 96 C192 104 158 108 120 108 C82 108 48 104 48 96 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M74 90 C74 58 94 44 120 44 C146 44 166 58 166 90 C148 82 92 82 74 90 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M78 82 h84" stroke="#00000038" stroke-width="9"/>`;

const HAT = [
  () => '',
  // deerstalker, ear flaps down
  (c) => dFlaps(c) + dCrown(c) + dBrim(c),
  // deerstalker, flaps tied up with a bow
  (c) => dCrown(c) + dFlapsUp(c) + dBow + dBrim(c),
  // tweed houndstooth deerstalker, flaps down, rear peak
  (c) => dBackPeak(c) + dFlaps(c) + dCrown(c) + tweed + dBrim(c),
  // tweed houndstooth deerstalker, flaps up
  (c) => dCrown(c) + tweed + dFlapsUp(c) + dBow + dBrim(c),
  // felt fedora
  (c) => fedora(c),
  // fedora with a feather
  (c) => fedora(c) + `<path d="M150 90 q6 -22 16 -30 q-2 14 -6 30 Z" fill="#8a3a3a" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
];

// Held lens near one eye: monocle or magnifying glass.
const LENS = [
  () => '',
  () => '',
  // monocle over the right eye
  () => `<circle cx="142" cy="126" r="16" fill="#ffffff22" stroke="${S}" stroke-width="3"/><path d="M142 142 q2 14 -6 22" fill="none" stroke="${S}" stroke-width="2"/>`,
  // magnifying glass held up to the right eye
  () => `<circle cx="150" cy="122" r="22" fill="#bcd6e0" opacity="0.45"/><circle cx="150" cy="122" r="22" fill="none" stroke="#8a6a3b" stroke-width="5"/><circle cx="150" cy="122" r="22" fill="none" stroke="${S}" stroke-width="2"/><path d="M166 138 l20 20" stroke="${WOOD}" stroke-width="7" stroke-linecap="round"/><path d="M144 114 q6 -4 12 0" fill="none" stroke="#ffffff88" stroke-width="3"/>`,
  // magnifying glass held up to the left eye
  () => `<circle cx="90" cy="122" r="22" fill="#bcd6e0" opacity="0.45"/><circle cx="90" cy="122" r="22" fill="none" stroke="#8a6a3b" stroke-width="5"/><circle cx="90" cy="122" r="22" fill="none" stroke="${S}" stroke-width="2"/><path d="M74 138 l-20 20" stroke="${WOOD}" stroke-width="7" stroke-linecap="round"/><path d="M84 114 q6 -4 12 0" fill="none" stroke="#ffffff88" stroke-width="3"/>`,
];

// A "?" thought bubble or a clue notepad, off to a corner.
const PROP = [
  () => '',
  () => '',
  () => '',
  // "?" thought bubble, upper right
  () => `<g stroke="${S}" stroke-width="2.5" fill="#ffffffcc"><circle cx="196" cy="52" r="18"/><circle cx="176" cy="76" r="7"/><circle cx="166" cy="90" r="4"/></g><path d="M190 47 q0 -10 8 -10 q8 0 8 8 q0 6 -8 9 v3" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="198" cy="62" r="2.2" fill="${S}"/>`,
  // clue notepad, lower left
  () => `<g transform="rotate(-12 44 210)"><rect x="24" y="186" width="42" height="54" rx="3" fill="#f4ecd8" stroke="${S}" stroke-width="3"/><path d="M31 200 h28 M31 210 h28 M31 220 h20" stroke="#8a7a5a" stroke-width="2.5"/><rect x="38" y="182" width="10" height="8" fill="#b0b0b0" stroke="${S}" stroke-width="2"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, hatColor: HATC, coatColor: COATC, coat: COAT, hair: HAIR, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, must: MUST, pipe: PIPE, hat: HAT, lens: LENS, prop: PROP };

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
  const coatc = p('coatColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // A hat hides the crown hair so the deerstalker/fedora reads cleanly.
  const hatFrag = p('hat')(hatc);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    neck(skin),
    p('coat')(coatc),
    ears(skin),
    head(skin),
    p('brows')(hairc),
    p('eyes')(),
    p('nose')(),
    p('mouth')(),
    p('must')(hairc),
    p('pipe')(),
    p('lens')(),
    hatFrag ? '' : p('hair')(hairc),
    hatFrag,
    p('prop')(),
  ];
  return svgDoc(options.size, layers);
}
