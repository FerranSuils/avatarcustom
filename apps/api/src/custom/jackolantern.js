/*!
 * "jackolantern" — seed-composed 2D avatar style. Halloween jack-o'-lanterns:
 * ribbed pumpkins with carved, candle-lit faces (or a cute painted mug). Every
 * part is authored on the shared template (viewBox 0 0 240 240, face at cx=120,
 * eyes cy 126 at cx 98/142, mouth y158..172) so any pumpkin + carve + topper
 * lines up. Expression-rich (avataaars-grade mouths and eyes) with extra carved
 * glowing themes. Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('jackolantern');
const S = '#241a10';
const W = 4;

// Pumpkin bases — correlated fill + rib-shade + stem. Several gourd varieties.
const PUMPKIN = [
  { skin: '#f2911f', rib: '#d5741a', stem: '#6f4e2e' }, // classic orange
  { skin: '#f1e9dc', rib: '#d3c7b4', stem: '#8a795c' }, // white ghost pumpkin
  { skin: '#83ad4c', rib: '#5f8734', stem: '#566a2c' }, // green goblin
  { skin: '#b9bdc1', rib: '#94999e', stem: '#6a6560' }, // grey stone
  { skin: '#7ea9c9', rib: '#5c86a6', stem: '#586a73' }, // blue heirloom
  { skin: '#c85c33', rib: '#9d4620', stem: '#6f3f24' }, // deep red / warty
];
// Inner candle-light colors used by the carved cut-outs.
const GLOW = ['#ffb733', '#ff8a3d', '#74e34b', '#c479ff', '#5fe6d6'];
// Witch / wizard hat fabrics.
const HATC = ['#3a2a4d', '#1b1b22', '#6a3fa0', '#244a3a', '#7a2d2d'];
// Backgrounds: haunted purple, midnight, void, harvest orange, graveyard...
const BG = [
  '#2a1a3e', '#131530', '#0f0d1a', '#d9772b', '#b8531f', '#3a4740', '#2f4633',
  '#1e2a4a', '#5a1f24', '#22242a', '#47264f', '#163b3a', '#6a5a8c', '#f6d9a8',
];

// The ribbed pumpkin body (center ~120,131). Kept wide/round so the shared eye
// and mouth anchors sit comfortably inside it.
const pumpkin = (fill, rib) =>
  `<path d="M120 56 C92 56 70 66 60 92 C50 116 52 152 66 176 C80 200 100 206 120 206 ` +
  `C140 206 160 200 174 176 C188 152 190 116 180 92 C170 66 148 56 120 56 Z" ` +
  `fill="${fill}" stroke="${S}" stroke-width="${W}"/>` +
  `<g fill="none" stroke="${rib}" stroke-width="5" stroke-linecap="round" opacity="0.5">` +
  `<path d="M96 64 C82 98 82 164 96 198"/>` +
  `<path d="M144 64 C158 98 158 164 144 198"/>` +
  `<path d="M71 80 C61 110 61 154 73 186"/>` +
  `<path d="M169 80 C179 110 179 154 167 186"/>` +
  `</g>`;

// ---- shared expression building blocks (eye anchors cy 126, cx 98 / 142) ----
const eyeO = (cx, r = 10) =>
  `<circle cx="${cx}" cy="126" r="${r}" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx + 1}" cy="127" r="5" fill="${S}"/><circle cx="${cx - 2}" cy="123" r="1.8" fill="#fff"/>`;
const heart = (cx, cy) =>
  `<path d="M${cx} ${cy + 9} C${cx - 11} ${cy + 1} ${cx - 10} ${cy - 9} ${cx - 4.5} ${cy - 9} ` +
  `C${cx - 2} ${cy - 9} ${cx - 0.5} ${cy - 7} ${cx} ${cy - 4.5} C${cx + 0.5} ${cy - 7} ${cx + 2} ${cy - 9} ${cx + 4.5} ${cy - 9} ` +
  `C${cx + 10} ${cy - 9} ${cx + 11} ${cy + 1} ${cx} ${cy + 9} Z" fill="#e8476b" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const xeye = (cx, cy) =>
  `<path d="M${cx - 8} ${cy - 8} L${cx + 8} ${cy + 8} M${cx + 8} ${cy - 8} L${cx - 8} ${cy + 8}" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`;
const tear = (cx) =>
  `<path d="M${cx} 140 C${cx - 4} 150 ${cx - 4} 156 ${cx} 158 C${cx + 4} 156 ${cx + 4} 150 ${cx} 140 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;

// carved, candle-lit cut-outs (theme). glow = inner light color.
const triEye = (cx, glow) =>
  `<path d="M${cx - 16} 134 L${cx} 110 L${cx + 16} 134 Z" fill="${glow}" opacity="0.22"/>` +
  `<path d="M${cx - 12} 132 L${cx} 114 L${cx + 12} 132 Z" fill="${glow}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
  `<path d="M${cx - 5} 128 L${cx} 120 L${cx + 5} 128 Z" fill="#fff4c2" opacity="0.9"/>`;
const roundGlowEye = (cx, glow) =>
  `<circle cx="${cx}" cy="125" r="14" fill="${glow}" opacity="0.2"/>` +
  `<circle cx="${cx}" cy="125" r="10" fill="${glow}" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx - 1}" cy="123" r="4.5" fill="#fff4c2" opacity="0.9"/>`;
const carvedGrin = (fx) =>
  `<path d="M84 154 Q120 148 156 154 Q152 184 120 192 Q88 184 84 154 Z" fill="${fx.glow}" opacity="0.26"/>` +
  `<path d="M88 156 Q120 150 152 156 Q149 180 120 188 Q91 180 88 156 Z" fill="${fx.glow}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
  `<g fill="${fx.skin}" stroke="${S}" stroke-width="2" stroke-linejoin="round">` +
  `<path d="M100 155 L108 170 L116 155 Z"/><path d="M124 155 L132 170 L140 155 Z"/>` +
  `<path d="M112 188 L120 176 L128 188 Z"/></g>` +
  `<path d="M100 159 Q120 156 140 159 Q138 173 120 178 Q102 173 100 159 Z" fill="#fff2b0" opacity="0.45"/>`;
const carvedLantern = (fx) =>
  `<path d="M90 156 Q120 150 150 156 L150 176 Q120 188 90 176 Z" fill="${fx.glow}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
  `<g fill="${fx.skin}" stroke="${S}" stroke-width="1.8" stroke-linejoin="round">` +
  `<path d="M98 156 L104 168 L110 156 Z"/><path d="M116 156 L122 170 L128 156 Z"/><path d="M134 156 L140 168 L146 156 Z"/></g>` +
  `<path d="M96 160 Q120 156 144 160" fill="none" stroke="#fff2b0" stroke-width="2" opacity="0.5"/>`;

// EYES — 2 carved glowing themes + the avataaars-grade set. Take fx {glow,skin}.
const EYES = [
  (fx) => triEye(98, fx.glow) + triEye(142, fx.glow),
  (fx) => roundGlowEye(98, fx.glow) + roundGlowEye(142, fx.glow),
  () => heart(98, 126) + heart(142, 126),
  () => xeye(98, 126) + xeye(142, 126),
  () => eyeO(98) + eyeO(142) + tear(92) + tear(148),
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142),
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="97" cy="128" r="4.5" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="128" r="4.5" fill="${S}"/>`,
  () => `<path d="M88 123 Q98 132 108 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 123 Q142 132 152 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="5" fill="${S}"/>`,
];

const BROWS = [
  () => '',
  () => '',
  () => '',
  () => `<path d="M84 106 L108 112" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M156 106 L132 112" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  () => `<path d="M84 108 h24" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M132 108 h24" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
];

const NOSE = [
  () => '',
  (fx) => `<path d="M112 150 L120 132 L128 150 Z" fill="${fx.glow}" opacity="0.22"/><path d="M114 148 L120 136 L126 148 Z" fill="${fx.glow}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  () => `<path d="M120 134 q-5 10 -2 14 q2 3 4 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
];

// MOUTH — 2 carved themes + the avataaars-grade set (vomit = spewing pumpkin
// guts, plus scream, tongue, grimace, eating, sad, serious, disbelief...).
const MOUTH = [
  (fx) => carvedGrin(fx),
  (fx) => carvedLantern(fx),
  () => `<path d="M104 163 Q120 179 136 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M100 160 Q120 166 140 160 Q138 186 120 188 Q102 186 100 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#fff"/>`,
  () => `<rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // vomit — spewing pumpkin guts (orange stream studded with pale seeds)
  () => `<path d="M103 158 Q120 150 137 158 Q137 172 120 176 Q103 172 103 158 Z" fill="#7a2f12" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M108 165 C104 180 104 194 108 202 Q120 210 132 202 C136 194 136 180 132 165 Q120 172 108 165 Z" fill="#e8862a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="115" cy="185" rx="2.6" ry="4" fill="#f6e3bf"/><ellipse cx="126" cy="192" rx="2.4" ry="3.6" fill="#f6e3bf"/>` +
    `<circle cx="108" cy="206" r="3" fill="#e8862a" stroke="${S}" stroke-width="2"/><circle cx="132" cy="204" r="2.6" fill="#e8862a" stroke="${S}" stroke-width="2"/>`,
  // scream
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 174 132 184 Q120 190 108 184 Z" fill="#e5738a"/>`,
  // eating — puffed cheeks tinted with the pumpkin skin
  (fx) => `<circle cx="95" cy="161" r="13" fill="${fx.skin}" stroke="${S}" stroke-width="3.5"/><circle cx="145" cy="161" r="13" fill="${fx.skin}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="90" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/><ellipse cx="140" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/>`,
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M104 167 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

const CHEEKS = [
  () => '',
  () => '',
  () => `<ellipse cx="80" cy="150" rx="10" ry="6" fill="#ff7a3d" opacity="0.4"/><ellipse cx="160" cy="150" rx="10" ry="6" fill="#ff7a3d" opacity="0.4"/>`,
];

// TOP — the natural top of the gourd: a curly stem (+leaf), a lit candle, or a
// perched bat. Hidden when a hat is worn. Takes the pumpkin stem color.
const leaf = (x, y, rot) =>
  `<path d="M${x} ${y} C${x - 15} ${y - 5} ${x - 18} ${y - 20} ${x - 6} ${y - 25} C${x - 2} ${y - 15} ${x + 5} ${y - 9} ${x} ${y} Z" fill="#5a9a3a" stroke="${S}" stroke-width="2.5" stroke-linejoin="round" transform="rotate(${rot} ${x} ${y})"/>`;
const TOP = [
  (sc) => `<path d="M120 58 C118 44 106 42 110 30 C113 21 126 22 126 32" fill="none" stroke="${sc}" stroke-width="9" stroke-linecap="round"/>`,
  (sc) => `<path d="M120 58 C118 44 106 42 110 30 C113 21 126 22 126 32" fill="none" stroke="${sc}" stroke-width="9" stroke-linecap="round"/>` + leaf(112, 50, -18),
  (sc) => `<path d="M120 58 L120 30" stroke="${sc}" stroke-width="9" stroke-linecap="round"/><path d="M120 34 h-8 M120 42 h-8 M120 38 h8" stroke="${sc}" stroke-width="3" stroke-linecap="round"/>` + leaf(132, 48, 20),
  (sc) => `<path d="M120 58 C122 42 108 40 114 28 C118 20 130 22 128 34" fill="none" stroke="${sc}" stroke-width="9" stroke-linecap="round"/>` + leaf(106, 50, -24) + leaf(134, 50, 22),
  // lit candle stub
  () => `<rect x="113" y="36" width="14" height="22" rx="2" fill="#f4ead0" stroke="${S}" stroke-width="3"/>` +
    `<path d="M120 36 C126 28 116 22 120 12 C128 20 130 32 120 36 Z" fill="#ffb733" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>` +
    `<path d="M120 30 C123 26 118 22 120 17 C124 22 124 28 120 30 Z" fill="#fff2b0"/>`,
  // perched bat
  () => `<g fill="#1b1b22" stroke="${S}" stroke-width="2" stroke-linejoin="round"><ellipse cx="120" cy="44" rx="9" ry="7"/>` +
    `<path d="M120 44 C108 34 96 36 90 44 C98 44 100 50 108 48 C112 52 118 50 120 46 Z"/>` +
    `<path d="M120 44 C132 34 144 36 150 44 C142 44 140 50 132 48 C128 52 122 50 120 46 Z"/>` +
    `<path d="M114 38 L112 32 M126 38 L128 32" stroke="${S}" stroke-width="2"/></g>` +
    `<circle cx="116" cy="43" r="1.4" fill="#ffb733"/><circle cx="124" cy="43" r="1.4" fill="#ffb733"/>`,
];

// HAT — a single wide silhouette that covers the dome (hat rule). Hides the top.
const HAT = [
  () => '',
  () => '',
  () => '',
  // witch hat
  (c) => `<ellipse cx="120" cy="72" rx="94" ry="17" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M120 8 C112 30 98 56 86 70 Q120 60 154 70 C142 56 128 30 120 8 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M90 62 Q120 54 150 62 L152 70 Q120 62 88 70 Z" fill="#ffb733"/>` +
    `<rect x="113" y="60" width="14" height="9" fill="#e8c24a" stroke="${S}" stroke-width="1.5"/>`,
  // wizard hat (bent tip + stars)
  (c) => `<ellipse cx="120" cy="72" rx="86" ry="15" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
    `<path d="M120 10 C118 32 104 58 92 70 Q120 62 150 70 C138 58 126 34 130 14 C132 8 124 6 120 10 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<g fill="#ffd23f"><circle cx="110" cy="46" r="2.4"/><circle cx="124" cy="34" r="2"/><circle cx="118" cy="58" r="1.8"/></g>`,
  // wide bat-wing hat
  (c) => `<path d="M28 74 Q60 58 120 58 Q180 58 212 74 Q190 66 168 74 Q150 60 132 72 Q120 58 108 72 Q90 60 72 74 Q50 66 28 74 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M120 58 C120 46 112 42 118 32 C122 26 130 28 128 36" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`,
];

// ACCESSORY — spooky props around the pumpkin. Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  () => '',
  // bat flying, top-left
  () => `<g fill="#1b1b22" stroke="${S}" stroke-width="2" stroke-linejoin="round" transform="translate(46 50)"><ellipse cx="0" cy="0" rx="7" ry="5"/><path d="M0 0 C-10 -8 -20 -6 -26 0 C-18 0 -16 6 -8 4 C-4 8 0 4 0 2 Z"/><path d="M0 0 C10 -8 20 -6 26 0 C18 0 16 6 8 4 C4 8 0 4 0 2 Z"/></g>`,
  // spider on a thread from the top
  () => `<line x1="176" y1="0" x2="176" y2="58" stroke="${S}" stroke-width="1.5"/><g transform="translate(176 66)" stroke="${S}" stroke-width="2" fill="#1b1b22"><path d="M-8 -4 L-16 -8 M-8 0 L-18 0 M-8 4 L-16 8 M8 -4 L16 -8 M8 0 L18 0 M8 4 L16 8" fill="none"/><circle cx="0" cy="0" r="8"/><circle cx="-3" cy="-2" r="1.4" fill="#fff"/><circle cx="3" cy="-2" r="1.4" fill="#fff"/></g>`,
  // candy corn, lower-right
  () => `<g transform="translate(198 172) rotate(12)" stroke="${S}" stroke-width="2" stroke-linejoin="round"><path d="M0 -24 L4 -6 L-4 -6 Z" fill="#ffffff"/><path d="M-4 -6 L4 -6 L8 12 L-8 12 Z" fill="#ff8a3d"/><path d="M-8 12 L8 12 L11 24 L-11 24 Z" fill="#f4c430"/></g>`,
  // little ghost, right side
  () => `<g transform="translate(196 150)" fill="#f4f0ea" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M0 -16 C-12 -16 -16 -6 -16 6 L-16 22 L-10 16 L-4 22 L2 16 L8 22 L16 16 L16 6 C16 -6 12 -16 0 -16 Z"/><circle cx="-6" cy="-2" r="2.5" fill="${S}"/><circle cx="6" cy="-2" r="2.5" fill="${S}"/></g>`,
  // candle glowing, lower-left
  () => `<g transform="translate(46 200)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><ellipse cx="0" cy="-24" rx="16" ry="12" fill="#ffb733" stroke="none" opacity="0.35"/><rect x="-8" y="-6" width="16" height="30" rx="2" fill="#f4ead0"/><path d="M0 -6 C5 -12 -3 -18 0 -26 C7 -18 9 -10 0 -6 Z" fill="#ffb733"/></g>`,
];

const CATS = {
  bg: BG, pumpkin: PUMPKIN, glow: GLOW, hatColor: HATC,
  cheeks: CHEEKS, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH,
  top: TOP, hat: HAT, accessory: ACCESSORY,
};

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const pk = p('pumpkin');
  const glow = p('glow');
  const hatc = p('hatColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const fx = { glow, skin: pk.skin };
  // A hat covers the dome, so hide the natural stem/candle under it.
  const hatFrag = p('hat')(hatc);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    pumpkin(pk.skin, pk.rib),
    p('cheeks')(),
    p('brows')(),
    p('eyes')(fx),
    p('nose')(fx),
    p('mouth')(fx),
    hatFrag ? '' : p('top')(pk.stem),
    hatFrag,
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
