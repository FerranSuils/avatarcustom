/*!
 * "nutcracker" — seed-composed 2D avatar style. Christmas nutcracker soldiers
 * (the wooden toy): painted wooden skin, bold round painted cheeks, bushy white
 * brows, a big curled white mustache, and the signature boxy lever-jaw that
 * cracks open on square teeth (cracking a nut!). A tall military SHAKO hat built
 * on the shared SINGLE-wide-silhouette rule (a wide base covering the whole head
 * dome, gold band + trim + emblem + plume) suppresses the painted hair; a couple
 * of none show the painted hair. Bright braided military coats with gold
 * epaulettes and buttons. Expression-rich (avataaars-grade mouths and eyes).
 * All parts are authored on the shared template (viewBox 0 0 240 240, face at
 * cx=120) so every combination fits. Add entries to any array for variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('nutcracker');
const S = '#111';
const W = 4;
const GOLD = '#d4a017';
const WHITE = '#f2efe6'; // painted white for brows + mustache

// Painted / lacquered wooden complexions (a few).
const SKIN = ['#f0c69a', '#e8b98c', '#e0ac7a', '#d9a066', '#c68642'];
// Painted hair, shown only when there's no shako (a few, incl grey + white).
const HAIRC = ['#6f4e37', '#4a3222', '#2b2b2b', '#8a8a8a', '#cfc3b0'];
// Shako colors: guardsman red, blue, forest green, midnight, black.
const HATC = ['#b3202f', '#a11d33', '#1e2a5a', '#232a4d', '#0e6b4a', '#17171d'];
// Gold trims.
const TRIMC = ['#d4a017', '#f5c542', '#e8b04a'];
// Festive backdrops: reds, greens, blues, gold, snow-white, toyshop.
const BG = ['#a11d33', '#b3202f', '#14532d', '#166534', '#0f4429', '#1e2a5a', '#141c3a', '#d4a017', '#e8b04a', '#e7eef5', '#d3e3f0', '#7f1d1d', '#2b5a3c'];

// Shared template pieces (same anchors as suils.js).
const neck = (skin) =>
  `<path d="M104 194 L104 214 Q120 222 136 214 L136 194 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const gwrap = (inner) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${inner}</g>`;

// Reusable star / heart / sparkle (fixed paths, scaled + translated into place).
const STARP = 'M0 -9 L2.6 -3 L9 -3 L4 1.1 L5.6 7.3 L0 3.8 L-5.6 7.3 L-4 1.1 L-9 -3 L-2.6 -3 Z';
const star = (x, y, s, f) =>
  `<path d="${STARP}" transform="translate(${x} ${y}) scale(${s})" fill="${f}" stroke="${S}" stroke-width="${(2.4 / s).toFixed(2)}" stroke-linejoin="round"/>`;
const HEARTP = 'M0 6.5 C-7.5 0.5 -9 -6 -4.5 -8 C-1.8 -9.2 -0.3 -7 0 -5.5 C0.3 -7 1.8 -9.2 4.5 -8 C9 -6 7.5 0.5 0 6.5 Z';
const heart = (x, y, s, f) =>
  `<path d="${HEARTP}" transform="translate(${x} ${y}) scale(${s})" fill="${f}" stroke="${S}" stroke-width="${(2.4 / s).toFixed(2)}" stroke-linejoin="round"/>`;
const spark = (x, y, s, f, o) =>
  `<path d="M0 -7 L1.8 -1.8 L7 0 L1.8 1.8 L0 7 L-1.8 1.8 L-7 0 L-1.8 -1.8 Z" transform="translate(${x} ${y}) scale(${s})" fill="${f}" opacity="${o}"/>`;

// Small expression building blocks (shared eye anchors: cy 126, cx 98 / 142).
const eyeO = (cx, r = 11) =>
  `<circle cx="${cx}" cy="126" r="${r}" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx + 1}" cy="127" r="5" fill="${S}"/><circle cx="${cx - 3}" cy="123" r="2" fill="#fff"/>`;
const eyeBlue = (cx) =>
  `<circle cx="${cx}" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx}" cy="126" r="6" fill="#2f6fb0"/><circle cx="${cx}" cy="126" r="2.6" fill="${S}"/><circle cx="${cx - 3}" cy="123" r="2" fill="#fff"/>`;
const xeye = (cx) =>
  `<path d="M${cx - 8} 118 L${cx + 8} 134 M${cx + 8} 118 L${cx - 8} 134" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`;
const tear = (cx) =>
  `<path d="M${cx} 138 C${cx - 4} 148 ${cx - 4} 155 ${cx} 155 C${cx + 4} 155 ${cx + 4} 148 ${cx} 138 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`;

// SHAKO — the signature tall military hat. The body's base is as wide as the
// head where they meet (x54..186 at y96) so the whole head dome tucks fully
// underneath — a SINGLE wide silhouette (never a narrow crown + skullcap). A
// dark peak, a gold band + top trim, a front emblem and a topper finish it.
const shakoBody = (c) => `<path d="M52 96 L54 18 Q54 12 60 12 L180 12 Q186 12 186 18 L188 96 Z" fill="${c}"/>`;
const shakoBand = (t) => `<rect x="52" y="80" width="136" height="16" fill="${t}"/>`;
const shakoTop = (t) => `<rect x="54" y="12" width="132" height="7" fill="${t}"/>`;
const shakoPeak = `<path d="M72 96 Q120 111 168 96 L168 89 Q120 104 72 89 Z" fill="#1a1a1a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const pompom = (f) => `<circle cx="120" cy="10" r="9" fill="${f}" stroke="${S}" stroke-width="3"/>`;
const hatStar = (t) => star(120, 46, 1.3, t);
const chevrons = (t) => `<g fill="none" stroke="${t}" stroke-width="3.5" stroke-linecap="round"><path d="M80 42 L120 32 L160 42"/><path d="M80 56 L120 46 L160 56"/></g>`;
const sunburst = (f) =>
  `<g stroke="${f}" stroke-width="3" stroke-linecap="round">` +
  [0, 30, 60, 90, 120, 150].map((a) => `<line x1="120" y1="46" x2="120" y2="30" transform="rotate(${a} 120 46)"/>`).join('') +
  `</g><circle cx="120" cy="46" r="6" fill="${f}" stroke="${S}" stroke-width="2"/>`;

// HAT — the shako (several colors) + a couple of none showing painted hair.
// Takes (bodyColor, trimColor).
const HAT = [
  () => '',
  () => '',
  // classic: gold band + top trim, gold star badge, a matching pompom
  (c, t) => gwrap(shakoBody(c) + shakoBand(t) + shakoTop(t)) + shakoPeak + hatStar(t) + pompom(c),
  // gold sunburst emblem, white plume-pompom
  (c, t) => gwrap(shakoBody(c) + shakoBand(t) + shakoTop(t)) + shakoPeak + sunburst(t) + pompom(WHITE),
  // gold chevrons + star, gold pompom
  (c, t) => gwrap(shakoBody(c) + shakoBand(t)) + shakoPeak + chevrons(t) + hatStar(t) + pompom(t),
  // double band + big star, matching pompom
  (c, t) => gwrap(shakoBody(c) + shakoBand(t) + `<rect x="52" y="66" width="136" height="5" fill="${t}"/>`) + shakoPeak + hatStar(t) + pompom(c),
  // jauntily tilted with star + pompom
  (c, t) => `<g transform="rotate(-4 120 60)">${gwrap(shakoBody(c) + shakoBand(t) + shakoTop(t)) + shakoPeak + hatStar(t) + pompom(c)}</g>`,
];

// HAIR — painted toy hair, shown only when there's no shako. Takes (c).
const HAIR = [
  // painted rounded cap of hair
  (c) => `<path d="M54 116 C54 72 84 46 120 46 C156 46 186 72 186 116 C186 100 174 90 156 92 C156 78 84 78 84 92 C66 90 54 100 54 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // painted center part
  (c) => `<path d="M56 114 C56 68 86 44 120 44 C154 44 184 68 184 114 C184 96 170 84 152 86 C150 74 126 72 121 82 L119 82 C114 72 90 74 88 86 C70 84 56 96 56 114 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 48 L120 80" stroke="${S}" stroke-width="2" opacity="0.5"/>`,
  // painted side curls (toy)
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="72" cy="86" r="16"/><circle cx="168" cy="86" r="16"/><path d="M56 112 C56 74 84 50 120 50 C156 50 184 74 184 112 C184 96 170 86 152 88 C152 72 88 72 88 88 C70 86 56 96 56 112 Z"/></g>`,
];

// BROWS — bushy white brows around y104. Takes (c). Always present.
const BROWS = [
  // thick flat
  (c) => `<path d="M82 104 h30" stroke="${c}" stroke-width="8" stroke-linecap="round"/><path d="M128 104 h30" stroke="${c}" stroke-width="8" stroke-linecap="round"/>`,
  // bushy arched
  (c) => `<path d="M82 106 q15 -9 30 -1" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"/><path d="M128 105 q15 -8 30 1" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"/>`,
  // stern angled V
  (c) => `<path d="M84 102 l28 7" stroke="${c}" stroke-width="8" stroke-linecap="round"/><path d="M156 102 l-28 7" stroke="${c}" stroke-width="8" stroke-linecap="round"/>`,
  // raised / surprised
  (c) => `<path d="M82 100 q15 -8 30 -2" fill="none" stroke="${c}" stroke-width="7.5" stroke-linecap="round"/><path d="M128 98 q15 -7 30 2" fill="none" stroke="${c}" stroke-width="7.5" stroke-linecap="round"/>`,
  // furrowed
  (c) => `<path d="M82 103 Q98 105 112 110" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"/><path d="M158 103 Q142 105 128 110" fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"/>`,
];

// MUSTACHE — the big curled white mustache (sits on the upper lip, above the
// jaw). Takes (c). A single none for a clean-shaven toy.
const MUSTACHE = [
  () => '',
  // handlebar with curled tips
  (c) => `<path d="M120 152 C108 143 92 145 86 156 Q99 163 111 157 Q117 154 120 155 Q123 154 129 157 Q141 163 154 156 C148 145 132 143 120 152 Z" fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="84" cy="150" r="6" fill="${c}" stroke="${S}" stroke-width="2.5"/><circle cx="156" cy="150" r="6" fill="${c}" stroke="${S}" stroke-width="2.5"/>`,
  // walrus (wide + droopy)
  (c) => `<path d="M120 152 C100 141 78 146 72 162 Q94 172 112 160 Q118 156 120 157 Q122 156 128 160 Q146 172 168 162 C162 146 140 141 120 152 Z" fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // waxed, sharply upturned
  (c) => `<path d="M94 154 Q120 145 146 154 M94 154 q-10 -1 -13 -11 M146 154 q10 -1 13 -11" fill="none" stroke="${S}" stroke-width="7" stroke-linecap="round"/><path d="M94 154 Q120 145 146 154 M94 154 q-10 -1 -13 -11 M146 154 q10 -1 13 -11" fill="none" stroke="${c}" stroke-width="4.5" stroke-linecap="round"/>`,
  // grand curled (spiral ends)
  (c) => `<path d="M120 150 C106 141 88 144 82 156 Q98 164 112 156 Q118 152 120 153 Q122 152 128 156 Q142 164 158 156 C152 144 134 141 120 150 Z" fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="80" cy="150" r="6.5" fill="${c}" stroke="${S}" stroke-width="2.5"/><circle cx="160" cy="150" r="6.5" fill="${c}" stroke="${S}" stroke-width="2.5"/>`,
  // imperial (extra wide, big curls)
  (c) => `<path d="M120 152 C98 140 74 145 68 161 Q92 172 112 159 Q118 155 120 156 Q122 155 128 159 Q148 172 172 161 C166 145 142 140 120 152 Z" fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="66" cy="152" r="7" fill="${c}" stroke="${S}" stroke-width="2.5"/><circle cx="174" cy="152" r="7" fill="${c}" stroke="${S}" stroke-width="2.5"/>`,
];

// EYES — avataaars-grade set. Classic painted blue toy eyes, hearts, dizzy,
// crying, wink, squint-happy, surprised, closed-content, side-glance + a
// festive star-struck theme.
const EYES = [
  // painted blue toy-soldier eyes
  () => eyeBlue(98) + eyeBlue(142),
  // hearts
  () => heart(98, 126, 1.25, '#e0426a') + heart(142, 126, 1.25, '#e0426a'),
  // dizzy X-X
  () => xeye(98) + xeye(142),
  // crying
  () => eyeO(98, 10) + eyeO(142, 10) + tear(92),
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeBlue(142),
  // squint-happy
  () => `<path d="M87 128 Q98 118 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 118 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised-wide
  () => `<circle cx="98" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="128" r="4.5" fill="${S}"/><circle cx="142" cy="126" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="128" r="4.5" fill="${S}"/>`,
  // closed-content
  () => `<path d="M88 124 q10 8 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 124 q10 8 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side-glance
  () => `<ellipse cx="98" cy="126" rx="12" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="126" r="4.5" fill="${S}"/><ellipse cx="142" cy="126" rx="12" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="126" r="4.5" fill="${S}"/>`,
  // star-struck (theme)
  () => star(98, 126, 1.2, '#f5c542') + star(142, 126, 1.2, '#f5c542'),
];

// NOSE — small painted noses around y144.
const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="4" fill="#c85a4a" stroke="${S}" stroke-width="2"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<ellipse cx="120" cy="144" rx="6" ry="5" fill="#d98a6a" stroke="${S}" stroke-width="2.5"/>`,
];

// Square-tooth rows for the lever-jaw.
const teethRow = (y, xs, w = 8, h = 8) =>
  `<g fill="#fff" stroke="${S}" stroke-width="1.5">` + xs.map((x) => `<rect x="${x}" y="${y}" width="${w}" height="${h}"/>`).join('') + `</g>`;

// MOUTH — the signature lever-jaw crack (with a nut!) leads the avataaars-grade
// set. Takes (skin) for the puffed-cheek nut-cracking variant; the rest ignore.
const MOUTH = [
  // lever-jaw crack grin cracking a nut (signature)
  () => `<path d="M96 152 h48 v7 h-48 Z" fill="#7a1e2a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M98 159 L142 159 L140 188 Q140 193 135 193 L105 193 Q100 193 100 188 Z" fill="#6f1a26" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    teethRow(159, [101, 111, 121, 131]) + teethRow(184, [106, 116, 126]) +
    `<circle cx="120" cy="174" r="6.5" fill="#b07a2e" stroke="${S}" stroke-width="2.5"/><path d="M120 168 v13" stroke="${S}" stroke-width="1.6"/>`,
  // lever-jaw wide open crack (big square-tooth grin)
  () => `<path d="M94 150 h52 v8 h-52 Z" fill="#7a1e2a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M96 158 L144 158 L142 192 Q142 197 137 197 L103 197 Q98 197 98 192 Z" fill="#6f1a26" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    teethRow(158, [100, 110, 120, 130, 140], 8, 9) + teethRow(187, [104, 114, 124, 134]),
  // painted closed smile
  () => `<path d="M104 164 Q120 178 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M108 166 Q120 174 132 166" fill="none" stroke="#c8506a" stroke-width="2.5" stroke-linecap="round"/>`,
  // big laugh
  () => `<path d="M102 160 Q120 166 138 160 Q136 184 120 186 Q104 184 102 160 Z" fill="#7a1e2a" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 161 h32" stroke="#fff" stroke-width="4"/>`,
  // serious flat line
  () => `<path d="M104 168 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sad frown
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // grimace (teeth grid)
  () => `<rect x="96" y="157" width="48" height="20" rx="6" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  // scream
  () => `<path d="M102 154 Q120 146 138 154 Q144 180 120 192 Q96 180 102 154 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 176 132 184 Q120 190 108 184 Z" fill="#e5738a"/>`,
  // tongue-out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="122" cy="173" rx="7" ry="8" fill="#e5738a" stroke="${S}" stroke-width="3"/>`,
  // vomit — too much figgy pudding (cartoonish stream over the chin)
  () => `<ellipse cx="120" cy="162" rx="12" ry="7.5" fill="#5a1d24" stroke="${S}" stroke-width="3.5"/><path d="M109 164 Q120 171 131 164 L129 199 Q120 206 111 199 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="112" cy="207" r="3.5" fill="#a8e05f" stroke="${S}" stroke-width="2"/><circle cx="127" cy="205" r="3" fill="#a8e05f" stroke="${S}" stroke-width="2"/>`,
  // eating / cracking a nut (puffed cheeks — takes skin)
  (c) => `<circle cx="96" cy="161" r="12" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="144" cy="161" r="12" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 166 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="120" cy="176" r="5" fill="#b07a2e" stroke="${S}" stroke-width="2"/>`,
  // disbelief wavy
  () => `<path d="M103 168 q5.5 -6 11 0 q5.5 6 11 0 q5.5 -6 11 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // stern painted line
  () => `<path d="M108 167 q12 3 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M112 163 h16" stroke="#c8506a" stroke-width="2.5" stroke-linecap="round"/>`,
];

// CHEEKS — bold round painted cheeks. Always present (the toy-soldier signature).
const CHEEKS = [
  () => `<circle cx="82" cy="150" r="12" fill="#e0575f" opacity="0.8"/><circle cx="158" cy="150" r="12" fill="#e0575f" opacity="0.8"/>`,
  () => `<circle cx="82" cy="150" r="12" fill="#e0575f" opacity="0.8"/><circle cx="158" cy="150" r="12" fill="#e0575f" opacity="0.8"/><circle cx="78" cy="146" r="3" fill="#fff" opacity="0.7"/><circle cx="154" cy="146" r="3" fill="#fff" opacity="0.7"/>`,
  () => `<circle cx="82" cy="150" r="10" fill="#d94f57" opacity="0.85" stroke="${S}" stroke-width="1.5"/><circle cx="158" cy="150" r="10" fill="#d94f57" opacity="0.85" stroke="${S}" stroke-width="1.5"/>`,
];

// COLLAR — the military coat: stand collar, gold epaulettes, buttons + braiding.
const coat = (c) => `<path d="M52 240 Q56 206 92 200 L148 200 Q184 206 188 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const standCollar = (c) => `<path d="M92 200 Q120 214 148 200 L150 210 Q120 224 90 210 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const buttons = (n) => `<g fill="${GOLD}" stroke="${S}" stroke-width="1.5">` + Array.from({ length: n }, (_, i) => `<circle cx="120" cy="${216 + i * 10}" r="3.5"/>`).join('') + `</g>`;
const epaulettes =
  `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><ellipse cx="74" cy="210" rx="16" ry="7" fill="${GOLD}"/><ellipse cx="166" cy="210" rx="16" ry="7" fill="${GOLD}"/></g>` +
  `<g fill="none" stroke="#b8860b" stroke-width="2" stroke-linecap="round"><path d="M62 213 l-2 10 M70 214 v10 M78 214 v10"/><path d="M178 213 l2 10 M170 214 v10 M162 214 v10"/></g>`;
const frogging =
  `<g fill="none" stroke="${GOLD}" stroke-width="3"><path d="M100 214 h40 M98 224 h44 M96 234 h48"/></g>` +
  `<g fill="${GOLD}" stroke="${S}" stroke-width="1.2"><circle cx="100" cy="214" r="2.6"/><circle cx="140" cy="214" r="2.6"/><circle cx="98" cy="224" r="2.6"/><circle cx="142" cy="224" r="2.6"/><circle cx="96" cy="234" r="2.6"/><circle cx="144" cy="234" r="2.6"/></g>`;
const crossbelt = `<path d="M96 202 L150 240 L136 240 L86 210 Z" fill="#fff" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;
const COLLAR = [
  // red coat: stand collar, epaulettes, buttons
  () => coat('#b3202f') + standCollar('#8f1420') + epaulettes + buttons(3),
  // blue coat: gold frogging + epaulettes
  () => coat('#1e2a5a') + standCollar('#141c3a') + epaulettes + frogging,
  // green coat: frogging + buttons
  () => coat('#14532d') + standCollar('#0e3a20') + frogging + buttons(3),
  // red coat: white cross-belt, epaulettes, buttons
  () => coat('#a11d33') + crossbelt + epaulettes + buttons(3),
  // dark coat: gold frogging + epaulettes
  () => coat('#232a4d') + standCollar('#161c36') + epaulettes + frogging,
];

// ACCESSORY — festive props by the shoulders. Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  // a nut to crack
  () => `<g transform="translate(44 210)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><ellipse cx="0" cy="0" rx="14" ry="16" fill="#c68a3c"/><path d="M0 -16 Q6 -22 0 -26 Q-6 -22 0 -16 Z" fill="#8a5a24"/><path d="M-10 2 Q0 8 10 2" fill="none" stroke-width="2"/><path d="M0 -12 V12" fill="none" stroke-width="1.6"/></g>`,
  // a toy sword
  () => `<g transform="translate(198 196) rotate(30)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-3" y="-40" width="6" height="52" fill="#cdd3da"/><rect x="-12" y="10" width="24" height="6" rx="2" fill="${GOLD}"/><rect x="-3" y="14" width="6" height="14" rx="2" fill="#8a5a2a"/><circle cx="0" cy="30" r="4" fill="${GOLD}"/></g>`,
  // a little drum with sticks
  () => `<g transform="translate(46 214)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-20" y="-12" width="40" height="26" rx="3" fill="#c0392b"/><ellipse cx="0" cy="-12" rx="20" ry="6" fill="#e7eef5"/><path d="M-20 -12 L0 2 L20 -12 M-20 14 L0 0 L20 14" fill="none" stroke="${GOLD}" stroke-width="2.5"/></g><g stroke="${S}" stroke-width="2.5" stroke-linecap="round"><path d="M30 190 l-14 20 M40 196 l-16 18" stroke="#8a5a2a"/></g>`,
  // a candy cane
  () => `<g transform="translate(198 206) rotate(12)" stroke-linecap="round"><path d="M0 24 L0 -10 Q0 -22 12 -22 Q24 -22 24 -10" fill="none" stroke="${S}" stroke-width="12"/><path d="M0 24 L0 -10 Q0 -22 12 -22 Q24 -22 24 -10" fill="none" stroke="#fff" stroke-width="8"/><path d="M0 24 L0 -10 Q0 -22 12 -22 Q24 -22 24 -10" fill="none" stroke="#e23b3b" stroke-width="8" stroke-dasharray="7 7"/></g>`,
  // a gift box
  () => `<g transform="translate(46 212)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-18" y="-8" width="36" height="24" fill="#1e8f4a"/><rect x="-20" y="-16" width="40" height="10" fill="#166534"/><path d="M0 -16 V16" stroke="${GOLD}" stroke-width="4"/><path d="M-8 -20 Q0 -28 0 -16 Q0 -28 8 -20 Z" fill="${GOLD}"/></g>`,
];

// BACKDROP — festive dressing over the flat background. Mostly none.
const BACKDROP = [
  () => '',
  () => '',
  // falling snow
  () => `<g fill="#ffffff" opacity="0.85">${[[30, 40], [70, 26], [110, 50], [150, 30], [190, 44], [210, 80], [46, 96], [176, 100], [24, 150], [214, 140]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3"/>`).join('')}</g>`,
  // twinkling sparkles
  () => spark(40, 44, 1, '#fff', '0.8') + spark(200, 36, 0.9, '#fff', '0.75') + spark(210, 90, 0.7, '#ffe9a8', '0.8') + spark(30, 100, 0.7, '#ffe9a8', '0.75'),
  // gold stars in the corners
  () => star(206, 40, 1.5, '#f5c542') + star(34, 44, 1.1, '#e8b04a') + star(215, 86, 0.7, '#f5c542'),
];

const CATS = { bg: BG, backdrop: BACKDROP, skin: SKIN, hairColor: HAIRC, hatColor: HATC, trimColor: TRIMC, hat: HAT, hair: HAIR, cheeks: CHEEKS, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, mustache: MUSTACHE, collar: COLLAR, accessory: ACCESSORY };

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
  const trimc = p('trimColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // The shako hides the painted hair so a couple of none show it instead.
  const hatFrag = p('hat')(hatc, trimc);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('backdrop')(),
    neck(skin),
    ears(skin),
    head(skin),
    p('collar')(),
    p('cheeks')(),
    p('brows')(WHITE),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    p('mustache')(WHITE),
    hatFrag ? '' : p('hair')(hairc),
    hatFrag,
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
