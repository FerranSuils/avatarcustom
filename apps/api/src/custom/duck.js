/*!
 * "duck" — seed-composed 2D avatar style. Flat, bold-outline CUTE DUCKLINGS,
 * front-facing. DISTINCT from penguin: a rounded FEATHER-colored head (yellow,
 * green mallard, brown, grey, black — no black/white tuxedo), a broad flat
 * ORANGE BILL that carries the expression (open-quack variants), a little
 * head-tuft/crest and rosy cheeks. Every part is on the shared template
 * (viewBox 0 0 240 240, face at cx=120): eyes cy≈114 (cx 95/145), the broad
 * bill centered ~y150, crest on top. Expression-rich (avataaars-grade bills
 * and eyes: wide-quack scream, bill blep, hearts). Add entries to any array.
 */
import { pickers, svgDoc, normColor, crownFill } from './hash.js';

const { idx } = pickers('duck');
const S = '#3a2c1a';
const W = 4;
const MTH = '#7a2f1a'; // dark open-bill interior
const TNG = '#e5738a'; // little bill-tongue

// 12 feather tones — classic yellow duckling, white, tan/buff, brown, grey, black.
const FEATHER = ['#ffd452', '#fbe38a', '#f3c22e', '#ffffff', '#f2efe6', '#cdb892', '#a9906a', '#8a6f4e', '#6d573c', '#9aa4ac', '#6f7378', '#43403c'];
// Speckle / mottle accents (blend over feathers so always read).
const MARK = ['#7a5a3c', '#5c4632', '#8a6a48', '#9a7a52', '#6a5f52'];
// 15 backdrops — pond blue, sky, meadow, sunset, rain grey, sunny.
const BG = ['#cfeaf6', '#bfe3ef', '#a7d8ea', '#dbeafe', '#e6f6ff', '#d6f0d0', '#c3e8b8', '#dcfce7', '#ffe0b0', '#ffd0a3', '#f7b98a', '#d6dbe0', '#c2c8ce', '#fef3c7', '#fff7d6'];
// Bill oranges (carries the expression).
const BILLC = ['#f7972a', '#f7a800', '#ef8a1a', '#ffa733', '#e8801a', '#f79b1e', '#ffb03a', '#e0761a'];
// Accent for hats / neckwear / props.
const ACCENT = ['#d64545', '#2e86de', '#5b8c5a', '#8e5db0', '#e08a2e', '#3aa6a6', '#d8617f'];

const gw = (inner) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${inner}</g>`;

const head = (f) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${f}" stroke="${S}" stroke-width="${W}"/>`;

// --- expression building blocks (shared eye anchors: cy 114, cx 95 / 145) ---
const eyeO = (cx, r = 9) =>
  `<circle cx="${cx}" cy="114" r="${r}" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx + 1}" cy="115" r="4.5" fill="${S}"/><circle cx="${cx - 2}" cy="110" r="1.6" fill="#fff"/>`;
const heart = (cx, cy) =>
  `<path d="M${cx} ${cy + 8} C${cx - 10} ${cy} ${cx - 9} ${cy - 8} ${cx - 4} ${cy - 8} ` +
  `C${cx - 1.5} ${cy - 8} ${cx} ${cy - 6} ${cx} ${cy - 4} C${cx} ${cy - 6} ${cx + 1.5} ${cy - 8} ${cx + 4} ${cy - 8} ` +
  `C${cx + 9} ${cy - 8} ${cx + 10} ${cy} ${cx} ${cy + 8} Z" fill="#e8476b" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;
const xeye = (cx, cy) =>
  `<path d="M${cx - 7} ${cy - 7} L${cx + 7} ${cy + 7} M${cx + 7} ${cy - 7} L${cx - 7} ${cy + 7}" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`;
const tear = (cx) =>
  `<path d="M${cx} 126 C${cx - 4} 136 ${cx - 4} 142 ${cx} 144 C${cx + 4} 142 ${cx + 4} 136 ${cx} 126 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`;

// EYES — avataaars-grade set incl. hearts, dizzy X-X, crying, wink,
// squint-happy, surprised, closed-content, side-glance.
const EYES = [
  // round open
  () => eyeO(95) + eyeO(145),
  // hearts — smitten
  () => heart(95, 114) + heart(145, 114),
  // dizzy X-X
  () => xeye(95, 114) + xeye(145, 114),
  // crying — round eyes with blue tears
  () => eyeO(95) + eyeO(145) + tear(89) + tear(151),
  // wink
  () => `<path d="M85 116 q10 8 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(145),
  // squint-happy ^ ^
  () => `<path d="M85 116 Q95 106 105 116" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M135 116 Q145 106 155 116" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  () => eyeO(95, 12) + eyeO(145, 12),
  // closed content arcs
  () => `<path d="M85 111 Q95 120 105 111" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M135 111 Q145 120 155 111" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side glance
  () => `<circle cx="95" cy="114" r="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="100" cy="115" r="4.5" fill="${S}"/><circle cx="145" cy="114" r="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="150" cy="115" r="4.5" fill="${S}"/>`,
  // sleepy half-lidded
  () => `<path d="M85 112 q10 6 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M87 118 q8 3 16 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><path d="M135 112 q10 6 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M137 118 q8 3 16 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
];

