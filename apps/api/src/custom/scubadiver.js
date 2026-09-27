/*!
 * "scubadiver" — seed-composed 2D avatar style. Divers below the surface:
 * a neoprene hood hugging the head (or wet hair), a clear-lens dive mask the
 * expressive eyes always show through, a wetsuit collar with a zipper and a
 * tank-valve hint over the shoulder, bubbles rising, fish buddies, starfish
 * stowaways and kelp. Expression-rich (avataaars-grade mouths and eyes —
 * regulator-in-mouth, seasick vomit…). Authored on the shared template
 * (viewBox 0 0 240 240, face at cx=120) so every combination fits.
 * Add entries to any array to add variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('scubadiver');
const S = '#0e2233';
const W = 4;

// Diverse, respectful skin tones.
const SKIN = ['#ffdbb4', '#f8d3b0', '#f1c27d', '#eab188', '#e0ac69', '#d29b68', '#c68642', '#a5673f', '#8d5524', '#7a4a2b', '#5c3a21', '#4a2e1c'];
// Wet-look hair tones.
const HAIRC = ['#1b1b1b', '#2b2b2b', '#3a2a1e', '#4a3222', '#6f4e37', '#a85a2a', '#b34a3a', '#caa14a', '#d76fb0', '#5b6cc4'];
// Neoprene hood rubbers.
const HOODC = ['#20242a', '#12355b', '#0f766e', '#b02e2e', '#5b3a8c', '#d1548c', '#e07b28', '#3a7d2c'];
// Mask frame / trim colors.
const MASKC = ['#f2c522', '#e04444', '#2ab0c5', '#e8e8e8', '#2a2e33', '#7a4fd0', '#ff7f2a'];
// Wetsuit shells.
const SUITC = ['#23303a', '#123c5a', '#0f5f66', '#7b2d43', '#464e56', '#284b32', '#5b3a8c', '#93223a'];
// Deep blue, turquoise, kelp green, coral, abyss navy…
const BG = ['#0b3d64', '#12507e', '#0e6b8c', '#1a9c9c', '#2ab7ca', '#2e6b4f', '#1f7a5a', '#c9584a', '#e07856', '#0a1f3c', '#123047', '#155e75', '#0d3a3a'];

const neck = (skin) =>
  `<path d="M104 194 L104 216 Q120 224 136 216 L136 194 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const ears = (skin) =>
  `<ellipse cx="55" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="185" cy="132" rx="15" ry="20" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const gw = (inner) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${inner}</g>`;
const drop = (x, y) =>
  `<path d="M${x} ${y} C${x - 3} ${y + 6} ${x - 3} ${y + 10} ${x} ${y + 12} C${x + 3} ${y + 10} ${x + 3} ${y + 6} ${x} ${y} Z" fill="#9fd8f0" stroke="${S}" stroke-width="1.6"/>`;
const bub = (x, y, r) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="#e6f6ff" fill-opacity="0.22" stroke="#e6f6ff" stroke-width="2" stroke-opacity="0.85"/>` +
  `<circle cx="${x - r * 0.35}" cy="${y - r * 0.35}" r="${Math.max(1, r * 0.22)}" fill="#ffffff" opacity="0.8"/>`;

// The neoprene hood: ONE silhouette hugging the whole head (evenodd donut
// with a face window) — never a narrow shape over a skullcap. Takes (c, a).
const hoodBase = (c) =>
  `<path fill-rule="evenodd" d="M120 34 C184 34 200 90 200 132 C200 188 162 216 120 216 C78 216 40 188 40 132 C40 90 56 34 120 34 Z ` +
  `M120 70 C154 70 170 100 170 132 C170 170 148 200 120 200 C92 200 70 170 70 132 C70 100 86 70 120 70 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const HOOD = [
  () => '',
  () => '',
  // classic smooth hood
  (c) => hoodBase(c),
  // stitched seams (crown seam + cheek darts)
  (c) => hoodBase(c) +
    `<path d="M120 34 V70 M78 96 q-8 8 -6 20 M162 96 q8 8 6 20" fill="none" stroke="${S}" stroke-width="2.2" stroke-dasharray="4 3" opacity="0.55"/>`,
  // contrast trim ring around the face window
  (c, a) => hoodBase(c) +
    `<path d="M120 70 C154 70 170 100 170 132 C170 170 148 200 120 200 C92 200 70 170 70 132 C70 100 86 70 120 70 Z" fill="none" stroke="${a}" stroke-width="5"/>`,
  // racing crest fin on the crown
  (c, a) => hoodBase(c) +
    `<path d="M110 36 C108 22 132 22 130 36 Z" fill="${a}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M120 40 C150 42 168 58 176 78" fill="none" stroke="${a}" stroke-width="4" opacity="0.85"/>`,
];

// HAIR — wet styles, shown only when there is no hood. Takes (c).
const HAIR = [
  // slicked back with comb lines
  (c) => `<path d="M54 112 C54 64 84 40 120 40 C156 40 186 64 186 112 C186 92 170 80 150 82 C150 66 90 66 90 82 C70 80 54 92 54 112 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M86 58 C98 50 112 46 124 46 M76 70 C84 62 94 56 104 52" fill="none" stroke="${S}" stroke-width="2" opacity="0.4"/>` + drop(70, 96),
  // dripping spiky fringe
  (c) => `<path d="M52 118 C52 64 84 40 120 40 C156 40 188 64 188 118 L176 102 L168 114 L158 100 L146 116 L134 100 L124 116 L112 100 L102 114 L92 100 L82 112 L72 102 L64 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` + drop(146, 120),
  // messy wet mop
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><circle cx="74" cy="80" r="22"/><circle cx="106" cy="62" r="24"/><circle cx="142" cy="62" r="24"/><circle cx="170" cy="82" r="20"/><path d="M56 112 C56 74 84 48 120 48 C156 48 186 74 186 112 C186 96 170 86 150 88 C150 72 90 72 90 88 C70 86 56 96 56 112 Z"/></g>` + drop(176, 100),
  // wet low ponytail
  (c) => `<path d="M56 116 C56 70 84 44 120 44 C156 44 184 70 184 116 C184 96 168 82 150 84 C150 68 90 68 90 84 C72 82 56 96 56 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M180 104 C194 128 197 158 187 180 C183 162 177 144 168 130 C174 122 178 114 180 104 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/>` + drop(188, 180),
  // short wet crop with sheen
  (c) => `<path d="M56 118 C56 72 84 46 120 46 C156 46 184 72 184 118 C184 104 172 92 150 92 C150 80 90 80 90 92 C68 92 56 104 56 118 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><path d="M92 62 q16 -8 34 -6" fill="none" stroke="#ffffff" stroke-width="3" opacity="0.25" stroke-linecap="round"/>` + drop(84, 100),
  // long soaked locks
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="${W}"><path d="M48 120 C48 70 82 42 120 42 C158 42 192 70 192 120 C192 98 174 82 152 86 C152 66 88 66 88 86 C66 82 48 98 48 120 Z"/><path d="M50 108 C44 150 46 180 52 200 C60 190 62 176 66 158 C60 140 56 122 58 110 Z"/><path d="M190 108 C196 150 194 180 188 200 C180 190 178 176 174 158 C180 140 184 122 182 110 Z"/></g>` + drop(56, 202) + drop(186, 202),
  // tight wet curls along the hairline
  (c) => `<path d="M54 116 C54 70 84 44 120 44 C156 44 186 70 186 116 C186 98 170 84 150 86 C150 70 90 70 90 86 C72 84 54 98 54 116 Z" fill="${c}" stroke="${S}" stroke-width="${W}"/><g fill="${c}" stroke="${S}" stroke-width="3"><circle cx="78" cy="96" r="7"/><circle cx="96" cy="89" r="7"/><circle cx="116" cy="86" r="7"/><circle cx="136" cy="88" r="7"/><circle cx="154" cy="94" r="7"/></g>` + drop(160, 104),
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

// EYES — avataaars-grade expression set, always readable through the lens.
const EYES = [
  // round open
  () => eyeO(98) + eyeO(142),
  // hearts — in love with the reef
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X — too fast an ascent
  () => xeye(98, 126) + xeye(142, 126),
  // crying (it is fine, the mask hides it)
  () => eyeO(98) + eyeO(142) + tear(92) + tear(148),
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142),
  // squint-happy
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide — a shark?!
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="97" cy="128" r="4.5" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="128" r="4.5" fill="${S}"/>`,
  // closed content — drifting with the current
  () => `<path d="M88 123 Q98 132 108 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 123 Q142 132 152 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side glance — something moved in the kelp
  () => `<circle cx="98" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="10" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="5" fill="${S}"/>`,
  // sparkle wonder — bioluminescence! (theme)
  () => `<circle cx="98" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="127" r="7" fill="#1b4965"/><circle cx="98" cy="127" r="3.2" fill="${S}"/><circle cx="94" cy="122" r="2.2" fill="#fff"/><circle cx="102" cy="130" r="1.2" fill="#fff"/><circle cx="142" cy="126" r="12" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="127" r="7" fill="#1b4965"/><circle cx="142" cy="127" r="3.2" fill="${S}"/><circle cx="138" cy="122" r="2.2" fill="#fff"/><circle cx="146" cy="130" r="1.2" fill="#fff"/>`,
];

const NOSE = [
  () => `<path d="M120 132 q-6 12 -3 16 q3 3 6 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  () => `<circle cx="120" cy="146" r="3" fill="${S}"/>`,
  () => `<path d="M114 143 L120 131 L126 143 Z" fill="none" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  () => `<path d="M114 144 q6 5 12 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="114" cy="143" r="1.6" fill="${S}"/><circle cx="126" cy="143" r="1.6" fill="${S}"/>`,
];

// MOUTH — the full avataaars-grade set. Takes (skin) for the puffed-cheek
// chewing variant; the rest ignore it. Index 6 is seasick vomit, 10 is the
// signature regulator-in-mouth with a bubble stream.
const MOUTH = [
  // smile
  () => `<path d="M104 163 Q120 179 136 163" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big laugh
  () => `<path d="M100 160 Q120 168 140 160 Q138 186 120 188 Q102 186 100 160 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#fff"/><ellipse cx="120" cy="181" rx="8" ry="4.5" fill="#e5738a"/>`,
  // serious flat line
  () => `<path d="M104 167 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sad frown
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // grimace — teeth grid (the water is COLD)
  () => `<rect x="96" y="157" width="48" height="20" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e5738a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // vomit — seasick on the boat ride out (index 6)
  () => `<path d="M103 158 Q120 150 137 158 Q137 171 120 175 Q103 171 103 158 Z" fill="#7a2233" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M110 164 C107 175 106 185 109 193 Q120 200 131 193 C134 185 133 175 130 164 Q120 171 110 164 Z" fill="#a8e05f" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="115" cy="183" rx="2.4" ry="3" fill="#7cc94e"/><ellipse cx="125" cy="188" rx="2.2" ry="2.8" fill="#7cc94e"/>` +
    `<circle cx="108" cy="197" r="2.6" fill="#a8e05f" stroke="${S}" stroke-width="1.8"/><circle cx="132" cy="196" r="2.4" fill="#a8e05f" stroke="${S}" stroke-width="1.8"/>`,
  // scream-open — dropped the dive light in the trench
  () => `<path d="M100 158 Q120 148 140 158 Q146 180 120 194 Q94 180 100 158 Z" fill="#4a1420" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M105 159 Q120 154 135 159 L134 165 Q120 161 106 165 Z" fill="#fff"/><path d="M108 186 Q120 176 132 186 Q120 192 108 186 Z" fill="#e5738a"/>`,
  // eating / chewing — post-dive snack (takes skin)
  (c) => `<circle cx="95" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="145" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="90" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/><ellipse cx="140" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.35"/>`,
  // disbelief wavy
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // regulator in mouth + bubble stream (signature theme, index 10)
  () => `<path d="M134 168 C152 172 162 184 166 198" fill="none" stroke="${S}" stroke-width="10" stroke-linecap="round"/><path d="M134 168 C152 172 162 184 166 198" fill="none" stroke="#39424c" stroke-width="6" stroke-linecap="round"/><path d="M142 172 l3 -6 M149 176 l4 -6 M156 182 l5 -5 M161 189 l6 -4" stroke="${S}" stroke-width="1.6"/><rect x="104" y="156" width="32" height="20" rx="9" fill="#2b333c" stroke="${S}" stroke-width="3.5"/><circle cx="120" cy="166" r="6.5" fill="#4a545e" stroke="${S}" stroke-width="2.5"/><circle cx="120" cy="166" r="2.4" fill="#77848f"/><g fill="none" stroke="#dff2fc" stroke-width="2.2" opacity="0.85"><circle cx="84" cy="146" r="3"/><circle cx="79" cy="132" r="4.2"/><circle cx="76" cy="118" r="5.2"/></g>`,
  // blowing a bubble ring (theme)
  () => `<path d="M112 164 q8 -6 16 0 q-8 6 -16 0 Z" fill="#b0324a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><g fill="none" stroke="#dff2fc" stroke-width="2.2" opacity="0.85"><circle cx="138" cy="150" r="2.5"/><circle cx="147" cy="140" r="3.5"/><circle cx="157" cy="132" r="4.5"/></g>`,
];

// MASK — sits around the eyes with a CLEAR lens (low-opacity glass drawn over
// open eyes, never hiding them). Frames in several colors, a snorkel variant
// and a pushed-up-on-the-forehead variant. Takes (m).
const strapL = (m, y = 119) => `<rect x="42" y="${y}" width="34" height="9" rx="4.5" fill="${m}" stroke="${S}" stroke-width="2.5"/>`;
const strapR = (m, y = 119) => `<rect x="164" y="${y}" width="34" height="9" rx="4.5" fill="${m}" stroke="${S}" stroke-width="2.5"/>`;
const singleFrame = (m) =>
  `<rect x="74" y="103" width="92" height="49" rx="22" fill="${m}" stroke="${S}" stroke-width="${W}"/>` +
  `<rect x="81" y="110" width="78" height="35" rx="15" fill="#bfe6f5" fill-opacity="0.16" stroke="${S}" stroke-width="3"/>`;
const nosePocket = (m) => `<path d="M111 152 Q120 162 129 152 L126 148 Q120 154 114 148 Z" fill="${m}" stroke="${S}" stroke-width="2.5"/>`;
const lensGlare = `<path d="M90 112 L102 110 L94 142 L84 144 Z" fill="#ffffff" opacity="0.22"/>`;
const MASK = [
  // classic single lens
  (m) => strapL(m) + strapR(m) + singleFrame(m) + nosePocket(m) + lensGlare,
  // twin-lens frame with a nose bridge
  (m) => strapL(m) + strapR(m) +
    `<rect x="77" y="106" width="38" height="42" rx="13" fill="${m}" stroke="${S}" stroke-width="${W}"/><rect x="125" y="106" width="38" height="42" rx="13" fill="${m}" stroke="${S}" stroke-width="${W}"/>` +
    `<rect x="83" y="112" width="26" height="30" rx="9" fill="#bfe6f5" fill-opacity="0.16" stroke="${S}" stroke-width="2.5"/><rect x="131" y="112" width="26" height="30" rx="9" fill="#bfe6f5" fill-opacity="0.16" stroke="${S}" stroke-width="2.5"/>` +
    `<path d="M115 122 h10" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M88 116 l8 -2 -4 18 -7 2 Z" fill="#ffffff" opacity="0.22"/><path d="M136 116 l8 -2 -4 18 -7 2 Z" fill="#ffffff" opacity="0.22"/>`,
  // rounded oval lens
  (m) => strapL(m) + strapR(m) +
    `<ellipse cx="120" cy="127" rx="48" ry="28" fill="${m}" stroke="${S}" stroke-width="${W}"/><ellipse cx="120" cy="127" rx="38" ry="20" fill="#bfe6f5" fill-opacity="0.16" stroke="${S}" stroke-width="3"/>` + lensGlare,
  // single lens with a snorkel clipped on
  (m) => strapL(m) + `<rect x="162" y="115" width="12" height="16" rx="3" fill="${m}" stroke="${S}" stroke-width="2.5"/>` +
    `<path d="M168 124 C190 118 196 96 194 62" fill="none" stroke="${S}" stroke-width="11" stroke-linecap="round"/><path d="M168 124 C190 118 196 96 194 62" fill="none" stroke="${m}" stroke-width="7" stroke-linecap="round"/>` +
    `<rect x="188" y="40" width="13" height="24" rx="6.5" fill="${m}" stroke="${S}" stroke-width="3"/>` +
    singleFrame(m) + nosePocket(m) + lensGlare,
  // pushed up on the forehead (eyes bare, lens dripping)
  (m) => strapL(m, 72) + strapR(m, 72) +
    `<rect x="78" y="56" width="84" height="40" rx="18" fill="${m}" stroke="${S}" stroke-width="${W}"/><rect x="85" y="63" width="70" height="26" rx="11" fill="#bfe6f5" fill-opacity="0.2" stroke="${S}" stroke-width="2.5"/>` +
    `<path d="M92 66 l10 -2 -6 22 -9 2 Z" fill="#ffffff" opacity="0.25"/>` + drop(100, 100),
  // single lens with a soft rubber skirt shadow
  (m) => strapL(m) + strapR(m) + singleFrame(m) +
    `<rect x="79" y="108" width="82" height="39" rx="17" fill="none" stroke="#00000055" stroke-width="5"/>` + nosePocket(m) + lensGlare,
];

// BUBBLES — exhaled air rising. Equally common arrangements.
const BUBBLES = [
  () => '',
  // column up the right side
  () => bub(176, 100, 4) + bub(186, 72, 6) + bub(196, 42, 9),
  // small trio on the left
  () => bub(58, 92, 3) + bub(50, 72, 4.5) + bub(42, 50, 6),
  // scattered both sides
  () => bub(34, 130, 4) + bub(26, 100, 5.5) + bub(206, 96, 4) + bub(214, 64, 6) + bub(196, 26, 5),
  // big cluster top-right
  () => bub(190, 60, 10) + bub(206, 38, 7) + bub(178, 34, 5) + bub(214, 82, 4.5),
  // tiny trail off the crown
  () => bub(130, 24, 3) + bub(140, 14, 4.5) + bub(152, 6, 5.5),
];

// BACKDROP — underwater scenery behind the diver. Mostly none.
const fishSil = (x, y, s) =>
  `<g transform="translate(${x} ${y}) scale(${s})" fill="#06121e" opacity="0.4"><path d="M0 0 C5 -4 12 -4 16 0 C12 4 5 4 0 0 Z"/><path d="M16 0 L23 -4 L23 4 Z"/></g>`;
const BACKDROP = [
  () => '',
  () => '',
  // slanted sun shafts
  () => `<g fill="#ffffff" opacity="0.10"><path d="M28 0 L64 0 L136 240 L96 240 Z"/><path d="M110 0 L136 0 L212 240 L182 240 Z"/></g>`,
  // surface caustic ripples
  () => `<g fill="none" stroke="#bfe8ff" stroke-width="3" opacity="0.25" stroke-linecap="round"><path d="M6 24 q20 -12 40 0 t40 0 t40 0 t40 0 t40 0"/><path d="M-14 46 q20 -12 40 0 t40 0 t40 0 t40 0 t40 0 t40 0"/></g>`,
  // a school of distant fish
  () => fishSil(28, 52, 1) + fishSil(52, 70, 0.8) + fishSil(24, 84, 0.7) + fishSil(196, 60, -0.8),
  // kelp silhouettes at the edges
  () => `<g fill="none" stroke="#1e5c46" stroke-width="7" stroke-linecap="round" opacity="0.5"><path d="M16 240 C8 210 22 190 12 160 C6 140 14 124 10 108"/><path d="M32 240 C28 218 40 204 34 184"/><path d="M228 240 C234 214 222 196 230 168"/></g>`,
];

// COLLAR — wetsuit shoulders with a front zipper; some carry the tank-valve
// hint over the shoulder or gear straps. Takes (suit, accent).
const shoulders = (su) => `<path d="M54 240 L56 206 C84 222 156 222 184 206 L186 240 Z" fill="${su}"/>`;
const zip =
  `<path d="M120 213 V240" stroke="#cfd6de" stroke-width="3.5"/><path d="M120 216 V240" stroke="${S}" stroke-width="1.2" stroke-dasharray="2.6 2.6"/>` +
  `<rect x="115.5" y="209" width="9" height="8" rx="2" fill="#cfd6de" stroke="${S}" stroke-width="2"/><circle cx="120" cy="221" r="2.6" fill="none" stroke="${S}" stroke-width="1.8"/>`;
const seam = `<path d="M96 207 Q120 221 144 207" fill="none" stroke="#00000030" stroke-width="2.5"/>`;
const COLLAR = [
  // front-zip wetsuit
  (su) => gw(shoulders(su)) + seam + zip,
  // with the tank valve peeking over the right shoulder
  (su) => `<g stroke="${S}" stroke-linejoin="round"><rect x="166" y="196" width="22" height="13" rx="3" fill="#98a2ac" stroke-width="3"/><rect x="172" y="186" width="9" height="11" rx="2.5" fill="#b9c2ca" stroke-width="2.5"/><circle cx="189" cy="192" r="4.5" fill="#c3ccd4" stroke-width="2.5"/></g>` +
    gw(shoulders(su)) + seam + zip,
  // contrast shoulder panels
  (su, a) => gw(shoulders(su) + `<path d="M56 208 C70 219 82 223 96 225 L94 240 L54 240 Z" fill="${a}"/><path d="M184 208 C170 219 158 223 144 225 L146 240 L186 240 Z" fill="${a}"/>`) + zip,
  // harness chest strap with a buckle
  (su) => gw(shoulders(su)) + zip + `<path d="M58 228 h124" stroke="#2b333c" stroke-width="8"/><rect x="110" y="222" width="20" height="12" rx="2.5" fill="#c3ccd4" stroke="${S}" stroke-width="2.5"/>`,
  // regulator hose looping off the left shoulder
  (su) => gw(shoulders(su)) + seam + zip +
    `<path d="M66 214 C54 200 58 184 74 184 C84 184 88 194 82 202" fill="none" stroke="${S}" stroke-width="9" stroke-linecap="round"/><path d="M66 214 C54 200 58 184 74 184 C84 184 88 194 82 202" fill="none" stroke="#39424c" stroke-width="5.5" stroke-linecap="round"/>`,
];

// ACCESSORY — reef friends and dive gear. Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  // curious fish buddy
  () => `<ellipse cx="202" cy="146" rx="14" ry="9" fill="#f2a03a" stroke="${S}" stroke-width="3"/><path d="M214 146 L229 137 L229 155 Z" fill="#f2a03a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/><path d="M202 138 q-3 8 0 16" fill="none" stroke="${S}" stroke-width="2" opacity="0.5"/><circle cx="194" cy="144" r="2.6" fill="${S}"/>` + bub(188, 128, 2.5),
  // starfish stuck to the hood
  () => `<path d="M150 39 L153.7 48.9 L164.3 49.4 L156 55.9 L158.8 66.1 L150 60.3 L141.2 66.1 L144 55.9 L135.7 49.4 L146.3 48.9 Z" fill="#f2925a" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><g fill="#c96a3a"><circle cx="150" cy="47" r="1.2"/><circle cx="147" cy="54" r="1.2"/><circle cx="153" cy="54" r="1.2"/></g>`,
  // depth gauge console on a hose
  () => `<path d="M30 240 C30 226 36 218 46 214" fill="none" stroke="${S}" stroke-width="8" stroke-linecap="round"/><path d="M30 240 C30 226 36 218 46 214" fill="none" stroke="#39424c" stroke-width="4.5" stroke-linecap="round"/><circle cx="52" cy="210" r="14" fill="#2b333c" stroke="${S}" stroke-width="3.5"/><circle cx="52" cy="210" r="9.5" fill="#e8eef2" stroke="${S}" stroke-width="2"/><path d="M52 210 L57 203" stroke="#c0392b" stroke-width="2.2" stroke-linecap="round"/><circle cx="52" cy="210" r="1.6" fill="${S}"/>`,
  // waving seaweed fronds
  () => `<g fill="none" stroke="#2e8b57" stroke-width="6" stroke-linecap="round" opacity="0.9"><path d="M18 240 C10 214 24 196 14 172"/><path d="M34 240 C30 220 42 206 36 186"/></g><path d="M26 240 C22 226 30 216 26 202" fill="none" stroke="#57b87e" stroke-width="4" stroke-linecap="round" opacity="0.85"/>`,
  // branching coral sprig
  () => `<g fill="none" stroke="#e8737f" stroke-width="7" stroke-linecap="round"><path d="M208 240 C208 220 204 210 196 202"/><path d="M208 226 C216 218 220 210 220 200"/><path d="M201 214 C195 210 192 204 192 198"/></g><g fill="#f6a5ae"><circle cx="196" cy="200" r="2.2"/><circle cx="220" cy="198" r="2.2"/><circle cx="192" cy="196" r="2"/></g>`,
];

const CATS = { bg: BG, backdrop: BACKDROP, skin: SKIN, hairColor: HAIRC, hoodColor: HOODC, maskColor: MASKC, suitColor: SUITC, collar: COLLAR, hood: HOOD, hair: HAIR, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, mask: MASK, bubbles: BUBBLES, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const hoodc = p('hoodColor');
  const maskc = p('maskColor');
  const suitc = p('suitColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  // The hood hides the hair so wet styles never poke through the neoprene.
  const hoodFrag = p('hood')(hoodc, maskc);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('backdrop')(),
    neck(skin),
    p('collar')(suitc, maskc),
    ears(skin),
    head(skin),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    hoodFrag ? '' : p('hair')(hairc),
    hoodFrag,
    p('mask')(maskc),
    p('bubbles')(),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
