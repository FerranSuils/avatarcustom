/*!
 * "ufo" — seed-composed 2D avatar style. A cute little ALIEN PILOT sits under a
 * glass dome atop a flying saucer. The expressive face is the alien inside the
 * dome, centered on the shared anchors (cx=120, eyes cy≈120 at cx 98/142,
 * mouth ~y150) so every combination lines up. The saucer body, rim lights,
 * dome, tractor beam and floating props carry the signature variety.
 * Add entries to any array for more variety.
 */
import { pickers, svgDoc, normColor } from './hash.js';

const { idx } = pickers('ufo');
const S = '#20233f'; // deep space-navy outline
const W = 4;

// Saucer hull colours (classic silver, chrome, gold, teal, retro red…) and the
// classic little-alien skins (green / grey / pink / purple…).
const BODYC = ['#c7ced6', '#aeb8c4', '#e6c05a', '#3fb8b0', '#d1495b', '#7b6cc4', '#5bbf6a', '#4a90d9', '#c47a4a', '#7b8794', '#d98cc0', '#5ad1c4'];
const ALIENC = ['#7ed957', '#b6c2c9', '#f7a8d0', '#b57edc', '#86e0c0', '#a9c34a', '#7fb3e0', '#c9a0e8', '#8fd94a', '#9aa7ad'];
const LIGHTC = ['#ffd24a', '#59e0ff', '#ff6ec7', '#8dff5a', '#ff5a5a', '#ffffff', '#c08bff'];
const BEAMC = ['#59e0ff', '#8dff5a', '#ffd24a', '#c08bff', '#7fe0ff'];
// Dark deep-space skies (kept visible so a backgroundColor override still reads).
const BG = ['#0b1026', '#0e0a24', '#141033', '#0a1330', '#1a0b2e', '#07132a', '#100a20', '#0c0c1c', '#1e1140', '#081824', '#170a1e', '#0a0f20', '#221030', '#050a1a'];

// Lighten/darken a hex by a factor (≤1 darkens, >1 lightens toward white).
const clamp = (x) => Math.max(0, Math.min(255, Math.round(x)));
const shade = (hex, f) => {
  const n = parseInt(hex.slice(1), 16);
  let r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  if (f <= 1) { r *= f; g *= f; b *= f; }
  else { const t = f - 1; r += (255 - r) * t; g += (255 - g) * t; b += (255 - b) * t; }
  return `#${((1 << 24) | (clamp(r) << 16) | (clamp(g) << 8) | clamp(b)).toString(16).slice(1)}`;
};
// Mirror a left-side fragment across x=120 for symmetric eye / antenna pairs.
const pair = (m) => `${m}<g transform="translate(240 0) scale(-1 1)">${m}</g>`;

// The little alien pilot's head — big teardrop cranium, centered so the eyes
// land on cy≈120 and the chin (~y182) tucks behind the saucer collar.
const HEAD_D = 'M120 54 C170 54 190 88 190 116 C190 150 160 178 120 186 C80 178 50 150 50 116 C50 88 70 54 120 54 Z';
const head = (skin) =>
  `<path d="${HEAD_D}" fill="${skin}" stroke="${S}" stroke-width="${W}"/>` +
  `<ellipse cx="120" cy="112" rx="52" ry="46" fill="#ffffff" opacity="0.06"/>`;

// Small shared expression builders (eye anchors: cy 120, cx 98 / 142).
const eyeBall = (cx) =>
  `<ellipse cx="${cx}" cy="120" rx="14" ry="17" fill="#fff" stroke="${S}" stroke-width="3"/>` +
  `<ellipse cx="${cx + 1}" cy="122" rx="6.5" ry="8" fill="#12131c"/><circle cx="${cx - 3}" cy="115" r="2.6" fill="#fff"/>`;
const heart = (cx, cy) =>
  `<path d="M${cx} ${cy + 9} C${cx - 11} ${cy + 1} ${cx - 10} ${cy - 9} ${cx - 4.5} ${cy - 9} ` +
  `C${cx - 2} ${cy - 9} ${cx - 0.5} ${cy - 7} ${cx} ${cy - 4.5} C${cx + 0.5} ${cy - 7} ${cx + 2} ${cy - 9} ${cx + 4.5} ${cy - 9} ` +
  `C${cx + 10} ${cy - 9} ${cx + 11} ${cy + 1} ${cx} ${cy + 9} Z" fill="#ff5a7a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`;
