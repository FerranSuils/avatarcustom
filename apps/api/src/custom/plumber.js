/*!
 * "plumber" — seed-composed 2D avatar style. Friendly neighborhood plumbers:
 * a flat work cap with a wrench patch, big cartoon mustaches, denim overalls
 * with a bib and straps over a colored shirt, grease smudges and pipe-trade
 * props (pipe wrench, plunger, toolbox, dripping joint, splashes). All parts
 * are authored on the shared template (viewBox 0 0 240 240, face at cx=120)
 * so every combination lines up. The cap is a SINGLE wide silhouette that
 * covers the head dome and hides the crown hair. Expression-rich, avataaars
 * grade mouths and eyes. Add entries to any array for variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('plumber');
const S = '#1f2028';
const W = 4;

// Diverse complexions, light to deep.
const SKIN = ['#ffdbb4', '#f8d3b0', '#f1c27d', '#eab188', '#e0ac69', '#d29b68', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21', '#4a2e1c'];
// Natural hair and mustache tones with a couple of greys.
const HAIRC = ['#2b2b2b', '#3a2a1a', '#4a3222', '#5c3a21', '#6f4e37', '#7a4a24', '#a85a2a', '#b34a3a', '#caa14a', '#8a8f98', '#b0b0b0'];
// Cap shells: red, blue, green, teal, charcoal.
const CAPC = ['#d64545', '#2e6fbd', '#2e9e52', '#1f7a70', '#3a3f4a'];
// Shirts under the overalls.
const SHIRTC = ['#d64545', '#f2c230', '#2e86de', '#7a5fb0', '#3aa06a', '#f0ede2', '#e07b39'];
// Overall denims and workwear tones.
const OVERC = ['#3f5f8a', '#2f4a6e', '#5577a0', '#4a6a52', '#6a6a72', '#7a4a3a'];
// Backdrops: pipe teal, denim blue, brick warm, mint, slate and friends.
const BG = ['#9ad8d2', '#7fc4bd', '#5fb0a8', '#a8c4e0', '#8fb3d9', '#e8b09a', '#dda184', '#c8ecd9', '#d1fae5', '#8e99a8', '#aab4c0', '#bfe0f0', '#f2ead8'];

// Every plumber hair tone is natural, so the mustache just inherits it; the
// guard keeps things safe if an off-palette color is ever added.
const NATURAL = HAIRC;
const stacheColor = (c) => (NATURAL.includes(c) ? c : '#3a2a1a');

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

// Work cap — a SINGLE wide silhouette: the dome hugs the head (base as wide as
// the head where they meet) and a wrap-around brim tucks the head under it.
// No skull-cap layer behind a narrow crown, ever.
const capDome = (c) =>
  `<path d="M56 100 C54 50 84 36 120 36 C156 36 186 50 184 100 C150 88 90 88 56 100 Z" fill="${c}"/>`;
const capBrim = (c) =>
  `<path d="M38 104 Q120 88 202 104 Q198 115 172 111 Q120 100 68 111 Q42 115 38 104 Z" fill="${c}"/>`;
// Round patch with a little open-end wrench icon (no letters, no logos).
const wrenchPatch =
  `<circle cx="120" cy="64" r="13" fill="#f2ead8" stroke="${S}" stroke-width="3"/>` +
  `<g transform="translate(120 64) rotate(40)">` +
  `<path d="M-3.4 -9.6 A5 5 0 1 0 3.4 -9.6" fill="none" stroke="#5a6068" stroke-width="3.2"/>` +
  `<path d="M0 -3 L0 9" stroke="#5a6068" stroke-width="3.6" stroke-linecap="round"/>` +
  `</g>`;
const gw = (inner) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${inner}</g>`;

// HAT — the flat work cap. Takes the cap color (c). A couple of none entries
// let the hair show. Plain, patched or tilted — never any letter logos.
const HAT = [
  () => '',
  () => '',
  // plain cap
  (c) => gw(capDome(c) + capBrim(c)),
  // cap with the wrench patch
  (c) => gw(capDome(c) + capBrim(c)) + wrenchPatch,
  // jauntily tilted, with the patch
  (c) => `<g transform="rotate(-6 120 96)">${gw(capDome(c) + capBrim(c)) + wrenchPatch}</g>`,
  // contrast pale brim + a top button
  (c) => gw(capDome(c) + capBrim('#e8e2d2')) + `<circle cx="120" cy="38" r="4" fill="${c}" stroke="${S}" stroke-width="2.5"/>`,
  // seamed cap with the patch
  (c) => gw(capDome(c) + capBrim(c)) +
    `<path d="M96 42 C93 60 93 78 96 92 M144 42 C147 60 147 78 144 92" stroke="${S}" stroke-width="2" opacity="0.3" fill="none"/>` + wrenchPatch,
];

// HAIR — shown only when there is no cap. Takes (c).
const HAIR = [
  // crown swoop
  (c) => `<path d="M52 118 C52 66 82 40 120 40 C158 40 188 66 188 118 C188 96 170 78 150 82 C150 62 96 62 90 82 C70 78 52 96 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // curly mop
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="72" cy="78" r="24"/><circle cx="104" cy="60" r="26"/><circle cx="140" cy="60" r="26"/><circle cx="170" cy="80" r="22"/><path d="M56 110 C56 74 84 48 120 48 C156 48 186 74 186 110 C186 94 170 84 150 86 C150 70 90 70 90 86 C70 84 56 94 56 110 Z"/></g>`,
  // buzz cut
  (c) => `<path d="M56 118 C56 72 84 46 120 46 C156 46 184 72 184 118 C184 104 172 92 150 92 C150 80 90 80 90 92 C68 92 56 104 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" opacity="0.9"/>`,
  // short side part
  (c) => `<path d="M52 120 C52 70 82 42 120 42 C160 42 188 70 188 116 C188 96 172 80 150 84 C150 64 118 62 108 74 C104 66 78 70 72 92 C60 96 52 106 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // messy zigzag tufts
  (c) => `<path d="M52 118 L66 72 L84 100 L98 58 L118 96 L128 54 L146 98 L162 66 L178 104 L188 118 C188 78 158 42 120 42 C82 42 52 78 52 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // scalloped fringe
  (c) => `<path d="M52 116 C52 66 84 42 120 42 C156 42 188 66 188 116 C188 116 180 118 172 112 C170 118 160 120 156 112 C154 118 144 120 140 112 C138 118 128 120 124 112 C122 118 112 120 108 112 C106 118 96 120 92 112 C90 118 80 120 76 112 C72 118 60 118 52 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // balding — bare crown with side tufts over the ears
  (c) => `<path d="M50 122 C50 108 56 96 68 92 C72 108 70 122 66 134 C58 132 50 130 50 122 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M190 122 C190 108 184 96 172 92 C168 108 170 122 174 134 C182 132 190 130 190 122 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // cap-matted flat crop with a press line
  (c) => `<path d="M56 112 C56 76 86 52 120 52 C154 52 184 76 184 112 C184 100 170 92 150 94 C150 84 90 84 90 94 C70 92 56 100 56 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M64 100 Q120 88 176 100" stroke="${S}" stroke-width="2.5" opacity="0.3" fill="none"/>`,
];

// MUSTACHE — the signature plumber soup-strainers. Takes (c). A couple of
// none entries keep clean-shaven faces common. Mouths render after this.
const MUSTACHE = [
  () => '',
  () => '',
  // bushy
  (c) => `<path d="M120 156 C106 146 92 149 88 162 C98 168 110 162 120 159 C130 162 142 168 152 162 C148 149 134 146 120 156 Z" fill="${c}" stroke="${S}" stroke-width="3"/>`,
  // walrus — big and droopy over the mouth corners
  (c) => `<path d="M120 153 C104 145 87 149 83 164 C88 176 98 179 105 172 C111 177 129 177 135 172 C142 179 152 176 157 164 C153 149 136 145 120 153 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // handlebar — bar with curled tips
  (c) => `<path d="M120 157 C110 150 98 151 92 157 Q86 166 78 162 Q84 172 94 166 C102 162 112 160 120 160 C128 160 138 162 146 166 Q156 172 162 162 Q154 166 148 157 C142 151 130 150 120 157 Z" fill="${c}" stroke="${S}" stroke-width="2.8" stroke-linejoin="round"/>`,
  // thick chevron
  (c) => `<path d="M96 161 Q120 147 144 161 L140 168 Q120 157 100 168 Z" fill="${c}" stroke="${S}" stroke-width="2.8" stroke-linejoin="round"/>`,
  // pencil-thin
  (c) => `<path d="M103 158 q17 -7 34 0" fill="none" stroke="${c}" stroke-width="3.5" stroke-linecap="round"/>`,
];

// BROWS — sturdy trade brows around y100-110. Takes the hair color (c).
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
  // one raised, skeptical
  (c) => `<path d="M86 106 h24" stroke="${c}" stroke-width="6" stroke-linecap="round"/><path d="M130 100 q12 -5 24 0" fill="none" stroke="${c}" stroke-width="6" stroke-linecap="round"/>`,
];

// EYES — full avataaars-grade expression set. cy=126, left cx=98, right cx=142.
const EYES = [
  // steady round
  () => eyeO(98) + eyeO(142),
  // hearts — in love with a well-seated washer
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X — too long under the sink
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
  // side-glance — eyeing the water meter
  () => `<ellipse cx="98" cy="126" rx="12" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="104" cy="127" r="4.5" fill="${S}"/><ellipse cx="142" cy="126" rx="12" ry="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="148" cy="127" r="4.5" fill="${S}"/>`,
  // sleepy half-lidded — the 3 a.m. emergency call-out
  () => `<path d="M86 124 q12 6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M89 131 q9 3 18 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><path d="M130 124 q12 6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M133 131 q9 3 18 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
];

// NOSE — around y132-148, with one big friendly bulb.
const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // big round bulb
  () => `<ellipse cx="120" cy="142" rx="9" ry="8" fill="#00000014" stroke="${S}" stroke-width="3"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  // wide with nostrils
  () => `<path d="M112 144 q8 6 16 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="112" cy="143" r="1.6" fill="${S}"/><circle cx="128" cy="143" r="1.6" fill="${S}"/>`,
];

// MOUTH — full avataaars-grade expression set around y155-205. Renders after
// the mustache so expressions always show. Takes the skin tone (sk) for the
// puffed-cheek eating variant.
const MOUTH = [
  // smile
  () => `<path d="M104 164 Q120 180 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big open laugh
  () => `<path d="M100 160 Q120 164 140 160 Q138 188 120 192 Q102 188 100 160 Z" fill="#7a2233" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M103 162 Q120 166 137 162 L135 170 Q120 173 105 170 Z" fill="#fff"/>`,
  // toothy grin
  () => `<path d="M100 162 Q120 184 140 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 162 h40" stroke="${S}" stroke-width="4"/><path d="M112 162 v8 M120 162 v10 M128 162 v9" stroke="${S}" stroke-width="1.5"/>`,
  // grimace — wide teeth grid, that pipe is REALLY stuck
  () => `<path d="M100 158 Q120 154 140 158 L140 174 Q120 178 100 174 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 166 Q120 170 140 166 M108 157 v16 M120 156 v18 M132 157 v16" stroke="${S}" stroke-width="2" fill="none"/>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="124" cy="176" rx="8" ry="9" fill="#e5738a" stroke="${S}" stroke-width="3"/><path d="M124 172 v8" stroke="${S}" stroke-width="1.5" opacity="0.4"/>`,
  // vomit — open mouth, light-green stream and drips over the chin
  () => `<path d="M102 158 Q120 150 138 158 Q136 170 120 172 Q104 170 102 158 Z" fill="#5e1626" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M106 165 C101 180 105 193 120 199 C135 193 139 180 134 165 C129 171 111 171 106 165 Z" fill="#a8d868" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M113 194 q7 4 14 0" stroke="#7fb352" stroke-width="2.5" fill="none"/><circle cx="99" cy="194" r="4" fill="#a8d868" stroke="${S}" stroke-width="2"/><circle cx="141" cy="189" r="3.2" fill="#a8d868" stroke="${S}" stroke-width="2"/><circle cx="120" cy="203" r="3" fill="#a8d868" stroke="${S}" stroke-width="2"/>`,
  // scream-open — the water bill arrived
  () => `<path d="M104 156 Q120 150 136 156 Q144 176 120 192 Q96 176 104 156 Z" fill="#5e1626" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M107 157 Q120 152 133 157 L131 163 Q120 160 109 163 Z" fill="#fff"/><ellipse cx="120" cy="184" rx="7" ry="4" fill="#c9556e"/>`,
  // eating/chewing — puffed cheeks, sandwich break
  (sk) => `<circle cx="94" cy="163" r="12" fill="${sk}" stroke="${S}" stroke-width="3"/><circle cx="146" cy="163" r="12" fill="${sk}" stroke="${S}" stroke-width="3"/><path d="M112 170 q8 6 16 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><circle cx="118" cy="184" r="1.6" fill="${S}"/><circle cx="128" cy="181" r="1.4" fill="${S}"/>`,
  // sad frown
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious line
  () => `<path d="M106 168 h28" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy — you flushed WHAT
  () => `<path d="M102 168 q6 -7 12 0 q6 7 12 0 q6 -7 12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // whistling while the tank refills, with floating notes
  () => `<ellipse cx="117" cy="169" rx="6.5" ry="8.5" fill="#5e1626" stroke="${S}" stroke-width="3.5"/><path d="M148 158 v-12 l8 -3 v12" fill="none" stroke="${S}" stroke-width="2.2"/><circle cx="145.5" cy="158" r="3.4" fill="${S}"/><circle cx="153.5" cy="155" r="3.4" fill="${S}"/>`,
];

// SMUDGE — grease marks from the crawl space. Mostly none.
const SMUDGE = [
  () => '',
  () => '',
  () => '',
  // cheek smears
  () => `<g fill="#2a2d33" opacity="0.32"><ellipse cx="84" cy="150" rx="12" ry="8" transform="rotate(-12 84 150)"/><ellipse cx="156" cy="150" rx="12" ry="8" transform="rotate(12 156 150)"/></g>`,
  // forehead wipe + cheek dab
  () => `<g fill="#2a2d33" opacity="0.3"><ellipse cx="132" cy="112" rx="16" ry="7" transform="rotate(-8 132 112)"/><ellipse cx="150" cy="152" rx="10" ry="7" transform="rotate(14 150 152)"/></g>`,
  // chin streak
  () => `<path d="M96 182 Q108 190 112 200 Q98 198 92 190 Z" fill="#2a2d33" opacity="0.3"/><ellipse cx="86" cy="160" rx="7" ry="4" fill="#2a2d33" opacity="0.28"/>`,
];

// COLLAR — overalls: bib and shoulder straps over a colored shirt.
// Takes (overall, shirt). Color combos come from the two palettes.
const yoke = (col) =>
  `<path d="M26 240 C28 212 60 204 120 204 C180 204 212 212 214 240 Z" fill="${col}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const bib = (ov) =>
  `<path d="M88 240 L88 218 Q120 226 152 218 L152 240 Z" fill="${ov}"/>`;
const strapL = (ov) => `<path d="M62 212 L92 222 L90 231 L58 221 Z" fill="${ov}"/>`;
const strapR = (ov) => `<path d="M178 212 L148 222 L150 231 L182 221 Z" fill="${ov}"/>`;
const buttons =
  `<circle cx="94" cy="226" r="3.6" fill="#f5d76e" stroke="${S}" stroke-width="2"/><circle cx="146" cy="226" r="3.6" fill="#f5d76e" stroke="${S}" stroke-width="2"/>`;
const COLLAR = [
  // classic bib + straps + brass buttons
  (ov, sh) => gw(yoke(sh) + strapL(ov) + strapR(ov) + bib(ov)) + buttons,
  // bib with a chest pocket and a peeking wrench handle
  (ov, sh) => gw(yoke(sh) + strapL(ov) + strapR(ov) + bib(ov)) + buttons +
    `<rect x="108" y="228" width="24" height="12" rx="3" fill="#00000022"/><g transform="rotate(-14 118 226)"><rect x="115" y="216" width="5" height="14" rx="2.5" fill="#8f979e" stroke="${S}" stroke-width="1.8"/></g>`,
  // one strap unhooked, dangling by the shoulder
  (ov, sh) => gw(yoke(sh) + strapL(ov) + `<path d="M176 210 L170 236 L160 234 L168 208 Z" fill="${ov}"/>` + bib(ov)) +
    `<circle cx="94" cy="226" r="3.6" fill="#f5d76e" stroke="${S}" stroke-width="2"/><circle cx="165" cy="236" r="3.6" fill="#f5d76e" stroke="${S}" stroke-width="2"/>`,
  // bib with a center seam and a loop of teflon tape on a clip
  (ov, sh) => gw(yoke(sh) + strapL(ov) + strapR(ov) + bib(ov)) + buttons +
    `<path d="M120 220 V240" stroke="${S}" stroke-width="2" opacity="0.4"/><circle cx="104" cy="236" r="5.5" fill="#f0ede2" stroke="${S}" stroke-width="2"/><circle cx="104" cy="236" r="2" fill="none" stroke="${S}" stroke-width="1.5"/>`,
];

// GEAR — trade props behind the shoulders. Mostly none.
const GEAR = [
  () => '',
  () => '',
  // big red pipe wrench propped behind the left shoulder
  () => `<g transform="translate(50 182) rotate(-12)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-6" y="-18" width="12" height="76" rx="5" fill="#c94434"/><path d="M-8 -18 L-8 -34 L-16 -34 L-16 -46 L2 -46 L2 -40 L8 -40 L8 -18 Z" fill="#c94434"/><rect x="-16" y="-40" width="18" height="7" rx="2" fill="#9aa4ac"/></g>`,
  // plunger over the right shoulder
  () => `<g transform="translate(196 186) rotate(14)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-4" y="-44" width="8" height="66" rx="4" fill="#c99a5b"/><path d="M-20 22 Q-20 6 0 6 Q20 6 20 22 L20 30 L-20 30 Z" fill="#b0403a"/></g>`,
  // toolbox by the left shoulder
  () => `<g transform="translate(38 214)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-26" y="0" width="52" height="26" rx="4" fill="#b0403a"/><path d="M-26 12 h52" stroke-width="2.5"/><path d="M-10 0 Q-10 -10 0 -10 Q10 -10 10 0" fill="none"/><rect x="-6" y="4" width="12" height="7" rx="2" fill="#f5d76e" stroke-width="2"/></g>`,
];

// SPLASH — water and pipe mishaps drawn in front. Mostly none.
const SPLASH = [
  () => '',
  () => '',
  // dripping pipe joint in the top-right corner
  () => `<g stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M206 8 L206 34 Q206 46 218 46 L240 46 L240 30 L222 30 Q222 30 222 24 L222 8 Z" fill="#9aa4ac"/><rect x="200" y="6" width="28" height="8" rx="3" fill="#7d8790"/><rect x="216" y="26" width="8" height="24" rx="3" fill="#7d8790" transform="rotate(90 226 38)"/></g><path d="M212 52 C209 59 209 63 212 65 C215 63 215 59 212 52 Z" fill="#6fc3e8" stroke="${S}" stroke-width="2"/><path d="M212 74 C210 79 210 82 212 84 C214 82 214 79 212 74 Z" fill="#6fc3e8" stroke="${S}" stroke-width="1.8"/>`,
  // splash burst by the left cheek
  () => `<g stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M46 156 L54 146 L58 158 L70 152 L64 164 L74 170 L60 172 L60 184 L50 174 L40 180 L44 168 L34 162 Z" fill="#8fd4f0"/></g><circle cx="76" cy="142" r="3" fill="#8fd4f0" stroke="${S}" stroke-width="1.8"/><circle cx="34" cy="146" r="2.4" fill="#8fd4f0" stroke="${S}" stroke-width="1.8"/>`,
  // stray drops across the brow
  () => `<g fill="#8fd4f0" stroke="${S}" stroke-width="1.8"><path d="M100 92 C97 98 97 101 100 103 C103 101 103 98 100 92 Z"/><path d="M126 86 C123 92 123 95 126 97 C129 95 129 92 126 86 Z"/><path d="M148 94 C145 100 145 103 148 105 C151 103 151 100 148 94 Z"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, capColor: CAPC, shirtColor: SHIRTC, overallColor: OVERC, hat: HAT, hair: HAIR, mustache: MUSTACHE, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, smudge: SMUDGE, collar: COLLAR, gear: GEAR, splash: SPLASH };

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
  const shirtc = p('shirtColor');
  const overc = p('overallColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // The cap hides the crown hair so tall styles never poke through it.
  const hatFrag = p('hat')(capc);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    neck(skin),
    p('collar')(overc, shirtc),
    p('gear')(),
    ears(skin),
    head(skin),
    p('smudge')(),
    p('mustache')(stacheColor(hairc)),
    p('brows')(hairc),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    hatFrag ? '' : p('hair')(hairc),
    hatFrag,
    p('splash')(),
  ];
  return svgDoc(options.size, layers);
}
