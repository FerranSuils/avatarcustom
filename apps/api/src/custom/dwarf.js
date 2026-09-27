/*!
 * "dwarf" — seed-composed 2D avatar style. Mountain dwarf smiths and miners
 * with a MAGNIFICENT braided beard (forked, plaited, ringed and bushy), a big
 * round nose, a sturdy round helmet or leather hood, and forge/mine trappings
 * (apron, chainmail, fur cloak, war hammer, tankard, a shiny gem). Every part
 * is authored on the shared template (viewBox 0 0 240 240, face at cx=120) so
 * every combination lines up. The helmet is a SINGLE wide silhouette covering
 * the whole head dome (it hides the crown hair); the beard always leaves a
 * clean mouth opening so expressions read on top. Expression-rich
 * (avataaars-grade mouths and eyes). Add entries to any array for variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('dwarf');
const S = '#1c1410';
const W = 4;
const GOLD = '#d4af37';

// Human complexions, light to deep (weathered mountain folk).
const SKIN = ['#ffdbb4', '#f8d3b0', '#f1c27d', '#eab188', '#e0ac69', '#d29b68', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21'];
// Beard/hair tones — reds, browns, greys and black (all natural).
const HAIRC = ['#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#b34a2a', '#c0392b', '#8a7250', '#b0b0b0', '#d9d0c0', '#e8e8e8'];
// Helmet / hood shells: iron, steel, dark iron, bronze, gold-brass, leathers.
const HELMC = ['#8a939c', '#a7b0b8', '#6f7a84', '#b5892f', '#caa14a', '#7a5230', '#5c3a1e'];
// Forge-apron leathers.
const APRONC = ['#6a4a2a', '#7a5230', '#5c3a1e', '#8a5a34', '#4a3420'];
// Tunic cloth under the collar.
const CLOTHC = ['#5a6b4a', '#6a4a4a', '#3a4a5a', '#4a4a52', '#6a5a3a', '#7a5a4a'];
// Chainmail / hardware metals.
const METALC = ['#9aa4ac', '#b7c0c8', '#7f8a94', '#8f7a3e', '#c9a24b'];
// Forge amber, mountain grey, deep-mine blue, ale gold, iron, coal.
const BG = ['#e0a84a', '#f0b95a', '#c9782e', '#6b7280', '#8a9199', '#54626e', '#2b3a55', '#1f2a44', '#3d4855', '#b8860b', '#7a6a52', '#4a4038', '#2f3338'];

const gw = (inner) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${inner}</g>`;

const neck = (skin) =>
  `<path d="M104 194 L104 214 Q120 222 136 214 L136 194 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// ---- Expression building blocks (shared eye anchors: cy 126, cx 98 / 142) ----
const eyeO = (cx, r = 10) =>
  `<circle cx="${cx}" cy="126" r="${r}" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx + 1}" cy="127" r="5" fill="${S}"/><circle cx="${cx - 2}" cy="123" r="1.8" fill="#fff"/>`;
const heart = (cx, cy) =>
  `<path d="M${cx} ${cy + 9} C${cx - 11} ${cy + 1} ${cx - 10} ${cy - 9} ${cx - 4.5} ${cy - 9} ` +
  `C${cx - 2} ${cy - 9} ${cx - 0.5} ${cy - 7} ${cx} ${cy - 4.5} C${cx + 0.5} ${cy - 7} ${cx + 2} ${cy - 9} ${cx + 4.5} ${cy - 9} ` +
  `C${cx + 10} ${cy - 9} ${cx + 11} ${cy + 1} ${cx} ${cy + 9} Z" fill="#e8476b" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const gem = (cx, cy) =>
  `<g stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M${cx - 8} ${cy - 4} L${cx} ${cy - 9} L${cx + 8} ${cy - 4} L${cx} ${cy + 9} Z" fill="#38c6e8"/><path d="M${cx - 8} ${cy - 4} L${cx + 8} ${cy - 4}" /><path d="M${cx} ${cy - 9} L${cx} ${cy + 9}"/></g>`;
const xeye = (cx, cy) =>
  `<path d="M${cx - 8} ${cy - 8} L${cx + 8} ${cy + 8} M${cx + 8} ${cy - 8} L${cx - 8} ${cy + 8}" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`;
const tear = (cx) =>
  `<path d="M${cx} 140 C${cx - 4} 150 ${cx - 4} 156 ${cx} 158 C${cx + 4} 156 ${cx + 4} 150 ${cx} 140 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;

// ---- Beard: outer lower-face mass + a shared mouth cavity so the mouth zone
// (roughly y150..182, cx 90..150) shows on skin with a clean outlined opening.
// `bottom` runs from the left outer edge (56,178) across the chin to (184,178).
const beard = (c, bottom, extra = '') =>
  `<path d="M52 116 C48 146 50 168 56 178 ${bottom} C190 168 192 146 188 116 C176 140 154 150 150 170 Q120 182 90 170 C86 150 64 140 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>${extra}`;
const mustache = (c) =>
  `<path d="M120 156 C110 149 96 150 90 159 C99 164 110 160 120 158 C130 160 141 164 150 159 C144 150 130 149 120 156 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const braid = (x, y, len, c) => {
  let s = `<rect x="${x - 9}" y="${y}" width="18" height="${len}" rx="9" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;
  const n = Math.max(2, Math.floor(len / 15));
  for (let i = 0; i < n; i++) {
    const yy = y + 10 + (i * (len - 16)) / n;
    s += `<path d="M${x - 9} ${yy} Q${x} ${yy + 7} ${x + 9} ${yy}" fill="none" stroke="${S}" stroke-width="2.5"/>`;
  }
  return s;
};
const ring = (x, y) => `<rect x="${x - 11}" y="${y}" width="22" height="8" rx="3" fill="${GOLD}" stroke="${S}" stroke-width="2.5"/>`;
const beads = (x, y, n, c) => {
  let s = '';
  for (let i = 0; i < n; i++) s += `<circle cx="${x}" cy="${y + i * 13}" r="7" fill="${c}" stroke="${S}" stroke-width="3"/><circle cx="${x}" cy="${y + i * 13}" r="2.4" fill="${GOLD}"/>`;
  return s;
};

// Bottom (chin) shapes.
const B_SQUARE = 'C58 206 86 214 120 214 C154 214 182 206 184 178';
const B_ROUND = 'C58 200 86 209 120 209 C154 209 182 200 184 178';
const B_LONG = 'C56 214 86 226 120 226 C154 226 184 214 184 178';
const B_VLONG = 'C58 222 92 240 120 240 C148 240 182 222 184 178';
const B_FORK = 'C58 196 74 210 98 216 C108 212 114 206 120 206 C126 206 132 212 142 216 C166 210 182 196 184 178';
const B_BLUNT = 'C56 206 68 210 90 210 C110 212 130 212 150 210 C172 210 184 206 184 178';

// BEARD — the signature. Always present, always ringed/braided/bushy. Takes (c).
const BEARD = [
  // bushy square
  (c) => beard(c, B_SQUARE) + mustache(c),
  // rounded full
  (c) => beard(c, B_ROUND) + mustache(c),
  // forked
  (c) => beard(c, B_FORK) + mustache(c),
  // long single central braid with gold rings
  (c) => beard(c, B_LONG, braid(120, 206, 40, c) + ring(120, 214) + ring(120, 236)) + mustache(c),
  // twin side braids with rings
  (c) => beard(c, B_ROUND, braid(99, 202, 34, c) + braid(141, 202, 34, c) + ring(99, 208) + ring(141, 208) + ring(99, 228) + ring(141, 228)) + mustache(c),
  // plaited with beads
  (c) => beard(c, B_ROUND, beads(104, 206, 3, c) + beads(136, 206, 3, c)) + mustache(c),
  // very long taper with a single ring
  (c) => beard(c, B_VLONG, ring(120, 222)) + mustache(c),
  // wide bushy with a row of gold rings
  (c) => beard(c, B_SQUARE, ring(100, 198) + ring(120, 202) + ring(140, 198)) + mustache(c),
];

// HAIR — shown only when there is no helmet/hood. Takes (c). Two bald entries
// (a bald crown over a huge beard is a classic dwarf).
const HAIR = [
  () => '',
  () => '',
  // receding side tufts + back rim
  (c) => `<path d="M52 122 C50 96 60 82 76 84 C70 100 70 112 76 124 C64 122 56 122 52 122 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M188 122 C190 96 180 82 164 84 C170 100 170 112 164 124 C176 122 184 122 188 122 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // full swept mane
  (c) => `<path d="M52 118 C52 66 82 40 120 40 C158 40 188 66 188 118 C188 96 170 78 150 82 C150 62 96 62 90 82 C70 78 52 96 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // warrior top-knot
  (c) => `<circle cx="120" cy="30" r="14" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 30 L120 58" stroke="${S}" stroke-width="${W}"/><path d="M58 116 C58 74 86 46 120 46 C154 46 182 74 182 116 C182 98 168 86 150 88 C150 72 90 72 90 88 C72 86 58 98 58 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // long back hair with side locks
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M48 122 C48 70 82 42 120 42 C158 42 192 70 192 122 C192 98 174 82 152 86 C152 66 88 66 88 86 C66 82 48 98 48 122 Z"/><path d="M50 110 C42 152 44 184 52 206 C60 196 62 180 68 160 C60 142 54 124 58 110 Z"/><path d="M190 110 C198 152 196 184 188 206 C180 196 178 180 172 160 C180 142 186 124 182 110 Z"/></g>`,
];

// Helmet building blocks — the base is a SINGLE wide dome + brow band as wide
// as the head (x46..194 at the meet line) so no skull-cap shows behind.
const helmBase = (c) =>
  `<path d="M52 98 C52 52 84 32 120 32 C156 32 188 52 188 98 C150 84 90 84 52 98 Z" fill="${c}"/>` +
  `<path d="M46 96 C80 84 160 84 194 96 L192 110 C160 98 80 98 48 110 Z" fill="${c}"/>`;
const rivets = () => `<g fill="${S}">${[60, 82, 104, 120, 136, 158, 180].map((x) => `<circle cx="${x}" cy="102" r="2.4"/>`).join('')}</g>`;

// HELMET — takes the shell color (c). Two none entries reveal hair/bald heads.
const HELMET = [
  () => '',
  () => '',
  // round iron helm with a nasal guard and riveted brow band
  (c) => gw(helmBase(c) + `<path d="M113 100 L113 132 Q120 138 127 132 L127 100 Z" fill="${c}"/>`) + rivets(),
  // helm with hinged cheek guards
  (c) => gw(helmBase(c) + `<path d="M56 102 L58 150 Q70 160 82 152 L80 106 Z" fill="${c}"/><path d="M184 102 L182 150 Q170 160 158 152 L160 106 Z" fill="${c}"/>`),
  // rounded leather hood laced down the sides
  (c) => gw(`<path d="M50 108 C50 56 84 34 120 34 C156 34 190 56 190 108 C190 132 184 150 178 160 L172 156 C176 140 176 120 174 106 C150 92 90 92 66 106 C64 120 64 140 68 156 L62 160 C56 150 50 132 50 108 Z" fill="${c}"/>`) + `<path d="M120 40 L120 96" stroke="${S}" stroke-width="2" opacity="0.4"/><g fill="${S}"><circle cx="120" cy="52" r="2"/><circle cx="120" cy="66" r="2"/><circle cx="120" cy="80" r="2"/></g>`,
  // domed helm with a spangenhelm finial (a knob, never horns)
  (c) => gw(helmBase(c) + `<rect x="116" y="20" width="8" height="14" rx="3" fill="${c}"/><circle cx="120" cy="18" r="7" fill="${c}"/>`) + rivets(),
  // fur-lined winter cap
  (c) => gw(helmBase(c)) + gw(`<path d="M44 100 C64 90 176 90 196 100 C196 116 188 124 180 124 C176 112 64 112 60 124 C52 124 44 116 44 100 Z" fill="#6b4f36"/>`) + `<g fill="#7d5f44"><circle cx="70" cy="106" r="4"/><circle cx="100" cy="110" r="4"/><circle cx="140" cy="110" r="4"/><circle cx="170" cy="106" r="4"/></g>`,
  // riveted skullcap with ear flaps
  (c) => gw(helmBase(c) + `<path d="M54 104 L56 138 Q64 150 78 146 L74 108 Z" fill="${c}"/><path d="M186 104 L184 138 Q176 150 162 146 L166 108 Z" fill="${c}"/>`) + rivets(),
];

// BROWS — heavy, bushy dwarf brows (5+ variants).
const BROWS = [
  // stern, driven low at the centre
  () => `<path d="M84 104 L112 111" stroke="${S}" stroke-width="7" stroke-linecap="round"/><path d="M156 104 L128 111" stroke="${S}" stroke-width="7" stroke-linecap="round"/>`,
  // heavy flat bushy
  () => `<path d="M84 106 h28" stroke="${S}" stroke-width="7" stroke-linecap="round"/><path d="M128 106 h28" stroke="${S}" stroke-width="7" stroke-linecap="round"/>`,
  // furrowed scowl
  () => `<path d="M86 104 Q98 105 110 110" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M154 104 Q142 105 130 110" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // raised / curious
  () => `<path d="M86 102 q13 -8 26 -1" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M128 101 q13 -7 26 1" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // thick straight, set low
  () => `<path d="M85 108 h27" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M128 108 h27" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // one cocked, skeptical
  () => `<path d="M86 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M130 99 q12 -4 24 1" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

// EYES — avataaars-grade set (hearts = seeing gems!). 10 variants.
const EYES = [
  // round open
  () => eyeO(98) + eyeO(142),
  // hearts — smitten by treasure
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X — clonked in the mine
  () => xeye(98, 126) + xeye(142, 126),
  // crying
  () => eyeO(98) + eyeO(142) + tear(92) + tear(148),
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142),
  // squint-happy
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  () => eyeO(98, 14) + eyeO(142, 14),
  // closed content arcs
  () => `<path d="M88 123 Q98 132 108 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 123 Q142 132 152 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side glance
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="5" fill="${S}"/>`,
  // determined narrow glare
  () => `<path d="M85 122 q13 -3 26 2" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><circle cx="98" cy="128" r="4" fill="${S}"/><path d="M129 122 q13 -3 26 2" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><circle cx="142" cy="128" r="4" fill="${S}"/>`,
];

// NOSE — big and round (5+). Takes (skin) so the bulb reads as flesh.
const NOSE = [
  // round bulb
  (skin) => `<ellipse cx="120" cy="145" rx="12" ry="10" fill="${skin}" stroke="${S}" stroke-width="${W}"/><path d="M120 150 q-9 4 -14 -1" fill="none" stroke="${S}" stroke-width="2" opacity="0.4"/><circle cx="113" cy="150" r="2" fill="${S}"/><circle cx="127" cy="150" r="2" fill="${S}"/>`,
  // wide potato
  (skin) => `<ellipse cx="120" cy="146" rx="15" ry="10" fill="${skin}" stroke="${S}" stroke-width="${W}"/><ellipse cx="120" cy="150" rx="15" ry="6" fill="#00000016"/><circle cx="111" cy="150" r="2.2" fill="${S}"/><circle cx="129" cy="150" r="2.2" fill="${S}"/>`,
  // bumpy two-lobe
  (skin) => `<path d="M108 146 Q106 132 118 134 Q120 128 122 134 Q134 132 132 146 Q120 154 108 146 Z" fill="${skin}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><circle cx="113" cy="148" r="2" fill="${S}"/><circle cx="127" cy="148" r="2" fill="${S}"/>`,
  // long broad bridge into a bulb
  (skin) => `<path d="M120 128 C112 130 112 140 114 146 Q108 152 116 154 Q120 156 124 154 Q132 152 126 146 C128 140 128 130 120 128 Z" fill="${skin}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><circle cx="115" cy="151" r="1.8" fill="${S}"/><circle cx="125" cy="151" r="1.8" fill="${S}"/>`,
  // flared nostrils
  (skin) => `<ellipse cx="120" cy="145" rx="12" ry="9" fill="${skin}" stroke="${S}" stroke-width="${W}"/><path d="M110 148 q-3 5 3 6 M130 148 q3 5 -3 6" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  // ruddy drinker's nose
  (skin) => `<ellipse cx="120" cy="145" rx="13" ry="10" fill="#c9705e" stroke="${S}" stroke-width="${W}"/><ellipse cx="115" cy="141" rx="3" ry="2" fill="#ffffff" opacity="0.4"/><circle cx="112" cy="150" r="2.2" fill="${S}"/><circle cx="128" cy="150" r="2.2" fill="${S}"/>`,
];

// MOUTH — full avataaars-grade set (12). Sits in the beard's mouth opening;
// index 5 vomit streams over the beard, index 6 is a scream. Takes (skin) for
// the puffed-cheek chewing variant; the rest ignore it.
const MOUTH = [
  // hearty smile
  () => `<path d="M104 164 Q120 180 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big toothy grin
  () => `<path d="M100 162 Q120 184 140 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 162 h40" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M112 163 v8 M120 163 v10 M128 163 v8" stroke="${S}" stroke-width="1.5"/>`,
  // belly laugh
  () => `<path d="M100 160 Q120 166 140 160 Q138 188 120 190 Q102 188 100 160 Z" fill="#8a2233" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#fff"/>`,
  // grimace — teeth grid
  () => `<rect x="96" y="158" width="48" height="20" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 158 v20 M120 158 v20 M132 158 v20" stroke="${S}" stroke-width="2"/><path d="M96 168 h48" stroke="${S}" stroke-width="2"/>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // vomit — too much ale, a green stream over the beard (index 5)
  () => `<path d="M103 158 Q120 150 137 158 Q137 172 120 176 Q103 172 103 158 Z" fill="#7a2233" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M108 165 C104 180 103 194 107 204 Q120 212 133 204 C137 194 136 180 132 165 Q120 172 108 165 Z" fill="#9fd94e" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="188" rx="2.6" ry="3.4" fill="#7cc94e"/><ellipse cx="126" cy="195" rx="2.4" ry="3" fill="#7cc94e"/>` +
    `<circle cx="106" cy="205" r="3" fill="#9fd94e" stroke="${S}" stroke-width="2"/><circle cx="134" cy="203" r="2.6" fill="#9fd94e" stroke="${S}" stroke-width="2"/>`,
  // scream (index 6)
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 174 132 184 Q120 190 108 184 Z" fill="#e5738a"/>`,
  // eating / chewing (takes skin)
  (skin) => `<circle cx="94" cy="161" r="12" fill="${skin}" stroke="${S}" stroke-width="3.5"/><circle cx="146" cy="161" r="12" fill="${skin}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sad frown
  () => `<path d="M104 176 Q120 160 136 176" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M104 168 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy
  () => `<path d="M102 168 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // grumbling smirk
  () => `<path d="M106 166 q14 7 28 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

// COLLAR — dwarf outfits below the beard. Takes (apron, cloth, metal).
const shoulders = (c) => `<path d="M46 240 L50 208 C82 226 158 226 190 208 L194 240 Z" fill="${c}"/>`;
const COLLAR = [
  // forge apron with crossed straps
  (a, cl) => gw(shoulders(cl) + `<path d="M90 240 L90 216 Q120 226 150 216 L150 240 Z" fill="${a}"/><path d="M96 220 L74 208 M144 220 L166 208" fill="none"/>`) + `<rect x="104" y="226" width="32" height="12" rx="3" fill="#00000022"/>`,
  // chainmail hint (metal shoulders with a ring texture)
  (a, cl, m) => gw(shoulders(m)) + `<g fill="#00000026">${[212, 222, 232].map((y) => [60, 74, 88, 102, 116, 130, 144, 158, 172].map((x) => `<circle cx="${x}" cy="${y}" r="3"/>`).join('')).join('')}</g>`,
  // fur cloak with a thick trim
  (a, cl) => gw(shoulders(cl)) + gw(`<path d="M44 214 C70 236 170 236 196 214 C196 230 188 240 188 240 L52 240 C52 240 44 230 44 214 Z" fill="#6b4f36"/>`) + `<g fill="#7d5f44"><circle cx="66" cy="224" r="5"/><circle cx="96" cy="230" r="5"/><circle cx="144" cy="230" r="5"/><circle cx="174" cy="224" r="5"/></g>`,
  // plain tunic with a laced neck
  (a, cl) => gw(shoulders(cl) + `<path d="M104 208 L120 224 L136 208" fill="none"/>`) + `<path d="M112 214 L128 222 M128 214 L112 222" stroke="${S}" stroke-width="2"/>`,
  // studded leather harness
  (a, cl) => gw(shoulders(a)) + `<g fill="${METALC[0]}" stroke="${S}" stroke-width="1.5">${[96, 120, 144].map((x) => `<circle cx="${x}" cy="224" r="3.5"/>`).join('')}</g>`,
];

// ACCESSORY — forge and mine props by the shoulder. Two none entries.
const ACCESSORY = [
  () => '',
  () => '',
  // smith hammer over the shoulder
  () => `<g transform="translate(196 196) rotate(38)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-4" y="-14" width="8" height="52" rx="3" fill="#8a5a34"/><rect x="-16" y="-30" width="32" height="20" rx="4" fill="#7f8a94"/></g>`,
  // heavy war hammer
  () => `<g transform="translate(198 194) rotate(34)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-5" y="-8" width="10" height="56" rx="4" fill="#6a4a2a"/><path d="M-22 -30 L22 -30 L16 -6 L-16 -6 Z" fill="#8a939c"/><rect x="-22" y="-30" width="8" height="24" fill="#6f7a84"/><rect x="14" y="-30" width="8" height="24" fill="#6f7a84"/></g>`,
  // a shiny gem (pairs with the heart-eyes gag)
  () => `<g transform="translate(48 196)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M-13 -3 L-6 -13 L6 -13 L13 -3 L0 14 Z" fill="#38c6e8"/><path d="M-13 -3 L13 -3 M-6 -13 L0 -3 L6 -13 M0 -3 L0 14" fill="none"/></g><path d="M40 176 l3 6 l6 3 l-6 3 l-3 6 l-3 -6 l-6 -3 l6 -3 Z" fill="#fff" opacity="0.85"/>`,
  // frothy tankard of ale
  () => `<g transform="translate(46 200)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-14" y="-10" width="26" height="34" rx="4" fill="${GOLD}"/><path d="M12 -4 q12 0 12 10 q0 10 -12 10" fill="none"/><path d="M-16 -10 Q-16 -20 -6 -18 Q-2 -24 6 -20 Q16 -20 12 -10 Z" fill="#fff"/></g>`,
  // anvil hint in the corner
  () => `<g transform="translate(196 214)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M-22 -8 L18 -8 L14 0 L22 2 L14 8 L-14 8 L-18 0 L-22 -2 Z" fill="#4a5058"/><rect x="-10" y="8" width="18" height="18" fill="#3d4855"/></g>`,
  // mining pickaxe over the shoulder
  () => `<g transform="translate(44 194) rotate(-32)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-4" y="-12" width="8" height="54" rx="3" fill="#8a5a34"/><path d="M-24 -18 Q0 -30 24 -18 Q0 -22 -24 -18 Z" fill="#7f8a94"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, helmColor: HELMC, apronColor: APRONC, clothColor: CLOTHC, metalColor: METALC, helmet: HELMET, hair: HAIR, collar: COLLAR, beard: BEARD, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const helmC = p('helmColor');
  const apronC = p('apronColor');
  const clothC = p('clothColor');
  const metalC = p('metalColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // The helmet/hood is one wide silhouette that hides the crown hair.
  const helmetFrag = p('helmet')(helmC);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    neck(skin),
    ears(skin),
    head(skin),
    p('collar')(apronC, clothC, metalC),
    p('beard')(hairc),
    p('brows')(),
    p('eyes')(),
    p('nose')(skin),
    p('mouth')(skin),
    helmetFrag ? '' : p('hair')(hairc),
    helmetFrag,
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