const xeye = (cx, cy) =>
  `<path d="M${cx - 9} ${cy - 9} L${cx + 9} ${cy + 9} M${cx + 9} ${cy - 9} L${cx - 9} ${cy + 9}" stroke="${S}" stroke-width="5" stroke-linecap="round"/>`;
const tear = (cx) =>
  `<path d="M${cx} 132 C${cx - 4} 143 ${cx - 4} 150 ${cx} 152 C${cx + 4} 150 ${cx + 4} 143 ${cx} 132 Z" fill="#59e0ff" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"/>`;

// EYES — big-eyed alien avataaars-grade set. Takes a glow colour (theme eye).
const EYES = [
  // round bug-eyed open
  () => eyeBall(98) + eyeBall(142),
  // hearts — smitten
  () => heart(98, 120) + heart(142, 120),
  // dizzy X-X
  () => xeye(98, 120) + xeye(142, 120),
  // crying — open eyes with glowing tears
  () => eyeBall(98) + eyeBall(142) + tear(90) + tear(150),
  // wink (left closed, right open)
  () => `<path d="M84 122 q14 9 28 0" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>` + eyeBall(142),
  // squint-happy closed (upward arcs)
  () => `<path d="M84 124 Q98 111 112 124" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><path d="M128 124 Q142 111 156 124" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`,
  // surprised — huge wide
  () => `<ellipse cx="98" cy="120" rx="16" ry="19" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="98" cy="122" r="5" fill="#12131c"/><ellipse cx="142" cy="120" rx="16" ry="19" fill="#fff" stroke="${S}" stroke-width="3"/><circle cx="142" cy="122" r="5" fill="#12131c"/>`,
  // closed-content (gentle downward arcs)
  () => `<path d="M84 118 Q98 128 112 118" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/><path d="M128 118 Q142 128 156 118" fill="none" stroke="${S}" stroke-width="4.5" stroke-linecap="round"/>`,
  // side-glance (pupils shifted right)
  () => `<ellipse cx="98" cy="120" rx="14" ry="17" fill="#fff" stroke="${S}" stroke-width="3"/><ellipse cx="104" cy="121" rx="6" ry="8" fill="#12131c"/><ellipse cx="142" cy="120" rx="14" ry="17" fill="#fff" stroke="${S}" stroke-width="3"/><ellipse cx="148" cy="121" rx="6" ry="8" fill="#12131c"/>`,
  // classic solid-black slanted almonds with glowing glint (theme)
  (g) => pair(`<path d="M70 108 Q112 98 118 124 Q114 140 94 140 Q74 136 70 108 Z" fill="#0c0c16" stroke="${S}" stroke-width="3"/><circle cx="86" cy="116" r="4.5" fill="${g}"/><circle cx="100" cy="128" r="2.4" fill="#fff" opacity="0.8"/>`),
];

// BROWS — optional little alien brows. Several none.
const BROWS = [
  () => '',
  () => '',
  () => `<path d="M82 100 q16 -7 32 -1" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M126 99 q16 -6 32 1" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  // worried
  () => `<path d="M82 98 q16 6 32 2" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/><path d="M126 100 q16 -4 32 -2" fill="none" stroke="${S}" stroke-width="3.5" stroke-linecap="round"/>`,
  // angry angled
  () => `<path d="M84 96 l28 8" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M128 104 l28 -8" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
];

const NOSE = [
  () => '',
  () => '',
  () => `<circle cx="114" cy="146" r="2" fill="${S}"/><circle cx="126" cy="146" r="2" fill="${S}"/>`,
  () => `<path d="M116 144 q4 5 8 0" fill="none" stroke="${S}" stroke-width="2.5" stroke-linecap="round"/>`,
];

