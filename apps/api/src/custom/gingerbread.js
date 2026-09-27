/*!
 * "gingerbread" — seed-composed 2D avatar style. Gingerbread people: baked
 * cookie heads with a scalloped icing border and candy/icing features. Every
 * part is authored on the shared template (viewBox 0 0 240 240, face at cx=120,
 * eyes cy 126 at cx 98/142, mouth y158..172) so any dough + icing + topper
 * lines up. Expression-rich (avataaars-grade mouths and eyes) with icing/candy
 * themes. Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('gingerbread');
const S = '#3a2416';
const W = 4;

// Dough bases — correlated cookie color + its piped-icing color. Several bakes.
const DOUGH = [
  { skin: '#b06a2c', icing: '#fff4e6' }, // classic gingerbread
  { skin: '#7d4a1f', icing: '#f2ddc4' }, // dark molasses
  { skin: '#e6bd7e', icing: '#ffffff' }, // pale shortbread
  { skin: '#5a3620', icing: '#f4e2cf' }, // chocolate
  { skin: '#a85a2a', icing: '#ffe9d2' }, // spiced
  { skin: '#cf9042', icing: '#fffaf0' }, // golden honey
];
// Candy colors for buttons, gumdrops, cheeks and accents.
const CANDY = ['#e0403a', '#3fae5a', '#ee6fa0', '#f4c430', '#9b59b6', '#ef8a3c', '#4aa3df'];
// Backgrounds: cookie cream, festive red/green, cocoa, sugar white, warm...
const BG = [
  '#f6e3c5', '#b5322e', '#2f7d4f', '#4a2f1c', '#fbf6ee', '#e8b877', '#cfeede',
  '#1f5b3a', '#8e2b32', '#c98a4b', '#d3e7f0', '#6d4370', '#d98a3a',
];

const head = (skin) =>
  `<path d="M120 46 C168 46 196 82 196 122 C196 168 162 198 120 198 C78 198 44 168 44 122 C44 82 72 46 120 46 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// A hint of a body so the buttons and cuff read as a gingerbread person.
const body = (skin, icing, candy) =>
  `<path d="M60 240 L64 208 Q120 226 176 208 L180 240 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<path d="M66 210 q10 7 20 0 t20 0 t20 0 t20 0 t20 0" fill="none" stroke="${icing}" stroke-width="4" stroke-linecap="round"/>` +
  `<circle cx="120" cy="218" r="7" fill="${candy}" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="120" cy="234" r="7" fill="${candy}" stroke="${S}" stroke-width="3"/>`;

// Scalloped piped-icing border. Geometry (Q-bump scallops that bulge outward,
// peaks staying inside the cookie edge) is built once; only the color varies.
const ICING_D = (() => {
  const cx = 120, cy = 124, r = 60, n = 18, P = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    P.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]);
  }
  let d = `M ${P[0][0].toFixed(1)} ${P[0][1].toFixed(1)}`;
  for (let i = 0; i < n; i++) {
    const b = P[(i + 1) % n];
    const mx = (P[i][0] + b[0]) / 2, my = (P[i][1] + b[1]) / 2;
    const ox = cx + (mx - cx) * 1.17, oy = cy + (my - cy) * 1.17;
    d += ` Q ${ox.toFixed(1)} ${oy.toFixed(1)} ${b[0].toFixed(1)} ${b[1].toFixed(1)}`;
  }
  return d + ' Z';
})();
const icingBorder = (icing) =>
  `<path d="${ICING_D}" fill="none" stroke="${icing}" stroke-width="5.5" stroke-linejoin="round" stroke-linecap="round"/>`;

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

// candy-button eyes (sewn look) and piped icing-dot eyes (theme).
const buttonEye = (cx, candy) =>
  `<circle cx="${cx}" cy="126" r="11" fill="${candy}" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx}" cy="126" r="6" fill="none" stroke="${S}" stroke-width="1.5"/>` +
  `<path d="M${cx - 3} 123 L${cx + 3} 129 M${cx + 3} 123 L${cx - 3} 129" stroke="${S}" stroke-width="1.5" stroke-linecap="round"/>` +
  `<circle cx="${cx - 3}" cy="123" r="1.1" fill="${S}"/><circle cx="${cx + 3}" cy="123" r="1.1" fill="${S}"/>` +
  `<circle cx="${cx - 3}" cy="129" r="1.1" fill="${S}"/><circle cx="${cx + 3}" cy="129" r="1.1" fill="${S}"/>`;
const icingDotEye = (cx, icing) =>
  `<circle cx="${cx}" cy="126" r="8" fill="${icing}" stroke="${S}" stroke-width="2.5"/><circle cx="${cx}" cy="126" r="3" fill="${S}"/>`;

const gumdrop = (x, y, candy) =>
  `<path d="M${x - 11} ${y + 11} Q${x - 11} ${y - 13} ${x} ${y - 13} Q${x + 11} ${y - 13} ${x + 11} ${y + 11} Z" fill="${candy}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
  `<g fill="#ffffff" opacity="0.45"><circle cx="${x - 4}" cy="${y - 4}" r="1.5"/><circle cx="${x + 4}" cy="${y}" r="1.5"/><circle cx="${x - 1}" cy="${y + 5}" r="1.5"/></g>`;

// EYES — candy-button + icing-dot themes, then the avataaars-grade set.
const EYES = [
  (fx) => buttonEye(98, fx.candy) + buttonEye(142, fx.candy),
  (fx) => icingDotEye(98, fx.icing) + icingDotEye(142, fx.icing),
  () => heart(98, 126) + heart(142, 126),
  () => xeye(98, 126) + xeye(142, 126),
  () => eyeO(98) + eyeO(142) + tear(92) + tear(148),
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142),
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="97" cy="128" r="4.5" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="128" r="4.5" fill="${S}"/>`,
  () => `<path d="M88 123 Q98 132 108 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 123 Q142 132 152 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="5" fill="${S}"/>`,
];

// BROWS — piped icing eyebrows. Take fx {icing}.
const BROWS = [
  () => '',
  () => '',
  (fx) => `<path d="M86 106 q12 -6 24 -1" fill="none" stroke="${fx.icing}" stroke-width="5" stroke-linecap="round"/><path d="M130 105 q12 -5 24 1" fill="none" stroke="${fx.icing}" stroke-width="5" stroke-linecap="round"/>`,
  (fx) => `<path d="M86 107 h24" stroke="${fx.icing}" stroke-width="5" stroke-linecap="round"/><path d="M130 107 h24" stroke="${fx.icing}" stroke-width="5" stroke-linecap="round"/>`,
  (fx) => `<path d="M86 101 q12 -8 24 -2" fill="none" stroke="${fx.icing}" stroke-width="5" stroke-linecap="round"/><path d="M130 99 q12 -6 24 2" fill="none" stroke="${fx.icing}" stroke-width="5" stroke-linecap="round"/>`,
];

// NOSE — a gumdrop, an icing dot, or a cinnamon-candy dot.
const NOSE = [
  () => '',
  (fx) => gumdrop(120, 148, fx.candy),
  (fx) => `<circle cx="120" cy="146" r="4.5" fill="${fx.icing}" stroke="${S}" stroke-width="2"/>`,
  () => `<circle cx="120" cy="146" r="4" fill="#c0392b" stroke="${S}" stroke-width="2"/>`,
];

// MOUTH — licorice + gumdrop-button themes, plus the avataaars-grade set
// (vomit = spewing icing with sprinkles, scream, tongue, grimace, eating...).
const MOUTH = [
  // licorice smile (theme)
  () => `<path d="M102 162 Q120 181 138 162" fill="none" stroke="#1c130b" stroke-width="6" stroke-linecap="round"/>`,
  // gumdrop-button smile (theme) — a row of candy dots on a grin
  (fx) => `<g fill="${fx.candy}" stroke="${S}" stroke-width="2">` +
    `<circle cx="102" cy="163" r="4"/><circle cx="111" cy="170" r="4"/><circle cx="120" cy="172" r="4"/><circle cx="129" cy="170" r="4"/><circle cx="138" cy="163" r="4"/></g>`,
  // plain smile
  () => `<path d="M104 163 Q120 179 136 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big laugh
  () => `<path d="M100 160 Q120 166 140 160 Q138 186 120 188 Q102 186 100 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#fff"/>`,
  // grimace
  () => `<rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // vomit — spewing icing (cream stream studded with sprinkles)
  (fx) => `<path d="M104 158 Q120 150 136 158 Q136 172 120 176 Q104 172 104 158 Z" fill="#8a1f2b" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M109 165 C106 180 106 196 110 204 Q120 212 130 204 C134 196 134 180 131 165 Q120 172 109 165 Z" fill="${fx.icing}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<circle cx="112" cy="186" r="2.4" fill="#ee6fa0"/><circle cx="127" cy="194" r="2.2" fill="#3fae5a"/><circle cx="118" cy="199" r="2" fill="#4aa3df"/>` +
    `<circle cx="110" cy="206" r="3" fill="${fx.icing}" stroke="${S}" stroke-width="2"/><circle cx="130" cy="204" r="2.6" fill="${fx.icing}" stroke="${S}" stroke-width="2"/>`,
  // scream
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 174 132 184 Q120 190 108 184 Z" fill="#e5738a"/>`,
  // eating — puffed cheeks tinted with the cookie color
  (fx) => `<circle cx="95" cy="161" r="13" fill="${fx.skin}" stroke="${S}" stroke-width="3.5"/><circle cx="145" cy="161" r="13" fill="${fx.skin}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="90" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.3"/><ellipse cx="140" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.3"/>`,
  // sad frown
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat
  () => `<path d="M104 167 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

// CHEEKS — rosy gumdrop cheeks. Take fx {candy}.
const CHEEKS = [
  () => '',
  () => '',
  () => `<ellipse cx="80" cy="152" rx="10" ry="6" fill="#ee6f8f" opacity="0.45"/><ellipse cx="160" cy="152" rx="10" ry="6" fill="#ee6f8f" opacity="0.45"/>`,
  (fx) => `<circle cx="80" cy="152" r="9" fill="${fx.candy}" stroke="${S}" stroke-width="2.5"/><circle cx="160" cy="152" r="9" fill="${fx.candy}" stroke="${S}" stroke-width="2.5"/><circle cx="77" cy="149" r="2.5" fill="#ffffff" opacity="0.6"/><circle cx="157" cy="149" r="2.5" fill="#ffffff" opacity="0.6"/>`,
];

// TOP — piped icing "hair": swirl curls, a side sweep, a frosting soft-serve
// peak, or a zigzag crown. Hidden when a hat is worn. Takes the icing color.
const TOP = [
  (ic) => `<g fill="none" stroke="${ic}" stroke-width="6" stroke-linecap="round"><path d="M80 58 q-10 -12 2 -18 q10 -4 10 8"/><path d="M120 50 q-12 -10 0 -18 q12 -4 12 10"/><path d="M160 58 q10 -12 -2 -18 q-10 -4 -10 8"/></g>`,
  (ic) => `<g fill="none" stroke="${ic}" stroke-width="6" stroke-linecap="round"><path d="M72 62 q6 -16 26 -18 q22 -2 30 8"/><path d="M150 54 q10 -6 18 2"/></g>`,
  // frosting soft-serve swirl
  (ic) => `<g fill="${ic}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M104 56 Q104 40 120 40 Q136 40 136 56 Z"/><ellipse cx="120" cy="40" rx="13" ry="8"/><ellipse cx="120" cy="30" rx="9" ry="7"/><path d="M120 22 Q114 22 116 16 Q120 12 124 16 Q126 22 120 22 Z"/></g>`,
  // zigzag icing crown
  (ic) => `<path d="M52 58 L64 46 L76 58 L88 46 L100 58 L112 46 L124 58 L136 46 L148 58 L160 46 L172 58 L184 46" fill="none" stroke="${ic}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`,
  () => '',
  () => '',
];

// HAT — single wide silhouettes over the dome (hat rule). Hides the icing hair.
const HAT = [
  () => '',
  () => '',
  () => '',
  // santa hat — wide red cap draping to a pom, white fur brim
  () => `<path d="M44 80 Q56 44 120 44 C150 44 176 40 198 30 Q206 40 196 52 Q188 60 190 74 Q120 92 44 80 Z" fill="#c0392b" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M42 80 Q120 96 191 74 L193 86 Q120 104 40 90 Z" fill="#fff8ee" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<circle cx="201" cy="30" r="11" fill="#fff8ee" stroke="${S}" stroke-width="${W}"/>`,
  // candy-colored bobble hat with an icing scallop trim
  (c) => `<path d="M44 78 Q120 40 196 78 Q196 92 176 92 Q120 78 64 92 Q44 92 44 78 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M50 86 q10 8 20 0 t20 0 t20 0 t20 0 t20 0 t20 0" fill="none" stroke="#fff8ee" stroke-width="4" stroke-linecap="round"/>` +
    `<circle cx="120" cy="40" r="6" fill="#fff8ee" stroke="${S}" stroke-width="2.5"/>`,
];

// ACCESSORY — festive props. Take ctx {bg, candy, icing}. Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  () => '',
  // candy cane, right side
  () => `<g transform="translate(196 178) rotate(18)" stroke-linejoin="round"><path d="M0 26 L0 -8 Q0 -20 -12 -20 Q-22 -20 -22 -8" fill="none" stroke="${S}" stroke-width="13" stroke-linecap="round"/><path d="M0 26 L0 -8 Q0 -20 -12 -20 Q-22 -20 -22 -8" fill="none" stroke="#ffffff" stroke-width="9" stroke-linecap="round"/><path d="M0 26 L0 -8 Q0 -20 -12 -20 Q-22 -20 -22 -8" fill="none" stroke="#d0342c" stroke-width="9" stroke-linecap="round" stroke-dasharray="7 8"/></g>`,
  // gumdrop, lower-left
  (ctx) => `<g transform="translate(46 202)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M-16 16 Q-16 -14 0 -14 Q16 -14 16 16 Z" fill="${ctx.candy}"/></g><g fill="#ffffff" opacity="0.45" transform="translate(46 202)"><circle cx="-8" cy="-4" r="1.6"/><circle cx="4" cy="-8" r="1.6"/><circle cx="9" cy="2" r="1.6"/><circle cx="-3" cy="8" r="1.6"/></g>`,
  // a bite taken out of the head (comedy!) — erased to background + crumbs
  (ctx) => `<circle cx="190" cy="72" r="20" fill="${ctx.bg}"/>` +
    `<path d="M171 78 q5 -6 10 -1 q5 -6 10 -1 q5 -5 9 2" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<g fill="${S}"><circle cx="178" cy="92" r="2"/><circle cx="187" cy="98" r="1.6"/><circle cx="197" cy="90" r="1.6"/></g>`,
  // mug of cocoa with marshmallows, lower-right
  () => `<g transform="translate(198 200)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-16" y="-12" width="30" height="26" rx="4" fill="#efe1cf"/><path d="M14 -6 q13 0 13 10 q0 10 -13 10" fill="none"/><ellipse cx="-1" cy="-12" rx="15" ry="4" fill="#6f4326"/><circle cx="-6" cy="-12" r="2.5" fill="#fff8ee"/><circle cx="4" cy="-12" r="2.5" fill="#fff8ee"/><path d="M-8 -20 q4 -5 0 -10 M2 -20 q4 -5 0 -10" fill="none" stroke="#d8c8b6" stroke-width="2"/></g>`,
  // holly sprig, top-left
  () => `<g transform="translate(50 60)" stroke="${S}" stroke-width="2" stroke-linejoin="round"><path d="M0 2 Q-14 -4 -18 -16 Q-6 -14 0 -4 Q6 -14 18 -16 Q14 -4 0 2 Z" fill="#2f7d4f"/><circle cx="-4" cy="4" r="3.5" fill="#d0342c"/><circle cx="4" cy="5" r="3.5" fill="#d0342c"/><circle cx="0" cy="-2" r="3.5" fill="#d0342c"/></g>`,
];

const CATS = {
  bg: BG, dough: DOUGH, candy: CANDY,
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
  const dough = p('dough');
  const candy = p('candy');
  const bg = normColor(options.backgroundColor) || p('bg');
  const fx = { candy, icing: dough.icing, skin: dough.skin };
  // A hat covers the dome, so hide the piped icing "hair" under it.
  const hatFrag = p('hat')(candy);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    body(dough.skin, dough.icing, candy),
    head(dough.skin) + icingBorder(dough.icing),
    p('cheeks')(fx),
    p('brows')(fx),
    p('eyes')(fx),
    p('nose')(fx),
    p('mouth')(fx),
    hatFrag ? '' : p('top')(dough.icing),
    hatFrag,
    p('accessory')({ bg, candy, icing: dough.icing }),
  ];
  return svgDoc(options.size, layers);
}
