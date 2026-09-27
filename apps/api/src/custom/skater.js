/*!
 * "skater" — seed-composed 2D avatar style. Street skateboarders: round
 * skate helmets plastered in stickers, backwards caps or messy hair, a
 * bandaid on the cheek and scraped-knee energy, graphic tees / flannels /
 * hoodies, a deck by the shoulder, a kickflip arc, a traffic cone and
 * spilled fries — with avataaars-grade expressions (vomit, scream, dizzy
 * X-X after a bail, chipped-tooth grin). Authored on the shared template
 * (viewBox 0 0 240 240, face at cx=120) so every combination fits. Add
 * entries to any array for variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('skater');
const S = '#221a14';
const W = 4;

const SKIN = ['#ffdbb4', '#f8d3b0', '#f1c27d', '#eab188', '#e0ac69', '#d29b68', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21', '#4a2e1c'];
const HAIRC = ['#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#b34a3a', '#caa14a', '#e6c878', '#e8e8e8', '#3aa0a0', '#5b6cc4', '#d76fb0'];
// Street backdrops — concrete greys, sunset park, teal ramp, brick, olive, dusk.
const BG = ['#c9ccd2', '#b4b8bf', '#dfe2e6', '#ffb26b', '#ff9a76', '#f4a83a', '#2ec4b6', '#49b8ad', '#c96a4a', '#b0543f', '#8a9a5b', '#7a8450', '#5b6472', '#e8d8b0'];
const HELMC = ['#d64545', '#2e86de', '#232323', '#f2f2f2', '#2ecc71', '#8e44ad', '#f39c12', '#e84393'];
const SHIRTC = ['#d64545', '#2e86de', '#2f2f2f', '#f2ede4', '#2a9d8f', '#8e44ad', '#e0a000', '#5b8bd0'];
const ACCENTC = ['#f5d76e', '#66d9d1', '#ff8fa3', '#f2f2f2', '#f07830', '#7ac74f', '#5b6cc4'];

const neck = (skin) =>
  `<path d="M104 194 L104 214 Q120 222 136 214 L136 194 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const gw = (inner) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${inner}</g>`;

// Small expression building blocks (shared eye anchors: cy 126, cx 98 / 142).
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

// Little sticker / deck-art shapes.
const spark = (x, y, c, k = 1) =>
  `<g transform="translate(${x} ${y}) scale(${k})"><path d="M0 -8 L2.4 -2.4 L8 0 L2.4 2.4 L0 8 L-2.4 2.4 L-8 0 L-2.4 -2.4 Z" fill="${c}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/></g>`;
const bolt = (x, y, c, k = 1) =>
  `<g transform="translate(${x} ${y}) scale(${k})"><path d="M2 -10 L-5 2 L-1 2 L-3 10 L5 -2 L1 -2 Z" fill="${c}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/></g>`;

// Helmet building blocks. The shell base spans x50..190 (head is x55..185 at
// y94) so the round dome + rim read as ONE wide silhouette hugging the head —
// never a narrow crown with a skullcap poking out behind.
const shell = (c) =>
  `<path d="M52 100 C52 54 86 34 120 34 C154 34 188 54 188 100 Z" fill="${c}"/>` +
  `<rect x="50" y="92" width="140" height="13" rx="6.5" fill="${c}"/>`;
const shellShade =
  `<rect x="50" y="92" width="140" height="13" rx="6.5" fill="#00000014"/>` +
  `<ellipse cx="98" cy="60" rx="4.5" ry="8" fill="#00000030" transform="rotate(-14 98 60)"/>` +
  `<ellipse cx="120" cy="54" rx="4.5" ry="8" fill="#00000030"/>` +
  `<ellipse cx="142" cy="60" rx="4.5" ry="8" fill="#00000030" transform="rotate(14 142 60)"/>`;
const capDome = (c) => `<path d="M54 98 C54 58 88 40 120 40 C152 40 186 58 186 98 Z" fill="${c}"/>`;
const capBill = (c) => `<path d="M182 70 L224 62 Q231 76 224 90 L184 96 Z" fill="${c}"/>`;
const capTrim = (hc) =>
  `<path d="M120 41 C104 52 96 72 96 96 M120 41 C136 52 144 72 144 96" fill="none" stroke="${S}" stroke-width="2" opacity="0.35"/>` +
  `<rect x="106" y="88" width="28" height="8" rx="4" fill="#00000032"/>` +
  `<circle cx="120" cy="41" r="4.5" fill="${hc}" stroke="${S}" stroke-width="2.5"/>`;

// HAT — skate helmets (several sticker jobs) and backwards caps. Takes
// (hc, ac). A couple of none entries let the messy hair show.
const HAT = [
  () => '',
  () => '',
  // plain shell with vents
  (hc) => gw(shell(hc)) + shellShade,
  // stickered up — dot + star
  (hc, ac) => gw(shell(hc)) + shellShade +
    `<circle cx="90" cy="68" r="8" fill="${ac}" stroke="${S}" stroke-width="2.5"/>` + spark(148, 62, ac, 1),
  // lightning bolt sticker
  (hc, ac) => gw(shell(hc)) + shellShade + bolt(142, 60, ac, 1.4),
  // racing stripe over the crown
  (hc, ac) => gw(shell(hc)) + `<path d="M110 97 L110 44 Q120 34 130 44 L130 97 Z" fill="${ac}" stroke="${S}" stroke-width="2"/>` + shellShade,
  // checkered rim band
  (hc) => gw(shell(hc)) +
    `${Array.from({ length: 10 }, (_, i) =>
      `<rect x="${54 + i * 13.2}" y="92" width="13.2" height="6.5" fill="${i % 2 ? '#f2f2f2' : '#1c1c1c'}"/>` +
      `<rect x="${54 + i * 13.2}" y="98.5" width="13.2" height="6.5" fill="${i % 2 ? '#1c1c1c' : '#f2f2f2'}"/>`).join('')}` +
    `<rect x="50" y="92" width="140" height="13" rx="6.5" fill="none" stroke="${S}" stroke-width="3"/>` +
    `<ellipse cx="120" cy="54" rx="4.5" ry="8" fill="#00000030"/>`,
  // backwards cap
  (hc) => gw(capDome(hc) + capBill(hc)) + capTrim(hc),
  // backwards cap, two-tone bill
  (hc, ac) => gw(capDome(hc) + capBill(ac)) + capTrim(ac),
];

// HAIR — messy skater mops, shown only when there is no helmet/cap. Takes (c).
const HAIR = [
  // shaggy layered (jagged ends)
  (c) => `<path d="M50 122 C50 68 82 42 120 42 C158 42 190 68 190 122 C186 112 178 110 172 116 C168 106 158 112 154 120 C150 108 140 112 138 120 C132 108 122 112 120 118 C116 108 106 112 102 120 C98 108 88 112 86 120 C82 108 72 110 68 116 C62 110 54 112 50 122 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // center-part curtains
  (c) => `<path d="M52 120 C50 70 84 44 120 44 C156 44 190 70 188 120 C182 98 172 92 164 96 C160 72 124 66 120 94 C116 66 80 72 76 96 C68 92 58 98 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // curly mop
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="72" cy="78" r="24"/><circle cx="104" cy="60" r="26"/><circle cx="140" cy="60" r="26"/><circle cx="170" cy="80" r="22"/><path d="M56 110 C56 74 84 48 120 48 C156 48 186 74 186 110 C186 94 170 84 150 86 C150 70 90 70 90 86 C70 84 56 94 56 110 Z"/></g>`,
  // buzz cut
  (c) => `<path d="M56 118 C56 72 84 46 120 46 C156 46 184 72 184 118 C184 104 172 92 150 92 C150 80 90 80 90 92 C68 92 56 104 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" opacity="0.9"/>`,
  // afro
  (c) => `<circle cx="120" cy="70" r="60" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M60 120 C60 120 60 96 74 88 C110 84 130 84 166 88 C180 96 180 120 180 120 Z" fill="${c}"/>`,
  // spiky
  (c) => `<path d="M50 120 L64 70 L82 100 L96 56 L116 96 L126 52 L146 98 L162 64 L178 104 L190 120 C190 78 160 40 120 40 C80 40 50 78 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // long flow past the ears
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M50 118 C50 68 84 42 120 42 C156 42 190 68 190 118 C186 96 176 90 166 94 C162 72 120 66 120 92 C120 66 78 72 74 94 C64 90 54 96 50 118 Z"/><path d="M52 112 C46 156 48 192 56 214 L74 210 C66 186 62 150 66 116 Z"/><path d="M188 112 C194 156 192 192 184 214 L166 210 C174 186 178 150 174 116 Z"/></g>`,
  // mohawk
  (c) => `<path d="M102 88 L106 30 L113 58 L120 22 L127 58 L134 30 L138 88 Q120 76 102 88 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M74 100 C86 88 154 88 166 100 C150 92 90 92 74 100 Z" fill="${c}" opacity="0.5"/>`,
];

const BROWS = [
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // worried, uneven
  () => `<path d="M86 104 q12 6 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 106 q12 -4 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // angled cross
  () => `<path d="M88 103 l22 4" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 107 l22 -4" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // raised / surprised
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thick and bold
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

// EYES — avataaars-grade expression set (hearts, dizzy X-X after a bail…).
const EYES = [
  // round open
  () => eyeO(98) + eyeO(142),
  // hearts — in love with a fresh deck
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X — right after a bail
  () => xeye(98, 126) + xeye(142, 126),
  // crying — slammed on the rail
  () => eyeO(98) + eyeO(142) + tear(92) + tear(148),
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142),
  // squint-happy closed
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="97" cy="128" r="4.5" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="128" r="4.5" fill="${S}"/>`,
  // closed content arcs
  () => `<path d="M88 123 Q98 132 108 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 123 Q142 132 152 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side glance — scoping the security guard
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="5" fill="${S}"/>`,
  // determined drop-in stare (theme)
  () => `<path d="M86 118 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="99" cy="127" r="4.5" fill="${S}"/><path d="M130 118 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="141" cy="127" r="4.5" fill="${S}"/>`,
];

const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M114 144 q6 5 12 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="114" cy="143" r="1.6" fill="${S}"/><circle cx="126" cy="143" r="1.6" fill="${S}"/>`,
];

// MOUTH — the full avataaars-grade set. Takes (skin) for the puffed-cheek
// eating variant; the rest ignore it. Index 5 is vomit, 6 is scream.
const MOUTH = [
  // smile
  () => `<path d="M104 163 Q120 179 136 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // open laugh
  () => `<path d="M100 160 Q120 166 140 160 Q138 186 120 188 Q102 186 100 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#fff"/>`,
  // big toothy grin
  () => `<path d="M100 162 Q120 184 140 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 162 h40" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M112 163 v8 M120 163 v10 M128 163 v8" stroke="${S}" stroke-width="1.5"/>`,
  // grimace — wide rectangle with a teeth grid
  () => `<rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // vomit — cartoonish light-green stream over the chin (index 5)
  () => `<path d="M103 158 Q120 150 137 158 Q137 172 120 176 Q103 172 103 158 Z" fill="#7a2233" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M109 165 C106 178 105 190 108 199 Q120 207 132 199 C135 190 134 178 131 165 Q120 172 109 165 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="186" rx="2.6" ry="3.4" fill="#7cc94e"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#7cc94e"/>` +
    `<circle cx="107" cy="205" r="3" fill="#a8e05f" stroke="${S}" stroke-width="2"/><circle cx="133" cy="203" r="2.6" fill="#a8e05f" stroke="${S}" stroke-width="2"/>`,
  // scream — huge dark open mouth (index 6)
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 174 132 184 Q120 190 108 184 Z" fill="#e5738a"/>`,
  // eating / chewing — puffed cheeks and a wavy closed mouth (takes skin)
  (c) => `<circle cx="95" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="145" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="90" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/><ellipse cx="140" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/>`,
  // sad frown
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M104 167 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy line
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // chipped-tooth grin — souvenir from a bail (theme)
  () => `<path d="M100 162 Q120 184 140 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 162 h40" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M124 163 h9 l-1.5 7 q-4 2.5 -7.5 0 Z" fill="#5a2430"/><path d="M112 163 v7" stroke="${S}" stroke-width="1.5"/>`,
];

// MARKS — bandaids and scrapes (that scraped-knee energy). Mostly none.
const bandaid = (x, y, rot) =>
  `<g transform="translate(${x} ${y}) rotate(${rot})">` +
  `<rect x="-15" y="-7" width="30" height="14" rx="7" fill="#e8c9a2" stroke="${S}" stroke-width="2.5"/>` +
  `<rect x="-5.5" y="-4.5" width="11" height="9" rx="2" fill="#d8b184"/>` +
  `<circle cx="-10" cy="0" r="1" fill="#b08d5f"/><circle cx="10" cy="0" r="1" fill="#b08d5f"/></g>`;
const strip = (rot) =>
  `<g transform="rotate(${rot})"><rect x="-13" y="-4.5" width="26" height="9" rx="4.5" fill="#e8c9a2" stroke="${S}" stroke-width="2.2"/><rect x="-4.5" y="-3" width="9" height="6" rx="1.5" fill="#d8b184"/></g>`;
const scrapeL = `<g stroke="#c34a3a" stroke-width="2.5" stroke-linecap="round" opacity="0.85"><path d="M76 145 l13 9 M84 141 l13 9 M72 153 l13 9"/></g>`;
const scrapeR = `<g stroke="#c34a3a" stroke-width="2.5" stroke-linecap="round" opacity="0.85"><path d="M144 145 l13 9 M152 141 l13 9 M140 153 l13 9"/></g>`;
const MARKS = [
  () => '',
  () => '',
  // bandaid on the cheek
  () => bandaid(83, 151, -16),
  // bandaid on the chin
  () => bandaid(110, 191, -6),
  // crossed strips on the cheekbone
  () => `<g transform="translate(157 149)">${strip(40)}${strip(-40)}</g>`,
  // cheek scrape
  () => scrapeL,
  // the full wipeout — bandaid + scrape
  () => bandaid(83, 151, -16) + scrapeR,
];

// COLLAR — skate outfits. Takes (shirt, accent).
const shoulders = (c) => `<path d="M54 240 L56 206 C84 222 156 222 184 206 L186 240 Z" fill="${c}"/>`;
const crewNeck = `<path d="M102 207 Q120 221 138 207" fill="none"/>`;
const COLLAR = [
  // graphic tee — star
  (sc, ac) => gw(shoulders(sc) + crewNeck) + spark(120, 228, ac, 1.1),
  // graphic tee — bolt
  (sc, ac) => gw(shoulders(sc) + crewNeck) + bolt(120, 228, ac, 1.3),
  // hoodie with drawstrings
  (sc, ac) => gw(shoulders(sc) + `<path d="M86 216 Q120 196 154 216 L150 228 Q120 210 90 228 Z" fill="${sc}"/>`) +
    `<path d="M110 222 l-2 14 M130 222 l2 14" stroke="${S}" stroke-width="2.5"/>` +
    `<circle cx="107.5" cy="238" r="2.5" fill="${ac}" stroke="${S}" stroke-width="1.5"/><circle cx="132.5" cy="238" r="2.5" fill="${ac}" stroke="${S}" stroke-width="1.5"/>`,
  // zip hoodie
  (sc) => gw(shoulders(sc) + `<path d="M86 216 Q120 198 154 216 L150 228 Q120 212 90 228 Z" fill="${sc}"/>`) +
    `<path d="M120 216 v24" stroke="#00000055" stroke-width="3"/><rect x="116.5" y="220" width="7" height="10" rx="2" fill="#e8e8e8" stroke="${S}" stroke-width="2"/>`,
  // flannel tied around the shoulders (over a tee)
  (sc) => gw(shoulders(sc) +
    `<path d="M56 224 C88 208 152 208 184 224 L186 240 L54 240 Z" fill="#b03a30"/>` +
    `<path d="M112 220 l-8 18 l10 -2 Z" fill="#b03a30"/><path d="M128 220 l8 18 l-10 -2 Z" fill="#b03a30"/>`) +
    `<g stroke="#5e1f1a" stroke-width="3" opacity="0.6"><path d="M72 216 l4 24 M96 211 l2 29 M120 210 v30 M144 211 l-2 29 M168 216 l-4 24"/></g>` +
    `<g stroke="#f2d8a0" stroke-width="2" opacity="0.5"><path d="M58 226 q62 -16 124 0 M56 234 q64 -16 128 0"/></g>`,
  // tee with a smiley patch
  (sc, ac) => gw(shoulders(sc) + crewNeck) +
    `<circle cx="120" cy="228" r="9" fill="${ac}" stroke="${S}" stroke-width="2.5"/><circle cx="116.5" cy="226" r="1.4" fill="${S}"/><circle cx="123.5" cy="226" r="1.4" fill="${S}"/><path d="M115 230 q5 5 10 0" fill="none" stroke="${S}" stroke-width="2" stroke-linecap="round"/>`,
];

// ACCESSORY — decks, a kickflip arc, a cone, spilled fries. Takes (ac). Mostly none.
const deckWrap = (base, art) =>
  `<g transform="translate(206 178) rotate(7)">` +
  `<rect x="-13" y="-64" width="26" height="150" rx="13" fill="${base}" stroke="${S}" stroke-width="3.5"/>` +
  art + `</g>`;
const ACCESSORY = [
  () => '',
  () => '',
  // deck by the shoulder — striped base art
  (ac) => deckWrap(ac, `<path d="M-13 -30 L13 -42 M-13 -12 L13 -24 M-13 6 L13 -6" stroke="#f5efe2" stroke-width="5" opacity="0.9"/>`),
  // deck — star base art
  (ac) => deckWrap(ac, spark(0, -34, '#f2f2f2', 1.2) + spark(0, 2, '#f2f2f2', 0.75)),
  // deck — checkerboard base art
  () => deckWrap('#f2f2f2',
    Array.from({ length: 6 }, (_, i) =>
      `<rect x="-11" y="${-58 + i * 16}" width="11" height="16" fill="${i % 2 ? '#f2f2f2' : '#1c1c1c'}"/>` +
      `<rect x="0" y="${-58 + i * 16}" width="11" height="16" fill="${i % 2 ? '#1c1c1c' : '#f2f2f2'}"/>`).join('') +
    `<rect x="-13" y="-64" width="26" height="150" rx="13" fill="none" stroke="${S}" stroke-width="3.5"/>`),
  // kickflip motion arc
  () => `<g transform="translate(44 58)">` +
    `<path d="M-28 24 A34 34 0 0 1 24 12" fill="none" stroke="${S}" stroke-width="3" stroke-dasharray="7 6" opacity="0.55"/>` +
    `<g transform="rotate(-22)"><rect x="-21" y="-6" width="42" height="9" rx="4.5" fill="#caa14a" stroke="${S}" stroke-width="2.5"/><circle cx="-12" cy="7" r="3.5" fill="#f2f2f2" stroke="${S}" stroke-width="2"/><circle cx="12" cy="7" r="3.5" fill="#f2f2f2" stroke="${S}" stroke-width="2"/></g>` +
    spark(-32, -8, '#f5d76e', 0.6) + spark(30, -16, '#f5d76e', 0.5) + `</g>`,
  // traffic cone
  () => `<g transform="translate(36 206)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M0 -34 L13 24 L-13 24 Z" fill="#f07830"/><path d="M-7 -6 L7 -6 L9 4 L-9 4 Z" fill="#fff" stroke="none"/><rect x="-20" y="24" width="40" height="9" rx="4" fill="#f07830"/></g>`,
  // spilled fries
  () => `<g transform="translate(42 208)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round">` +
    `<g fill="#f5c542"><rect x="-10" y="-26" width="7" height="22" rx="3" transform="rotate(-14 -6 -15)"/><rect x="-2" y="-30" width="7" height="26" rx="3"/><rect x="6" y="-26" width="7" height="22" rx="3" transform="rotate(12 9 -15)"/><rect x="20" y="8" width="7" height="20" rx="3" transform="rotate(74 23 18)"/><rect x="-28" y="12" width="7" height="18" rx="3" transform="rotate(-70 -24 21)"/></g>` +
    `<path d="M-13 -8 L-9 18 L9 18 L13 -8 Z" fill="#d64545" stroke-width="3"/><path d="M-9 -2 h18" stroke="#fff" stroke-width="3" opacity="0.7"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, helmetColor: HELMC, shirtColor: SHIRTC, accentColor: ACCENTC, hat: HAT, hair: HAIR, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, marks: MARKS, collar: COLLAR, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const helmC = p('helmetColor');
  const shirtC = p('shirtColor');
  const accentC = p('accentColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // The helmet/cap hides the hair so mohawks and mops don't poke through it.
  const hatFrag = p('hat')(helmC, accentC);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    neck(skin),
    ears(skin),
    head(skin),
    p('collar')(shirtC, accentC),
    p('marks')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    hatFrag ? '' : p('hair')(hairc),
    hatFrag,
    p('accessory')(accentC),
  ];
  return svgDoc(options.size, layers);
}
