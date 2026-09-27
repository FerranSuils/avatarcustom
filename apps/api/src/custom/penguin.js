/*!
 * "penguin" — seed-composed 2D avatar style. Cute front-facing penguins.
 * A black/white head with a white face-oval, an orange/yellow BEAK that
 * carries the expression, and little flipper hints at the shoulders. Every
 * part is authored on the shared template (viewBox 0 0 240 240, face at
 * cx=120) so any species-marking + hat + expression lines up. Expression-rich
 * (avataaars-grade beaks and eyes). Add entries to any array for variety.
 */
import { pickers, svgDoc, normColor, crownFill } from './hash.js';

const { idx } = pickers('penguin');
const S = '#14151b';
const W = 4;
const MTH = '#3a1720'; // dark open-beak interior
const TNG = '#e5738a'; // little beak-tongue

// Body (penguin "black") — subtle blue-black / charcoal variety.
const BODY = ['#2b2d3a', '#232633', '#2f333f', '#26303b', '#333542', '#1f2731', '#3a3c48', '#2a2e39'];
// Face / belly whites.
const BELLY = ['#ffffff', '#fbfdff', '#f2f7fb'];
// Beak — orange / yellow tones (carries the expression).
const BEAKC = ['#f5a623', '#f08c1c', '#ef7d1a', '#ffb52e', '#e8951f', '#f7a800', '#ff9f1c', '#e07b16'];
// Iceberg blue · snow · ocean teal · sunset · aurora.
const BG = ['#cfeaf6', '#dbeafe', '#bfe3ef', '#e6f6ff', '#a7d8ea', '#d8f0f7', '#9fd0e6', '#eaf6fb', '#c3e0f0', '#ffe9c9', '#ffd9b0', '#f0e6ff', '#bdeadd', '#e2f7ef'];
// Accent for hats / neckwear.
const ACCENT = ['#d64545', '#2e86de', '#5b8c5a', '#8e5db0', '#e08a2e', '#3aa6a6', '#d8617f'];

const gw = (inner) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${inner}</g>`;

// Body base + flippers (drawn behind the body so only the outer edge shows).
const flippers = (c) =>
  `<path d="M52 150 C36 158 34 188 46 202 C56 198 60 176 62 158 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<path d="M188 150 C204 158 206 188 194 202 C184 198 180 176 178 158 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const body = (c) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;
// White face-oval that holds the eyes + beak.
const facePatch = (c) =>
  `<path d="M120 78 C150 78 166 106 166 140 C166 178 146 200 120 200 C94 200 74 178 74 140 C74 106 90 78 120 78 Z" fill="${c}"/>`;

// Small expression building blocks (shared eye anchors: cy 118, cx 98 / 142).
const eyeO = (cx, r = 9) =>
  `<circle cx="${cx}" cy="118" r="${r}" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx + 1}" cy="119" r="4.5" fill="${S}"/><circle cx="${cx - 2}" cy="114" r="1.6" fill="#fff"/>`;
const heart = (cx, cy) =>
  `<path d="M${cx} ${cy + 8} C${cx - 10} ${cy} ${cx - 9} ${cy - 8} ${cx - 4} ${cy - 8} ` +
  `C${cx - 1.5} ${cy - 8} ${cx} ${cy - 6} ${cx} ${cy - 4} C${cx} ${cy - 6} ${cx + 1.5} ${cy - 8} ${cx + 4} ${cy - 8} ` +
  `C${cx + 9} ${cy - 8} ${cx + 10} ${cy} ${cx} ${cy + 8} Z" fill="#e8476b" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;
const xeye = (cx, cy) =>
  `<path d="M${cx - 7} ${cy - 7} L${cx + 7} ${cy + 7} M${cx + 7} ${cy - 7} L${cx - 7} ${cy + 7}" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`;
const tear = (cx) =>
  `<path d="M${cx} 130 C${cx - 4} 140 ${cx - 4} 146 ${cx} 148 C${cx + 4} 146 ${cx + 4} 140 ${cx} 130 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`;