// MOUTH — avataaars-grade set kept compact (y≈138..176) so it reads above the
// saucer collar. Takes alien skin for the puffed-cheek eating variant.
const MOUTH = [
  // smile
  () => `<path d="M104 152 Q120 168 136 152" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // big toothy laugh
  () => `<path d="M100 150 Q120 174 140 150 Z" fill="#7a1f2b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M100 150 H140" stroke="#fff" stroke-width="5"/><path d="M111 151 v6 M120 151 v7 M129 151 v6" stroke="${S}" stroke-width="1.5"/>`,
  // open laugh
  () => `<path d="M102 149 Q120 154 138 149 Q136 172 120 174 Q104 172 102 149 Z" fill="#a5283b" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M106 150 q14 4 28 0 l-2 6 q-12 3 -24 0 Z" fill="#fff"/>`,
  // grimace — teeth grid
  () => `<rect x="98" y="146" width="44" height="18" rx="7" fill="#fff" stroke="${S}" stroke-width="3.5"/><path d="M110 146 v18 M120 146 v18 M130 146 v18" stroke="${S}" stroke-width="2"/><path d="M98 155 h44" stroke="${S}" stroke-width="2"/>`,
  // tongue out
  () => `<path d="M104 150 Q120 164 136 150" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M114 156 Q113 170 122 170 Q131 170 130 156 Q122 161 114 156 Z" fill="#ff8fb0" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // vomit — alien-green stream over the chin (index 5)
  () => `<path d="M105 146 Q120 139 135 146 Q135 159 120 162 Q105 159 105 146 Z" fill="#5a1e2a" stroke="${S}" stroke-width="3.5" stroke-linejoin="round"/>` +
    `<path d="M110 153 C108 164 107 173 110 180 Q120 186 130 180 C133 173 132 164 130 153 Q120 159 110 153 Z" fill="#9dff5a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>` +
    `<circle cx="108" cy="184" r="2.6" fill="#9dff5a" stroke="${S}" stroke-width="1.5"/><circle cx="131" cy="182" r="2.2" fill="#9dff5a" stroke="${S}" stroke-width="1.5"/>`,
  // scream — big dark open mouth (index 6)
  () => `<path d="M102 145 Q120 137 138 145 Q142 166 120 178 Q98 166 102 145 Z" fill="#3a0f18" stroke="${S}" stroke-width="4" stroke-linejoin="round"/><path d="M108 170 Q120 162 132 170 Q120 175 108 170 Z" fill="#ff8fb0"/>`,
  // eating / chewing — puffed cheeks (takes skin)
  (c) => `<circle cx="96" cy="153" r="12" fill="${c}" stroke="${S}" stroke-width="3.5"/><circle cx="144" cy="153" r="12" fill="${c}" stroke="${S}" stroke-width="3.5"/><path d="M107 156 q6.5 6 13 0 q6.5 6 13 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // sad frown
  () => `<path d="M104 164 Q120 148 136 164" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // serious flat line
  () => `<path d="M104 156 h32" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // disbelief wavy line
  () => `<path d="M102 156 q6 -7 12 0 t12 0 t12 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/>`,
  // little fanged grin (theme)
  () => `<path d="M106 150 q14 10 28 0" fill="none" stroke="${S}" stroke-width="4" stroke-linecap="round"/><path d="M112 154 l3 6 l3 -6 Z" fill="#fff" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/><path d="M122 155 l3 6 l3 -6 Z" fill="#fff" stroke="${S}" stroke-width="1.5" stroke-linejoin="round"/>`,
];

// CHEEKS — optional alien blush. Mostly none.
const CHEEKS = [
  () => '',
  () => '',
  () => `<ellipse cx="80" cy="142" rx="9" ry="5" fill="#ff8fb0" opacity="0.5"/><ellipse cx="160" cy="142" rx="9" ry="5" fill="#ff8fb0" opacity="0.5"/>`,
];

