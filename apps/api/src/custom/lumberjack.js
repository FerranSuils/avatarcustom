/*!
 * "lumberjack" — seed-composed 2D avatar style. Rugged woodcutters in knit
 * beanies/toques (pom or plain) or fur trapper hats, big natural beards that
 * keep the mouth zone clear, and plaid flannel collars. All parts are authored
 * on the shared template (viewBox 0 0 240 240, face at cx=120) so every
 * combination lines up. A hat hides the crown hair; expressive avataaars-grade
 * mouths and eyes always render on top. Add entries to any array for variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('lumberjack');
const S = '#1f1712';
const W = 4;

// Outdoorsy complexions, light to deep.
const SKIN = ['#ffdbb4', '#f8d3b0', '#f2c6a0', '#eab188', '#e8b98c', '#dca877', '#c68642', '#a9744f', '#8d5524', '#7a4a2b', '#5c3a21'];
// Natural hair/beard tones — browns, gingers, blonds, black and a grey.
const HAIRC = ['#2b2b2b', '#3a2a1a', '#4a3222', '#5c3a21', '#6f4e37', '#7a4a24', '#a85a2a', '#b34a2a', '#caa14a', '#8a8f98'];
// Knit yarn colors for the beanies/toques.
const YARN = ['#c0392b', '#e07b39', '#2e7d4f', '#31589e', '#8a4fa0', '#caa14a'];
// Backdrops: forest green, timber brown, autumn orange, fog grey, campfire.
const BG = ['#3e6b4f', '#5a7d5a', '#7ba05b', '#8a6a4a', '#a67c52', '#6b4a2b', '#d98c3f', '#e0a04a', '#c65b2e', '#9aa3ab', '#b8c0c8', '#8f9aa5', '#e8b04a'];

// Every lumberjack hair tone is natural, so a beard just inherits it; the
// guard keeps things safe if an off-palette color is ever added.
const NATURAL = HAIRC;
const beardColor = (c) => (NATURAL.includes(c) ? c : '#3a2a20');

const neck = (skin) =>
  `<path d="M104 194 L104 214 Q120 222 136 214 L136 194 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// A heart, used by the heart-eyes expression.
const heart = (cx, cy) =>
  `<path d="M${cx} ${cy + 9} C${cx - 13} ${cy} ${cx - 9} ${cy - 13} ${cx} ${cy - 5} C${cx + 9} ${cy - 13} ${cx + 13} ${cy} ${cx} ${cy + 9} Z" fill="#e0426f" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;

// A woven braid hanging from (x, y) for `len` — used by the braided beard.
const braid = (x, y, len, c) => {
  let s = `<rect x="${x - 8}" y="${y}" width="16" height="${len}" rx="8" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;
  const n = Math.max(2, Math.floor(len / 16));
  for (let i = 0; i < n; i++) {
    const yy = y + 9 + (i * (len - 14)) / n;
    s += `<path d="M${x - 8} ${yy} Q${x} ${yy + 7} ${x + 8} ${yy}" fill="none" stroke="${S}" stroke-width="2.5"/>`;
  }
  return s;
};

// PLAID flannel collar: a rounded yoke with woven check stripes, fold-down
// collar flaps and buttons. flannel(base, dark, light) builds one colorway.
const flannel = (base, dark, light) =>
  `<path d="M26 240 C28 212 60 204 120 204 C180 204 212 212 214 240 Z" fill="${base}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<g fill="${dark}" opacity="0.5">${[[50, 214], [74, 208], [98, 208], [133, 208], [157, 208], [181, 214]].map(([x, y]) => `<rect x="${x}" y="${y}" width="9" height="${240 - y}"/>`).join('')}</g>` +
  `<path d="M30 225 C90 217 150 217 210 225" stroke="${dark}" stroke-width="8" fill="none" opacity="0.55"/>` +
  `<path d="M30 235 C90 228 150 228 210 235" stroke="${light}" stroke-width="2.5" fill="none" opacity="0.7"/>` +
  `<path d="M120 210 V240" stroke="${S}" stroke-width="2" opacity="0.35"/>` +
  `<path d="M103 201 Q92 215 101 228 L120 213 Z" fill="${base}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
  `<path d="M137 201 Q148 215 139 228 L120 213 Z" fill="${base}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
  `<circle cx="120" cy="221" r="2.6" fill="${light}" stroke="${S}" stroke-width="1.4"/>` +
  `<circle cx="120" cy="233" r="2.6" fill="${light}" stroke="${S}" stroke-width="1.4"/>`;

const COLLAR = [
  () => flannel('#b3362b', '#26211e', '#e8c8a0'),
  () => flannel('#2e6b45', '#1a2e22', '#d8e8c8'),
  () => flannel('#31589e', '#1c2b4a', '#c8d8ee'),
  () => flannel('#5a6068', '#2b2f33', '#d0d5da'),
  () => flannel('#d9772f', '#6b3a1a', '#f2d0a0'),
  () => flannel('#2e7d7a', '#163a3a', '#c8e8e0'),
];

// Knit beanie building blocks — a SINGLE wide silhouette: the dome hugs the
// head (base as wide as the head at the meet line) and the ribbed cuff spans
// the full head width, tucking the dome edge under. No skull-cap layer behind.
const beanieDome = (c) =>
  `<path d="M52 102 C52 56 86 42 120 42 C154 42 188 56 188 102 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
  `<path d="M84 50 C80 68 80 86 84 100 M120 44 V100 M156 50 C160 68 160 86 156 100" stroke="${S}" stroke-width="2" opacity="0.22" fill="none"/>`;
const beanieCuff = (c) =>
  `<rect x="48" y="96" width="144" height="19" rx="9" fill="${c}" stroke="${S}" stroke-width="${W}"/>` +
  `<path d="M62 100 v11 M78 99 v13 M94 98 v14 M110 98 v14 M126 98 v14 M142 98 v14 M158 99 v13 M176 100 v11" stroke="${S}" stroke-width="2" opacity="0.25"/>`;
const pom = () => `<circle cx="120" cy="40" r="14" fill="#f6f1e6" stroke="${S}" stroke-width="3"/><g stroke="${S}" stroke-width="1.4" opacity="0.4"><path d="M112 34 l16 12 M128 34 l-16 12 M120 30 v20"/></g>`;

// HAT — knit toques and trapper hats. Takes the yarn color (c). A couple none.
const HAT = [
  () => '',
  () => '',
  // classic pom beanie
  (c) => beanieDome(c) + pom() + beanieCuff(c),
  // plain cuffed toque
  (c) => beanieDome(c) + beanieCuff(c),
  // striped beanie with a pom
  (c) => beanieDome(c) + `<path d="M60 74 C80 63 160 63 180 74" stroke="#f6f1e6" stroke-width="9" fill="none"/><path d="M55 92 C82 82 158 82 185 92" stroke="#f6f1e6" stroke-width="9" fill="none"/>` + pom() + beanieCuff(c),
  // slouchy knit, back-weighted
  (c) => `<path d="M50 102 C48 58 72 34 114 32 C154 30 176 44 184 66 C196 74 196 90 188 102 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M88 42 C82 62 82 84 86 100 M128 36 C124 58 124 82 128 100 M162 48 C162 66 162 84 162 100" stroke="${S}" stroke-width="2" opacity="0.22" fill="none"/>` + beanieCuff(c),
  // fur trapper hat with earflaps
  () => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M36 108 C34 138 40 158 52 168 C64 160 68 138 66 112 Z" fill="#6b4a2b"/><path d="M204 108 C206 138 200 158 188 168 C176 160 172 138 174 112 Z" fill="#6b4a2b"/><circle cx="52" cy="171" r="6" fill="#e8dcc8"/><circle cx="188" cy="171" r="6" fill="#e8dcc8"/><path d="M52 100 C52 56 86 40 120 40 C154 40 188 56 188 100 Z" fill="#6b4a2b"/><path d="M44 100 C60 88 180 88 196 100 C196 112 190 118 184 118 C178 108 62 108 56 118 C50 118 44 112 44 100 Z" fill="#e8dcc8"/></g>`,
  // dark watch cap, double cuff
  () => `<path d="M54 100 C54 60 88 46 120 46 C152 46 186 60 186 100 Z" fill="#3b4046" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><rect x="48" y="94" width="144" height="22" rx="10" fill="#3b4046" stroke="${S}" stroke-width="${W}"/><path d="M50 105 h140" stroke="${S}" stroke-width="2" opacity="0.3"/><path d="M62 98 v16 M80 97 v18 M98 96 v19 M120 96 v19 M142 96 v19 M160 97 v18 M178 98 v16" stroke="${S}" stroke-width="2" opacity="0.25"/>`,
];

// HAIR — rugged crowns, shown only when there's no hat. Takes (c).
const HAIR = [
  () => '',
  // shaggy zigzag mop
  (c) => `<path d="M50 120 L64 70 L82 100 L96 56 L116 96 L126 52 L146 98 L162 64 L178 104 L190 120 C190 78 160 40 120 40 C80 40 50 78 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // long mane with two hanging side locks
  (c) => `<path d="M48 122 C48 70 82 40 120 40 C158 40 192 70 192 122 C192 98 174 82 152 86 C152 64 88 64 88 86 C66 82 48 98 48 122 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M50 110 C42 150 44 184 52 206 C60 196 62 180 68 160 C60 142 54 124 58 110 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M190 110 C198 150 196 184 188 206 C180 196 178 180 172 160 C180 142 186 124 182 110 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // man bun
  (c) => `<circle cx="120" cy="30" r="15" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 30 L120 60" stroke="${S}" stroke-width="${W}"/><path d="M58 116 C58 74 86 46 120 46 C154 46 182 74 182 116 C182 98 168 86 150 88 C150 72 90 72 90 88 C72 86 58 98 58 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // short crop
  (c) => `<path d="M52 116 C52 72 84 46 120 46 C156 46 188 72 188 116 C188 100 172 90 150 92 C150 78 90 78 90 92 C68 90 52 100 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // side part sweep
  (c) => `<path d="M52 120 C52 70 82 42 120 42 C160 42 188 70 188 116 C188 96 172 80 150 84 C150 64 118 62 108 74 C104 66 78 70 72 92 C60 96 52 106 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // curly mop
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="72" cy="78" r="24"/><circle cx="104" cy="60" r="26"/><circle cx="140" cy="60" r="26"/><circle cx="170" cy="80" r="22"/><path d="M56 110 C56 74 84 48 120 48 C156 48 186 74 186 110 C186 94 170 84 150 86 C150 70 90 70 90 86 C70 84 56 94 56 110 Z"/></g>`,
];

// BROWS — heavy woodsman brows around y100–110. Takes the hair color (c).
const BROWS = [
  (c) => `<path d="M84 106 h28" stroke="${c}" stroke-width="7" stroke-linecap="round"/><path d="M128 106 h28" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`,
  // determined angled (inner low)
  (c) => `<path d="M86 101 l24 7" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M154 101 l-24 7" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`,
  // raised arches
  (c) => `<path d="M86 106 q12 -9 24 -2" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M130 104 q12 -7 24 2" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`,
  // worried (inner ends lifted)
  (c) => `<path d="M86 108 Q100 108 110 102" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M154 108 Q140 108 130 102" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`,
  // bushy tufts
  (c) => `<g stroke="${c}" stroke-width="3.5" stroke-linecap="round"><path d="M84 108 l8 -5 M92 104 l8 4 M100 106 l10 -3 M128 105 l8 3 M136 108 l8 -4 M144 104 l10 4"/></g>`,
  // one raised, skeptical
  (c) => `<path d="M86 106 h24" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M130 100 q12 -5 24 0" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`,
];

// EYES — full expression set. cy≈126, left cx≈98, right cx≈142.
const EYES = [
  // steady round
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="5" fill="${S}"/>`,
  // hearts
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X
  () => `<g stroke="${S}" stroke-width="5" stroke-linecap="round"><path d="M90 118 L106 134 M106 118 L90 134 M134 118 L150 134 M150 118 L134 134"/></g>`,
  // crying — sad closed lids with a tear
  () => `<path d="M87 124 q11 7 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 124 q11 7 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M96 133 C91 143 89 150 96 155 C103 150 101 143 96 133 Z" fill="#8fd8ea" stroke="${S}" stroke-width="2"/>`,
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="5" fill="${S}"/>`,
  // squint-happy
  () => `<path d="M86 128 q12 -12 24 0" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M90 132 q8 4 16 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><path d="M130 128 q12 -12 24 0" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M134 132 q8 4 16 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
  // surprised-wide
  () => `<circle cx="98" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="128" r="4" fill="${S}"/><circle cx="142" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="128" r="4" fill="${S}"/>`,
  // closed-content with lashes
  () => `<path d="M87 128 Q98 118 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 118 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M88 129 l-4 3 M108 129 l4 3 M132 129 l-4 3 M152 129 l4 3" stroke="${S}" stroke-width="2" stroke-linecap="round"/>`,
  // side-glance
  () => `<ellipse cx="98" cy="126" rx="12" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="104" cy="127" r="4.5" fill="${S}"/><ellipse cx="142" cy="126" rx="12" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="148" cy="127" r="4.5" fill="${S}"/>`,
  // steely timber squint
  () => `<path d="M86 123 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="128" r="3.5" fill="${S}"/><path d="M130 123 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="128" r="3.5" fill="${S}"/>`,
];

// NOSE — around y132–146.
const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<ellipse cx="120" cy="144" rx="6" ry="5" fill="#00000018" stroke="${S}" stroke-width="2.5"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M112 144 q8 6 16 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="112" cy="143" r="1.6" fill="${S}"/><circle cx="128" cy="143" r="1.6" fill="${S}"/>`,
];

// MOUTH — full avataaars-grade expression set around y150–205. Renders after
// the beard so expressions are always visible. Takes the skin tone (sk) for
// the puffed-cheek variant.
const MOUTH = [
  // smile
  () => `<path d="M104 164 Q120 180 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big toothy laugh
  () => `<path d="M100 160 Q120 164 140 160 Q138 188 120 192 Q102 188 100 160 Z" fill="#7a2233" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M103 162 Q120 166 137 162 L135 170 Q120 173 105 170 Z" fill="#fff"/>`,
  // serious line
  () => `<path d="M106 168 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sad frown
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // grimace — teeth grid
  () => `<path d="M100 158 Q120 154 140 158 L140 174 Q120 178 100 174 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 166 Q120 170 140 166 M108 157 v16 M120 156 v18 M132 157 v16" stroke="${S}" stroke-width="2" fill="none"/>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="124" cy="176" rx="8" ry="9" fill="#e5738a" stroke="${S}" stroke-width="3"/><path d="M124 172 v8" stroke="${S}" stroke-width="1.5" opacity="0.4"/>`,
  // scream-open
  () => `<path d="M104 156 Q120 150 136 156 Q144 176 120 192 Q96 176 104 156 Z" fill="#5e1626" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M107 157 Q120 152 133 157 L131 163 Q120 160 109 163 Z" fill="#fff"/><ellipse cx="120" cy="184" rx="7" ry="4" fill="#c9556e"/>`,
  // vomit — open mouth with a light-green stream and drips over the chin
  () => `<path d="M102 158 Q120 150 138 158 Q136 170 120 172 Q104 170 102 158 Z" fill="#5e1626" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M106 165 C101 180 105 193 120 199 C135 193 139 180 134 165 C129 171 111 171 106 165 Z" fill="#a8d868" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M113 194 q7 4 14 0" stroke="#7fb352" stroke-width="2.5" fill="none"/><circle cx="99" cy="194" r="4" fill="#a8d868" stroke="${S}" stroke-width="2"/><circle cx="141" cy="189" r="3.2" fill="#a8d868" stroke="${S}" stroke-width="2"/><circle cx="120" cy="203" r="3" fill="#a8d868" stroke="${S}" stroke-width="2"/>`,
  // eating/chewing — puffed cheeks with crumbs
  (sk) => `<circle cx="94" cy="163" r="12" fill="${sk}" stroke="${S}" stroke-width="3"/><circle cx="146" cy="163" r="12" fill="${sk}" stroke="${S}" stroke-width="3"/><path d="M112 170 q8 6 16 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="118" cy="184" r="1.6" fill="${S}"/><circle cx="128" cy="181" r="1.4" fill="${S}"/>`,
  // disbelief wavy
  () => `<path d="M102 168 q6 -7 12 0 q6 7 12 0 q6 -7 12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // chewing on a twig
  () => `<path d="M106 167 h22" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M126 166 L158 154" stroke="#7a4a24" stroke-width="4.5" stroke-linecap="round"/><path d="M150 150 q7 -5 12 -3 q-5 6 -11 7 Z" fill="#5fae62" stroke="${S}" stroke-width="1.6"/>`,
  // gap-tooth grin
  () => `<path d="M100 162 Q120 182 140 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 162 h40" stroke="${S}" stroke-width="4"/><rect x="115" y="163" width="9" height="8" fill="#5e1626"/>`,
];

// BEARD — big natural beards. The inner edge stays above y176 only at the
// sides, so the mouth zone stays open; the mouth also renders on top. Takes (c).
const BEARD = [
  () => '',
  () => '',
  // heavy stubble
  () => `<path d="M70 150 C78 196 96 208 120 208 C144 208 162 196 170 150 C170 176 150 192 120 192 C90 192 70 176 70 150 Z" fill="#00000026"/>`,
  // full rounded
  (c) => `<path d="M66 148 C74 198 96 210 120 210 C144 210 166 198 174 148 C174 176 168 186 150 190 C150 176 90 176 90 190 C72 186 66 176 66 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // bushy extra-wide
  (c) => `<path d="M62 144 C68 202 96 216 120 216 C144 216 172 202 178 144 C178 178 170 188 150 192 C150 178 90 178 90 192 C70 188 62 178 62 144 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // braided — full beard finished with two woven braids
  (c) => `<path d="M66 146 C72 196 96 208 120 208 C144 208 168 196 174 146 C174 176 166 186 150 190 C150 176 90 176 90 190 C74 186 66 176 66 146 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` + braid(106, 196, 36, c) + braid(134, 196, 36, c),
  // long pointed
  (c) => `<path d="M66 148 C68 206 92 234 120 234 C148 234 172 206 174 148 C174 178 166 188 150 192 C150 178 90 178 90 192 C74 188 66 178 66 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // mustache only (mouth renders over it)
  (c) => `<path d="M120 156 C108 148 96 150 92 161 C101 165 111 161 120 158 C129 161 139 165 148 161 C144 150 132 148 120 156 Z" fill="${c}" stroke="${S}" stroke-width="3"/>`,
];

// CHEEKS — wind-burn. A couple of none.
const CHEEKS = [
  () => '',
  () => '',
  () => `<ellipse cx="82" cy="150" rx="10" ry="6" fill="#e2705a" opacity="0.45"/><ellipse cx="158" cy="150" rx="10" ry="6" fill="#e2705a" opacity="0.45"/>`,
  // cold-nipped: cheeks and nose tip
  () => `<ellipse cx="82" cy="150" rx="9" ry="6" fill="#e2705a" opacity="0.5"/><ellipse cx="158" cy="150" rx="9" ry="6" fill="#e2705a" opacity="0.5"/><circle cx="120" cy="146" r="5.5" fill="#e2705a" opacity="0.5"/>`,
];

// ACCESSORY — timber-camp props, drawn behind the head/over the flannel.
const ACCESSORY = [
  () => '',
  () => '',
  () => '',
  // axe propped behind the left shoulder
  () => `<g transform="translate(30 190) rotate(-16)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-5" y="-46" width="10" height="98" rx="4" fill="#a97c50"/><path d="M5 -44 C26 -46 40 -36 44 -20 C30 -28 16 -30 4 -28 Z" fill="#b7c0c8"/><path d="M-5 -44 l-8 4 v9 l8 2 Z" fill="#8f979e"/></g>`,
  // a cut log by the right shoulder
  () => `<g transform="translate(198 222) rotate(6)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-30" y="-12" width="58" height="26" rx="11" fill="#8a5a34"/><ellipse cx="28" cy="1" rx="9" ry="13" fill="#d9b380"/><circle cx="28" cy="1" r="4.5" fill="none" stroke="#a97c50" stroke-width="2"/><path d="M-24 -4 h30 M-22 6 h24" stroke="#5c3a21" stroke-width="1.6" opacity="0.6"/></g>`,
  // wood chips flying
  () => `<g fill="#d9b380" stroke="${S}" stroke-width="1.5">${[[34, 88], [206, 108], [28, 168], [210, 178]].map(([x, y]) => `<path d="M${x} ${y} l11 -5 4 6 -11 5 Z"/>`).join('')}</g>`,
  // suspenders over the flannel
  () => `<g stroke="${S}" stroke-width="1.5"><path d="M97 206 L93 240" stroke="#5a3a22" stroke-width="9"/><path d="M143 206 L147 240" stroke="#5a3a22" stroke-width="9"/><rect x="88" y="230" width="11" height="8" rx="2" fill="#c9ccd1"/><rect x="141" y="230" width="11" height="8" rx="2" fill="#c9ccd1"/></g>`,
  // a mug of cocoa with steam
  () => `<g transform="translate(202 220)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-13" y="-12" width="26" height="26" rx="4" fill="#c0392b"/><path d="M13 -6 a8 8 0 0 1 0 14" fill="none"/><ellipse cx="0" cy="-12" rx="13" ry="4" fill="#6b4a2b" stroke-width="2.5"/></g><path d="M196 200 q3 -6 0 -12 M206 202 q3 -6 0 -10" stroke="#ffffff" stroke-width="2.5" fill="none" opacity="0.8" stroke-linecap="round"/>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, yarn: YARN, hat: HAT, hair: HAIR, collar: COLLAR, cheeks: CHEEKS, beard: BEARD, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const yarn = p('yarn');
  const bg = normColor(options.backgroundColor) || p('bg');
  // A hat hides the crown hair so buns and manes don't poke through the knit.
  const hatFrag = p('hat')(yarn);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    neck(skin),
    p('collar')(),
    p('accessory')(),
    ears(skin),
    head(skin),
    p('cheeks')(),
    p('beard')(beardColor(hairc)),
    p('brows')(hairc),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    hatFrag ? '' : p('hair')(hairc),
    hatFrag,
  ];
  return svgDoc(options.size, layers);
}
