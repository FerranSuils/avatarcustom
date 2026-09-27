/*!
 * "furry" — seed-composed 2D avatar style. Flat, bold-outline animal faces.
 * All parts authored on one template (viewBox 0 0 240 240, face at cx=120)
 * so every combination fits. The head oval (y44–206) is the fur-colored face;
 * ears sit on top and are the main variety. Add entries to any array to add more.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('furry');
const S = '#2b2320';
const W = 4;

// Fur (skin) palette + secondary/marking accent palette + background palette.
const FUR = ['#e8863b', '#8a94a0', '#8a5a3c', '#f3e2c7', '#f7f4ee', '#3a3a3a', '#d2a679', '#f4b8c8', '#7d93a8', '#e8c66a', '#cdb4db', '#b8c4cf'];
const MARK = ['#f7f4ee', '#5c3a21', '#2e2e2e', '#f3e2c7', '#f4b8c8', '#9aa4b0', '#c98a5a', '#b5502f'];
const BG = ['#eef1f6', '#dbeafe', '#dcfce7', '#fee2e2', '#fef9c3', '#f3e8ff', '#ffedd5', '#e2e8f0', '#fce7f3', '#e0e7ff', '#ccfbf1'];

// The fur-colored head (animal face). Drawn first; ears layer on top.
const head = (fur) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${fur}" stroke="${S}" stroke-width="${W}"/>`;

// EARS — main variety, sits on top of the head. Takes (fur, mark) for inner-ear accent.
const EARS = [
  // none
  () => '',
  // cat — pointy triangles
  (fur, mark) =>
    `<path d="M58 72 L74 22 L104 60 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M182 72 L166 22 L136 60 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M70 62 L78 38 L94 56 Z" fill="${mark}"/>` +
    `<path d="M170 62 L162 38 L146 56 Z" fill="${mark}"/>`,
  // dog — floppy ears down the sides
  (fur, mark) =>
    `<path d="M74 54 C44 56 34 104 44 132 C50 146 72 146 78 126 C82 106 88 66 74 54 Z" fill="${fur}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M166 54 C196 56 206 104 196 132 C190 146 168 146 162 126 C158 106 152 66 166 54 Z" fill="${fur}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M70 72 C58 82 58 108 66 122 C71 128 75 118 74 106 C73 92 76 76 70 72 Z" fill="${mark}" opacity="0.55"/>` +
    `<path d="M170 72 C182 82 182 108 174 122 C169 128 165 118 166 106 C167 92 164 76 170 72 Z" fill="${mark}" opacity="0.55"/>`,
  // fox — tall pointed ears with dark tips
  (fur, mark) =>
    `<path d="M54 74 L60 14 L96 60 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M186 74 L180 14 L144 60 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M60 16 L57 40 L74 34 Z" fill="${S}" stroke-linejoin="round"/>` +
    `<path d="M180 16 L183 40 L166 34 Z" fill="${S}" stroke-linejoin="round"/>`,
  // bunny — long upright ears
  (fur, mark) =>
    `<g stroke="${S}" stroke-width="${W}">` +
    `<ellipse cx="92" cy="50" rx="13" ry="40" fill="${fur}" transform="rotate(-10 92 50)"/>` +
    `<ellipse cx="148" cy="50" rx="13" ry="40" fill="${fur}" transform="rotate(10 148 50)"/>` +
    `</g>` +
    `<ellipse cx="92" cy="52" rx="6" ry="30" fill="${mark}" opacity="0.6" transform="rotate(-10 92 52)"/>` +
    `<ellipse cx="148" cy="52" rx="6" ry="30" fill="${mark}" opacity="0.6" transform="rotate(10 148 52)"/>`,
  // bear — round ears
  (fur, mark) =>
    `<circle cx="66" cy="52" r="24" fill="${fur}" stroke="${S}" stroke-width="${W}"/>` +
    `<circle cx="174" cy="52" r="24" fill="${fur}" stroke="${S}" stroke-width="${W}"/>` +
    `<circle cx="66" cy="54" r="12" fill="${mark}" opacity="0.6"/>` +
    `<circle cx="174" cy="54" r="12" fill="${mark}" opacity="0.6"/>`,
  // wolf — broad upright pointed ears
  (fur, mark) =>
    `<path d="M54 74 L66 18 L104 62 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M186 74 L174 18 L136 62 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M66 62 L72 34 L92 58 Z" fill="${mark}"/>` +
    `<path d="M174 62 L168 34 L148 58 Z" fill="${mark}"/>`,
  // deer — pointed oval ears with little antlers
  (fur, mark) =>
    `<path d="M92 40 C86 22 78 14 70 10 M80 24 L70 16 M84 30 L74 30" fill="none" stroke="#7a5a34" stroke-width="4" stroke-linecap="round"/>` +
    `<path d="M148 40 C154 22 162 14 170 10 M160 24 L170 16 M156 30 L166 30" fill="none" stroke="#7a5a34" stroke-width="4" stroke-linecap="round"/>` +
    `<ellipse cx="78" cy="54" rx="12" ry="24" fill="${fur}" stroke="${S}" stroke-width="${W}" transform="rotate(-28 78 54)"/>` +
    `<ellipse cx="162" cy="54" rx="12" ry="24" fill="${fur}" stroke="${S}" stroke-width="${W}" transform="rotate(28 162 54)"/>` +
    `<ellipse cx="78" cy="54" rx="6" ry="14" fill="${mark}" opacity="0.6" transform="rotate(-28 78 54)"/>` +
    `<ellipse cx="162" cy="54" rx="6" ry="14" fill="${mark}" opacity="0.6" transform="rotate(28 162 54)"/>`,
  // bat — big swept triangular ears
  (fur, mark) =>
    `<path d="M64 70 L40 20 L108 54 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M176 70 L200 20 L132 54 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M66 60 L52 33 L92 52 Z" fill="${mark}" opacity="0.6"/>` +
    `<path d="M174 60 L188 33 L148 52 Z" fill="${mark}" opacity="0.6"/>`,
  // panda — round black ears
  (fur, mark) =>
    `<circle cx="64" cy="50" r="22" fill="${S}" stroke="${S}" stroke-width="${W}"/>` +
    `<circle cx="176" cy="50" r="22" fill="${S}" stroke="${S}" stroke-width="${W}"/>`,
  // husky — upright ears with dark backs and pale inner
  (fur, mark) =>
    `<path d="M60 72 L66 22 L100 60 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M180 72 L174 22 L140 60 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M66 22 L61 68 L76 64 Z" fill="${S}" opacity="0.8" stroke-linejoin="round"/>` +
    `<path d="M174 22 L179 68 L164 64 Z" fill="${S}" opacity="0.8" stroke-linejoin="round"/>` +
    `<path d="M70 60 L74 36 L90 56 Z" fill="#ffffff" opacity="0.7"/>` +
    `<path d="M170 60 L166 36 L150 56 Z" fill="#ffffff" opacity="0.7"/>`,
  // lop-bunny — long floppy ears hanging down the sides
  (fur, mark) =>
    `<path d="M76 56 C40 60 30 120 40 166 C44 184 68 184 74 164 C80 138 90 74 76 56 Z" fill="${fur}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M164 56 C200 60 210 120 200 166 C196 184 172 184 166 164 C160 138 150 74 164 56 Z" fill="${fur}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M74 72 C58 88 56 138 64 158 C68 166 74 158 72 140 C70 116 78 82 74 72 Z" fill="${mark}" opacity="0.55"/>` +
    `<path d="M166 72 C182 88 184 138 176 158 C172 166 166 158 168 140 C170 116 162 82 166 72 Z" fill="${mark}" opacity="0.55"/>`,
];

// MUZZLE — snout + animal nose around y140–175. Takes (fur, mark).
const MUZZLE = [
  // none
  () => '',
  // cat — light muzzle patch, pink triangle nose, philtrum
  (fur, mark) =>
    `<ellipse cx="120" cy="160" rx="30" ry="20" fill="#ffffff" opacity="0.5" stroke="${S}" stroke-width="2"/>` +
    `<path d="M112 146 L128 146 L120 156 Z" fill="#e58fa2" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<path d="M120 156 v7" fill="none" stroke="${S}" stroke-width="2.5"/>`,
  // dog — rounded muzzle patch, oval black nose
  (fur, mark) =>
    `<ellipse cx="120" cy="162" rx="30" ry="20" fill="#ffffff" opacity="0.5" stroke="${S}" stroke-width="2"/>` +
    `<ellipse cx="120" cy="148" rx="10" ry="7" fill="${S}"/>` +
    `<path d="M120 155 v8" fill="none" stroke="${S}" stroke-width="2.5"/>`,
  // plain nose (dark triangle, no patch)
  (fur, mark) =>
    `<path d="M113 145 L127 145 L120 155 Z" fill="${S}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<path d="M120 155 v8" fill="none" stroke="${S}" stroke-width="2.5"/>`,
  // fox — pointed fur snout with pale tip and small nose
  (fur, mark) =>
    `<path d="M120 134 C102 138 98 162 110 172 C116 178 124 178 130 172 C142 162 138 138 120 134 Z" fill="${fur}" stroke="${S}" stroke-width="3"/>` +
    `<path d="M110 168 C114 176 126 176 130 168 C126 172 114 172 110 168 Z" fill="#ffffff" opacity="0.6"/>` +
    `<ellipse cx="120" cy="150" rx="8" ry="6" fill="${S}"/>`,
];

// EYES — cy≈126, left cx≈98, right cx≈142.
const EYES = [
  // round
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="127" r="5" fill="${S}"/>`,
  // slit-pupil cat eyes
  () => `<ellipse cx="98" cy="126" rx="9" ry="12" fill="#f4c542" stroke="${S}" stroke-width="3"/><ellipse cx="98" cy="126" rx="2.5" ry="9" fill="${S}"/><ellipse cx="142" cy="126" rx="9" ry="12" fill="#f4c542" stroke="${S}" stroke-width="3"/><ellipse cx="142" cy="126" rx="2.5" ry="9" fill="${S}"/>`,
  // big
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="99" cy="128" r="7" fill="${S}"/><circle cx="94" cy="122" r="3" fill="#fff"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="145" cy="128" r="7" fill="${S}"/><circle cx="140" cy="122" r="3" fill="#fff"/>`,
  // happy closed
  () => `<path d="M88 128 Q98 117 108 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 128 Q142 117 152 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sleepy half
  () => `<path d="M89 124 h18" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M133 124 h18" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M91 129 q7 4 15 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><path d="M135 129 q7 4 15 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  // sparkle
  () => `<circle cx="98" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="126" r="6" fill="${S}"/><circle cx="94" cy="122" r="2.5" fill="#fff"/><circle cx="142" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="126" r="6" fill="${S}"/><circle cx="138" cy="122" r="2.5" fill="#fff"/>`,
  // winking — one eye closed, one open
  () => `<path d="M88 128 Q98 118 108 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="127" r="5" fill="${S}"/><circle cx="139" cy="122" r="2.5" fill="#fff"/>`,
  // heart eyes
  () => `<path d="M98 121 C95 115 86 116 86 123 C86 129 94 133 98 137 C102 133 110 129 110 123 C110 116 101 115 98 121 Z" fill="#e8506e" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><path d="M142 121 C139 115 130 116 130 123 C130 129 138 133 142 137 C146 133 154 129 154 123 C154 116 145 115 142 121 Z" fill="#e8506e" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="92" cy="121" r="2" fill="#fff" opacity="0.85"/><circle cx="136" cy="121" r="2" fill="#fff" opacity="0.85"/>`,
];

// MARKINGS — fur patterns behind the eyes. Takes (mark).
const MARKINGS = [
  // none
  () => '',
  // cheek patches
  (mark) => `<ellipse cx="80" cy="150" rx="15" ry="12" fill="${mark}" opacity="0.5"/><ellipse cx="160" cy="150" rx="15" ry="12" fill="${mark}" opacity="0.5"/>`,
  // forehead stripes (tabby)
  (mark) => `<g fill="${mark}" opacity="0.55"><path d="M120 46 C114 66 114 86 120 100 C126 86 126 66 120 46 Z"/><path d="M100 52 C98 66 100 80 106 90 C104 74 104 62 108 52 Z"/><path d="M140 52 C142 66 140 80 134 90 C136 74 136 62 132 52 Z"/></g>`,
  // spots
  (mark) => `<g fill="${mark}" opacity="0.5">${[[78,88],[162,88],[70,120],[170,120],[120,66],[92,150],[148,150]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="6"/>`).join('')}</g>`,
  // eye patch (around one eye)
  (mark) => `<ellipse cx="142" cy="124" rx="24" ry="22" fill="${mark}" opacity="0.5"/>`,
  // blaze — stripe down the forehead
  (mark) => `<path d="M120 48 C112 80 112 118 120 150 C128 118 128 80 120 48 Z" fill="${mark}" opacity="0.5"/>`,
  // eye mask (patches around both eyes)
  (mark) => `<ellipse cx="98" cy="124" rx="20" ry="17" fill="${mark}" opacity="0.4"/><ellipse cx="142" cy="124" rx="20" ry="17" fill="${mark}" opacity="0.4"/>`,
  // forehead heart
  (mark) => `<path d="M120 60 C116 53 107 55 107 63 C107 70 116 74 120 78 C124 74 133 70 133 63 C133 55 124 53 120 60 Z" fill="${mark}" opacity="0.55"/>`,
];

// WHISKERS — none / whiskers.
const WHISKERS = [
  // none
  () => '',
  // whiskers
  () => `<g stroke="${S}" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.85"><path d="M86 150 L52 144"/><path d="M86 157 L50 157"/><path d="M86 164 L52 170"/><path d="M154 150 L188 144"/><path d="M154 157 L190 157"/><path d="M154 164 L188 170"/></g>`,
  // whisker pads with dots
  () => `<g fill="${S}"><circle cx="96" cy="152" r="1.6"/><circle cx="92" cy="158" r="1.6"/><circle cx="100" cy="158" r="1.6"/><circle cx="144" cy="152" r="1.6"/><circle cx="148" cy="158" r="1.6"/><circle cx="140" cy="158" r="1.6"/></g><g stroke="${S}" stroke-width="2" stroke-linecap="round" fill="none" opacity="0.8"><path d="M88 154 L58 150"/><path d="M88 160 L58 164"/><path d="M152 154 L182 150"/><path d="M152 160 L182 164"/></g>`,
];

// MOUTH — around y160–176.
const MOUTH = [
  // small smile
  () => `<path d="M108 166 Q120 176 132 166" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // open with tongue
  () => `<path d="M106 164 Q120 182 134 164 Z" fill="#a5283b" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><ellipse cx="120" cy="173" rx="7" ry="4" fill="#e5738a"/>`,
  // neutral
  () => `<path d="M108 168 h24" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // :3 cat mouth
  () => `<path d="M104 164 Q113 173 120 164 Q127 173 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
  // dog pant — open smile with hanging tongue
  () => `<path d="M108 163 Q120 174 132 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M116 168 C115 182 125 182 124 168 Z" fill="#e5738a" stroke="${S}" stroke-width="2"/><path d="M120 170 v9" fill="none" stroke="${S}" stroke-width="1.5"/>`,
  // surprised little o
  () => `<ellipse cx="120" cy="169" rx="6" ry="8" fill="#a5283b" stroke="${S}" stroke-width="3"/>`,
  // toothy grin
  () => `<path d="M104 164 Q120 179 136 164 Z" fill="#fff" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M104 164 h32" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M114 164 v6 M120 164 v9 M126 164 v6" stroke="${S}" stroke-width="1.5"/>`,
  // smirk
  () => `<path d="M108 168 Q120 172 134 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

// GLASSES — optional eyewear fitted to the eyes (cx98/142, cy126). Mostly none.
const GLASSES = [
  () => '',
  () => '',
  () => '',
  // round wire glasses
  () => `<g fill="none" stroke="${S}" stroke-width="3.5"><circle cx="98" cy="126" r="15"/><circle cx="142" cy="126" r="15"/><path d="M113 126 h14"/><path d="M83 122 l-11 -3"/><path d="M157 122 l11 -3"/></g>`,
  // sunglasses
  () => `<g stroke="${S}" stroke-width="3.5"><rect x="80" y="114" width="35" height="24" rx="9" fill="#222"/><rect x="125" y="114" width="35" height="24" rx="9" fill="#222"/><path d="M115 121 h10" fill="none"/><path d="M80 120 l-10 -3" fill="none"/><path d="M160 120 l10 -3" fill="none"/></g><g fill="#fff" opacity="0.35"><rect x="85" y="118" width="9" height="5" rx="2"/><rect x="130" y="118" width="9" height="5" rx="2"/></g>`,
];

// ACCESSORY — optional extras on the neck/ears/top. Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  () => '',
  () => '',
  // collar with a bell
  () => `<path d="M72 197 Q120 214 168 197" fill="none" stroke="#c0392b" stroke-width="9" stroke-linecap="round"/><circle cx="120" cy="209" r="6" fill="#f4c542" stroke="${S}" stroke-width="2"/><circle cx="120" cy="207" r="1.6" fill="${S}"/>`,
  // bandana knotted at the neck
  () => `<path d="M78 196 Q120 210 162 196 L138 214 L120 226 L102 214 Z" fill="#e07a5f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><g fill="#fff" opacity="0.65"><circle cx="110" cy="205" r="2.5"/><circle cx="122" cy="210" r="2.5"/><circle cx="132" cy="205" r="2.5"/></g>`,
  // bow perched on the side/ear
  () => `<g transform="translate(150 46)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M0 0 L-19 -10 L-19 10 Z" fill="#ff6fa5"/><path d="M0 0 L19 -10 L19 10 Z" fill="#ff6fa5"/><circle cx="0" cy="0" r="5" fill="#ff4f8f"/></g>`,
  // little flower tucked by the ear
  () => `<g transform="translate(70 78)"><g fill="#ffd166" stroke="${S}" stroke-width="2">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-9" rx="6" ry="9" transform="rotate(${a})"/>`).join('')}</g><circle cx="0" cy="0" r="4.5" fill="#ef476f"/></g>`,
  // tiny party hat
  () => `<path d="M120 8 L104 44 L136 44 Z" fill="#ff6fa5" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><circle cx="120" cy="8" r="4" fill="#ffd166" stroke="${S}" stroke-width="2"/><g fill="#ffd166">${[[112, 30], [122, 24], [128, 36]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.5"/>`).join('')}</g>`,
];

const CATS = { bg: BG, fur: FUR, markColor: MARK, ears: EARS, markings: MARKINGS, muzzle: MUZZLE, eyes: EYES, glasses: GLASSES, whiskers: WHISKERS, mouth: MOUTH, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const fur = p('fur');
  const mark = p('markColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    head(fur),
    p('markings')(mark),
    p('muzzle')(fur, mark),
    p('whiskers')(),
    p('eyes')(),
    p('glasses')(),
    p('mouth')(),
    p('ears')(fur, mark),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