// ANTENNA — the alien's antennae, drawn in front of the dome. Takes a glowing tip.
const ANT = [
  // two thin, round glowing tips
  (c) => `<g stroke="${S}" stroke-width="${W}" stroke-linecap="round" fill="none"><path d="M104 58 C98 40 92 32 90 24"/><path d="M136 58 C142 40 148 32 150 24"/></g><circle cx="89" cy="22" r="7" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="151" cy="22" r="7" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // single central antenna
  (c) => `<path d="M120 54 L120 30" stroke="${S}" stroke-width="${W}" stroke-linecap="round"/><circle cx="120" cy="24" r="8" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // two diamond-tip antennae
  (c) => `<g stroke="${S}" stroke-width="${W}" stroke-linecap="round" fill="none"><path d="M106 56 L92 36"/><path d="M134 56 L148 36"/></g><path d="M92 20 L98 28 L92 36 L86 28 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M148 20 L154 28 L148 36 L142 28 Z" fill="${c}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`,
  // two curled antennae
  (c) => `<g stroke="${S}" stroke-width="${W}" fill="none" stroke-linecap="round"><path d="M106 56 C94 42 98 30 110 32"/><path d="M134 56 C146 42 142 30 130 32"/></g><circle cx="110" cy="32" r="5" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="130" cy="32" r="5" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // three stubby antennae
  (c) => `<g stroke="${S}" stroke-width="${W}" fill="none" stroke-linecap="round"><path d="M98 56 L94 38"/><path d="M120 54 L120 34"/><path d="M142 56 L146 38"/></g><circle cx="94" cy="36" r="5" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="120" cy="31" r="5" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="146" cy="36" r="5" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // two leaf-tip antennae
  (c) => `<g stroke="${S}" stroke-width="${W}" fill="none" stroke-linecap="round"><path d="M106 56 L96 34"/><path d="M134 56 L144 34"/></g><ellipse cx="95" cy="28" rx="6" ry="9" fill="${c}" stroke="${S}" stroke-width="${W}" transform="rotate(-20 95 28)"/><ellipse cx="145" cy="28" rx="6" ry="9" fill="${c}" stroke="${S}" stroke-width="${W}" transform="rotate(20 145 28)"/>`,
  // Y-forked central antenna
  (c) => `<path d="M120 54 L120 40 M120 40 L108 26 M120 40 L132 26" fill="none" stroke="${S}" stroke-width="${W}" stroke-linecap="round"/><circle cx="106" cy="24" r="5" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="134" cy="24" r="5" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // two long back-swept antennae
  (c) => `<g stroke="${S}" stroke-width="${W}" fill="none" stroke-linecap="round"><path d="M102 58 C84 44 74 36 66 28"/><path d="M138 58 C156 44 166 36 174 28"/></g><circle cx="65" cy="27" r="6" fill="${c}" stroke="${S}" stroke-width="${W}"/><circle cx="175" cy="27" r="6" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // single eyestalk with an eye
  (c) => `<path d="M120 54 C120 40 128 32 132 26" fill="none" stroke="${S}" stroke-width="${W}" stroke-linecap="round"/><circle cx="134" cy="24" r="9" fill="#fff" stroke="${S}" stroke-width="${W}"/><circle cx="136" cy="25" r="4" fill="${S}"/>`,
];

// DOME — the glass canopy over the alien, translucent so the face reads. A wide
// single silhouette (never a narrow crown + skullcap). Base ~y184 is covered by
// the saucer. Takes no colour (self-contained glass tints).
const DOME_D = 'M48 186 C42 96 78 48 120 48 C162 48 198 96 192 186 Z';
const domeGlass = (tint, edge) =>
  `<path d="${DOME_D}" fill="${tint}" fill-opacity="0.12" stroke="${edge}" stroke-width="3.5" stroke-linejoin="round"/>` +
  `<path d="M74 74 Q58 118 68 162" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.28"/>` +
  `<path d="M88 66 Q78 96 82 128" fill="none" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity="0.35"/>`;
const DOME = [
  // clear cyan glass
  () => domeGlass('#bfefff', '#9fe6ff'),
  // deep blue tint with a rim
  () => domeGlass('#8fc4ff', '#7fb0ff') + `<path d="M50 182 Q120 168 190 182" fill="none" stroke="#7fb0ff" stroke-width="3" opacity="0.7"/>`,
  // faceted / paneled dome (vertical seams)
  () => domeGlass('#bfefff', '#9fe6ff') + `<g stroke="#9fe6ff" stroke-width="1.6" opacity="0.5" fill="none"><path d="M84 52 Q72 118 82 182"/><path d="M120 48 V184"/><path d="M156 52 Q168 118 158 182"/></g>`,
  // golden-ring dome
  () => domeGlass('#cfeeff', '#e6c05a') + `<path d="M46 184 Q120 170 194 184 L192 176 Q120 164 48 176 Z" fill="#e6c05a" stroke="${S}" stroke-width="3" stroke-linejoin="round"/>`,
  // big bubble highlight
  () => domeGlass('#c9f3ff', '#a6e9ff') + `<ellipse cx="94" cy="86" rx="16" ry="24" fill="#ffffff" opacity="0.22" transform="rotate(-18 94 86)"/>`,
];