// Closed broad bill — a flat rounded orange bill with two nostril dots; `line`
// draws the mandible split (the expressive part). Open-bill variants inline.
const billClosed = (c, line) =>
  `<path d="M92 145 Q120 137 148 145 Q151 156 120 161 Q89 156 92 145 Z" fill="${c}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
  `<ellipse cx="110" cy="145" rx="1.7" ry="1.3" fill="#00000055"/><ellipse cx="130" cy="145" rx="1.7" ry="1.3" fill="#00000055"/>${line}`;

// BILL — the avataaars-grade "mouth" set on broad open/closed bill shapes.
// Takes (c) = bill color. Index 5 vomit, 6 wide-quack scream.
const BILL = [
  // smile — closed bill, split curves up
  (c) => billClosed(c, `<path d="M104 152 Q120 158 136 152" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`),
  // big laugh / quack — bill open wide, dark interior
  (c) => `<ellipse cx="120" cy="153" rx="23" ry="11" fill="${MTH}" stroke="${S}" stroke-width="3.5"/>` +
    `<path d="M93 145 Q120 138 147 145 Q140 151 120 151 Q100 151 93 145 Z" fill="${c}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M99 160 Q120 168 141 160 Q130 155 120 155 Q110 155 99 160 Z" fill="${c}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M108 156 q12 5 24 0" fill="${TNG}"/>`,
  // grimace — clenched bill with a gritted split
  (c) => billClosed(c, `<path d="M105 151 l6 -4 l6 4 l6 -4 l6 4" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`),
  // bill blep — parted with a little tongue poking below (theme)
  (c) => billClosed(c, `<path d="M104 151 h32" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`) +
    `<path d="M112 158 q8 12 16 0 Z" fill="${TNG}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
  // eating — a bread crumb poking from the bill (duck theme)
  (c) => billClosed(c, `<path d="M104 151 h32" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`) +
    `<g transform="translate(140 145) rotate(14)" stroke="${S}" stroke-width="2" stroke-linejoin="round"><rect x="-6" y="-5" width="12" height="10" rx="3" fill="#e6c07a"/></g>`,
  // vomit — dough-green stream over the chin (index 5)
  (c) => `<path d="M96 143 Q120 137 144 143 Q146 153 120 158 Q94 153 96 143 Z" fill="${c}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M110 154 C107 168 106 184 109 196 Q120 204 131 196 C134 184 133 168 130 154 Q120 162 110 154 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="180" rx="2.6" ry="3.4" fill="#7cc94e"/><ellipse cx="126" cy="188" rx="2.4" ry="3" fill="#7cc94e"/><circle cx="108" cy="202" r="2.8" fill="#a8e05f" stroke="${S}" stroke-width="2"/>`,
  // wide-quack scream — huge open bill (index 6)
  (c) => `<ellipse cx="120" cy="156" rx="20" ry="17" fill="${MTH}" stroke="${S}" stroke-width="3.5"/>` +
    `<path d="M96 142 Q120 134 144 142 Q136 149 120 149 Q104 149 96 142 Z" fill="${c}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M100 170 Q120 180 140 170 Q130 162 120 162 Q110 162 100 170 Z" fill="${c}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M110 166 q10 7 20 0" fill="${TNG}"/>`,
  // sad — closed bill drooped, split curves down
  (c) => billClosed(c, `<path d="M106 149 Q120 156 134 149" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`),
  // serious — flat split
  (c) => billClosed(c, `<path d="M104 151 h32" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`),
  // disbelief — wavy split
  (c) => billClosed(c, `<path d="M104 151 q6 -5 12 0 t12 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`),
  // surprised — small round open bill
  (c) => `<ellipse cx="120" cy="150" rx="11" ry="9" fill="${c}" stroke="${S}" stroke-width="3.5"/><ellipse cx="120" cy="151" rx="5" ry="4" fill="${MTH}"/>`,
  // cheep — tiny wide-open duckling bill (theme)
  (c) => `<path d="M104 142 L136 142 L120 151 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M108 153 L132 153 L120 162 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
];

// MARKINGS — recognizable duck markings, incl. the mallard green head +
// white collar. Takes (mark) for the speckled variant. Under the features.
const MARKINGS = [
  // plain
  () => '',
  // mallard drake — glossy green head + white collar (iconic)
  () => `<path d="M120 46 C173 46 187 92 187 128 C187 176 156 202 120 202 C84 202 53 176 53 128 C53 92 67 46 120 46 Z" fill="#2f9061"/>` +
    `<path d="M66 182 Q120 198 174 182 L170 192 Q120 206 70 192 Z" fill="#f5f1e6" stroke="${S}" stroke-width="2"/>`,
  // white belly bib
  () => `<path d="M120 150 C98 150 86 172 94 190 Q120 202 146 190 C154 172 142 150 120 150 Z" fill="#f7f4ec" opacity="0.9"/>`,
  // speckled / mottled (female mallard)
  (m) => `<g fill="${m}" opacity="0.45"><ellipse cx="84" cy="94" rx="7" ry="5"/><ellipse cx="150" cy="98" rx="6" ry="4"/><ellipse cx="72" cy="130" rx="6" ry="4"/><ellipse cx="168" cy="128" rx="6" ry="4"/><ellipse cx="150" cy="166" rx="6" ry="4"/><ellipse cx="90" cy="170" rx="6" ry="4"/></g>`,
  // wood-duck face stripe
  () => `<path d="M150 106 Q170 128 156 160" fill="none" stroke="#f6f2e8" stroke-width="5" stroke-linecap="round"/><path d="M150 106 Q170 128 156 160" fill="none" stroke="${S}" stroke-width="1.5" stroke-linecap="round" opacity="0.5"/>`,
  // blue speculum wing-patch by the cheek
  () => `<g transform="translate(58 152)"><rect x="-12" y="-8" width="24" height="16" rx="4" fill="#3a6ea5" stroke="${S}" stroke-width="2"/><rect x="-12" y="-8" width="24" height="5" rx="2" fill="#ffffff" opacity="0.7"/></g>`,
];

// TUFT — a little head-tuft / crest. Hidden under a hat. Takes feather color.
const TUFT = [
  () => '',
  // single curl
  (c) => `<path d="M120 46 C116 26 121 16 128 12 C124 22 129 31 134 33 C125 37 123 40 120 46 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // three-feather crest
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M120 46 C112 30 112 18 120 12 C126 20 124 34 120 46 Z"/><path d="M108 48 C102 34 102 24 108 18 C114 26 112 38 108 48 Z"/><path d="M132 48 C138 34 138 24 132 18 C126 26 128 38 132 48 Z"/></g>`,
  // cowlick
  (c) => `<path d="M118 46 C110 34 110 22 120 16 C132 18 134 28 128 32 C134 32 136 40 128 42 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // two little tufts
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M112 46 C106 30 108 20 114 16 C112 26 116 34 120 38 Z"/><path d="M128 46 C134 30 132 20 126 16 C128 26 124 34 120 38 Z"/></g>`,
];