// EYES — avataaars-grade set (hearts, dizzy, crying, wink, surprised…).
const EYES = [
  // round open
  () => eyeO(98) + eyeO(142),
  // hearts — smitten
  () => heart(98, 118) + heart(142, 118),
  // dizzy X-X
  () => xeye(98, 118) + xeye(142, 118),
  // crying — round eyes with blue tears
  () => eyeO(98) + eyeO(142) + tear(92) + tear(148),
  // wink
  () => `<path d="M89 120 q9 8 18 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142),
  // squint-happy ^ ^
  () => `<path d="M89 120 Q98 110 107 120" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M133 120 Q142 110 151 120" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  () => eyeO(98, 12) + eyeO(142, 12),
  // closed content arcs
  () => `<path d="M89 115 Q98 123 107 115" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M133 115 Q142 123 151 115" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side glance
  () => `<circle cx="98" cy="118" r="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="119" r="4.5" fill="${S}"/><circle cx="142" cy="118" r="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="119" r="4.5" fill="${S}"/>`,
  // sleepy half-lidded
  () => `<path d="M88 116 q10 6 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M90 122 q8 3 16 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><path d="M132 116 q10 6 20 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M134 122 q8 3 16 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
];

// Closed-beak base — an orange down-pointing beak; `line` draws the mandible
// split (the expressive part). Open-beak variants are authored inline.
const beakClosed = (c, line) =>
  `<path d="M103 139 Q120 135 137 139 L120 160 Z" fill="${c}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>${line}`;

