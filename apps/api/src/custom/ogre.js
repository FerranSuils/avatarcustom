/*!
 * "ogre" — seed-composed 2D avatar style. Big, dopey-lovable ogres: mossy
 * green / mud brown / grey-green skin, a HEAVY protruding jaw with a blunt
 * underbite, a broad flat nose, small round ears or stubby horns, and an
 * avataaars-grade expression set (dopey grins, big laughs, hearts, vomit,
 * screams…). Every part is authored on the shared template (viewBox
 * 0 0 240 240, face at cx=120) so any ears/horns + headwear + expression
 * combination lines up. Add entries to any array for variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('ogre');
const S = '#241c12';
const W = 4;

// 12+ ogre skins: mossy greens, grey-greens, muddy browns.
const SKIN = ['#7ea36b', '#6f9459', '#5f8a4e', '#8fb277', '#9bb07c', '#77906a', '#688a55', '#5a7d4a', '#8f9470', '#7c8a5f', '#9a8c5a', '#8a6f48', '#79603d', '#6d7b58'];
const HAIRC = ['#2b241a', '#3d3123', '#54402b', '#6b4a2a', '#7a3f22', '#8a6b3a', '#5a5a4a', '#7a7a68', '#b0a488', '#2f3a2a'];
// Bog green, moss, mud brown, sunset orange, stone — 12+.
const BG = ['#8ba36f', '#a8b57e', '#6f8a5c', '#9c7a4e', '#b08a5a', '#c98f5a', '#e0a05a', '#7d9068', '#9aa77e', '#8a8f7a', '#a7a99a', '#b7b3a2', '#c9c2ad', '#88a58f'];
const CLOTHC = ['#8a6f4a', '#6f5a3a', '#5a6b4a', '#7a5a3a', '#4a5568', '#7d6b4f', '#8a7a55'];
const FURC = ['#6b5a3f', '#7a6a48', '#8a7a55', '#5a4a33', '#9a8a63'];

const BONE = '#efe6cc';
const HORNC = '#d9c9a0';
const MOUTHD = '#4a241c';
const TONGUE = '#d47a86';
const VOMIT = '#b6d24e';
const VOMITD = '#8fb03a';
const DROOL = '#bfe3ea';
const HEART = '#e0556b';

// Tonal helper (inner ears, warts, jowls) — derived from skin, stays in-family.
const clamp = (x) => Math.max(0, Math.min(255, Math.round(x)));
const shade = (hex, f) => {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  if (f <= 1) { r *= f; g *= f; b *= f; }
  else { const t = f - 1; r += (255 - r) * t; g += (255 - g) * t; b += (255 - b) * t; }
  return `#${((1 << 24) | (clamp(r) << 16) | (clamp(g) << 8) | clamp(b)).toString(16).slice(1)}`;
};

// Left-side fragment plus its mirror across the face center (x=120).
const mirror = (f) => `${f}<g transform="translate(240 0) scale(-1 1)">${f}</g>`;
const gw = (inner) => `<g stroke="${S}" stroke-width="${W}" stroke-linejoin="round">${inner}</g>`;

const neck = (skin) =>
  `<path d="M98 190 L98 216 Q120 226 142 216 L142 190 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;
const head = (skin) =>
  `<path d="M120 44 C176 44 190 92 190 128 C190 178 158 206 120 206 C82 206 50 178 50 128 C50 92 64 44 120 44 Z" fill="${skin}" stroke="${S}" stroke-width="${W}"/>`;

// JAW — the ogre signature: a heavy, protruding lower jaw drawn OVER the head.
// Each is a broad skin shape wider/lower than the head's chin so it reads as a
// jutting jaw with a jowl crease. Paired 1:1 with UNDERBITE (blunt lower teeth
// drawn in FRONT of the mouth). Both keyed by the 'jaw' category index.
const jawP = (d, k) => `<path d="${d}" fill="${k}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const JAW = [
  // broad heavy jaw, rounded chin
  (k) => jawP('M60 150 C58 188 84 216 120 216 C156 216 182 188 180 150 C180 182 158 200 120 200 C82 200 60 182 60 150 Z', k),
  // very wide undershot jaw, flatter bottom
  (k) => jawP('M56 148 C54 192 82 220 120 220 C158 220 186 192 184 148 C184 180 160 200 120 200 C80 200 56 180 56 148 Z', k),
  // jowly jaw with sagging cheek lumps
  (k) => jawP('M60 150 C56 188 82 214 120 214 C158 214 184 188 180 150 C180 180 158 200 120 200 C82 200 60 180 60 150 Z', k) +
    mirror(`<path d="M64 166 C58 182 64 196 78 198 C82 184 76 172 64 166 Z" fill="${shade(k, 0.9)}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`),
  // soft round dopey chin
  (k) => jawP('M64 152 C62 186 86 212 120 212 C154 212 178 186 176 152 C176 182 156 200 120 200 C84 200 64 182 64 152 Z', k) +
    `<path d="M112 205 q8 6 16 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round" opacity="0.5"/>`,
  // lopsided jaw, chin pushed to one side
  (k) => jawP('M58 150 C56 190 84 218 126 214 C160 210 182 186 180 150 C180 182 158 202 120 202 C82 202 58 180 58 150 Z', k),
  // massive lantern jaw, big flat protrusion
  (k) => jawP('M54 150 C52 194 78 222 120 222 C162 222 188 194 186 150 C186 180 162 202 120 202 C78 202 54 180 54 150 Z', k),
];

// UNDERBITE — blunt lower teeth jutting UP over the lip (drawn after the mouth
// so they read in front for every expression). Index-matched to JAW.
const tooth = (x, w, top) => `<path d="M${x} 172 L${x} ${top + 4} Q${x + w / 2} ${top} ${x + w} ${top + 4} L${x + w} 172 Z"/>`;
const UNDERBITE = [
  () => `<g fill="${BONE}" stroke="${S}" stroke-width="3" stroke-linejoin="round">${tooth(105, 11, 156)}${tooth(124, 11, 156)}</g>`,
  () => `<g fill="${BONE}" stroke="${S}" stroke-width="3" stroke-linejoin="round">${tooth(102, 13, 152)}${tooth(125, 13, 152)}</g>`,
  () => `<g fill="${BONE}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round">${tooth(100, 8, 160)}${tooth(110, 8, 158)}${tooth(122, 8, 158)}${tooth(132, 8, 160)}</g>`,
  () => `<g fill="${BONE}" stroke="${S}" stroke-width="3" stroke-linejoin="round">${tooth(112, 16, 154)}</g>`,
  () => `<g fill="${BONE}" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M104 172 L102 158 Q108 153 114 157 L114 172 Z"/><path d="M126 172 L126 157 Q132 153 138 158 L136 172 Z"/></g>`,
  () => '',
];

// EARS / HORNS — 7 signature toppers. Round ears sit at the sides (cy≈134);
// horns rise from the crown (tucked behind the head). Drawn before the head.
const earP = (d, c) => `<path d="${d}" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const EARS = [
  // small round ears
  (k) => mirror(`<ellipse cx="50" cy="134" rx="14" ry="18" fill="${k}" stroke="${S}" stroke-width="${W}"/><ellipse cx="52" cy="134" rx="6.5" ry="9" fill="${shade(k, 0.82)}"/>`),
  // big round jug ears
  (k) => mirror(`<ellipse cx="46" cy="134" rx="18" ry="23" fill="${k}" stroke="${S}" stroke-width="${W}"/><ellipse cx="49" cy="134" rx="9" ry="12" fill="${shade(k, 0.82)}"/>`),
  // stubby nub horns on the crown
  () => mirror(earP('M92 46 C86 30 90 18 99 13 C102 24 104 36 106 48 Z', HORNC) +
    `<path d="M97 40 C94 30 96 22 100 18" fill="none" stroke="${shade(HORNC, 0.8)}" stroke-width="2" stroke-linecap="round"/>`),
  // curved ram-ish horns at the temples
  () => mirror(earP('M66 84 C50 78 40 62 44 46 C54 56 64 66 74 74 C78 78 74 84 66 84 Z', HORNC) +
    `<path d="M58 76 C48 68 44 58 46 50" fill="none" stroke="${shade(HORNC, 0.8)}" stroke-width="2" stroke-linecap="round"/>`),
  // one floppy notched ear, one small round (asymmetric — not mirrored)
  (k) => earP('M52 122 C34 120 22 132 26 156 C40 150 50 154 58 160 C66 150 66 132 62 124 C60 120 56 121 52 122 Z', k) +
    `<path d="M40 132 l-8 -5" stroke="${S}" stroke-width="${W}" stroke-linecap="round"/>` +
    `<ellipse cx="190" cy="134" rx="13" ry="16" fill="${k}" stroke="${S}" stroke-width="${W}"/><ellipse cx="188" cy="134" rx="6" ry="8" fill="${shade(k, 0.82)}"/>`,
  // short blunt points
  (k) => mirror(earP('M54 118 C40 108 26 108 18 118 C30 126 40 140 48 154 C58 152 62 140 60 128 C59 122 57 119 54 118 Z', k) +
    `<path d="M48 124 C38 119 30 120 24 126 C33 132 41 142 47 150" fill="none" stroke="${shade(k, 0.8)}" stroke-width="2.5"/>`),
  // lumpy cauliflower ears
  (k) => mirror(`<path d="M50 122 C34 122 26 138 32 156 C46 152 52 156 58 160 C66 150 64 130 58 124 C55 121 53 122 50 122 Z" fill="${k}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><circle cx="44" cy="136" r="4" fill="${shade(k, 0.85)}"/><circle cx="46" cy="148" r="3.4" fill="${shade(k, 0.85)}"/>`),
];

// BROWS — heavy uni-brows and thick bushy bars (5+).
const BROWS = [
  // heavy uni-brow (single thick bar dipping in the middle)
  () => `<path d="M84 108 Q120 98 156 108" fill="none" stroke="${S}" stroke-width="8" stroke-linecap="round"/>`,
  // angry uni-brow (V dip)
  () => `<path d="M84 102 L120 112 L156 102" fill="none" stroke="${S}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`,
  // two thick bushy brows
  () => `<path d="M84 106 h28" stroke="${S}" stroke-width="7" stroke-linecap="round"/><path d="M128 106 h28" stroke="${S}" stroke-width="7" stroke-linecap="round"/>`,
  // raised surprised (high thick arches)
  () => `<path d="M84 100 q14 -9 28 -2" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/><path d="M128 98 q14 -7 28 2" fill="none" stroke="${S}" stroke-width="6" stroke-linecap="round"/>`,
  // furrowed uni-brow (flat heavy bar with a center notch)
  () => `<path d="M84 106 h30 M126 106 h30" stroke="${S}" stroke-width="8" stroke-linecap="round"/><path d="M120 100 v10" stroke="${S}" stroke-width="3" stroke-linecap="round"/>`,
  // worried uni-brow (raised inner, drooping outer)
  () => `<path d="M84 110 Q104 100 120 102 Q136 100 156 110" fill="none" stroke="${S}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,
];

// Expression building blocks (shared eye anchors: cy 126, cx 98 / 142).
const eyeO = (cx, r = 11) =>
  `<circle cx="${cx}" cy="126" r="${r}" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<circle cx="${cx + 1}" cy="127" r="5" fill="${S}"/><circle cx="${cx - 2}" cy="123" r="1.8" fill="#fff"/>`;
const heart = (cx, cy, fill) =>
  `<path d="M${cx} ${cy + 9} C${cx - 11} ${cy + 1} ${cx - 10} ${cy - 9} ${cx - 4.5} ${cy - 9} ` +
  `C${cx - 2} ${cy - 9} ${cx - 0.5} ${cy - 7} ${cx} ${cy - 4.5} C${cx + 0.5} ${cy - 7} ${cx + 2} ${cy - 9} ${cx + 4.5} ${cy - 9} ` +
  `C${cx + 10} ${cy - 9} ${cx + 11} ${cy + 1} ${cx} ${cy + 9} Z" fill="${fill}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const xeye = (cx, cy) =>
  `<path d="M${cx - 8} ${cy - 8} L${cx + 8} ${cy + 8} M${cx + 8} ${cy - 8} L${cx - 8} ${cy + 8}" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`;
const tear = (cx) =>
  `<path d="M${cx} 140 C${cx - 4} 150 ${cx - 4} 156 ${cx} 158 C${cx + 4} 156 ${cx + 4} 150 ${cx} 140 Z" fill="#5ab0e8" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;

// EYES — avataaars-grade set (10). Small-ish, spaced-out and dopey.
const EYES = [
  // round open
  () => eyeO(98) + eyeO(142),
  // in love — hearts
  () => heart(98, 126, HEART) + heart(142, 126, HEART),
  // dizzy X-X
  () => xeye(98, 126) + xeye(142, 126),
  // crying tears
  () => eyeO(98) + eyeO(142) + tear(92) + tear(148),
  // wink
  () => `<path d="M87 126 q11 8 22 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>` + eyeO(142),
  // squint-happy (up arcs)
  () => `<path d="M87 128 Q98 117 109 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M131 128 Q142 117 153 128" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // surprised wide
  () => `<circle cx="97" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="97" cy="128" r="4.5" fill="${S}"/><circle cx="143" cy="126" r="14" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="143" cy="128" r="4.5" fill="${S}"/>`,
  // closed content (down arcs)
  () => `<path d="M88 123 Q98 132 108 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 123 Q142 132 152 123" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // side glance
  () => `<circle cx="98" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="103" cy="127" r="5" fill="${S}"/><circle cx="142" cy="126" r="11" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="127" r="5" fill="${S}"/>`,
  // dopey googly — uneven, pupils drifting apart (theme)
  () => `<circle cx="97" cy="125" r="13" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="92" cy="122" r="5" fill="${S}"/><circle cx="143" cy="127" r="9" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="147" cy="129" r="4" fill="${S}"/>`,
];

// NOSE — broad flat ogre noses (6+), skin-filled and bold. Anchored ~y131..156.
const NOSE = [
  // broad flat with wide nostrils
  (c) => `<path d="M104 134 C100 150 108 158 120 158 C132 158 140 150 136 134 C132 128 108 128 104 134 Z" fill="${c}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><ellipse cx="111" cy="151" rx="3.4" ry="2.4" fill="${S}"/><ellipse cx="129" cy="151" rx="3.4" ry="2.4" fill="${S}"/>`,
  // piggish upturned snout
  (c) => `<path d="M106 148 C104 138 112 132 120 132 C128 132 136 138 134 148 C134 155 128 158 120 158 C112 158 106 155 106 148 Z" fill="${c}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><ellipse cx="113" cy="148" rx="3" ry="4" fill="${S}"/><ellipse cx="127" cy="148" rx="3" ry="4" fill="${S}"/>`,
  // big bulbous potato nose
  (c) => `<ellipse cx="120" cy="146" rx="15" ry="13" fill="${c}" stroke="${S}" stroke-width="3.5"/><ellipse cx="112" cy="152" rx="2.6" ry="1.8" fill="${S}"/><ellipse cx="128" cy="152" rx="2.6" ry="1.8" fill="${S}"/><ellipse cx="114" cy="140" rx="4" ry="2.6" fill="#ffffff" opacity="0.25"/>`,
  // wide squashed with a bridge line
  (c) => `<path d="M102 150 C102 140 110 132 120 132 C130 132 138 140 138 150 C138 156 130 159 120 159 C110 159 102 156 102 150 Z" fill="${c}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><path d="M120 133 v14" stroke="${S}" stroke-width="2" opacity="0.4"/><ellipse cx="110" cy="151" rx="3" ry="3.6" fill="${S}"/><ellipse cx="130" cy="151" rx="3" ry="3.6" fill="${S}"/>`,
  // flat triangle with flared nostrils
  (c) => `<path d="M120 130 L104 154 C104 158 136 158 136 154 Z" fill="${c}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><ellipse cx="110" cy="152" rx="2.6" ry="3.2" fill="${S}"/><ellipse cx="130" cy="152" rx="2.6" ry="3.2" fill="${S}"/>`,
  // lumpy warty nose
  (c) => `<path d="M105 136 C101 152 109 159 120 159 C131 159 139 152 135 136 C131 129 109 129 105 136 Z" fill="${c}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/><circle cx="112" cy="140" r="2.6" fill="${shade(c, 0.82)}" stroke="${S}" stroke-width="1.3"/><ellipse cx="111" cy="152" rx="2.8" ry="2" fill="${S}"/><ellipse cx="129" cy="152" rx="2.8" ry="2" fill="${S}"/>`,
];

// MOUTH — 12 avataaars-grade variants (takes skin for the chewing puffed cheeks;
// the rest ignore it). Coexists with the UNDERBITE teeth drawn on top.
const MOUTH = [
  // dopey grin
  () => `<path d="M100 162 Q120 182 140 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big open laugh
  () => `<path d="M98 160 Q120 167 142 160 Q140 188 120 190 Q100 188 98 160 Z" fill="${MOUTHD}" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M104 162 q16 4 32 0 l-2 7 q-14 3 -28 0 Z" fill="#fff"/>`,
  // grimace — wide teeth grid
  () => `<rect x="94" y="157" width="52" height="20" rx="8" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M107 157 v20 M120 157 v20 M133 157 v20" stroke="${S}" stroke-width="2"/><path d="M94 167 h52" stroke="${S}" stroke-width="2"/>`,
  // tongue out
  () => `<path d="M102 162 Q120 176 138 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M113 168 Q112 184 122 184 Q132 184 131 168 Q122 173 113 168 Z" fill="${TONGUE}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // vomit — lurid green stream with drips (index 4)
  () => `<path d="M103 158 Q120 150 137 158 Q137 171 120 176 Q103 171 103 158 Z" fill="${MOUTHD}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M108 164 C104 179 104 192 108 200 Q120 208 132 200 C136 192 136 179 132 164 Q120 171 108 164 Z" fill="${VOMIT}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<ellipse cx="114" cy="187" rx="2.6" ry="3.4" fill="${VOMITD}"/><ellipse cx="126" cy="193" rx="2.4" ry="3" fill="${VOMITD}"/>` +
    `<circle cx="105" cy="205" r="3" fill="${VOMIT}" stroke="${S}" stroke-width="2"/><circle cx="134" cy="203" r="2.6" fill="${VOMIT}" stroke="${S}" stroke-width="2"/>`,
  // scream — huge dark open mouth (index 5)
  () => `<path d="M99 156 Q120 146 141 156 Q147 179 120 193 Q93 179 99 156 Z" fill="${MOUTHD}" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 185 Q120 175 132 185 Q120 191 108 185 Z" fill="${TONGUE}"/>`,
  // eating / chewing — puffed cheeks, wavy closed mouth (takes skin)
  (c) => `<circle cx="93" cy="161" r="14" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="147" cy="161" r="14" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M105 167 q7.5 6 15 0 q7.5 6 15 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><ellipse cx="88" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.28"/><ellipse cx="142" cy="157" rx="3.5" ry="2.5" fill="#ffffff" opacity="0.28"/>`,
  // sad frown
  () => `<path d="M102 176 Q120 158 138 176" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M102 168 h36" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy line
  () => `<path d="M100 168 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // drooling happy — grin with a hanging drool (theme)
  () => `<path d="M100 162 Q120 180 140 162" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M132 172 C130 184 130 194 133 200 C136 194 136 184 134 173 Z" fill="${DROOL}" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/><circle cx="133" cy="203" r="2.6" fill="${DROOL}" stroke="${S}" stroke-width="2"/>`,
  // surprised round O
  () => `<ellipse cx="120" cy="169" rx="10" ry="13" fill="${MOUTHD}" stroke="${S}" stroke-width="4"/>`,
];

// WARTS — optional lumpy face warts, tonal with the skin. Mostly none.
const WARTS = [
  () => '',
  () => '',
  () => '',
  (c) => `<g fill="${shade(c, 0.78)}" stroke="${S}" stroke-width="1.6"><circle cx="84" cy="150" r="3.4"/><circle cx="156" cy="146" r="2.8"/><circle cx="150" cy="156" r="1.9"/></g>`,
  (c) => `<g fill="${shade(c, 0.78)}" stroke="${S}" stroke-width="1.6"><circle cx="140" cy="120" r="3.2"/><circle cx="92" cy="176" r="3.4"/><circle cx="100" cy="182" r="2"/></g>`,
  (c) => `<circle cx="88" cy="156" r="4.4" fill="${shade(c, 0.78)}" stroke="${S}" stroke-width="1.8"/><path d="M86 151 l-2 -6 M90 151 l2 -5" stroke="${S}" stroke-width="1.5" stroke-linecap="round"/>`,
];

// FRECKLES — optional. Mostly none.
const FRECKLES = [
  () => '',
  () => '',
  () => `<g fill="${shade('#5f8a4e', 0.7)}" opacity="0.55">${[[98, 150], [106, 154], [90, 154], [142, 150], [134, 154], [150, 154]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2"/>`).join('')}</g>`,
];

// HAIR — scraggly tufts, shown only without headwear. Index 0 is bald.
const HAIR = [
  () => '',
  // scraggly side tufts + a crown wisp
  (c) => mirror(`<g fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M60 96 C52 88 48 76 52 64 C58 76 64 84 72 90 Z"/><path d="M112 46 C109 36 111 27 117 22 C116 31 118 39 122 45 Z"/></g>`),
  // tiny tied topknot sprout
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M113 44 C111 36 112 30 116 27 L124 27 C128 30 129 36 127 44 Z"/><path d="M111 28 C105 21 104 14 108 8 C112 15 116 21 119 26 Z"/><path d="M122 27 C122 16 126 10 132 6 C129 15 128 20 128 27 Z"/></g>`,
  // messy mop with a jagged fringe
  (c) => `<path d="M54 116 C54 68 84 44 120 44 C156 44 186 68 186 116 L176 104 L168 118 L158 104 L148 118 L138 104 L128 118 L120 104 L110 118 L100 104 L90 118 L80 104 L72 116 L64 106 L54 116 Z" fill="${c}" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>`,
  // two thick side patches, bald on top
  (c) => mirror(`<path d="M54 100 C46 96 42 84 46 72 C40 96 44 128 56 140 C62 128 60 112 62 100 C60 98 57 99 54 100 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`),
  // stubby mohawk tuft strip
  (c) => `<g fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M110 48 C106 34 110 22 116 14 C114 26 116 36 120 46 Z"/><path d="M118 46 C118 30 122 18 128 12 C125 26 126 34 128 44 Z"/><path d="M126 46 C128 34 134 24 140 20 C136 30 135 38 134 46 Z"/></g>`,
  // receding grey wisps at the temples
  (c) => mirror(`<path d="M56 108 C50 90 52 74 60 62 C58 82 62 98 70 106 C66 108 60 109 56 108 Z" fill="${c}" stroke="${S}" stroke-width="3" stroke-linejoin="round" opacity="0.9"/>`),
];

// HAT — each ONE wide silhouette whose crown is as wide as the head at the meet
// line (y55→x80..160, y72→x64..176, y94→x55..185) so no skin pokes out above it.
// Headwear hides the hair.
const dome = (c) => `M54 98 C54 60 86 40 120 40 C154 40 186 60 186 98 C150 86 90 86 54 98 Z`;
const HAT = [
  () => '',
  () => '',
  () => '',
  // ragged bandana do-rag (full dome cover, side knot + tails)
  (cc) => `<path d="${dome(cc)}" fill="${cc}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M54 94 C90 82 150 82 186 94 L184 106 C150 95 90 95 56 106 Z" fill="${shade(cc, 0.85)}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M182 96 l24 -8 l-8 18 l16 6 l-22 6 l-6 -12 Z" fill="${cc}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M72 88 l3 6 M100 84 l1 7 M140 84 l-1 7 M168 88 l-3 6" stroke="${S}" stroke-width="1.8" opacity="0.5"/>`,
  // patched leather cap
  (cc) => `<path d="${dome(cc)}" fill="${cc}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<rect x="50" y="92" width="140" height="14" rx="7" fill="${shade(cc, 0.85)}" stroke="${S}" stroke-width="${W}"/>` +
    `<rect x="96" y="52" width="18" height="15" transform="rotate(-12 105 59)" fill="#00000026"/><path d="M99 54 l4 6 M107 52 l4 6" stroke="${S}" stroke-width="1.8"/>` +
    `<circle cx="120" cy="38" r="4" fill="${cc}" stroke="${S}" stroke-width="2.5"/>`,
  // shaggy fur cap (scalloped furry brim)
  (cc, fc) => `<path d="${dome(fc)}" fill="${fc}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M50 94 q10 12 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 l0 8 q-10 10 -20 0 t-20 0 t-20 0 t-20 0 t-20 0 t-20 0 t-20 0 Z" fill="${shade(fc, 1.12)}" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
];

// COLLAR — patched tunics, rope belt, fur vest. Takes (cloth, fur).
const shoulders = (c) => `<path d="M48 240 L50 204 C82 224 158 224 190 204 L192 240 Z" fill="${c}"/>`;
const COLLAR = [
  // patched tunic with a torn neckline and a patch
  (cc) => gw(shoulders(cc)) +
    `<path d="M98 214 L104 222 L110 214 L116 222 L122 214 L128 222 L134 214 L140 222" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<rect x="150" y="222" width="16" height="14" fill="#00000022"/><path d="M153 225 l10 8 M163 225 l-10 8" stroke="${S}" stroke-width="1.8"/>`,
  // tunic cinched with a knotted rope belt
  (cc) => gw(shoulders(cc)) +
    `<path d="M50 230 C90 242 150 242 190 230" fill="none" stroke="#9c7a48" stroke-width="8"/>` +
    `<path d="M66 233 l4 -6 M86 237 l4 -6 M106 239 l3 -6 M124 240 l3 -6 M144 238 l4 -6 M164 234 l4 -6" stroke="${S}" stroke-width="1.8"/>` +
    `<circle cx="120" cy="240" r="6" fill="#9c7a48" stroke="${S}" stroke-width="2.5"/>`,
  // fur vest collar over a tunic
  (cc, fc) => gw(shoulders(cc)) +
    `<path d="M50 240 L52 206 C70 220 84 226 96 230 L96 240 Z" fill="${fc}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M190 240 L188 206 C170 220 156 226 144 230 L144 240 Z" fill="${fc}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` +
    `<path d="M60 214 q6 6 0 12 M72 222 q6 6 0 12 M180 214 q-6 6 0 12 M168 222 q-6 6 0 12" stroke="${shade(fc, 1.2)}" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
  // simple heavy tunic, plain neckline
  (cc) => gw(`<path d="M46 240 L48 206 C82 226 158 226 192 206 L194 240 Z" fill="${cc}"/>`) +
    `<path d="M96 222 Q120 236 144 222" fill="none" stroke="${S}" stroke-width="2.5" opacity="0.5"/>`,
];

// ACCESSORY — ogre props by the shoulders / face. Mostly none.
const ACCESSORY = [
  () => '',
  () => '',
  // snail friend perched on the shoulder
  () => `<g stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><path d="M30 236 C26 224 34 214 46 214 C50 208 58 208 60 214 L60 236 Z" fill="#c9a06a"/><circle cx="42" cy="226" r="9" fill="#e0b878"/><circle cx="42" cy="226" r="5" fill="none" stroke="${shade('#c9a06a', 0.7)}" stroke-width="2"/></g>` +
    `<path d="M60 214 l2 -8 M62 214 l4 -7" stroke="${S}" stroke-width="2" stroke-linecap="round"/><circle cx="62" cy="205" r="1.4" fill="${S}"/><circle cx="66" cy="206" r="1.4" fill="${S}"/>`,
  // big wooden club resting over the shoulder
  () => `<g transform="translate(196 206) rotate(24)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-5" y="-2" width="10" height="34" rx="5" fill="#8a6a44"/><path d="M-13 -30 C-13 -46 13 -46 13 -30 C15 -18 -15 -18 -13 -30 Z" fill="#9c7a4e"/></g>` +
    `<circle cx="196" cy="176" r="2.2" fill="${S}"/><circle cx="204" cy="182" r="2.2" fill="${S}"/><circle cx="200" cy="170" r="2" fill="${S}"/>`,
  // turkey leg held up by the mouth (chewing snack)
  () => `<g transform="translate(150 178) rotate(28)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M0 0 C-14 -2 -22 8 -18 20 C-14 30 -2 30 6 22 C12 16 12 6 6 2 Z" fill="#8a5a33"/><rect x="4" y="4" width="26" height="7" rx="3.5" fill="#f2ead2"/><circle cx="32" cy="7" r="4" fill="#f2ead2"/></g>`,
  // a little wildflower tucked by the shoulder
  () => `<path d="M40 240 C38 226 42 214 48 206" fill="none" stroke="${S}" stroke-width="3" stroke-linecap="round"/>` +
    `<path d="M44 224 q-8 -2 -12 -8 M50 222 q8 -2 12 -8" fill="none" stroke="#5f8a4e" stroke-width="3" stroke-linecap="round"/>` +
    `<g stroke="${S}" stroke-width="2"><g fill="#f4d35e">${[0, 72, 144, 216, 288].map((a) => `<ellipse cx="48" cy="199" rx="4" ry="7" transform="rotate(${a} 48 206)"/>`).join('')}</g><circle cx="48" cy="206" r="3.5" fill="#e07a5f"/></g>`,
];

const CATS = { bg: BG, skin: SKIN, hairColor: HAIRC, clothColor: CLOTHC, furColor: FURC, ears: EARS, jaw: JAW, hat: HAT, hair: HAIR, brows: BROWS, eyes: EYES, nose: NOSE, mouth: MOUTH, warts: WARTS, freckles: FRECKLES, collar: COLLAR, accessory: ACCESSORY };

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('skin');
  const hairc = p('hairColor');
  const clothc = p('clothColor');
  const furc = p('furColor');
  const bg = normColor(options.backgroundColor) || p('bg');
  const ji = idx(seed, 'jaw', JAW.length);
  // Headwear hides the crown hair so tufts and topknots don't poke through.
  const hatFrag = p('hat')(clothc, furc);
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    neck(skin),
    p('ears')(skin),
    head(skin),
    JAW[ji](skin),
    p('collar')(clothc, furc),
    p('warts')(skin),
    p('freckles')(),
    p('brows')(),
    p('eyes')(),
    p('nose')(skin),
    p('mouth')(skin),
    UNDERBITE[ji](),
    hatFrag ? '' : p('hair')(hairc),
    hatFrag,
    p('accessory')(),
  ];
  return svgDoc(options.size, layers);
}