// HAT — any hat is a SINGLE wide silhouette. Takes accent color.
const HAT = [
  () => '',
  () => '',
  // party hat — single cone with a pom (theme)
  (a) => `<path d="M120 8 L100 54 L140 54 Z" fill="${a}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<circle cx="120" cy="8" r="5" fill="#ffe08a" stroke="${S}" stroke-width="2.5"/>` +
    `<g fill="#ffffff" opacity="0.85"><circle cx="113" cy="34" r="2.6"/><circle cx="126" cy="26" r="2.6"/><circle cx="128" cy="44" r="2.6"/></g>`,
  // sun hat — domed crown + wide brim (one wide silhouette)
  (a) => gw(
    `<path d="M76 70 C76 40 98 28 120 28 C142 28 164 40 164 70 Z" fill="${a}"/>` +
    `<ellipse cx="120" cy="72" rx="88" ry="20" fill="${a}"/>` +
    `<path d="M80 64 Q120 78 160 64" fill="none" stroke="#ffffff" stroke-width="5" stroke-linecap="round" opacity="0.6"/>`
  ),
  // tiny top hat — crownFill so no head pokes above the brim
  (a) => crownFill('#33343d', S) +
    `<rect x="52" y="58" width="136" height="10" rx="5" fill="#33343d" stroke="${S}" stroke-width="${W}"/>` +
    `<rect x="86" y="20" width="68" height="42" rx="4" fill="#33343d" stroke="${S}" stroke-width="${W}"/>` +
    `<rect x="86" y="46" width="68" height="9" fill="${a}"/>`,
  // rain sou'wester — a single wide waterproof hat (rain theme)
  (a) => gw(
    `<path d="M74 70 C74 42 96 30 120 30 C144 30 166 42 166 70 Z" fill="#f2c14e"/>` +
    `<path d="M46 70 Q120 88 194 70 Q194 84 168 90 L72 90 Q46 84 46 70 Z" fill="#f4c95e"/>`
  ),
];