// BEAK — the avataaars-grade "mouth" set, adapted to open/closed beak shapes.
// Takes (c) = beak color. Index 5 is vomit, 6 is scream/squawk.
const BEAK = [
  // smile — closed beak, split line curves up
  (c) => beakClosed(c, `<path d="M108 148 Q120 143 132 148" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`),
  // big laugh — beak open wide, dark interior
  (c) => `<ellipse cx="120" cy="153" rx="15" ry="12" fill="${MTH}" stroke="${S}" stroke-width="3.5"/>` +
    `<path d="M104 138 L136 138 L120 149 Z" fill="${c}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M108 170 L132 170 L120 158 Z" fill="${c}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M110 162 q10 6 20 0" fill="${TNG}" stroke="none"/>`,
  // grimace — clenched beak with a gritted split
  (c) => beakClosed(c, `<path d="M107 148 l5 -4 l5 4 l5 -4 l5 4" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>`),
  // tongue out — beak parted with a little tongue
  (c) => beakClosed(c, `<path d="M108 147 h24" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`) +
    `<path d="M114 156 q6 12 12 0 Z" fill="${TNG}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
  // eating — a fish tail poking from the beak (penguin theme)
  (c) => beakClosed(c, `<path d="M108 148 h24" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`) +
    `<g transform="translate(139 150) rotate(18)" stroke="${S}" stroke-width="2" stroke-linejoin="round"><ellipse cx="0" cy="0" rx="9" ry="5" fill="#9ec9e0"/><path d="M9 0 L20 -7 L20 7 Z" fill="#9ec9e0"/></g>`,
  // vomit — dough-green stream over the chin (index 5)
  (c) => `<path d="M105 138 Q120 134 135 138 L120 156 Z" fill="${c}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M110 152 C107 168 106 184 109 196 Q120 204 131 196 C134 184 133 168 130 152 Q120 160 110 152 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="180" rx="2.6" ry="3.4" fill="#7cc94e"/><ellipse cx="126" cy="188" rx="2.4" ry="3" fill="#7cc94e"/>` +
    `<circle cx="107" cy="202" r="3" fill="#a8e05f" stroke="${S}" stroke-width="2"/><circle cx="133" cy="200" r="2.6" fill="#a8e05f" stroke="${S}" stroke-width="2"/>`,
  // scream / squawk — huge open beak (index 6)
  (c) => `<ellipse cx="120" cy="158" rx="16" ry="18" fill="${MTH}" stroke="${S}" stroke-width="3.5"/>` +
    `<path d="M104 136 L136 136 L120 148 Z" fill="${c}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M106 180 L134 180 L120 168 Z" fill="${c}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M110 168 q10 8 20 0" fill="${TNG}" stroke="none"/>`,
  // sad — closed beak drooped, split curves down
  (c) => beakClosed(c, `<path d="M108 146 Q120 153 132 146" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`),
  // serious — flat split line
  (c) => beakClosed(c, `<path d="M108 148 h24" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`),
  // disbelief — wavy split
  (c) => beakClosed(c, `<path d="M106 148 q6 -5 12 0 t12 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`),
  // surprised — small round open beak
  (c) => `<ellipse cx="120" cy="150" rx="9" ry="12" fill="${c}" stroke="${S}" stroke-width="3.5"/><ellipse cx="120" cy="152" rx="4" ry="6" fill="${MTH}"/>`,
  // cheep — tiny wide-open baby beak (theme)
  (c) => `<path d="M108 140 L132 140 L120 150 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M112 152 L128 152 L120 160 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
];

// SPECIES — recognizable penguin markings. Mostly self-colored.
const SPECIES = [
  // none (generic)
  () => '',
  // emperor — orange ear-patches on the black head
  () => `<g stroke="${S}" stroke-width="2"><path d="M66 118 C60 132 62 150 72 158 C80 150 82 130 76 120 Q71 116 66 118 Z" fill="#f2b134"/><path d="M174 118 C180 132 178 150 168 158 C160 150 158 130 164 120 Q169 116 174 118 Z" fill="#f2b134"/></g>`,
  // rockhopper — spiky yellow crest feathers above the eyes
  () => `<g fill="#f7d038" stroke="${S}" stroke-width="2" stroke-linejoin="round"><path d="M92 100 L58 72 L74 92 L56 66 L80 88 L70 60 L92 84 Z"/><path d="M148 100 L182 72 L166 92 L184 66 L160 88 L170 60 L148 84 Z"/></g>`,
  // chinstrap — the thin black chin line
  () => `<path d="M82 148 Q120 178 158 148" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // king — vivid ear-commas + a warm throat wash
  () => `<path d="M92 96 Q120 106 148 96 Q140 82 120 82 Q100 82 92 96 Z" fill="#f7c948" opacity="0.75"/>` +
    `<g stroke="${S}" stroke-width="2"><path d="M66 116 C58 132 62 152 74 160 C82 150 84 128 76 118 Q71 114 66 116 Z" fill="#f59a1e"/><path d="M174 116 C182 132 178 152 166 160 C158 150 156 128 164 118 Q169 114 174 116 Z" fill="#f59a1e"/></g>`,
  // gentoo — white crown bonnet joining over the eyes (on the black head)
  () => `<path d="M70 90 Q120 56 170 90 Q150 74 120 72 Q90 74 70 90 Z" fill="#ffffff" stroke="${S}" stroke-width="2"/>`,
  // macaroni — golden plumes sweeping back from the forehead center
  () => `<g fill="#f4c020" stroke="${S}" stroke-width="2" stroke-linejoin="round"><path d="M118 86 C104 80 86 84 72 96 C90 92 104 92 116 96 Z"/><path d="M122 86 C136 80 154 84 168 96 C150 92 136 92 124 96 Z"/><path d="M120 84 C118 74 122 66 128 62 C124 70 126 78 122 86 Z"/></g>`,
];

