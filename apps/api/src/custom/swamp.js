/*!
 * "swamp" — seed-composed 2D avatar style. A cute, friendly bog monster /
 * swamp-thing. Mossy green/teal/mud hides with PLANTS growing on the head
 * (reeds, lily pad, mushrooms, moss, a flower, a little frog…), lumpy warty
 * texture, root tendrils and dripping muck, twig/vine brows, a tattered-vine or
 * bark collar and big friendly eyes. Everything is authored on the shared
 * template (viewBox 0 0 240 240, face at cx=120) so any topper + collar +
 * expression line up. Avataaars-grade expressions. Generic swamp creature.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('swamp');
const S = '#1e2a1c';
const W = 4;

// 12 mossy hides: bog green, moss, algae, murky teal, mud brown, olive, sage…
const SKIN = ['#5a7d3c', '#6b8e4e', '#7fa04a', '#3e6d5f', '#47613a', '#6e5a3a', '#808c3c', '#3d5230', '#4a7a63', '#93a94e', '#5c6b3a', '#86976a'];
// 13 wetland grounds: swamp green, murky teal, misty bog, sunset marsh, night pond…
const BG = ['#3f5f37', '#2f4f47', '#566356', '#8a6a3a', '#223838', '#37502f', '#6a6a38', '#34605a', '#9a7a42', '#6f7f60', '#4a3f2c', '#5c7a3c', '#2c3f30'];

// Tonal helper — warts, moss and belly stay in-family with the hide color.
const clamp = (x) => Math.max(0, Math.min(255, Math.round(x)));
const shade = (hex, f) => {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  if (f <= 1) { r *= f; g *= f; b *= f; }
  else { const t = f - 1; r += (255 - r) * t; g += (255 - g) * t; b += (255 - b) * t; }
  return `#${((1 << 24) | (clamp(r) << 16) | (clamp(g) << 8) | clamp(b)).toString(16).slice(1)}`;
};
const gw = (inner) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${inner}</g>`;

const neck = (skin) =>
  `<path d="M104 196 L104 216 Q120 224 136 216 L136 196 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// Expression building blocks (shared anchors: cy 126, cx 98 / 142).
const eyeBig = (cx) =>
  `<circle cx="${cx}" cy="126" r="16" fill="#fff" stroke="${S}" stroke-width="3.5"/>` +
  `<circle cx="${cx + 1}" cy="128" r="8" fill="${S}"/><circle cx="${cx - 3}" cy="123" r="3" fill="#fff"/>`;
const eyeO = (cx, r = 11) =>
  `<circle cx="${cx}" cy="126" r="${r}" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx + 1}" cy="127" r="${(r * 0.46).toFixed(1)}" fill="${S}"/><circle cx="${cx - 2}" cy="123" r="2" fill="#fff"/>`;
const heart = (cx, cy) =>
  `<path d="M${cx} ${cy + 9} C${cx - 11} ${cy + 1} ${cx - 10} ${cy - 9} ${cx - 4.5} ${cy - 9} ` +
  `C${cx - 2} ${cy - 9} ${cx - 0.5} ${cy - 7} ${cx} ${cy - 4.5} C${cx + 0.5} ${cy - 7} ${cx + 2} ${cy - 9} ${cx + 4.5} ${cy - 9} ` +
  `C${cx + 10} ${cy - 9} ${cx + 11} ${cy + 1} ${cx} ${cy + 9} Z" fill="#e8476b" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const xeye = (cx, cy) =>
  `<path d="M${cx - 8} ${cy - 8} L${cx + 8} ${cy + 8} M${cx + 8} ${cy - 8} L${cx - 8} ${cy + 8}" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`;
const tear = (cx) =>
  `<path d="M${cx} 140 C${cx - 4} 150 ${cx - 4} 156 ${cx} 158 C${cx + 4} 156 ${cx + 4} 150 ${cx} 140 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;

// SCENE — wetland backdrop touches drawn behind the creature. A flat
// backgroundColor still fills the rect underneath. Mostly atmospheric.
const SCENE = [
  () => '',
  // low mist bands
  () => `<g fill="#ffffff" opacity="0.06"><rect x="0" y="150" width="240" height="30"/><rect x="0" y="196" width="240" height="26"/></g>`,
  // pale marsh moon
  () => `<circle cx="200" cy="46" r="24" fill="#f0efc8" opacity="0.85"/>`,
  // floating lily pads at the waterline
  () => `<g fill="#3d5a34" opacity="0.5">${[[20, 224, 26, 10], [210, 230, 24, 9], [120, 236, 30, 10]].map(([x, y, rx, ry]) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}"/>`).join('')}</g>`,
  // cattail silhouettes at the edges
  () => `<g stroke="#2e3f2a" stroke-width="5" opacity="0.4" stroke-linecap="round"><path d="M16 240 L16 180"/><path d="M28 240 L28 196"/><path d="M224 240 L224 186"/></g><g fill="#4a3a24" opacity="0.4"><rect x="12" y="168" width="8" height="16" rx="4"/><rect x="220" y="174" width="8" height="16" rx="4"/></g>`,
];

// COLLAR — tattered-vine / bark / leaf wraps at the neck. Mostly none.
const shoulders = (c) => `<path d="M54 240 L56 206 C84 222 156 222 184 206 L186 240 Z" fill="${c}"/>`;
const COLLAR = [
  () => '',
  () => '',
  // tattered vine wrap with a few leaves
  () => `<g stroke="#4a6a34" stroke-width="6" fill="none" stroke-linecap="round"><path d="M60 214 q60 20 120 0"/><path d="M64 226 q56 16 112 0"/></g><g fill="#5c8a3c" stroke="${S}" stroke-width="1.5"><ellipse cx="80" cy="222" rx="6" ry="3.5" transform="rotate(20 80 222)"/><ellipse cx="160" cy="222" rx="6" ry="3.5" transform="rotate(-20 160 222)"/><ellipse cx="120" cy="232" rx="6" ry="3.5"/></g>`,
  // rough bark collar
  () => gw(shoulders('#6e5a3a')) + `<g stroke="${S}" stroke-width="2" opacity="0.5"><path d="M70 216 v20 M90 220 v18 M110 222 v16 M130 222 v16 M150 220 v18 M170 216 v20"/></g>`,
  // ring of leaves
  () => `<g fill="#5c8a3c" stroke="${S}" stroke-width="2.5" stroke-linejoin="round">${[64, 86, 108, 130, 152, 174].map((x, i) => `<ellipse cx="${x}" cy="${216 + (i % 2 ? 6 : 0)}" rx="12" ry="7" transform="rotate(${i % 2 ? 18 : -18} ${x} 216)"/>`).join('')}</g>`,
];

// TEXTURE — lumpy warts, blotches, root tendrils and dripping muck. Takes skin
// for tonal lumps. Mostly present (only index 0 is bare).
const TEXTURE = [
  () => '',
  // warty bumps
  (g) => `<g stroke="${S}" stroke-width="2.5"><circle cx="74" cy="150" r="6" fill="${shade(g, 0.82)}"/><circle cx="166" cy="146" r="5" fill="${shade(g, 0.82)}"/><circle cx="150" cy="170" r="4.5" fill="${shade(g, 0.82)}"/></g><g fill="#ffffff" opacity="0.3"><circle cx="72" cy="148" r="2"/><circle cx="164" cy="144" r="1.6"/></g>`,
  // darker mottled blotches
  (g) => `<g fill="${shade(g, 0.78)}"><ellipse cx="80" cy="150" rx="12" ry="9"/><ellipse cx="158" cy="158" rx="10" ry="8"/><ellipse cx="120" cy="186" rx="10" ry="7"/></g>`,
  // root-like tendrils creeping up the cheeks
  (g) => `<g fill="none" stroke="${shade(g, 0.68)}" stroke-width="2.5" stroke-linecap="round"><path d="M64 150 q10 -14 8 -34"/><path d="M60 160 q14 -10 18 -26"/><path d="M176 150 q-10 -14 -8 -34"/><path d="M180 160 q-14 -10 -18 -26"/></g>`,
  // dripping muck hanging from the brow
  (g) => `<g fill="${shade(g, 0.72)}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M92 52 C88 70 90 84 96 92 C102 84 100 66 100 54 Z"/><path d="M140 52 C136 68 138 80 144 90 C150 80 148 64 148 54 Z"/><path d="M118 50 C114 72 116 90 120 100 C126 90 124 70 124 52 Z"/></g>`,
  // scattered speckles
  (g) => `<g fill="${shade(g, 0.8)}"><circle cx="76" cy="140" r="4"/><circle cx="92" cy="164" r="3"/><circle cx="150" cy="138" r="4"/><circle cx="160" cy="160" r="3.5"/><circle cx="120" cy="192" r="3.5"/></g>`,
];

const CHEEKS = [
  () => '',
  () => '',
  () => `<ellipse cx="80" cy="152" rx="10" ry="6" fill="#8fbf5a" opacity="0.5"/><ellipse cx="160" cy="152" rx="10" ry="6" fill="#8fbf5a" opacity="0.5"/>`,
];

// BROWS — twigs and vines over the eyes.
const BROWS = [
  // twig with offshoots
  () => `<g stroke="${S}" stroke-width="3.5" stroke-linecap="round" fill="none"><path d="M84 106 l26 -2 M92 106 l-5 -5 M104 104 l4 -5"/><path d="M156 106 l-26 -2 M148 106 l5 -5 M136 104 l-4 -5"/></g>`,
  // vine with a leaf
  () => `<g stroke="${S}" stroke-width="3.5" stroke-linecap="round" fill="none"><path d="M84 107 q13 -8 26 -2"/><path d="M130 105 q13 -6 26 2"/></g><g fill="#5c8a3c" stroke="${S}" stroke-width="1.5"><ellipse cx="86" cy="104" rx="4" ry="2.5" transform="rotate(-30 86 104)"/><ellipse cx="154" cy="104" rx="4" ry="2.5" transform="rotate(30 154 104)"/></g>`,
  // flat mossy bars
  () => `<path d="M86 107 h24" stroke="${S}" stroke-width="5" stroke-linecap="round"/><path d="M130 107 h24" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`,
  // raised
  () => `<path d="M86 100 q12 -9 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 98 q12 -7 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // worried
  () => `<path d="M86 104 q12 6 24 2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M130 106 q12 -4 24 -2" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // thick bushy
  () => `<path d="M85 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M129 106 h26" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
];

// EYES — big friendly bog eyes (0) and a froggy bulge (9) plus the avataaars
// set: hearts, dizzy, crying, wink, squint, surprised, closed, side-glance.
const EYES = [
  // big friendly
  () => eyeBig(98) + eyeBig(142),
  // hearts
  () => heart(98, 126) + heart(142, 126),
  // dizzy X-X
  () => xeye(98, 126) + xeye(142, 126),
  // crying
  () => eyeO(98) + eyeO(142) + tear(90) + tear(150),
  // wink — one big friendly eye open
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeBig(142),
  // squint-happy
  () => `<path d="M87 129 Q98 118 109 129" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 129 Q142 118 153 129" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="97" cy="128" r="4.5" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="128" r="4.5" fill="${S}"/>`,
  // closed content
  () => `<path d="M88 124 Q98 133 108 124" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 124 Q142 133 152 124" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side glance
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="104" cy="127" r="5.5" fill="${S}"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="148" cy="127" r="5.5" fill="${S}"/>`,
  // froggy bulging eyes riding high
  () => `<circle cx="98" cy="116" r="15" fill="#fff" stroke="${S}" stroke-width="3.5"/><circle cx="142" cy="116" r="15" fill="#fff" stroke="${S}" stroke-width="3.5"/><circle cx="98" cy="120" r="7" fill="${S}"/><circle cx="142" cy="120" r="7" fill="${S}"/><circle cx="95" cy="112" r="2.5" fill="#fff"/><circle cx="139" cy="112" r="2.5" fill="#fff"/>`,
];

const NOSE = [
  () => '',
  () => '',
  () => `<ellipse cx="112" cy="146" rx="2.2" ry="3" fill="${S}"/><ellipse cx="128" cy="146" rx="2.2" ry="3" fill="${S}"/>`,
  () => `<path d="M112 148 q8 7 16 0" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/><circle cx="114" cy="145" r="1.8" fill="${S}"/><circle cx="126" cy="145" r="1.8" fill="${S}"/>`,
];

// MOUTH — full avataaars-grade set. Index 0 wide bog grin, 5 swamp-gas vomit
// (theme), 6 scream, 7 eating (takes skin), 11 bubbling drool (theme). ~y165.
const MOUTH = [
  // wide bog grin
  () => `<path d="M92 160 Q120 186 148 160" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big toothy grin
  () => `<path d="M100 160 Q120 184 140 160 Z" fill="#2e3a24" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 161 h32 l-3 9 q-13 4 -26 0 Z" fill="#fff"/><path d="M114 161 v9 M122 161 v10 M130 161 v9" stroke="${S}" stroke-width="1.4"/>`,
  // open laugh
  () => `<path d="M100 159 Q120 165 140 159 Q138 185 120 187 Q102 185 100 159 Z" fill="#26301c" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 161 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#fff"/>`,
  // grimace
  () => `<rect x="96" y="157" width="48" height="20" rx="7" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M108 157 v20 M120 157 v20 M132 157 v20" stroke="${S}" stroke-width="2"/><path d="M96 167 h48" stroke="${S}" stroke-width="2"/>`,
  // tongue out
  () => `<path d="M104 162 Q120 176 136 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 168 Q113 182 122 182 Q131 182 130 168 Q122 173 114 168 Z" fill="#e0748a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // swamp-gas vomit — bubbling green gas (theme, index 5)
  () => `<path d="M103 158 Q120 150 137 158 Q137 172 120 176 Q103 172 103 158 Z" fill="#2e3a24" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<g fill="#9fd85a" opacity="0.9" stroke="${S}" stroke-width="2"><circle cx="112" cy="188" r="7"/><circle cx="126" cy="196" r="8"/><circle cx="118" cy="207" r="6"/><circle cx="132" cy="184" r="5"/></g>`,
  // scream (index 6)
  () => `<path d="M100 156 Q120 146 140 156 Q146 178 120 192 Q94 178 100 156 Z" fill="#20281a" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 184 Q120 174 132 184 Q120 190 108 184 Z" fill="#e0748a"/>`,
  // eating / chewing — puffed cheeks (takes skin, index 7)
  (c) => `<circle cx="95" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="145" cy="161" r="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M106 167 q7 6 14 0 q7 6 14 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sad frown
  () => `<path d="M104 174 Q120 158 136 174" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M104 167 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy
  () => `<path d="M102 167 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // bubbling drool (theme, index 11)
  () => `<path d="M106 164 q14 10 28 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><g stroke="${S}" stroke-width="2"><circle cx="140" cy="176" r="4" fill="#bfe6f0" opacity="0.7"/><circle cx="148" cy="166" r="3" fill="#bfe6f0" opacity="0.7"/></g>`,
];

// TOPPER — the signature: plants GROWING on the head. Always present. Drawn on
// top of the crown (y up to ~4). Some take skin for tonal moss.
const TOPPER = [
  // cattails / reeds
  () => `<g stroke="${S}" stroke-width="4" stroke-linecap="round" fill="none"><path d="M104 48 C102 30 100 20 100 10"/><path d="M120 46 C120 28 120 16 120 6"/><path d="M136 48 C138 30 140 22 140 12"/></g><g fill="#6e5a3a" stroke="${S}" stroke-width="2.5"><rect x="96" y="6" width="8" height="16" rx="4"/><rect x="116" y="2" width="8" height="18" rx="4"/><rect x="136" y="8" width="8" height="16" rx="4"/></g><g stroke="#3d5230" stroke-width="3" stroke-linecap="round"><path d="M100 30 l-8 -6 M120 26 l8 -6 M140 32 l8 -6"/></g>`,
  // lily pad with a water drop
  () => `<ellipse cx="120" cy="40" rx="34" ry="14" fill="#4a7a3f" stroke="${S}" stroke-width="4"/><path d="M120 40 L138 30" stroke="${S}" stroke-width="3"/><path d="M120 40 L120 26" stroke="${S}" stroke-width="2.5" opacity="0.5"/><circle cx="150" cy="34" r="4" fill="#8fd3f0" opacity="0.85"/>`,
  // mushroom cluster
  () => `<g stroke="${S}" stroke-width="3.5" stroke-linejoin="round"><rect x="104" y="30" width="8" height="20" rx="4" fill="#efe6d2"/><rect x="122" y="24" width="9" height="26" rx="4" fill="#efe6d2"/><path d="M96 32 q12 -18 24 0 Z" fill="#c0432f"/><path d="M114 26 q13 -18 26 0 Z" fill="#c0432f"/><g fill="#fff"><circle cx="104" cy="26" r="2"/><circle cx="112" cy="30" r="1.6"/><circle cx="127" cy="20" r="2"/><circle cx="134" cy="24" r="1.6"/></g></g>`,
  // moss clump with sprigs (tonal)
  (g) => `<path d="M88 48 C84 30 100 22 108 30 C112 18 130 18 134 30 C146 24 156 36 150 48 C130 40 108 40 88 48 Z" fill="${shade(g, 1.2)}" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><g stroke="${shade(g, 0.7)}" stroke-width="2.5" stroke-linecap="round"><path d="M100 30 v-8 M112 26 v-9 M124 26 v-9 M136 30 v-8"/></g>`,
  // a flower on a stem
  () => `<path d="M120 48 L120 20" stroke="#4a7a3f" stroke-width="4" stroke-linecap="round"/><path d="M112 34 q-10 -4 -6 -12" fill="none" stroke="#4a7a3f" stroke-width="3"/><g fill="#f0a0c0" stroke="${S}" stroke-width="2.5">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="120" cy="12" rx="6" ry="9" transform="rotate(${a} 120 20)"/>`).join('')}</g><circle cx="120" cy="20" r="5" fill="#f4d84a" stroke="${S}" stroke-width="2.5"/>`,
  // a little frog sitting on top
  () => `<g stroke="${S}" stroke-width="3.5" stroke-linejoin="round"><ellipse cx="120" cy="38" rx="20" ry="14" fill="#5aa04a"/><circle cx="110" cy="26" r="7" fill="#5aa04a"/><circle cx="130" cy="26" r="7" fill="#5aa04a"/><circle cx="110" cy="25" r="3" fill="#fff"/><circle cx="130" cy="25" r="3" fill="#fff"/><circle cx="110" cy="25" r="1.5" fill="${S}"/><circle cx="130" cy="25" r="1.5" fill="${S}"/><path d="M112 42 q8 6 16 0" fill="none" stroke-width="3"/></g>`,
  // a bent twig with leaves
  () => `<g stroke="${S}" stroke-width="3.5" fill="none" stroke-linecap="round"><path d="M118 48 C116 30 122 18 132 10"/><path d="M120 36 l-10 -6 M124 26 l10 -6"/></g><g fill="#5c8a3c" stroke="${S}" stroke-width="2"><ellipse cx="106" cy="28" rx="6" ry="3.5" transform="rotate(-25 106 28)"/><ellipse cx="136" cy="18" rx="6" ry="3.5" transform="rotate(25 136 18)"/></g>`,
  // a trio of sprouts (tonal)
  (g) => `<g stroke="${shade(g, 0.7)}" stroke-width="4" fill="none" stroke-linecap="round"><path d="M104 50 C100 38 96 32 92 28"/><path d="M120 48 C120 34 120 26 120 20"/><path d="M136 50 C140 38 144 32 148 28"/></g><g fill="#6faa4a" stroke="${S}" stroke-width="2"><ellipse cx="90" cy="26" rx="6" ry="4" transform="rotate(-30 90 26)"/><ellipse cx="120" cy="18" rx="6" ry="4"/><ellipse cx="150" cy="26" rx="6" ry="4" transform="rotate(30 150 26)"/></g>`,
  // a lotus bud
  () => `<g stroke="${S}" stroke-width="3.5" stroke-linejoin="round"><path d="M120 46 L120 24" stroke-width="4" fill="none"/><path d="M120 24 C112 24 108 14 114 8 C118 4 122 4 126 8 C132 14 128 24 120 24 Z" fill="#f0a8c0"/><path d="M120 24 C114 22 112 14 116 10" fill="none" stroke-width="2" opacity="0.5"/></g>`,
];

// ACCESSORY — swamp critters and glows by the margins. None-heavy.
const ACCESSORY = [
  () => '',
  () => '',
  // firefly swarm
  () => `<g>${[[40, 70], [58, 54], [30, 110], [200, 80], [214, 130], [190, 54], [210, 190]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="#eaff8a" opacity="0.2"/><circle cx="${x}" cy="${y}" r="2.5" fill="#f4ffb0"/>`).join('')}</g>`,
  // a fish poking out (bottom-right)
  () => `<g transform="translate(196 210)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M0 0 C-14 -10 -30 -10 -40 0 C-30 10 -14 10 0 0 Z" fill="#e0954a"/><path d="M0 0 L14 -9 L14 9 Z" fill="#e0954a"/><circle cx="-30" cy="-1" r="2.5" fill="${S}"/></g>`,
  // a snail on the shoulder (bottom-left)
  () => `<g transform="translate(44 214)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M-14 10 C-16 0 -6 -6 2 -2 C10 2 6 12 -2 12" fill="#c98d54"/><circle cx="0" cy="4" r="8" fill="#e0b57a"/><path d="M0 4 a4 4 0 1 0 0.1 0" fill="none" stroke-width="2"/><path d="M-14 10 l-8 0"/><path d="M-20 10 l-2 -8 M-16 10 l1 -8" stroke-width="2"/></g>`,
  // a will-o-wisp beside the head
  () => `<circle cx="200" cy="120" r="16" fill="#8ff0d0" opacity="0.2"/><circle cx="200" cy="120" r="8" fill="#b8ffe6" opacity="0.5"/><circle cx="200" cy="120" r="4" fill="#eafff6"/>`,
  // rising bubbles (left)
  () => `<g fill="#bfe6f0" stroke="${S}" stroke-width="1.5" opacity="0.8"><circle cx="40" cy="200" r="7"/><circle cx="30" cy="176" r="5"/><circle cx="44" cy="154" r="4"/><circle cx="34" cy="134" r="3"/></g>`,
  // a lotus flower by the shoulder (bottom-right)
  () => `<g transform="translate(196 214)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><g fill="#f0a8c8">${[-40, -20, 0, 20, 40].map((a) => `<ellipse cx="0" cy="-8" rx="6" ry="12" transform="rotate(${a})"/>`).join('')}</g><g fill="#f6c8dc">${[-20, 0, 20].map((a) => `<ellipse cx="0" cy="-5" rx="5" ry="9" transform="rotate(${a})"/>`).join('')}</g><circle cx="0" cy="-4" r="4" fill="#f4d84a"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, scene: SCENE, collar: COLLAR, texture: TEXTURE, cheeks: CHEEKS, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, topper: TOPPER, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('scene')(),
    neck(skin),
    head(skin),
    p('collar')(),
    p('texture')(skin),
    p('cheeks')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(),
    p('mouth')(skin),
    p('topper')(skin),
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