// SAUCER BODY — the signature hull. Takes (hull, dark). Apex kept ≤ y176 near
// centre so the face above stays clear. Nine silhouettes/finishes.
const lens = (c) => `<ellipse cx="120" cy="196" rx="95" ry="20" fill="${c}" stroke="${S}" stroke-width="${W}"/>`;
const belly = (d) => `<path d="M40 198 Q120 236 200 198 Q120 214 40 198 Z" fill="${d}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>`;
const BODY = [
  // classic silver saucer
  (c, d) => belly(d) + lens(c) + `<ellipse cx="120" cy="192" rx="60" ry="8" fill="#ffffff" opacity="0.18"/>`,
  // smooth chrome disc with a big highlight streak
  (c, d) => belly(d) + lens(c) + `<path d="M52 192 Q120 178 188 192" fill="none" stroke="#ffffff" stroke-width="5" opacity="0.35" stroke-linecap="round"/><path d="M70 200 Q120 210 170 200" fill="none" stroke="${d}" stroke-width="3" opacity="0.6"/>`,
  // gold ringed — raised centre band
  (c, d) => belly(d) + lens(c) + `<ellipse cx="120" cy="190" rx="46" ry="9" fill="none" stroke="${shade(c, 0.7)}" stroke-width="3"/><ellipse cx="120" cy="190" rx="46" ry="9" fill="${shade(c, 1.2)}" opacity="0.4"/>`,
  // teal finned — swept fins each side
  (c, d) => `<path d="M30 198 L14 210 Q40 210 52 200 Z" fill="${d}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/><path d="M210 198 L226 210 Q200 210 188 200 Z" fill="${d}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` + belly(d) + lens(c),
  // retro paneled — vertical seams on the rim
  (c, d) => belly(d) + lens(c) + `<g stroke="${shade(c, 0.65)}" stroke-width="2" opacity="0.7">${[56, 80, 104, 136, 160, 184].map((x) => `<path d="M${x} 188 L${x + (x < 120 ? 3 : -3)} 204"/>`).join('')}</g>`,
  // double-decker — two stacked lenses
  (c, d) => belly(d) + `<ellipse cx="120" cy="200" rx="95" ry="18" fill="${d}" stroke="${S}" stroke-width="${W}"/>` + `<ellipse cx="120" cy="190" rx="74" ry="15" fill="${c}" stroke="${S}" stroke-width="${W}"/>`,
  // riveted industrial — bolt dots around the rim
  (c, d) => belly(d) + lens(c) + `<g fill="${shade(c, 0.6)}">${[52, 74, 96, 120, 144, 166, 188].map((x) => `<circle cx="${x}" cy="196" r="2.2"/>`).join('')}</g>`,
  // sleek thin lens
  (c, d) => `<path d="M48 200 Q120 224 192 200 Q120 210 48 200 Z" fill="${d}" stroke="${S}" stroke-width="${W}" stroke-linejoin="round"/>` + `<ellipse cx="120" cy="198" rx="98" ry="15" fill="${c}" stroke="${S}" stroke-width="${W}"/>` + `<ellipse cx="120" cy="195" rx="54" ry="6" fill="#ffffff" opacity="0.2"/>`,
  // scalloped rim — wavy hull edge
  (c, d) => belly(d) + lens(c) + `<path d="M30 197 q11 8 22 0 t22 0 t22 0 t22 0 t22 0 t22 0 t22 0" fill="none" stroke="${shade(c, 0.6)}" stroke-width="2.5" opacity="0.7"/>`,
];