// NECKWEAR — at the base of the face (~y196). SINGLE silhouette.
const NECKWEAR = [
  () => '',
  () => '',
  // bow tie
  (a) => gw(`<path d="M120 198 L100 189 L100 207 Z" fill="${a}"/><path d="M120 198 L140 189 L140 207 Z" fill="${a}"/><rect x="115" y="192" width="10" height="12" rx="3" fill="${a}"/>`),
  // scarf
  (a) => gw(`<path d="M84 193 Q120 209 156 193 L150 205 Q120 219 90 205 Z" fill="${a}"/><path d="M138 204 l8 22 l-15 3 l3 -22 Z" fill="${a}"/>`),
  // ribbon collar
  (a) => `<path d="M80 196 Q120 212 160 196" fill="none" stroke="${a}" stroke-width="8" stroke-linecap="round"/><circle cx="120" cy="207" r="4.5" fill="#ffe08a" stroke="${S}" stroke-width="2"/>`,
];

// PROP — a floating / bottom pond prop. Mostly none.
const PROP = [
  () => '',
  () => '',
  // lily pad at the bottom-left
  () => `<g transform="translate(58 214)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M0 0 A34 14 0 1 0 4 -3 Z" fill="#5b8c5a"/><path d="M0 0 L-6 -12" fill="none" stroke-width="2"/></g>`,
  // water ripples across the bottom
  () => `<g fill="none" stroke="#4f9dd8" stroke-width="3.5" stroke-linecap="round" opacity="0.8"><path d="M40 218 q14 -8 28 0 t28 0 t28 0"/><path d="M40 230 q14 -8 28 0 t28 0 t28 0 t28 0"/></g>`,
  // a little bug by the cheek
  () => `<g transform="translate(196 100)" stroke="${S}" stroke-width="2" stroke-linejoin="round"><ellipse cx="0" cy="0" rx="9" ry="11" fill="#d64545"/><path d="M0 -11 L0 11 M-9 -3 L-16 -8 M9 -3 L16 -8 M-9 4 L-15 6 M9 4 L15 6" fill="none"/><circle cx="0" cy="-9" r="4" fill="${S}"/><g fill="${S}"><circle cx="-4" cy="1" r="1.6"/><circle cx="4" cy="1" r="1.6"/><circle cx="-3" cy="7" r="1.4"/><circle cx="3" cy="7" r="1.4"/></g></g>`,
  // a tiny umbrella (rain theme)
  () => `<g transform="translate(196 150)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M-18 2 Q0 -22 18 2 Q9 -4 0 2 Q-9 -4 -18 2 Z" fill="#2e86de"/><path d="M0 2 L0 20 Q0 26 8 24" fill="none" stroke-width="3"/></g>`,
  // a cattail reed
  () => `<g transform="translate(46 170)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M0 40 L0 -18" fill="none" stroke-width="3"/><rect x="-5" y="-30" width="10" height="24" rx="5" fill="#8a5a34"/><path d="M0 -30 L0 -40" fill="none" stroke-width="2"/><path d="M6 6 Q20 -2 22 -16 Q10 -10 6 6 Z" fill="#5b8c5a"/></g>`,
];

const BLUSH = [
  () => '',
  () => '',
  // rosy cheeks
  () => `<ellipse cx="80" cy="146" rx="9" ry="5.5" fill="#ff8fa3" opacity="0.6"/><ellipse cx="160" cy="146" rx="9" ry="5.5" fill="#ff8fa3" opacity="0.6"/>`,
  () => `<circle cx="80" cy="147" r="8" fill="#ff8095" opacity="0.55"/><circle cx="160" cy="147" r="8" fill="#ff8095" opacity="0.55"/><circle cx="77" cy="144" r="2.4" fill="#fff" opacity="0.6"/><circle cx="157" cy="144" r="2.4" fill="#fff" opacity="0.6"/>`,
];

const CATS = { bg: BG, feather: FEATHER, markColor: MARK, billColor: BILLC, accentColor: ACCENT, markings: MARKINGS, tuft: TUFT, blush: BLUSH, eyes: EYES, bill: BILL, neckwear: NECKWEAR, hat: HAT, prop: PROP };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const feather = p('feather');
  const mark = p('markColor');
  const billC = p('billColor');
  const accent = p('accentColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // The hat hides the crown tuft so it never pokes through.
  const hatFrag = p('hat')(accent);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    head(feather),
    p('markings')(mark),
    p('blush')(),
    p('eyes')(),
    p('bill')(billC),
    p('neckwear')(accent),
    hatFrag ? '' : p('tuft')(feather),
    hatFrag,
    p('prop')(),
  ];
  return svgDoc(options.size, layers);
}
