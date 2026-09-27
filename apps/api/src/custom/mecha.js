/*!
 * "mecha" — seed-composed 2D avatar style. Giant-robot / mecha pilot heads
 * (Gundam / Eva energy, generic). An angular armored HELMET-HEAD wearing a
 * V-fin crest, glowing camera/visor eyes, cheek vents, an antenna and a
 * chest/neck armor collar with pistons + a cockpit hint. Panel lines, rivets
 * and a squad number. All parts authored on the shared template (viewBox
 * 0 0 240 240, face at cx=120) so every combination lines up. The visor and
 * mouth-vent carry full avataaars-grade expression sets (dizzy X-X = system
 * error). Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('mecha');
const S = '#161c26';    // armor outline
const DARK = '#0c1017'; // recessed screen / vent dark
const BOLT = '#7c8896'; // rivet / rod grey
const W = 4;

// ---- palettes ----
// Armor tones: mecha whites, greys, steel-blues, a red, green, gold, purple, orange.
const METAL = ['#eef1f6', '#d6dde6', '#b8c2ce', '#94a3b4', '#6f83a0', '#4f6fa0', '#c0504a', '#9c4048', '#3f8f6a', '#c9a24b', '#8a6fb0', '#d1703f', '#7c8896'];
// Trim / crest accent — gold, red, blue, silver, green, orange.
const TRIM = ['#f0c040', '#e0b020', '#d64545', '#c0392b', '#3b82f6', '#2f6fb0', '#e8ecf2', '#39d98a', '#ff7a2f', '#2b3442'];
// Visor / eye glow.
const GLOW = ['#31e6ff', '#4dffea', '#ff3b3b', '#ffd21a', '#7cff4d', '#ff5db1', '#3b82ff', '#ff8a1e', '#b46bff'];
// Backgrounds: hangar steel, cockpit red, sky, sunset mecha-anime, deep space.
const BG = ['#2b3038', '#38424e', '#3a2020', '#402828', '#7fb0d8', '#5a7a9a', '#e08a4a', '#c25a3a', '#0a0e1a', '#12203a', '#243040', '#1e2833', '#0d1524'];

// ---- fixed helpers ----
const HEADPATH = 'M120 40 L150 48 L172 68 L184 104 L182 140 L166 174 L142 196 L120 202 L98 196 L74 174 L58 140 L56 104 L68 68 L90 48 Z';
const rivet = (x, y) => `<circle cx="${x}" cy="${y}" r="3" fill="${BOLT}"/><circle cx="${x}" cy="${y}" r="1.2" fill="${DARK}"/>`;

// Side armor vents ("ears"), tucked behind the helmet.
const ears = (m, t) =>
  `<g stroke="${S}" stroke-width="3" stroke-linejoin="round">` +
  `<rect x="40" y="112" width="20" height="40" rx="5" fill="${m}"/><rect x="44" y="120" width="12" height="7" fill="${t}"/><rect x="44" y="132" width="12" height="7" fill="${DARK}"/>` +
  `<rect x="180" y="112" width="20" height="40" rx="5" fill="${m}"/><rect x="184" y="120" width="12" height="7" fill="${t}"/><rect x="184" y="132" width="12" height="7" fill="${DARK}"/>` +
  `</g>`;

// Neck block, tucked under the chin (behind the helmet).
const neck = (m) => `<rect x="106" y="188" width="28" height="24" rx="5" fill="${m}" stroke="${S}" stroke-width="3"/>`;

// The angular helmet silhouette — a SINGLE wide plate + top sheen.
const head = (m) =>
  `<path d="${HEADPATH}" fill="${m}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<path d="M120 48 L144 56 L120 62 L96 56 Z" fill="#ffffff" opacity="0.16"/>`;

// Fixed helmet panel lines + rivets.
const panelLines = () =>
  `<g fill="none" stroke="${S}" stroke-width="2" opacity="0.35"><path d="M72 76 L92 90"/><path d="M168 76 L148 90"/><path d="M120 90 V104"/><path d="M94 188 L120 194 L146 188"/></g>` +
  rivet(84, 100) + rivet(156, 100) + rivet(90, 182) + rivet(150, 182);

// The dark visor recess the eyes glow inside.
const visorHousing = (t) =>
  `<path d="M72 116 L120 108 L168 116 L166 140 L120 146 L74 140 Z" fill="${DARK}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
  `<path d="M78 114 L120 108 L162 114" fill="none" stroke="${t}" stroke-width="2.5" stroke-linecap="round" opacity="0.7"/>`;

// ---- collar building blocks (chest / neck armor) ----
const shoulders = (m) => `<path d="M36 240 L44 208 C78 226 162 226 196 208 L204 240 Z" fill="${m}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const pistons = () => `<g stroke="${S}" stroke-width="2"><rect x="100" y="204" width="7" height="16" rx="3" fill="${BOLT}"/><rect x="133" y="204" width="7" height="16" rx="3" fill="${BOLT}"/></g>`;
const core = (g) => `<circle cx="120" cy="222" r="9" fill="${g}" opacity="0.3"/><circle cx="120" cy="222" r="5.5" fill="${g}" stroke="${S}" stroke-width="2"/><circle cx="120" cy="222" r="2" fill="#fff" opacity="0.8"/>`;
const hatch = (t) => `<path d="M108 226 Q120 216 132 226 L128 236 L112 236 Z" fill="${t}" opacity="0.75" stroke="${S}" stroke-width="2" stroke-linejoin="round"/><path d="M120 218 V236" stroke="${S}" stroke-width="1.5" opacity="0.6"/>`;
const trimBand = (t) => `<path d="M58 210 C90 224 150 224 182 210 L178 220 C150 232 90 232 62 220 Z" fill="${t}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;
const chestVents = () => `<g fill="${DARK}">${[104, 112, 120, 128, 136].map((x) => `<rect x="${x}" y="230" width="4" height="9" rx="1"/>`).join('')}</g>`;
const shoulderPads = (t) => `<path d="M36 240 L40 214 C50 208 66 210 72 224 L74 240 Z" fill="${t}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M204 240 L200 214 C190 208 174 210 168 224 L166 240 Z" fill="${t}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;

const COLLAR = [
  (m, t, g) => shoulders(m) + pistons() + core(g),
  (m, t, g) => shoulders(m) + pistons() + hatch(t),
  (m, t, g) => shoulders(m) + trimBand(t) + core(g),
  (m, t, g) => shoulders(m) + pistons() + chestVents() + core(g),
  (m, t, g) => shoulders(m) + shoulderPads(t) + core(g),
];

// ---- V-FIN crest (signature): several fin shapes on the forehead ----
const VFIN = [
  // classic V
  (t) => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M112 82 L86 50 L98 48 L120 74 L142 48 L154 50 L128 82 Z" fill="${t}"/><path d="M120 60 l-8 12 l8 8 l8 -8 Z" fill="#d64545"/></g>`,
  // sharp twin blades
  (t) => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M118 78 L90 44 L96 42 L120 66 L144 42 L150 44 Z" fill="${t}"/><circle cx="120" cy="72" r="6" fill="#d64545"/></g>`,
  // single central spike
  (t) => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M108 84 L120 44 L132 84 Z" fill="${t}"/><rect x="112" y="70" width="16" height="6" rx="2" fill="#d64545"/></g>`,
  // wide swept horns
  (t) => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M112 82 L82 56 L88 50 L120 74 L152 50 L158 56 L128 82 Z" fill="${t}"/><path d="M120 62 l-7 10 l7 7 l7 -7 Z" fill="#e0b020"/></g>`,
  // trident crown
  (t) => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M100 82 L96 52 L108 66 L120 46 L132 66 L144 52 L140 82 Z" fill="${t}"/><circle cx="120" cy="74" r="5" fill="#d64545"/></g>`,
  // Eva-style blunt cross-fin
  (t) => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="112" y="50" width="16" height="34" rx="2" fill="${t}"/><path d="M112 60 L92 54 L96 66 L112 70 Z" fill="${t}"/><path d="M128 60 L148 54 L144 66 L128 70 Z" fill="${t}"/></g>`,
  // stacked double-V
  (t) => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M114 78 L94 54 L102 52 L120 70 L138 52 L146 54 L126 78 Z" fill="${t}"/><path d="M118 84 L108 72 L120 80 L132 72 L122 84 Z" fill="#d64545"/></g>`,
  // antenna-fin with side rods
  (t) => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M110 82 L118 46 L122 46 L130 82 Z" fill="${t}"/></g><g stroke="${BOLT}" stroke-width="4" stroke-linecap="round"><path d="M110 64 L96 58"/><path d="M130 64 L144 58"/></g><circle cx="120" cy="70" r="4" fill="#d64545"/>`,
  // sleek forward split blade
  (t) => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M106 84 L118 48 L120 48 L120 84 Z" fill="${t}"/><path d="M134 84 L122 48 L120 48 L120 84 Z" fill="${t}"/></g><circle cx="120" cy="70" r="5" fill="#e0b020"/>`,
];

// ---- antenna (crown, on top) ----
const ANTENNA = [
  () => '',
  () => '',
  (t, g) => `<rect x="117" y="16" width="6" height="26" rx="2" fill="${BOLT}" stroke="${S}" stroke-width="2"/><circle cx="120" cy="14" r="8" fill="${g}" opacity="0.25"/><circle cx="120" cy="14" r="5" fill="${g}"/>`,
  (t, g) => `<g stroke="${BOLT}" stroke-width="4" stroke-linecap="round"><path d="M104 44 L98 18"/><path d="M136 44 L142 18"/></g><circle cx="98" cy="16" r="4" fill="${g}"/><circle cx="142" cy="16" r="4" fill="${g}"/>`,
  (t, g) => `<path d="M120 42 L120 22 L140 22" fill="none" stroke="${BOLT}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="142" cy="22" r="5" fill="${g}"/>`,
  (t, g) => `<rect x="115" y="18" width="10" height="24" rx="2" fill="${t}" stroke="${S}" stroke-width="2"/><path d="M120 18 l-9 -8 h18 Z" fill="${g}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
];

// ---- forehead sensor panel ----
const PANEL = [
  () => '',
  () => '',
  (g) => `<circle cx="120" cy="98" r="5" fill="${g}" opacity="0.3"/><circle cx="120" cy="98" r="3" fill="${g}"/>`,
  (g) => `<rect x="104" y="93" width="32" height="10" rx="2" fill="${DARK}" stroke="${S}" stroke-width="1.5"/><g fill="${g}"><rect x="108" y="96" width="5" height="4" rx="1"/><rect x="117" y="96" width="5" height="4" rx="1"/><rect x="126" y="96" width="5" height="4" rx="1"/></g>`,
  (g) => `<g fill="${S}" opacity="0.4"><rect x="104" y="94" width="32" height="3" rx="1"/><rect x="104" y="99" width="32" height="3" rx="1"/></g>`,
];

// ---- visor eye building blocks ----
const lens = (cx, g) =>
  `<circle cx="${cx}" cy="126" r="12" fill="${g}" opacity="0.22"/>` +
  `<circle cx="${cx}" cy="126" r="8" fill="${g}" stroke="${S}" stroke-width="2"/>` +
  `<circle cx="${cx - 2.5}" cy="123" r="2.2" fill="#fff"/>`;
const xeye = (cx) => `<path d="M${cx - 7} 119 L${cx + 7} 133 M${cx + 7} 119 L${cx - 7} 133" stroke="#ff3b3b" stroke-width="4.5" stroke-linecap="round"/>`;
const coolant = (cx) => `<path d="M${cx} 140 C${cx - 4} 150 ${cx - 4} 158 ${cx} 160 C${cx + 4} 158 ${cx + 4} 150 ${cx} 140 Z" fill="#39d6e6" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`;
const heartEye = (cx) => `<path d="M${cx} 133 C${cx - 9} 124 ${cx - 6} 116 ${cx} 121 C${cx + 6} 116 ${cx + 9} 124 ${cx} 133 Z" fill="#ff5d7a" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`;
const spinner = (cx, g) => `<circle cx="${cx}" cy="126" r="9" fill="none" stroke="${g}" stroke-width="3" opacity="0.3"/><path d="M${cx} 117 A9 9 0 0 1 ${cx + 9} 126" fill="none" stroke="${g}" stroke-width="3.5" stroke-linecap="round"/>`;

// EYES — avataaars-grade visor expression set (equally weighted).
const EYES = [
  // twin camera lenses
  (g) => lens(98, g) + lens(142, g),
  // twin angular slit (classic gundam)
  (g) => `<g fill="${g}" opacity="0.25"><path d="M82 120 L112 117 L112 131 L82 134 Z"/><path d="M158 120 L128 117 L128 131 L158 134 Z"/></g><g fill="${g}"><path d="M84 122 L110 119 L110 129 L84 132 Z"/><path d="M156 122 L130 119 L130 129 L156 132 Z"/></g>`,
  // single wide slit
  (g) => `<rect x="80" y="119" width="80" height="14" rx="7" fill="${g}" opacity="0.2"/><rect x="84" y="122" width="72" height="8" rx="4" fill="${g}"/><rect x="88" y="123.5" width="64" height="2" fill="#fff" opacity="0.5"/>`,
  // hearts
  () => heartEye(98) + heartEye(142),
  // dizzy X-X — system error
  () => xeye(98) + xeye(142),
  // crying coolant
  (g) => lens(98, g) + lens(142, g) + coolant(94) + coolant(146),
  // wink
  (g) => `<rect x="86" y="124" width="24" height="4.5" rx="2.2" fill="${g}"/>` + lens(142, g),
  // squint-happy (upward arcs)
  (g) => `<path d="M86 130 Q98 119 110 130" fill="none" stroke="${g}" stroke-width="5" stroke-linecap="round"/><path d="M130 130 Q142 119 154 130" fill="none" stroke="${g}" stroke-width="5" stroke-linecap="round"/>`,
  // surprised (wide rings)
  (g) => `<circle cx="98" cy="126" r="11" fill="none" stroke="${g}" stroke-width="4"/><circle cx="98" cy="126" r="3" fill="${g}"/><circle cx="142" cy="126" r="11" fill="none" stroke="${g}" stroke-width="4"/><circle cx="142" cy="126" r="3" fill="${g}"/>`,
  // closed-content (downward arcs)
  (g) => `<path d="M86 123 Q98 133 110 123" fill="none" stroke="${g}" stroke-width="5" stroke-linecap="round"/><path d="M130 123 Q142 133 154 123" fill="none" stroke="${g}" stroke-width="5" stroke-linecap="round"/>`,
  // side-glance
  (g) => `<circle cx="98" cy="126" r="9" fill="${g}" opacity="0.25"/><circle cx="102" cy="126" r="5" fill="${g}" stroke="${S}" stroke-width="1.5"/><circle cx="142" cy="126" r="9" fill="${g}" opacity="0.25"/><circle cx="146" cy="126" r="5" fill="${g}" stroke="${S}" stroke-width="1.5"/>`,
  // loading spinner
  (g) => spinner(98, g) + spinner(142, g),
];

// ---- mouth vent ----
const ventBox = () => `<rect x="98" y="158" width="44" height="18" rx="5" fill="${DARK}" stroke="${S}" stroke-width="2.5"/>`;

// MOUTH — avataaars-grade vent expression set (index 5 vomit, 2 scream).
const MOUTH = [
  // smile (LED up-curve)
  (g) => ventBox() + [[104, 170], [112, 166], [120, 164], [128, 166], [136, 170]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="${g}"/>`).join(''),
  // big laugh (open vent + teeth bars)
  () => `<path d="M100 158 Q120 156 140 158 Q140 176 120 180 Q100 176 100 158 Z" fill="${DARK}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><g stroke="${BOLT}" stroke-width="2">${[108, 116, 124, 132].map((x) => `<path d="M${x} 159 V166"/>`).join('')}</g>`,
  // scream (huge dark vent)
  () => `<ellipse cx="120" cy="172" rx="18" ry="15" fill="${DARK}" stroke="${S}" stroke-width="3"/><ellipse cx="120" cy="178" rx="9" ry="5" fill="#5a1420"/>`,
  // grimace (teeth grid)
  () => `<rect x="96" y="158" width="48" height="18" rx="4" fill="#c9ced6" stroke="${S}" stroke-width="2.5"/><g stroke="${S}" stroke-width="1.8"><path d="M96 167 H144"/>${[108, 120, 132].map((x) => `<path d="M${x} 158 V176"/>`).join('')}</g>`,
  // tongue-out (grille + energy tongue)
  () => ventBox() + `<path d="M100 165 H140" stroke="${BOLT}" stroke-width="2"/><path d="M112 172 Q112 188 120 188 Q128 188 128 172 Z" fill="#ff5d7a" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
  // vomit — glitchy oil stream (index 5)
  () => `<path d="M102 158 Q120 154 138 158 Q138 172 120 176 Q102 172 102 158 Z" fill="${DARK}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<path d="M108 168 C106 180 106 192 110 200 Q120 206 130 200 C134 192 134 180 132 168 Q120 174 108 168 Z" fill="#3f8f6a" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<g fill="#25333b">${[[112, 186], [126, 192], [118, 198]].map(([x, y]) => `<rect x="${x - 2}" y="${y - 2}" width="4" height="4"/>`).join('')}</g>`,
  // eating (closed grille + intake puffs)
  () => `<g fill="${DARK}" stroke="${S}" stroke-width="2"><circle cx="86" cy="164" r="7"/><circle cx="154" cy="164" r="7"/></g>` + ventBox() + `<path d="M104 167 q8 5 16 0 q8 5 16 0" fill="none" stroke="${BOLT}" stroke-width="2.5"/>`,
  // sad (LED down-curve)
  (g) => ventBox() + [[104, 166], [112, 170], [120, 172], [128, 170], [136, 166]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.4" fill="${g}"/>`).join(''),
  // serious (flat line)
  (g) => ventBox() + `<rect x="104" y="166" width="32" height="3" rx="1.5" fill="${g}"/>`,
  // disbelief wavy
  (g) => ventBox() + `<path d="M104 167 q5 -6 10 0 t10 0 t10 0" fill="none" stroke="${g}" stroke-width="3" stroke-linecap="round"/>`,
  // pixel bars / equalizer (theme)
  (g) => ventBox() + `<g fill="${g}">${[[104, 6], [111, 12], [118, 8], [125, 13], [132, 7]].map(([x, h]) => `<rect x="${x}" y="${173 - h}" width="4" height="${h}" rx="1"/>`).join('')}</g>`,
  // waveform (theme)
  (g) => ventBox() + `<path d="M102 167 h6 l3 -6 3 12 3 -9 3 5 h10" fill="none" stroke="${g}" stroke-width="2.5" stroke-linejoin="round"/>`,
];

// ---- nose vent ----
const NOSE = [
  () => '',
  () => '',
  () => `<path d="M116 150 L120 148 L124 150 L120 156 Z" fill="${DARK}" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`,
  () => `<g fill="${DARK}"><rect x="114" y="150" width="12" height="2.4" rx="1"/><rect x="114" y="154" width="12" height="2.4" rx="1"/></g>`,
];

// ---- cheek vents ----
const CHEEK = [
  () => '',
  (t) => `<g fill="${DARK}" stroke="${S}" stroke-width="1.5">${[0, 1, 2].map((i) => `<rect x="66" y="${137 + i * 6}" width="17" height="3.4" rx="1.5"/>`).join('')}${[0, 1, 2].map((i) => `<rect x="157" y="${137 + i * 6}" width="17" height="3.4" rx="1.5"/>`).join('')}</g>`,
  (t) => `<g fill="${DARK}" stroke="${S}" stroke-width="2" stroke-linejoin="round"><path d="M68 140 L84 146 L68 152 Z"/><path d="M172 140 L156 146 L172 152 Z"/></g>`,
  (t) => `<g stroke="${S}" stroke-width="2"><circle cx="74" cy="148" r="7" fill="${DARK}"/><circle cx="74" cy="148" r="2.5" fill="${t}"/><circle cx="166" cy="148" r="7" fill="${DARK}"/><circle cx="166" cy="148" r="2.5" fill="${t}"/></g>`,
  (t) => `<g fill="${DARK}" stroke="${S}" stroke-width="1.5"><path d="M66 140 l16 3 l-16 3 Z"/><path d="M66 150 l16 3 l-16 3 Z"/><path d="M174 140 l-16 3 l16 3 Z"/><path d="M174 150 l-16 3 l16 3 Z"/></g>`,
];

// ---- squad number decal (dark backing plate keeps it readable on any armor) ----
const numDecal = (n) => `<g><rect x="58" y="222" width="30" height="16" rx="3" fill="${DARK}" opacity="0.55"/><text x="73" y="234" font-family="Arial,Helvetica,sans-serif" font-size="14" font-weight="700" fill="#eef2f6" opacity="0.9" text-anchor="middle" letter-spacing="1">${n}</text></g>`;
const SQUAD = [
  () => '',
  () => '',
  () => numDecal('07'),
  () => numDecal('03'),
  () => numDecal('11'),
  () => numDecal('X2'),
  () => numDecal('88'),
];

// ---- accessories ----
const ACCESSORY = [
  () => '',
  () => '',
  // beam-saber glow rising on the right
  (g) => `<g transform="rotate(18 196 150)"><rect x="190" y="70" width="10" height="90" rx="5" fill="${g}" opacity="0.35"/><rect x="193" y="72" width="4" height="86" rx="2" fill="${g}"/><rect x="188" y="158" width="14" height="22" rx="3" fill="${BOLT}" stroke="${S}" stroke-width="2"/></g>`,
  // shoulder cannon on the left
  (g) => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="30" y="150" width="34" height="22" rx="4" fill="#6d7c8c"/><rect x="22" y="156" width="12" height="10" rx="2" fill="${DARK}"/><circle cx="47" cy="161" r="3" fill="${g}"/></g>`,
  // rotating warning light on the shoulder
  () => `<g stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><rect x="176" y="196" width="16" height="12" rx="2" fill="#3a3f47"/><path d="M178 196 L184 182 L190 196 Z" fill="#ffb020" opacity="0.6"/><circle cx="184" cy="190" r="4" fill="#ffd21a"/></g>`,
  // wrench by the shoulder
  () => `<g transform="rotate(35 60 200)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round" fill="#aeb6c0"><rect x="55" y="176" width="10" height="46" rx="4"/><path d="M52 176 a8 8 0 1 1 16 0 l-4 0 a4 4 0 1 0 -8 0 Z"/></g>`,
  // sparks by the head
  (g) => `<g stroke="${g}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M44 96 L52 104 L46 110 L56 120"/><path d="M40 120 l6 4"/><path d="M60 90 l5 -4"/></g><circle cx="56" cy="120" r="2.5" fill="${g}"/>`,
];

const CATS = {
  bg: BG, metal: METAL, trim: TRIM, glow: GLOW,
  collar: COLLAR, vfin: VFIN, antenna: ANTENNA, panel: PANEL,
  eyes: EYES, nose: NOSE, mouth: MOUTH, cheek: CHEEK,
  squad: SQUAD, accessory: ACCESSORY,
};

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const m = p('metal');
  const t = p('trim');
  const g = p('glow');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    ears(m, t),
    neck(m),
    head(m),
    p('collar')(m, t, g),
    panelLines(),
    visorHousing(t),
    p('eyes')(g),
    p('nose')(),
    p('mouth')(g),
    p('cheek')(t),
    p('panel')(g),
    p('vfin')(t),
    p('antenna')(t, g),
    p('squad')(),
    p('accessory')(g),
  ];
  return svgDoc(options.size, layers);
}