// RIM LIGHTS — bulbs strung across the front of the hull (cy≈198). Takes light colour.
const LX = [50, 74, 98, 120, 142, 166, 190];
const LIGHTS = [
  () => '',
  // even round bulbs
  (g) => `<g stroke="${S}" stroke-width="2">${LX.map((x) => `<circle cx="${x}" cy="198" r="4.2" fill="${g}"/>`).join('')}</g>`,
  // alternating two-tone
  (g) => `<g stroke="${S}" stroke-width="2">${LX.map((x, i) => `<circle cx="${x}" cy="198" r="4.2" fill="${i % 2 ? '#ffffff' : g}"/>`).join('')}</g>`,
  // diamond lights
  (g) => `<g stroke="${S}" stroke-width="2" stroke-linejoin="round" fill="${g}">${LX.map((x) => `<path d="M${x} 192 L${x + 4} 198 L${x} 204 L${x - 4} 198 Z"/>`).join('')}</g>`,
  // few big glowing orbs
  (g) => `<g stroke="${S}" stroke-width="2">${[64, 96, 120, 144, 176].map((x) => `<circle cx="${x}" cy="198" r="6" fill="${g}"/><circle cx="${x - 2}" cy="196" r="2" fill="#fff" opacity="0.8"/>`).join('')}</g>`,
  // dotted LED strip
  (g) => `<g fill="${g}">${[46, 58, 70, 82, 94, 106, 118, 130, 142, 154, 166, 178, 190].map((x) => `<circle cx="${x}" cy="198" r="2.4"/>`).join('')}</g>`,
  // twinkle stars
  (g) => `<g fill="${g}">${LX.map((x) => `<path d="M${x} 192 L${x + 1.6} 197 L${x + 6} 198 L${x + 1.6} 199 L${x} 204 L${x - 1.6} 199 L${x - 6} 198 L${x - 1.6} 197 Z"/>`).join('')}</g>`,
];

// TRACTOR BEAM — a cone of light beneath the saucer. Takes a beam colour. + none.
const BEAM = [
  () => '',
  () => '',
  // straight translucent cone
  (b) => `<path d="M98 206 L74 240 L166 240 L142 206 Z" fill="${b}" opacity="0.22"/><path d="M110 206 L100 240 L140 240 L130 206 Z" fill="${b}" opacity="0.28"/>`,
  // wide cone with rungs
  (b) => `<path d="M92 206 L58 240 L182 240 L148 206 Z" fill="${b}" opacity="0.2"/><g stroke="${b}" stroke-width="2.5" opacity="0.5"><path d="M84 218 H156"/><path d="M76 230 H164"/></g>`,
  // segmented dotted beam
  (b) => `<path d="M98 206 L78 240 L162 240 L142 206 Z" fill="${b}" opacity="0.16"/><g fill="${b}" opacity="0.7"><circle cx="120" cy="214" r="4"/><circle cx="112" cy="226" r="4"/><circle cx="128" cy="226" r="4"/><circle cx="120" cy="236" r="4"/></g>`,
  // concentric ring beam
  (b) => `<path d="M100 206 L82 240 L158 240 L140 206 Z" fill="${b}" opacity="0.18"/><g fill="none" stroke="${b}" stroke-width="2.5" opacity="0.6"><ellipse cx="120" cy="220" rx="20" ry="5"/><ellipse cx="120" cy="234" rx="30" ry="6"/></g>`,
  // narrow spotlight
  (b) => `<path d="M110 206 L102 240 L138 240 L130 206 Z" fill="${b}" opacity="0.3"/>`,
];