// TUFT — a little head crest. Hidden when a hat is worn. Takes body color.
const TUFT = [
  () => '',
  // single curl
  (c) => `<path d="M120 48 C116 28 121 18 128 14 C124 24 129 33 134 35 C125 39 123 42 120 48 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // two tufts
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M112 48 C106 32 108 22 114 18 C112 28 116 36 120 40 Z"/><path d="M128 48 C134 32 132 22 126 18 C128 28 124 36 120 40 Z"/></g>`,
  // cowlick
  (c) => `<path d="M118 48 C110 36 110 24 120 18 C132 20 134 30 128 34 C134 34 136 42 128 44 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
];

// HAT — any hat is a SINGLE wide silhouette over the dome (never a narrow
// crown with a skullcap behind). Takes accent color.
const HAT = [
  () => '',
  () => '',
  // top hat — wide brim, crown, and a crownFill so no head pokes above
  (a) => crownFill('#24252d', S) +
    `<rect x="46" y="60" width="148" height="11" rx="5" fill="#24252d" stroke="${S}" stroke-width="${W}"/>` +
    `<rect x="80" y="18" width="80" height="46" rx="4" fill="#24252d" stroke="${S}" stroke-width="${W}"/>` +
    `<rect x="80" y="48" width="80" height="10" fill="${a}"/>`,
  // wooly beanie — wide cap, folded brim, pom
  (a) => `<path d="M52 104 C52 60 86 44 120 44 C154 44 188 60 188 104 Z" fill="${a}" stroke="${S}" stroke-width="${W}"/>` +
    `<rect x="50" y="98" width="140" height="16" rx="8" fill="${a}" stroke="${S}" stroke-width="${W}"/>` +
    `<circle cx="120" cy="34" r="10" fill="${a}" stroke="${S}" stroke-width="${W}"/>`,
  // earmuffs — band over the crown with muffs at the ears
  (a) => `<path d="M60 118 C60 70 96 50 120 50 C144 50 180 70 180 118" fill="none" stroke="${S}" stroke-width="6"/>` +
    `<g stroke="${S}" stroke-width="${W}"><circle cx="62" cy="120" r="16" fill="${a}"/><circle cx="178" cy="120" r="16" fill="${a}"/></g>`,
];

// NECKWEAR — at the base of the face (they're already dressed!). Takes accent.
const NECKWEAR = [
  () => '',
  () => '',
  // bow tie
  (a) => gw(`<path d="M120 198 L100 189 L100 207 Z" fill="${a}"/><path d="M120 198 L140 189 L140 207 Z" fill="${a}"/><rect x="115" y="192" width="10" height="12" rx="3" fill="${a}"/>`),
  // scarf
  (a) => gw(`<path d="M84 193 Q120 209 156 193 L150 205 Q120 219 90 205 Z" fill="${a}"/><path d="M138 204 l8 22 l-15 3 l3 -22 Z" fill="${a}"/>`),
];

// PROP — a held / floating extra by the cheek. Mostly none.
const PROP = [
  () => '',
  () => '',
  // a fish
  () => `<g transform="translate(190 150) rotate(-10)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><ellipse cx="0" cy="0" rx="16" ry="9" fill="#9ec9e0"/><path d="M16 0 L30 -10 L30 10 Z" fill="#9ec9e0"/><circle cx="-7" cy="-2" r="2" fill="${S}"/><path d="M-2 -3 q6 3 0 6" fill="none" stroke="${S}" stroke-width="1.5"/></g>`,
  // an ice cube
  () => `<g transform="translate(186 158)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M-12 -6 L6 -12 L18 -4 L0 2 Z" fill="#cdeafc"/><path d="M0 2 L18 -4 L18 12 L0 18 Z" fill="#a9d8f2"/><path d="M-12 -6 L0 2 L0 18 L-12 10 Z" fill="#bfe4fb"/></g>`,
  // a heart
  () => `<path d="M188 148 C182 140 170 142 170 152 C170 161 180 166 188 173 C196 166 206 161 206 152 C206 142 194 140 188 148 Z" fill="#e8476b" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
];

const BLUSH = [
  () => '',
  () => '',
  () => `<ellipse cx="88" cy="150" rx="9" ry="5" fill="#ff9aa2" opacity="0.55"/><ellipse cx="152" cy="150" rx="9" ry="5" fill="#ff9aa2" opacity="0.55"/>`,
];

const CATS = { bg: BG, body: BODY, belly: BELLY, beakColor: BEAKC, accentColor: ACCENT, species: SPECIES, hat: HAT, tuft: TUFT, eyes: EYES, beak: BEAK, neckwear: NECKWEAR, prop: PROP, blush: BLUSH };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const bodyC = p('body');
  const bellyC = p('belly');
  const beakC = p('beakColor');
  const accentC = p('accentColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // The hat hides the crown tuft so it never pokes through.
  const hatFrag = p('hat')(accentC);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    flippers(bodyC),
    body(bodyC),
    facePatch(bellyC),
    p('species')(),
    p('blush')(),
    p('eyes')(),
    p('beak')(beakC),
    p('neckwear')(accentC),
    hatFrag ? '' : p('tuft')(bodyC),
    hatFrag,
    p('prop')(),
  ];
  return svgDoc(options.size, layers);
}
