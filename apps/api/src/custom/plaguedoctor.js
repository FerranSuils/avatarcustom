/*!
 * "plaguedoctor" — seed-composed 2D avatar style. Medieval plague doctors: the
 * iconic long leather BEAK MASK with round glass GOGGLE eyes, worn under a wide-
 * brim HAT (or a hood), over a dark waxed-robe collar with a leather buckle.
 * Every part is authored on the shared template (viewBox 0 0 240 240, face at
 * cx=120) so any hat + beak + goggle + collar lines up.
 *
 * TWO MODES (like doctor.js's mask logic): ~3/4 of seeds are MASKED — the beak
 * covers the nose+mouth (both suppressed) and the expression shines through the
 * goggle lenses (full EYES set). ~1/4 of seeds are MASK-OFF — no beak/goggles,
 * revealing a gaunt human face with the full MOUTH expression set (hat still on).
 * The BEAK_ON parallel array drives the decision. Add entries for variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('plaguedoctor');
const S = '#241a12';
const W = 4;
const BRASS = '#b0863a';

// Gaunt, ashen complexions (shown mask-off; also the hands/ears).
const SKIN = ['#e6c7a6', '#dab68f', '#caa079', '#e8d2b8', '#c99a72', '#b0825a', '#9c6b45', '#815334', '#d9b9a0', '#a67c52'];
// Beak-mask leather / bone / brass tones.
const MASKC = ['#7a5230', '#8a5a34', '#5c3f26', '#33261a', '#221a12', '#c9bd97', '#e0d6b8', '#b0863a', '#3a2f22'];
// Hat fabric (waxed black / dark brown / charcoal).
const HATC = ['#1a1712', '#241f18', '#14140f', '#2a2320', '#30281f', '#1c1a22'];
// Waxed-robe cloth.
const ROBEC = ['#241d16', '#1a1a1e', '#2b2018', '#20261f', '#2e2432'];
// Moody backdrops: plague grey, candlelit brown, bone fog, deep green, midnight…
const BG = ['#5b5f63', '#6a5a42', '#c7c1b4', '#2f3b32', '#161a26', '#3a3540', '#4a4038', '#22303a', '#544a58', '#3c4a3f', '#71614a', '#2a2a30'];

const gw = (inner) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${inner}</g>`;

const neck = (skin) =>
  `<path d="M104 196 L104 214 Q120 222 136 214 L136 196 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// ---- Shared expression building blocks (eye anchors cx 98/142, cy 126). ----
const eyeO = (cx, r = 10) =>
  `<circle cx="${cx}" cy="126" r="${r}" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx + 1}" cy="127" r="${Math.max(4, r * 0.5)}" fill="${S}"/>` +
  `<circle cx="${cx - 2}" cy="123" r="1.8" fill="#fff"/>`;
const heart = (cx, cy) =>
  `<path d="M${cx} ${cy + 9} C${cx - 11} ${cy + 1} ${cx - 10} ${cy - 9} ${cx - 4.5} ${cy - 9} ` +
  `C${cx - 2} ${cy - 9} ${cx - 0.5} ${cy - 7} ${cx} ${cy - 4.5} C${cx + 0.5} ${cy - 7} ${cx + 2} ${cy - 9} ${cx + 4.5} ${cy - 9} ` +
  `C${cx + 10} ${cy - 9} ${cx + 11} ${cy + 1} ${cx} ${cy + 9} Z" fill="#e8476b" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const xeye = (cx, cy) =>
  `<path d="M${cx - 8} ${cy - 8} L${cx + 8} ${cy + 8} M${cx + 8} ${cy - 8} L${cx - 8} ${cy + 8}" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`;
const tear = (cx) =>
  `<path d="M${cx} 140 C${cx - 4} 150 ${cx - 4} 156 ${cx} 158 C${cx + 4} 156 ${cx + 4} 150 ${cx} 140 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;

// EYES — avataaars-grade set (10). Read through the goggles when masked, on the
// gaunt face when mask-off. Equally weighted.
const EYES = [
  // round open
  () => eyeO(98) + eyeO(142),
  // hearts — the doctor loves a good miasma
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X — one whiff too many
  () => xeye(98, 126) + xeye(142, 126),
  // crying
  () => eyeO(98) + eyeO(142) + tear(92) + tear(148),
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142),
  // squint-happy closed
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  () => eyeO(98, 14) + eyeO(142, 14),
  // closed content arcs
  () => `<path d="M88 123 Q98 132 108 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 123 Q142 132 152 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side glance
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="5" fill="${S}"/>`,
  // plague-weary — half-lidded with under-eye bags (theme)
  () => `<path d="M86 124 q12 6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M88 133 q10 4 20 0" fill="none" stroke="${S}" stroke-width="2" opacity="0.5" stroke-linecap="round"/><path d="M130 124 q12 6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 133 q10 4 20 0" fill="none" stroke="${S}" stroke-width="2" opacity="0.5" stroke-linecap="round"/>`,
];

const BROWS = [
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // worried
  () => `<path d="M86 104 q12 6 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 106 q12 -4 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // angled
  () => `<path d="M88 103 l22 4" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 107 l22 -4" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // raised / surprised
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thick and bold
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

// Gaunt noses (shown mask-off).
const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M116 130 L114 148 q6 5 12 0 L124 130" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>`,
];

// MOUTH — full avataaars-grade set (12), shown mask-off. Index 5 is vomit,
// index 6 is scream, index 7 eating (takes skin). The rest ignore the argument.
const MOUTH = [
  // smile
  () => `<path d="M104 163 Q120 179 136 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big toothy grin
  () => `<path d="M100 162 Q120 184 140 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 162 h40" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M112 163 v8 M120 163 v10 M128 163 v8" stroke="${S}" stroke-width="1.5"/>`,
  // open laugh
  () => `<path d="M100 160 Q120 166 140 160 Q138 186 120 188 Q102 186 100 160 Z" fill="#7a2233" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#fff"/>`,
  // grimace grid
  () => `<rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // vomit (index 5)
  () => `<path d="M103 158 Q120 150 137 158 Q137 172 120 176 Q103 172 103 158 Z" fill="#5a1f2a" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M109 165 C106 178 105 190 108 199 Q120 207 132 199 C135 190 134 178 131 165 Q120 172 109 165 Z" fill="#7fa04a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="186" rx="2.6" ry="3.4" fill="#5f7a34"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#5f7a34"/>` +
    `<circle cx="107" cy="205" r="3" fill="#7fa04a" stroke="${S}" stroke-width="2"/><circle cx="133" cy="203" r="2.6" fill="#7fa04a" stroke="${S}" stroke-width="2"/>`,
  // scream (index 6)
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#3a1018" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 174 132 184 Q120 190 108 184 Z" fill="#c26178"/>`,
  // eating / chewing — puffed cheeks (takes skin, index 7)
  (c) => `<circle cx="95" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="145" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sad frown
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M104 167 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy line
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // hollow cough (theme) — pained gasp with tension creases
  () => `<ellipse cx="120" cy="170" rx="9" ry="7" fill="#5a2233" stroke="${S}" stroke-width="4"/><path d="M104 162 q4 -6 9 -3 M136 162 q-4 -6 -9 -3" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
];

// ---- Goggles (round glass lenses framing the eyes; drawn only when masked).
// `rim` is the frame colour, `tint` the faint glass fill (eye reads through). ----
const gogglePair = (rim, tint, extra = '') => {
  const one = (cx) =>
    `<circle cx="${cx}" cy="126" r="16" fill="${tint}" opacity="0.16"/>` +
    `<circle cx="${cx}" cy="126" r="16" fill="none" stroke="${rim}" stroke-width="4"/>` +
    `<circle cx="${cx}" cy="126" r="16.5" fill="none" stroke="${S}" stroke-width="2"/>` +
    extra(cx);
  return one(98) + one(142) +
    `<path d="M114 126 h12" stroke="${rim}" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M82 121 q-9 -3 -16 -12" fill="none" stroke="${rim}" stroke-width="4" stroke-linecap="round"/>` +
    `<path d="M158 121 q9 -3 16 -12" fill="none" stroke="${rim}" stroke-width="4" stroke-linecap="round"/>`;
};
const GOGGLE = [
  // brass with rivets
  () => gogglePair(BRASS, '#bfe0ef', (cx) => `<g fill="${BRASS}">${[0, 90, 180, 270].map((a) => `<circle cx="${cx + 13 * Math.cos(a * Math.PI / 180)}" cy="${126 + 13 * Math.sin(a * Math.PI / 180)}" r="1.6"/>`).join('')}</g>`),
  // riveted steel
  () => gogglePair('#9aa4ac', '#cfe6f0', () => ''),
  // thick dark leather rim
  () => gogglePair('#3a2a1a', '#dcdcd2', () => ''),
  // cracked tinted glass
  () => gogglePair(BRASS, '#9ec6d6', (cx) => cx < 120 ? `<path d="M90 118 L98 128 L94 136 M98 128 L108 124" fill="none" stroke="#ffffff" stroke-width="1" opacity="0.5"/>` : ''),
];

// ---- BEAK mask (leather cone over nose+mouth, tapering to a long tip with
// breathing holes + stitching). Takes the mask colour. Drawn only when masked.
// BEAK_ON marks which entries actually mask; the empties are the "mask-off"
// reveals (~1/4 of seeds). ----
const beakDetail =
  `<path d="M120 150 L120 190" stroke="#00000030" stroke-width="2"/>` +
  `<circle cx="115" cy="182" r="2.4" fill="#000000" opacity="0.32" stroke="#ffffff" stroke-width="0.8" stroke-opacity="0.3"/>` +
  `<circle cx="124" cy="178" r="2.4" fill="#000000" opacity="0.32" stroke="#ffffff" stroke-width="0.8" stroke-opacity="0.3"/>` +
  `<path d="M104 150 h32 M102 160 h36" stroke="#00000026" stroke-width="1.5"/>`;
const herbs =
  `<g transform="translate(120 196)"><g stroke="#4f6a2e" stroke-width="2.5" stroke-linecap="round" fill="none"><path d="M-4 0 C-10 10 -12 18 -10 26"/><path d="M0 0 C0 12 0 20 2 28"/><path d="M4 0 C10 10 12 18 10 26"/></g><g fill="#6f9a3e" stroke="${S}" stroke-width="1"><ellipse cx="-11" cy="24" rx="3.5" ry="5" transform="rotate(20 -11 24)"/><ellipse cx="2" cy="27" rx="3.5" ry="5"/><ellipse cx="11" cy="24" rx="3.5" ry="5" transform="rotate(-20 11 24)"/></g><rect x="-6" y="-2" width="12" height="6" rx="2" fill="#8a5a34" stroke="${S}" stroke-width="1.5"/></g>`;
const BEAK = [
  // mask off (gaunt face shows)
  () => '',
  () => '',
  // classic long curved beak
  (c) => gw(`<path d="M100 144 Q120 128 140 144 Q150 158 145 172 L130 196 Q120 204 110 196 L95 172 Q90 158 100 144 Z" fill="${c}"/>`) + beakDetail,
  // short hooked beak
  (c) => gw(`<path d="M100 144 Q120 130 140 144 Q148 156 144 168 L134 186 Q126 194 118 188 Q112 182 108 172 L96 166 Q92 154 100 144 Z" fill="${c}"/>`) + beakDetail,
  // wide bulbous beak
  (c) => gw(`<path d="M96 144 Q120 128 144 144 Q156 160 150 178 L132 200 Q120 208 108 200 L90 178 Q84 160 96 144 Z" fill="${c}"/>`) + beakDetail,
  // straight tapered beak
  (c) => gw(`<path d="M102 144 Q120 132 138 144 L134 168 L126 198 Q120 204 114 198 L106 168 Z" fill="${c}"/>`) + beakDetail,
  // ridged / stitched beak
  (c) => gw(`<path d="M100 144 Q120 128 140 144 Q150 158 145 172 L130 196 Q120 204 110 196 L95 172 Q90 158 100 144 Z" fill="${c}"/>`) +
    `<path d="M100 154 h40 M99 164 h42 M101 174 h38" stroke="#00000030" stroke-width="2"/>` + beakDetail,
  // beak stuffed with a herb bundle at the tip
  (c) => gw(`<path d="M100 144 Q120 128 140 144 Q150 158 145 172 L130 194 Q120 202 110 194 L95 172 Q90 158 100 144 Z" fill="${c}"/>`) + beakDetail + herbs,
];
const BEAK_ON = [false, false, true, true, true, true, true, true];

// ---- HAT — a SINGLE wide silhouette covering the head dome (crown base as
// wide as the head at the meet line), per the shared hat rule. Wide-brim and
// hooded variants; every seed is hatted so no crown hair is needed. `c` fabric,
// `a` accent (brass band/buckle). ----
const brim = (c) => `<path d="M26 98 Q120 74 214 98 Q120 122 26 98 Z" fill="${c}"/>`;
const crownDome = (c, top = 24) => `<path d="M56 96 C54 ${top + 18} 88 ${top} 120 ${top} C152 ${top} 186 ${top + 18} 184 96 Z" fill="${c}"/>`;
const hoodFrame = (c, drape = '') =>
  `<path fill-rule="evenodd" d="M120 16 C68 16 42 56 40 108 C38 150 40 210 40 240 L200 240 C200 210 202 150 200 108 C198 56 172 16 120 16 Z M120 100 C88 100 68 116 66 150 C64 188 66 226 68 240 L172 240 C174 226 176 188 174 150 C172 116 152 100 120 100 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>${drape}`;
const HAT = [
  // classic wide-brim
  (c) => gw(brim(c) + crownDome(c)),
  // wide-brim with a brass buckle band
  (c, a) => gw(brim(c) + crownDome(c)) +
    `<rect x="56" y="80" width="128" height="16" fill="#00000033"/>` +
    `<rect x="110" y="78" width="20" height="20" rx="2" fill="${a}" stroke="${S}" stroke-width="2.5"/><rect x="117" y="78" width="6" height="20" fill="#8a6a2e"/>`,
  // tall-crown wide-brim (capotain)
  (c) => gw(brim(c) + crownDome(c, 12)),
  // floppy weathered wide-brim (drooping right side)
  (c) => gw(`<path d="M24 96 Q120 72 210 106 Q120 128 30 100 Z" fill="${c}"/>` + crownDome(c)) +
    `<path d="M150 100 Q180 108 206 106" fill="none" stroke="#00000030" stroke-width="2"/>`,
  // peaked hood
  (c) => hoodFrame(c),
  // draped hooded cowl
  (c) => hoodFrame(c, `<path d="M70 60 Q58 150 70 236" fill="none" stroke="#00000033" stroke-width="2.5"/><path d="M170 60 Q182 150 170 236" fill="none" stroke="#00000033" stroke-width="2.5"/>`),
];

// ---- Waxed-robe collar with a leather buckle (signature; always present).
// `c` robe cloth. ----
const buckle = (x, y) => `<rect x="${x - 7}" y="${y - 6}" width="14" height="12" rx="2" fill="${BRASS}" stroke="${S}" stroke-width="2"/><rect x="${x - 2}" y="${y - 6}" width="4" height="12" fill="#8a6a2e"/>`;
const strap = (x1, x2, y) => `<path d="M${x1} ${y - 5} L${x2} ${y + 3} L${x2} ${y + 11} L${x1} ${y + 3} Z" fill="#3a2a1a" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`;
const shoulders = (c) => `<path d="M36 240 L42 208 C82 226 158 226 198 208 L204 240 Z" fill="${c}"/>`;
const ROBE = [
  // high buckled collar
  (c) => gw(shoulders(c) + `<path d="M90 214 Q120 202 150 214 L152 230 Q120 220 88 230 Z" fill="${c}"/>`) +
    `<rect x="98" y="220" width="44" height="9" rx="2" fill="#3a2a1a" stroke="${S}" stroke-width="2"/>` + buckle(120, 224),
  // layered cape with a throat clasp
  (c) => gw(shoulders(c)) + `<path d="M64 210 Q120 232 176 210 L182 226 Q120 250 58 226 Z" fill="#00000030"/>` +
    `<circle cx="120" cy="212" r="6" fill="${BRASS}" stroke="${S}" stroke-width="2"/>`,
  // crossed straps with two buckles
  (c) => gw(shoulders(c)) + strap(96, 138, 222) + strap(144, 102, 222) + buckle(104, 224) + buckle(136, 224),
  // soft cowl fold
  (c) => gw(shoulders(c) + `<path d="M80 212 Q120 226 160 212 L164 224 Q120 240 76 224 Z" fill="${c}"/>`) +
    `<path d="M84 216 Q120 228 156 216" fill="none" stroke="#00000030" stroke-width="2.5"/>` + buckle(120, 222),
  // plain waxed collar, single buckle
  (c) => gw(shoulders(c)) + `<rect x="100" y="216" width="40" height="8" rx="2" fill="#3a2a1a" stroke="${S}" stroke-width="2"/>` + buckle(120, 220),
];

// ---- Held / worn props (front). Mostly none. ----
const HELD = [
  () => '',
  () => '',
  // a long cane / pointer over the left shoulder
  () => `<path d="M46 236 L72 148" stroke="#3a2a1a" stroke-width="6" stroke-linecap="round"/><circle cx="73" cy="146" r="7" fill="${BRASS}" stroke="${S}" stroke-width="2.5"/>`,
  // a lantern hung at the lower right
  () => `<g transform="translate(198 196)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M0 -22 q-8 2 0 8" fill="none"/><rect x="-11" y="-14" width="22" height="30" rx="3" fill="#3a2f22"/><rect x="-8" y="-10" width="16" height="22" rx="2" fill="#ffd27a"/><path d="M-8 -10 h16 M-8 12 h16" stroke="#3a2f22" stroke-width="2"/><circle cx="0" cy="1" r="4" fill="#ffb648"/></g>`,
  // a corked potion vial, lower left
  () => `<g transform="translate(52 200)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><rect x="-5" y="-16" width="10" height="6" rx="2" fill="#7a5230"/><path d="M-7 -10 L-7 12 Q0 20 7 12 L7 -10 Z" fill="#6fae7a"/><path d="M-7 2 Q0 8 7 2 L7 12 Q0 20 -7 12 Z" fill="#3f7a52"/></g>`,
  // a small herb pouch by the shoulder
  () => `<g transform="translate(50 206)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M-12 0 Q-14 20 0 24 Q14 20 12 0 Q0 -6 -12 0 Z" fill="#8a6a44"/><path d="M-10 0 Q0 -4 10 0" fill="none" stroke="#3a2a1a" stroke-width="2"/></g>`,
];

// ---- Topper perched on the hat (front). Mostly none. ----
const TOPPER = [
  () => '',
  () => '',
  () => '',
  // a raven perched on the brim
  () => `<g transform="translate(158 46)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M-16 8 Q-20 -6 -6 -9 Q4 -16 12 -6 Q22 -4 16 6 Q4 14 -16 8 Z" fill="#15150f"/><circle cx="10" cy="-9" r="6.5" fill="#15150f"/><path d="M15 -10 l9 1 l-8 4 Z" fill="#4a3524"/><circle cx="11" cy="-10" r="1.5" fill="#e0a000"/><path d="M-16 8 l-9 4 l7 3 Z" fill="#1c1c14"/></g>`,
];

// ---- Faint atmosphere behind the figure. Mostly none. ----
const BACKDROP = [
  () => '',
  () => '',
  // drifting fog
  () => `<g fill="#ffffff" opacity="0.1"><ellipse cx="70" cy="150" rx="70" ry="20"/><ellipse cx="180" cy="186" rx="70" ry="18"/><ellipse cx="120" cy="210" rx="90" ry="22"/></g>`,
  // candlelight glow
  () => `<g><circle cx="120" cy="150" r="120" fill="#ffcf7a" opacity="0.08"/><circle cx="120" cy="150" r="80" fill="#ffcf7a" opacity="0.08"/></g>`,
  // pale moon, upper left
  () => `<circle cx="42" cy="40" r="22" fill="#e8e6d8" opacity="0.35"/><circle cx="50" cy="34" r="18" fill="#e8e6d8" opacity="0.2"/>`,
];

const CATS = {
  bg: BG,
  skin: SKIN,
  maskColor: MASKC,
  hatColor: HATC,
  robeColor: ROBEC,
  backdrop: BACKDROP,
  robe: ROBE,
  brows: BROWS,
  eyes: EYES,
  goggle: GOGGLE,
  nose: NOSE,
  mouth: MOUTH,
  beak: BEAK,
  hat: HAT,
  held: HELD,
  topper: TOPPER,
};

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const maskC = p('maskColor');
  const hatC = p('hatColor');
  const robeC = p('robeColor');
  const bg = normColor(options.backgroundColor) || p('bg');

  const bi = idx(seed, 'beak', BEAK.length);
  const masked = BEAK_ON[bi];

  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('backdrop')(),
    neck(skin),
    p('robe')(robeC),
    ears(skin),
    head(skin),
    p('brows')(),
    p('eyes')(),
    // masked: goggles frame the eyes and the beak covers (suppresses) nose+mouth.
    // mask-off: no goggles/beak, the gaunt human nose + full mouth expression show.
    masked ? p('goggle')() : '',
    masked ? '' : p('nose')(),
    masked ? '' : p('mouth')(skin),
    masked ? BEAK[bi](maskC) : '',
    p('hat')(hatC, BRASS),
    p('held')(),
    p('topper')(),
  ];
  return svgDoc(options.size, layers);
}
