/*!
 * "fox" — seed-composed 2D avatar. An adorable, front-facing fox.
 * SIGNATURE: big pointed EARS (a category, incl. giant fennec ears) + a white
 * MUZZLE with cheek markings + a pointy nose + a fluffy cheek-RUFF + a sly
 * slit-eye option. Fur spans classic red/orange, arctic white, grey, silver,
 * fennec cream, with a cross-fox marking sub-mode. Authored on the shared
 * template (viewBox 0 0 240 240, face cx=120, eyes cy124 at cx98/142, nose
 * ~y152, mouth ~y168) so every combination lines up. Expression rich
 * (avataaars-grade): sly grin, tongue blep, hearts, vomit, scream, berry…
 * Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('fox');
const S = '#2b2320';    // outline
const NOSEK = '#2e2620'; // nose dark
const WHITE = '#f7f3ea'; // muzzle / ear-fluff / tail-tip
const CROSS = '#4a3527'; // cross-fox dorsal marking
const BERRY = '#c0304a';
const W = 4;

// Fur — classic red/orange, arctic white, grey, silver, fennec cream.
const FUR = ['#e0762e', '#d9662a', '#c8531f', '#e88a3c', '#f6f2ea', '#efe7d8', '#8b96a1', '#a7b0b8', '#5b6169', '#6b7079', '#e8cfa0', '#eddcc0'];
// Themed backdrops: autumn orange, forest, snow blue, dusk, meadow.
const BG = ['#ffedd5', '#fed7aa', '#ffe4c4', '#dcfce7', '#c7ecd0', '#dbeafe', '#e0f2fe', '#e9d8fd', '#ded0f0', '#eaf7d0', '#d9f0b0', '#fff7ed', '#f3e8ff', '#ffe0d0'];

const head = (fur) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${fur}" stroke="${S}" stroke-width="${W}"/>`;

// EARS — big pointed ears are the signature; fennec giants included.
const EARS = [
  // classic pointed with cream inner + dark tips
  (fur) => `<path d="M56 76 L62 16 L100 58 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M184 76 L178 16 L140 58 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M64 60 L68 32 L86 54 Z" fill="${WHITE}"/><path d="M176 60 L172 32 L154 54 Z" fill="${WHITE}"/><path d="M62 16 L58 38 L74 34 Z" fill="${S}"/><path d="M178 16 L182 38 L166 34 Z" fill="${S}"/>`,
  // tall narrow
  (fur) => `<path d="M58 74 L66 8 L96 60 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M182 74 L174 8 L144 60 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M66 58 L70 26 L84 52 Z" fill="${WHITE}"/><path d="M174 58 L170 26 L156 52 Z" fill="${WHITE}"/><path d="M66 8 L62 30 L76 28 Z" fill="${S}"/><path d="M174 8 L178 30 L164 28 Z" fill="${S}"/>`,
  // GIANT fennec ears
  (fur) => `<path d="M40 88 L24 4 L108 54 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M200 88 L216 4 L132 54 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M46 78 L38 22 L92 52 Z" fill="${WHITE}"/><path d="M194 78 L202 22 L148 52 Z" fill="${WHITE}"/><path d="M40 76 C48 60 60 50 76 46" fill="none" stroke="${S}" stroke-width="2" opacity="0.4"/><path d="M200 76 C192 60 180 50 164 46" fill="none" stroke="${S}" stroke-width="2" opacity="0.4"/>`,
  // rounded-tip
  (fur) => `<path d="M54 74 C50 26 82 26 98 58 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M186 74 C190 26 158 26 142 58 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M66 56 C64 38 80 38 86 54 Z" fill="${WHITE}"/><path d="M174 56 C176 38 160 38 154 54 Z" fill="${WHITE}"/>`,
  // back-swept
  (fur) => `<path d="M60 78 L40 30 L100 58 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M180 78 L200 30 L140 58 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M66 62 L54 38 L88 56 Z" fill="${WHITE}"/><path d="M174 62 L186 38 L152 56 Z" fill="${WHITE}"/><path d="M40 30 L46 46 L58 40 Z" fill="${S}"/><path d="M200 30 L194 46 L182 40 Z" fill="${S}"/>`,
  // one ear flopped (cute)
  (fur) => `<path d="M56 76 L62 16 L100 58 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M64 60 L68 32 L86 54 Z" fill="${WHITE}"/><path d="M62 16 L58 38 L74 34 Z" fill="${S}"/><path d="M182 70 C196 60 206 78 196 92 C190 100 172 96 160 84 C150 74 150 62 160 58 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M180 74 C190 70 194 82 188 90 Z" fill="${WHITE}"/>`,
  // fluffy tufted (lynx-like tips)
  (fur) => `<path d="M56 74 L62 18 L100 58 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M184 74 L178 18 L140 58 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M62 18 l-4 -14 l8 6 l2 -12 l6 12" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M178 18 l4 -14 l-8 6 l-2 -12 l-6 12" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M66 58 L70 32 L84 52 Z" fill="${WHITE}"/><path d="M174 58 L170 32 L156 52 Z" fill="${WHITE}"/>`,
  // wide pointed
  (fur) => `<path d="M48 78 L58 22 L104 60 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M192 78 L182 22 L136 60 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M60 62 L66 36 L88 56 Z" fill="${WHITE}"/><path d="M180 62 L174 36 L152 56 Z" fill="${WHITE}"/><path d="M58 22 L55 42 L70 38 Z" fill="${S}"/><path d="M182 22 L185 42 L170 38 Z" fill="${S}"/>`,
];

// RUFF — the fluffy cheek fur, drawn behind the head so it pokes out the sides.
const RUFF = [
  () => '',
  // small ruff
  (fur) => `<path d="M52 150 C40 160 38 176 46 188 C50 178 56 174 60 168 C54 164 52 158 52 150 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M188 150 C200 160 202 176 194 188 C190 178 184 174 180 168 C186 164 188 158 188 150 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // big fluffy ruff (zigzag)
  (fur) => `<path d="M54 138 C34 150 30 180 44 198 L52 182 L58 196 L66 180 L72 190 C74 168 66 150 54 138 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M186 138 C206 150 210 180 196 198 L188 182 L182 196 L174 180 L168 190 C166 168 174 150 186 138 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // spiky pointed ruff
  (fur) => `<path d="M56 144 L36 150 L52 160 L34 170 L54 176 L44 192 L64 182 L62 200 L76 186 C74 168 68 152 56 144 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M184 144 L204 150 L188 160 L206 170 L186 176 L196 192 L176 182 L178 200 L164 186 C166 168 172 152 184 144 Z" fill="${fur}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
];

// MARKINGS — fur patterns on the face; incl. the cross-fox dorsal stripe.
const MARKINGS = [
  () => '',
  // white brow spots
  () => `<ellipse cx="98" cy="104" rx="9" ry="6" fill="${WHITE}" opacity="0.85"/><ellipse cx="142" cy="104" rx="9" ry="6" fill="${WHITE}" opacity="0.85"/>`,
  // cross-fox dorsal stripe (forehead + shoulder band)
  () => `<path d="M120 46 C112 80 112 120 120 150 C128 120 128 80 120 46 Z" fill="${CROSS}" opacity="0.75"/><path d="M70 176 C90 196 150 196 170 176 C150 186 90 186 70 176 Z" fill="${CROSS}" opacity="0.6"/>`,
  // cheek freckles
  () => `<g fill="${S}" opacity="0.5"><circle cx="92" cy="158" r="1.8"/><circle cx="84" cy="162" r="1.8"/><circle cx="100" cy="163" r="1.8"/><circle cx="148" cy="158" r="1.8"/><circle cx="156" cy="162" r="1.8"/><circle cx="140" cy="163" r="1.8"/></g>`,
  // dark eyeliner accents
  () => `<path d="M84 120 q14 -8 26 -2" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M130 118 q12 -6 26 2" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // white forehead blaze
  () => `<path d="M120 44 C114 72 114 100 120 120 C126 100 126 72 120 44 Z" fill="${WHITE}" opacity="0.8"/>`,
];

// MUZZLE — the white snout + pointy nose (signature). Around y138–188.
const foxNose = `<path d="M112 150 L128 150 L120 160 Z" fill="${NOSEK}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;
const MUZZLE = [
  // classic pointed white muzzle + triangle nose + philtrum
  () => `<path d="M120 138 C98 142 90 170 106 186 C112 192 128 192 134 186 C150 170 142 142 120 138 Z" fill="${WHITE}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` + foxNose + `<path d="M120 160 v10" stroke="${NOSEK}" stroke-width="2.5" stroke-linecap="round"/>`,
  // fennec: wide soft muzzle + small nose
  () => `<path d="M120 140 C94 144 86 172 104 188 C112 195 128 195 136 188 C154 172 146 144 120 140 Z" fill="${WHITE}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M114 150 L126 150 L120 158 Z" fill="${NOSEK}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/><path d="M120 158 v10" stroke="${NOSEK}" stroke-width="2.5" stroke-linecap="round"/>`,
  // masked: white muzzle + rounded dark nose
  () => `<path d="M120 138 C100 142 92 168 108 184 C114 190 126 190 132 184 C148 168 140 142 120 138 Z" fill="${WHITE}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><ellipse cx="120" cy="152" rx="9" ry="7" fill="${NOSEK}"/><path d="M120 159 v10" stroke="${NOSEK}" stroke-width="2.5" stroke-linecap="round"/>`,
  // minimal: small white chin + nose
  () => `<path d="M120 150 C108 152 104 172 114 184 C118 189 122 189 126 184 C136 172 132 152 120 150 Z" fill="${WHITE}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M114 152 L126 152 L120 161 Z" fill="${NOSEK}" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
];

// Expression building blocks (shared eye anchors: cy124, cx98/142). A soft halo
// keeps stroke-based eyes readable on darker silver/grey fur.
const eyeW = (cx, r = 9) => `<circle cx="${cx}" cy="124" r="${r}" fill="#fff" stroke="${S}" stroke-width="2.5"/>`;
const pup = (cx, dx = 0, dy = 1, r = 5) => `<circle cx="${cx + dx}" cy="${124 + dy}" r="${r}" fill="${S}"/><circle cx="${cx + dx - 2}" cy="${124 + dy - 3}" r="1.6" fill="#fff"/>`;
const halo = (d) => `<path d="${d}" fill="none" stroke="#fff" stroke-width="6.5" stroke-linecap="round" opacity="0.55"/><path d="${d}" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`;
const heartEye = (cx, cy = 123) => `<path d="M${cx} ${cy + 9} C${cx - 11} ${cy + 1} ${cx - 10} ${cy - 9} ${cx - 4.5} ${cy - 9} C${cx - 2} ${cy - 9} ${cx - 0.5} ${cy - 7} ${cx} ${cy - 4.5} C${cx + 0.5} ${cy - 7} ${cx + 2} ${cy - 9} ${cx + 4.5} ${cy - 9} C${cx + 10} ${cy - 9} ${cx + 11} ${cy + 1} ${cx} ${cy + 9} Z" fill="#ff4d6d" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="${cx - 4}" cy="${cy - 3}" r="1.6" fill="#fff" opacity="0.9"/>`;
const ftear = (cx) => `<path d="M${cx} 134 C${cx - 5} 145 ${cx - 5} 152 ${cx} 154 C${cx + 5} 152 ${cx + 5} 145 ${cx} 134 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`;

// EYES — avataaars-grade set with the sly slit-eye fox theme.
const EYES = [
  // round open
  () => eyeW(98) + pup(98) + eyeW(142) + pup(142),
  // hearts
  () => heartEye(98) + heartEye(142),
  // dizzy X-X
  () => eyeW(98, 8) + eyeW(142, 8) + `<path d="M92 118 L104 130 M104 118 L92 130" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M136 118 L148 130 M148 118 L136 130" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // crying
  () => eyeW(98) + pup(98) + eyeW(142) + pup(142) + ftear(90) + ftear(150),
  // wink (left closed)
  () => halo('M87 126 q11 8 22 0') + eyeW(142) + pup(142),
  // squint-happy
  () => halo('M87 128 Q98 117 109 128') + halo('M131 128 Q142 117 153 128'),
  // surprised wide
  () => eyeW(98, 12) + pup(98, 0, 0, 4) + eyeW(142, 12) + pup(142, 0, 0, 4),
  // closed content
  () => halo('M88 122 Q98 131 108 122') + halo('M132 122 Q142 131 152 122'),
  // sly side glance
  () => eyeW(98) + pup(98, 4) + eyeW(142) + pup(142, 4),
  // sly slit half-lidded (fox theme)
  () => `<path d="M86 124 q12 5 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="98" cy="127" rx="7" ry="3.2" fill="#f4c542" stroke="${S}" stroke-width="2"/><ellipse cx="98" cy="127" rx="1.6" ry="3" fill="${S}"/><path d="M130 124 q12 5 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="142" cy="127" rx="7" ry="3.2" fill="#f4c542" stroke="${S}" stroke-width="2"/><ellipse cx="142" cy="127" rx="1.6" ry="3" fill="${S}"/>`,
];

// MOUTH — the full avataaars-grade set, drawn on the white muzzle.
const MOUTH = [
  // gentle smile
  () => `<path d="M106 166 Q120 178 134 166" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sly grin (theme) — asymmetric with a little fang
  () => `<path d="M104 168 Q124 180 140 166" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M126 174 l3 7 l4 -6 Z" fill="#fff" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`,
  // tongue blep (theme)
  () => `<path d="M106 165 Q120 175 134 165" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M116 170 Q115 184 124 184 Q133 184 132 170 Q124 175 116 170 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // big laugh (open + tongue)
  () => `<path d="M104 164 Q120 170 136 164 Q134 188 120 190 Q106 188 104 164 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M110 180 Q120 173 130 180 Q120 190 110 180 Z" fill="#e5738a"/>`,
  // grimace (teeth grid)
  () => `<rect x="100" y="160" width="40" height="17" rx="7" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M110 160 v17 M120 160 v17 M130 160 v17" stroke="${S}" stroke-width="2"/><path d="M100 168 h40" stroke="${S}" stroke-width="2"/>`,
  // eating berry (theme) — closed mouth + a leafy berry
  () => `<path d="M108 168 q12 6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="120" cy="184" r="9" fill="${BERRY}" stroke="${S}" stroke-width="3"/><circle cx="116" cy="181" r="2.2" fill="#fff" opacity="0.6"/><path d="M120 175 C124 170 130 170 132 172 C128 175 123 176 120 176 Z" fill="#5ea832" stroke="${S}" stroke-width="2" stroke-linejoin="round"/>`,
  // vomit (green stream + drips)
  () => `<path d="M104 160 Q120 152 136 160 Q136 174 120 178 Q104 174 104 160 Z" fill="#7a2233" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><path d="M110 167 C107 180 106 192 109 201 Q120 209 131 201 C134 192 133 180 130 167 Q120 174 110 167 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><ellipse cx="115" cy="188" rx="2.6" ry="3.4" fill="#7cc94e"/><circle cx="108" cy="206" r="3" fill="#a8e05f" stroke="${S}" stroke-width="2"/><circle cx="132" cy="204" r="2.6" fill="#a8e05f" stroke="${S}" stroke-width="2"/>`,
  // scream (huge dark open)
  () => `<path d="M102 158 Q120 148 138 158 Q144 180 120 194 Q96 180 102 158 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M110 186 Q120 176 130 186 Q120 192 110 186 Z" fill="#e5738a"/>`,
  // sad frown
  () => `<path d="M106 176 Q120 160 134 176" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat
  () => `<path d="M106 170 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy
  () => `<path d="M104 170 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // little fang :3
  () => `<path d="M106 166 q7 8 14 0 q7 8 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
];

const BLUSH = [
  () => '',
  () => `<ellipse cx="78" cy="150" rx="10" ry="6" fill="#ff9a8b" opacity="0.5"/><ellipse cx="162" cy="150" rx="10" ry="6" fill="#ff9a8b" opacity="0.5"/>`,
  () => `<circle cx="78" cy="151" r="8" fill="#ff8f7a" opacity="0.45"/><circle cx="162" cy="151" r="8" fill="#ff8f7a" opacity="0.45"/>`,
];

// NECKWEAR — a scarf around the neck. Mostly none.
const NECKWEAR = [
  () => '',
  () => '',
  // knitted scarf with a tail
  () => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M74 198 Q120 216 166 198 L162 214 Q120 230 78 214 Z" fill="#d5573b"/><path d="M150 210 L160 236 L176 232 L166 206 Z" fill="#d5573b"/><path d="M74 204 h92 M78 210 h84" stroke="#8f2f1f" stroke-width="2" opacity="0.6"/></g>`,
  // striped scarf
  () => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M74 198 Q120 216 166 198 L162 214 Q120 230 78 214 Z" fill="#3f7d9a"/><path d="M92 202 v18 M112 205 v18 M132 205 v18 M152 202 v16" stroke="#e9f2f6" stroke-width="3"/></g>`,
];

// EARWEAR — flower/leaf tucked by the ear, a party hat, a bow. Mostly none. A
// hat is a single wide silhouette (never a narrow crown with a skullcap behind).
const EARWEAR = [
  () => '',
  () => '',
  // flower behind the left ear
  () => `<g transform="translate(70 66)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><g fill="#ff6fa5"><ellipse cx="0" cy="-9" rx="6" ry="9"/><ellipse cx="0" cy="-9" rx="6" ry="9" transform="rotate(72)"/><ellipse cx="0" cy="-9" rx="6" ry="9" transform="rotate(144)"/><ellipse cx="0" cy="-9" rx="6" ry="9" transform="rotate(216)"/><ellipse cx="0" cy="-9" rx="6" ry="9" transform="rotate(288)"/></g><circle cx="0" cy="0" r="5" fill="#ffd166"/></g>`,
  // leaf tucked by the ear
  () => `<g transform="translate(70 60) rotate(-30)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M0 0 C-4 -18 4 -30 12 -34 C14 -22 10 -8 0 0 Z" fill="#5ea832"/><path d="M6 -26 L2 -8" stroke="#3f7d20" stroke-width="2" fill="none"/></g>`,
  // party hat (single wide cone) — the hat rule
  () => `<path d="M120 2 L94 48 L146 48 Z" fill="#7ac8ff" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M99 38 L141 38" stroke="#ff6fa5" stroke-width="5"/><path d="M104 26 L136 26" stroke="#fff" stroke-width="4"/><circle cx="120" cy="2" r="5" fill="#ffd166" stroke="${S}" stroke-width="2.5"/>`,
  // bow on the ear
  () => `<g transform="translate(150 52)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M0 0 L-18 -10 L-18 10 Z" fill="#ff6fa5"/><path d="M0 0 L18 -10 L18 10 Z" fill="#ff6fa5"/><circle cx="0" cy="0" r="5" fill="#ff4f8f"/></g>`,
];

// TAIL — a fluffy tail-tip with a white tip curling in by the shoulder.
const TAIL = [
  () => '',
  () => '',
  // curling by the right shoulder
  (fur) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M196 206 C214 196 220 172 208 156 C200 146 184 148 178 160 C174 168 176 178 184 184 C176 186 170 194 174 204 C182 210 190 210 196 206 Z" fill="${fur}"/><path d="M204 160 C214 156 216 172 206 178 C200 172 200 164 204 160 Z" fill="${WHITE}"/></g>`,
  // curling by the left shoulder
  (fur) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round"><path d="M44 206 C26 196 20 172 32 156 C40 146 56 148 62 160 C66 168 64 178 56 184 C64 186 70 194 66 204 C58 210 50 210 44 206 Z" fill="${fur}"/><path d="M36 160 C26 156 24 172 34 178 C40 172 40 164 36 160 Z" fill="${WHITE}"/></g>`,
];

const CATS = { bg: BG, fur: FUR, tail: TAIL, ruff: RUFF, ears: EARS, markings: MARKINGS, muzzle: MUZZLE, eyes: EYES, mouth: MOUTH, blush: BLUSH, neckwear: NECKWEAR, earwear: EARWEAR };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const fur = p('fur');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('tail')(fur),
    p('ruff')(fur),
    p('ears')(fur),
    head(fur),
    p('markings')(),
    p('muzzle')(),
    p('blush')(),
    p('eyes')(),
    p('mouth')(),
    p('neckwear')(),
    p('earwear')(),
  ];
  return svgDoc(options.size, layers);
}
