/*!
 * "bartender" — seed-composed 2D avatar style. Craft-cocktail bartenders:
 * a vest with a bow tie, suspenders or rolled sleeves with garters, slicked /
 * pompadour / side-part hair, neat waxed mustaches and beards, shakers and
 * martini glasses. Expression-rich (avataaars-grade mouths and eyes) — this
 * bartender taste-tested one negroni too many. Authored on the shared
 * template (viewBox 0 0 240 240, face at cx=120) so every combination fits.
 * Add entries to any array for variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('bartender');
const S = '#241d18';
const W = 4;

const SKIN = ['#ffdbb4', '#f8d3b0', '#f1c27d', '#eab188', '#e0ac69', '#d29b68', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21', '#4a2e1c'];
const HAIRC = ['#1f1f1f', '#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#b34a3a', '#caa14a', '#e6c878', '#8a8a8a', '#e8e8e8', '#4a4a66'];
// Speakeasy backdrops — deep burgundy, forest green, brass gold, midnight blue, mahogany.
const BG = ['#6e2639', '#7a2e42', '#8a3245', '#2e5d43', '#3a6b4f', '#446455', '#b08d3e', '#c9a24b', '#d4af5a', '#2a3d66', '#33497a', '#6b4230', '#7d4e38', '#804a52'];
const VESTC = ['#2b2b33', '#3a2a2a', '#4a1f2b', '#1f3d2b', '#2a2a4a', '#5a3825', '#6e2639', '#3c3c3c'];
const SHIRTC = ['#ffffff', '#f5efe4', '#dfe8f0', '#e8dff0', '#f7e3d0', '#d9e2dc'];
// Accents — bow ties, neckties, suspenders and sleeve garters.
const ACCENTC = ['#a11d33', '#c0392b', '#1f6f50', '#b08d3e', '#22355e', '#6e2639', '#8e44ad', '#111111'];

// Facial hair keeps natural tones even for the blue-black slick; the guard
// keeps things safe if an off-palette color ever passes through.
const NATURAL = ['#1f1f1f', '#2b2b2b', '#4a3222', '#6f4e37', '#7a4a24', '#a85a2a', '#b34a3a', '#caa14a', '#e6c878', '#8a8a8a', '#e8e8e8'];
const beardColor = (c) => NATURAL.includes(c) ? c : '#2b2b2b';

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

// HAIR — slick bar cuts plus a few casual ones; a none entry keeps a dapper
// bald option in the rotation. Takes (c).
const HAIR = [
  () => '',
  // slicked back with comb lines
  (c) => `<path d="M56 112 C56 66 86 42 120 42 C154 42 184 66 184 112 C184 96 170 86 152 88 C152 72 88 72 88 88 C70 86 56 96 56 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><g stroke="${S}" stroke-width="2" opacity="0.3" fill="none"><path d="M86 60 Q120 50 154 60"/><path d="M78 74 Q120 62 162 74"/></g>`,
  // pompadour quiff
  (c) => `<path d="M58 108 C50 88 54 56 84 40 C116 22 162 30 176 60 C184 76 184 94 182 108 C176 92 166 88 158 90 C160 72 150 62 134 62 C110 60 96 72 94 92 C84 88 66 96 58 108 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M100 44 Q126 36 150 46" fill="none" stroke="${S}" stroke-width="2" opacity="0.35"/>`,
  // sharp side part
  (c) => `<path d="M52 120 C52 70 82 42 120 42 C160 42 188 70 188 116 C188 96 172 80 150 84 C150 64 118 62 108 74 C104 66 78 70 72 92 C60 96 52 106 52 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M106 64 L98 80" stroke="${S}" stroke-width="2" opacity="0.5"/>`,
  // slick undercut
  (c) => `<path d="M60 112 C58 66 88 44 120 44 C152 44 184 66 182 112 C176 100 166 96 158 98 C154 84 132 78 118 80 C104 82 96 90 92 100 C84 96 70 100 60 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M96 62 Q120 52 146 60 M90 74 Q120 62 152 72" fill="none" stroke="${S}" stroke-width="2" opacity="0.35"/>`,
  // man bun
  (c) => `<circle cx="120" cy="30" r="15" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M120 30 L120 60" stroke="${S}" stroke-width="${W}"/><path d="M58 116 C58 74 86 46 120 46 C154 46 182 74 182 116 C182 98 168 86 150 88 C150 72 90 72 90 88 C72 86 58 98 58 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // short neat curls
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M56 112 C56 72 84 46 120 46 C156 46 184 72 184 112 C184 96 172 86 160 88 C158 74 150 70 144 74 C140 64 128 62 120 66 C112 62 100 64 96 74 C90 70 82 74 80 88 C68 86 56 96 56 112 Z"/><circle cx="70" cy="92" r="10"/><circle cx="96" cy="74" r="11"/><circle cx="144" cy="74" r="11"/><circle cx="170" cy="92" r="10"/></g>`,
  // tousled casual spikes
  (c) => `<path d="M50 120 L64 70 L82 100 L96 56 L116 96 L126 52 L146 98 L162 64 L178 104 L190 120 C190 78 160 40 120 40 C80 40 50 78 50 120 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // buzz cut
  (c) => `<path d="M56 118 C56 72 84 46 120 46 C156 46 184 72 184 118 C184 104 172 92 150 92 C150 80 90 80 90 92 C68 92 56 104 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}" opacity="0.9"/>`,
  // rounded afro
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="66" cy="86" r="22"/><circle cx="92" cy="62" r="24"/><circle cx="120" cy="52" r="26"/><circle cx="148" cy="62" r="24"/><circle cx="174" cy="86" r="22"/><path d="M54 112 C54 74 84 46 120 46 C156 46 186 74 186 112 C186 96 170 84 150 86 C150 70 90 70 90 86 C70 84 54 96 54 112 Z"/></g>`,
];

const BROWS = [
  () => `<path d="M86 106 q12 -7 24 -1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 105 q12 -6 24 1" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  () => `<path d="M86 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 108 h24" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // skeptical, uneven
  () => `<path d="M86 104 q12 6 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 106 q12 -4 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // angled cross
  () => `<path d="M88 103 l22 4" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 107 l22 -4" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // raised / surprised
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thick and bold
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

// EYES — avataaars-grade expression set (hearts, dizzy, crying, wink…).
const EYES = [
  // round open
  () => eyeO(98) + eyeO(142),
  // hearts — a perfect pour
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X — one taste-test too many
  () => xeye(98, 126) + xeye(142, 126),
  // crying — someone ordered a vodka-cola with the 30-year scotch
  () => eyeO(98) + eyeO(142) + tear(92) + tear(148),
  // charming wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142),
  // squint-happy closed
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="97" cy="128" r="4.5" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="128" r="4.5" fill="${S}"/>`,
  // closed content — shaking to the house playlist
  () => `<path d="M88 123 Q98 132 108 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 123 Q142 132 152 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side glance — watching the door at last call
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="5" fill="${S}"/>`,
  // suave half-lidded — closing-time cool (theme)
  () => `<path d="M86 124 q12 6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M89 131 q9 3 18 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><path d="M130 124 q12 6 24 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M133 131 q9 3 18 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
];

const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M114 144 q6 5 12 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="114" cy="143" r="1.6" fill="${S}"/><circle cx="126" cy="143" r="1.6" fill="${S}"/>`,
];

// MOUTH — the full avataaars-grade set plus bar-specific extras. Takes
// (skin) for the puffed-cheek chewing variant; the rest ignore it.
const MOUTH = [
  // easy smile
  () => `<path d="M104 163 Q120 179 136 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // open laugh
  () => `<path d="M100 160 Q120 166 140 160 Q138 186 120 188 Q102 186 100 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#fff"/>`,
  // big toothy grin
  () => `<path d="M100 162 Q120 184 140 162 Z" fill="#fff" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 162 h40" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M112 163 v8 M120 163 v10 M128 163 v8" stroke="${S}" stroke-width="1.5"/>`,
  // grimace — wide rectangle with a teeth grid
  () => `<rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // vomit — over-sampled the new negroni (cartoonish light-green stream + drips)
  () => `<path d="M103 158 Q120 150 137 158 Q137 172 120 176 Q103 172 103 158 Z" fill="#7a2233" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M109 165 C106 178 105 190 108 199 Q120 207 132 199 C135 190 134 178 131 165 Q120 172 109 165 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="186" rx="2.6" ry="3.4" fill="#7cc94e"/><ellipse cx="125" cy="192" rx="2.4" ry="3" fill="#7cc94e"/>` +
    `<circle cx="107" cy="205" r="3" fill="#a8e05f" stroke="${S}" stroke-width="2"/><circle cx="133" cy="203" r="2.6" fill="#a8e05f" stroke="${S}" stroke-width="2"/>`,
  // scream — twelve mojito orders at last call
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 174 132 184 Q120 190 108 184 Z" fill="#e5738a"/>`,
  // chewing the garnish — puffed cheeks (takes skin)
  (c) => `<circle cx="95" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="145" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="90" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/><ellipse cx="140" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/>`,
  // sad frown — the vermouth ran dry
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M104 167 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy — a shaken-not-stirred martini, again?
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // smirk with a toothpick (theme)
  () => `<path d="M106 166 q14 6 28 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M133 163 L157 151" stroke="#c8a06a" stroke-width="3.5" stroke-linecap="round"/><circle cx="156" cy="151" r="1.7" fill="${S}"/>`,
  // whistling while polishing glasses (theme)
  () => `<ellipse cx="120" cy="168" rx="6" ry="8" fill="#7a2233" stroke="${S}" stroke-width="3.5"/><path d="M146 158 v-13 l9 -3 v13" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/><circle cx="143" cy="159" r="3.4" fill="${S}"/><circle cx="152" cy="156" r="3.4" fill="${S}"/>`,
];

// FACIAL — the neat bartender mustache/beard wardrobe. Takes (c). A couple
// of clean-shaven none entries.
const FACIAL = [
  () => '',
  () => '',
  // waxed handlebar with curled tips
  (c) => `<path d="M120 158 C110 151 99 152 95 160 C102 165 112 162 120 160 C128 162 138 165 145 160 C141 152 130 151 120 158 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M95 160 q-9 3 -10 -5 q-1 -5 4 -7" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/><path d="M145 160 q9 3 10 -5 q1 -5 -4 -7" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round"/>`,
  // pencil-thin mustache
  (c) => `<path d="M103 158 q9 6 17 6 q8 0 17 -6" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round"/>`,
  // thick chevron
  (c) => `<path d="M100 160 Q120 148 140 160 L138 166 Q120 156 102 166 Z" fill="${c}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`,
  // five-o'clock stubble
  () => `<path d="M70 150 C78 196 96 208 120 208 C144 208 162 196 170 150 C170 176 150 192 120 192 C90 192 70 176 70 150 Z" fill="#00000022"/>`,
  // trimmed full beard
  (c) => `<path d="M68 148 C76 198 96 210 120 210 C144 210 164 198 172 148 C172 176 166 186 148 190 C148 176 92 176 92 190 C74 186 68 176 68 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // goatee + mustache
  (c) => `<path d="M110 172 q10 6 20 0 q5 16 -10 28 q-15 -12 -10 -28 Z" fill="${c}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><path d="M120 158 C110 151 100 152 96 161 C103 165 112 162 120 160 C128 162 137 165 144 161 C140 152 130 151 120 158 Z" fill="${c}" stroke="${S}" stroke-width="3"/>`,
  // mutton chops
  (c) => `<path d="M66 146 C66 174 72 190 88 197 C94 182 94 166 90 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M174 146 C174 174 168 190 152 197 C146 182 146 166 150 148 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
];

// EYEWEAR — the optional bar spectacle. Mostly none.
const EYEWEAR = [
  () => '',
  () => '',
  () => '',
  // brass monocle with a hanging chain
  () => `<circle cx="142" cy="126" r="16" fill="#ffffff" opacity="0.18"/><circle cx="142" cy="126" r="16" fill="none" stroke="#d9b45b" stroke-width="3.5"/><circle cx="142" cy="126" r="16" fill="none" stroke="${S}" stroke-width="1.5" opacity="0.4"/><path d="M153 138 Q163 162 158 190" fill="none" stroke="#d9b45b" stroke-width="2"/>`,
  // thin round spectacles
  () => `<g fill="none" stroke="#3a3a3a" stroke-width="2.5"><circle cx="98" cy="126" r="13"/><circle cx="142" cy="126" r="13"/><path d="M111 126 h18"/><path d="M85 122 l-15 -4"/><path d="M155 122 l15 -4"/></g>`,
];

const BLUSH = [
  () => '',
  () => '',
  () => '',
  () => `<ellipse cx="82" cy="150" rx="9" ry="5" fill="#e58f8f" opacity="0.5"/><ellipse cx="158" cy="150" rx="9" ry="5" fill="#e58f8f" opacity="0.5"/>`,
];

// COLLAR — the signature vest + bow-tie / suspenders / rolled-sleeves set.
// Takes (vest, shirt, accent).
const shoulders = (c) => `<path d="M54 240 L56 206 C84 222 156 222 184 206 L186 240 Z" fill="${c}"/>`;
const shirtV = (sh) => `<path d="M100 210 Q120 224 140 210 L133 240 L107 240 Z" fill="${sh}"/>`;
const lapels = (v) => `<path d="M100 210 L116 240 L104 240 Z" fill="${v}"/><path d="M140 210 L124 240 L136 240 Z" fill="${v}"/>`;
const bowtie = (a) =>
  `<path d="M118 219 L99 210 Q95 219 99 228 Z" fill="${a}"/><path d="M122 219 L141 210 Q145 219 141 228 Z" fill="${a}"/><rect x="113" y="212" width="14" height="14" rx="4" fill="${a}"/>`;
const straps = (a) =>
  `<path d="M84 213 L94 208 L102 240 L92 240 Z" fill="${a}"/><path d="M156 213 L146 208 L138 240 L148 240 Z" fill="${a}"/>`;
const COLLAR = [
  // classic vest + bow tie with a brass button
  (v, sh, a) => gw(shoulders(v) + shirtV(sh) + lapels(v) + bowtie(a)) +
    `<circle cx="120" cy="233" r="2.6" fill="#d9b45b"/><path d="M108 226 l3 14 M132 226 l-3 14" stroke="#00000030" stroke-width="2"/>`,
  // vest + skinny necktie
  (v, sh, a) => gw(shoulders(v) + shirtV(sh) + lapels(v) +
    `<path d="M114 210 h12 l-3 9 h-6 Z" fill="${a}"/><path d="M117 219 h6 L127 238 L120 244 L113 238 Z" fill="${a}"/>`),
  // vest + bow tie + gold watch chain
  (v, sh, a) => gw(shoulders(v) + shirtV(sh) + lapels(v) + bowtie(a)) +
    `<path d="M124 231 Q138 234 146 240" fill="none" stroke="#d9b45b" stroke-width="2.5"/><circle cx="124" cy="231" r="2.2" fill="#d9b45b"/>`,
  // suspenders + bow tie
  (v, sh, a) => gw(shoulders(sh) + straps(a) + bowtie(a)),
  // suspenders + open collar wings
  (v, sh, a) => gw(shoulders(sh) + straps(a) +
    `<path d="M104 208 L120 222 L112 226 Z" fill="${sh}"/><path d="M136 208 L120 222 L128 226 Z" fill="${sh}"/>`),
  // rolled sleeves with garters + bow tie
  (v, sh, a) => gw(shoulders(sh) +
    `<rect x="54" y="228" width="26" height="12" rx="5" fill="${sh}"/><rect x="160" y="228" width="26" height="12" rx="5" fill="${sh}"/>` + bowtie(a)) +
    `<rect x="57" y="221" width="21" height="6" rx="3" fill="${a}" stroke="${S}" stroke-width="2"/><rect x="162" y="221" width="21" height="6" rx="3" fill="${a}" stroke="${S}" stroke-width="2"/>`,
];

// ACCESSORY — bar props by the shoulders (and one mid-air). Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  // cocktail shaker
  () => `<g transform="translate(46 206)">` +
    gw(`<path d="M-12 22 L-9 -4 L9 -4 L12 22 Q0 27 -12 22 Z" fill="#b8bec6"/><path d="M-9 -4 L-7 -13 L7 -13 L9 -4 Z" fill="#9aa0a6"/><rect x="-4" y="-19" width="8" height="7" rx="2.5" fill="#9aa0a6"/>`) +
    `<path d="M-5 0 q-2 9 0 18" stroke="#ffffff" stroke-width="2.5" opacity="0.55" fill="none"/></g>`,
  // martini glass with a skewered olive
  () => `<g transform="translate(193 202)">` +
    gw(`<path d="M-19 -16 L19 -16 L3 4 L-3 4 Z" fill="#e6f4f7"/><path d="M0 4 L0 21" fill="none" stroke-width="3.5"/><path d="M-10 24 Q0 19 10 24 Z" fill="#dfe5ea"/><path d="M-5 -9 L9 -22" fill="none" stroke-width="2.5"/><circle cx="-5" cy="-9" r="4.5" fill="#7a9e4e"/>`) +
    `<circle cx="-5" cy="-9" r="1.6" fill="#c0392b"/></g>`,
  // lime wedge
  () => `<g transform="translate(48 208)">` +
    `<path d="M-17 2 A17 17 0 0 1 17 2 L-17 2 Z" fill="#5f8f3e" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<path d="M-13 2 A13 13 0 0 1 13 2 L-13 2 Z" fill="#d6ef9e"/>` +
    `<path d="M0 2 L-8 -7 M0 2 L0 -11 M0 2 L8 -7" stroke="#ffffff" stroke-width="2" opacity="0.85"/></g>`,
  // bar towel over the shoulder
  () => `<g transform="translate(64 220) rotate(-5)"><rect x="-15" y="-16" width="30" height="36" rx="4" fill="#f2ede4" stroke="${S}" stroke-width="3"/><path d="M-15 -6 h30 M-15 2 h30" stroke="#a11d33" stroke-width="2.5"/><path d="M-6 -16 v36 M6 -16 v36" stroke="#00000018" stroke-width="2"/></g>`,
  // bottle flip mid-air
  () => `<g transform="translate(213 54) rotate(140)">` +
    `<g stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M-7 16 L-7 -2 Q-7 -7 -3.5 -9 L-3.5 -16 L3.5 -16 L3.5 -9 Q7 -7 7 -2 L7 16 Q0 20 -7 16 Z" fill="#3a7d5c"/><rect x="-4" y="-21" width="8" height="6" rx="2" fill="#c9a24b"/><rect x="-7" y="0" width="14" height="9" fill="#e8dcc8"/></g></g>` +
    `<g fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round" opacity="0.5"><path d="M186 32 q14 -8 28 -2"/><path d="M184 74 q16 8 30 4"/></g>`,
  // twisted bar spoon tucked by the ear
  () => `<g transform="translate(187 108) rotate(22)">` +
    `<g stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><rect x="-2" y="-24" width="4" height="38" rx="2" fill="#c9ced6"/><ellipse cx="0" cy="19" rx="5.5" ry="7.5" fill="#c9ced6"/></g>` +
    `<path d="M-1 -20 q2 6 -1 12 q3 6 0 12" fill="none" stroke="#8a9099" stroke-width="1.5"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, vestColor: VESTC, shirtColor: SHIRTC, accentColor: ACCENTC, hair: HAIR, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, facial: FACIAL, eyewear: EYEWEAR, blush: BLUSH, collar: COLLAR, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const vestC = p('vestColor');
  const shirtC = p('shirtColor');
  const accentC = p('accentColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    neck(skin),
    ears(skin),
    head(skin),
    p('collar')(vestC, shirtC, accentC),
    p('blush')(),
    p('facial')(beardColor(hairc)),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    p('eyewear')(),
    p('hair')(hairc),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
