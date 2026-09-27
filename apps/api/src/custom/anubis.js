/*!
 * "anubis" — seed-composed 2D avatar style. Anubis, jackal-headed Egyptian god
 * of the dead. All parts authored on one template (viewBox 0 0 240 240, face at
 * cx=120) so every combination fits: an obsidian jackal head with tall pointed
 * EARS, an elongated black SNOUT carrying avataaars-grade expression mouths,
 * kohl-lined golden divine EYES, a striped nemes HEADDRESS (hat rule — one wide
 * silhouette; ears rise above it) or a bare head, and a broad usekh COLLAR. The
 * fur is uniformly dark, so facial linework is inked in pale gold so it reads.
 * Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('anubis');
const S = '#15100a';
const W = 4;

const GOLD = '#e8b93a';
const GOLDD = '#b8862a';
const FI = '#f0dca8';       // pale-gold facial ink — reads on the dark jackal fur
const LAPIS = '#1f57c8';
const REDX = '#b0202a';
const TURQ = '#2ca6a4';
const GREENX = '#2a7d4f';
const CARN = '#b0402a';
const EARIN = '#7a5a30';    // warm bronze inner-ear
const SCLERA = '#f4ead2';
const PUP = '#20160a';

// Obsidian, navy-black, charcoal, bronze-black, gold-black complexions (all dark).
const FUR = ['#17161c', '#191a26', '#20202a', '#2a2b31', '#33291a', '#2a2016', '#3a2e1c', '#1c1a24', '#242a36', '#2e2622'];
// The second colour of the nemes stripes (gold is the constant first colour).
const STRIPE = [LAPIS, REDX, TURQ, GREENX, '#25408f', '#7a1f8a'];
// Tomb gold, lapis blue, sand, deep purple, obsidian.
const BG = ['#c9a24b', '#b8862a', '#caa85e', '#1f3a8a', '#25408f', '#2a4faf', '#d8bd82', '#c9a86a', '#3a2a5a', '#4a2f6e', '#1a1420', '#241a2e', '#1f5a54', '#8a5a2a'];

// Tonal shade helper (lighten f>1 / darken f<1) — keeps accents in-family.
const clamp = (x) => Math.max(0, Math.min(255, Math.round(x)));
const shade = (hex, f) => {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  if (f <= 1) { r *= f; g *= f; b *= f; }
  else { const t = f - 1; r += (255 - r) * t; g += (255 - g) * t; b += (255 - b) * t; }
  return `#${((1 << 24) | (clamp(r) << 16) | (clamp(g) << 8) | clamp(b)).toString(16).slice(1)}`;
};
// Mirror a left-side fragment across x=120 so pairs stay perfectly symmetric.
const pair = (m) => `${m}<g transform="translate(240 0) scale(-1 1)">${m}</g>`;

const head = (c) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;
const shoulders = (c) =>
  `<path d="M36 240 L36 216 C36 200 76 192 120 192 C164 192 204 200 204 216 L204 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;
const neck = (c) =>
  `<path d="M104 190 h32 v16 q0 8 -16 8 q-16 0 -16 -8 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;
// Elongated jackal muzzle (raised, tonally lifted) carrying the nose + mouth.
const snout = (c) =>
  `<path d="M120 122 C110 122 104 138 106 158 C107 176 112 190 120 190 C128 190 133 176 134 158 C136 138 130 122 120 122 Z" fill="${shade(c, 1.32)}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;

// Small expression building blocks (shared eye anchors: cy126, cx 98 / 142).
const eyeO = (cx, r = 10) =>
  `<circle cx="${cx}" cy="126" r="${r}" fill="${SCLERA}" stroke="${S}" stroke-width="2.5"/>` +
  `<circle cx="${cx}" cy="126" r="4.5" fill="${PUP}"/><circle cx="${cx - 3}" cy="122" r="1.6" fill="#fff"/>`;
const heart = (cx) =>
  `<path d="M${cx} 132 C${cx - 9} 124 ${cx - 9} 115 ${cx - 4} 115 C${cx - 1.5} 115 ${cx} 117 ${cx} 119 ` +
  `C${cx} 117 ${cx + 1.5} 115 ${cx + 4} 115 C${cx + 9} 115 ${cx + 9} 124 ${cx} 132 Z" fill="#e8476b" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;
const xeye = (cx) =>
  `<path d="M${cx - 8} 118 L${cx + 8} 134 M${cx + 8} 118 L${cx - 8} 134" stroke="${FI}" stroke-width="4.5" stroke-linecap="round"/>`;
const tear = (cx) =>
  `<path d="M${cx} 137 C${cx - 4} 147 ${cx - 4} 153 ${cx} 155 C${cx + 4} 153 ${cx + 4} 147 ${cx} 137 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`;
// Kohl-lined almond divine eye centred at cx; `dir` flicks the gold liner outward.
const almond = (cx, dir, iris = GOLD) =>
  `<path d="M${cx - 14} 126 Q${cx} 114 ${cx + 14} 126 Q${cx} 133 ${cx - 14} 126 Z" fill="${SCLERA}" stroke="${S}" stroke-width="2"/>` +
  `<circle cx="${cx}" cy="126" r="5" fill="${iris}"/><circle cx="${cx}" cy="126" r="2" fill="${PUP}"/>` +
  `<path d="M${cx - 14} 124 Q${cx} 113 ${cx + 14} 123" fill="none" stroke="${FI}" stroke-width="3.5" stroke-linecap="round"/>` +
  `<path d="M${cx + dir * 13} 124 l${dir * 9} -3" stroke="${FI}" stroke-width="3.5" stroke-linecap="round"/>`;

// EARS — tall pointed jackal ears, always present (drawn behind the headdress,
// so only the tips rise above a nemes; the whole ear shows on a bare head).
const EARS = [
  // tall erect pointed
  (f) => pair(`<path d="M58 74 L68 8 L98 60 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M68 58 L73 22 L88 52 Z" fill="${EARIN}"/>`),
  // alert, angled forward
  (f) => pair(`<path d="M56 76 L78 12 L100 62 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M68 60 L82 24 L92 54 Z" fill="${EARIN}"/>`),
  // broad-based tall
  (f) => pair(`<path d="M50 78 L66 10 L104 64 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M62 62 L72 26 L92 56 Z" fill="${EARIN}"/>`),
  // very tall slender
  (f) => pair(`<path d="M62 72 L70 6 L92 58 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M70 56 L74 20 L84 50 Z" fill="${EARIN}"/>`),
  // one ear tipped over (left erect, right bent)
  (f) => `<path d="M58 74 L68 8 L98 60 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M68 58 L73 22 L88 52 Z" fill="${EARIN}"/>` +
    `<path d="M142 60 L172 22 L186 40 L166 74 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M152 58 L170 36 L174 46 Z" fill="${EARIN}"/>`,
  // swept slightly back
  (f) => pair(`<path d="M54 76 L60 14 L98 62 Z" fill="${f}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M64 60 L68 28 L88 56 Z" fill="${EARIN}"/>`),
];

// Nemes head-cloth: gold crown dome, headband and two striped side lappets — one
// single wide silhouette hugging the whole head (hat rule). Ears rise above it.
const nemes = (stripe, { broad = false, plain = false } = {}) => {
  const li = broad ? 74 : 80, ri = 240 - li, lo = broad ? 36 : 42, ro = 240 - lo;
  let s =
    `<path d="M52 88 C52 50 84 32 120 32 C156 32 188 50 188 88 Q120 82 52 88 Z" fill="${GOLD}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M${li} 86 L${li} 204 L${lo} 208 L${lo - 4} 120 L52 86 Z" fill="${GOLD}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M${ri} 86 L${ri} 204 L${ro} 208 L${ro + 4} 120 L188 86 Z" fill="${GOLD}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
  if (!plain) {
    s += `<g stroke="${stripe}" stroke-width="5" stroke-linecap="round">`;
    s += [[94, 146, 48], [86, 154, 56], [76, 164, 64], [66, 174, 72], [58, 182, 80]]
      .map(([x1, x2, y]) => `<path d="M${x1} ${y} L${x2} ${y}"/>`).join('');
    const lys = [102, 116, 130, 144, 158, 172, 186, 198];
    s += lys.map((y) => `<path d="M${lo + 8} ${y} L${li - 2} ${y}"/>`).join('');
    s += lys.map((y) => `<path d="M${ri + 2} ${y} L${ro - 8} ${y}"/>`).join('');
    s += `</g>`;
  }
  return s;
};

// HEADDRESS — bare head (ears + snout show) or a full nemes. The nemes always
// suppresses nothing but frames the face; the jackal ears rise above it.
const HEADDRESS = [
  // bare jackal head
  () => '',
  // bare head with a slim gold diadem browband + turquoise disc
  () => `<path d="M58 92 Q120 84 182 92 L180 103 Q120 95 60 103 Z" fill="${GOLD}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<circle cx="120" cy="97" r="6" fill="${TURQ}" stroke="${S}" stroke-width="2"/>`,
  // classic striped nemes
  (stripe) => nemes(stripe),
  // nemes with broad lappets
  (stripe) => nemes(stripe, { broad: true }),
  // plain burnished-gold nemes
  () => nemes(GOLDD, { plain: true }),
  // nemes crowned with a sun disc
  (stripe) => nemes(stripe) + `<circle cx="120" cy="28" r="10" fill="${GOLD}" stroke="${S}" stroke-width="2.5"/>`,
  // nemes with a jewelled brow band
  (stripe) => nemes(stripe) +
    `<g stroke="${S}" stroke-width="1.5"><rect x="70" y="84" width="100" height="7" rx="3" fill="${LAPIS}"/><circle cx="120" cy="87" r="4" fill="${GOLD}"/></g>`,
];

// Strong divine brows, inked in gold so they read on the dark fur (~y106).
const BROWS = [
  () => `<path d="M84 108 h26" stroke="${FI}" stroke-width="5" stroke-linecap="round"/><path d="M130 108 h26" stroke="${FI}" stroke-width="5" stroke-linecap="round"/>`,
  () => `<path d="M84 108 q13 -5 26 0" fill="none" stroke="${FI}" stroke-width="5" stroke-linecap="round"/><path d="M130 108 q13 -5 26 0" fill="none" stroke="${FI}" stroke-width="5" stroke-linecap="round"/>`,
  () => `<path d="M82 108 h28 l7 -3" fill="none" stroke="${FI}" stroke-width="5" stroke-linecap="round"/><path d="M158 108 h-28 l-7 -3" fill="none" stroke="${FI}" stroke-width="5" stroke-linecap="round"/>`,
  () => `<path d="M84 105 l26 4" stroke="${FI}" stroke-width="5" stroke-linecap="round"/><path d="M156 105 l-26 4" stroke="${FI}" stroke-width="5" stroke-linecap="round"/>`,
  () => `<path d="M84 106 q13 -7 26 -1" fill="none" stroke="${FI}" stroke-width="4.5" stroke-linecap="round"/><path d="M130 105 q13 -6 26 1" fill="none" stroke="${FI}" stroke-width="4.5" stroke-linecap="round"/>`,
  () => `<path d="M85 108 h24" stroke="${FI}" stroke-width="6.5" stroke-linecap="round"/><path d="M131 108 h24" stroke="${FI}" stroke-width="6.5" stroke-linecap="round"/>`,
];

// EYES — avataaars-grade set, all equally weighted, incl. kohl-lined divine eyes.
const EYES = [
  // kohl-lined golden divine
  () => almond(98, -1) + almond(142, 1),
  // lapis-iris divine
  () => almond(98, -1, LAPIS) + almond(142, 1, LAPIS),
  // hearts
  () => heart(98) + heart(142),
  // dizzy X-X
  () => xeye(98) + xeye(142),
  // crying
  () => eyeO(98) + eyeO(142) + tear(92) + tear(148),
  // wink (left closed)
  () => `<path d="M86 126 q12 7 24 0" fill="none" stroke="${FI}" stroke-width="4" stroke-linecap="round"/>` + almond(142, 1),
  // squint-happy
  () => `<path d="M86 128 Q98 118 110 128" fill="none" stroke="${FI}" stroke-width="4" stroke-linecap="round"/><path d="M130 128 Q142 118 154 128" fill="none" stroke="${FI}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  () => eyeO(98, 13) + eyeO(142, 13),
  // closed content
  () => `<path d="M86 123 Q98 132 110 123" fill="none" stroke="${FI}" stroke-width="4" stroke-linecap="round"/><path d="M130 123 Q142 132 154 123" fill="none" stroke="${FI}" stroke-width="4" stroke-linecap="round"/>`,
  // side glance
  () => `<circle cx="98" cy="126" r="10" fill="${SCLERA}" stroke="${S}" stroke-width="2.5"/><circle cx="103" cy="127" r="4.5" fill="${PUP}"/><circle cx="142" cy="126" r="10" fill="${SCLERA}" stroke="${S}" stroke-width="2.5"/><circle cx="147" cy="127" r="4.5" fill="${PUP}"/>`,
];

// NOSE — jackal nose pad at the muzzle, outlined in gold to read on the dark snout.
const NOSE = [
  () => `<path d="M110 144 Q120 139 130 144 Q133 153 120 157 Q107 153 110 144 Z" fill="#0c0c10" stroke="${FI}" stroke-width="2" stroke-linejoin="round"/><path d="M120 157 v6" stroke="${FI}" stroke-width="2" stroke-linecap="round"/>`,
  () => `<path d="M111 145 Q120 140 129 145 Q131 153 120 156 Q109 153 111 145 Z" fill="#0c0c10" stroke="${FI}" stroke-width="2" stroke-linejoin="round"/><circle cx="115" cy="150" r="1.4" fill="${FI}"/><circle cx="125" cy="150" r="1.4" fill="${FI}"/>`,
  () => `<path d="M111 144 Q120 139 129 144 Q131 152 120 155 Q109 152 111 144 Z" fill="#0c0c10" stroke="${FI}" stroke-width="2" stroke-linejoin="round"/><path d="M120 130 v10" stroke="${FI}" stroke-width="2" stroke-linecap="round" opacity="0.7"/>`,
];

// MOUTH — full avataaars-grade set adapted to the black snout. Line mouths are
// inked in gold; filled mouths carry their own colour. Takes the snout colour
// for the puffed-cheek eating variant. Index 5 vomit, 6 scream.
const MOUTH = [
  // smile
  () => `<path d="M104 165 Q120 178 136 165" fill="none" stroke="${FI}" stroke-width="4" stroke-linecap="round"/>`,
  // big laugh
  () => `<path d="M102 163 Q120 169 138 163 Q135 184 120 186 Q105 184 102 163 Z" fill="#7a1420" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><path d="M106 165 q14 4 28 0 l-2 6 q-12 3 -24 0 Z" fill="${SCLERA}"/><path d="M112 178 q8 5 16 0" fill="#c33a52"/>`,
  // grimace — teeth grid
  () => `<rect x="98" y="160" width="44" height="18" rx="7" fill="${SCLERA}" stroke="${S}" stroke-width="3"/><path d="M109 160 v18 M120 160 v18 M131 160 v18" stroke="${S}" stroke-width="1.8"/><path d="M98 169 h44" stroke="${S}" stroke-width="1.8"/>`,
  // tongue out
  () => `<path d="M104 163 Q120 175 136 163" fill="none" stroke="${FI}" stroke-width="4" stroke-linecap="round"/><path d="M113 168 Q112 182 121 182 Q130 182 129 168 Q121 173 113 168 Z" fill="#d9607a" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // eating / chewing — puffed muzzle (takes snout colour)
  (c) => `<circle cx="98" cy="162" r="12" fill="${c}" stroke="${S}" stroke-width="3"/><circle cx="142" cy="162" r="12" fill="${c}" stroke="${S}" stroke-width="3"/><path d="M108 166 q6 6 12 0 q6 6 12 0" fill="none" stroke="${FI}" stroke-width="4" stroke-linecap="round"/>`,
  // vomit — green stream over the chin to ~y205 (index 5)
  () => `<path d="M104 159 Q120 151 136 159 Q135 172 120 176 Q105 172 104 159 Z" fill="#7a1420" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M110 166 C107 179 106 191 109 200 Q120 207 131 200 C134 191 133 179 130 166 Q120 172 110 166 Z" fill="#a8e05f" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="187" rx="2.4" ry="3.2" fill="#7cc94e"/><ellipse cx="126" cy="193" rx="2.2" ry="2.8" fill="#7cc94e"/>` +
    `<circle cx="108" cy="205" r="2.8" fill="#a8e05f" stroke="${S}" stroke-width="1.5"/><circle cx="132" cy="203" r="2.4" fill="#a8e05f" stroke="${S}" stroke-width="1.5"/>`,
  // scream — huge dark open mouth (index 6)
  () => `<path d="M104 158 Q120 150 136 158 Q141 176 120 190 Q99 176 104 158 Z" fill="#3a0e16" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><path d="M110 182 Q120 174 130 182 Q120 187 110 182 Z" fill="#d9607a"/>`,
  // sad frown
  () => `<path d="M104 176 Q120 162 136 176" fill="none" stroke="${FI}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M106 168 h28" stroke="${FI}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy line
  () => `<path d="M104 168 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${FI}" stroke-width="4" stroke-linecap="round"/>`,
  // jackal snarl (theme) — asymmetric with a bared fang
  () => `<path d="M104 166 q16 8 32 -2" fill="none" stroke="${FI}" stroke-width="4" stroke-linecap="round"/><path d="M112 168 L116 178 L120 168 Z" fill="${SCLERA}" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`,
  // bared fangs grin (theme)
  () => `<path d="M102 164 q18 -6 36 0" fill="none" stroke="${FI}" stroke-width="4" stroke-linecap="round"/><path d="M108 164 L112 174 L116 164 Z" fill="${SCLERA}" stroke="${S}" stroke-width="1.5"/><path d="M124 164 L128 174 L132 164 Z" fill="${SCLERA}" stroke="${S}" stroke-width="1.5"/>`,
];

// The broad usekh collar: gold body, gem-bead rows and a beaded fringe.
const usekh = (arcs, { drops = true, terminals = false } = {}) =>
  `<g stroke="${S}" stroke-width="2" stroke-linejoin="round">` +
  `<path d="M56 198 Q120 182 184 198 Q192 224 180 240 L60 240 Q48 224 56 198 Z" fill="${GOLD}"/>` +
  arcs.map((c, i) => `<path d="M${70 - i * 4} ${208 + i * 9} Q120 ${196 + i * 9} ${170 + i * 4} ${208 + i * 9}" fill="none" stroke="${c}" stroke-width="6"/>`).join('') +
  (drops
    ? `<g fill="${arcs[arcs.length - 1]}" stroke="${S}" stroke-width="1">${Array.from({ length: 13 }, (_, k) => { const t = k / 12; const x = Math.round(64 + t * 112); const y = Math.round(235 - Math.sin(t * Math.PI) * 3); return `<circle cx="${x}" cy="${y}" r="3"/>`; }).join('')}</g>`
    : '') +
  (terminals ? `<g fill="${GOLDD}" stroke="${S}" stroke-width="1.5"><circle cx="58" cy="200" r="7"/><circle cx="182" cy="200" r="7"/></g>` : '') +
  `<path d="M98 190 Q120 200 142 190" fill="none" stroke="${S}" stroke-width="2"/>` +
  `</g>`;

const COLLAR = [
  () => '',
  () => usekh([TURQ, LAPIS, GOLD]),
  () => usekh([CARN, GOLD, TURQ]),
  () => usekh([LAPIS, TURQ, CARN], { terminals: true }),
  () => usekh([GOLD, GOLDD, GOLD]),
  () => usekh([TURQ, CARN, LAPIS, GOLD]),
];

// ACCESSORY — royal / funerary emblems (drawn on top). Mostly themed props.
const ACCESSORY = [
  () => '',
  () => '',
  // ankh at the shoulder
  () => `<g transform="translate(176 210)" stroke="${S}" stroke-width="2" stroke-linejoin="round"><circle cx="0" cy="-8" r="7" fill="none" stroke="${GOLD}" stroke-width="4"/><path d="M0 -1 v20 M-10 6 h20" stroke="${GOLD}" stroke-width="4" stroke-linecap="round"/></g>`,
  // was-scepter at the side
  () => `<g transform="translate(198 150)" stroke="${S}" stroke-width="2" stroke-linejoin="round"><rect x="-3" y="-6" width="6" height="86" rx="2" fill="${GOLDD}"/><path d="M-3 -6 q-11 -8 -2 -19 q11 5 5 19 Z" fill="${GOLD}"/><rect x="-8" y="74" width="16" height="6" fill="${GOLD}"/></g>`,
  // scarab on the brow
  () => `<g transform="translate(120 98)" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"><ellipse cx="0" cy="0" rx="8" ry="9" fill="${TURQ}"/><path d="M-7 -2 l-6 -2 M-7 2 l-6 3 M7 -2 l6 -2 M7 2 l6 3" stroke-width="2"/><path d="M0 -9 v18" stroke-width="1.2"/></g>`,
  // golden jackal-ear cuff on an ear tip
  () => `<g transform="translate(69 18)" stroke="${S}" stroke-width="1.5"><rect x="-8" y="0" width="16" height="7" rx="2" fill="${GOLD}"/><rect x="-7" y="9" width="14" height="5" rx="2" fill="${GOLD}"/></g>`,
  // the weighing scales of judgement at the shoulder
  () => `<g transform="translate(60 208)" stroke="${GOLD}" stroke-width="2" stroke-linejoin="round" fill="none"><path d="M0 -18 v24"/><path d="M-15 -13 h30"/><path d="M-15 -13 l-5 10 h10 Z" fill="${GOLD}"/><path d="M15 -13 l-5 10 h10 Z" fill="${GOLD}"/><circle cx="0" cy="-19" r="2.6" fill="${GOLD}"/></g>`,
];

const CATS = { bg: BG, fur: FUR, stripe: STRIPE, ears: EARS, headdress: HEADDRESS, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, collar: COLLAR, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const fur = p('fur');
  const stripe = p('stripe');
  const bg = normColor(options.backgroundColor) || p('bg');
  const snoutC = shade(fur, 1.32);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    shoulders(fur),
    neck(fur),
    head(fur),
    p('ears')(fur),
    p('headdress')(stripe),
    snout(fur),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(snoutC),
    p('collar')(),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
