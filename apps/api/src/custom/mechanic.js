/*!
 * "mechanic" — seed-composed 2D avatar style. Garage auto mechanics: a work
 * cap worn forwards or backwards (or a tied bandana), grease smudges on the
 * cheeks and forehead, a shop rag over the shoulder, and zip-up coveralls
 * with a blank name patch. Props from the bay: wrench, socket set, tire,
 * spark plug, oil can with a drip, goggles pushed up. All parts are authored
 * on the shared template (viewBox 0 0 240 240, face at cx=120) so every
 * combination lines up. Headwear is a SINGLE wide silhouette covering the
 * head dome and hides the crown hair. Expression-rich, avataaars-grade
 * mouths and eyes. Add entries to any array for variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('mechanic');
const S = '#20242a';
const W = 4;

// Diverse complexions, light to deep.
const SKIN = ['#ffdbb4', '#f8d3b0', '#f1c27d', '#eab188', '#e0ac69', '#d29b68', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21', '#4a2e1c'];
// Natural hair and stubble tones with a couple of greys.
const HAIRC = ['#2b2b2b', '#3a2a1a', '#4a3222', '#5c3a21', '#6f4e37', '#7a4a24', '#a85a2a', '#b34a3a', '#caa14a', '#8a8f98', '#b0b0b0'];
// Cap and bandana shells.
const CAPC = ['#c94434', '#3a6ea8', '#2f3338', '#5c6b4a', '#e0a437'];
// Coverall suits: navy, grey, red, olive, brown.
const SUITC = ['#2f4a6e', '#5a6068', '#b0403a', '#5c6b4a', '#6e4f38'];
// Backdrops: garage grey, safety orange, steel blue, workshop brown and friends.
const BG = ['#9aa0a8', '#7d848c', '#6a7079', '#f0a35e', '#e8894a', '#8fb0c8', '#6f93ad', '#b08968', '#9a7455', '#c9cdd3', '#5a748c', '#d9b48f', '#8c939c'];

// Every mechanic hair tone is natural, so facial hair just inherits it; the
// guard keeps things safe if an off-palette color is ever added.
const NATURAL = HAIRC;
const beardColor = (c) => (NATURAL.includes(c) ? c : '#3a2a1a');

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
const eyeO = (cx, r = 11) =>
  `<circle cx="${cx}" cy="126" r="${r}" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx + 1}" cy="127" r="5" fill="${S}"/><circle cx="${cx - 2}" cy="123" r="1.8" fill="#fff"/>`;
const gw = (inner) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${inner}</g>`;

// Headwear building blocks — every piece is a SINGLE wide silhouette: the
// dome base is as wide as the head where they meet, and a brim or hem tucks
// the head underneath. No narrow crown with a skullcap behind it, ever.
const capDome = (c) =>
  `<path d="M56 100 C54 50 84 36 120 36 C156 36 186 50 184 100 C150 88 90 88 56 100 Z" fill="${c}"/>`;
const capBrim = (c) =>
  `<path d="M38 104 Q120 88 202 104 Q198 115 172 111 Q120 100 68 111 Q42 115 38 104 Z" fill="${c}"/>`;
// Small bolt-head patch icon for the cap front (a hexagon, no letters).
const boltPatch =
  `<circle cx="120" cy="64" r="12" fill="#e8e2d2" stroke="${S}" stroke-width="3"/>` +
  `<path d="M120 57 L126 60.5 L126 67.5 L120 71 L114 67.5 L114 60.5 Z" fill="#7d8790" stroke="${S}" stroke-width="2" stroke-linejoin="round"/><circle cx="120" cy="64" r="2" fill="${S}"/>`;
// Backwards cap: same wide dome, snap band across the front with a little
// arch gap showing the forehead, and a stub of brim poking out behind.
const capBack = (c, skin) =>
  `<path d="M182 88 q28 0 26 16 q-15 -7 -30 -3 Z" fill="${c}"/>` +
  capDome(c) +
  `<path d="M55 102 Q120 87 185 102 L184 112 Q120 98 56 112 Z" fill="${c}"/>` +
  `<path d="M109 97 Q110 88 120 88 Q130 88 131 97 Q120 94 109 97 Z" fill="${skin}"/>`;

// HAT — caps and bandanas. Takes (capColor, skin). A couple of none entries
// let the hair show.
const HAT = [
  () => '',
  () => '',
  // forward work cap, plain
  (c) => gw(capDome(c) + capBrim(c)),
  // forward cap with the bolt patch
  (c) => gw(capDome(c) + capBrim(c)) + boltPatch,
  // backwards cap
  (c, sk) => gw(capBack(c, sk)),
  // backwards cap, tilted
  (c, sk) => `<g transform="rotate(-6 120 96)">${gw(capBack(c, sk))}</g>`,
  // bandana kerchief tied at the back, zigzag hem and knot tails
  (c) => gw(
    `<path d="M52 102 C52 58 84 38 120 38 C156 38 188 58 188 102 L178 96 Q169 104 160 96 Q151 104 142 96 Q133 104 124 96 Q115 104 106 96 Q97 104 88 96 Q79 104 70 96 L52 102 Z" fill="${c}"/>` +
    `<path d="M56 100 C50 112 40 116 30 116 Q40 122 50 118 Q44 128 36 132 Q52 130 58 116 Z" fill="${c}"/>`
  ),
  // dotted bandana, knot on the other side
  (c) => gw(
    `<path d="M52 102 C52 58 84 38 120 38 C156 38 188 58 188 102 L178 96 Q169 104 160 96 Q151 104 142 96 Q133 104 124 96 Q115 104 106 96 Q97 104 88 96 Q79 104 70 96 L52 102 Z" fill="${c}"/>` +
    `<path d="M184 100 C190 112 200 116 210 116 Q200 122 190 118 Q196 128 204 132 Q188 130 182 116 Z" fill="${c}"/>`
  ) + `<g fill="#ffffff" opacity="0.65"><circle cx="96" cy="66" r="2.5"/><circle cx="126" cy="56" r="2.5"/><circle cx="150" cy="72" r="2.5"/><circle cx="112" cy="82" r="2.5"/><circle cx="74" cy="84" r="2.2"/><circle cx="164" cy="88" r="2.2"/></g>`,
];

// HAIR — shown only when bare-headed. Takes (c).
const HAIR = [
  // crown swoop
  (c) => `<path d="M52 118 C52 66 82 40 120 40 C158 40 188 66 188 118 C188 96 170 78 150 82 C150 62 96 62 90 82 C70 78 52 96 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // buzz cut
  (c) => `<path d="M56 118 C56 72 84 46 120 46 C156 46 184 72 184 118 C184 104 172 92 150 92 C150 80 90 80 90 92 C68 92 56 104 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" opacity="0.9"/>`,
  // curly mop
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="72" cy="78" r="24"/><circle cx="104" cy="60" r="26"/><circle cx="140" cy="60" r="26"/><circle cx="170" cy="80" r="22"/><path d="M56 110 C56 74 84 48 120 48 C156 48 186 74 186 110 C186 94 170 84 150 86 C150 70 90 70 90 86 C70 84 56 94 56 110 Z"/></g>`,
  // short side part
  (c) => `<path d="M52 120 C52 70 82 42 120 42 C160 42 188 70 188 116 C188 96 172 80 150 84 C150 64 118 62 108 74 C104 66 78 70 72 92 C60 96 52 106 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // messy zigzag tufts
  (c) => `<path d="M52 118 L66 72 L84 100 L98 58 L118 96 L128 54 L146 98 L162 66 L178 104 L188 118 C188 78 158 42 120 42 C82 42 52 78 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // cap-matted flat crop with a press line
  (c) => `<path d="M56 112 C56 76 86 52 120 52 C154 52 184 76 184 112 C184 100 170 92 150 94 C150 84 90 84 90 94 C70 92 56 100 56 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M64 100 Q120 88 176 100" stroke="${S}" stroke-width="2.5" opacity="0.3" fill="none"/>`,
  // slicked pompadour
  (c) => `<path d="M54 116 C54 70 80 40 118 40 C104 52 102 60 104 66 C124 44 156 46 172 62 C182 74 186 94 186 116 C186 96 170 82 150 86 C150 70 92 70 90 86 C70 82 54 96 54 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // balding — bare crown with side tufts over the ears
  (c) => `<path d="M50 122 C50 108 56 96 68 92 C72 108 70 122 66 134 C58 132 50 130 50 122 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M190 122 C190 108 184 96 172 92 C168 108 170 122 174 134 C182 132 190 130 190 122 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

// FACIAL — optional stubble and short beards. Takes (c). Mouths render after.
const FACIAL = [
  () => '',
  () => '',
  () => '',
  // five o'clock stubble
  () => `<path d="M70 150 C78 196 96 208 120 208 C144 208 162 196 170 150 C170 176 150 192 120 192 C90 192 70 176 70 150 Z" fill="#00000026"/>`,
  // trimmed mustache
  (c) => `<path d="M120 156 C108 148 96 150 92 161 C101 165 111 161 120 158 C129 161 139 165 148 161 C144 150 132 148 120 156 Z" fill="${c}" stroke="${S}" stroke-width="3"/>`,
  // boxed short beard
  (c) => `<path d="M70 150 C74 188 92 202 120 202 C148 202 166 188 170 150 C170 168 160 176 148 178 C148 166 92 166 92 178 C80 176 70 168 70 150 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
];

// BROWS — shop-floor brows around y100-110. Takes the hair color (c).
const BROWS = [
  (c) => `<path d="M84 106 h28" stroke="${c}" stroke-width="7" stroke-linecap="round"/><path d="M128 106 h28" stroke="${c}" stroke-width="7" stroke-linecap="round"/>`,
  // soft arches
  (c) => `<path d="M86 106 q12 -8 24 -2" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M130 104 q12 -6 24 2" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`,
  // determined angled (inner low)
  (c) => `<path d="M86 101 l24 7" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M154 101 l-24 7" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`,
  // worried (inner ends lifted)
  (c) => `<path d="M86 108 Q100 108 110 102" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M154 108 Q140 108 130 102" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`,
  // raised, surprised
  (c) => `<path d="M86 102 q12 -9 24 -2" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M130 100 q12 -7 24 2" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`,
  // one raised, skeptical — that noise is NOT normal
  (c) => `<path d="M86 106 h24" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M130 100 q12 -5 24 0" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`,
];

// EYES — full avataaars-grade expression set. cy=126, left cx=98, right cx=142.
const EYES = [
  // steady round
  () => eyeO(98) + eyeO(142),
  // hearts — she purrs like new
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X — one whiff of brake cleaner too many
  () => `<g stroke="${S}" stroke-width="5" stroke-linecap="round"><path d="M90 118 L106 134 M106 118 L90 134 M134 118 L150 134 M150 118 L134 134"/></g>`,
  // crying — closed sad lids with a tear
  () => `<path d="M87 124 q11 7 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 124 q11 7 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M96 133 C91 143 89 150 96 155 C103 150 101 143 96 133 Z" fill="#6fc3e8" stroke="${S}" stroke-width="2"/>`,
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142),
  // squint-happy
  () => `<path d="M86 128 q12 -12 24 0" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M130 128 q12 -12 24 0" fill="none" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // surprised-wide
  () => `<circle cx="98" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="128" r="4" fill="${S}"/><circle cx="142" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="128" r="4" fill="${S}"/>`,
  // closed-content
  () => `<path d="M87 128 Q98 118 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 118 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side-glance — watching the lift
  () => `<ellipse cx="98" cy="126" rx="12" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="104" cy="127" r="4.5" fill="${S}"/><ellipse cx="142" cy="126" rx="12" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="148" cy="127" r="4.5" fill="${S}"/>`,
  // focused narrow — listening to the idle, flat top lids
  () => `<path d="M86 121 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="98" cy="127" r="4.5" fill="${S}"/><path d="M130 121 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="142" cy="127" r="4.5" fill="${S}"/>`,
];

// NOSE — around y132-148.
const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<ellipse cx="120" cy="144" rx="6" ry="5" fill="#00000018" stroke="${S}" stroke-width="2.5"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  // wide with nostrils
  () => `<path d="M112 144 q8 6 16 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="112" cy="143" r="1.6" fill="${S}"/><circle cx="128" cy="143" r="1.6" fill="${S}"/>`,
];

// MOUTH — full avataaars-grade expression set around y155-205. Renders after
// the facial hair so expressions always show. Takes the skin tone (sk) for
// the puffed-cheek eating variant.
const MOUTH = [
  // smile
  () => `<path d="M104 164 Q120 180 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big open laugh
  () => `<path d="M100 160 Q120 164 140 160 Q138 188 120 192 Q102 188 100 160 Z" fill="#7a2233" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M103 162 Q120 166 137 162 L135 170 Q120 173 105 170 Z" fill="#fff"/>`,
  // toothy grin
  () => `<path d="M100 162 Q120 184 140 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 162 h40" stroke="${S}" stroke-width="4"/><path d="M112 162 v8 M120 162 v10 M128 162 v9" stroke="${S}" stroke-width="1.5"/>`,
  // grimace — teeth grid, the bolt is seized solid
  () => `<path d="M100 158 Q120 154 140 158 L140 174 Q120 178 100 174 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 166 Q120 170 140 166 M108 157 v16 M120 156 v18 M132 157 v16" stroke="${S}" stroke-width="2" fill="none"/>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="124" cy="176" rx="8" ry="9" fill="#e5738a" stroke="${S}" stroke-width="3"/><path d="M124 172 v8" stroke="${S}" stroke-width="1.5" opacity="0.4"/>`,
  // vomit — open mouth, light-green stream and drips over the chin
  () => `<path d="M102 158 Q120 150 138 158 Q136 170 120 172 Q104 170 102 158 Z" fill="#5e1626" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M106 165 C101 180 105 193 120 199 C135 193 139 180 134 165 C129 171 111 171 106 165 Z" fill="#a8d868" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M113 194 q7 4 14 0" stroke="#7fb352" stroke-width="2.5" fill="none"/><circle cx="99" cy="194" r="4" fill="#a8d868" stroke="${S}" stroke-width="2"/><circle cx="141" cy="189" r="3.2" fill="#a8d868" stroke="${S}" stroke-width="2"/><circle cx="120" cy="203" r="3" fill="#a8d868" stroke="${S}" stroke-width="2"/>`,
  // scream-open — the quote was HOW much
  () => `<path d="M104 156 Q120 150 136 156 Q144 176 120 192 Q96 176 104 156 Z" fill="#5e1626" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M107 157 Q120 152 133 157 L131 163 Q120 160 109 163 Z" fill="#fff"/><ellipse cx="120" cy="184" rx="7" ry="4" fill="#c9556e"/>`,
  // eating/chewing — puffed cheeks, lunch on the creeper
  (sk) => `<circle cx="94" cy="163" r="12" fill="${sk}" stroke="${S}" stroke-width="3"/><circle cx="146" cy="163" r="12" fill="${sk}" stroke="${S}" stroke-width="3"/><path d="M112 170 q8 6 16 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="118" cy="184" r="1.6" fill="${S}"/><circle cx="128" cy="181" r="1.4" fill="${S}"/>`,
  // sad frown
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious line
  () => `<path d="M106 168 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy — when did you last change the oil
  () => `<path d="M102 168 q6 -7 12 0 q6 7 12 0 q6 -7 12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // toothpick smirk
  () => `<path d="M106 166 q14 6 28 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 165 L154 156" stroke="#c99a5b" stroke-width="3.5" stroke-linecap="round"/>`,
];

// SMUDGE — grease on the cheeks and forehead. Several looks, mostly on.
const SMUDGE = [
  () => '',
  () => '',
  // cheek smears
  () => `<g fill="#23262b" opacity="0.35"><ellipse cx="84" cy="150" rx="12" ry="8" transform="rotate(-12 84 150)"/><ellipse cx="156" cy="150" rx="12" ry="8" transform="rotate(12 156 150)"/></g>`,
  // forehead wipe — pushed the hair back with a dirty glove
  () => `<g fill="#23262b" opacity="0.32"><ellipse cx="132" cy="112" rx="16" ry="7" transform="rotate(-8 132 112)"/><ellipse cx="150" cy="152" rx="11" ry="7" transform="rotate(14 150 152)"/></g>`,
  // fingerprints across one cheek
  () => `<g fill="#23262b" opacity="0.3"><ellipse cx="150" cy="146" rx="4" ry="7" transform="rotate(18 150 146)"/><ellipse cx="160" cy="150" rx="4" ry="7" transform="rotate(24 160 150)"/><ellipse cx="168" cy="156" rx="3.5" ry="6" transform="rotate(30 168 156)"/></g>`,
  // chin and nose dabs
  () => `<g fill="#23262b" opacity="0.3"><ellipse cx="120" cy="144" rx="9" ry="5"/><ellipse cx="96" cy="184" rx="8" ry="5" transform="rotate(-10 96 184)"/><ellipse cx="86" cy="158" rx="6" ry="4"/></g>`,
];

// COLLAR — zip-up coveralls with a collar, a blank name patch and a zipper.
// Takes (suit). The patch is an empty stitched oval — no lettering.
const suitBase = (c) =>
  `<path d="M26 240 C28 212 60 204 120 204 C180 204 212 212 214 240 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const collarFlaps = (c) =>
  `<path d="M104 206 L120 222 L100 226 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M136 206 L120 222 L140 226 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const zipper =
  `<path d="M120 222 V240" stroke="${S}" stroke-width="3"/><path d="M117 226 h6 M117 231 h6 M117 236 h6" stroke="${S}" stroke-width="1.4" opacity="0.7"/><rect x="117" y="220" width="6" height="7" rx="2" fill="#c9ccd1" stroke="${S}" stroke-width="1.6"/>`;
const namePatch =
  `<rect x="76" y="222" width="30" height="13" rx="4" fill="#f0ede2" stroke="${S}" stroke-width="2.5"/><path d="M81 228.5 q5 -3 10 0 q5 3 10 0" fill="none" stroke="#b0403a" stroke-width="2" stroke-linecap="round"/>`;
const COLLAR = [
  // zipped up, patch on the chest
  (c) => suitBase(c) + collarFlaps(c) + zipper + namePatch,
  // unzipped a little, white tee showing
  (c) => suitBase(c) + `<path d="M110 208 Q120 218 130 208 L130 222 Q120 230 110 222 Z" fill="#f0ede2" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` + collarFlaps(c) + `<path d="M120 228 V240" stroke="${S}" stroke-width="3"/>` + namePatch,
  // patch on the other side, pen in it
  (c) => suitBase(c) + collarFlaps(c) + zipper +
    `<rect x="134" y="222" width="30" height="13" rx="4" fill="#f0ede2" stroke="${S}" stroke-width="2.5"/><path d="M139 228.5 q5 -3 10 0 q5 3 10 0" fill="none" stroke="#2e6fbd" stroke-width="2" stroke-linecap="round"/><rect x="86" y="220" width="5" height="16" rx="2.5" fill="#e0a437" stroke="${S}" stroke-width="1.8"/>`,
  // hi-vis chest band
  (c) => suitBase(c) + `<path d="M32 226 C92 218 148 218 208 226" stroke="#c9ccd1" stroke-width="8" fill="none"/><path d="M32 226 C92 218 148 218 208 226" stroke="#eef4f8" stroke-width="3" fill="none"/>` + collarFlaps(c) + zipper,
  // top tied at the waist look — henley under suit straps
  (c) => suitBase('#d9d2c4') + `<path d="M100 204 Q120 214 140 204 L140 212 Q120 222 100 212 Z" fill="#d9d2c4" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M112 214 h16 v22 h-16" fill="none" stroke="${S}" stroke-width="2" opacity="0.45"/><circle cx="120" cy="222" r="2.4" fill="#8a8f98" stroke="${S}" stroke-width="1.4"/><circle cx="120" cy="232" r="2.4" fill="#8a8f98" stroke="${S}" stroke-width="1.4"/><path d="M92 206 L88 240" stroke="${c}" stroke-width="10"/><path d="M148 206 L152 240" stroke="${c}" stroke-width="10"/>`,
];

// RAG — a shop rag draped over one shoulder. Mostly none.
const RAG = [
  () => '',
  () => '',
  // red rag, left shoulder
  () => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M56 206 L92 210 L88 226 Q76 234 66 228 L58 240 L46 236 L54 222 Z" fill="#c94434"/><path d="M60 214 l22 3 M58 222 l20 4" stroke-width="1.8" opacity="0.5"/></g>`,
  // grey rag, right shoulder
  () => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M184 206 L148 210 L152 226 Q164 234 174 228 L182 240 L194 236 L186 222 Z" fill="#9aa4ac"/><path d="M180 214 l-22 3 M182 222 l-20 4" stroke-width="1.8" opacity="0.5"/></g>`,
];

// GEAR — bay props by the shoulders. Mostly none.
const GEAR = [
  () => '',
  () => '',
  // combination wrench behind the left shoulder
  () => `<g transform="translate(48 188) rotate(-24)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-5" y="-30" width="10" height="60" rx="5" fill="#9aa4ac"/><path d="M-9.5 -39 A10 10 0 1 1 9.5 -39 L5 -33 L-5 -33 Z" fill="#9aa4ac"/><circle cx="0" cy="36" r="10" fill="#9aa4ac"/><circle cx="0" cy="36" r="4.5" fill="none" stroke-width="2.5"/></g>`,
  // socket set tray by the left shoulder
  () => `<g transform="translate(38 216)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-26" y="-2" width="52" height="24" rx="4" fill="#b0403a"/><g fill="#8f979e" stroke-width="2"><circle cx="-14" cy="10" r="5"/><circle cx="0" cy="10" r="6"/><circle cx="15" cy="10" r="7"/></g><g fill="none" stroke-width="1.6"><circle cx="-14" cy="10" r="2"/><circle cx="0" cy="10" r="2.6"/><circle cx="15" cy="10" r="3.2"/></g></g>`,
  // tire leaning by the right shoulder
  () => `<g stroke="${S}" stroke-width="3"><circle cx="204" cy="196" r="34" fill="#2f3338"/><circle cx="204" cy="196" r="17" fill="#8f979e"/><circle cx="204" cy="196" r="6" fill="#5a6068"/><g stroke-width="2" opacity="0.6"><path d="M204 163 v8 M204 221 v8 M171 196 h8 M229 196 h8 M181 173 l6 6 M221 213 l6 6 M227 173 l-6 6 M187 213 l-6 6"/></g></g>`,
  // spark plug by the right cheek
  () => `<g transform="translate(196 148) rotate(20)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><rect x="-7" y="-6" width="14" height="14" rx="2" fill="#c9ccd1"/><rect x="-5" y="-18" width="10" height="12" rx="2" fill="#f0ede2"/><path d="M-5 -12 h10 M-5 -8 h10" stroke-width="1.6"/><path d="M-4 8 h8 l-1 8 h-6 Z" fill="#8f979e"/><path d="M0 16 v5" stroke-width="3"/><path d="M-3 23 h6" stroke-width="2.5"/></g>`,
  // oil can with a drip
  () => `<g transform="translate(44 200)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M-18 4 Q-18 -8 -6 -8 L10 -8 Q20 -8 20 4 L20 22 L-18 22 Z" fill="#3a6ea8"/><path d="M-6 -8 L-2 -18 L6 -18 L10 -8" fill="#3a6ea8"/><path d="M10 -14 L26 -26 L30 -20 L16 -10" fill="#3a6ea8"/><ellipse cx="1" cy="8" rx="8" ry="6" fill="#e0a437" stroke-width="2"/></g><path d="M31 -14 C28 -7 28 -3 31 -1 C34 -3 34 -7 31 -14 Z" transform="translate(44 200)" fill="#2f3338" stroke="${S}" stroke-width="1.8"/>`,
];

// GOGGLES — safety goggles pushed up. Drawn over the hat/hair. Mostly none.
const GOGGLES = [
  () => '',
  () => '',
  // pushed up onto the forehead / cap
  () => `<path d="M56 92 Q120 76 184 92" fill="none" stroke="#2f3338" stroke-width="7"/><g stroke="${S}" stroke-width="3"><rect x="82" y="76" width="34" height="20" rx="9" fill="#bfe0f0" opacity="0.95"/><rect x="124" y="76" width="34" height="20" rx="9" fill="#bfe0f0" opacity="0.95"/><path d="M116 84 h8" stroke-width="4"/></g><path d="M88 81 q8 -3 14 0" stroke="#ffffff" stroke-width="2" fill="none" opacity="0.7"/><path d="M130 81 q8 -3 14 0" stroke="#ffffff" stroke-width="2" fill="none" opacity="0.7"/>`,
];

// BGDECO — a workshop checker band behind everything. Mostly none.
const checker = (y) => {
  let r = '';
  for (let i = 0; i < 10; i++) {
    r += `<rect x="${i * 24}" y="${y}" width="12" height="12" fill="#f0f0ea"/><rect x="${i * 24 + 12}" y="${y}" width="12" height="12" fill="#23262b"/>` +
      `<rect x="${i * 24 + 12}" y="${y + 12}" width="12" height="12" fill="#f0f0ea"/><rect x="${i * 24}" y="${y + 12}" width="12" height="12" fill="#23262b"/>`;
  }
  return `<g opacity="0.85">${r}</g>`;
};
const BGDECO = [
  () => '',
  () => '',
  () => '',
  // checker band along the top
  () => checker(0),
  // checker band along the bottom
  () => checker(216),
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, capColor: CAPC, suitColor: SUITC, bgdeco: BGDECO, hat: HAT, hair: HAIR, facial: FACIAL, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, smudge: SMUDGE, collar: COLLAR, rag: RAG, gear: GEAR, goggles: GOGGLES };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const capc = p('capColor');
  const suitc = p('suitColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // Headwear hides the crown hair so tall styles never poke through it.
  const hatFrag = p('hat')(capc, skin);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('bgdeco')(),
    neck(skin),
    p('collar')(suitc),
    p('gear')(),
    ears(skin),
    head(skin),
    p('smudge')(),
    p('facial')(beardColor(hairc)),
    p('brows')(hairc),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    hatFrag ? '' : p('hair')(hairc),
    hatFrag,
    p('goggles')(),
    p('rag')(),
  ];
  return svgDoc(options.size, layers);
}