// SCENE — themed backdrops drawn over the sky (kept decorative so the sky /
// override colour still shows). Starfield, nebula, night sky, retro, area-51…
const STARS = [[24, 30, 1.6], [52, 18, 1.2], [80, 40, 1], [200, 26, 1.6], [172, 16, 1.2], [214, 60, 1.4], [30, 80, 1.2], [210, 110, 1.3], [18, 140, 1.5], [222, 150, 1.2], [36, 200, 1.2], [206, 200, 1.4], [16, 214, 1], [196, 44, 1], [64, 64, 1], [178, 84, 1.1]];
const starLayer = (op) => `<g fill="#fff" opacity="${op}">${STARS.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`;
const SCENE = [
  // classic starfield
  () => starLayer(0.9),
  // dense starfield with twinkles
  () => starLayer(0.85) + `<g fill="#cfe8ff" opacity="0.7">${[[44, 120, 1], [96, 22, 1], [150, 60, 1], [190, 160, 1], [70, 176, 1], [128, 30, 1]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`,
  // nebula purple
  () => `<g><ellipse cx="60" cy="70" rx="70" ry="46" fill="#7b3fd0" opacity="0.22"/><ellipse cx="185" cy="150" rx="66" ry="44" fill="#c04bd0" opacity="0.18"/></g>` + starLayer(0.9),
  // nebula pink/blue
  () => `<g><ellipse cx="70" cy="150" rx="72" ry="48" fill="#ff5aa0" opacity="0.16"/><ellipse cx="180" cy="70" rx="70" ry="46" fill="#4a90d9" opacity="0.2"/></g>` + starLayer(0.85),
  // night sky with a crescent moon
  () => `<g><circle cx="46" cy="46" r="22" fill="#e9edf6"/><circle cx="55" cy="42" r="20" fill="#0b1026"/></g>` + starLayer(0.9),
  // retro sci-fi — sun + perspective grid horizon
  () => `<circle cx="120" cy="52" r="30" fill="#ff7a4a" opacity="0.5"/><g stroke="#ff5a9a" stroke-width="1.5" opacity="0.45"><path d="M96 52 h48 M92 62 h56 M88 72 h64"/></g>` + `<path d="M0 224 H240" stroke="#ff5a9a" stroke-width="2" opacity="0.5"/><g stroke="#59e0ff" stroke-width="1.5" opacity="0.4">${[0, 40, 80, 120, 160, 200, 240].map((x) => `<path d="M${x} 224 L${(x - 120) * 2.2 + 120} 240"/>`).join('')}<path d="M0 232 H240"/></g>`,
  // area-51 desert — dune band + cacti silhouettes
  () => starLayer(0.85) + `<path d="M0 214 Q120 200 240 214 L240 240 L0 240 Z" fill="#3a2a1a" opacity="0.85"/><g fill="#241a10"><path d="M40 214 q-4 -14 0 -22 q4 8 0 22 M36 202 q-8 -2 -8 -8 q6 0 8 6 M44 206 q8 -2 8 -8 q-6 0 -8 6"/><path d="M196 214 q-3 -10 0 -16 q3 6 0 16"/></g>`,
  // ringed planet vista
  () => starLayer(0.85) + `<g transform="translate(196 52)"><circle r="24" fill="#c48b5a"/><ellipse rx="40" ry="11" fill="none" stroke="#e6c9a6" stroke-width="4" transform="rotate(-18)"/><circle r="24" fill="#c48b5a" opacity="0" stroke="#8a5a34" stroke-width="2"/></g>`,
  // twin moons
  () => starLayer(0.85) + `<circle cx="40" cy="52" r="16" fill="#bcd0e0"/><circle cx="66" cy="40" r="9" fill="#9db4c8"/>`,
  // aurora bands
  () => `<g fill="none" stroke-linecap="round" opacity="0.4"><path d="M0 60 Q80 40 160 58 T240 56" stroke="#59e0ff" stroke-width="6"/><path d="M0 78 Q80 60 160 76 T240 74" stroke="#8dff5a" stroke-width="5"/></g>` + starLayer(0.9),
  // constellation
  () => starLayer(0.9) + `<g stroke="#9fe6ff" stroke-width="1" opacity="0.5"><path d="M24 30 L52 18 L80 40 L64 64"/></g>`,
  // distant galaxy swirl
  () => starLayer(0.85) + `<g transform="translate(190 160)" opacity="0.55"><ellipse rx="26" ry="9" fill="#a06cff" opacity="0.4" transform="rotate(24)"/><circle r="4" fill="#fff"/></g>`,
  // deep void (sparse)
  () => `<g fill="#fff" opacity="0.7">${[[40, 40, 1.4], [200, 60, 1.4], [60, 180, 1.2], [190, 190, 1.2], [120, 24, 1]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('')}</g>`,
];

// PROPS — floating themed accessories. Ray-gun, satellite dish, planet,
// "we come in peace" sign, a cow being abducted. Mostly none.
const PROP = [
  () => '',
  () => '',
  // ray-gun, lower-left
  () => `<g transform="translate(40 196) rotate(-28)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-16" y="-8" width="30" height="14" rx="4" fill="#8a8f9e"/><circle cx="16" cy="-1" r="6" fill="#59e0ff"/><rect x="-10" y="4" width="8" height="14" rx="3" fill="#6b7280"/><rect x="-18" y="-6" width="6" height="10" rx="2" fill="#ffd24a"/></g>`,
  // satellite dish, upper-right
  () => `<g transform="translate(198 60)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><path d="M-14 8 L2 -14 Q16 -6 8 14 Z" fill="#d7dde6"/><line x1="-6" y1="0" x2="6" y2="16" stroke="${S}" stroke-width="3"/><circle cx="-3" cy="-4" r="3" fill="#ff5a5a"/><rect x="2" y="14" width="6" height="16" rx="2" fill="#9aa4b3"/></g>`,
  // ringed planet, upper-left
  () => `<g transform="translate(44 52)"><circle r="18" fill="#d98cc0" stroke="${S}" stroke-width="3"/><circle r="18" fill="#b05a94" opacity="0.3"/><ellipse rx="30" ry="8" fill="none" stroke="#f0c6e0" stroke-width="4" stroke-linecap="round" transform="rotate(-20)"/></g>`,
  // "we come in peace" banner, bottom
  () => `<g transform="translate(120 222)" stroke="${S}" stroke-width="3" stroke-linejoin="round"><rect x="-40" y="-12" width="80" height="24" rx="4" fill="#f4f1e4"/><g stroke="#6b7280" stroke-width="2.5" opacity="0.8"><path d="M-32 -4 H32 M-32 2 H24"/></g><rect x="-40" y="-12" width="6" height="34" rx="2" fill="#a86e3c"/><rect x="34" y="-12" width="6" height="34" rx="2" fill="#a86e3c"/></g>`,
  // cow being abducted, in the beam
  () => `<g transform="translate(120 224)" stroke="${S}" stroke-width="2.5" stroke-linejoin="round"><ellipse cx="0" cy="0" rx="18" ry="11" fill="#f4f1ec"/><g fill="#2b2b2b"><ellipse cx="-6" cy="-2" rx="4" ry="3"/><ellipse cx="7" cy="3" rx="3" ry="2.5"/></g><path d="M-14 8 v8 M-4 10 v8 M6 10 v8 M15 8 v8" stroke="${S}" stroke-width="3" stroke-linecap="round"/><path d="M16 -4 q8 -4 10 2" fill="none" stroke="${S}" stroke-width="2.5"/><ellipse cx="-16" cy="-4" rx="5" ry="4" fill="#f7a8d0"/></g>`,
  // little green comet, upper-right
  () => `<g transform="translate(196 44)"><circle r="9" fill="#8dff5a" stroke="${S}" stroke-width="3"/><path d="M8 -6 Q30 -18 40 -30" fill="none" stroke="#8dff5a" stroke-width="4" stroke-linecap="round" opacity="0.6"/></g>`,
];

const CATS = {
  bg: BG, bodyColor: BODYC, alienSkin: ALIENC, lightColor: LIGHTC, beamColor: BEAMC,
  scene: SCENE, beam: BEAM, cheeks: CHEEKS, brows: BROWS, eyes: EYES, nose: NOSE,
  mouth: MOUTH, dome: DOME, antenna: ANT, body: BODY, lights: LIGHTS, prop: PROP,
};

export function traits(seed) {
  const t = {};
  for (const [c, arr] of Object.entries(CATS)) t[c] = idx(seed, c, arr.length);
  return t;
}

export function render(seed, options = {}) {
  const p = (c) => CATS[c][idx(seed, c, CATS[c].length)];
  const skin = p('alienSkin');
  const bodyC = p('bodyColor');
  const bodyDark = shade(bodyC, 0.62);
  const lightC = p('lightColor');
  const beamC = p('beamColor');
  const glow = lightC;
  const antTip = shade(skin, 1.35);
  const bg = normColor(options.backgroundColor) || p('bg');
  const layers = [
    `<rect width="240" height="240" fill="${bg}"/>`,
    p('scene')(),
    p('beam')(beamC),
    head(skin),
    p('cheeks')(),
    p('brows')(),
    p('eyes')(glow),
    p('nose')(),
    p('mouth')(skin),
    p('dome')(),
    p('antenna')(antTip),
    p('body')(bodyC, bodyDark),
    p('lights')(lightC),
    p('prop')(),
  ];
  return svgDoc(options.size, layers);
}
